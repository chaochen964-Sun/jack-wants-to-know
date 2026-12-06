// Import public listing records into the local database through the site's own
// manual-entry endpoint, so validation and URL de-duplication stay identical.
// Usage: node scripts/import-entries.mjs path/to/entries.json
// The JSON file is { "items": [ { section, title, source, region, url, ... } ] }.
// Keep import files in .private/ (git-ignored): they are working notes, not source.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { openDB } from "./db.mjs";
import { reportsApi } from "../src/reports.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const file = process.argv[2];
if (!file) {
  console.error("用法：node scripts/import-entries.mjs <entries.json>");
  process.exit(1);
}
const { items } = JSON.parse(fs.readFileSync(file, "utf8"));
if (!Array.isArray(items)) throw Error("文件需要包含 items 数组。");

const privateDir = process.env.JACK_DATA_DIR || path.join(root, ".private");
process.umask(0o077);
fs.mkdirSync(privateDir, { recursive: true, mode: 0o700 });
const env = {
  ...process.env,
  DB: openDB(path.join(privateDir, "jack.sqlite")),
  LOCAL_MODE: true,
};
const owner = env.OWNER_KEY || "jack";
const route = "/api/reports/entry";
let ok = 0;
const failed = [];
for (const item of items) {
  if (!["business", "property"].includes(item.section)) {
    failed.push([item.title, "只接受 business 或 property"]);
    continue;
  }
  const res = await reportsApi(
    new Request("https://local.invalid" + route, {
      method: "POST",
      body: JSON.stringify(item),
    }),
    env,
    route,
    owner,
  );
  if (res.ok) ok++;
  else failed.push([item.title, (await res.json()).error]);
}
console.log(`已导入或更新 ${ok} 条，失败 ${failed.length} 条。`);
for (const [title, why] of failed) console.log(`  ✗ ${title}：${why}`);
