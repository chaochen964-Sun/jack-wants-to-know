// 每日看盘：抓自选名单（content/watch/list.json）里每只股票最近 13 个月的日线（开、高、低、收、量，
// 多抓一个月是为了算「年涨跌」时一年前那天也在），以及最近一个交易日的 5 分钟走势（详情页「当日」图），
// 写进 content/watch/prices/<代码>.json，然后运行 npm run content 生成前端文件。
// 由 GitHub Actions（.github/workflows/daily-watch.yml）在美股收盘后自动运行；本机也可以手动跑：
//   node scripts/fetch-watch.mjs            全部
//   node scripts/fetch-watch.mjs NVDA AAPL  只抓这几只
// 数据来自 Yahoo Finance 公开图表接口（非官方，免费）。抓不到的保留旧文件，不会删掉往日数据。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const dir = path.join(root, "content/watch/prices");

// 名单代码 → Yahoo 代码。
export function yahooSymbol(item) {
  if (item.market === "crypto") return item.symbol + "-USD";
  if (item.market === "ASX") return item.symbol + ".AX";
  return item.symbol.replace(".", "-");
}

// Yahoo 时间戳 + 交易所时差 → 交易所当地日期。
const localDay = (ts, offset) => new Date((ts + offset) * 1000).toISOString().slice(0, 10);
const round = (v) => (Number.isFinite(v) ? Math.round(v * 10000) / 10000 : null);

export function parseChart(json, item, now = Date.now()) {
  const r = json?.chart?.result?.[0];
  if (!r) throw Error(json?.chart?.error?.description || "没有数据");
  const m = r.meta, q = r.indicators?.quote?.[0] || {};
  const bars = [];
  (r.timestamp || []).forEach((ts, i) => {
    const bar = [localDay(ts, m.gmtoffset || 0), round(q.open?.[i]), round(q.high?.[i]), round(q.low?.[i]), round(q.close?.[i]), q.volume?.[i] ?? null];
    if (bar.slice(1, 5).every(Number.isFinite)) {
      // Yahoo 偶尔给出最高价低于开/收盘、或最低价高于开/收盘的坏数据（2026-12-09 的 NRG），
      // 会让整次更新被校验拦下。把最高/最低补成至少包住开盘和收盘。
      bar[2] = Math.max(bar[2], bar[1], bar[4]);
      bar[3] = Math.min(bar[3], bar[1], bar[4]);
      if (bars.at(-1)?.[0] === bar[0]) bars[bars.length - 1] = bar;
      else bars.push(bar);
    }
  });
  // 还没收盘的当天不算：加密币按世界时一天，今天还没过完；股票在交易时段内跑时最后一根还没定。
  const today = localDay(Math.floor(now / 1000), m.gmtoffset || 0);
  const open = m.currentTradingPeriod?.regular;
  const live = item.market === "crypto" || (open && now / 1000 < open.end && now / 1000 >= open.start);
  if (live && bars.at(-1)?.[0] === today) bars.pop();
  if (!bars.length) throw Error("没有完整的日线");
  // 只留最近 13 个月（年涨跌要用到一年前那天的收盘）。
  const keep = new Date(Date.parse(bars.at(-1)[0] + "T00:00:00Z") - KEEP_DAYS * 86400000).toISOString().slice(0, 10);
  const firstTrade = Number.isFinite(m.firstTradeDate) ? localDay(m.firstTradeDate, m.gmtoffset || 0) : null;
  return {
    symbol: item.symbol,
    source: "Yahoo Finance",
    yahoo: m.symbol,
    name: m.longName || m.shortName || item.name,
    exchange: m.fullExchangeName || m.exchangeName || "",
    exchangeCode: m.exchangeName || "",
    currency: m.currency || "USD",
    high52: round(m.fiftyTwoWeekHigh),
    low52: round(m.fiftyTwoWeekLow),
    ...(firstTrade ? { firstTrade } : {}),
    bars: bars.filter((b) => b[0] >= keep),
  };
}
export const KEEP_DAYS = 400;

// 当日走势：5 分钟一个点，只取最后一根完整日线那一天（交易所当地时间）。
// 返回 { date, prevClose, points: [["09:30", 价格], ...] }；没有那天的数据就返回 null。
export function parseIntraday(json, day, prevClose) {
  const r = json?.chart?.result?.[0];
  if (!r || !day) return null;
  const off = r.meta?.gmtoffset || 0;
  const close = r.indicators?.quote?.[0]?.close || [];
  const points = [];
  (r.timestamp || []).forEach((ts, i) => {
    const t = new Date((ts + off) * 1000).toISOString();
    if (t.slice(0, 10) !== day || !Number.isFinite(close[i])) return;
    const hm = t.slice(11, 16);
    if (points.at(-1)?.[0] === hm) points[points.length - 1] = [hm, round(close[i])];
    else points.push([hm, round(close[i])]);
  });
  if (points.length < 2) return null;
  return { date: day, prevClose: Number.isFinite(prevClose) ? prevClose : null, points };
}

// 一行一根日线，每天只多一行，git 记录的改动小。
export function format(data) {
  const { bars, intraday, ...meta } = data;
  return JSON.stringify(meta).slice(0, -1) + (intraday ? ',\n"intraday":' + JSON.stringify(intraday) : "") +
    ',"bars":[\n' + bars.map((b) => JSON.stringify(b)).join(",\n") + "\n]}\n";
}

async function getJson(url) {
  let last;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (compatible; jack-wants-to-know/1.0)", Accept: "application/json" } });
      if (r.status === 404) return r.json();
      if (!r.ok) throw Error("HTTP " + r.status);
      return await r.json();
    } catch (e) {
      last = e;
      await new Promise((ok) => setTimeout(ok, 1500 * (attempt + 1)));
    }
  }
  throw last;
}

const hosts = ["query1", "query2"];
async function chart(item, query) {
  const y = encodeURIComponent(yahooSymbol(item));
  let err;
  for (const h of hosts) {
    try {
      return await getJson("https://" + h + ".finance.yahoo.com/v8/finance/chart/" + y + "?" + query);
    } catch (e) {
      err = e;
    }
  }
  throw err;
}

// Yahoo 有时会返回旧缓存：2026-12-18 布里斯班上午一次补跑，61 只股票拿到的日线只到 12-16，
// 把前一次已经抓到的 12-17 收盘盖掉了，看盘页这些股票显示「当天休市或没有交易」。
// 所以合并新旧日线：同一天以新抓的为准，旧文件里比新数据更晚的日子保留，绝不倒退。
//
// 2026-12-24 又遇到另一种：137 只股票的新数据有 12-23，中间却漏了 12-22，单日涨跌变成了两天的涨跌。
// 所以新数据范围内缺的日子也用旧文件补上。例外是拆股：Yahoo 会把以前的价格全部按拆股调整，
// 旧价格就不能混进来，因此先核对漏掉那天前后最近的共同交易日，收盘价对得上（误差 1% 以内）才补。
export function mergeBars(fresh, old) {
  const first = fresh[0]?.[0] || "", last = fresh.at(-1)?.[0] || "";
  const byDay = new Map(fresh.map((b) => [b[0], b]));
  const shared = (old || []).filter((b) => byDay.has(b[0]));
  const sameScale = (day) => {
    const near = shared.filter((b) => b[0] < day).at(-1) || shared.find((b) => b[0] > day);
    return !!near && Math.abs(near[4] / byDay.get(near[0])[4] - 1) <= 0.01;
  };
  const kept = (old || []).filter((b) => b[0] > last || (b[0] > first && !byDay.has(b[0]) && sameScale(b[0])));
  return kept.length ? fresh.concat(kept).sort((a, b) => (a[0] < b[0] ? -1 : 1)) : fresh;
}

export async function fetchOne(item, old = null) {
  const data = parseChart(await chart(item, "range=2y&interval=1d&includePrePost=false&events=div%2Csplit"), item);
  data.bars = mergeBars(data.bars, old?.bars);
  const last = data.bars.at(-1), prev = data.bars.at(-2);
  let intraday = null;
  try {
    intraday = parseIntraday(await chart(item, "range=5d&interval=5m&includePrePost=false"), last[0], prev?.[4]);
  } catch {}
  // 当日走势抓不到（或抓到的比上一次旧）就留着上一次的（页面会标出是哪一天）。
  if (old?.intraday && (!intraday || old.intraday.date > intraday.date)) intraday = old.intraday;
  return intraday ? { ...data, intraday } : data;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const list = JSON.parse(fs.readFileSync(path.join(root, "content/watch/list.json"), "utf8"));
  const only = new Set(process.argv.slice(2));
  const seen = new Set();
  const items = list.sectors.flatMap((s) => s.items).filter((i) => !seen.has(i.symbol) && seen.add(i.symbol) && (!only.size || only.has(i.symbol)));
  fs.mkdirSync(dir, { recursive: true });
  const failed = [];
  let ok = 0;
  const queue = items.slice();
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let item; (item = queue.shift()); ) {
      try {
        const file = path.join(dir, item.symbol + ".json");
        const old = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : null;
        const data = await fetchOne(item, old);
        fs.writeFileSync(file, format(data));
        ok++;
      } catch (e) {
        failed.push(item.symbol + "（" + e.message + "）");
      }
      await new Promise((r) => setTimeout(r, 250));
    }
  }));
  console.log("抓到 " + ok + " / " + items.length + " 只。");
  if (failed.length) console.log("没抓到：" + failed.join("，"));
  // 一半以上都失败，多半是数据源出了问题：让 GitHub Actions 标红，方便发现。
  if (ok < items.length / 2) process.exit(1);
}
