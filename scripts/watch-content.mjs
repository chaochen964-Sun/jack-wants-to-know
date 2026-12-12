// 每日看盘的内容：自选名单、收盘价和公司资料，由 build-content.mjs 调用。
//   content/watch/list.json          名单，按板块分（只有代码和名称，不放持仓）
//   content/watch/prices/<代码>.json  最近一年日线，GitHub Actions 每个交易日收盘后自动更新（scripts/fetch-watch.mjs）
//   content/companies/<代码>.json     公司详情（简介、关键数据、财报、重要事件），定时任务每周更新
// 生成：public/watch-data.js（看盘页：每只最近 10 个交易日）和 public/watch/<代码>.json（详情页：一年日线 + 公司资料）。
import fs from "node:fs";
import path from "node:path";

const text = (v) => typeof v === "string" && v.trim().length > 0;
const day = (v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(Date.parse(v));
const https = (u) => typeof u === "string" && /^https:\/\/[^\s]+$/.test(u);
const symbolOk = (s) => typeof s === "string" && /^[A-Z0-9][A-Z0-9.]{0,9}$/.test(s);
export const RECENT = 10;

function readDir(root, rel) {
  const dir = path.join(root, rel);
  if (!fs.existsSync(dir)) return {};
  return Object.fromEntries(fs.readdirSync(dir).filter((f) => f.endsWith(".json"))
    .map((f) => [f.slice(0, -5), JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"))]));
}

export function loadWatch(root) {
  const listFile = path.join(root, "content/watch/list.json");
  if (!fs.existsSync(listFile)) return null;
  return {
    list: JSON.parse(fs.readFileSync(listFile, "utf8")),
    prices: readDir(root, "content/watch/prices"),
    companies: readDir(root, "content/companies"),
  };
}

export function validateWatch(w, check) {
  if (!w) return;
  const sectorIds = new Set();
  check(Array.isArray(w.list.sectors) && w.list.sectors.length > 0, "看盘名单 content/watch/list.json 需要 sectors");
  for (const s of w.list.sectors) {
    check(text(s.id) && !sectorIds.has(s.id) && text(s.title), "看盘板块缺少编号或标题，或编号重复 " + (s.id || "?"));
    sectorIds.add(s.id);
    const seen = new Set();
    for (const i of s.items) {
      check(symbolOk(i.symbol) && !seen.has(i.symbol) && text(i.name), "看盘板块 " + s.id + " 的股票代码无效或重复 " + (i.symbol || "?"));
      check(!i.market || ["ASX", "crypto"].includes(i.market), i.symbol + " 的 market 只能是 ASX 或 crypto");
      seen.add(i.symbol);
    }
  }
  for (const [sym, p] of Object.entries(w.prices)) {
    check(p.symbol === sym && Array.isArray(p.bars), "收盘价文件 " + sym + ".json 格式不对");
    let prev = "";
    for (const b of p.bars) {
      check(Array.isArray(b) && day(b[0]) && b[0] > prev && b.slice(1, 5).every(Number.isFinite), "收盘价 " + sym + " 的日线格式不对 " + JSON.stringify(b));
      check(b[2] >= Math.max(b[1], b[4]) - 1e-6 && b[3] <= Math.min(b[1], b[4]) + 1e-6, "收盘价 " + sym + " " + b[0] + " 的最高/最低价不合理");
      prev = b[0];
    }
    if (p.intraday) {
      const d = p.intraday;
      check(day(d.date) && Array.isArray(d.points) && d.points.every((x) => /^\d\d:\d\d$/.test(x[0]) && Number.isFinite(x[1])) &&
        (d.prevClose === null || Number.isFinite(d.prevClose)), "收盘价 " + sym + " 的当日走势 intraday 格式不对");
    }
  }
  for (const [sym, c] of Object.entries(w.companies)) {
    const where = "公司资料 " + sym;
    check(c.symbol === sym && day(c.updated) && text(c.about), where + " 需要 symbol、updated（日期）和 about");
    for (const f of c.facts || []) check(Array.isArray(f) && text(f[0]) && text(f[1]), where + " 的 facts 每项是 [名称, 数值]");
    for (const e of [c.earnings?.last, c.earnings?.next].filter(Boolean)) check(day(e.date), where + " 的财报日期格式不对");
    for (const e of c.events || []) check(day(e.date) && text(e.title) && (!e.url || https(e.url)), where + " 的重要事件需要日期和标题，链接需为 https");
    check(Array.isArray(c.sources) && c.sources.length > 0, where + " 至少需要一个来源");
    for (const [label, url] of c.sources) check(text(label) && https(url), where + " 来源链接无效 " + url);
  }
}

// 周涨跌和年涨跌：第 k 根日线的收盘，和 days 天以前（日历日）最后一个收盘比。
// 那时还没上市（上市不到一年 / 一周），就和上市第一天的开盘价比，并返回上市日期 since。
// firstTrade 是 Yahoo 给的首个交易日；没有它时，如果最早一根日线离那天不到 7 天，就当作数据刚好从那天开始（不是新股）。
const minusDays = (d, n) => new Date(Date.parse(d + "T00:00:00Z") - n * 86400000).toISOString().slice(0, 10);
export function periodChange(bars, k, days, firstTrade = null) {
  const b = bars[k];
  if (!b) return null;
  const cut = minusDays(b[0], days);
  let ref = null;
  for (let j = k; j >= 0; j--) if (bars[j][0] <= cut) { ref = bars[j]; break; }
  const pct = (base) => (base > 0 ? Math.round((b[4] / base - 1) * 10000) / 100 : null);
  if (ref) return { pct: pct(ref[4]) };
  const first = bars[0];
  const listedLater = firstTrade ? firstTrade > cut : minusDays(first[0], 7) > cut;
  if (!listedLater) return firstTrade ? null : { pct: pct(first[4]) };
  return { pct: pct(first[1]), since: first[0] };
}

// TradingView 的代码：交易所前缀 + 代码。
export function tradingViewSymbol(item, p) {
  if (item.market === "crypto") return "BITSTAMP:" + item.symbol + "USD";
  if (item.market === "ASX") return "ASX:" + item.symbol;
  const ex = { NMS: "NASDAQ", NGM: "NASDAQ", NCM: "NASDAQ", NAS: "NASDAQ", NYQ: "NYSE", NYS: "NYSE", PCX: "AMEX", ASE: "AMEX", BTS: "CBOE" }[p?.exchangeCode];
  return (ex ? ex + ":" : "") + item.symbol.replace(".", ".");
}

// 详情页的「相关新闻」：网站自己的新闻里带这个代码的，最新的 8 条。
function relatedNews(news, symbol) {
  return (news || []).filter((n) => (n.tickers || []).includes(symbol)).slice(0, 8)
    .map((n) => ({ id: n.id, time: n.time, title: n.title }));
}

export function renderWatch(w, news = []) {
  if (!w) return {};
  const banner = "// 由 scripts/build-content.mjs 根据 content/watch 和 content/companies 生成，请勿直接修改。\n";
  const lastOf = (sym) => w.prices[sym]?.bars.at(-1)?.[0] || "";
  const sectors = w.list.sectors.map((s) => ({
    id: s.id, title: s.title,
    items: s.items.map((i) => {
      const p = w.prices[i.symbol];
      return {
        symbol: i.symbol, name: i.name, market: i.market || "US",
        exchange: p?.exchange || "", currency: p?.currency || (i.market === "ASX" ? "AUD" : "USD"),
        bars: p ? p.bars.slice(-(RECENT + 1)).map((b) => b.slice(0, 5)) : [],
        // 和 bars 一一对应：[周涨跌 %, 年涨跌 %, 上市日期（不到一年才有）]
        moves: p ? p.bars.slice(-(RECENT + 1)).map((b, j, arr) => {
          const k = p.bars.length - arr.length + j;
          const wk = periodChange(p.bars, k, 7, p.firstTrade), yr = periodChange(p.bars, k, 365, p.firstTrade);
          return [wk?.pct ?? null, yr?.pct ?? null, ...(yr?.since ? [yr.since] : [])];
        }) : [],
        profile: Boolean(w.companies[i.symbol]),
      };
    }),
  }));
  const us = w.list.sectors.flatMap((s) => s.items).filter((i) => !i.market).map((i) => lastOf(i.symbol)).sort();
  const out = {
    "public/watch-data.js": banner +
      "// 美股最新的交易日（名单里多数股票的最后一个交易日）。\n" +
      "export const latest = " + JSON.stringify(us.at(Math.floor(us.length / 2)) || "") + ";\n" +
      "export const sectors = " + JSON.stringify(sectors) + ";\n",
  };
  const done = new Set();
  for (const i of w.list.sectors.flatMap((s) => s.items)) {
    if (done.has(i.symbol)) continue;
    done.add(i.symbol);
    const p = w.prices[i.symbol];
    out["public/watch/" + i.symbol + ".json"] = JSON.stringify({
      symbol: i.symbol, name: i.name, market: i.market || "US",
      fullName: p?.name || "", exchange: p?.exchange || "", currency: p?.currency || "",
      high52: p?.high52 ?? null, low52: p?.low52 ?? null, source: p?.source || "",
      tradingView: tradingViewSymbol(i, p),
      sectors: w.list.sectors.filter((s) => s.items.some((x) => x.symbol === i.symbol)).map((s) => s.id),
      bars: p?.bars || [],
      intraday: p?.intraday || null,
      company: w.companies[i.symbol] || null,
      news: relatedNews(news, i.symbol),
    }) + "\n";
  }
  return out;
}
