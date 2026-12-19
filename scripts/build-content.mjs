// Builds the browser modules from the editable files in content/.
//   content/editorial/<id>.json   one editorial article per file
//   content/editorial/_order.json { checked, order: [ids] } — display order
//   content/markets/*.json        overview, calendar, themes, glossary, movers (daily top 5 gainers/losers)
//   content/news/<date>.json      { items: [...] } short hourly news, one file per Brisbane day
//   content/x/<date>.json         { date, title, intro, groups, full } X逼逼叨：每天早上的大人物言论汇总，一天一个文件
//   content/markets/history/<美东交易日>.json { session, overview, movers } 往日市场总览和涨跌榜，
//                                 `npm run content` 会把当前的总览和涨跌榜存成当天这一份，旧的不会被覆盖
// Run `npm run content` after editing content/, then commit both.
// `npm test` fails when the generated files are out of date.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { lessons } from "../public/academy.js";
import { loadWatch, validateWatch, renderWatch } from "./watch-content.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (p) => JSON.parse(fs.readFileSync(path.join(root, p), "utf8"));
const https = (u) => typeof u === "string" && /^https:\/\/[^\s]+$/.test(u);
const text = (v) => typeof v === "string" && v.trim().length > 0;
// News and editorial articles are filed under one of these sectors (按板块分新闻). "ai" is the main focus.
export const sectors = [
  ["ai", "半导体与 AI"],
  ["world", "宏观与国际"],
  ["power", "电力与周边"],
  ["crypto", "加密与网安"],
  ["finance", "金融"],
  ["uschina", "美中股"],
  ["growth", "潜力股"],
  ["general", "综合"],
];
const sectorIds = new Set(sectors.map(([id]) => id));
const when = (v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2})?(Z|[+-]\d{2}:\d{2}))?$/.test(v) && !isNaN(Date.parse(v));
const day = (v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(Date.parse(v));

function check(ok, message) {
  if (!ok) throw Error("内容校验失败：" + message);
}

export function loadContent() {
  const { checked, order } = read("content/editorial/_order.json");
  const files = fs.readdirSync(path.join(root, "content/editorial")).filter((f) => f.endsWith(".json") && !f.startsWith("_"));
  const byId = new Map(files.map((f) => [f.replace(/\.json$/, ""), read("content/editorial/" + f)]));
  check(order.length === byId.size && order.every((id) => byId.has(id)), "_order.json 必须正好列出每一篇专题");
  const editorial = order.map((id) => byId.get(id));
  const markets = Object.fromEntries(
    ["overview", "calendar", "themes", "glossary", "movers"].map((k) => [k, read("content/markets/" + k + ".json")]),
  );
  const newsDir = path.join(root, "content/news");
  const news = (fs.existsSync(newsDir) ? fs.readdirSync(newsDir) : [])
    .filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f))
    .sort()
    .reverse()
    .flatMap((f) => read("content/news/" + f).items.map((i) => ({ ...i, file: f.slice(0, 10) })));
  const histDir = path.join(root, "content/markets/history");
  const history = (fs.existsSync(histDir) ? fs.readdirSync(histDir) : [])
    .filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f))
    .sort()
    .reverse()
    .map((f) => ({ ...read("content/markets/history/" + f), file: f.slice(0, 10) }));
  const xDir = path.join(root, "content/x");
  const x = (fs.existsSync(xDir) ? fs.readdirSync(xDir) : [])
    .filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f))
    .sort()
    .reverse()
    .map((f) => ({ ...read("content/x/" + f), file: f.slice(0, 10) }));
  return { checked, editorial, news, x, ...markets, history, watch: loadWatch(root) };
}

// 当前总览和涨跌榜属于哪个美股交易日：取涨跌榜最新的交易日，没有涨跌榜就用总览日期。
export function currentSession(c) {
  return c.movers.boards.map((b) => b.session).sort().pop() || c.overview.asOf;
}
// 把当前的总览和涨跌榜存进 history（同一交易日的那份会被更新，其他日子不动）。
export function archive(c) {
  const session = currentSession(c);
  const snap = { session, overview: c.overview, movers: c.movers };
  const history = [snap, ...(c.history || []).filter((h) => h.session !== session)]
    .sort((a, b) => b.session.localeCompare(a.session));
  return { ...c, history };
}
const historyFile = (h) => JSON.stringify({ session: h.session, overview: h.overview, movers: h.movers }, null, 2) + "\n";

export function validate(c) {
  const ids = new Set();
  for (const a of c.editorial) {
    check(text(a.id) && !ids.has(a.id), "专题编号缺失或重复 " + a.id);
    ids.add(a.id);
    for (const k of ["group", "section", "title", "summary", "source", "date"]) check(text(a[k]), a.id + " 缺少 " + k);
    check(https(a.url), a.id + " 原文链接需为 https");
    check(Array.isArray(a.parts) && a.parts.length > 0, a.id + " 缺少正文");
    check(sectorIds.has(a.sector), a.id + " 的板块 sector 必须是 " + [...sectorIds].join("/"));
    for (const [q, p, links = []] of a.parts) {
      check(text(q) && text(p), a.id + " 有空段落");
      for (const [label, url] of links) check(text(label) && https(url), a.id + " 引用链接无效 " + url);
    }
  }
  for (const n of c.news || []) {
    const where = "新闻 " + (n.id || "?");
    check(text(n.id) && !ids.has(n.id), where + " 编号缺失或与其他新闻、专题重复");
    ids.add(n.id);
    check(when(n.time) && n.time.slice(0, 10) <= n.file, where + " 的 time 需为日期或带时区的时间，且不晚于文件日期");
    check(sectorIds.has(n.sector), where + " 的板块 sector 必须是 " + [...sectorIds].join("/"));
    check(text(n.title) && text(n.summary), where + " 缺少标题或摘要");
    check(Array.isArray(n.sources) && n.sources.length > 0, where + " 至少需要一个来源");
    for (const [label, url] of n.sources) check(text(label) && https(url), where + " 来源链接无效 " + url);
    for (const [q, p, links = []] of n.body || []) {
      check(text(q) && text(p), where + " 正文有空段落");
      for (const [label, url] of links) check(text(label) && https(url), where + " 正文引用链接无效 " + url);
    }
    for (const t of n.tickers || []) check(text(t), where + " 股票代码为空");
  }
  for (const d of c.x || []) {
    const where = "X逼逼叨 " + (d.file || d.date);
    check(day(d.date) && (!d.file || d.file === d.date), where + " 的 date 需与文件名的日期一致");
    check(text(d.title), where + " 缺少标题");
    check(Array.isArray(d.groups) && d.groups.length > 0, where + " 至少需要一个分组");
    for (const g of d.groups) {
      check(text(g.title) && Array.isArray(g.items) && g.items.length > 0, where + " 的分组缺少标题或内容");
      for (const i of g.items) {
        check(text(i.who) && text(i.text), where + " 有一条缺少人物或内容");
        check(i.time === undefined || when(i.time), where + " " + i.who + " 的 time 需为日期或带时区的时间");
        for (const t of i.tickers || []) check(text(t), where + " " + i.who + " 股票代码为空");
        for (const [label, url] of i.links || []) check(text(label) && https(url), where + " " + i.who + " 链接无效 " + url);
      }
    }
    for (const [title, body] of d.full || []) check(text(title) && text(body), where + " 的原文缺少标题或内容");
  }
  for (const g of c.overview.groups) {
    check(text(g.id) && text(g.title), "总览分组缺少编号或标题");
    for (const i of g.items) {
      check(text(i.name) && text(i.value) && day(i.asOf) && text(i.source), "总览 " + (i.name || "?") + " 缺少名称、数值、日期或来源");
      check(https(i.url), "总览 " + i.name + " 来源链接需为 https");
    }
  }
  for (const e of c.calendar.events) {
    check(day(e.date) && text(e.title) && text(e.kind) && text(e.source), "日历事件字段不全 " + (e.title || "?"));
    check(https(e.url), "日历 " + e.title + " 来源链接需为 https");
    check(typeof e.confirmed === "boolean", "日历 " + e.title + " 需注明是否已确认");
  }
  const themeIds = new Set();
  for (const t of c.themes.themes) {
    check(text(t.id) && !themeIds.has(t.id) && text(t.title) && text(t.summary), "主题字段不全 " + (t.id || "?"));
    themeIds.add(t.id);
    for (const a of t.articles || []) check(ids.has(a), "主题 " + t.id + " 引用了不存在的专题 " + a);
    for (const s of t.tickers) check(text(s.symbol) && ["受益", "受损", "反向", "观察"].includes(s.role) && text(s.why), "主题 " + t.id + " 的股票 " + s.symbol + " 字段不全");
  }
  for (const a of c.editorial) for (const t of a.themes || []) check(themeIds.has(t), a.id + " 引用了不存在的主题 " + t);
  const lessonIds = new Set(lessons.map((l) => l.id));
  const lessonRefs = [
    ...c.editorial.map((a) => [a.id, a.lessons]),
    ...c.overview.groups.flatMap((g) => g.items.map((i) => ["总览 " + i.name, i.lessons])),
    ...c.calendar.events.map((e) => ["日历 " + e.title, e.lessons]),
    ...c.glossary.terms.map((g) => ["词典 " + g.term, g.lesson && [g.lesson]]),
  ];
  for (const [where, list] of lessonRefs) for (const l of list || []) check(lessonIds.has(l), where + " 引用了不存在的课程 " + l);
  for (const [where, list] of [
    ...c.overview.groups.flatMap((g) => g.items.map((i) => ["总览 " + i.name, i.articles])),
    ...c.calendar.events.map((e) => ["日历 " + e.title, e.articles]),
  ]) for (const a of list || []) check(ids.has(a), where + " 引用了不存在的专题 " + a);
  for (const b of c.movers.boards) {
    check(text(b.id) && text(b.title) && text(b.universe) && day(b.session) && text(b.summary) && text(b.source), "涨跌榜 " + (b.id || "?") + " 缺少名称、范围、交易日、分析或来源");
    check(https(b.url), "涨跌榜 " + b.id + " 来源链接需为 https");
    check(b.threshold === undefined || (Number.isFinite(b.threshold) && b.threshold > 0), "涨跌榜 " + b.id + " 的 threshold 需为正数");
    for (const [side, list, sign] of [["gainers", b.gainers, /^\+/], ["losers", b.losers, /^[−-]/]]) {
      // 杰克关注榜（threshold，例如 3.5）不限只数：自选名单里涨跌超过这个幅度的都列。
      check(Array.isArray(list) && (b.threshold || list.length <= 5), "涨跌榜 " + b.id + " 的 " + side + " 最多 5 只");
      for (const m of list) {
        const where = "涨跌榜 " + b.id + " " + (m.symbol || "?");
        check(text(m.symbol) && text(m.name) && ["公司", "基金", "加密货币"].includes(m.kind) && text(m.about) && text(m.why), where + " 缺少代码、名称、类型（公司/基金/加密货币）、介绍或分析");
        check(typeof m.change === "string" && sign.test(m.change) && /%$/.test(m.change), where + " 涨跌幅格式应为 +8.3% 或 −8.3%");
        check(Array.isArray(m.sources) && m.sources.length > 0, where + " 至少需要一个来源");
        for (const [label, url] of m.sources) check(text(label) && https(url), where + " 来源链接无效 " + url);
        for (const t of m.themes || []) check(themeIds.has(t), where + " 引用了不存在的主题 " + t);
        for (const a of m.articles || []) check(ids.has(a), where + " 引用了不存在的专题 " + a);
      }
    }
  }
  for (const h of c.history || []) {
    const where = "往日记录 " + (h.file || h.session);
    check(day(h.session) && (!h.file || h.file === h.session), where + " 的 session 需与文件名的日期一致");
    check(Array.isArray(h.overview?.groups) && Array.isArray(h.movers?.boards), where + " 需包含 overview 和 movers");
  }
  if (c.history) {
    const cur = c.history.find((h) => h.session === currentSession(c));
    check(cur && historyFile(cur) === historyFile({ session: cur.session, overview: c.overview, movers: c.movers }),
      "content/markets/history/" + currentSession(c) + ".json 没有存当前的市场总览和涨跌榜，请运行 npm run content 并一起提交");
  }
  validateWatch(c.watch, check);
  const terms = new Set();
  for (const g of c.glossary.terms) {
    check(text(g.term) && !terms.has(g.term) && text(g.short), "词典条目不全或重复 " + (g.term || "?"));
    terms.add(g.term);
  }
  return c;
}

const banner = "// 由 scripts/build-content.mjs 根据 content/ 生成，请勿直接修改。改 content/ 后运行 npm run content。\n";
export function render(c) {
  return {
    "public/editorial.js":
      banner +
      "export const editorial = " + JSON.stringify(c.editorial, null, 2) + ";\n" +
      "export const checked = " + JSON.stringify(c.checked) + ";\n",
    "public/insights-data.js":
      banner +
      "export const overview = " + JSON.stringify(c.overview, null, 2) + ";\n" +
      "export const calendar = " + JSON.stringify(c.calendar, null, 2) + ";\n" +
      "export const themes = " + JSON.stringify(c.themes, null, 2) + ";\n" +
      "export const glossary = " + JSON.stringify(c.glossary, null, 2) + ";\n" +
      "export const movers = " + JSON.stringify(c.movers, null, 2) + ";\n" +
      "// 有往日记录的美股交易日，最新的在前。内容在 market-history.js，点开往日时才读取。\n" +
      "export const historyDays = " + JSON.stringify((c.history || []).map((h) => h.session)) + ";\n",
    "public/market-history.js":
      banner +
      "// 往日的市场总览和涨跌榜，按美股交易日存，最新的在前。\n" +
      "export const days = " + JSON.stringify((c.history || []).map(({ session, overview, movers }) => ({ session, overview, movers }))) + ";\n",
    "public/news-data.js":
      banner +
      "export const sectors = " + JSON.stringify(sectors) + ";\n" +
      "export const news = " + JSON.stringify((c.news || []).map(({ file, ...n }) => n), null, 2) + ";\n",
    "public/x-data.js":
      banner +
      "// X逼逼叨：每天早上的大人物言论汇总，最新的一天在前。\n" +
      "export const days = " + JSON.stringify((c.x || []).map(({ file, ...d }) => d), null, 2) + ";\n",
    ...renderWatch(c.watch, [...(c.news || [])].sort((a, b) => String(b.time).localeCompare(String(a.time)))),
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const c = archive(loadContent());
  const session = currentSession(c);
  fs.mkdirSync(path.join(root, "content/markets/history"), { recursive: true });
  fs.writeFileSync(path.join(root, "content/markets/history", session + ".json"), historyFile(c.history.find((h) => h.session === session)));
  const out = render(validate(loadContent()));
  // 每只股票一个详情文件：先清空，名单里删掉的股票不留旧文件。
  fs.rmSync(path.join(root, "public/watch"), { recursive: true, force: true });
  fs.mkdirSync(path.join(root, "public/watch"), { recursive: true });
  for (const [file, body] of Object.entries(out)) fs.writeFileSync(path.join(root, file), body);
  console.log("已把 " + session + " 的市场总览和涨跌榜存进往日记录");
  const files = Object.keys(out);
  console.log("已生成 " + files.filter((f) => !f.startsWith("public/watch/")).join("、") + "，以及 " + files.filter((f) => f.startsWith("public/watch/")).length + " 个股票详情文件");
}
