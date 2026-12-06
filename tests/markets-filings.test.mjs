import test from "node:test";
import assert from "node:assert/strict";
import { openDB } from "../scripts/db.mjs";
import { marketsApi, tickMarkets } from "../src/markets.js";

test("SEC filings work independently of prices, verify issuer, keep prior results and run once per ticker/day", async (t) => {
  const db = openDB(":memory:"),
    env = { DB: db };
  const post = async (route, body, method = "POST") => {
    const p = "/api/markets/" + route;
    return marketsApi(
      new Request("https://private.invalid" + p, {
        method,
        ...(method === "GET" ? {} : { body: JSON.stringify(body) }),
      }),
      env,
      p,
      "jack",
    );
  };
  const symbols = {
    "0000320193": "AAPL",
    "0001045810": "NVDA",
    "0000789019": "MSFT",
    "0001652044": "GOOG",
    "0001018724": "AMZN",
  };
  let wrong = false;
  const spy = t.mock.method(globalThis, "fetch", async (url, options) => {
    const u = new URL(url),
      id = u.pathname.match(/CIK(\d{10})\.json$/)?.[1];
    assert.equal(u.hostname, "data.sec.gov");
    assert.ok(id);
    assert.ok(!u.search);
    assert.ok(options.headers["User-Agent"].includes("edgar@example.invalid"));
    const ticker = symbols[id] || "other";
    return Response.json({
      cik: Number(id),
      tickers: wrong
        ? ["WRONG"]
        : ticker === "GOOG"
          ? ["GOOG", "GOOGL"]
          : [ticker],
      filings: {
        recent: {
          form: ["10-Q", "8-K"],
          accessionNumber: ["0000320193-25-000001", "0000320193-25-000002"],
          filingDate: ["2025-07-30", "2025-07-31"],
          reportDate: ["2025-06-30", "2025-07-30"],
          items: ["", "2.02,9.01"],
        },
      },
    });
  });
  try {
    assert.equal((await post("filings", { symbol: "AAPL" })).status, 409);
    env.SEC_CONTACT_EMAIL = "edgar@example.invalid";
    const first = await post("filings", { symbol: "AAPL" });
    assert.equal(first.status, 200);
    assert.equal((await first.json()).count, 2);
    assert.equal((await post("filings", { symbol: "AAPL" })).status, 429);
    const history = await (await post("stock/AAPL", null, "GET")).json();
    assert.equal(spy.mock.calls.length, 1);
    assert.equal(history.events[0].kind, "earnings");
    assert.equal(history.events[0].date, "2025-07-30");
    assert.ok(history.events[0].title.includes("2025-06-30"));
    assert.ok(
      history.events[0].url.startsWith(
        "https://www.sec.gov/Archives/edgar/data/320193/",
      ),
    );
    db.prepare("UPDATE portable_mk_filings SET attempt=0").run();
    wrong = true;
    assert.equal((await post("filings", { symbol: "AAPL" })).status, 502);
    const fallback = await (await post("stock/AAPL", null, "GET")).json();
    assert.equal(fallback.events.length, 2);
    assert.ok(fallback.filings.error);
    wrong = false;
    assert.equal(
      (await post("schedule", { enabled: true, time: "00:00", version: 0 }))
        .status,
      200,
    );
    const result = await tickMarkets(env);
    assert.equal(result.attempted, 3);
    assert.equal(
      db
        .prepare("SELECT count(*) AS n FROM portable_mk_job WHERE owner='jack'")
        .first("n"),
      3,
    );
    const run2 = await tickMarkets(env);
    assert.equal(run2.attempted, 3);
    assert.equal(
      db
        .prepare("SELECT count(*) AS n FROM portable_mk_job WHERE owner='jack'")
        .first("n"),
      6,
    );
    assert.equal(
      spy.mock.calls.filter((c) =>
        String(c.arguments[0]).includes("CIK0000320193"),
      ).length,
      2,
    );
  } finally {
    db.close();
  }
});
