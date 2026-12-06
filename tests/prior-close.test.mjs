import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { PRIOR_CLOSE_SQL } from "../src/public-eod.js";
import { priceMove } from "../public/closing-prices.js";

function store() {
  const db = new DatabaseSync(":memory:");
  db.exec("CREATE TABLE portable_mk_public_eod(owner TEXT,symbol TEXT,tradeDay TEXT,data TEXT,checked TEXT,issue TEXT,PRIMARY KEY(owner,symbol))");
  const upsert = db.prepare(
    "INSERT INTO portable_mk_public_eod(owner,symbol,tradeDay,data,checked,issue) VALUES(?,?,?,?,?,NULL) ON CONFLICT(owner,symbol) DO UPDATE SET tradeDay=excluded.tradeDay,data=" +
      PRIOR_CLOSE_SQL("portable_mk_public_eod.tradeDay") +
      ",checked=excluded.checked,issue=NULL WHERE portable_mk_public_eod.tradeDay IS NULL OR excluded.tradeDay>=portable_mk_public_eod.tradeDay",
  );
  const put = (date, close, checked) =>
    upsert.run("jack", "NVDA", date, JSON.stringify({ date, close }), checked);
  const read = () => JSON.parse(db.prepare("SELECT data FROM portable_mk_public_eod").get().data);
  return { put, read };
}

test("新交易日保存时记下上一交易日收盘价", () => {
  const s = store();
  s.put("2026-12-03", 165, "a");
  assert.equal(s.read().priorClose, undefined);
  s.put("2026-12-04", 152.1, "b");
  assert.deepEqual(s.read(), { date: "2026-12-04", close: 152.1, priorClose: 165, priorDate: "2026-12-03" });
  // Re-checking the same session keeps the earlier prior close instead of comparing a day with itself.
  s.put("2026-12-04", 152.2, "c");
  assert.equal(s.read().priorClose, 165);
  assert.equal(s.read().priorDate, "2026-12-03");
});

test("涨跌幅只在两个收盘价都可用时计算", () => {
  assert.deepEqual(priceMove({ date: "2026-12-04", close: 152.1, priorClose: 165, priorDate: "2026-12-03" }), {
    pct: (152.1 / 165 - 1) * 100, priorDate: "2026-12-03", big: true,
  });
  assert.equal(priceMove({ date: "2026-12-04", close: 100, priorClose: 98, priorDate: "2026-12-03" }).big, false);
  assert.equal(priceMove({ date: "2026-12-04", close: 100 }), null);
  assert.equal(priceMove({ date: "2026-12-04", close: 100, priorClose: 0, priorDate: "2026-12-03" }), null);
  assert.equal(priceMove({ date: "2026-12-04", close: 100, priorClose: 90, priorDate: "2026-12-05" }), null);
});

test("大幅变动只配同一股票、同一时段的报道", async () => {
  const { storiesFor, bigMoves, movesPanel } = await import("../public/closing-prices.js");
  const move = { symbol: "NVDA", date: "2026-12-04", priorDate: "2026-12-03", pct: -7.8 };
  const stories = [
    { symbols: ["NVDA"], title: "当天", publishedAt: "2026-12-04T21:00:00Z", url: "https://example.com/1" },
    { symbols: ["NVDA"], title: "太早", publishedAt: "2026-11-30T00:00:00Z", url: "https://example.com/2" },
    { symbols: ["AAPL"], title: "别的公司", publishedAt: "2026-12-04T10:00:00Z", url: "https://example.com/3" },
  ];
  assert.deepEqual(storiesFor(move, stories).map((s) => s.title), ["当天"]);
  const items = [
    { symbol: "NVDA", currency: "USD", expectedDate: "2026-12-04", eod: { date: "2026-12-04", close: 152.1, priorClose: 165, priorDate: "2026-12-03" } },
    { symbol: "AAPL", currency: "USD", expectedDate: "2026-12-04", eod: { date: "2026-12-04", close: 351, priorClose: 350, priorDate: "2026-12-03" } },
    { symbol: "OLD", currency: "USD", expectedDate: "2026-12-04", eod: { date: "2026-12-02", close: 10, priorClose: 20, priorDate: "2026-12-01" } },
  ];
  assert.deepEqual(bigMoves(items).map((m) => m.symbol), ["NVDA"]);
  const esc = (s) => String(s).replace(/[&<>"']/g, "");
  assert.match(movesPanel(bigMoves(items), stories, esc), /当天/);
  assert.equal(movesPanel([], stories, esc), "");
});
