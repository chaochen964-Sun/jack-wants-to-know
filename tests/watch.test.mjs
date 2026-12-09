import test from "node:test";
import assert from "node:assert/strict";
import { loadContent, validate } from "../scripts/build-content.mjs";
import { parseChart, yahooSymbol, format } from "../scripts/fetch-watch.mjs";
import { tradingViewSymbol } from "../scripts/watch-content.mjs";

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

test("看盘名单：8 个板块，代码不重复，不含持仓字段", () => {
  const c = loadContent();
  assert.equal(c.watch.list.sectors.length, 8);
  assert.equal(c.watch.list.sectors[0].id, "ai");
  for (const s of c.watch.list.sectors) for (const i of s.items)
    assert.deepEqual(Object.keys(i).filter((k) => !["symbol", "name", "market"].includes(k)), [], i.symbol + " 有多余字段");
});

test("看盘内容校验：日线和公司资料", () => {
  const base = loadContent();
  const clone = () => structuredClone(base);
  let c = clone();
  c.watch.prices.ZZZ = { symbol: "ZZZ", bars: [["2026-12-08", 10, 9, 8, 9.5]] };
  assert.throws(() => validate(c), /最高\/最低/);
  c = clone();
  c.watch.companies.ZZZ = { symbol: "ZZZ", updated: "2026-12-09", about: "x", sources: [["s", "http://x"]] };
  assert.throws(() => validate(c), /来源链接/);
  c = clone();
  c.watch.list.sectors[0].items.push({ ...c.watch.list.sectors[0].items[0] });
  assert.throws(() => validate(c), /重复/);
});

test("Yahoo 日线解析：未收盘的当天不算，代码换算正确", () => {
  assert.equal(yahooSymbol({ symbol: "BRK.B" }), "BRK-B");
  assert.equal(yahooSymbol({ symbol: "BHP", market: "ASX" }), "BHP.AX");
  assert.equal(yahooSymbol({ symbol: "BTC", market: "crypto" }), "BTC-USD");
  const day = (d) => Date.parse(d + "T14:30:00Z") / 1000;
  const json = { chart: { result: [{ meta: { symbol: "X", gmtoffset: -18000, currency: "USD", exchangeName: "NMS", currentTradingPeriod: { regular: { start: day("2026-12-09"), end: day("2026-12-09") + 23400 } } },
    timestamp: [day("2026-12-08"), day("2026-12-09")], indicators: { quote: [{ open: [1, 2], high: [2, 3], low: [0.5, 1], close: [1.5, 2.5], volume: [10, 20] }] } }] } };
  const during = parseChart(json, { symbol: "X", name: "X" }, (day("2026-12-09") + 3600) * 1000);
  assert.deepEqual(during.bars.map((b) => b[0]), ["2026-12-08"]);
  const after = parseChart(json, { symbol: "X", name: "X" }, (day("2026-12-09") + 30000) * 1000);
  assert.deepEqual(after.bars.at(-1), ["2026-12-09", 2, 3, 1, 2.5, 20]);
  assert.deepEqual(JSON.parse(format(after)), after);
  const bad = structuredClone(json);
  Object.assign(bad.chart.result[0].indicators.quote[0], { high: [1.2, 3], low: [1.4, 1] });
  assert.deepEqual(parseChart(bad, { symbol: "X", name: "X" }, (day("2026-12-09") + 30000) * 1000).bars[0].slice(1, 5), [1, 1.5, 1, 1.5]);
  assert.equal(tradingViewSymbol({ symbol: "NVDA" }, { exchangeCode: "NMS" }), "NASDAQ:NVDA");
  assert.equal(tradingViewSymbol({ symbol: "BHP", market: "ASX" }), "ASX:BHP");
});

test("看盘页：板块标签、往日日期、OCHL 和点进详情", async () => {
  const w = await import("../public/watch.js");
  const { sectors } = await import("../public/watch-data.js");
  const html = w.watchHtml("ai", esc);
  assert.match(html, /每日看盘/);
  for (const s of sectors) assert.ok(html.includes("#watch/" + s.id), "缺少板块 " + s.id);
  assert.match(html, /开盘<\/th><th scope="col">收盘<\/th><th scope="col">最高<\/th><th scope="col">最低/);
  assert.match(html, /href="#stock\/NVDA"/);
  assert.equal(w.watchHtml("nope", esc), w.watchHtml("ai", esc));
  const days = w.sectorDays(sectors[0]);
  assert.ok(days.length >= 2 && days[0] > days[1]);
  assert.match(w.watchHtml("ai", esc, days[1]), new RegExp('#watch/ai/' + days[1] + '" aria-current'));
  for (const s of sectors) for (const i of s.items) for (const b of i.bars) assert.ok(b[2] >= b[3]);
});

test("股票详情页：价格、走势、近 10 日和 TradingView 链接，内容转义", async () => {
  const fs = await import("node:fs");
  const w = await import("../public/watch.js");
  const d = JSON.parse(fs.readFileSync(new URL("../public/watch/NVDA.json", import.meta.url), "utf8"));
  const html = w.stockHtml(d, esc, "1m", { ai: "半导体与 AI" });
  assert.match(html, /tradingview\.com\/chart\/\?symbol=NASDAQ%3ANVDA/);
  assert.match(html, /近 10 个交易日/);
  assert.match(html, /<svg/);
  assert.match(w.stockHtml({ ...d, company: null }, esc), /每周更新/);
  const evil = w.stockHtml({ ...d, name: "<script>x</script>", company: { symbol: "NVDA", updated: "2026-12-09", about: "<img onerror=1>", sources: [["s", "javascript:alert(1)"]] } }, esc);
  assert.doesNotMatch(evil, /<script>|<img|href="javascript/);
});
