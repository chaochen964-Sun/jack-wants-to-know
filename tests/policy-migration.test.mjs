import test from "node:test";
import assert from "node:assert/strict";
import { migrationSources, readMigrationPriorities } from "../src/policy-migration.js";

const asOf = "2026-11-21T00:30:00.000Z";
const page = `<h3>Processing priorities for visa applications for certain Skilled visas</h3>
<p>Visa applications are processed under <a href="/Visa-subsite/files/md-121.pdf">Ministerial Direction 121</a>
for temporary skilled visas and <a href="/Visa-subsite/files/md-122.pdf">Ministerial Direction 122</a>
for provisional and permanent skilled visas. Both Directions came into effect on 19 September 2026.</p>
<p>From this date, Ministerial Directions 121 and 122 have replaced all processing priorities under Ministerial Direction 119.</p>
<h3>Ministerial Direction 121</h3><span>Last updated: 7/10/2026</span>`;
const html = body => new Response(body, { headers: { "content-type": "text/html; charset=utf-8" } });
const pdf = body => new Response(body, { headers: { "content-type": "application/pdf" } });

test("内政部的两份正式文件均通过核验后，再报告一项现行措施", async t => {
  // The official signed PDFs are image scans; simulate their independently checked
  // fingerprints here. The substitution test below exercises the real hash function.
  const hashes = new Map([
    ["121","9fcb1dafba012fdaa2cc38b0acee824c35c3bc5c1d64669aae7aa674a19af1e2"],
    ["122","b21ed707521c4987a76e3380f27b4bf1eabea3fe670110f658661bf99e8e2a5d"],
  ]);
  t.mock.method(crypto.subtle, "digest", (algorithm, bytes) => {
    assert.equal(algorithm, "SHA-256");
    return Buffer.from(hashes.get(new TextDecoder().decode(bytes)), "hex");
  });
  const urls = [];
  const result = await readMigrationPriorities(asOf, async url => {
    urls.push(url);
    if (url === migrationSources[0][2]) return html(page);
    return pdf(new URL(url).pathname.match(/md-(\d+)\.pdf$/)[1]);
  });
  assert.deepEqual(urls.map(u => new URL(u).pathname.split("/").pop()), ["skilled-visa-processing-priorities.aspx","md-121.pdf","md-122.pdf"]);
  assert.equal(result.length, 1);
  const [item] = result;
  assert.equal(item.effectiveDate,"2026-09-19");
  assert.equal(item.publishedAt,null);
  assert.equal(item.status,"已生效");
  assert.match(item.summary,/121.*临时.*122.*过渡性及永久.*119/);
  assert.match(item.impact,/审理的先后顺序/);
  assert.equal(item.officialLinks.at(-1).name, "历史背景 · 9 月 17 日部长公告");
});

test("历史新闻稿、范围错配、后续撤销和不可信链接都不能通过现行指引校验", async () => {
  const invalid = [
    "<h1>Migration reform</h1><p>Thursday, 17 September 2026</p><p>Updating Ministerial Direction 119</p>",
    page.replace("for temporary skilled visas","for permanent skilled visas"),
    page.replace("19 September 2026","18 September 2026"),
    page.replace("under Ministerial Direction 119.","under Ministerial Direction 119. Both have now been superseded by Direction 129."),
    page.replace('href="/Visa-subsite/files/md-122.pdf"', 'href="https://other.example/md-122.pdf"'),
    page.replace('href="/Visa-subsite/files/md-121.pdf"', 'data-getfilesize="/Visa-subsite/files/md-121.pdf"'),
  ];
  for (const fixture of invalid) {
    const seen = [];
    await assert.rejects(readMigrationPriorities(asOf, url => { seen.push(url); return html(fixture); }),/待核实|未提供/);
    assert.deepEqual(seen, [migrationSources[0][2]]);
  }
});

test("正式文件被替换、缺失或改为登录页时不能报核验成功", async () => {
  for (const serve of [() => pdf("%PDF-1.7 changed"),() => new Response(null,{status:403}),() => html("Login")]) {
    await assert.rejects(readMigrationPriorities(asOf, url => url.endsWith(".aspx") ? html(page) : serve()),
      /重新核实|HTTP 403|格式待核实/);
  }
});
