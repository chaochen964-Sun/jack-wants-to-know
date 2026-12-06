import test from "node:test";
import assert from "node:assert/strict";
import { editorial } from "../public/editorial.js";

test("编辑专题字段完整、编号唯一、链接安全", () => {
  const ids = new Set();
  for (const a of editorial) {
    assert.ok(a.id && !ids.has(a.id), "编号缺失或重复：" + a.id);
    ids.add(a.id);
    for (const k of ["group", "section", "title", "summary", "source", "date"])
      assert.ok(typeof a[k] === "string" && a[k].trim(), a.id + " 缺少 " + k);
    assert.match(a.url, /^https:\/\//, a.id + " 原文链接需为 https");
    assert.ok(Array.isArray(a.parts) && a.parts.length, a.id + " 缺少正文");
    for (const [q, text, links = []] of a.parts) {
      assert.ok(q && text, a.id + " 有空段落");
      for (const [label, url] of links)
        assert.ok(label && /^https:\/\//.test(url), a.id + " 引用链接无效：" + url);
    }
  }
});
