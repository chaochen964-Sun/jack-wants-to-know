import test from "node:test";
import assert from "node:assert/strict";
import { openDB } from "../scripts/db.mjs";
import {
  eodSchema,
  syncPublicEod,
  readPublicEod,
  normalizeIex,
} from "../src/public-eod.js";
const us = { symbol: "BRK-B", exchange: "NYSE", currency: "USD" },
  au = { symbol: "BHP.AX", exchange: "ASX", currency: "AUD" };
const published = {
  v: 1,
  source: "IEX",
  asOf: "2026-11-16",
  generatedAt: "2026-11-17T18:00:00Z",
};
const data = {
  ...published,
  symbol: "BRK.B",
  coverage: "ok",
  bars: [[20261116, 100, 110, 90, 105, 1024, 101]],
};
test("免注册参考日线单独缓存，重复同步不重拉，失败和旧批次保留较新交易日", async (t) => {
  const db = openDB(":memory:");
  t.after(() => db.close());
  await db.batch(eodSchema(db));
  t.mock.timers.enable({
    apis: ["Date"],
    now: new Date("2026-11-18T00:40:00Z"),
  });
  let manifest = published,
    fixture = data;
  const f = t.mock.method(globalThis, "fetch", async (url) =>
    Response.json(url.includes("manifest") ? manifest : fixture),
  );
  const run = () => syncPublicEod(db, "owner", [us, au]);
  assert.equal((await run()).available, 1);
  assert.equal(f.mock.calls.length, 2);
  const first = await readPublicEod(db, "owner", [us, au]);
  assert.equal(first["BRK-B"].eod.volume, 1024);
  assert.equal(first["BHP.AX"].eod, null);
  assert.match(first["BHP.AX"].eodReason, /ASX/);
  assert.equal((await readPublicEod(db, "another", [us]))["BRK-B"].eod, null);
  assert.equal((await run()).unchanged, true);
  assert.equal(f.mock.calls.length, 2);
  t.mock.timers.tick(3600001);
  await run();
  assert.equal(f.mock.calls.length, 3);
  t.mock.timers.tick(3600001);
  manifest = {
    ...manifest,
    asOf: "2026-11-17",
    generatedAt: "2026-11-18T00:45:00Z",
  };
  fixture = { ...fixture, asOf: manifest.asOf, coverage: "sparse" };
  assert.equal((await run()).available, 1);
  assert.match(
    (await readPublicEod(db, "owner", [us]))["BRK-B"].eodReason,
    /稀疏/,
  );
  assert.equal(
    (await readPublicEod(db, "owner", [us]))["BRK-B"].eod.date,
    "2026-11-16",
  );
  assert.throws(() =>
    normalizeIex(
      { ...data, bars: [[20261116, 100, 90, 100, 95, -4]] },
      us,
      published,
    ),
  );
  assert.throws(() => normalizeIex({ ...data, symbol: "AAPL" }, us, published));
});
