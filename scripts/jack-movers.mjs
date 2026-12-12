// 杰克关注涨跌榜的候选：每日看盘自选名单里，某个交易日涨跌超过 3.5% 的股票（按 content/watch/prices 的收盘价算）。
// 收盘后的定时任务用它列出名单，再给每只写「是什么」和「AI 分析」，放进 content/markets/movers.json 里 id 为 jack 的榜。
//   node scripts/jack-movers.mjs              最新美股交易日
//   node scripts/jack-movers.mjs 2026-12-11   指定日期
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadWatch } from "./watch-content.mjs";

export const THRESHOLD = 3.5;
const sign = (p) => (p > 0 ? "+" : "−") + Math.abs(p).toFixed(2) + "%";

export function jackMovers(w, day, threshold = THRESHOLD) {
  const seen = new Set(), out = [];
  for (const s of w.list.sectors) for (const i of s.items) {
    if (seen.has(i.symbol)) continue;
    seen.add(i.symbol);
    const bars = w.prices[i.symbol]?.bars || [];
    const k = bars.findIndex((b) => b[0] === day);
    if (k < 1) continue;
    const p = (bars[k][4] / bars[k - 1][4] - 1) * 100;
    if (Math.abs(p) >= threshold) out.push({ symbol: i.symbol, name: i.name, market: i.market || "US", sector: s.id, pct: Math.round(p * 100) / 100, change: sign(p) });
  }
  out.sort((a, b) => Math.abs(b.pct) - Math.abs(a.pct));
  return { day, threshold, gainers: out.filter((m) => m.pct > 0), losers: out.filter((m) => m.pct < 0) };
}

export function latestUsDay(w) {
  const days = w.list.sectors.flatMap((s) => s.items).filter((i) => !i.market).map((i) => w.prices[i.symbol]?.bars.at(-1)?.[0]).filter(Boolean).sort();
  return days[Math.floor(days.length / 2)] || "";
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const w = loadWatch(path.join(fileURLToPath(new URL("../", import.meta.url))));
  const day = process.argv[2] || latestUsDay(w);
  console.log(JSON.stringify(jackMovers(w, day), null, 2));
}
