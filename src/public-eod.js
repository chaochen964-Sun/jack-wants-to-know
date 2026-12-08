// Keeps the previous session's close on a newer bar so the page can show the day's change.
// In an upsert, table-qualified columns refer to the stored row before the update.
export const PRIOR_CLOSE_SQL = (oldDay, table = "portable_mk_public_eod") =>
  "CASE WHEN " + oldDay + " IS NOT NULL AND json_extract(excluded.data,'$.date')>" + oldDay +
  " AND json_extract(" + table + ".data,'$.close') IS NOT NULL" +
  " THEN json_set(excluded.data,'$.priorClose',json_extract(" + table + ".data,'$.close'),'$.priorDate'," + oldDay + ")" +
  " WHEN json_extract(excluded.data,'$.date')=" + oldDay +
  " AND json_extract(" + table + ".data,'$.priorClose') IS NOT NULL" +
  " THEN json_set(excluded.data,'$.priorClose',json_extract(" + table + ".data,'$.priorClose'),'$.priorDate',json_extract(" + table + ".data,'$.priorDate'))" +
  " ELSE excluded.data END";
const base = "https://vibistic-hq.github.io/vibistic-iex-data/v1/";
const sources = {
  iex: "IEX · Vibistic",
  terms: "https://www.iex.io/legal/hist-data-terms",
};
const dateOkay = (s) =>
  typeof s === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(s) &&
  !isNaN(Date.parse(s)) &&
  new Date(s).toISOString().slice(0, 10) === s;
const symbolAtSource = (s) => s.replace("-", ".");
const sourceURL = (s) =>
  base + "s/" + encodeURIComponent(symbolAtSource(s)) + ".json";

export function eodSchema(db) {
  return [
    db.prepare(
      "CREATE TABLE IF NOT EXISTS portable_mk_public_eod(owner TEXT NOT NULL,symbol TEXT NOT NULL,tradeDay TEXT,data TEXT,checked TEXT,issue TEXT,PRIMARY KEY(owner,symbol))",
    ),
    db.prepare(
      "CREATE TABLE IF NOT EXISTS portable_mk_eod_check(owner TEXT PRIMARY KEY,started INTEGER NOT NULL,asOf TEXT,issue TEXT)",
    ),
  ];
}
export async function readPublicEod(db, owner, watch) {
  const records = await db
    .prepare("SELECT symbol,data,issue FROM portable_mk_public_eod WHERE owner=?")
    .bind(owner)
    .all();
  const job = await db
    .prepare("SELECT issue FROM portable_mk_eod_check WHERE owner=?")
    .bind(owner)
    .first();
  const rows = new Map(records.results.map((r) => [r.symbol, r]));
  return Object.fromEntries(
    watch.map((i) => {
      const row = rows.get(i.symbol);
      const unsupported = i.exchange === "ASX";
      let eod = row?.data ? JSON.parse(row.data) : null;
      if (unsupported) eod = null;
      const eodReason = unsupported
        ? "澳股 ASX 日终数据尚缺可免注册并授权本站缓存的来源。"
        : row?.issue ||
          job?.issue ||
          (eod ? "" : "尚无已保存的 IEX 日线，可同步名单。");
      return [i.symbol, { eod, eodReason }];
    }),
  );
}

async function readJson(url) {
  const response = await fetch(url, {
    redirect: "manual",
    signal: AbortSignal.timeout(14000),
    headers: { Accept: "application/json" },
  });
  if (!response.ok)
    throw Error(
      response.status === 404
        ? "IEX 发布目录没有该证券。"
        : response.status === 429
          ? "免费来源暂时限流。"
          : "无法读取公开行情来源（HTTP " + response.status + "）。",
    );
  if (!response.headers.get("content-type")?.toLowerCase().includes("json"))
    throw Error("来源返回的内容不是行情 JSON。");
  return response.json();
}

// Adjusted bars can be multiplied by recorded units only within the same uninterrupted share basis.
function comparableSince(file, manifest, date) {
  if (file.generatedAt !== manifest.generatedAt || date !== manifest.asOf ||
      !Array.isArray(file.splits) || !Array.isArray(file.breaks)) return null;
  const first = String(file.bars[0]?.[0]);
  const span = [first.slice(0,4) + "-" + first.slice(4,6) + "-" + first.slice(6),
    ...file.splits.map(s => s?.date), ...file.breaks.map(b => b?.date)];
  if (!span.every(d => dateOkay(d) && d <= date)) return null;
  return span.sort().at(-1);
}

export function normalizeIex(file, item, manifest) {
  if (
    file?.v !== 1 ||
    file.source !== "IEX" ||
    file.symbol !== symbolAtSource(item.symbol) ||
    file.asOf !== manifest.asOf ||
    item.currency !== "USD" ||
    !["NASDAQ", "NYSE", "NYSEARCA"].includes(item.exchange)
  )
    throw Error("来源的代码、市场或发布批次不匹配。");
  if (file.coverage === "sparse")
    throw Error("该证券在 IEX 的成交稀疏，来源没有发布可靠日线。");
  if (file.coverage !== "ok" || !Array.isArray(file.bars) || !file.bars.length)
    throw Error("此证券暂无完整的 IEX 日线。");
  const last = file.bars.at(-1);
  if (!Array.isArray(last) || !Number.isSafeInteger(last[0]))
    throw Error("日线缺少有效的交易日期。");
  const [day, open, high, low, close, volume] = last;
  const digits = String(day);
  const date =
    digits.slice(0, 4) + "-" + digits.slice(4, 6) + "-" + digits.slice(6);
  if (
    !dateOkay(date) ||
    date > manifest.asOf ||
    (item.symbol === "SPCX" && date < "2026-06-12")
  )
    throw Error("证券交易日期与发布范围不符。");
  if (
    ![open, high, low, close].every(
      (n) => typeof n === "number" && Number.isFinite(n) && n > 0,
    ) ||
    high < Math.max(open, close, low) ||
    low > Math.min(open, close, high) ||
    !Number.isSafeInteger(volume) ||
    volume < 0
  )
    throw Error("来源的开高低收或成交量不完整。");
  return {
    date,
    comparableSince: comparableSince(file, manifest, date),
    open,
    high,
    low,
    close,
    volume,
    currency: "USD",
    source: sources.iex,
    sourceUrl: sourceURL(item.symbol),
    coverage: "IEX 单一交易所 · 常规时段 · 拆股调整",
    publishedAt: manifest.generatedAt,
    sourceAsOf: manifest.asOf,
    termsUrl: sources.terms,
    freshnessNote:
      date < manifest.asOf
        ? "该证券最后有记录的交易日早于来源更新日。"
        : "收盘后延迟发布（通常 T+1 或更晚）",
  };
}

async function summary(db, owner, watch, updated, asOf, unchanged) {
  const quotes = Object.values(await readPublicEod(db, owner, watch));
  const available = quotes.filter((q) => q.eod).length;
  return {
    updated,
    available,
    missing: watch.length - available,
    asOf,
    unchanged,
  };
}

export async function readIexManifest(now) {
  const m = await readJson(base + "manifest.json");
  const todayNY = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(now));
  if (
    m?.v !== 1 ||
    m.source !== "IEX" ||
    !dateOkay(m.asOf) ||
    m.asOf > todayNY ||
    !Number.isFinite(Date.parse(m.generatedAt)) ||
    Date.parse(m.generatedAt) > now + 300000
  )
    throw Error("公开来源的发布日期无效。");
  return m;
}

export async function cacheIexBars(db, owner, items, m) {
  const old = await db
    .prepare("SELECT symbol,checked,issue FROM portable_mk_public_eod WHERE owner=?")
    .bind(owner)
    .all();
  const cached = new Map(old.results.map((r) => [r.symbol, r]));
  const todo = items.filter(
    (i) => cached.get(i.symbol)?.checked !== m.generatedAt,
  );
  // Bound concurrency on the source and stay below the Worker subrequest limit even for large custom lists.
  const todoBatch = todo.slice(0, 32);
  for (let offset = 0; offset < todoBatch.length; offset += 4) {
    const writes = await Promise.all(
      todoBatch.slice(offset, offset + 4).map(async (i) => {
        try {
          const q = normalizeIex(await readJson(sourceURL(i.symbol)), i, m);
          return db
            .prepare(
              "INSERT INTO portable_mk_public_eod(owner,symbol,tradeDay,data,checked,issue) VALUES(?,?,?,?,?,NULL) ON CONFLICT(owner,symbol) DO UPDATE SET tradeDay=excluded.tradeDay,data=" + PRIOR_CLOSE_SQL("portable_mk_public_eod.tradeDay") + ",checked=excluded.checked,issue=NULL WHERE portable_mk_public_eod.tradeDay IS NULL OR (excluded.tradeDay>=portable_mk_public_eod.tradeDay AND excluded.checked>=coalesce(portable_mk_public_eod.checked,''))",
            )
            .bind(owner, i.symbol, q.date, JSON.stringify(q), m.generatedAt);
        } catch (err) {
          const message =
            err.name === "Error"
              ? err.message
              : "行情网络请求未完成，请稍后同步。";
          return db
            .prepare(
              "INSERT INTO portable_mk_public_eod(owner,symbol,checked,issue) VALUES(?,?,?,?) ON CONFLICT(owner,symbol) DO UPDATE SET checked=excluded.checked,issue=excluded.issue WHERE excluded.checked>=coalesce(portable_mk_public_eod.checked,'')",
            )
            .bind(owner, i.symbol, m.generatedAt, message);
        }
      }),
    );
    await db.batch(writes);
  }
  return todoBatch;
}

export async function syncPublicEod(
  db,
  owner,
  watch,
  { scheduled = false } = {},
) {
  const now = Date.now(),
    brisbaneOffset = 10 * 3600000,
    cutoff = scheduled
      ? Math.floor((now + brisbaneOffset) / 86400000) * 86400000 - brisbaneOffset - 1
      : now - 180000;
  const lock = await db
    .prepare(
      "INSERT INTO portable_mk_eod_check(owner,started) VALUES(?,?) ON CONFLICT(owner) DO UPDATE SET started=excluded.started WHERE started<=?",
    )
    .bind(owner, now, cutoff)
    .run();
  if (!lock.meta.changes) {
    const row = await db
      .prepare("SELECT asOf FROM portable_mk_eod_check WHERE owner=?")
      .bind(owner)
      .first();
    return summary(db, owner, watch, 0, row?.asOf || null, true);
  }
  const items = watch.filter(
    (i) => ["NYSE", "NASDAQ", "NYSEARCA"].includes(i.exchange) && i.currency === "USD",
  );
  if (!items.length) return summary(db, owner, watch, 0, null, true);
  let m;
  try {
    m = await readIexManifest(now);
  } catch (err) {
    const message =
      "本次未能读取 IEX 发布清单。" +
      (err.name === "Error" ? err.message : "请稍后同步。");
    await db
      .prepare("UPDATE portable_mk_eod_check SET issue=? WHERE owner=? AND started=?")
      .bind(message, owner, now)
      .run();
    throw Object.assign(Error(message), { clientStatus: 502 });
  }
  const todoBatch = await cacheIexBars(db, owner, items, m);
  await db
    .prepare(
      "UPDATE portable_mk_eod_check SET issue=NULL,asOf=? WHERE owner=? AND started=?",
    )
    .bind(m.asOf, owner, now)
    .run();
  const after = await db
    .prepare("SELECT symbol,checked,issue FROM portable_mk_public_eod WHERE owner=?")
    .bind(owner)
    .all();
  const wanted = new Set(todoBatch.map((i) => i.symbol));
  const updated = after.results.filter(
    (r) => wanted.has(r.symbol) && !r.issue && r.checked === m.generatedAt,
  ).length;
  return summary(db, owner, watch, updated, m.asOf, !todoBatch.length);
}
