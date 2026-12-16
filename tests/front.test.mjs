import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { loadContent, validate } from "../scripts/build-content.mjs";

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);

test("新闻和专题都要有合法板块，新闻要有来源和时间", () => {
  const good = loadContent();
  const clone = () => structuredClone(good);
  let c = clone(); c.editorial[0].sector = "brisbane"; assert.throws(() => validate(c), /板块/);
  c = clone(); c.news[0].sector = undefined; assert.throws(() => validate(c), /板块/);
  c = clone(); c.news[0].sources = []; assert.throws(() => validate(c), /来源/);
  c = clone(); c.news[0].sources[0][1] = "http://example.com"; assert.throws(() => validate(c), /来源链接无效/);
  c = clone(); c.news[0].time = "昨天"; assert.throws(() => validate(c), /time/);
  c = clone(); c.news.push({ ...c.news[0] }); assert.throws(() => validate(c), /重复/);
});

test("新闻：默认半导体与 AI，可切换板块，没有今日头条报纸版", async () => {
  const f = await import("../public/front.js");
  const html = f.sectorHtml("ai", esc, new Date("2026-12-08T06:00:00Z"));
  assert.match(html, /<h1>新闻<\/h1>/);
  assert.match(html, /每天早上和收盘价一起更新/);
  assert.match(html, /href="#sector\/ai" aria-current="page"/);
  for (const [id] of (await import("../public/news-data.js")).sectors) assert.ok(html.includes('#sector/' + id), "缺少板块 " + id);
  assert.equal(f.sectorHtml("nope", esc), f.sectorHtml("ai", esc));
  assert.equal(f.frontHtml, undefined);
  for (const gone of ["主题地图", "术语词典", "股票学院", "今日头条"]) assert.ok(!html.includes(gone), "不应出现 " + gone);
});

test("时间线按时间排序", async () => {
  const f = await import("../public/front.js");
  const items = f.feed(
    [
      { id: "a", time: "2026-12-08T09:00:00+10:00", sector: "ai", title: "A", summary: "a", sources: [["s", "https://x.test"]] },
      { id: "b", time: "2026-12-08T08:00:00+10:00", sector: "world", title: "B", summary: "b", sources: [["s", "https://x.test"]], lead: true },
      { id: "c", time: "2026-12-01", sector: "ai", title: "C", summary: "c", sources: [["s", "https://x.test"]], lead: true },
    ],
    [],
  );
  assert.deepEqual(items.map((i) => i.id), ["a", "b", "c"]);
  assert.equal(f.when("2026-12-08T07:05:00+10:00"), "12月8日 07:05");
  assert.equal(f.when("2026-12-07"), "12月7日");
});

test("新闻全文页转义内容，链接只放 https", async () => {
  const f = await import("../public/front.js");
  const { news } = await import("../public/news-data.js");
  assert.match(f.newsHtml(news[0].id, esc), /来源/);
  assert.match(f.newsHtml("no-such-news", esc), /回到新闻/);
  assert.doesNotMatch(f.sectorHtml("ai", esc), /<script/);
});

test("导航不再有主题地图、术语词典和股票学院，子页面有返回键", () => {
  const app = fs.readFileSync(new URL("../public/app.js", import.meta.url), "utf8");
  for (const gone of ['"themes"', '"glossary"', '"academy"']) assert.ok(!app.includes(gone), "app.js 仍有 " + gone);
  assert.match(app, /backBar\(\)/);
  assert.match(app, /history\.back\(\)/);
});

test("手机底栏是看盘、市场、新闻、X逼逼叨、日历；侧边菜单没有板块列表", () => {
  const app = fs.readFileSync(new URL("../public/app.js", import.meta.url), "utf8");
  const bar = app.slice(app.indexOf('$("#mobile-nav").innerHTML'), app.indexOf('$("#menu").innerHTML'));
  const order = [...bar.matchAll(/\["([\w/]+)", "\w+", "[^"]+"\]/g)].map((m) => m[1]);
  assert.deepEqual(order, ["home", "markets", "sector", "x", "calendar"]);
  assert.doesNotMatch(bar, /更多/);
  assert.doesNotMatch(app, /"板块新闻",\s*\n\s*sectors/);
  assert.doesNotMatch(app, /\["movers", "signal"/);
});
