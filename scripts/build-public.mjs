// 生成要部署的静态网站 dist/（Cloudflare Workers 只发布这个目录）。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadContent, validate, render } from "./build-content.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
export const dist = path.join(root, "dist");

export const files = [
  "index.html", "app.js", "views.js", "data.js", "style.css", "manifest.webmanifest",
  "logo.png", "favicon-64.png", "icon-192.png", "icon-512.png", "press-maskable-512.png", "press-touch-180.png", "apple-touch-icon.png",
];

export const headers = `/*
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; font-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  X-Robots-Tag: noindex
/data.js
  Cache-Control: no-cache
`;

export function build() {
  const generated = render(validate(loadContent()));
  for (const [file, body] of Object.entries(generated))
    if (fs.readFileSync(path.join(root, file), "utf8") !== body) throw Error(file + " 已过期，请先运行 npm run content。");
  fs.rmSync(dist, { recursive: true, force: true });
  fs.mkdirSync(dist);
  for (const f of files) fs.copyFileSync(path.join(root, "public", f), path.join(dist, f));
  fs.writeFileSync(path.join(dist, "_headers"), headers);
  fs.writeFileSync(path.join(dist, "robots.txt"), "User-agent: *\nDisallow: /\n");
  return fs.readdirSync(dist);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const list = build();
  console.log("网站已生成到 dist/，共 " + list.length + " 个文件。");
}
