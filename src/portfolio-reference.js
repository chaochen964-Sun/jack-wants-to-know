import { cacheIexBars, readIexManifest } from "./public-eod.js";

// This data is only for the separately-labelled private reference value, never for P&L.
export async function refreshPortfolioReferences(db, owner, targets, now) {
  const items = targets.filter(t => t.currency === "USD" && ["NASDAQ","NYSE"].includes(t.exchange));
  if (!items.length) return;
  const manifest = await readIexManifest(now.getTime());
  await cacheIexBars(db, owner, items, manifest);
}

export async function withPortfolioReferences(db, owner, positions, entries, completedDay) {
  if (!positions.some(p => p.currency === "USD" && p.quantity > 0)) return positions;
  const { results } = await db.prepare(
    "SELECT symbol,data FROM portable_mk_public_eod WHERE owner=? AND data IS NOT NULL AND issue IS NULL"
  ).bind(owner).all();
  const bars = new Map(results.map(r => [r.symbol, JSON.parse(r.data)]));
  const latest = new Map();
  const key = p => [p.account,p.symbol,p.currency].join("|");
  for (const entry of entries) {
    const id = key(entry);
    if (entry.date > (latest.get(id) || "")) latest.set(id, entry.date);
  }

  return positions.map(p => {
    const e = bars.get(p.symbol), lastEntry = latest.get(key(p));
    if (!e || !(p.quantity > 0) || p.currency !== "USD" || p.symbol.endsWith(".AX") ||
        e.source !== "IEX · Vibistic" || e.currency !== "USD" || !lastEntry ||
        !e.comparableSince || p.start < e.comparableSince || e.date !== e.sourceAsOf ||
        e.date <= lastEntry || e.date <= (p.quoteDate || "") || e.date > completedDay ||
        !(e.volume > 0) || !Number.isFinite(e.close) || !(e.close > 0)) return p;
    return {...p, reference:{date:e.date,close:e.close,currency:e.currency,marketValue:p.quantity*e.close,
      source:e.source,sourceUrl:e.sourceUrl,termsUrl:e.termsUrl}};
  });
}
