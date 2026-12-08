import test from "node:test";
import assert from "node:assert/strict";
import { news, summaries, calendar } from "../public/data.js";
import { newsListHtml, articleHtml, summaryHtml, calendarHtml, matches } from "../public/views.js";

test("新闻列表按布里斯班日期分组，可按代码搜索", () => {
  const html = newsListHtml(news);
  assert.match(html, /class="day"/);
  assert.match(newsListHtml(news, "tsla"), /特斯拉/);
  assert.doesNotMatch(newsListHtml(news, "tsla"), /比特币跌破/);
  assert.match(newsListHtml(news, "没有这个词zzz"), /没有找到/);
  assert.ok(matches({ title: "x", summary: "", tag: "科技", tickers: ["NVDA"] }, "nvda 科技"));
});

test("全文页显示正文和来源；找不到时给出返回链接", () => {
  const withBody = news.find((n) => n.body);
  assert.match(articleHtml(withBody), /不构成投资建议/);
  assert.match(articleHtml(undefined), /回到新闻/);
});

test("渲染会转义内容，并拒绝非 https 链接", () => {
  const evil = [{ id: "x", time: "2026-12-08", tag: "科技", title: "<img src=x>", summary: "s", sources: [["来源", "javascript:alert(1)"]] }];
  const html = newsListHtml(evil);
  assert.doesNotMatch(html, /<img/);
  assert.doesNotMatch(html, /javascript:/);
});

test("当日市场总结：默认最新一天，含科技板块、涨跌榜和往日列表", () => {
  const latest = summaryHtml(summaries);
  assert.match(latest, new RegExp(summaries[0].date));
  assert.match(latest, /AI 分析/);
  if (summaries[0].tech) assert.match(latest, /科技板块/);
  const withMovers = summaries.find((s) => s.movers);
  const html = summaryHtml(summaries, withMovers.date);
  assert.ok(html.indexOf("涨幅前五") < html.indexOf("跌幅前五"));
  assert.match(html, /是什么/);
  if (summaries.length > 1) assert.match(html, /往日总结/);
});

test("日历按布里斯班日期分开未来和过去", () => {
  const first = calendar.events.slice().sort((a, b) => a.date.localeCompare(b.date))[0];
  const html = calendarHtml(calendar, first.date);
  assert.ok(html.indexOf(first.title) < (html.indexOf("已经过去") === -1 ? Infinity : html.indexOf("已经过去")));
});
