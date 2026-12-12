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
  assert.ok(cal.indexOf("SpaceX") > cal.indexOf("已经过去"));
  assert.match(m.themesHtml(data.themes, esc, "post-quantum"), /SBIT[\s\S]*反向|反向[\s\S]*SBIT/);
  assert.match(m.overviewHtml(data.overview, {}, esc), /标普 500/);
});

test("每日涨跌榜：校验格式，渲染涨跌两栏、公司介绍和 AI 分析", async () => {
  const good = loadContent();
  const clone = () => structuredClone(good);
  const board = (c) => c.movers.boards.find((b) => !b.threshold);
  let c = clone(); board(c).gainers.push(...board(c).gainers.slice(0, 1)); assert.throws(() => validate(c), /最多 5 只/);
  // 杰克关注榜（有 threshold）不限 5 只。
  c = clone(); const jack = c.movers.boards.find((b) => b.threshold);
  if (jack) {
    const { archive } = await import("../scripts/build-content.mjs");
    jack.gainers.push(...board(c).gainers);
    validate(archive(c));
    jack.threshold = "3.5";
    assert.throws(() => validate(archive(c)), /threshold/);
  }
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
  if (data.movers.boards.some((b) => b.threshold)) assert.match(html, /杰克关注[\s\S]*涨超 3\.5%[\s\S]*跌超 3\.5%/);
  assert.match(html, /是什么/);
  assert.match(html, /AI 分析/);
  assert.equal((html.match(/class="mv-item"/g) || []).length, data.movers.boards.reduce((n, b) => n + b.gainers.length + b.losers.length, 0));
  const evil = { note: "", boards: [{ ...data.movers.boards[0], gainers: [{ ...data.movers.boards[0].gainers[0], name: "<img src=x>" }], losers: [] }] };
  assert.doesNotMatch(m.moversHtml(evil, esc), /<img/);
  assert.ok(m.pages.some(([id]) => id === "movers"));
  // 顶部跳转按钮：市场总览 + 每个榜，锚点带交易日，和榜的 id 对得上。
  const day = { session: "2026-12-11", movers: data.movers };
  const nav = m.jumpNav(day, esc);
  assert.match(nav, /data-jump="day-2026-12-11"/);
  for (const b of data.movers.boards) {
    assert.ok(nav.includes('data-jump="' + m.boardAnchor("2026-12-11", b.id) + '"'));
    assert.ok(m.moversHtml(data.movers, esc, "", "2026-12-11").includes('id="' + m.boardAnchor("2026-12-11", b.id) + '"'));
  }
});

test("往日记录：当前总览和涨跌榜必须存进 history，旧日子保留并可切换", async () => {
  const { currentSession, archive } = await import("../scripts/build-content.mjs");
  const good = loadContent();
  const session = currentSession(good);
  assert.ok(good.history.some((h) => h.session === session), "当天的往日记录存在");
  assert.ok(good.history.length >= 3, "保留了以前的交易日");
  let c = structuredClone(good); c.history = c.history.filter((h) => h.session !== session);
  assert.throws(() => validate(c), /没有存当前的市场总览/);
  c = structuredClone(good); c.movers.boards[0].summary += "（改过）";
  assert.throws(() => validate(c), /没有存当前的市场总览/);
  assert.doesNotThrow(() => validate({ ...archive(c), history: archive(c).history }));
  c = structuredClone(good); c.movers.boards[0].session = "2099-01-02";
  const next = archive(c);
  assert.equal(next.history[0].session, "2099-01-02");
  assert.equal(next.history.length, good.history.length + 1, "新的一天不覆盖旧的");

  const m = await import("../public/insights.js");
  const data = await import("../public/insights-data.js");
  const hist = await import("../public/market-history.js");
  assert.deepEqual(data.historyDays, hist.days.map((d) => d.session));
  const esc = (s) => String(s ?? "");
  const nav = m.dayChips(["2026-12-08", "2026-12-07", "2026-12-04"], esc);
  assert.match(nav, /data-day="2026-12-08" aria-current="true">最新/);
  assert.match(nav, /data-day="2026-12-07">前一日/);
  assert.match(nav, /data-day="2026-12-04">12月4日/);
  assert.equal(m.dayChips(["2026-12-08"], esc), "");
  const paper = m.marketDaysHtml(hist.days, {}, esc);
  const first = paper.indexOf('id="day-' + hist.days[0].session + '" open'), second = paper.indexOf('id="day-' + hist.days[1].session + '">');
  assert.ok(first >= 0 && second > first, "最新一天展开在最上面，前一天折叠在下面");
  const day = paper.slice(first, second);
  assert.ok(day.indexOf("市场总览") < day.indexOf("涨跌榜") && day.includes("涨幅前五"), "涨跌榜在市场总览下面");
});

test("今日新闻按布里斯班日期分组，往日新闻留在下面", async () => {
  const { sectorHtml, dayHeading, dayChipLabel } = await import("../public/front.js");
  const { news } = await import("../public/news-data.js");
  const esc = (s) => String(s ?? "");
  assert.equal(dayHeading("2026-12-09", "2026-12-09"), "今天 · 12月9日 周三");
  assert.equal(dayHeading("2026-12-08", "2026-12-09"), "12月8日 周二");
  // 用真实新闻里最近两天（半导体与 AI 板块）来测，以后每天加新文件也不会过期。
  const dayOf = (t) => t.length === 10 ? t : new Date(t).toLocaleDateString("en-CA", { timeZone: "Australia/Brisbane" });
  const [d0, d1] = [...new Set(news.filter((i) => i.sector === "ai").map((i) => dayOf(i.time)))].sort().reverse();
  assert.ok(d0 && d1, "至少要有两天的半导体与 AI 新闻");
  const html = sectorHtml("ai", esc, new Date(d0 + "T12:00:00+10:00"));
  assert.ok(html.includes('data-day="' + d0 + '" aria-current="true">今天</button><button type="button" data-day="' + d1 + '">' + dayChipLabel(d1, d0) + "<"));
  const today = html.indexOf("<span>今天 · "), before = html.indexOf("<span>" + dayHeading(d1, d0) + "</span>");
  assert.ok(today > 0 && before > today, "今天在上，前一天在下");
  assert.ok(html.includes('<details class="np-daybox" data-day-target="' + d0 + '" open>'));
  assert.ok(html.includes('<details class="np-daybox" data-day-target="' + d1 + '">'), "往日折叠");
});
