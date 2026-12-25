import test from "node:test";
import assert from "node:assert/strict";
import { putBoard, hasCloses, sessionLabel } from "../scripts/jack-movers.mjs";

// 三只美股 + 一只加密货币：AAA 涨 5%，BBB 跌 4%，CCC 只涨 1%（不上榜），ETH 涨 6%。
const bars = (prev, close, day = "2026-12-18") => ({ bars: [["2026-12-17", prev, prev, prev, prev, 1], [day, close, close, close, close, 1]] });
const watch = () => ({
  list: { sectors: [
    { id: "ai", title: "半导体与 AI", items: [{ symbol: "AAA", name: "甲公司" }, { symbol: "BBB", name: "乙基金" }, { symbol: "CCC", name: "丙公司" }] },
    { id: "crypto", title: "加密与网安", items: [{ symbol: "ETH", name: "以太坊", market: "crypto" }] },
  ] },
  prices: { AAA: bars(100, 105), BBB: bars(100, 96), CCC: bars(100, 101), ETH: bars(100, 106) },
  companies: { AAA: { about: "甲公司做 AI 芯片。总部在加州。" }, BBB: { about: "BBB 是两倍做多的 ETF。" } },
});
const us = { id: "us", session: "2026-12-18" };

test("杰克关注榜：收盘价到了就出待补原因的榜，放第一个", () => {
  const w = watch(), movers = { boards: [us] };
  assert.equal(putBoard(w, movers, "2026-12-18"), true);
  const b = movers.boards[0];
  assert.equal(b.id, "jack");
  assert.equal(b.session, "2026-12-18");
  assert.equal(b.pending, true);
  assert.deepEqual(b.gainers.map((m) => [m.symbol, m.change, m.kind]), [["ETH", "+6.00%", "加密货币"], ["AAA", "+5.00%", "公司"]]);
  assert.deepEqual(b.losers.map((m) => [m.symbol, m.change, m.kind]), [["BBB", "−4.00%", "基金"]]);
  assert.equal(b.gainers[1].about, "甲公司做 AI 芯片。");
  assert.match(b.gainers[0].about, /以太坊/);
  assert.ok([...b.gainers, ...b.losers].every((m) => m.pending && m.sources[0][1].startsWith("https://finance.yahoo.com/quote/")));
  assert.match(b.gainers[0].sources[0][1], /ETH-USD/);
  assert.equal(movers.boards[1], us);
});

test("杰克关注榜：收盘价没到不出榜；写好原因的不覆盖；pending 的保留已写好的那几只", () => {
  const w = watch();
  for (const s of ["AAA", "BBB", "CCC"]) w.prices[s] = bars(100, 100, "2026-12-16");
  assert.equal(hasCloses(w, "2026-12-18"), false);
  assert.equal(putBoard(w, { boards: [us] }, "2026-12-18"), false);

  const done = { id: "jack", session: "2026-12-18", gainers: [], losers: [] };
  const w1 = watch(); w1.prices.ETH = bars(100, 106, "2026-12-16");
  assert.equal(putBoard(w1, { boards: [done, us] }, "2026-12-18"), false); // AAA、BBB 不在榜上也不加：写好的榜不重排股票

  const movers = { boards: [us] };
  putBoard(watch(), movers, "2026-12-18");
  const aaa = movers.boards[0].gainers[1];
  Object.assign(aaa, { why: "发布新芯片。", pending: undefined });
  delete aaa.pending;
  assert.equal(putBoard(watch(), movers, "2026-12-18"), false); // 名单没变，不用改
  const w2 = watch(); w2.prices.AAA = bars(100, 107);
  assert.equal(putBoard(w2, movers, "2026-12-18"), true);
  const kept = movers.boards[0].gainers.find((m) => m.symbol === "AAA");
  assert.equal(kept.why, "发布新芯片。");
  assert.equal(kept.change, "+7.00%");
  assert.equal(kept.pending, undefined);
});

test("杰克关注榜：交易日说明换算到布里斯班", () => {
  assert.equal(sessionLabel("2026-12-18"), "美东周五收盘，即布里斯班周六早上（澳股是周五澳交所收盘）");
});

test("杰克关注榜：写好原因后加密货币才收盘，只把漏掉的币补进榜并重新标 pending", () => {
  const late = watch(); late.prices.ETH = bars(100, 106, "2026-12-16"); // ETH 当天的日线还没到
  const movers = { boards: [us] };
  putBoard(late, movers, "2026-12-18");
  const done = movers.boards[0];
  assert.equal(done.gainers.some((m) => m.symbol === "ETH"), false);
  for (const m of [...done.gainers, ...done.losers]) { m.why = "写好的原因。"; delete m.pending; }
  done.summary = "AI 分析：写好的总结。"; delete done.pending;
  const before = structuredClone(done);

  assert.equal(putBoard(late, movers, "2026-12-18"), false); // 币价没到，不动
  const w = watch(); w.prices.AAA = bars(100, 101); // 股票收盘价之后有变，也不影响写好的榜
  assert.equal(putBoard(w, movers, "2026-12-18"), true);
  const b = movers.boards[0];
  assert.equal(b.pending, true);
  assert.deepEqual(b.gainers.map((m) => [m.symbol, m.change, Boolean(m.pending)]), [["ETH", "+6.00%", true], ["AAA", "+5.00%", false]]);
  assert.deepEqual(b.gainers[1], before.gainers[0]);
  assert.deepEqual(b.losers, before.losers);
  assert.match(b.summary, /^AI 分析：写好的总结。.*以太坊（\+6\.00%）/);
  assert.equal(movers.boards[1], us);

  assert.equal(putBoard(w, movers, "2026-12-18"), false); // 等补原因期间再跑，总结和名单都不会被重出的榜盖掉
  delete b.gainers[0].pending; delete b.pending;
  assert.equal(putBoard(w, movers, "2026-12-18"), false); // 补完就不再改
});
