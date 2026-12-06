import test from "node:test";
import assert from "node:assert/strict";
import { isNewsCycleDay } from "../src/news-cadence.js";
import { readFeed } from "../src/reports.js";

test("澳洲新闻每三个布里斯班日到期，其他计划不受影响", () => {
  for (const d of ["2026-11-20","2026-11-21","2026-11-22","2026-11-24","2026-11-25","2026-11-30"])
    assert.equal(isNewsCycleDay(d), false, d);
  for (const d of ["2026-11-23","2026-11-26","2026-11-29","2026-12-02"])
    assert.equal(isNewsCycleDay(d), true, d);
});

test("RSS 新闻窗口为 72 小时，仅新闻改变", async () => {
  const now=Date.parse("2026-11-23T05:00:00+10:00");
  const feed=h=>'<rss><item><title>标题</title><link>https://example.invalid/a</link><pubDate>'+new Date(now-h*3600000).toISOString()+'</pubDate></item></rss>';
  const source=["测试","澳洲","https://example.invalid/feed.xml"];
  assert.equal((await readFeed(feed(71),source,"news",now)).length,1);
  assert.equal((await readFeed(feed(73),source,"news",now)).length,0);
  assert.equal((await readFeed(feed(25),source,"tech",now)).length,0);
});
