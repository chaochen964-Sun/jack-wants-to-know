import test from "node:test";
import assert from "node:assert/strict";
import { loadContent, validate } from "../scripts/build-content.mjs";
import { files } from "../scripts/build-public.mjs";

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
const day = (date, who = "某人") => ({
  date, title: "大人物言论汇总",
  groups: [{ title: "美国政策", items: [{ who, time: date + "T09:00:00+10:00", kind: "X 原帖", text: who + " 说了话", links: [["X 原帖", "https://x.com/a/status/1"]] }] }],
  full: [["Grok 原文", "第一行\n链接：https://x.com/a/status/1"]],
});

test("X逼逼叨：内容按日期一个文件，校验人物、内容和链接", () => {
  const good = loadContent();
  assert.ok(good.x.length > 0, "content/x 里应至少有一天");
  const clone = () => structuredClone(good);
  let c = clone(); c.x[0].date = "2026-01-01"; assert.throws(() => validate(c), /文件名/);
  c = clone(); c.x[0].groups = []; assert.throws(() => validate(c), /分组/);
  c = clone(); c.x[0].groups[0].items[0].text = ""; assert.throws(() => validate(c), /人物或内容/);
  c = clone(); c.x[0].groups[0].items[0].links = [["X", "http://x.com"]]; assert.throws(() => validate(c), /链接无效/);
  c = clone(); c.x[0].groups[0].items[0].time = "上午"; assert.throws(() => validate(c), /time/);
});

test("X逼逼叨：每天一块，最新一天展开、往日折叠，原文可展开收起", async () => {
  const { xHtml } = await import("../public/xtalk.js");
  const list = [day("2026-12-17", "甲"), day("2026-12-16", "乙")];
  const html = xHtml(esc, "", new Date("2026-12-17T00:00:00Z"), list);
  assert.match(html, /<h1>X逼逼叨<\/h1>/);
  assert.match(html, /每天早上 9 点更新/);
  assert.match(html, /data-day-target="2026-12-17" open>/);
  assert.match(html, /data-day-target="2026-12-16">/);
  assert.match(html, /今天 · 12月17日/);
  assert.match(html, /<details class="x-full"><summary>Grok 原文</);
  assert.match(html, /<a href="https:\/\/x.com\/a\/status\/1" target="_blank"/);
  assert.match(html, />昨天</);
  const past = xHtml(esc, "2026-12-16", new Date("2026-12-17T00:00:00Z"), list);
  assert.match(past, /data-day-target="2026-12-16" open>/);
  assert.match(past, /data-day-target="2026-12-17">/);
  assert.match(xHtml(esc, "", new Date(), [day("2026-12-16", "<b>")]), /&lt;b&gt;/);
});

test("X逼逼叨进入公开版和自动发布", async () => {
  for (const f of ["xtalk.js", "x-data.js"]) assert.ok(files.includes(f), "公开版缺少 " + f);
  const fs = await import("node:fs");
  const wf = fs.readFileSync(new URL("../.github/workflows/auto-merge-content.yml", import.meta.url), "utf8");
  assert.match(wf, /"claude\/x-\*"/);
  assert.match(wf, /x-data/);
});
