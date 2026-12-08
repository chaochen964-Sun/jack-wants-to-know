import test from "node:test";
import assert from "node:assert/strict";
import { openDB } from "../scripts/db.mjs";
import { marketsApi, ledger, tickMarkets } from "../src/markets.js";
function harness() {
  const db = openDB(":memory:"),
    env = { DB: db };
  const call = async (path, body, owner = "jack") => {
    const u = "/api/markets/" + path,
      req = new Request(
        "https://private.invalid" + u,
        body === undefined
          ? {}
          : { method: "POST", body: JSON.stringify(body) },
      );
    const r = await marketsApi(req, env, u, owner);
    return { status: r.status, data: await r.json() };
  };
  return { db, env, call };
}
test("private watchlist, optimistic edits, account isolation, idempotent ledger, unknown costs", async () => {
  const { db, call } = harness();
  try {
    assert.equal((await call("watchlist", undefined, "")).status, 401);
    let w = (await call("watchlist")).data;
    assert.equal(w.items.length, 60);
    assert.equal(
      w.items.every((i) => i.quote === null),
      true,
    );
    assert.equal(
      (
        await call("watchlist", {
          version: 0,
          action: "add",
          symbol: "IONQ",
          exchange: "NASDAQ",
        })
      ).status,
      200,
    );
    assert.equal(
      (await call("watchlist", undefined, "separate")).data.items.length,
      60,
    );
    assert.equal(
      (await call("account", { version: 0, holder: "测试", alias: "过期" }))
        .status,
      409,
    );
    assert.equal((await call("refresh", { symbol: "NVDA" })).status, 409);
    await call("account", { version: 1, holder: "甲", alias: "主账户" });
    await call("account", { version: 2, holder: "乙", alias: "主账户" });
    let p = (await call("portfolio")).data;
    assert.equal(p.positions.length, 0);
    assert.equal(p.accounts.length, 2);
    const entry = {
      id: crypto.randomUUID(),
      symbol: "AAPL",
      date: "2025-08-01",
      quantity: "3",
      kind: "opening",
      price: "",
      currency: "USD",
    };
    const one = { ...entry, version: 3, account: p.accounts[0].id };
    assert.equal((await call("entry", one)).status, 200);
    assert.equal((await call("entry", one)).data.repeated, true);
    assert.equal(
      (
        await call("entry", {
          ...one,
          id: crypto.randomUUID(),
          version: 4,
          account: p.accounts[1].id,
          price: 10,
        })
      ).status,
      200,
    );
    p = (await call("portfolio")).data;
    assert.equal(p.positions.length, 2);
    assert.equal(p.positions[0].basis, null);
    assert.equal(p.positions[1].basis, 30);
    assert.equal(
      (
        await call("entry", {
          ...one,
          id: crypto.randomUUID(),
          version: 5,
          kind: "sell",
          quantity: 4,
          price: 5,
        })
      ).status,
      400,
    );
    assert.equal(
      (
        await call("watchlist", {
          version: 5,
          action: "remove",
          symbol: "AAPL",
        })
      ).status,
      200,
    );
    assert.equal((await call("portfolio")).data.positions.length, 2);
    assert.equal(
      (await call("entry-edit", { ...one, version: 6, price: 11 })).status,
      200,
    );
    assert.equal((await call("portfolio")).data.positions[0].basis, 33);
  } finally {
    db.close();
  }
});
test("paid quote grants, cached read, currency mismatch, rate lock and last-good fallback", async (t) => {
  const { db, env, call } = harness();
  const sample = {
    symbol: "AAPL",
    name: "Apple",
    mic_code: "XNAS",
    currency: "USD",
    datetime: "2025-07-10",
    close: "110",
    previous_close: "100",
    is_market_open: false,
    high: "112",
    low: "99",
    volume: "1234",
    last_quote_at: 1752181200,
  };
  let body = sample;
  const spy = t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(new URL(url).hostname, "api.twelvedata.com");
    assert.ok(options.headers.Authorization);
    return Response.json(body);
  });
  try {
    Object.assign(env, {
      TWELVE_DATA_API_KEY: "test-fixture",
      MARKET_STORAGE_APPROVED: "yes",
      MARKET_US_MODE: "delayed",
    });
    const r = await call("refresh", { symbol: "AAPL" });
    assert.equal(r.status, 200);
    assert.equal(r.data.quote.price, 110);
    const saved = (await call("stock/AAPL")).data.item.quote;
    assert.equal(saved.price, 110);
    assert.equal((await call("refresh", { symbol: "AAPL" })).status, 429);
    assert.equal(spy.mock.calls.length, 1);
    db.prepare("UPDATE portable_mk_quote SET lastAttempt=0").run();
    body = { ...sample, currency: "AUD" };
    assert.equal((await call("refresh", { symbol: "AAPL" })).status, 502);
    const fallback = (await call("stock/AAPL")).data.item;
    assert.ok(fallback.lastError);
    assert.equal(fallback.quote.price, 110);
    const status = await tickMarkets(env);
    assert.equal(status.attempted, 0);
    env.MARKET_STORAGE_APPROVED = "";
    assert.equal((await call("stock/AAPL")).data.item.quote, null);
  } finally {
    db.close();
  }
});
test("weighted cost, separate pools, sale proceeds, completed-day equity and stale quote", () => {
  const account = "a",
    symbol = "NVDA",
    currency = "USD";
  const t = (kind, date, quantity, price, fee = 0, sequence = 0) => ({
    account,
    symbol,
    currency,
    kind,
    date,
    quantity,
    price,
    fee,
    sequence,
  });
  const rows = [
    t("opening", "2025-01-01", 10, 100),
    t("buy", "2025-01-02", 10, 110, 2),
    t("sell", "2025-01-03", 5, 120, 1),
  ];
  const quote = {
    currency,
    price: 120,
    previous: 115,
    close: 120,
    tradeDate: "2025-01-03",
    quality: "eod",
  };
  const p = ledger(rows, { NVDA: { quote } })[0];
  assert.equal(p.quantity, 15);
  assert.equal(p.marketValue, 1800);
  assert.equal(p.basis, 1576.5);
  assert.equal(p.dayPnl, 99);
  assert.equal(p.total, 297);
  assert.equal(
    ledger(rows, { NVDA: { quote: { ...quote, tradeDate: "2025-01-02" } } })[0]
      .marketValue,
    null,
  );
  assert.equal(
    ledger(rows, { NVDA: { quote: { ...quote, currency: "AUD" } } })[0]
      .marketValue,
    null,
  );
  assert.equal(
    ledger(rows, {
      NVDA: { quote: { ...quote, close: null, quality: "realtime" } },
    })[0].dayPnl,
    null,
  );
});
test("IANA renders New York and Brisbane through opposite seasonal offsets", () => {
  const wall = (s, z) =>
    new Intl.DateTimeFormat("en-GB", {
      timeZone: z,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).format(new Date(s));
  assert.equal(wall("2026-07-01T13:30:00Z", "America/New_York"), "09:30");
  assert.equal(wall("2026-07-01T13:30:00Z", "Australia/Brisbane"), "23:30");
  assert.equal(wall("2026-01-05T14:30:00Z", "America/New_York"), "09:30");
  assert.equal(wall("2026-01-05T14:30:00Z", "Australia/Brisbane"), "00:30");
});
