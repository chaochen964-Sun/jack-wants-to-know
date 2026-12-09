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
      company: w.companies[i.symbol] || null,
      news: relatedNews(news, i.symbol),
    }) + "\n";
  }
  return out;
}
