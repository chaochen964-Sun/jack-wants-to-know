import { news, summaries, calendar } from "./data.js";
import { esc, newsListHtml, articleHtml, summaryHtml, calendarHtml } from "./views.js";

const $ = (s) => document.querySelector(s);
const tabs = [
  ["news", "股票新闻"],
  ["summary", "当日市场总结"],
  ["calendar", "事件日历"],
];
const nav = tabs.map(([id, t]) => '<a data-tab="' + id + '" href="#' + id + '">' + t + "</a>").join("");
$("#tabs").innerHTML = nav;
$("#bottom").innerHTML = nav;

const latest = news[0]?.time || "";
const updated = latest.length > 10
  ? new Intl.DateTimeFormat("zh-CN", { timeZone: "Australia/Brisbane", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date(latest))
  : latest;

function newsPage(root) {
  root.innerHTML =
    '<div class="head"><h1>股票新闻</h1><p class="note">每小时更新 · 最新一条 ' + esc(updated) + "（布里斯班时间）</p></div>" +
    '<input id="q" type="search" placeholder="搜索公司、代码或关键词，例如 TSLA" aria-label="搜索新闻" />' +
    '<div id="list"></div>';
  const list = $("#list"), q = $("#q");
  const draw = () => (list.innerHTML = newsListHtml(news, q.value.trim()));
  q.oninput = draw;
  draw();
}

function route() {
  const [page, sub = ""] = decodeURIComponent(location.hash.slice(1)).split("/");
  const name = tabs.some(([id]) => id === page) ? page : "news";
  const root = $("#content");
  document.querySelectorAll("[data-tab]").forEach((a) => a.toggleAttribute("aria-current", a.dataset.tab === name));
  if (name === "news" && sub) root.innerHTML = articleHtml(news.find((n) => n.id === sub));
  else if (name === "news") newsPage(root);
  else if (name === "summary") root.innerHTML = summaryHtml(summaries, sub);
  else root.innerHTML = '<div class="head"><h1>事件日历</h1></div>' + calendarHtml(calendar);
  document.title = "杰克想知道 · " + tabs.find(([id]) => id === name)[1];
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
route();
