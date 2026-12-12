// 每日看盘：打开网站的第一页。按板块列出自选名单里每只股票每天的开盘、收盘、当天涨跌、周涨跌和年涨跌
// （上市不到一年的和上市第一天的开盘价比），
// 点股票进详情页（一年走势、近期日线、公司简介、财报和重要事件）。
// 收盘价由 GitHub Actions 每个美股交易日收盘后自动更新；公司资料每周更新。数据由 npm run content 生成。
import { sectors, latest } from "./watch-data.js";

const num = (v, cur) => {
  if (!Number.isFinite(v)) return "—";
  const digits = v >= 10000 ? 0 : v >= 1 ? 2 : 4;
  return v.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
};
const pct = (a, b) => (Number.isFinite(a) && Number.isFinite(b) && b > 0 ? (a / b - 1) * 100 : null);
const pctText = (p) => (p === null ? "—" : (p > 0 ? "+" : p < 0 ? "−" : "") + Math.abs(p).toFixed(2) + "%");
const dirClass = (p) => (p === null || Math.abs(p) < 0.005 ? "" : p > 0 ? " w-up" : " w-down");
const curMark = (c) => (c === "AUD" ? "A$" : c === "USD" ? "" : c + " ");

// 「12月8日 周一」：交易日（交易所当地日期）。
export function dayLabel(d) {
  const t = new Date(d + "T12:00:00Z");
  return t.getUTCMonth() + 1 + "月" + t.getUTCDate() + "日 周" + "日一二三四五六"[t.getUTCDay()];
}

// 板块里出现过的交易日，新的在前（看盘页的「往日」按钮）。
export function sectorDays(sector) {
  const count = new Map();
  for (const i of sector.items) for (const b of i.bars.slice(1)) count.set(b[0], (count.get(b[0]) || 0) + 1);
  // 只有一两只（例如周末的加密币）交易的日子也算，但按日期排序。
  return [...count.keys()].sort().reverse().slice(0, 10);
}

// 某一天的一根日线和前一天收盘，用来算涨跌。
export function barOn(item, day) {
  const k = item.bars.findIndex((b) => b[0] === day);
  if (k < 0) return null;
  const [date, open, high, low, close] = item.bars[k];
  const [wk = null, yr = null, since = ""] = item.moves?.[k] || [];
  return { date, open, high, low, close, prior: k > 0 ? item.bars[k - 1][4] : null, wk, yr, since };
}

function row(item, day, esc) {
  const b = barOn(item, day);
  const head = '<a class="w-name" href="#stock/' + esc(item.symbol) + '"><b>' + esc(item.symbol) + "</b><small>" + esc(item.name) + "</small></a>";
  if (!b) {
    const why = item.bars.length ? "当天休市或没有交易" : "暂无数据";
    return '<tr class="w-row w-none"><th scope="row">' + head + '</th><td colspan="5" class="pale">' + why + "</td></tr>";
  }
  const p = pct(b.close, b.prior);
  // 周、年涨跌数字大，只留一位小数，手机上放得下。
  const short = (q) => (q === null ? "—" : (q > 0 ? "+" : q < 0 ? "−" : "") + Math.abs(q).toFixed(Math.abs(q) >= 100 ? 0 : 1) + "%");
  const cell = (q, extra = "", text = pctText(q)) => '<td class="w-chg' + dirClass(q) + '">' + esc(text) + extra + "</td>";
  return '<tr class="w-row"><th scope="row">' + head + "</th>" +
    '<td>' + esc(num(b.open)) + '</td><td class="w-close">' + esc(num(b.close)) + "</td>" +
    cell(p) + cell(b.wk, "", short(b.wk)) + cell(b.yr, b.since ? '<small class="w-since" title="上市不到一年，和 ' + esc(b.since) + ' 上市首日开盘价比">上市以来</small>' : "", short(b.yr)) + "</tr>";
}

export function watchHtml(id, esc, day = "") {
  const sector = sectors.find((s) => s.id === id) || sectors[0];
  if (!sector) return '<section class="panel"><p>还没有自选名单。</p></section>';
  const days = sectorDays(sector);
  if (!days.includes(day)) day = days[0] || "";
  const counts = sector.items.map((i) => barOn(i, day)).filter(Boolean).map((b) => pct(b.close, b.prior)).filter((p) => p !== null);
  const up = counts.filter((p) => p > 0).length, down = counts.filter((p) => p < 0).length;
  const asx = sector.items.every((i) => i.market === "ASX" || i.currency === "AUD" || i.symbol === "RIO");
  return '<div class="np w-page"><header class="np-masthead"><h1>每日看盘</h1><p class="np-kicker"><span>' +
    (latest ? "美股 " + esc(dayLabel(latest)) + " 收盘" : "收盘价") + "</span><span>每个美股交易日收盘后自动更新</span></p></header>" +
    '<nav class="np-tabs" aria-label="板块">' + sectors.map((s) =>
      '<a href="#watch/' + esc(s.id) + '"' + (s.id === sector.id ? ' aria-current="page"' : "") + ">" + esc(s.title).replace("与", '<span class="np-tab-and">与</span>') + "<small>" + s.items.length + "</small></a>").join("") + "</nav>" +
    (days.length > 1 ? '<nav class="np-days" aria-label="往日收盘"><span>往日收盘</span>' + days.map((d, k) =>
      '<a href="#watch/' + esc(sector.id) + "/" + esc(d) + '"' + (d === day ? ' aria-current="true"' : "") + ">" + (k === 0 ? "最新" : esc(dayLabel(d).split(" ")[0])) + "</a>").join("") + "</nav>" : "") +
    '<section class="panel w-board"><h2>' + esc(sector.title) + " · " + esc(day ? dayLabel(day) : "") +
    (counts.length ? '<small><span class="w-up">涨 ' + up + '</span> · <span class="w-down">跌 ' + down + "</span></small>" : "") + "</h2>" +
    '<table class="w-table w-main"><thead><tr><th scope="col">股票</th><th scope="col">开盘</th><th scope="col">收盘</th><th scope="col">涨跌</th><th scope="col">周涨跌</th><th scope="col">年涨跌</th></tr></thead><tbody>' +
    sector.items.map((i) => row(i, day, esc)).join("") + "</tbody></table>" +
    '<p class="pale w-note">' + (asx ? "澳股是澳交所收盘价（澳元，布里斯班下午 4 点收盘），力拓 RIO 是纽交所美元价格。" : "价格单位是美元。") +
    "加密币按世界时一天计算。涨跌是和前一个交易日收盘比；周涨跌和 7 天前、年涨跌和一年前的收盘比，上市不到一年的写「上市以来」，和上市第一天的开盘价比。点股票看详情。</p></section>" +
    '<p class="pale np-foot">收盘价来自 Yahoo Finance 公开数据，可能有延迟或个别缺失，以券商为准。不构成投资建议。</p></div>';
}

// ---------- 详情页 ----------
const ranges = [["1d", "当日", 0], ["1m", "1个月", 22], ["3m", "3个月", 66], ["6m", "6个月", 130], ["1y", "1年", 260]];

export function chartSvg(bars, range = "3m") {
  const n = ranges.find((r) => r[0] === range)?.[2] || 66;
  const list = bars.slice(-n);
  if (list.length < 2) return '<p class="pale">日线还不够画图。</p>';
  const W = 640, H = 240, pad = 6;
  const hi = Math.max(...list.map((b) => b[2])), lo = Math.min(...list.map((b) => b[3]));
  const y = (v) => pad + (hi === lo ? 0.5 : (hi - v) / (hi - lo)) * (H - pad * 2);
  const step = W / list.length;
  const candles = list.length <= 70;
  const first = list[0][4], last = list.at(-1)[4];
  const tone = last >= first ? "w-up" : "w-down";
  let body;
  if (candles) {
    body = list.map((b, k) => {
      const x = k * step + step / 2, up = b[4] >= b[1];
      const top = y(Math.max(b[1], b[4])), h = Math.max(1, Math.abs(y(b[1]) - y(b[4])));
      return '<g class="' + (up ? "w-up" : "w-down") + '"><line x1="' + x.toFixed(1) + '" x2="' + x.toFixed(1) + '" y1="' + y(b[2]).toFixed(1) + '" y2="' + y(b[3]).toFixed(1) + '"/>' +
        '<rect x="' + (x - step * 0.32).toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + (step * 0.64).toFixed(1) + '" height="' + h.toFixed(1) + '"/></g>';
    }).join("");
  } else {
    body = '<polyline class="' + tone + '" points="' + list.map((b, k) => (k * step + step / 2).toFixed(1) + "," + y(b[4]).toFixed(1)).join(" ") + '"/>';
  }
  return '<figure class="w-chart"><svg viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="none" role="img" aria-label="' +
    (candles ? "K 线图" : "收盘价走势") + "，" + list[0][0] + " 到 " + list.at(-1)[0] + '">' + body + "</svg>" +
    '<figcaption><span>' + list[0][0] + "</span><span>最高 " + num(hi) + " · 最低 " + num(lo) + "</span><span>" + list.at(-1)[0] + "</span></figcaption></figure>";
}

// 当日走势：最近一个交易日每 5 分钟的价格，虚线是前一天收盘价。
export function intradaySvg(d) {
  const pts = d?.points || [];
  if (pts.length < 2) return '<p class="pale">还没有当日走势，下一次收盘更新后就有。</p>';
  const W = 640, H = 240, pad = 8;
  const vals = pts.map((p) => p[1]).concat(Number.isFinite(d.prevClose) ? [d.prevClose] : []);
  const hi = Math.max(...vals), lo = Math.min(...vals);
  const y = (v) => pad + (hi === lo ? 0.5 : (hi - v) / (hi - lo)) * (H - pad * 2);
  const step = W / (pts.length - 1);
  const last = pts.at(-1)[1], base = Number.isFinite(d.prevClose) ? d.prevClose : pts[0][1];
  const tone = last >= base ? "w-up" : "w-down";
  const ref = Number.isFinite(d.prevClose) ? '<line class="w-ref" x1="0" x2="' + W + '" y1="' + y(d.prevClose).toFixed(1) + '" y2="' + y(d.prevClose).toFixed(1) + '"/>' : "";
  const line = pts.map((p, k) => (k * step).toFixed(1) + "," + y(p[1]).toFixed(1)).join(" ");
  const p = pct(last, d.prevClose);
  return '<figure class="w-chart"><svg viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="none" role="img" aria-label="当日走势，' + d.date + " " + pts[0][0] + " 到 " + pts.at(-1)[0] + '">' +
    ref + '<polyline class="' + tone + '" points="' + line + '"/></svg>' +
    "<figcaption><span>" + pts[0][0] + "</span><span>" + dayLabel(d.date) + (p === null ? "" : ' <b class="' + tone.trim() + '">' + pctText(p) + "</b>") +
    " · 最高 " + num(Math.max(...pts.map((x) => x[1]))) + " · 最低 " + num(Math.min(...pts.map((x) => x[1]))) +
    (Number.isFinite(d.prevClose) ? " · 虚线＝前收 " + num(d.prevClose) : "") + "</span><span>" + pts.at(-1)[0] + "</span></figcaption></figure>";
}

const outLink = (label, url, esc) =>
  /^https:\/\//.test(url || "") ? '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + " ↗</a>" : esc(label);

function companyHtml(c, esc) {
  if (!c) return '<section class="panel"><h2>公司资料</h2><p class="pale">公司简介、财报和重要事件正在整理，每周更新一次。</p></section>';
  const e = c.earnings || {};
  return '<section class="panel w-company"><h2>公司资料<small>更新于 ' + esc(c.updated) + "，每周更新</small></h2>" +
    "<p>" + esc(c.about) + "</p>" +
    (c.facts?.length ? '<dl class="w-facts">' + c.facts.map(([k, v]) => "<div><dt>" + esc(k) + "</dt><dd>" + esc(v) + "</dd></div>").join("") + "</dl>" : "") +
    (e.last || e.next ? "<h3>财报</h3><ul class=\"w-list\">" +
      (e.next ? "<li><b>下次财报 " + esc(e.next.date) + (e.next.confirmed === false ? "（预计）" : "") + "</b>" + (e.next.text ? " " + esc(e.next.text) : "") + "</li>" : "") +
      (e.last ? "<li><b>最近一次 " + esc(e.last.date) + "</b> " + esc(e.last.text || "") + "</li>" : "") + "</ul>" : "") +
    (c.events?.length ? "<h3>重要事件</h3><ul class=\"w-list\">" + c.events.slice().sort((a, b) => b.date.localeCompare(a.date)).map((ev) =>
      "<li><time>" + esc(ev.date) + "</time> " + (ev.url ? outLink(ev.title, ev.url, esc) : esc(ev.title)) + "</li>").join("") + "</ul>" : "") +
    '<p class="pale">来源：' + c.sources.map(([l, u]) => outLink(l, u, esc)).join(" · ") + "</p></section>";
}

export function stockHtml(d, esc, range = "3m", sectorTitles = {}) {
  const bars = d.bars || [];
  const last = bars.at(-1), prev = bars.at(-2);
  const p = last && prev ? pct(last[4], prev[4]) : null;
  const c = curMark(d.currency);
  const tv = "https://www.tradingview.com/chart/?symbol=" + encodeURIComponent(d.tradingView || d.symbol);
  const pos = last && d.high52 > d.low52 ? Math.min(100, Math.max(0, ((last[4] - d.low52) / (d.high52 - d.low52)) * 100)) : null;
  return '<article class="w-stock"><header class="panel w-hero"><p class="feed-meta">' +
    (d.sectors || []).map((s) => '<a class="tag" href="#watch/' + esc(s) + '">' + esc(sectorTitles[s] || s) + "</a>").join("") +
    "<span>" + esc(d.exchange || "") + (d.currency ? " · " + esc(d.currency) : "") + "</span></p>" +
    "<h1>" + esc(d.symbol) + " <span>" + esc(d.name) + "</span></h1>" + (d.fullName && d.fullName !== d.name ? '<p class="pale">' + esc(d.fullName) + "</p>" : "") +
    (last ? '<p class="w-price"><b>' + esc(c + num(last[4])) + '</b><span class="w-chg' + dirClass(p) + '">' + esc(pctText(p)) + "</span><small>" + esc(dayLabel(last[0])) + " 收盘</small></p>" +
      '<dl class="w-ochl"><div><dt>开盘</dt><dd>' + num(last[1]) + "</dd></div><div><dt>收盘</dt><dd>" + num(last[4]) + "</dd></div><div><dt>最高</dt><dd>" + num(last[2]) +
      "</dd></div><div><dt>最低</dt><dd>" + num(last[3]) + "</dd></div></dl>" : '<p class="pale">暂无收盘数据。</p>') +
    (pos !== null ? '<div class="w-range"><span>52 周低 ' + num(d.low52) + '</span><i><b style="left:' + pos.toFixed(1) + '%"></b></i><span>高 ' + num(d.high52) + "</span></div>" : "") +
    '<p><a class="w-tv" href="' + esc(tv) + '" target="_blank" rel="noopener noreferrer">在 TradingView 打开 ↗</a></p></header>' +
    '<section class="panel"><h2>走势</h2><nav class="in-chips" aria-label="时间范围">' + ranges.map(([k, t]) =>
      '<a href="#stock/' + esc(d.symbol) + "/" + k + '"' + (k === range ? ' aria-current="true"' : "") + ">" + t + "</a>").join("") + "</nav>" +
    (range === "1d" ? intradaySvg(d.intraday) : chartSvg(bars, range)) + "</section>" +
    '<section class="panel"><h2>近 10 个交易日</h2><table class="w-table w-days"><thead><tr><th scope="col">日期</th><th scope="col">开盘</th><th scope="col">收盘</th><th scope="col">最高</th><th scope="col">最低</th><th scope="col">涨跌</th></tr></thead><tbody>' +
    bars.slice(-11).map((b, k, arr) => (k === 0 && arr.length > 10 ? "" : (() => {
      const q = k > 0 ? pct(b[4], arr[k - 1][4]) : null;
      return '<tr><th scope="row">' + esc(dayLabel(b[0])) + "</th><td>" + num(b[1]) + '</td><td class="w-close">' + num(b[4]) + "</td><td>" + num(b[2]) + "</td><td>" + num(b[3]) +
        '</td><td class="w-chg' + dirClass(q) + '">' + pctText(q) + "</td></tr>";
    })())).reverse().join("") + "</tbody></table></section>" +
    companyHtml(d.company, esc) +
    (d.news?.length ? '<section class="panel"><h2>相关新闻</h2><ul class="w-list">' + d.news.map((n) =>
      "<li><time>" + esc(String(n.time).slice(5, 10).replace("-", "/")) + '</time> <a href="#brief/' + esc(n.id) + '">' + esc(n.title) + "</a></li>").join("") + "</ul></section>" : "") +
    '<p class="pale np-foot">价格来自 ' + esc(d.source || "Yahoo Finance") + " 公开数据，以券商为准。只整理公开资料，不构成投资建议。</p></article>";
}

export async function renderStock(root, esc, sub) {
  const [symbol, range = "3m"] = sub.split("/");
  if (!/^[A-Z0-9.]{1,10}$/.test(symbol)) {
    root.innerHTML = '<section class="panel"><p>找不到这只股票。</p></section>';
    return;
  }
  const r = await fetch("/watch/" + encodeURIComponent(symbol) + ".json", { cache: "no-cache" });
  if (!r.ok) {
    root.innerHTML = '<section class="panel"><p>找不到 ' + esc(symbol) + " 的资料。</p></section>";
    return;
  }
  root.innerHTML = stockHtml(await r.json(), esc, range, Object.fromEntries(sectors.map((s) => [s.id, s.title])));
}
