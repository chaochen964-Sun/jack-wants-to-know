import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { loadContent, validate, render } from "../scripts/build-content.mjs";

test("public/data.js 与 content/ 一致（改完内容请运行 npm run content）", () => {
  const out = render(validate(loadContent()));
  for (const [file, body] of Object.entries(out))
    assert.equal(fs.readFileSync(new URL("../" + file, import.meta.url), "utf8"), body, file + " 已过期");
});

test("校验拒绝缺来源、非 https、错时间、错标签和格式不对的涨跌榜", () => {
  const good = loadContent();
  const clone = () => structuredClone(good);
  let c = clone(); c.news[0].sources = []; assert.throws(() => validate(c), /来源/);
  c = clone(); c.news[0].sources[0][1] = "http://example.com"; assert.throws(() => validate(c), /https/);
  c = clone(); c.news[0].time = "12月8日 7点"; assert.throws(() => validate(c), /时间格式/);
  c = clone(); c.news[0].tag = "八卦"; assert.throws(() => validate(c), /tag/);
  c = clone(); c.news.push(structuredClone(c.news[0])); assert.throws(() => validate(c), /重复/);
  const s = (c) => c.summaries.find((x) => x.movers);
  c = clone(); s(c).movers.gainers[0].change = "8.3%"; assert.throws(() => validate(c), /涨跌幅格式/);
  c = clone(); s(c).movers.losers.push(...s(c).movers.losers); assert.throws(() => validate(c), /最多 5 只/);
  c = clone(); s(c).date = "2026-01-01"; assert.throws(() => validate(c), /文件名/);
  c = clone(); c.calendar.events[0].confirmed = undefined; assert.throws(() => validate(c), /确认/);
});

test("新闻按时间倒序，带时间的排在同一天只有日期的前面", () => {
  const c = validate(loadContent());
  c.news = [
    { id: "a", time: "2026-12-08", tag: "科技", title: "a", summary: "a", sources: [["s", "https://x.test/"]] },
    { id: "b", time: "2026-12-08T07:00:00+10:00", tag: "科技", title: "b", summary: "b", sources: [["s", "https://x.test/"]] },
    { id: "c", time: "2026-12-08T11:00:00+10:00", tag: "科技", title: "c", summary: "c", sources: [["s", "https://x.test/"]] },
  ];
  const js = render(c)["public/data.js"];
  assert.ok(js.indexOf('"id": "c"') < js.indexOf('"id": "b"') && js.indexOf('"id": "b"') < js.indexOf('"id": "a"'));
});
