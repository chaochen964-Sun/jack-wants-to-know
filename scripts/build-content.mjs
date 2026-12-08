// Builds the browser modules from the editable files in content/.
//   content/editorial/<id>.json   one editorial article per file
//   content/editorial/_order.json { checked, order: [ids] } — display order
//   content/markets/*.json        overview, calendar, themes, glossary, movers (daily top 5 gainers/losers)
//   content/news/<date>.json      { items: [...] } short hourly news, one file per Brisbane day
// Run `npm run content` after editing content/, then commit both.
// `npm test` fails when the generated files are out of date.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { lessons } from "../public/academy.js";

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
  return { checked, editorial, news, ...markets };
}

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
    for (const [side, list, sign] of [["gainers", b.gainers, /^\+/], ["losers", b.losers, /^[−-]/]]) {
      check(Array.isArray(list) && list.length <= 5, "涨跌榜 " + b.id + " 的 " + side + " 最多 5 只");
      for (const m of list) {
        const where = "涨跌榜 " + b.id + " " + (m.symbol || "?");
        check(text(m.symbol) && text(m.name) && ["公司", "基金"].includes(m.kind) && text(m.about) && text(m.why), where + " 缺少代码、名称、类型（公司/基金）、介绍或分析");
        check(typeof m.change === "string" && sign.test(m.change) && /%$/.test(m.change), where + " 涨跌幅格式应为 +8.3% 或 −8.3%");
        check(Array.isArray(m.sources) && m.sources.length > 0, where + " 至少需要一个来源");
        for (const [label, url] of m.sources) check(text(label) && https(url), where + " 来源链接无效 " + url);
        for (const t of m.themes || []) check(themeIds.has(t), where + " 引用了不存在的主题 " + t);
        for (const a of m.articles || []) check(ids.has(a), where + " 引用了不存在的专题 " + a);
      }
    }
  }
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
      "export const movers = " + JSON.stringify(c.movers, null, 2) + ";\n",
    "public/news-data.js":
      banner +
      "export const sectors = " + JSON.stringify(sectors) + ";\n" +
      "export const news = " + JSON.stringify((c.news || []).map(({ file, ...n }) => n), null, 2) + ";\n",
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = render(validate(loadContent()));
  for (const [file, body] of Object.entries(out)) fs.writeFileSync(path.join(root, file), body);
  console.log("已生成 " + Object.keys(out).join("、"));
}
