// Builds the public read-only site into dist/ for static hosting (Cloudflare Pages).
// Only reading pages are included: editorial articles, 看懂市场, 股票学院 and search over them.
// No server code, database, login, editor, watchlist or listings data is copied.
//   Cloudflare Pages: build command `npm run build:public`, output directory `dist`.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadContent, validate, render } from "./build-content.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const from = (f) => path.join(root, "public", f);
export const dist = path.join(root, "dist");

// Every file a public page can load. Private modules (markets.js, reports.js …) are deliberately absent.
export const files = [
  "app.js", "icons.js", "editorial.js", "insights.js", "insights-data.js", "academy.js",
  "style.css", "academy.css", "markets.css",
  "icon.svg", "icon-192.png", "icon-512.png", "press-maskable-512.png", "press-touch-180.png",
];

export const headers = `/*
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; font-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  X-Robots-Tag: noindex
`;

export function publicIndex(html) {
  const out = html
    .replace("<head>", '<head>\n    <meta name="jack-mode" content="public" />')
    .replace(/<meta name="description" content="[^"]*" \/>/, '<meta name="description" content="杰克想知道：中文编辑专题、市场总览、事件日历与股票学院。" />')
    .replace(/<dialog id="login"><\/dialog>\n?\s*/, "")
    // Relative paths let the same files work at a domain root or inside a hosted sub-path.
    .replace(/(href|src)="\/(?!\/)/g, '$1="');
  if (!out.includes('content="public"')) throw Error("index.html 结构变了，无法标记公开版。");
  return out;
}

export function build() {
  // Refuse to publish stale or invalid content.
  const generated = render(validate(loadContent()));
  for (const [file, body] of Object.entries(generated))
    if (fs.readFileSync(path.join(root, file), "utf8") !== body) throw Error(file + " 已过期，请先运行 npm run content。");
  fs.rmSync(dist, { recursive: true, force: true });
  fs.mkdirSync(dist);
  for (const f of files) fs.copyFileSync(from(f), path.join(dist, f));
  fs.writeFileSync(path.join(dist, "index.html"), publicIndex(fs.readFileSync(from("index.html"), "utf8")));
  const manifest = JSON.parse(fs.readFileSync(from("manifest.webmanifest"), "utf8"));
  manifest.description = "杰克想知道 · 公开阅读版";
  fs.writeFileSync(path.join(dist, "manifest.webmanifest"), JSON.stringify(manifest, null, 2) + "\n");
  fs.writeFileSync(path.join(dist, "_headers"), headers);
  fs.writeFileSync(path.join(dist, "robots.txt"), "User-agent: *\nDisallow: /\n");
  return fs.readdirSync(dist);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const list = build();
  console.log("公开只读版已生成到 dist/，共 " + list.length + " 个文件。");
}
