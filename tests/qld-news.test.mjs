import test from "node:test";
import assert from "node:assert/strict";
import {parseQldNews,readQldNews} from "../src/qld-news.js";

const now=Date.parse("2026-11-18T08:00:00Z");
const article={ "@context":"https://schema.org","@type":"NewsArticle",headline:"Early works pave way for Brisbane Stadium",mainEntityOfPage:"/statements/106450",description:"Public announcement on early works in Victoria Park.",datePublished:"2026-11-18T10:30:00+10:00" };
const html=(...items)=>items.map(i=>'<script type="application/ld+json">'+JSON.stringify(i)+'</script>').join("\n");

test("昆州本地公告用首次发布时间，归并官方永久链接",()=>{
  const list=parseQldNews(html(article,{...article,mainEntityOfPage:"https://statements.qld.gov.au/statements/106450?utm_medium=feed"},
    {...article,headline:"New water for Cape York",description:"Woorabinda water facility",mainEntityOfPage:"/statements/106447"},
    {...article,datePublished:"2026-11-10T11:00:00",dateModified:"2026-11-18T10:30:00",mainEntityOfPage:"/statements/1"},
    {...article,datePublished:"2026-11-19T11:00:00",mainEntityOfPage:"/statements/2"},
    {...article,mainEntityOfPage:"https://other.invalid/statements/106450"},
    {...article,mainEntityOfPage:"https://name@statements.qld.gov.au/statements/123"}),now);
  assert.equal(list.length,1);assert.equal(list[0].url,"https://statements.qld.gov.au/statements/106450");
  assert.equal(list[0].publishedAt,"2026-11-18T00:30:00.000Z");assert.equal(list[0].eventDate,null);
  assert.equal(list[0].section,"news");
});
test("昆州无时差偏移的本地时间按 AEST 解读，只写日期或更新时间不冒充发布时刻",()=>{
  const timed=parseQldNews(html({...article,datePublished:"2026-11-18T10:30:00"}),now);
  assert.equal(timed[0].publishedAt,"2026-11-18T00:30:00.000Z");
  assert.throws(()=>parseQldNews(html({...article,datePublished:"2026-11-18",dateModified:"2026-11-18T10:30:00+10:00"}),now),/公告/);
  assert.throws(()=>parseQldNews("<body>Yesterday</body>",now),/公告/);
  assert.deepEqual(parseQldNews(html({...article,headline:"New water for Cape York",description:"Water infrastructure"}),now),[]);
});
test("真实请求入口有失败边界，不跟随转址",async()=>{
  const rows=await readQldNews(now,async (url,opts)=>{
    assert.equal(url,"https://statements.qld.gov.au/");assert.equal(opts.redirect,"manual");return new Response(html(article));
  });
  assert.equal(rows[0].id,"qld-106450");
  await assert.rejects(()=>readQldNews(now,async()=>new Response("",{status:403})),/HTTP 403/);
});

test("按相邻卡片的官方 ID 匹配截短摘要；缺少摘要的卡片不借用下一条",()=>{
  const b={...article,description:undefined,datePublished:"2026-11-18T00:30:00.0000000Z"};
  const c={...b,headline:"Ipswich transport works",mainEntityOfPage:"/statements/106451"};
  const cards='<p class="card-title"><a href="/statements/106450">Brisbane Stadium</a></p></div>'+
    '<p class="card-title"><a href="/statements/106451">Ipswich works</a></p>\n<p class="card-text">The work in Ipswich continues...</p>';
  const list=parseQldNews(html(c,b)+cards,now);
  assert.equal(list.find(i=>i.id==="qld-106450").summary,"");
  assert.equal(list.find(i=>i.id==="qld-106451").summary,"The work in Ipswich continues…");
  assert.equal(list.find(i=>i.id==="qld-106451").summaryTruncated,true);
  assert.equal(list.find(i=>i.id==="qld-106450").publishedAt,"2026-11-18T00:30:00.000Z");
});
