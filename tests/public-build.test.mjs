import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { files, publicIndex, headers } from "../scripts/build-public.mjs";

const read = (f) => fs.readFileSync(new URL("../public/" + f, import.meta.url), "utf8");
// Modules only reachable from private routes, which the public build redirects to the home page.
const privateOnly = new Set(["markets.js", "reports.js"]);

test("公开版包含公开页面加载的每个模块，不含私人模块", () => {
  const seen = new Set(), queue = ["app.js"];
  while (queue.length) {
    const f = queue.shift();
    if (seen.has(f)) continue;
    seen.add(f);
    for (const [, dep] of read(f).matchAll(/(?:from|import\()\s*["']\.\/([\w.-]+\.js)["']/g))
      if (!privateOnly.has(dep)) queue.push(dep);
  }
  for (const f of seen) assert.ok(files.includes(f), f + " 未打包");
  for (const f of files) assert.ok(!privateOnly.has(f) && !/^(markets|reports|quote-view|trade-history|watch-eod|closing-prices|company-news)\.js$/.test(f));
  for (const f of files) assert.ok(fs.existsSync(new URL("../public/" + f, import.meta.url)), f + " 不存在");
});

test("公开版首页带只读标记，去掉登录框，并设置安全响应头", () => {
  const html = publicIndex(read("index.html"));
  assert.match(html, /<meta name="jack-mode" content="public" \/>/);
  assert.doesNotMatch(html, /id="login"/);
  assert.match(headers, /frame-ancestors 'none'/);
  assert.match(headers, /script-src 'self'/);
});

test("Cloudflare 配置只发布 dist 静态文件，不带服务器脚本", () => {
  const raw = fs.readFileSync(new URL("../wrangler.jsonc", import.meta.url), "utf8").replace(/^\s*\/\/.*$/gm, "");
  const cfg = JSON.parse(raw);
  assert.equal(cfg.assets.directory, "./dist");
  assert.equal(cfg.main, undefined);
});
