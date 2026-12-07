// 「看懂市场」：市场总览、每日涨跌榜、事件日历、主题地图与术语词典。内容来自 content/markets，由 npm run content 生成。
import { overview, calendar, themes, glossary, movers } from "./insights-data.js";
import { editorial } from "./editorial.js";

export const pages = [
  ["markets", "市场总览"],
  ["movers", "涨跌榜"],
  ["calendar", "事件日历"],
  ["themes", "主题地图"],
  ["glossary", "术语词典"],
];

const today = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Australia/Brisbane", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const titleOf = new Map(editorial.map((a) => [a.id, a.title]));

function safeUrl(raw) {
  try {
    const u = new URL(raw);
    return u.protocol === "https:" && !u.username && !u.password ? u.href : "";
  } catch {
    return "";
  }
}
function out(url, label, esc) {
  const u = safeUrl(url);
  return u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + " ↗</a>" : esc(label);
}
function relatedLinks(item, lessonTitles, esc) {
  const links = [
    ...(item.articles || []).filter((id) => titleOf.has(id)).map((id) => '<a href="#article/' + esc(id) + '">专题：' + esc(titleOf.get(id)) + "</a>"),
    ...(item.lessons || []).map((id) => '<a href="#academy/' + esc(id) + '">课程：' + esc(lessonTitles[id] || id) + "</a>"),
  ];
  return links.length ? '<p class="in-links">' + links.join("") + "</p>" : "";
}

export function overviewHtml(data, lessonTitles, esc) {
  return '<p class="in-note">' + esc(data.note) + " 快照整理于 " + esc(data.asOf) + "。</p>" +
    data.groups.map((g) =>
      '<section class="panel in-group"><h2>' + esc(g.title) + '</h2><div class="in-cards">' +
      g.items.map((i) => {
        const dir = /^[−-]/.test(i.change || "") || /跌/.test(i.change || "") ? " in-down" : /^\+|涨/.test(i.change || "") ? " in-up" : "";
        return '<article class="in-card"><h3>' + esc(i.name) + '</h3><p class="in-value">' + esc(i.value) +
          (i.change ? ' <span class="in-change' + dir + '">' + esc(i.change) + "</span>" : "") + "</p>" +
          '<p class="in-why">' + esc(i.why || "") + "</p>" +
          '<p class="in-source"><time datetime="' + esc(i.asOf) + '">' + esc(i.asOf) + "</time> · " + out(i.url, "核对：" + i.source, esc) + "</p>" +
          relatedLinks(i, lessonTitles, esc) + "</article>";
      }).join("") + "</div></section>").join("");
}

export function calendarHtml(data, lessonTitles, esc, now = today()) {
  const sorted = data.events.slice().sort((a, b) => a.date.localeCompare(b.date));
  const row = (e) =>
    '<li class="in-event' + (e.date < now ? " in-past" : "") + '"><div class="in-date"><time datetime="' + esc(e.date) + '">' +
    esc(e.date.slice(5).replace("-", "/")) + "</time>" + (e.brisbane ? "<small>" + esc(e.brisbane) + "</small>" : "") + "</div>" +
    '<div><h3><span class="tag">' + esc(e.kind) + "</span>" + esc(e.title) +
    (e.confirmed ? "" : ' <span class="in-pending">待确认</span>') + "</h3><p>" + esc(e.why || "") + "</p>" +
    (e.tickers?.length ? '<p class="pale">相关股票：' + e.tickers.map(esc).join("、") + "</p>" : "") +
    '<p class="in-source">' + out(e.url, e.source, esc) + "</p>" + relatedLinks(e, lessonTitles, esc) + "</div></li>";
  const next = sorted.filter((e) => e.date >= now), past = sorted.filter((e) => e.date < now);
  return '<p class="in-note">' + esc(data.note) + "</p>" +
    '<section class="panel"><h2>接下来</h2>' + (next.length ? '<ol class="in-events">' + next.map(row).join("") + "</ol>" : "<p>暂无已登记的事件。</p>") + "</section>" +
    (past.length ? '<section class="panel"><h2>已经过去</h2><ol class="in-events">' + past.map(row).join("") + "</ol></section>" : "");
}

const roles = [["受益", "in-up"], ["受损", "in-down"], ["反向", "in-inverse"], ["观察", ""]];
function quoteUrl(symbol) {
  const asx = /^([A-Z0-9]{2,6})\.AX$/.exec(symbol);
  return asx ? "https://stockanalysis.com/quote/asx/" + asx[1] + "/" : "https://stockanalysis.com/stocks/" + encodeURIComponent(symbol.toLowerCase()) + "/";
}
export function themesHtml(data, esc, focus = "") {
  return '<p class="in-note">' + esc(data.note) + "</p>" +
    '<nav class="in-chips" aria-label="主题">' + data.themes.map((t) => '<a href="#themes/' + esc(t.id) + '"' + (t.id === focus ? ' aria-current="true"' : "") + ">" + esc(t.title) + "</a>").join("") + "</nav>" +
    data.themes.map((t) =>
      '<section class="panel in-theme' + (t.id === focus ? " in-focus" : "") + '" id="theme-' + esc(t.id) + '"><h2>' + esc(t.title) + "</h2><p>" + esc(t.summary) + "</p>" +
      '<div class="in-roles">' + roles.map(([role, cls]) => {
        const list = t.tickers.filter((s) => s.role === role);
        return list.length ? '<div><h3 class="' + cls + '">' + role + '</h3><ul>' + list.map((s) =>
          "<li><b>" + out(quoteUrl(s.symbol), s.symbol, esc) + "</b> " + esc(s.name || "") + '<small>' + esc(s.why) + "</small></li>").join("") + "</ul></div>" : "";
      }).join("") + "</div>" +
      ((t.articles || []).length ? '<p class="in-links">' + t.articles.filter((id) => titleOf.has(id)).map((id) => '<a href="#article/' + esc(id) + '">专题：' + esc(titleOf.get(id)) + "</a>").join("") + "</p>" : "") +
      "</section>").join("");
}

const themeTitle = new Map(themes.themes.map((t) => [t.id, t.title]));
function moverHtml(m, rank, esc) {
  const dir = /^[−-]/.test(m.change) ? "in-down" : "in-up";
  const links = [
    ...(m.themes || []).filter((id) => themeTitle.has(id)).map((id) => '<a href="#themes/' + esc(id) + '">主题：' + esc(themeTitle.get(id)) + "</a>"),
    ...(m.articles || []).filter((id) => titleOf.has(id)).map((id) => '<a href="#article/' + esc(id) + '">专题：' + esc(titleOf.get(id)) + "</a>"),
  ];
  return '<li class="mv-item"><div class="mv-head"><span class="mv-rank">' + rank + "</span><h4><b>" + out(quoteUrl(m.symbol), m.symbol, esc) + "</b> " + esc(m.name) +
    ' <span class="tag">' + esc(m.kind) + '</span></h4><span class="mv-change ' + dir + '">' + esc(m.change) + "</span></div>" +
    '<p><span class="mv-label">是什么</span>' + esc(m.about) + "</p>" +
    '<p><span class="mv-label mv-ai">AI 分析</span>' + esc(m.why) + "</p>" +
    '<p class="in-source">' + m.sources.map(([label, url]) => out(url, label, esc)).join(" · ") + "</p>" +
    (links.length ? '<p class="in-links">' + links.join("") + "</p>" : "") + "</li>";
}
export function moversHtml(data, esc, focus = "") {
  const boards = data.boards;
  return '<p class="in-note">' + esc(data.note) + "</p>" +
    (boards.length > 1 ? '<nav class="in-chips" aria-label="市场">' + boards.map((b) => '<a href="#movers/' + esc(b.id) + '"' + (b.id === focus ? ' aria-current="true"' : "") + ">" + esc(b.title) + "</a>").join("") + "</nav>" : "") +
    (boards.length ? "" : '<section class="panel"><p>还没有整理好的涨跌榜。</p></section>') +
    boards.map((b) =>
      '<section class="panel mv-board' + (b.id === focus ? " in-focus" : "") + '" id="movers-' + esc(b.id) + '"><h2>' + esc(b.title) + "</h2>" +
      '<p class="in-source">交易日 <time datetime="' + esc(b.session) + '">' + esc(b.session) + "</time>" + (b.sessionLabel ? "（" + esc(b.sessionLabel) + "）" : "") +
      " · 范围：" + esc(b.universe) + (b.index ? " · " + esc(b.index) : "") + " · " + out(b.url, "核对：" + b.source, esc) + "</p>" +
      '<p class="mv-summary">' + esc(b.summary) + "</p>" +
      '<div class="mv-cols">' + [["涨幅前五", b.gainers, "in-up"], ["跌幅前五", b.losers, "in-down"]].map(([label, list, cls]) =>
        '<div><h3 class="' + cls + '">' + label + "</h3>" + (list.length ? '<ol class="mv-list">' + list.map((m, i) => moverHtml(m, i + 1, esc)).join("") + "</ol>" : '<p class="pale">暂无。</p>') + "</div>").join("") +
      "</div></section>").join("");
}

export function glossaryHtml(data, lessonTitles, esc) {
  const terms = data.terms.slice().sort((a, b) => a.term.localeCompare(b.term, "zh-CN"));
  return '<p class="in-note">文章里出现这些词时会加虚线，鼠标停留或点按即可看解释。</p><section class="panel"><dl class="in-glossary">' +
    terms.map((t) => '<div id="term-' + esc(t.term) + '"><dt>' + esc(t.term) + "</dt><dd>" + esc(t.short) +
      (t.lesson ? ' <a href="#academy/' + esc(t.lesson) + '">课程：' + esc(lessonTitles[t.lesson] || t.lesson) + "</a>" : "") + "</dd></div>").join("") +
    "</dl></section>";
}

// Marks the first use of each glossary term in plain text. The text is escaped first; explanations go in attributes.
export function gloss(text, esc, seen = new Set(), terms = glossary.terms) {
  let html = esc(text);
  const slots = [];
  for (const t of terms.slice().sort((a, b) => b.term.length - a.term.length)) {
    if (seen.has(t.term)) continue;
    const needle = esc(t.term);
    const at = html.indexOf(needle);
    if (at < 0) continue;
    seen.add(t.term);
    slots.push('<span class="gloss" tabindex="0" data-tip="' + esc(t.short) + '">' + needle + "</span>");
    html = html.slice(0, at) + "\u0000" + (slots.length - 1) + "\u0000" + html.slice(at + needle.length);
  }
  return html.replace(/\u0000(\d+)\u0000/g, (_, i) => slots[Number(i)]);
}

export async function renderInsights(root, ctx, page, sub = "") {
  const { lessons } = await import("./academy.js");
  const lessonTitles = Object.fromEntries(lessons.map((l) => [l.id, l.title]));
  const esc = ctx.esc;
  const tabs = '<nav class="in-tabs" aria-label="看懂市场">' + pages.map(([id, label]) =>
    '<a href="#' + id + '"' + (id === page ? ' aria-current="page"' : "") + ">" + label + "</a>").join("") + "</nav>";
  const intro = {
    markets: ["市场总览", "股、债、汇、商品、加密货币各看一眼：数值是多少，为什么动。"],
    movers: ["每日涨跌榜", "每个交易日涨得最多、跌得最多的 5 家公司或基金：它们是做什么的，AI 分析为什么会这样。"],
    calendar: ["事件日历", "未来几天会影响市场的会议、数据和公司事件，时间已换算成布里斯班时间。"],
    themes: ["主题地图", "同一件事会让哪些股票一起涨、一起跌，或者反着走。"],
    glossary: ["术语词典", "新闻里常见的金融词，一句话讲明白。"],
  }[page];
  const body = page === "markets" ? overviewHtml(overview, lessonTitles, esc)
    : page === "movers" ? moversHtml(movers, esc, sub)
    : page === "calendar" ? calendarHtml(calendar, lessonTitles, esc)
    : page === "themes" ? themesHtml(themes, esc, sub)
    : glossaryHtml(glossary, lessonTitles, esc);
  root.innerHTML = '<div class="insights"><header class="page-head"><div><h1>' + intro[0] + '</h1><p class="muted">' + intro[1] +
    "</p></div></header>" + tabs + body + '<p class="pale in-foot">只整理公开资料，不构成投资建议。</p></div>';
  if (page === "themes" && sub) root.querySelector("#theme-" + CSS.escape(sub))?.scrollIntoView({ block: "start" });
  if (page === "movers" && sub) root.querySelector("#movers-" + CSS.escape(sub))?.scrollIntoView({ block: "start" });
}
