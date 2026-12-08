import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { files, headers } from "../scripts/build-public.mjs";

const read = (f) => fs.readFileSync(new URL("../public/" + f, import.meta.url), "utf8");

test("打包清单包含首页加载的每个模块和文件", () => {
  const seen = new Set(), queue = ["app.js"];
  while (queue.length) {
    const f = queue.shift();
    if (seen.has(f)) continue;
    seen.add(f);
    for (const [, dep] of read(f).matchAll(/from\s*["']\.\/([\w.-]+\.js)["']/g)) queue.push(dep);
  }
  for (const f of seen) assert.ok(files.includes(f), f + " 未打包");
  for (const [, f] of read("index.html").matchAll(/(?:href|src)="\/([\w.-]+)(?:\?[^"]*)?"/g)) assert.ok(files.includes(f), f + " 未打包");
  for (const f of files) assert.ok(fs.existsSync(new URL("../public/" + f, import.meta.url)), f + " 不存在");
});

test("安全响应头和 Cloudflare 配置", () => {
  assert.match(headers, /frame-ancestors 'none'/);
  assert.match(headers, /script-src 'self'/);
  const cfg = JSON.parse(fs.readFileSync(new URL("../wrangler.jsonc", import.meta.url), "utf8").replace(/^\s*\/\/.*$/gm, ""));
  assert.equal(cfg.assets.directory, "./dist");
  assert.equal(cfg.main, undefined);
});
