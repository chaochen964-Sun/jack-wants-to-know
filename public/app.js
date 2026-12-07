import { icon } from "./icons.js";
import { editorial, checked } from "./editorial.js";

const $ = (s) => document.querySelector(s);
// The public read-only build (scripts/build-public.mjs) marks its page; it has no server, login or editing.
export const PUBLIC = document.querySelector('meta[name="jack-mode"]')?.content === "public";
const publicRoutes = new Set(["home", "article", "academy", "search", "markets", "movers", "calendar", "themes", "glossary"]);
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
    "资讯中心",
    [
      ["home", "home", "今日头条"],
      ["news", "globe", "澳洲与国际"],
      ["policy", "policy", "政策与生活"],
      ["tech", "chip", "AI 与科技"],
    ],
  ],
  [
    "看懂市场",
    [
      ["markets", "layers", "市场总览"],
      ["movers", "signal", "每日涨跌榜"],
      ["calendar", "calendar", "事件日历"],
      ["themes", "pin", "主题地图"],
      ["glossary", "news", "术语词典"],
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
      ["academy", "book", "股票学院"],
      ["archive", "archive", "周报与资料库"],
    ],
  ],
];
if (PUBLIC) {
  for (const g of groups) g[1] = g[1].filter(([id]) => publicRoutes.has(id));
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
    ["home", "home", "头条"],
    PUBLIC ? ["markets", "layers", "市场"] : ["stocks", "stocks", "公司动态"],
    ["academy", "book", "学院"],
    ["search", "search", "搜索"],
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
    .join("") +
  '<button id="more-nav">' +
  icon("more") +
  "<span>更多</span></button>";
$("#menu").innerHTML = icon("menu");
$("#menu").onclick = () => menu(!document.body.classList.contains("menu-open"));
$("#more-nav").onclick = () =>
  menu(!document.body.classList.contains("menu-open"));
$("#curtain").onclick = () => menu(false);
$("#nav").onclick = () => menu(false);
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
function headlineCard(lead, emptyMessage, readError) {
  if (!lead) return '<section class="panel"><h2>新闻头条</h2><p>' + esc(emptyMessage) + '</p></section>';
  const label = readError ? "上次读取的报道" : !lead.publishedAt ? "最新专题" : fmt(lead.publishedAt) === fmt(null) ? "今日报道" : "最近报道";
  return '<a class="hero" href="#' + esc(lead.path) + '"><div class="hero-top"><span>' +
    esc(label) + '</span><span>' + esc(lead.group) + '</span></div><h2 class="hero-title">' + esc(lead.title) +
    '</h2><p class="hero-summary">' + esc(lead.summary) + '</p><div class="hero-meta"><span>' + esc(lead.source) +
    '</span>' + (lead.publishedAt ? '<time datetime="' + esc(lead.publishedAt) + '">' + esc(lead.date) + '</time>' : '<span>' + esc(lead.date) + '</span>') + icon("arrow", 16) + '</div></a>';
}
let refreshHomeOnReturn;
async function home(root) {
  let feed = null, readError = "", lastRead = 0, reading = false, category = "all";
  const dateOptions = { year: "numeric", month: "long", day: "numeric", weekday: "long" };
  root.innerHTML =
    '<div class="page-head"><div><h1>今日头条</h1><div class="subdate">' +
    icon("calendar", 15) +
    '<span data-home-day></span>' +
    '<span>·</span>布里斯班</div></div><div class="home-clock">' +
    icon("clock", 16) +
    "<b data-home-clock></b><small>布里斯班时间</small></div></div>" +
    '<div class="home-grid"><div class="main-col"><div data-home-headline><p class="waiting">正在读取已保存的头条…</p></div>' +
    '<section class="panel"><div class="panel-heading"><h2>' +
    icon("news") +
    "资讯速览</h2>" +
    (PUBLIC ? "" : link("archive", "资料库")) +
    '</div><div class="tabs" aria-label="资讯分类">' +
    [
      ["all", "全部"],
      ["news", "澳洲与国际"],
      ["policy", "政策生活"],
      ["tech", "AI 科技"],
    ]
      .map(
        ([k, t]) =>
          '<button data-tab="' +
          k +
          '" aria-pressed="' +
          (k === "all") +
          '">' +
          t +
          "</button>",
      )
      .join("") +
    '</div><div id="feed"></div><div class="pale" data-home-status></div></section></div>' +
    '<aside class="side-col">' + (PUBLIC
      ? '<section class="panel"><div class="panel-heading"><h2>看懂市场</h2></div><p>股债汇商品快照、每日涨跌前五、接下来的大事、热门主题和金融术语。</p>' +
        link("markets", "市场总览") + link("movers", "每日涨跌榜") + link("calendar", "事件日历") + link("themes", "主题地图") + link("glossary", "术语词典") + '</section>'
      : '<section class="panel"><div class="panel-heading"><h2>关注公司</h2>' +
        link("stocks", "公司动态") + '</div><p>查看关注公司的最新报道与研究。</p>' + link("stocks/quotes", "查看收盘行情") + '</section>') +
    '<section class="study-card"><svg class="study-art" viewBox="0 0 120 120" fill="none" aria-hidden="true">' +
    Array.from(
      { length: 8 },
      (_, i) =>
        '<path d="M' +
        (13 + i * 5) +
        " " +
        (94 - i * 3) +
        "L" +
        (61 + i * 5) +
        " " +
        (66 - i * 3) +
        "L" +
        (122 + i * 5) +
        " " +
        (88 - i * 3) +
        "M" +
        (13 + i * 5) +
        " " +
        (94 - i * 3) +
        'v7l48-28 61 22" stroke="currentColor" stroke-width="1.1"/>',
    ).join("") +
    "</svg>" +
    icon("book", 27) +
    "<h2>股票学院</h2><p>" +
    '从认识股票，到读懂财报与风险。</p><a href="#academy">进入学习' +
    icon("arrow", 15) +
    "</a></section>" +
    '<section class="panel"><div class="panel-heading"><h2>' +
    icon("bookmark") +
    '研究工具</h2></div><a class="row-link" href="#stocks">关注公司' +
    icon("chev", 15) +
    '</a><a class="row-link" href="#saved">收藏文章' +
    icon("chev", 15) +
    '</a><a class="row-link" href="#updates">报告更新记录' +
    icon("chev", 15) +
    "</a></section></aside></div>";
  if (PUBLIC) root.querySelector(".side-col > section:last-child")?.remove();
  const output = root.querySelector("#feed");
  function show() {
    const live = (feed?.items || []).map(adapt);
    const feedItems = [...live, ...publicFeed().slice(1)].filter(
      (v, i, a) => a.findIndex((x) => x.url === v.url) === i,
    );
    const items = feedItems.filter(
      (x) =>
        (category === "all" && (!feed?.headline || x.url !== feed.headline.url)) ||
        x.section === category ||
        (category === "policy" && x.section === "property"),
    );
    output.innerHTML =
      items.slice(0, 6).map(feedCard).join("") ||
      '<p class="empty">这个分类尚无已保存报道。</p>';
  }
  root.querySelectorAll("[data-tab]").forEach(
    (b) =>
      (b.onclick = () => {
        root
          .querySelectorAll("[data-tab]")
          .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        category = b.dataset.tab;
        show();
      }),
  );
  async function readFeed() {
    if (reading) return;
    reading = true;
    lastRead = Date.now();
    root.querySelector("[data-home-day]").textContent = fmt(null, dateOptions);
    root.querySelector("[data-home-clock]").textContent = fmt(null, {hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
    try {
      feed = session ? await api("/api/reports/home") : null;
      readError = "";
    } catch (err) {
      if (err.status === 401 || err.status === 403) feed = null;
      readError = err.message || "暂时无法读取新闻日报。";
    } finally {
      reading = false;
    }
    if (!root.isConnected) return;
    const lead = feed?.headline ? adapt(feed.headline) : PUBLIC ? publicFeed()[0] : null;
    const emptyMessage = readError || (session ? "最近 72 小时内暂无符合头条条件的已保存中文报道。" : "登录私人工作台后可阅读已保存的新闻头条。");
    root.querySelector("[data-home-headline]").innerHTML = headlineCard(lead, emptyMessage, readError);
    root.querySelector("[data-home-status]").textContent = readError || (feed?.lastSuccess
      ? "报告上次成功更新 " + fmt(feed.lastSuccess, {dateStyle:"short",timeStyle:"short"})
      : "编辑资料核查于 " + checked);
    show();
  }
  refreshHomeOnReturn = () => {
    if (root.isConnected && Date.now() - lastRead >= 60000) void readFeed();
  };
  await readFeed();
}
async function articles(root, id) {
  const a = editorial.find((a) => a.id === id);
  if (!a) {
    root.textContent = "找不到这篇文章。";
    return;
  }
  let saved = session ? (await api("/api/state/bookmarks")).value || [] : [];
  const checkedOn = esc(a.checked || checked);
  const [{ gloss }, { themes }, { lessons }] = await Promise.all([
    import("./insights.js"), import("./insights-data.js"), import("./academy.js"),
  ]);
  const seen = new Set();
  const themeLinks = (a.themes || []).map((t) => themes.themes.find((x) => x.id === t)).filter(Boolean)
    .map((t) => '<a href="#themes/' + esc(t.id) + '">' + esc(t.title) + "</a>");
  const lessonLinks = (a.lessons || []).map((l) => lessons.find((x) => x.id === l)).filter(Boolean)
    .map((l) => '<li><a href="#academy/' + esc(l.id) + '">' + esc(l.title) + "</a> <small>" + esc(l.topic) + "</small></li>");
  root.innerHTML =
    '<article class="panel article"><div class="feed-meta"><span class="tag">' +
    esc(a.group) +
    "</span>编辑专题 · 资料核查 " +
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
    (lessonLinks.length ? '<section class="article-lessons"><h2>读懂这篇需要的课</h2><ul>' + lessonLinks.join("") + "</ul></section>" : "") +
    (themeLinks.length ? '<p class="pale">所属主题：' + themeLinks.join("、") + "</p>" : "") +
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
    (id === "bridge"
      ? '<p class="pale"><a href="https://commons.wikimedia.org/wiki/File:Story_Bridge_Panorama.jpg" target="_blank" rel="noreferrer">查看布里斯班故事桥的公开资料照</a></p>'
      : "") +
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
  const { academySearch } = await import("./academy.js");
  root.innerHTML =
    head("全站搜索") +
    '<section class="panel narrow"><label class="field">' + (PUBLIC ? "搜索课程和编辑文章" : "搜索课程、公司、编辑文章和历史报告") + '<input class="search-field" maxlength="100" type="search" placeholder="例如：ETF、英伟达、布里斯班"></label><div class="results" aria-live="polite"></div></section>';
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
    const news = [...publicFeed(), ...(f?.items || []).map(adapt)].filter((a) =>
      [a.title, a.summary, a.originalTitle, a.originalSummary, a.group, a.source]
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
    const rows = [

      ...news.map((x) => [x.path, x.title, x.group]),
      ...academySearch(term).map((x) => [
        "academy/" + x.id,
        x.title,
        "股票学院",
      ]),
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
  const navName = routeName === "stocks" && sub === "quotes" ? "stocks/quotes" : routeName;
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
  $("#content").replaceChildren(root);
  window.scrollTo(0, 0);
  root.innerHTML = '<p class="waiting">正在读取…</p>';
  try {
    if (routeName === "home") await home(root);
    else if (routeName === "article") await articles(root, sub);
    else if (routeName === "academy")
      await (await import("./academy.js")).renderAcademy(root, ctx, sub);
    else if (routeName === "search") await search(root, sub);
    else if (["markets", "movers", "calendar", "themes", "glossary"].includes(routeName))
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
        link("academy", "课程收藏") +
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
