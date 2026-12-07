import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { loadContent, validate, render } from "../scripts/build-content.mjs";

test("生成的前端文件与 content/ 一致（改完内容请运行 npm run content）", () => {
  const out = render(validate(loadContent()));
  for (const [file, body] of Object.entries(out))
    assert.equal(fs.readFileSync(new URL("../" + file, import.meta.url), "utf8"), body, file + " 已过期");
});

test("校验会拒绝缺来源、非 https 链接和不存在的引用", () => {
  const good = loadContent();
  const clone = () => structuredClone(good);
  let c = clone(); c.overview.groups[0].items[0].url = "http://example.com"; assert.throws(() => validate(c), /https/);
  c = clone(); c.calendar.events[0].confirmed = undefined; assert.throws(() => validate(c), /确认/);
  c = clone(); c.themes.themes[0].articles = ["no-such-article"]; assert.throws(() => validate(c), /不存在的专题/);
  c = clone(); c.editorial[0].lessons = ["no-such-lesson"]; assert.throws(() => validate(c), /不存在的课程/);
  c = clone(); c.themes.themes[0].tickers[0].role = "买入"; assert.throws(() => validate(c), /字段不全/);
});

test("术语提示先转义正文，每个词只标第一次", async () => {
  const { gloss } = await import("../public/insights.js");
  const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
  const terms = [{ term: "强平", short: "保证金不够时被平掉" }, { term: "保证金", short: "押金 <b>" }];
  const html = gloss("<x> 强平 和 强平，保证金", esc, new Set(), terms);
  assert.equal((html.match(/class="gloss"/g) || []).length, 2);
  assert.match(html, /^&lt;x&gt; /);
  assert.match(html, /data-tip="押金 &lt;b&gt;"/);
  assert.doesNotMatch(html, /data-tip="保证金不够时被平掉"[^>]*>.*<span[^>]*>保证金<\/span>不够/);
});

test("日历按布里斯班日期分开未来和过去，主题与总览可渲染", async () => {
  const m = await import("../public/insights.js");
  const data = await import("../public/insights-data.js");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, "");
  const cal = m.calendarHtml(data.calendar, {}, esc, "2026-12-09");
  assert.ok(cal.indexOf("美联储议息") < cal.indexOf("已经过去"));
  assert.ok(cal.indexOf("澳洲央行议息") > cal.indexOf("已经过去"));
  assert.match(m.themesHtml(data.themes, esc, "post-quantum"), /SBIT[\s\S]*反向|反向[\s\S]*SBIT/);
  assert.match(m.overviewHtml(data.overview, {}, esc), /标普 500/);
});

test("每日涨跌榜：校验格式，渲染涨跌两栏、公司介绍和 AI 分析", async () => {
  const good = loadContent();
  const clone = () => structuredClone(good);
  const board = (c) => c.movers.boards[0];
  let c = clone(); board(c).gainers.push(...board(c).gainers.slice(0, 1)); assert.throws(() => validate(c), /最多 5 只/);
  c = clone(); board(c).gainers[0].change = "8.3%"; assert.throws(() => validate(c), /涨跌幅格式/);
  c = clone(); board(c).losers[0].change = "+9.5%"; assert.throws(() => validate(c), /涨跌幅格式/);
  c = clone(); board(c).gainers[0].kind = "股票"; assert.throws(() => validate(c), /公司\/基金/);
  c = clone(); board(c).gainers[0].sources = []; assert.throws(() => validate(c), /来源/);
  c = clone(); board(c).losers[0].sources[0][1] = "http://example.com"; assert.throws(() => validate(c), /来源链接无效/);
  c = clone(); board(c).gainers[0].themes = ["no-such-theme"]; assert.throws(() => validate(c), /不存在的主题/);

  const m = await import("../public/insights.js");
  const data = await import("../public/insights-data.js");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
  const html = m.moversHtml(data.movers, esc);
  assert.ok(html.indexOf("涨幅前五") < html.indexOf("跌幅前五"));
  assert.match(html, /是什么/);
  assert.match(html, /AI 分析/);
  assert.equal((html.match(/class="mv-item"/g) || []).length, data.movers.boards.reduce((n, b) => n + b.gainers.length + b.losers.length, 0));
  const evil = { note: "", boards: [{ ...data.movers.boards[0], gainers: [{ ...data.movers.boards[0].gainers[0], name: "<img src=x>" }], losers: [] }] };
  assert.doesNotMatch(m.moversHtml(evil, esc), /<img/);
  assert.ok(m.pages.some(([id]) => id === "movers"));
});
