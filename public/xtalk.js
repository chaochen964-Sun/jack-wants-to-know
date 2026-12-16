// X逼逼叨：大人物（政府官员、科技公司老板、华尔街名人）在 X 上说了什么，每天早上 9 点更新。
// 内容来自 content/x/<布里斯班日期>.json，由 npm run content 生成 x-data.js。
// 每天一块，可以展开收起：最新的一天展开，往日的折叠在下面；每天最后有可展开的完整原文。
import { days } from "./x-data.js";
import { brisbaneDay, dayHeading, dayChipLabel, when } from "./front.js";

const outLink = (label, url, esc) =>
  /^https:\/\//.test(url) ? '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + " ↗</a>" : esc(label);

// 原文里的 https 链接变成可点的链接，其余照原样（保留换行）。
// 只有 ==== 的分隔线去掉（手机上会折成两行）。
export function linkify(text, esc) {
  return String(text).replace(/^[=＝\-—]{8,}\s*$/gm, "").replace(/\n{3,}/g, "\n\n").split(/(https:\/\/[^\s）)，。]+)/).map((part, i) =>
    i % 2 ? '<a href="' + esc(part) + '" target="_blank" rel="noopener noreferrer">' + esc(part) + "</a>" : esc(part)).join("");
}

function item(i, esc) {
  return '<article class="x-item"><header class="x-who"><strong>' + esc(i.who) + "</strong>" +
    (i.role ? "<span>" + esc(i.role) + "</span>" : "") +
    (i.kind ? '<span class="np-kind">' + esc(i.kind) + "</span>" : "") +
    (i.time ? '<time datetime="' + esc(i.time) + '">' + esc(when(i.time)) + "</time>" : "") + "</header>" +
    "<p>" + esc(i.text) + "</p>" +
    (i.impact ? '<p class="x-impact"><b>可能影响：</b>' + esc(i.impact) + "</p>" : "") +
    (i.status ? '<p class="x-note"><b>状态：</b>' + esc(i.status) + "</p>" : "") +
    (i.note ? '<p class="x-note"><b>补充：</b>' + esc(i.note) + "</p>" : "") +
    (i.tickers?.length || i.links?.length
      ? '<p class="x-foot">' + (i.tickers?.length ? '<span class="np-tickers">' + i.tickers.map(esc).join(" ") + "</span>" : "") +
        (i.links || []).map(([l, u]) => outLink(l, u, esc)).join(" · ") + "</p>"
      : "") + "</article>";
}

const count = (d) => d.groups.reduce((n, g) => n + g.items.length, 0);

function dayBox(d, esc, today, open) {
  return '<details class="np-daybox x-day" data-day-target="' + esc(d.date) + '"' + (open ? " open" : "") +
    '><summary class="np-day"><span>' + esc(dayHeading(d.date, today)) + "</span><small>" + count(d) + " 条</small></summary>" +
    (d.intro ? '<p class="x-intro">' + esc(d.intro) + "</p>" : "") +
    d.groups.map((g) => '<section class="x-group"><h2>' + esc(g.title) + "</h2>" + g.items.map((i) => item(i, esc)).join("") + "</section>").join("") +
    (d.full || []).map(([title, body]) => '<details class="x-full"><summary>' + esc(title) + '</summary><div class="x-raw">' + linkify(body, esc) + "</div></details>").join("") +
    "</details>";
}

export function xHtml(esc, openDay = "", now = new Date(), list = days) {
  const today = brisbaneDay(now);
  const first = list.some((d) => d.date === openDay) ? openDay : list[0]?.date;
  const date = new Intl.DateTimeFormat("zh-CN", { timeZone: "Australia/Brisbane", month: "long", day: "numeric", weekday: "long" }).format(now);
  return '<div class="np np-today x-page"><header class="np-masthead"><h1>X逼逼叨</h1><p class="np-kicker"><span>' + esc(date) +
    "</span><span>大人物在 X 上说了什么 · 每天早上 9 点更新</span></p></header>" +
    (list.length > 1
      ? '<nav class="np-days" aria-label="按日期看"><span>往日记录</span>' + list.map((d) =>
          '<button type="button" data-day="' + esc(d.date) + '"' + (d.date === first ? ' aria-current="true"' : "") + ">" + esc(dayChipLabel(d.date, today)) + "</button>").join("") + "</nav>"
      : "") +
    '<section class="np-list">' + (list.length ? list.map((d) => dayBox(d, esc, today, d.date === first)).join("") : '<p class="pale np-empty">还没有内容。</p>') + "</section>" +
    '<p class="pale np-foot">只整理公开发言和报道，不构成投资建议。</p></div>';
}
