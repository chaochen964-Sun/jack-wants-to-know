const guidance = "https://immi.homeaffairs.gov.au/Visa-subsite/Pages/Processing-times/skilled-visa-processing-priorities.aspx";
const announcement = "https://minister.homeaffairs.gov.au/TonyBurke/Pages/migration-reform-end-rorts-bring-skills-australia-needs-strong-economy.aspx";
const source = "澳洲内政部 · 技术签证审理优先顺序";
export const migrationSources = [[source, "澳洲全国", guidance]];

// The signed originals are scanned PDFs. These are the complete files reviewed against
// their first pages (signature and commencement), revocation in 121, and both Schedules.
const signedCopies = {
  121: "9fcb1dafba012fdaa2cc38b0acee824c35c3bc5c1d64669aae7aa674a19af1e2",
  122: "b21ed707521c4987a76e3380f27b4bf1eabea3fe670110f658661bf99e8e2a5d",
};

async function readOfficial(url, type, fetcher) {
  const response = await fetcher(url, {
    headers: { Accept: type }, signal: AbortSignal.timeout(12000), redirect: "manual",
  });
  if (!response.ok) throw Error("内政部来源返回 HTTP " + response.status);
  if (!response.headers.get("content-type")?.toLowerCase().startsWith(type) || !response.body)
    throw Error("内政部网页或指令文件格式待核实");
  const reader = response.body.getReader(), chunks = [];
  let size = 0;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > 4 * 1024 * 1024) {
      await reader.cancel();
      throw Error("内政部来源文件体积超出核验范围");
    }
    chunks.push(value);
  }
  return new Blob(chunks).arrayBuffer();
}

function plain(html) {
  return html.replace(/<[^>]*>/g, " ").replace(/&(?:nbsp|#160|#xa0);/gi, " ")
    .replace(/[\u200b-\u200d\ufeff]/g, "").replace(/\s+/g, " ").trim();
}

function currentDirections(html) {
  // Verify the current introduction, rather than historical mentions elsewhere in the page.
  const intro = html.match(/<h[1-3]\b[^>]*>[^<]*Processing priorities for visa applications for certain Skilled visas\s*<\/h[1-3]>([\s\S]*?)<h[1-3]\b/i)?.[1];
  const statement = plain(intro || "");
  if (!/Ministerial Direction 121(?:\s*\([^)]*PDF\))? for temporary skilled visas and Ministerial Direction 122(?:\s*\([^)]*PDF\))? for provisional and permanent skilled visas/i.test(statement) ||
      !/both directions came into effect on 19 September 2026/i.test(statement) ||
      !/Directions 121 and 122 have replaced all processing priorities under Ministerial Direction 119/i.test(statement) ||
      /superseded|revoked|withdrawn|no longer in force|replaced by|ceas(?:e|ed) to apply/i.test(statement) ||
      [...statement.matchAll(/Direction\s+(\d+)\b/gi)].some(m => !["119","121","122"].includes(m[1])))
    throw Error("现行指引的指令、对象、生效日或取代关系已变更，待核实");

  const anchors = [...intro.matchAll(/<a\b([^>]+)>([\s\S]*?)<\/a>/gi)];
  return Object.keys(signedCopies).map(number => {
    const matches = anchors.filter(a => new RegExp("^Ministerial Direction " + number + "(?:\\s*\\([^)]*PDF\\))?$", "i").test(plain(a[2])));
    const href = matches.length === 1 && matches[0][1].match(/\shref\s*=\s*(["'])(.*?)\1/i)?.[2];
    if (!href) throw Error("内政部指引未提供可核实的第 " + number + " 号正式指令链接");
    const url = new URL(href, guidance);
    if (url.origin !== new URL(guidance).origin || url.username || url.password || !/\.pdf$/i.test(url.pathname))
      throw Error("第 " + number + " 号指令的官方文件来源待核实");
    return { number, url: url.href };
  });
}

export async function readMigrationPriorities(checkedAt, fetcher = fetch) {
  const page = await readOfficial(guidance, "text/html", fetcher);
  const directions = currentDirections(new TextDecoder().decode(page));
  await Promise.all(directions.map(async ({ number, url }) => {
    const file = await readOfficial(url, "application/pdf", fetcher);
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", file));
    const hex = Array.from(digest, b => b.toString(16).padStart(2, "0")).join("");
    if (hex !== signedCopies[number]) throw Error("第 " + number + " 号正式指令文件有变更，须重新核实");
  }));
  return [{
    id: "au-skilled-processing-121-122", policyKey: "au-skilled-visa-processing-priorities",
    policyRevision: "md121-md122-effective-2026-09-19", section: "policy", source, url: guidance,
    title: "技术签证审理优先顺序 · 第 121 和 122 号指令",
    summary: "第 121 号指令适用于相关临时技术签证（482 类），第 122 号适用于所列过渡性及永久技术签证。两份指令自 2026 年 9 月 19 日起取代第 119 号指令规定的审理顺序。",
    audience: "申请指令附表所列技术签证的人士及负责审理申请的人员",
    impact: "指令规定申请进入审理的先后顺序。能否获签仍按相应签证的申请条件判断。",
    background: "两份正式指令于 2026 年 9 月 18 日签署，均规定签署次日生效。9 月 17 日的部长公告是改革预告。",
    region: "澳洲全国", status: "已生效", effectiveDate: "2026-09-19", eventDate: "2026-09-19",
    publishedAt: null, datePrecision: "day", checkedAt,
    officialLinks: [
      { name: "内政部现行指引", url: guidance },
      ...directions.map(({ number, url }) => ({ name: "第 " + number + " 号正式指令（PDF）", url })),
      { name: "历史背景 · 9 月 17 日部长公告", url: announcement },
    ],
  }];
}
