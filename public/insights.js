// 「看懂市场」：市场总览、每日涨跌榜、事件日历。主题地图和术语词典的页面已下线，函数留着以便恢复；术语提示仍用于正文。内容来自 content/markets，由 npm run content 生成。
import { overview, calendar, themes, glossary, movers, historyDays } from "./insights-data.js";
import { editorial } from "./editorial.js";
import { bindDays } from "./front.js";

export const pages = [
  ["markets", "市场总览"],
  ["movers", "涨跌榜"],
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

function moverHtml(m, rank, esc) {
  const dir = /^[−-]/.test(m.change) ? "in-down" : "in-up";
  const links = [
    ...(m.articles || []).filter((id) => titleOf.has(id)).map((id) => '<a href="#article/' + esc(id) + '">专题：' + esc(titleOf.get(id)) + "</a>"),
  ];
  return '<li class="mv-item"><div class="mv-head"><span class="mv-rank">' + rank + "</span><h4><b>" + out(quoteUrl(m.symbol), m.symbol, esc) + "</b> " + esc(m.name) +
    ' <span class="tag">' + esc(m.kind) + '</span></h4><span class="mv-change ' + dir + '">' + esc(m.change) + "</span></div>" +
    '<p><span class="mv-label">是什么</span>' + esc(m.about) + "</p>" +
    '<p><span class="mv-label mv-ai">AI 分析</span>' + (m.pending ? '<span class="in-pending">待补</span> ' : "") + esc(m.why) + "</p>" +
    '<p class="in-source">' + m.sources.map(([label, url]) => out(url, label, esc)).join(" · ") + "</p>" +
    (links.length ? '<p class="in-links">' + links.join("") + "</p>" : "") + "</li>";
}
// 每个榜的锚点带交易日，往日记录里同名的榜不会冲突。
export const boardAnchor = (session, id) => "movers-" + (session ? session + "-" : "") + id;
export function moversHtml(data, esc, focus = "", session = "") {
  const boards = data.boards;
  return '<p class="in-note">' + esc(data.note) + "</p>" +
    (boards.length > 1 ? '<nav class="in-chips" aria-label="市场">' + boards.map((b) => '<button type="button" class="in-jump" data-jump="' + esc(boardAnchor(session, b.id)) + '"' + (b.id === focus ? ' aria-current="true"' : "") + ">" + esc(b.title) + "</button>").join("") + "</nav>" : "") +
    (boards.length ? "" : '<section class="panel"><p>还没有整理好的涨跌榜。</p></section>') +
    boards.map((b) =>
      '<section class="panel mv-board' + (b.id === focus ? " in-focus" : "") + '" id="' + esc(boardAnchor(session, b.id)) + '"><h2>' + esc(b.title) + "</h2>" +
      '<p class="in-source">交易日 <time datetime="' + esc(b.session) + '">' + esc(b.session) + "</time>" + (b.sessionLabel ? "（" + esc(b.sessionLabel) + "）" : "") +
      " · 范围：" + esc(b.universe) + (b.index ? " · " + esc(b.index) : "") + " · " + out(b.url, "核对：" + b.source, esc) + "</p>" +
      '<p class="mv-summary">' + esc(b.summary) + "</p>" +
      '<div class="mv-cols">' + (b.threshold ? [["涨超 " + b.threshold + "%", b.gainers, "in-up"], ["跌超 " + b.threshold + "%", b.losers, "in-down"]] : [["涨幅前五", b.gainers, "in-up"], ["跌幅前五", b.losers, "in-down"]]).map(([label, list, cls]) =>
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

const isDay = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s);
// 「12月8日 周二」：美股交易日（美东日期）。
export function dayLabel(d) {
  const t = new Date(d + "T12:00:00Z");
  return (t.getUTCMonth() + 1) + "月" + t.getUTCDate() + "日 " + "周" + "日一二三四五六"[t.getUTCDay()];
}
// 日期按钮：点了跳到那一天并展开。最新一天写「最新」，再往前写「前一日」，更早的写日期。
export function dayChips(days, esc) {
  if (days.length < 2) return "";
  return '<nav class="in-chips in-days" aria-label="往日记录"><span class="in-days-label">往日记录</span>' + days.map((d, i) =>
    '<button type="button" data-day="' + esc(d) + '"' + (i ? "" : ' aria-current="true"') + ">" +
    (i === 0 ? "最新" : i === 1 ? "前一日" : esc(dayLabel(d).split(" ")[0])) + "</button>").join("") + "</nav>";
}
// 市场页像报纸：最新一个交易日在最上面（市场总览，下面接涨跌榜），以前的日子依次往下排，点开再看。
export function marketDaysHtml(days, lessonTitles, esc) {
  if (!days.length) return '<section class="panel"><p>还没有整理好的市场记录。</p></section>';
  return days.map((d, i) => {
    const sp = d.overview.groups.flatMap((g) => g.items).find((x) => /标普/.test(x.name));
    return '<details class="in-day" id="day-' + esc(d.session) + '"' + (i ? "" : " open") + "><summary><h2>" +
      (i ? "" : '<span class="in-latest">最新</span>') + esc(dayLabel(d.session)) + "</h2>" +
      (sp?.change ? '<span class="in-day-sp">标普 500 ' + esc(sp.change) + "</span>" : "") + "</summary>" +
      '<h3 class="in-sub">市场总览</h3>' + overviewHtml(d.overview, lessonTitles, esc) +
      '<h3 class="in-sub" id="movers-' + esc(d.session) + '">涨跌榜</h3>' + moversHtml(d.movers, esc, "", d.session) + "</details>";
  }).join("");
}
// 页面最上面的跳转按钮：最新一天的市场总览和每个涨跌榜（杰克关注、标普 500、纳指 100），不用往下翻。
export function jumpNav(day, esc) {
  if (!day) return "";
  const items = [["day-" + day.session, "市场总览", ""], ...day.movers.boards.map((b) => [boardAnchor(day.session, b.id), b.title.replace(/^美股 · /, ""), b.id === "jack" ? " in-jack" : ""])];
  return '<nav class="in-chips in-jumps" aria-label="跳到"><span class="in-days-label">跳到</span>' +
    items.map(([id, t, cls]) => '<button type="button" class="in-jump' + cls + '" data-jump="' + esc(id) + '">' + esc(t) + "</button>").join("") + "</nav>";
}
// 点跳转按钮：展开那一天，滚到对应的位置。
export function bindJumps(root) {
  root.addEventListener("click", (e) => {
    const btn = e.target.closest?.("[data-jump]");
    if (!btn) return;
    const el = root.querySelector("#" + CSS.escape(btn.dataset.jump));
    if (!el) return;
    const d = el.closest("details");
    if (d) d.open = true;
    el.scrollIntoView({ block: "start", behavior: "smooth" });
  });
}
export async function renderInsights(root, ctx, page, sub = "") {
  const lessonTitles = {};
  const esc = ctx.esc;
  if (page === "calendar") {
    root.innerHTML = '<div class="insights"><header class="page-head"><div><h1>事件日历</h1><p class="muted">未来几天会影响市场的会议、数据和公司事件，时间已换算成布里斯班时间。</p></div></header>' +
      calendarHtml(calendar, lessonTitles, esc) + '<p class="pale in-foot">只整理公开资料，不构成投资建议。</p></div>';
    return;
  }
  // 「市场」一页：#markets 看最新，#markets/<日期> 跳到那天，#movers 跳到最新的涨跌榜。
  let days = (await import("./market-history.js")).days;
  if (!days.length) days = [{ session: overview.asOf, overview, movers }];
  root.innerHTML = '<div class="insights in-paper"><header class="page-head"><div><h1>市场</h1><p class="muted">每个美股交易日收盘后更新：先看市场总览，下面是涨跌榜。以前的日子留在下面，点开就能看。</p></div></header>' +
    dayChips(days.map((d) => d.session), esc) + jumpNav(days[0], esc) + marketDaysHtml(days, lessonTitles, esc) +
    '<p class="pale in-foot">只整理公开资料，不构成投资建议。</p></div>';
  bindDays(root);
  bindJumps(root);
  // #movers/jack 之类：直接跳到最新一天的那个榜。
  const board = page === "movers" && sub && !isDay(sub) ? root.querySelector("#" + CSS.escape(boardAnchor(days[0].session, sub))) : null;
  const target = isDay(sub) ? root.querySelector("#day-" + CSS.escape(sub)) : board || (page === "movers" ? root.querySelector("#movers-" + CSS.escape(days[0].session)) : null);
  if (target) {
    const d = target.closest("details");
    if (d) d.open = true;
    root.querySelector('[data-day="' + (isDay(sub) ? sub : "") + '"]')?.click();
    target.scrollIntoView({ block: "start" });
  }
}
