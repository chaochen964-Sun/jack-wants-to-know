// 新闻：按板块分的新闻（底栏第三个，默认半导体与 AI），以及新闻全文页。
// 新闻来自 content/news（每天早上和收盘价一起更新）和 content/editorial（专题），由 npm run content 生成。
import { news, sectors } from "./news-data.js";
import { editorial } from "./editorial.js";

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


function line(i, esc, withSummary = false) {
  return '<a class="np-item" href="#' + esc(i.path) + '"><span class="np-meta">' +
    '<time datetime="' + esc(i.time) + '">' + esc(when(i.time)) + "</time>" +
    (i.tickers?.length ? '<span class="np-tickers">' + i.tickers.slice(0, 4).map(esc).join(" ") + "</span>" : "") +
    (i.kind === "专题" ? '<span class="np-kind">专题</span>' : "") + "</span>" +
    "<h3>" + esc(i.title) + "</h3>" + (withSummary ? "<p>" + esc(i.summary) + "</p>" : "") + "</a>";
}

// 按布里斯班日期分组，往日的新闻一直保留在下面。
const dayOf = (time) => time.length === 10 ? time : brisbaneDay(new Date(time));
export function dayHeading(d, today) {
  const t = new Date(d + "T12:00:00+10:00");
  const label = (t.getUTCMonth() + 1) + "月" + t.getUTCDate() + "日 周" + "日一二三四五六"[t.getUTCDay()];
  return d === today ? "今天 · " + label : label;
}
// 「今天」「昨天」「前天」，更早的写日期。
export function dayChipLabel(d, today) {
  const diff = Math.round((Date.parse(today) - Date.parse(d)) / 86400000);
  return diff === 0 ? "今天" : diff === 1 ? "昨天" : diff === 2 ? "前天" : dayHeading(d, "").split(" ")[0];
}
function newsDayChips(list, esc, today) {
  const days = [...new Set(list.map((i) => dayOf(i.time)))];
  if (days.length < 2) return "";
  return '<nav class="np-days" aria-label="按日期看"><span>往日新闻</span>' + days.map((d, i) =>
    '<button type="button" data-day="' + esc(d) + '"' + (i ? "" : ' aria-current="true"') + ">" + esc(dayChipLabel(d, today)) + "</button>").join("") + "</nav>";
}
// 每天一块，可以折叠：最新的一天展开，往日的折叠在下面，点日期展开。
function byDay(list, esc, today) {
  const groups = [];
  for (const i of list) {
    const d = dayOf(i.time);
    if (groups.at(-1)?.[0] !== d) groups.push([d, []]);
    groups.at(-1)[1].push(i);
  }
  return groups.map(([d, items], n) =>
    '<details class="np-daybox" data-day-target="' + esc(d) + '"' + (n ? "" : " open") + '><summary class="np-day"><span>' + esc(dayHeading(d, today)) +
    '</span><small>' + items.length + " 条</small></summary>" + items.map((i) => line(i, esc, true)).join("") + "</details>").join("");
}

export function sectorHtml(id, esc, now = new Date()) {
  if (!sectorName[id]) id = "ai";
  const all = feed();
  const list = all.filter((i) => i.sector === id);
  const latest = all.find((i) => i.time.length > 10);
  const date = new Intl.DateTimeFormat("zh-CN", { timeZone: TZ, month: "long", day: "numeric", weekday: "long" }).format(now);
  return '<div class="np np-today"><header class="np-masthead"><h1>新闻</h1><p class="np-kicker"><span>' + esc(date) + "</span><span>每天早上和收盘价一起更新" +
    (latest ? "，最新 " + esc(when(latest.time)) : "") + "</span></p></header>" +
    '<nav class="np-tabs" aria-label="板块">' + sectors.map(([s, t]) => {
      const n = all.filter((i) => i.sector === s).length;
      return '<a href="#sector/' + esc(s) + '"' + (s === id ? ' aria-current="page"' : "") + ">" + esc(t).replace("与", '<span class="np-tab-and">与</span>') + (n ? "<small>" + n + "</small>" : "") + "</a>";
    }).join("") + "</nav>" +
    newsDayChips(list, esc, brisbaneDay(now)) + '<section class="np-list">' + (list.length ? byDay(list, esc, brisbaneDay(now)) : '<p class="pale np-empty">这个板块最近没有新消息。</p>') + "</section>" +
    '<p class="pale np-foot">只整理公开报道，不构成投资建议。</p></div>';
}

const outLink = (label, url, esc) =>
  /^https:\/\//.test(url) ? '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + " ↗</a>" : esc(label);

export function newsHtml(id, esc) {
  const n = news.find((x) => x.id === id);
  if (!n) return '<section class="panel"><p>找不到这条新闻，可能已经过期。</p><a href="#sector">回到新闻</a></section>';
  return '<article class="panel article"><div class="feed-meta"><a class="tag" href="#sector/' + esc(n.sector) + '">' + esc(sectorName[n.sector]) + "</a>" +
    '<time datetime="' + esc(n.time) + '">' + esc(when(n.time)) + "（布里斯班）</time>" +
    (n.tickers?.length ? "<span>·</span>" + n.tickers.map(esc).join(" ") : "") + "</div><h1>" + esc(n.title) + '</h1><p class="deck">' + esc(n.summary) + "</p>" +
    (n.body || []).map(([t, p, links = []]) => "<section><h2>" + esc(t) + "</h2><p>" + esc(p) + "</p>" +
      (links.length ? '<p class="pale">' + links.map(([l, u]) => outLink(l, u, esc)).join(" · ") + "</p>" : "") + "</section>").join("") +
    "<section><h2>来源</h2><p>" + n.sources.map(([l, u]) => outLink(l, u, esc)).join("<br>") + "</p></section>" +
    '<p class="pale">只整理公开报道，不构成投资建议。</p></article>';
}

// 点日期按钮：展开那一天并滚过去（不改地址栏，地址栏的 # 用来切页面）。
export function bindDays(root) {
  root.querySelectorAll("[data-day]").forEach((btn) => btn.addEventListener("click", () => {
    const el = root.querySelector('[data-day-target="' + btn.dataset.day + '"]') || root.querySelector("#day-" + CSS.escape(btn.dataset.day));
    if (!el) return;
    if (el.tagName === "DETAILS") el.open = true;
    root.querySelectorAll("[data-day]").forEach((b) => b.toggleAttribute("aria-current", b === btn));
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }));
}

