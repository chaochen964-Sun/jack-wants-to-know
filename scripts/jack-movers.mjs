// 杰克关注涨跌榜：每日看盘自选名单里，某个交易日涨跌超过 3.5% 的股票（按 content/watch/prices 的收盘价算）。
//   node scripts/jack-movers.mjs                     列出最新美股交易日的名单（JSON）
//   node scripts/jack-movers.mjs 2026-12-11          列出指定日期的名单
//   node scripts/jack-movers.mjs --write             把名单写成 id 为 jack 的榜，放进当前涨跌榜那天（content/markets/movers.json）
//   node scripts/jack-movers.mjs --write 2026-12-17  补往日：写进 content/markets/history/2026-12-17.json
// 收盘更新任务跑的时候，看盘收盘价常常还没抓到，所以出榜交给每日看盘 GitHub Action（daily-watch.yml）：
// 它抓完收盘价就运行 --write。Action 不会写分析，所以先写 pending: true 的榜——「是什么」取公司资料第一句，
// 「AI 分析」写「稍后补上」；之后「杰克关注补原因」定时任务找出 pending 的榜，逐只查报道写原因，再去掉 pending。
// 已经写好原因（没有 pending）的榜不会被覆盖，只有一种例外：比特币、以太坊的日线按世界时零点收盘，
// 比美股晚三四个小时，榜常常已经写好了。币价到了、涨跌也超过 3.5% 时，只把漏掉的币加进去并重新标 pending，其他股票原样不动。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadWatch } from "./watch-content.mjs";
import { yahooSymbol } from "./fetch-watch.mjs";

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

// 那天的美股自选股里，至少一半已经有收盘价，才算「收盘价到了」。
export function hasCloses(w, day) {
  const us = w.list.sectors.flatMap((s) => s.items).filter((i) => !i.market);
  return us.filter((i) => w.prices[i.symbol]?.bars.some((b) => b[0] === day)).length >= us.length / 2;
}

const WEEK = "日一二三四五六";
export function sessionLabel(day) {
  const d = new Date(day + "T12:00:00Z").getUTCDay();
  return "美东周" + WEEK[d] + "收盘，即布里斯班周" + WEEK[(d + 1) % 7] + "早上（澳股是周" + WEEK[d] + "澳交所收盘）";
}

// 公司资料第一句当「是什么」，没有资料就写名称和板块。
function aboutOf(w, item, sector) {
  const a = w.companies[item.symbol]?.about || "";
  const first = a.split("。")[0];
  if (first.length > 80) {
    const cut = first.slice(0, 80).lastIndexOf("，");
    return first.slice(0, cut > 20 ? cut : 80) + (cut > 20 ? "。" : "…");
  }
  if (first) return first + "。";
  return item.name + "，每日看盘「" + sector.title + "」板块里的" + (item.market === "crypto" ? "加密货币" : "股票") + "。";
}
function kindOf(w, item) {
  if (item.market === "crypto") return "加密货币";
  return /ETF|基金/.test(w.companies[item.symbol]?.about || "") ? "基金" : "公司";
}

// 一只还没写原因的股票或加密货币。
function pendingItem(w, m, why) {
  const sector = w.list.sectors.find((s) => s.items.some((i) => i.symbol === m.symbol));
  const item = sector.items.find((i) => i.symbol === m.symbol);
  return {
    symbol: m.symbol, name: m.name, kind: kindOf(w, item), change: m.change, about: aboutOf(w, item, sector),
    why, sources: [["Yahoo Finance 行情", "https://finance.yahoo.com/quote/" + encodeURIComponent(yahooSymbol(item)) + "/"]],
    pending: true,
  };
}

// 已经写过原因的榜：没有 pending，或者只是补了币重新标 pending（总结仍是写好的「AI 分析：…」），这种也不能整榜重出。
const isWritten = (b) => !b.pending || /^AI 分析：/.test(b.summary || "");

// 写好原因的榜漏掉的加密货币（日线比美股晚收）：只加这几只，返回新榜；没有漏就返回 null。
export function addLateCrypto(w, board) {
  const have = new Set([...board.gainers, ...board.losers].map((m) => m.symbol));
  const { gainers, losers } = jackMovers(w, board.session, board.threshold);
  const late = (list) => list.filter((m) => m.market === "crypto" && !have.has(m.symbol));
  const added = [...late(gainers), ...late(losers)];
  if (!added.length) return null;
  const size = (m) => Math.abs(parseFloat(m.change.replace("−", "-")));
  const merge = (old, list) => [...old, ...late(list).map((m) => pendingItem(w, m, "原因分析稍后补上：加密货币的日收盘价比美股晚几个小时，刚补进榜。"))].sort((a, b) => size(b) - size(a));
  return {
    ...board,
    summary: (board.summary || "") + "另外，" + added.map((m) => m.name + "（" + m.change + "）").join("、") + "收盘较晚，刚补进榜，原因稍后补上。",
    gainers: merge(board.gainers, gainers), losers: merge(board.losers, losers), pending: true,
  };
}

// 生成待补原因的杰克关注榜。old 是同一天已有的 pending 榜：已经写好原因的那几只（没有 pending）原样保留。
export function pendingBoard(w, day, old) {
  const { gainers, losers } = jackMovers(w, day);
  const kept = new Map([...(old?.gainers || []), ...(old?.losers || [])].filter((m) => !m.pending).map((m) => [m.symbol, m]));
  const toItem = (m) => {
    const k = kept.get(m.symbol);
    return k ? { ...k, change: m.change } : pendingItem(w, m, "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。");
  };
  return {
    id: "jack", title: "杰克关注", universe: "每日看盘自选名单（涨跌超过 " + THRESHOLD + "%）", session: day, sessionLabel: sessionLabel(day), threshold: THRESHOLD,
    summary: "自选名单里这天有 " + gainers.length + " 只涨超 " + THRESHOLD + "%、" + losers.length + " 只跌超 " + THRESHOLD + "%（按每日看盘收盘价算）。逐只的原因分析稍后补上。",
    source: "每日看盘收盘价（Yahoo Finance）", url: "https://finance.yahoo.com/markets/stocks/most-active/",
    gainers: gainers.map(toItem), losers: losers.map(toItem), pending: true,
  };
}

// 把杰克关注榜放进 movers（{ boards }）的第一个：没有就加，pending 的就更新，写好原因的只补漏掉的加密货币。返回是否改了。
export function putBoard(w, movers, day) {
  const i = movers.boards.findIndex((b) => b.id === "jack");
  const old = i >= 0 ? movers.boards[i] : null;
  if (old && old.session === day && isWritten(old)) {
    const more = addLateCrypto(w, old);
    if (more) movers.boards = movers.boards.map((b) => (b === old ? more : b));
    return Boolean(more);
  }
  if (!hasCloses(w, day)) return false;
  const board = pendingBoard(w, day, old && old.session === day ? old : null);
  if (old && JSON.stringify(old) === JSON.stringify(board)) return false;
  movers.boards = [board, ...movers.boards.filter((b) => b.id !== "jack")];
  return true;
}

export function writeBoard(root, day) {
  const w = loadWatch(root);
  const moversFile = path.join(root, "content/markets/movers.json");
  const movers = JSON.parse(fs.readFileSync(moversFile, "utf8"));
  const current = movers.boards.filter((b) => b.id !== "jack").map((b) => b.session).sort().pop();
  day ||= current;
  const file = day === current ? moversFile : path.join(root, "content/markets/history", day + ".json");
  if (!fs.existsSync(file)) return day + " 没有涨跌榜记录，不写杰克关注榜。";
  const doc = file === moversFile ? movers : JSON.parse(fs.readFileSync(file, "utf8"));
  const target = file === moversFile ? doc : doc.movers;
  if (!hasCloses(w, day)) return day + " 的看盘收盘价还没到，先不出杰克关注榜。";
  if (!putBoard(w, target, day)) return day + " 的杰克关注榜不用改。";
  fs.writeFileSync(file, JSON.stringify(doc, null, 2) + "\n");
  const b = target.boards.find((x) => x.id === "jack");
  return day + " 写好杰克关注榜：涨 " + b.gainers.length + " 只、跌 " + b.losers.length + " 只，" + [...b.gainers, ...b.losers].filter((m) => m.pending).length + " 只等补原因。";
}

// 币价有时拖到下一个交易日的榜都出了才抓到，所以顺便看一下最近几天的往日记录，漏了币就补进去。
export function topUpHistory(root, count = 3) {
  const w = loadWatch(root), dir = path.join(root, "content/markets/history"), out = [];
  for (const name of fs.readdirSync(dir).filter((f) => /^\d{4}-\d\d-\d\d\.json$/.test(f)).sort().slice(-count)) {
    const file = path.join(dir, name), doc = JSON.parse(fs.readFileSync(file, "utf8"));
    const old = doc.movers?.boards.find((b) => b.id === "jack");
    if (!old || !isWritten(old) || !putBoard(w, doc.movers, old.session)) continue;
    fs.writeFileSync(file, JSON.stringify(doc, null, 2) + "\n");
    out.push(old.session + " 的杰克关注榜补进了晚收盘的加密货币。");
  }
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL("../", import.meta.url));
  const args = process.argv.slice(2);
  if (args[0] === "--write") {
    console.log(writeBoard(root, args[1]));
    if (!args[1]) for (const line of topUpHistory(root)) console.log(line);
  } else {
    const w = loadWatch(root);
    console.log(JSON.stringify(jackMovers(w, args[0] || latestUsDay(w)), null, 2));
  }
}
