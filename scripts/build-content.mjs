// 把 content/ 里的 JSON 校验后生成 public/data.js。改完 content/ 运行 `npm run content`，再一起提交。
//   content/news/<布里斯班日期>.json   { items: [新闻] }，每小时追加
//   content/summaries/<美东交易日>.json 当日市场总结，美股收盘后一份
//   content/calendar.json               事件日历
// `npm test` 会检查 public/data.js 是否过期。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (p) => JSON.parse(fs.readFileSync(path.join(root, p), "utf8"));
const https = (u) => typeof u === "string" && /^https:\/\/[^\s]+$/.test(u);
const text = (v) => typeof v === "string" && v.trim().length > 0;
const day = (v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(Date.parse(v));
// 新闻时间：布里斯班日期，或带时区的时间，例如 2026-12-08T07:00:00+10:00
const time = (v) => day(v) || (typeof v === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?(Z|[+-]\d{2}:\d{2})$/.test(v) && !isNaN(Date.parse(v)));
export const TAGS = ["科技", "公司", "宏观", "加密", "市场"];

function check(ok, message) {
  if (!ok) throw Error("内容校验失败：" + message);
}
const jsonFiles = (dir) =>
  fs.readdirSync(path.join(root, dir)).filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort();

// 用于排序：只有日期的新闻排在当天带时间的新闻之后。
export const sortKey = (t) => (t.length === 10 ? t + "T00:00:00+10:00" : t);

export function loadContent() {
  const news = jsonFiles("content/news").flatMap((f) => read("content/news/" + f).items.map((i) => ({ ...i, file: f.slice(0, 10) })));
  const summaries = jsonFiles("content/summaries").map((f) => ({ ...read("content/summaries/" + f), file: f.slice(0, 10) }));
  return { news, summaries, calendar: read("content/calendar.json") };
}

function sources(list, where) {
  check(Array.isArray(list) && list.length > 0, where + " 至少需要一个来源");
  for (const s of list) check(Array.isArray(s) && text(s[0]) && https(s[1]), where + " 来源链接需为 https：" + s?.[1]);
}
function figure(i, where) {
  check(text(i.name) && text(i.source) && (text(i.value) || text(i.change)), where + " " + (i.name || "?") + " 缺少名称、数值或来源");
  check(https(i.url), where + " " + i.name + " 来源链接需为 https");
}

export function validate(c) {
  const ids = new Set();
  for (const n of c.news) {
    check(text(n.id) && !ids.has(n.id), "新闻编号缺失或重复 " + n.id);
    ids.add(n.id);
    check(time(n.time), n.id + " 时间格式应为 2026-12-08 或 2026-12-08T07:00:00+10:00");
    check(TAGS.includes(n.tag), n.id + " 的 tag 只能是 " + TAGS.join("、"));
    check(text(n.title) && text(n.summary), n.id + " 缺少标题或摘要");
    check(!n.tickers || (Array.isArray(n.tickers) && n.tickers.every(text)), n.id + " tickers 应为代码列表");
    sources(n.sources, n.id);
    for (const [q, p, links = []] of n.body || []) {
      check(text(q) && text(p), n.id + " 正文有空段落");
      for (const [label, url] of links) check(text(label) && https(url), n.id + " 正文引用链接无效 " + url);
    }
  }
  for (const s of c.summaries) {
    const w = "总结 " + s.file;
    check(day(s.date) && s.date === s.file, w + " 的 date 必须和文件名一致");
    check(text(s.headline) && text(s.analysis), w + " 缺少标题或 AI 分析");
    check(Array.isArray(s.indices) && s.indices.length > 0, w + " 缺少指数");
    for (const i of s.indices) figure(i, w + " 指数");
    if (s.tech) {
      check(text(s.tech.summary) && Array.isArray(s.tech.items), w + " 科技板块缺少概述或列表");
      for (const i of s.tech.items) {
        check(text(i.name) && text(i.change) && text(i.note) && text(i.source) && https(i.url), w + " 科技板块 " + (i.symbol || i.name || "?") + " 字段不全或链接不是 https");
      }
    }
    for (const i of s.other || []) figure(i, w + " 其他市场");
    if (s.movers) {
      const m = s.movers;
      check(text(m.universe) && text(m.source) && https(m.url), w + " 涨跌榜缺少范围或来源");
      for (const [side, list, sign] of [["gainers", m.gainers, /^\+/], ["losers", m.losers, /^[−-]/]]) {
        check(Array.isArray(list) && list.length <= 5, w + " 涨跌榜 " + side + " 最多 5 只");
        for (const x of list) {
          const at = w + " 涨跌榜 " + (x.symbol || "?");
          check(text(x.symbol) && text(x.name) && ["公司", "基金"].includes(x.kind) && text(x.about) && text(x.why), at + " 缺少代码、名称、类型（公司/基金）、介绍或分析");
          check(typeof x.change === "string" && sign.test(x.change) && /%$/.test(x.change), at + " 涨跌幅格式应为 +8.3% 或 −8.3%");
          sources(x.sources, at);
        }
      }
    }
    sources(s.sources || [[s.indices[0].source, s.indices[0].url]], w);
  }
  for (const e of c.calendar.events) {
    check(day(e.date) && text(e.title) && text(e.kind) && text(e.source), "日历事件字段不全 " + (e.title || "?"));
    check(https(e.url), "日历 " + e.title + " 来源链接需为 https");
    check(typeof e.confirmed === "boolean", "日历 " + e.title + " 需注明是否已确认");
  }
  return c;
}

const banner = "// 由 scripts/build-content.mjs 根据 content/ 生成，请勿直接修改。改 content/ 后运行 npm run content。\n";
export function render(c) {
  const news = c.news
    .map(({ file, ...n }) => n)
    .sort((a, b) => Date.parse(sortKey(b.time)) - Date.parse(sortKey(a.time)) || a.id.localeCompare(b.id));
  const summaries = c.summaries.map(({ file, ...s }) => s).sort((a, b) => b.date.localeCompare(a.date));
  return {
    "public/data.js":
      banner +
      "export const news = " + JSON.stringify(news, null, 2) + ";\n" +
      "export const summaries = " + JSON.stringify(summaries, null, 2) + ";\n" +
      "export const calendar = " + JSON.stringify(c.calendar, null, 2) + ";\n",
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = render(validate(loadContent()));
  for (const [file, body] of Object.entries(out)) fs.writeFileSync(path.join(root, file), body);
  console.log("已生成 " + Object.keys(out).join("、") + "（新闻 " + loadContent().news.length + " 条）");
}
