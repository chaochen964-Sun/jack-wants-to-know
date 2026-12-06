import test from "node:test";
import assert from "node:assert/strict";
import {dailyNews} from "../src/news-quality.js";
import {readFeed} from "../src/reports.js";

test("Nov 19 regression: ECB duplicate merged, national gap shown, headline not counted",()=>{
 const b={region:"欧洲",publishedAt:"2026-11-18T09:00:00Z"};
 const news=dailyNews([
  {...b,title:"Boris Vujčić: Financial Stability Review – November 2026",url:"https://www.ecb.europa.eu/ecb.sp",summary:""},
  {...b,title:"Risks weigh on financial stability outlook",summary:"The European Central Bank issued its November Financial Stability Review, warning that high valuations may make borrowers vulnerable to sudden changes in financing conditions.",url:"https://www.ecb.europa.eu/ecb.pr"},
  {region:"美国",title:"Minutes of the FOMC",summary:"Minutes of the FOMC"}
 ]);
 assert.equal(news.items.length,2);
 assert.equal(news.items[0].url,"https://www.ecb.europa.eu/ecb.pr");
 assert.ok(news.items[1].briefIncomplete);
 assert.ok(news.gaps.some(v=>v.includes("澳洲全国：核实到 0/5")));
 assert.ok(news.gaps.some(v=>v.includes("国际：核实到 1/3")));
});
test("regional fallback is independently date- and location-filtered",async()=>{
 const xml='<rss><channel><item><title>South Bank upgrades</title><link>https://www.abc.net.au/news/1</link><pubDate>2026-11-18T11:00:00Z</pubDate><description>Work in Brisbane will renew pedestrian crossings and provide improved accessibility around the park.</description></item><item><title>Cairns update</title><link>https://www.abc.net.au/news/2</link><pubDate>2026-11-18T10:00:00Z</pubDate></item><item><title>Brisbane old update</title><link>https://www.abc.net.au/news/3</link><pubDate>2026-11-01T10:00:00Z</pubDate></item></channel></rss>';
 const [local]=await readFeed(xml,["ABC 昆州","大布里斯班"],"news",Date.parse("2026-11-18T21:00:00Z"));
 assert.equal(local.title,"South Bank upgrades");
 const result=dailyNews([local]);
 assert.equal(result.items.length,1); assert.ok(result.gaps[0].includes("1/5"));
});
