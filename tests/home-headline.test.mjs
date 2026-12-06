import test from "node:test";
import assert from "node:assert/strict";
import { openDB } from "../scripts/db.mjs";
import { reportsApi } from "../src/reports.js";
import { NEWS_LOOKBACK_MS } from "../src/news-cadence.js";

const today = "2026-11-26";
const now = Date.parse(today + "T02:00:00Z");
const body = "市议会公布了本地规划方案，列出本次施工范围、居民意见征集时间及下一阶段的审议安排。";
const makeItem = (id, publishedAt, extra = {}) => ({
  id, title: "本地规划进展 " + id, summary: body, section: "news", source: "市议会",
  region: "大布里斯班", url: "https://example.test/news/" + id, publishedAt, ...extra,
});

async function setup(t) {
  t.mock.timers.enable({ apis: ["Date"], now });
  const db = openDB(":memory:");
  t.after(() => db.close());
  const path = "/api/reports/home";
  async function read() {
    const result = await reportsApi(new Request("https://site.test" + path), { DB: db }, path, "jack");
    assert.equal(result.status, 200);
    return result.json();
  }
  async function save(id, items, { section = "news", date = today, version = 1, issues = [], owner = "jack" } = {}) {
    const generated = new Date(now).toISOString();
    await db.prepare("INSERT INTO portable_jr_reports VALUES (?,?,?,?,?,?,?,?,?,?,?)")
      .bind(id, owner, section, "daily", date, version, generated, generated, items.length,
        JSON.stringify(issues), JSON.stringify(items)).run();
  }
  await read();
  return { db, read, save };
}

test("首页头条随最新新闻日报切换，部分来源失败和其他板块大量较新记录不改变选稿", async t => {
  const { read, save } = await setup(t);
  assert.equal((await read()).headline, null);
  const first = makeItem("old", "2026-11-25T01:00:00Z");
  await save("first", [first], { date: "2026-11-25" });
  assert.equal((await read()).headline.reportId, "first");

  const second = makeItem("new", "2026-11-26T00:00:00Z");
  const earlier = makeItem("earlier", "2026-11-26T08:00:00+10:00");
  const nextDay = makeItem("future", "2026-11-27T00:00:00Z");
  await save("second", [earlier, second, nextDay], { issues: ["另一来源读取失败"] });
  const tech = Array.from({ length: 36 }, (_, i) =>
    makeItem("tech" + i, "2026-11-26T01:00:00Z", { section: "tech" }));
  await save("tech-report", tech, { section: "tech" });
  await save("private", [makeItem("other-owner", "2026-11-26T01:58:00Z")], { owner: "another" });
  const result = await read();
  assert.equal(result.headline.id, "new");
  assert.equal(result.headline.reportId, "second");
  assert.equal(result.headline.publishedAt, second.publishedAt);
  assert.equal(result.items.length, 35);
  assert.ok(!result.items.some(item => item.id === "new"));
});

test("头条需要原报道、中文译文、完整摘要和有效发布时间，旧版不会填回空位", async t => {
  const { db, read, save } = await setup(t);
  const publishedAt = "2026-11-26T00:00:00Z";
  const english = makeItem("translate", publishedAt, {
    title: "Council publishes an updated local plan",
    summary: "The council published the construction boundaries, the consultation dates and the timetable for the next local planning review.",
  });
  await save("previous", [makeItem("former-lead", publishedAt)]);
  const disqualified = [
    { briefIncomplete: true }, { sourceStale: true }, { summaryTruncated: true }, { manual: true },
    { source: "" }, { url: "javascript:void(0)" }, { id: "" }, { summary: "太短" },
    { publishedAt: null }, { publishedAt: "invalid" }, { publishedAt: new Date(now + 1).toISOString() },
    { publishedAt: new Date(now - NEWS_LOOKBACK_MS - 1).toISOString() },
  ].map((extra, i) => makeItem("invalid" + i, publishedAt, extra));
  await save("current", [english, ...disqualified], { version: 2 });
  assert.equal((await read()).headline, null);

  await db.prepare("INSERT INTO portable_jr_report_zh(owner,id,data) VALUES(?,?,?)").bind("jack", "current", JSON.stringify({
    translate: { title: "市议会公布最新的本地规划方案", summary: body,
      originalTitle: english.title, originalSummary: english.summary, translation: "中文编译" },
  })).run();
  const result = await read();
  assert.equal(result.headline.title, "市议会公布最新的本地规划方案");
  assert.equal(result.headline.reportId, "current");
  assert.equal(result.headline.languageLabel, "中文编译");
});
