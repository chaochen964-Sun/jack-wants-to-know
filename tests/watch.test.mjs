import test from "node:test";
import assert from "node:assert/strict";
import { loadContent, validate } from "../scripts/build-content.mjs";
import { parseChart, yahooSymbol, format, mergeBars } from "../scripts/fetch-watch.mjs";
import { tradingViewSymbol, periodChange } from "../scripts/watch-content.mjs";
import { parseIntraday } from "../scripts/fetch-watch.mjs";
import { jackMovers } from "../scripts/jack-movers.mjs";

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

test("Yahoo 返回旧缓存时不盖掉已经抓到的较新收盘", () => {
  const old = [["2026-12-15", 1, 2, 1, 2, 5], ["2026-12-16", 2, 3, 2, 3, 6], ["2026-12-17", 3, 4, 3, 4, 7]];
  const stale = [["2026-12-15", 1, 2, 1, 2, 5], ["2026-12-16", 2, 3, 2, 3.1, 6]];
  assert.deepEqual(mergeBars(stale, old).map((b) => b[0]), ["2026-12-15", "2026-12-16", "2026-12-17"]);
  assert.equal(mergeBars(stale, old)[1][4], 3.1);
  const fresh = old.concat([["2026-12-18", 4, 5, 4, 5, 8]]);
  assert.deepEqual(mergeBars(fresh, old), fresh);
  assert.deepEqual(mergeBars(stale, null), stale);
});

test("Yahoo 漏掉中间某一天时用旧数据补上，拆股调整过的不混用", () => {
  const old = [["2026-12-18", 1, 2, 1, 2.99, 5], ["2026-12-21", 2, 3, 2, 2.7, 6], ["2026-12-22", 2, 3, 2, 2.42, 7]];
  const gap = [["2026-12-18", 1, 2, 1, 2.99, 5], ["2026-12-21", 2, 3, 2, 2.7, 6], ["2026-12-23", 2, 3, 2, 2.12, 8]];
  assert.deepEqual(mergeBars(gap, old), [gap[0], gap[1], old[2], gap[2]]);
  // 10 合 1 之后旧价格都乘了 10：旧文件里的 12-22 口径不同，不能补。
  const split = gap.map(([d, o, h, l, c, v]) => [d, o * 10, h * 10, l * 10, c * 10, v]);
  assert.deepEqual(mergeBars(split, old), split);
  // 比新数据范围还早的旧日线不带回来（只保留约 13 个月）。
  assert.deepEqual(mergeBars(gap.slice(1), old).map((b) => b[0]), ["2026-12-21", "2026-12-22", "2026-12-23"]);
});

test("看盘页：板块标签、往日日期、OCHL 和点进详情", async () => {
  const w = await import("../public/watch.js");
  const { sectors } = await import("../public/watch-data.js");
  const html = w.watchHtml("ai", esc);
  assert.match(html, /每日看盘/);
  for (const s of sectors) assert.ok(html.includes("#watch/" + s.id), "缺少板块 " + s.id);
  assert.match(html, /开盘<\/th><th scope="col">收盘<\/th><th scope="col">涨跌<\/th><th scope="col">周涨跌<\/th><th scope="col">年涨跌/);
  assert.doesNotMatch(html, /最高|最低/);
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

test("周涨跌、年涨跌：和 7 天前 / 一年前收盘比，上市不到一年和首日开盘价比", () => {
  const bars = [["2025-12-01", 9, 11, 8, 10], ["2025-12-05", 10, 12, 9, 11], ["2026-11-27", 19, 21, 18, 20], ["2026-12-02", 21, 23, 20, 22], ["2026-12-04", 23, 25, 22, 24]];
  assert.deepEqual(periodChange(bars, 4, 7), { pct: 20 });       // 24 vs 11-27 的 20
  assert.deepEqual(periodChange(bars, 4, 365, "2020-01-01"), { pct: 140 }); // 24 vs 一年前（≤2025-12-04 最后一根，12-01 的 10）
  const ipo = [["2026-06-12", 150, 176, 149, 160], ["2026-12-11", 140, 146, 136, 144]];
  assert.deepEqual(periodChange(ipo, 1, 365, "2026-06-12"), { pct: -4, since: "2026-06-12" });
  assert.deepEqual(periodChange(ipo, 1, 365), { pct: -4, since: "2026-06-12" });
});

test("当日走势：只取最后一个交易日的 5 分钟点", () => {
  const ts = (s) => Date.parse(s) / 1000;
  const json = { chart: { result: [{ meta: { gmtoffset: -18000 }, timestamp: [ts("2026-12-10T20:55:00Z"), ts("2026-12-11T14:30:00Z"), ts("2026-12-11T14:35:00Z"), ts("2026-12-11T20:55:00Z")],
    indicators: { quote: [{ close: [1, 2, null, 3] }] } }] } };
  assert.deepEqual(parseIntraday(json, "2026-12-11", 1.5), { date: "2026-12-11", prevClose: 1.5, points: [["09:30", 2], ["15:55", 3]] });
  assert.equal(parseIntraday(json, "2026-12-12", 1), null);
});

test("杰克关注候选：自选名单里涨跌超过 3.5% 的全部列出，不重复", () => {
  const w = { list: { sectors: [{ id: "a", items: [{ symbol: "A", name: "甲" }, { symbol: "B", name: "乙" }] }, { id: "b", items: [{ symbol: "A", name: "甲" }, { symbol: "C", name: "丙" }] }] },
    prices: { A: { bars: [["2026-12-10", 1, 1, 1, 100], ["2026-12-11", 1, 1, 1, 104]] }, B: { bars: [["2026-12-10", 1, 1, 1, 100], ["2026-12-11", 1, 1, 1, 96.4]] }, C: { bars: [["2026-12-10", 1, 1, 1, 100], ["2026-12-11", 1, 1, 1, 103]] } } };
  const r = jackMovers(w, "2026-12-11");
  assert.deepEqual(r.gainers.map((m) => [m.symbol, m.change]), [["A", "+4.00%"]]);
  assert.deepEqual(r.losers.map((m) => [m.symbol, m.change]), [["B", "−3.60%"]]);
});

test("详情页「当日」走势图", async () => {
  const w = await import("../public/watch.js");
  const d = { symbol: "X", name: "X", bars: [], intraday: { date: "2026-12-11", prevClose: 10, points: [["09:30", 10.2], ["16:00", 9.5]] } };
  const html = w.stockHtml(d, esc, "1d");
  assert.match(html, /当日<\/a>/);
  assert.match(html, /虚线＝前收 10\.00/);
  assert.match(html, /w-down/);
  assert.match(w.stockHtml({ ...d, intraday: null }, esc, "1d"), /还没有当日走势/);
});
