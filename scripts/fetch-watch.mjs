// 每日看盘：抓自选名单（content/watch/list.json）里每只股票最近一年的日线（开、高、低、收、量），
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
    bars,
  };
}

// 一行一根日线，每天只多一行，git 记录的改动小。
export function format(data) {
  const { bars, ...meta } = data;
  return JSON.stringify(meta).slice(0, -1) + ',"bars":[\n' + bars.map((b) => JSON.stringify(b)).join(",\n") + "\n]}\n";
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

export async function fetchOne(item) {
  const y = encodeURIComponent(yahooSymbol(item));
  const hosts = ["query1", "query2"];
  let err;
  for (const h of hosts) {
    try {
      return parseChart(await getJson("https://" + h + ".finance.yahoo.com/v8/finance/chart/" + y + "?range=1y&interval=1d&includePrePost=false&events=div%2Csplit"), item);
    } catch (e) {
      err = e;
    }
  }
  throw err;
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
        const data = await fetchOne(item);
        fs.writeFileSync(path.join(dir, item.symbol + ".json"), format(data));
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
