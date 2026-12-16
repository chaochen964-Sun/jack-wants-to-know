import { icon } from "./icons.js";
import { mountClocks } from "./clocks.js";
import { editorial } from "./editorial.js";

const $ = (s) => document.querySelector(s);
// The public read-only build (scripts/build-public.mjs) marks its page; it has no server, login or editing.
export const PUBLIC = document.querySelector('meta[name="jack-mode"]')?.content === "public";
const publicRoutes = new Set(["home", "watch", "stock", "article", "brief", "sector", "x", "search", "markets", "movers", "calendar"]);
export const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
export async function api(path, data) {
  if (PUBLIC) throw Object.assign(Error("公开版只提供阅读，不连接私人工作台。"), { status: 404 });
  let r;
  try {
    r = await fetch(path, {
      method: data === undefined ? "GET" : "POST",
      credentials: "same-origin",
      cache: "no-store",
      ...(data === undefined
        ? {}
        : {
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
          }),
    });
  } catch {
    throw Error("网络连接中断，请检查网络后再试。");
  }
  let b;
  try {
    b = await r.json();
  } catch {
    throw Error("会话可能已到期，请重新登录并刷新页面。");
  }
  if (!r.ok) {
    const e = Error(b.error || b.message || "操作未完成。");
    e.status = r.status;
    e.login = b.login;
    throw e;
  }
  return b;
}
const groups = [
  [
    "每日",
    [
      ["home", "stocks", "每日看盘"],
      ["markets", "layers", "市场"],
      ["sector", "news", "新闻"],
      ["x", "x", "X逼逼叨"],
      ["calendar", "calendar", "事件日历"],
    ],
  ],
  [
    "资讯中心",
    [
      ["news", "globe", "澳洲与国际"],
      ["policy", "policy", "政策与生活"],
      ["tech", "chip", "AI 与科技"],
    ],
  ],
  [
    "投资研究",
    [
      ["stocks", "stocks", "关注公司动态"],
      ["stocks/quotes", "signal", "关注股票行情"],
      ["property", "property", "房价与物业"],
      ["business", "business", "餐饮生意机会"],
    ],
  ],
  [
    "学习与工具",
    [
      ["archive", "archive", "周报与资料库"],
    ],
  ],
];
if (PUBLIC) {
  for (const g of groups) g[1] = g[1].filter(([id]) => publicRoutes.has(id.split("/")[0]));
  groups.splice(0, groups.length, ...groups.filter((g) => g[1].length));
}
let session = null,
  loginMode = "site",
  chatContext = null,
  timer;
const names = Object.fromEntries(
  groups.flatMap(([group, items]) =>
    items.map(([id, ic, title]) => [id, { group, title, ic }]),
  ),
);
Object.assign(names, {
  article: { group: "资讯中心", title: "专题阅读" },
  watch: { group: "每日", title: "每日看盘" },
  stock: { group: "每日看盘", title: "股票详情" },
  brief: { group: "新闻", title: "新闻" },
  movers: { group: "每日", title: "市场" },
  search: { group: "工作台", title: "全站搜索" },
  updates: { group: "工作台", title: "报告更新" },
  saved: { group: "学习与工具", title: "收藏文章" },
});
function go(path) {
  const hash = "#" + String(path).replace(/^#?\/?/, "");
  if (hash === location.hash) route();
  else location.hash = hash;
}
function toast(message) {
  const n = $("#notice");
  n.textContent = message;
  n.hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => (n.hidden = true), 4000);
}
function ask() {
  toast("GPT 查询已停用，可以在 AI 问答历史中查看旧记录。");
}
const ctx = {
  api,
  go,
  ask,
  esc,
  icon,
  toast,
  get session() {
    return session;
  },
  get chatContext() {
    return chatContext;
  },
  clearContext() {
    chatContext = null;
  },
  login: showLogin,
  publicMode: PUBLIC,
};
if (PUBLIC) document.documentElement.classList.add("public-mode");
function menu(open) {
  document.body.classList.toggle("menu-open", open);
  $("#curtain").hidden = !open;
  $("#menu").setAttribute("aria-expanded", String(open));
}
$("#nav").innerHTML = groups
  .map(
    ([g, items]) =>
      '<div class="nav-group">' +
      g +
      "</div>" +
      items
        .map(
          ([id, ic, t]) =>
            '<a class="nav-link" data-nav="' +
            id +
            '" href="#' +
            id +
            '">' +
            icon(ic) +
            "<span>" +
            t +
            "</span></a>",
        )
        .join(""),
  )
  .join("");
$("#mobile-nav").innerHTML =
  [
    ["home", "stocks", "看盘"],
    ["markets", "layers", "市场"],
    ["sector", "news", "新闻"],
    ["x", "x", "X逼逼叨"],
    ["calendar", "calendar", "日历"],
  ]
    .map(
      ([id, ic, t]) =>
        '<a data-nav="' +
        id +
        '" href="#' +
        id +
        '">' +
        icon(ic) +
        "<span>" +
        t +
        "</span></a>",
    )
    .join("");
$("#menu").innerHTML = icon("menu");
$("#menu").onclick = () => menu(!document.body.classList.contains("menu-open"));
$("#curtain").onclick = () => menu(false);
$("#nav").onclick = () => menu(false);
mountClocks(document.getElementById("clocks"));
$("#search-top").innerHTML =
  icon("search", 16) + "<span>" + (PUBLIC ? "搜索全站" : "搜索工作台") + "</span><kbd>⌘ K</kbd>";
$("#search-top").onclick = () => go("search");
document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    go("search");
  }
  if (e.key === "Escape") menu(false);
});
async function check() {
  if (PUBLIC) return;
  try {
    session = await api("/api/session");
    // Quote auto-check UI retired at the owner’s request.
  } catch (e) {
    session = null;
    loginMode =
      e.login || (location.hostname === "127.0.0.1" ? "local" : "site");
  }
}
function showLogin() {
  if (loginMode !== "local") {
    location.assign(
      "/signin-with-chatgpt?return_to=" + encodeURIComponent("/"),
    );
    return;
  }
  const d = $("#login");
  d.className = "account-box";
  d.innerHTML =
    '<form><h2>登录私人工作台</h2><p>输入启动终端显示的本机口令，或你设置的 LOCAL_PASSWORD。</p><label class="field">本机登录口令<input name="password" type="password" autocomplete="current-password" required></label><p role="alert"></p><div class="button-row"><button class="primary">登录</button><button type="button">取消</button></div></form>';
  d.showModal();
  d.querySelector("input").focus();
  d.querySelector("[type=button]").onclick = () => d.close();
  d.querySelector("form").onsubmit = async (e) => {
    e.preventDefault();
    try {
      await api("/local/login", { password: d.querySelector("input").value });
      await check();
      d.close();
      route();
    } catch (err) {
      d.querySelector("[role=alert]").textContent = err.message;
    }
  };
}
const fmt = (iso, options = {}) =>
  new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Australia/Brisbane",
    ...options,
  }).format(iso ? new Date(iso) : new Date());
const head = (title, more = "") =>
  '<div class="page-head"><div><h1>' +
  esc(title) +
  "</h1>" +
  more +
  "</div></div>";
const link = (path, text) =>
  '<a class="section-link" href="#' +
  esc(path) +
  '">' +
  esc(text) +
  icon("chev", 14) +
  "</a>";
function feedCard(item) {
  return (
    '<a class="feed-item" href="#' +
    esc(item.path) +
    '"><div class="feed-meta"><span class="tag ' +
    esc(item.section || "") +
    '">' +
    esc(item.group) +
    "</span>" +
    esc(item.date) +
    "<span>·</span>" +
    esc(item.source) + (item.languageLabel ? " · " + esc(item.languageLabel) : "") +
    "</div><h3>" +
    esc(item.title) +
    "</h3><p>" +
    esc(item.summary) +
    "</p></a>"
  );
}
function publicFeed() {
  return editorial.map((a) => ({ ...a, path: "article/" + a.id }));
}
function adapt(i) {
  return {
    ...i,
    path: "archive/" + i.reportId + "~" + i.id,
    group: i.region || names[i.section]?.title || "资讯",
    date: i.publishedAt ? fmt(i.publishedAt,{year:"numeric",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23"})+"（布里斯班）" : "发布日期未知",
  };
}
function locked(root) {
  root.innerHTML =
    '<section class="panel narrow"><h1>私人工作台</h1><p>登录后可以查看个人资料、保存学习记录和更新报告。</p><button class="primary">登录</button></section>';
  root.querySelector("button").onclick = showLogin;
}
let refreshHomeOnReturn;
// 每日看盘：打开网站的第一页，默认半导体与 AI，上面的标签切换板块，下面的日期看往日收盘。
async function watchPage(root, sub = "") {
  const { watchHtml } = await import("./watch.js");
  const [sector = "ai", day = ""] = sub.split("/");
  root.innerHTML = watchHtml(sector, esc, day);
}
// 新闻：默认是半导体与 AI，上面的标签切换板块。
async function home(root, sector = "ai") {
  const { sectorHtml, bindDays } = await import("./front.js");
  let lastRead = Date.now();
  root.innerHTML = sectorHtml(sector, esc);
  bindDays(root);
  refreshHomeOnReturn = () => {
    if (root.isConnected && Date.now() - lastRead >= 60000) {
      lastRead = Date.now();
      root.innerHTML = sectorHtml(sector, esc);
      bindDays(root);
    }
  };
}
async function articles(root, id) {
  const a = editorial.find((a) => a.id === id);
  if (!a) {
    root.textContent = "找不到这篇文章。";
    return;
  }
  let saved = session ? (await api("/api/state/bookmarks")).value || [] : [];
  const checkedOn = esc(a.checked || a.date);
  const { gloss } = await import("./insights.js");
  const { sectorName } = await import("./front.js");
  const seen = new Set();
  root.innerHTML =
    '<article class="panel article"><div class="feed-meta"><a class="tag" href="#sector/' +
    esc(a.sector) + '">' +
    esc(sectorName[a.sector] || a.group) +
    "</a>编辑专题 · 资料核查 " +
    checkedOn +
    "</div><h1>" +
    esc(a.title) +
    '</h1><p class="deck">' +
    gloss(a.summary, esc, seen) +
    "</p>" + (PUBLIC ? "" : '<div class="button-row"><button class="primary inline-button" data-ask>' +
    icon("spark") +
    "问 AI</button><button data-save>" +
    icon("bookmark", 15) +
    " " +
    (saved.includes(id) ? "已收藏" : "收藏") +
    "</button></div>") +
    a.parts
      .map(([t, p, sources = []]) => {
        const links = sources.map(([label, url]) =>
          '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + '</a>'
        );
        return "<section><h2>" + esc(t) + "</h2><p>" + gloss(p, esc, seen) + "</p>" +
          (links.length ? '<p class="pale">' + links.join(" · ") + "</p>" : "") + "</section>";
      })
      .join("") +
    "<section><h2>来源与时间</h2><p>事件或资料日期　" +
    a.event +
    "<br>来源发布日期　" +
    a.published +
    "<br>资料核查日期　" +
    checkedOn +
    '</p><a target="_blank" rel="noopener noreferrer" href="' +
    esc(a.url) +
    '">' +
    a.source +
    " 原文 " +
    icon("external", 14) +
    "</a></section>" +
    "</article>";
  if (PUBLIC) return;
  root.querySelector("[data-ask]").onclick = () =>
    ask(
      a.title,
      [a.summary, ...a.parts.map(([t, p, sources = []]) =>
        [t + "：" + p, ...sources.map(([label, url]) => label + " " + url)].join("\n")
      ), a.url].join("\n"),
    );
  root.querySelector("[data-save]").onclick = async (e) => {
    if (!session) return showLogin();
    try {
      const v = saved.includes(id)
        ? saved.filter((x) => x !== id)
        : [...saved, id];
      await api("/api/state/bookmarks", { value: v });
      saved = v;
      e.target.textContent = v.includes(id) ? "已收藏" : "收藏";
    } catch (err) {
      toast(err.message);
    }
  };
}
async function search(root, q) {
  const { feed } = await import("./front.js");
  root.innerHTML =
    head("全站搜索") +
    '<section class="panel narrow"><label class="field">' + (PUBLIC ? "搜索新闻和专题" : "搜索新闻、公司、专题和历史报告") + '<input class="search-field" maxlength="100" type="search" placeholder="例如：英伟达、NVDA、比特币"></label><div class="results" aria-live="polite"></div></section>';
  const input = root.querySelector("input"),
    box = root.querySelector(".results");
  const [m, f] = await Promise.all([
    session ? api("/api/markets/watchlist").catch(() => null) : null,
    session ? api("/api/reports/home").catch(() => null) : null,
  ]);
  let revision = 0;
  const run = async () => {
    const rev = ++revision,
      term = input.value.trim().toLowerCase();
    if (!term) {
      box.innerHTML = '<p class="empty">输入关键词开始搜索。</p>';
      return;
    }
    const news = [...feed(), ...(f?.items || []).map(adapt)].filter((a) =>
      [a.title, a.summary, a.originalTitle, a.originalSummary, a.group, a.source, ...(a.tickers || [])]
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
    const rows = [

      ...news.map((x) => [x.path, x.title, x.kind || x.group]),
      ...(m?.items || [])
        .filter((x) =>
          [x.name, x.symbol].join(" ").toLowerCase().includes(term),
        )
        .map((x) => [
          "stocks/" + x.symbol,
          x.symbol + "　" + x.name,
          "关注股票",
        ]),
    ];
    if (session) {
      try {
        const archive = await api(
          "/api/reports/archive?q=" + encodeURIComponent(term),
        );
        for (const d of archive.reports || [])
          rows.push([
            "archive/" + d.id,
            d.date + " · " + (names[d.section]?.title || d.section) + "报告",
            "资料库",
          ]);
      } catch {}
    }
    if (rev !== revision) return;
    box.innerHTML =
      '<p class="result-note">' +
      (rows.length ? "找到 " + rows.length + " 条结果" : "暂无匹配结果") +
      "</p>" +
      rows
        .slice(0, 80)
        .map(
          ([p, t, g]) =>
            '<a class="feed-item" href="#' +
            esc(p) +
            '"><span class="tag">' +
            esc(g) +
            "</span><h3>" +
            esc(t) +
            "</h3></a>",
        )
        .join("");
  };
  input.value = q || "";
  let wait;
  input.oninput = () => {
    clearTimeout(wait);
    revision++;
    wait = setTimeout(run, 170);
  };
  await run();
  input.focus();
}
// 「返回」：站内点进来的回到上一页；直接打开链接的回到每日看盘。
let visited = 0;
function backBar() {
  const bar = document.createElement("div");
  bar.className = "backbar";
  bar.innerHTML = '<button type="button" data-back aria-label="返回上一页">' + icon("arrow", 16) + "<span>返回</span></button>" +
    '<a href="#home" aria-label="关闭，回到每日看盘">' + icon("close", 16) + "<span>每日看盘</span></a>";
  bar.querySelector("[data-back]").onclick = () => (visited > 1 && history.length > 1 ? history.back() : go("home"));
  return bar;
}
async function route() {
  refreshHomeOnReturn = null;
  menu(false);
  const raw = location.hash.slice(1).replace(/^\//, "") || "home";
  const [r, ...parts] = raw.split("/");
  let sub;
  try {
    sub = decodeURIComponent(parts.join("/"));
  } catch {
    sub = "";
  }
  const routeName = names[r] && (!PUBLIC || publicRoutes.has(r)) ? r : "home";
  const navName = routeName === "stocks" && sub === "quotes" ? "stocks/quotes"
    : routeName === "brief" ? "sector" : ["watch", "stock"].includes(routeName) ? "home" : routeName === "movers" ? "markets" : routeName;
  const n = names[navName];
  document.title = n.title + " · 杰克想知道";
  $("#crumb-group").textContent = n.group;
  $("#crumb-name").textContent = n.title;
  document.querySelectorAll("[data-nav]").forEach((a) => {
    const on = a.dataset.nav === navName;
    a.classList.toggle("active", on);
    if (on) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  const root = document.createElement("div");
  root.className = "section-shell";
  if (!["article", "brief", "search", "stock"].includes(routeName)) $("#content").replaceChildren(root);
  else $("#content").replaceChildren(backBar(), root);
  visited++;
  window.scrollTo(0, 0);
  root.innerHTML = '<p class="waiting">正在读取…</p>';
  try {
    if (routeName === "home" || routeName === "watch") await watchPage(root, sub);
    else if (routeName === "stock") await (await import("./watch.js")).renderStock(root, esc, sub);
    else if (routeName === "article") await articles(root, sub);
    else if (routeName === "brief") root.innerHTML = (await import("./front.js")).newsHtml(sub, esc);
    else if (routeName === "sector") await home(root, sub || "ai");
    else if (routeName === "x") {
      const { xHtml } = await import("./xtalk.js");
      const { bindDays } = await import("./front.js");
      root.innerHTML = xHtml(esc, sub);
      bindDays(root);
    } else if (routeName === "search") await search(root, sub);
    else if (["markets", "movers", "calendar"].includes(routeName))
      await (await import("./insights.js")).renderInsights(root, ctx, routeName, sub);
    else if (!session) locked(root);
    else if (routeName === "saved") {
      const v = (await api("/api/state/bookmarks")).value || [];
      root.innerHTML =
        head("收藏文章") +
        '<section class="panel narrow">' +
        (publicFeed()
          .filter((a) => v.includes(a.id))
          .map(feedCard)
          .join("") || "<p>尚未收藏编辑文章。</p>") +
        '<div class="button-row">' +
        link("archive", "报告收藏") +
        "</div></section>";
    } else if (routeName === "portfolio") {
      go("stocks");
    } else if (routeName === "stocks")
      await (
        await import("./markets.js")
      ).renderMarkets(root, ctx, routeName, sub);
    else {
      await (
        await import("./reports.js")
      ).renderReports(root, ctx, routeName, sub);
      if (!sub && ["news", "policy", "tech", "property"].includes(routeName)) {
        const p = document.createElement("section");
        p.className = "panel";
        p.style.marginTop = "20px";
        p.innerHTML =
          "<h2>编辑专题</h2>" +
          publicFeed()
            .filter((a) => a.section === routeName)
            .map(feedCard)
            .join("");
        root.append(p);
      }
    }
  } catch (e) {
    root.innerHTML =
      '<section class="panel"><h2>暂时无法读取</h2><p>' +
      esc(e.message) +
      "</p><button>重新读取</button></section>";
    root.querySelector("button").onclick = route;
  }
}
window.addEventListener("hashchange", route);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") refreshHomeOnReturn?.();
});
window.addEventListener("pageshow", e => {
  if (e.persisted) refreshHomeOnReturn?.();
});
// Quote auto-check lifecycle retired; saved data is retained.
await check();
await route();
if ("serviceWorker" in navigator && !PUBLIC)
  navigator.serviceWorker.register("/sw.js").catch(() => {});
