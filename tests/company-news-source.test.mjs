import test from "node:test";
import assert from "node:assert/strict";
import { collectCompanyNews } from "../src/company-news-source.js";

const now = "2026-11-18T02:00:00Z";
const model = { selected:"test", models:["test"] };
const translate = async (_,rows) => rows.map(row=>({...row,title:"公司发布新产品",summary:"公司披露产品信息。",translation:"中文编译"}));
function feedItem(title, url, dateTag, date) {
  return "<item><title>"+title+"</title><link>"+url+"</link><"+dateTag+">"+date+"</"+dateTag+"><description>The company introduced its new platform.</description></item>";
}
function webResponse(line, links) {
  return {status:"completed",output:[
    {type:"web_search_call",status:"completed"},
    {type:"message",content:[{type:"output_text",text:line,annotations:links.map(([url,title])=>({type:"url_citation",start_index:line.length-2,end_index:line.length,url,title}))}]}
  ]};
}
test("official RSS requires a material event, same issuer and source publication field",async()=>{
  const article="https://nvidianews.nvidia.com/news/new-platform";
  const xml="<rss>"+[
    feedItem("NVIDIA introduces new platform",article+"?utm_source=x","pubDate","Tue, 17 Nov 2026 07:45:00 -0500"),
    feedItem("NVIDIA introduces new platform",article,"pubDate","Tue, 17 Nov 2026 07:45:00 -0500"),
    feedItem("NVIDIA releases old chip","https://nvidianews.nvidia.com/news/old","pubDate","Tue, 16 Sep 2025 10:30:00 GMT"),
    feedItem("NVIDIA releases chip","https://nvidianews.nvidia.com/news/revised","updated",now),
    feedItem("NVIDIA launches awards","https://nvidianews.nvidia.com/news/award","pubDate",now),
    feedItem("NVIDIA introduces unrelated chip","https://not-nvidia.com/news/rogue","pubDate",now)
  ].join("")+"</rss>";
  const result=await collectCompanyNews({},["NVDA"],{now,fetcher:async()=>new Response(xml),translate});
  assert.equal(result.status,"success");
  assert.equal(result.items.length,1);
  const [row]=result.items;
  assert.equal(row.url,article);
  assert.equal(row.publishedAt,"2026-11-17T12:45:00.000Z");
  assert.equal(row.datePrecision,"instant");
  assert.equal(row.publisher,"NVIDIA");
  assert.equal(row.category,"产品");
  assert.equal(row.originalTitle,"NVIDIA introduces new platform");
  assert.notEqual(row.checkedAt,row.publishedAt);
  const noTranslation=await collectCompanyNews({},["NVDA"],{now,fetcher:async()=>new Response(xml)});
  assert.equal(noTranslation.items.length,1);
  assert.equal(noTranslation.status,"partial");
  assert.equal(noTranslation.items[0].translation,"原文");
});
test("Alphabet classes use one feed and retain the publisher's date only",async()=>{
  let reads=0;
  const xml='<feed><entry><link rel="self" href="https://blog.google/feed"/><link rel="alternate" href="https://blog.google/products/launch"/><title>Google launches new platform</title><published>2026-11-17</published><updated>2026-11-18T01:00:00Z</updated></entry></feed>';
  const result=await collectCompanyNews({},["GOOGL","GOOG"],{now,fetcher:async()=>{reads++;return new Response(xml);},translate});
  assert.equal(reads,1);
  assert.deepEqual(result.items[0].symbols,["GOOG","GOOGL"]);
  assert.equal(result.items[0].publishedAt,"2026-11-17");
  assert.equal(result.items[0].datePrecision,"day");
});
test("cited web stories use the source publication field and no private watch name",async()=>{
  const url="https://www.bhp.com/news/articles/production-update";
  const line="BHP.AX | 业务 | 2026-11-16 | BHP announces a production update | 必和必拓发布生产进展 | 公司披露最新生产情况。 [1]";
  const result=await collectCompanyNews({},[{symbol:"BHP.AX",name:"private-account-name"}],{
    now,model,search:async(_,__,payload)=>{
      assert.doesNotMatch(JSON.stringify(payload),/private-account-name/);
      return webResponse(line,[[url,"BHP announces a production update"]]);
    },fetcher:async()=>new Response('<meta property="article:modified_time" content="2026-11-18T01:00:00Z"><meta content="2026-11-16T08:35:00+11:00" property="article:published_time">')
  });
  assert.equal(result.items[0].publishedAt,"2026-11-15T21:35:00.000Z");
  assert.equal(result.items[0].category,"业务");
  assert.equal(result.items[0].translation,"中文编译");
});
test("cited date is unknown when original gives only modified; no fabricated timestamp",async()=>{
  const line="BHP.AX | 业务 | 2026-11-17 | BHP announces contract | 必和必拓签署合约 | 公司公布合约细节。 [1]";
  const options={now,model,search:async()=>webResponse(line,[["https://www.bhp.com/news/articles/new-contract","BHP contract"]]),fetcher:async()=>new Response('<meta property="article:modified_time" content="2026-11-17T00:02:00Z">')};
  const unknown=await collectCompanyNews({},["BHP.AX"],options);
  assert.equal(unknown.items[0].publishedAt,null);
  assert.equal(unknown.items[0].datePrecision,"unknown");
  const noRef=await collectCompanyNews({},["BHP.AX"],{...options,search:async()=>webResponse(line,[])});
  assert.equal(noRef.items.length,0);
  const badHost=await collectCompanyNews({},["BHP.AX"],{...options,search:async()=>webResponse(line,[["https://bhp.com.example.net/news/story","BHP announces contract"]]),fetcher:async()=>{throw Error("unexpected dereference");}});
  assert.equal(badHost.items.length,0);
});
test("failure is distinguishable from a valid check with no fresh event",async()=>{
  const broken=await collectCompanyNews({},["NVDA"],{now,fetcher:async()=>new Response("denied",{status:403})});
  assert.equal(broken.status,"failed");
  assert.match(broken.warnings.join(" "),/403/);
  const ok=await collectCompanyNews({},["WES.AX"],{now,model,search:async()=>webResponse("",[])});
  assert.equal(ok.status,"success");
  assert.equal(ok.items.length,0);
});
