// 页面渲染：只拼 HTML 字符串，不碰 DOM，方便测试。所有文字先转义。
export const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const TZ = "Australia/Brisbane";
export const brisbaneDay = (d = new Date()) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
const dayOf = (t) => (t.length === 10 ? t : brisbaneDay(new Date(t)));
const clock = (t) =>
  t.length === 10 ? "" : new Intl.DateTimeFormat("zh-CN", { timeZone: TZ, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date(t));
const dayLabel = (d) => {
  const [y, m, dd] = d.split("-").map(Number);
  const w = "日一二三四五六"[new Date(Date.UTC(y, m - 1, dd)).getUTCDay()];
  return m + " 月 " + dd + " 日 星期" + w;
};

function safeUrl(raw) {
  try {
    const u = new URL(raw);
    return u.protocol === "https:" && !u.username && !u.password ? u.href : "";
  } catch {
    return "";
  }
}
export function out(url, label) {
  const u = safeUrl(url);
  return u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + " ↗</a>" : esc(label);
}
const dir = (change) => (/^[−-]/.test(change || "") ? " down" : /^\+/.test(change || "") ? " up" : "");
const tickers = (list) => (list || []).map((t) => '<span class="tk">' + esc(t) + "</span>").join("");
const srcLine = (list) => '<p class="src">来源：' + list.map(([l, u]) => out(u, l)).join("　") + "</p>";

export function matches(n, q) {
  if (!q) return true;
  const hay = [n.title, n.summary, n.tag, ...(n.tickers || [])].join(" ").toLowerCase();
  return q.toLowerCase().split(/\s+/).filter(Boolean).every((w) => hay.includes(w));
}

export function newsListHtml(news, q = "") {
  const list = news.filter((n) => matches(n, q));
  if (!list.length) return '<p class="empty">' + (q ? "没有找到相关新闻。" : "还没有新闻。") + "</p>";
  const days = [];
  for (const n of list) {
    const d = dayOf(n.time);
    if (!days.length || days.at(-1)[0] !== d) days.push([d, []]);
    days.at(-1)[1].push(n);
  }
  return days
    .map(([d, items]) =>
      '<section class="day"><h2>' + esc(dayLabel(d)) + "</h2>" +
      items.map((n) => {
        const meta = '<div class="meta">' + (clock(n.time) ? "<time>" + esc(clock(n.time)) + "</time>" : "") +
          '<span class="tag">' + esc(n.tag) + "</span>" + tickers(n.tickers) + "</div>";
        const head = "<h3>" + esc(n.title) + "</h3><p>" + esc(n.summary) + "</p>";
        return n.body?.length
          ? '<a class="item" href="#news/' + esc(n.id) + '">' + meta + head + '<span class="more">阅读全文 →</span></a>'
          : '<article class="item">' + meta + head + srcLine(n.sources) + "</article>";
      }).join("") + "</section>")
    .join("");
}

export function articleHtml(n) {
  if (!n) return '<p class="empty">找不到这条新闻。<a href="#news">回到新闻</a></p>';
  return '<article class="article"><a class="back" href="#news">← 新闻</a><div class="meta">' +
    "<time>" + esc(dayOf(n.time)) + (clock(n.time) ? " " + esc(clock(n.time)) : "") + "</time>" +
    '<span class="tag">' + esc(n.tag) + "</span>" + tickers(n.tickers) + "</div><h1>" + esc(n.title) + '</h1><p class="lead">' + esc(n.summary) + "</p>" +
    (n.body || []).map(([q, p, links = []]) =>
      "<h2>" + esc(q) + "</h2><p>" + esc(p) + "</p>" + (links.length ? srcLine(links) : "")).join("") +
    srcLine(n.sources) + '<p class="note">资料来自公开报道，不构成投资建议。</p></article>';
}

const figureCard = (i) =>
  '<div class="fig"><span>' + esc(i.name) + "</span><b>" + esc(i.value || "") + "</b>" +
  (i.change ? '<em class="' + dir(i.change).trim() + '">' + esc(i.change) + "</em>" : "") + "</div>";

function moverHtml(m, rank) {
  return '<li class="mv"><details><summary><span class="rank">' + rank + "</span><b>" + esc(m.symbol) + "</b> " + esc(m.name) +
    '<em class="' + dir(m.change).trim() + '">' + esc(m.change) + "</em></summary>" +
    '<p><b>是什么：</b>' + esc(m.about) + "</p><p><b>AI 分析：</b>" + esc(m.why) + "</p>" + srcLine(m.sources) + "</details></li>";
}

export function summaryHtml(summaries, date = "") {
  if (!summaries.length) return '<p class="empty">还没有市场总结。</p>';
  const s = summaries.find((x) => x.date === date) || summaries[0];
  const src = s.sources || [[s.indices[0].source, s.indices[0].url]];
  return '<div class="summary"><p class="kicker">美股交易日 ' + esc(s.date) + (s.label ? " · " + esc(s.label) : "") + "</p>" +
    "<h1>" + esc(s.headline) + '</h1><div class="figs">' + s.indices.map(figureCard).join("") + "</div>" +
    '<p class="analysis">' + esc(s.analysis) + "</p>" +
    (s.tech
      ? '<section class="block"><h2>科技板块</h2><p>' + esc(s.tech.summary) + '</p><ul class="tech">' +
        s.tech.items.map((i) =>
          "<li><div><b>" + esc(i.symbol || "") + "</b> " + esc(i.name) + '<em class="' + dir(i.change).trim() + '">' + esc(i.change) + "</em></div>" +
          "<p>" + esc(i.note) + " " + out(i.url, i.source) + "</p></li>").join("") + "</ul></section>"
      : "") +
    (s.movers
      ? '<section class="block"><h2>涨跌前五 <small>' + esc(s.movers.universe) + " · " + out(s.movers.url, s.movers.source) + "</small></h2>" +
        '<div class="cols">' + [["涨幅前五", s.movers.gainers, "up"], ["跌幅前五", s.movers.losers, "down"]].map(([t, list, cls]) =>
          '<div><h3 class="' + cls + '">' + t + "</h3>" + (list.length ? '<ol class="movers">' + list.map((m, i) => moverHtml(m, i + 1)).join("") + "</ol>" : '<p class="empty">暂无</p>') + "</div>").join("") +
        "</div></section>"
      : "") +
    (s.other?.length ? '<section class="block"><h2>利率、商品与加密</h2><div class="figs">' + s.other.map(figureCard).join("") + "</div></section>" : "") +
    srcLine(src) + '<p class="note">数值来自公开收盘报道，不同来源可能略有差异；「AI 分析」是根据当天报道的推断，不构成投资建议。</p>' +
    (summaries.length > 1
      ? '<nav class="past" aria-label="往日总结"><h2>往日总结</h2>' + summaries.map((x) =>
          '<a href="#summary/' + esc(x.date) + '"' + (x.date === s.date ? ' aria-current="page"' : "") + ">" + esc(x.date) + "</a>").join("") + "</nav>"
      : "") + "</div>";
}

export function calendarHtml(cal, now = brisbaneDay()) {
  const sorted = cal.events.slice().sort((a, b) => a.date.localeCompare(b.date));
  const row = (e) =>
    '<li class="ev' + (e.date < now ? " past" : "") + '"><div class="when"><b>' + esc(e.date.slice(5).replace("-", "/")) + "</b>" +
    (e.brisbane ? "<small>" + esc(e.brisbane) + "</small>" : "") + "</div><div><h3>" + '<span class="tag">' + esc(e.kind) + "</span>" + esc(e.title) +
    (e.confirmed ? "" : ' <span class="pending">待确认</span>') + "</h3><p>" + esc(e.why || "") + "</p>" +
    (e.tickers?.length ? '<p class="meta">' + tickers(e.tickers) + "</p>" : "") + '<p class="src">' + out(e.url, e.source) + "</p></div></li>";
  const next = sorted.filter((e) => e.date >= now), past = sorted.filter((e) => e.date < now).reverse();
  return '<p class="note">' + esc(cal.note) + "</p>" +
    '<section class="block"><h2>接下来</h2>' + (next.length ? '<ol class="events">' + next.map(row).join("") + "</ol>" : '<p class="empty">暂无已登记的事件。</p>') + "</section>" +
    (past.length ? '<section class="block"><h2>已经过去</h2><ol class="events">' + past.map(row).join("") + "</ol></section>" : "");
}
