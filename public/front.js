// 首页报纸版：今日头条、市场总览、涨跌前五、事件日历和按板块分的新闻。
// 新闻来自 content/news（每小时）和 content/editorial（专题），由 npm run content 生成。
import { news, sectors } from "./news-data.js";
import { editorial } from "./editorial.js";
import { overview, calendar, movers } from "./insights-data.js";

export const sectorName = Object.fromEntries(sectors);
const TZ = "Australia/Brisbane";

export const brisbaneDay = (d = new Date()) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);

// 「12月8日 07:00」或只有日期时「12月7日」，都按布里斯班时间。
export function when(time) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", { timeZone: TZ, month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date(time.length === 10 ? time + "T12:00:00+10:00" : time))
      .map((p) => [p.type, p.value]),
  );
  return Number(parts.month) + "月" + Number(parts.day) + "日" + (time.length > 10 ? " " + parts.hour + ":" + parts.minute : "");
}
const stamp = (time) => Date.parse(time.length === 10 ? time + "T00:00:00+10:00" : time);

// 快讯和专题合成一条时间线，最新的在前。
export function feed(list = news, articles = editorial) {
  return [
    ...list.map((n) => ({ ...n, path: "brief/" + n.id, kind: "快讯", source: n.sources[0][0] })),
    ...articles.filter((a) => sectorName[a.sector]).map((a) => ({
      id: a.id, path: "article/" + a.id, kind: "专题", time: a.date, sector: a.sector,
      title: a.title, summary: a.summary, source: a.source, tickers: a.tickers || [],
    })),
  ].sort((a, b) => stamp(b.time) - stamp(a.time));
}

// 头条：最近两天里标了 lead 的最新一条；没有就用最新一条。
export function pickLead(items) {
  if (!items.length) return null;
  const since = stamp(items[0].time) - 2 * 86400e3;
  return items.find((i) => i.lead && stamp(i.time) >= since) || items[0];
}

const dir = (change = "") => (/^[−-]/.test(change) || /跌/.test(change) ? "in-down" : /^\+|涨/.test(change) ? "in-up" : "");

function line(i, esc, withSummary = false) {
  return '<a class="np-item" href="#' + esc(i.path) + '"><span class="np-meta">' +
    '<time datetime="' + esc(i.time) + '">' + esc(when(i.time)) + "</time>" +
    (i.tickers?.length ? '<span class="np-tickers">' + i.tickers.slice(0, 4).map(esc).join(" ") + "</span>" : "") +
    (i.kind === "专题" ? '<span class="np-kind">专题</span>' : "") + "</span>" +
    "<h3>" + esc(i.title) + "</h3>" + (withSummary ? "<p>" + esc(i.summary) + "</p>" : "") + "</a>";
}

function marketsBox(esc) {
  const items = overview.groups.flatMap((g) => g.items).slice(0, 8);
  return '<section class="np-box np-markets"><header class="np-box-head"><h2>市场总览</h2><a href="#markets">美东 ' +
    esc(overview.asOf.slice(5).replace("-", "/")) + " 收盘 ›</a></header>" +
    '<div class="np-quotes">' + items.map((i) =>
      '<div class="np-quote"><span>' + esc(i.name) + "</span><b>" + esc(i.value) + "</b>" +
      (i.change ? '<small class="' + dir(i.change) + '">' + esc(i.change) + "</small>" : "") + "</div>").join("") +
    "</div></section>";
}

function moversBox(esc) {
  const b = movers.boards.find((x) => x.id === "us") || movers.boards[0];
  if (!b) return "";
  const col = (label, list, cls) => '<div><h3 class="' + cls + '">' + label + "</h3><ol>" + list.map((m) =>
    '<li><a href="#movers/' + esc(b.id) + '"><b>' + esc(m.symbol) + "</b><span>" + esc(m.name) + '</span><em class="' + cls + '">' + esc(m.change) + "</em></a></li>").join("") + "</ol></div>";
  return '<section class="np-box np-movers"><header class="np-box-head"><h2>涨跌前五</h2><a href="#movers">' + esc(b.title) + " · " +
    esc(b.session.slice(5).replace("-", "/")) + " ›</a></header><div class=\"np-two\">" +
    col("涨幅", b.gainers, "in-up") + col("跌幅", b.losers, "in-down") + "</div></section>";
}

function calendarBox(esc, today) {
  const next = calendar.events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5);
  return '<section class="np-box np-calendar"><header class="np-box-head"><h2>事件日历</h2><a href="#calendar">全部 ›</a></header>' +
    (next.length ? "<ol>" + next.map((e) => '<li><time datetime="' + esc(e.date) + '">' + esc(e.date.slice(5).replace("-", "/")) + "</time><div><b>" +
      esc(e.title) + "</b>" + (e.brisbane ? "<small>布里斯班 " + esc(e.brisbane) + "</small>" : "") + "</div></li>").join("") + "</ol>"
      : '<p class="pale">暂无已登记的事件。</p>') + "</section>";
}

export function sectorColumn(id, items, esc, limit = 5) {
  const list = items.filter((i) => i.sector === id);
  return '<section class="np-sector' + (id === "ai" ? " np-focus" : "") + '"><header class="np-box-head"><h2>' + esc(sectorName[id]) +
    '</h2><a href="#sector/' + esc(id) + '">' + (list.length > limit ? "更多 " + list.length + " 条 ›" : "板块 ›") + "</a></header>" +
    (list.length ? list.slice(0, limit).map((i, n) => line(i, esc, id === "ai" && n < 2)).join("") : '<p class="pale np-empty">最近没有新消息。</p>') +
    "</section>";
}

export function frontHtml(esc, now = new Date()) {
  const items = feed();
  const lead = pickLead(items);
  const rest = items.filter((i) => i !== lead);
  const today = brisbaneDay(now);
  const date = new Intl.DateTimeFormat("zh-CN", { timeZone: TZ, year: "numeric", month: "long", day: "numeric", weekday: "long" }).format(now);
  const updated = items.find((i) => i.time.length > 10);
  return '<div class="np">' +
    '<header class="np-masthead"><p class="np-kicker"><span>' + esc(date) + "</span><span>美股 · 科技 · 国际要闻</span></p>" +
    "<h1>今日头条</h1><p class=\"np-kicker\"><span>新闻每小时更新" + (updated ? "，最新 " + esc(when(updated.time)) : "") +
    "</span><span>市场总览每个美股交易日收盘后更新</span></p></header>" +
    '<div class="np-top">' +
    (lead ? '<a class="np-lead" href="#' + esc(lead.path) + '"><span class="np-meta"><span class="np-section">' + esc(sectorName[lead.sector]) + "</span>" +
      '<time datetime="' + esc(lead.time) + '">' + esc(when(lead.time)) + "</time></span><h2>" + esc(lead.title) + "</h2><p>" + esc(lead.summary) +
      '</p><span class="np-source">' + esc(lead.source) + " · 阅读全文 ›</span></a>" : '<p class="np-lead pale">还没有新闻。</p>') +
    '<div class="np-briefs"><h2 class="np-label">要闻</h2>' + rest.slice(0, 4).map((i) => line(i, esc)).join("") + "</div></div>" +
    '<div class="np-desk">' + marketsBox(esc) + moversBox(esc) + calendarBox(esc, today) + "</div>" +
    '<h2 class="np-rule"><span>板块新闻</span></h2>' +
    '<div class="np-sectors">' + sectors.map(([id]) => sectorColumn(id, items, esc, id === "ai" ? 8 : 4)).join("") + "</div>" +
    '<p class="pale np-foot">只整理公开报道，不构成投资建议。点开新闻后，用左上角「返回」回到这里。</p></div>';
}

export function sectorHtml(id, esc) {
  if (!sectorName[id]) return '<section class="panel"><p>没有这个板块。</p></section>';
  const list = feed().filter((i) => i.sector === id);
  return '<div class="np"><header class="page-head"><div><h1>' + esc(sectorName[id]) + '</h1><p class="muted">这个板块的快讯和专题，最新的在前。</p></div></header>' +
    '<nav class="in-chips" aria-label="板块">' + sectors.map(([s, t]) => '<a href="#sector/' + esc(s) + '"' + (s === id ? ' aria-current="true"' : "") + ">" + esc(t) + "</a>").join("") + "</nav>" +
    '<section class="panel np-list">' + (list.length ? list.map((i) => line(i, esc, true)).join("") : '<p class="pale">最近没有新消息。</p>') + "</section></div>";
}

const outLink = (label, url, esc) =>
  /^https:\/\//.test(url) ? '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + " ↗</a>" : esc(label);

export function newsHtml(id, esc) {
  const n = news.find((x) => x.id === id);
  if (!n) return '<section class="panel"><p>找不到这条新闻，可能已经过期。</p><a href="#home">回到今日头条</a></section>';
  return '<article class="panel article"><div class="feed-meta"><a class="tag" href="#sector/' + esc(n.sector) + '">' + esc(sectorName[n.sector]) + "</a>" +
    '<time datetime="' + esc(n.time) + '">' + esc(when(n.time)) + "（布里斯班）</time>" +
    (n.tickers?.length ? "<span>·</span>" + n.tickers.map(esc).join(" ") : "") + "</div><h1>" + esc(n.title) + '</h1><p class="deck">' + esc(n.summary) + "</p>" +
    (n.body || []).map(([t, p, links = []]) => "<section><h2>" + esc(t) + "</h2><p>" + esc(p) + "</p>" +
      (links.length ? '<p class="pale">' + links.map(([l, u]) => outLink(l, u, esc)).join(" · ") + "</p>" : "") + "</section>").join("") +
    "<section><h2>来源</h2><p>" + n.sources.map(([l, u]) => outLink(l, u, esc)).join("<br>") + "</p></section>" +
    '<p class="pale">只整理公开报道，不构成投资建议。</p></article>';
}
