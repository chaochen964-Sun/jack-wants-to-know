import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const publicDir = resolve(dirname(fileURLToPath(import.meta.url)), "../public");

function jsFiles(dir) {
  return readdirSync(dir).flatMap(name => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return jsFiles(path);
    return name.endsWith(".js") ? [path] : [];
  });
}

// Static `import … from "x"`, side-effect `import "x"`, `export … from "x"` and dynamic `import("x")`.
const specifierPatterns = [
  /\b(?:import|export)\s[^;"'`]*?\bfrom\s*(["'])([^"']+)\1/g,
  /\bimport\s*(["'])([^"']+)\1/g,
  /\bimport\s*\(\s*(["'])([^"']+)\1\s*\)/g,
];

function relativeImports(source) {
  const found = new Set();
  for (const pattern of specifierPatterns)
    for (const match of source.matchAll(pattern))
      if (match[2].startsWith("./") || match[2].startsWith("../")) found.add(match[2]);
  return [...found];
}

test("public/ 下每个相对导入都指向存在的文件", () => {
  const files = jsFiles(publicDir);
  assert.ok(files.length > 0);
  const missing = [];
  let checked = 0;
  for (const file of files) {
    for (const specifier of relativeImports(readFileSync(file, "utf8"))) {
      checked++;
      const target = resolve(dirname(file), specifier.split(/[?#]/)[0]);
      if (!existsSync(target) || !statSync(target).isFile())
        missing.push(relative(publicDir, file) + " → " + specifier);
    }
  }
  assert.ok(checked > 0, "没有找到任何相对导入，检查正则是否失效");
  assert.deepEqual(missing, []);
});

test("导入扫描能识别静态、动态和再导出写法", () => {
  const sample = [
    'import { a } from "./a.js";',
    "import './side.js';",
    'export { b } from "../b.js";',
    'const m = await import("./lazy.js");',
    'import x from "https://example.invalid/x.js";',
  ].join("\n");
  assert.deepEqual(relativeImports(sample).sort(), ["../b.js", "./a.js", "./lazy.js", "./side.js"]);
});
