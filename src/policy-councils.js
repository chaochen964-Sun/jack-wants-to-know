const brisbane = "布里斯班市辖区（Brisbane City）";
const ipswich = "伊普斯维奇市辖区（Ipswich）";
const council = "https://www.brisbane.qld.gov.au/";
const guide = council + "building-and-planning/getting-started-on-your-project/business-projects/home-based-business";
const laws = council + "laws-and-permits/local-laws/council-s-local-laws-database";
const notices = council + "laws-and-permits/local-laws/community-consultation-and-new-local-laws";
const mayor = "https://www.adrianschrinner.com.au/media-announcements/proposed-short-stay-permits-not-proceeding-at-this-time/";
const alerts = "https://www.ipswich.qld.gov.au/Services/Planning-and-Building/Supporting-Resources/eAlerts";
const adoption = "https://www.shapeyouripswich.com.au/ipswich-city-plan-2025-amendment-package-1";
const plan = "https://ipswich.isoplan.com.au/";
export const councilSources = [
  ["布里斯班市议会 · 住宿与规划许可说明", brisbane, guide],
  ["布里斯班市议会 · 现行地方条例目录", brisbane, laws],
  ["布里斯班市长 · 短租许可提案公告", brisbane, mayor],
  ["Ipswich 市议会 · 规划通告", ipswich, alerts],
  ["Ipswich 市议会 · 规划修订及采纳公告", ipswich, adoption],
  ["Ipswich 市议会 · 电子规划图则", ipswich, plan],
];

async function page(url, fetcher, raw=false) {
  const r = await fetcher(url, {headers:{Accept:"text/html"},redirect:"manual",signal:AbortSignal.timeout(10000)});
  if (!r.ok) throw Error("HTTP "+r.status);
  if (!r.body || !r.headers.get("content-type")?.toLowerCase().startsWith("text/html"))
    throw Error("网页格式无法核实");
  const reader = r.body.getReader(), decoder = new TextDecoder();
  let html = "", size = 0;
  for (;;) {
    const {done,value} = await reader.read();
    if (done) break;
    if ((size += value.length) > 2000000) { await reader.cancel(); throw Error("页面过大"); }
    html += decoder.decode(value,{stream:true});
  }
  html=(html+decoder.decode()).replace(/<!--[\s\S]*?-->/g," ")
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi," ");
  return raw ? html : plain(html);
}
const plain=html=>html.replace(/<[^>]+>/g," ").replace(/&(?:nbsp|#160|#xa0);/gi," ").replace(/\s+/g," ").trim();
const issue = err => err?.name === "TimeoutError" ? "读取超时" : String(err?.message || "读取失败").slice(0,100);
async function withBackup(region, primary, backup) {
  try { return [await primary()]; }
  catch (first) {
    try {
      const item = await backup();
      // An older notice cannot refute new evidence from a current official source.
      if (first.changed) throw Error("备用来源无法确认主来源所示变化");
      return [{...item, sourceCheckNote:"主来源"+issue(first)+"，已核对备用来源。"}];
    } catch (second) {
      throw Error(region+"：该辖区来源未核实（主来源："+issue(first)+"；备用来源："+issue(second)+"）");
    }
  }
}
function verify(ok) {
  if (!ok) throw Error("正文未通过核验");
}
function changed(message) { throw Object.assign(Error(message),{changed:true}); }

const actName=/\bShort[ -](?:Stay|Term) Accommodation Local Law (20\d\d)\b/i;
const englishDate="(\\d{1,2} (?:January|February|March|April|May|June|July|August|September|October|November|December) 20\\d\\d)";
function isoDay(value) {
  if(!value) return null;
  const d=new Date(value+" 00:00:00 GMT");
  return Number.isFinite(d.getTime()) && d.getUTCDate()===Number(value.split(" ")[0]) ? d.toISOString().slice(0,10) : null;
}
function lawLinks(html,base,name) {
  const links=[];
  for(const a of html.matchAll(/<a\b[^>]*?\shref\s*=\s*(["'])(.*?)\1[^>]*>([\s\S]*?)<\/a>/gi)) {
    const label=plain(a[3]);
    if(!label.toLowerCase().includes(name.toLowerCase()) || /proposed|draft|revoked|superseded|consultation draft/i.test(label)) continue;
    const url=new URL(a[2].replace(/&amp;/g,"&"),base);
    if(url.origin===new URL(council).origin && !url.username && !url.password && !links.includes(url.href)) links.push(url.href);
  }
  return links;
}
// A register entry or a draft's commencement clause alone is insufficient. Require the
// same instrument's final adoption and an unambiguous commencement in the official notice.
function enactedNotice(html,name,url,checkedAt) {
  const body=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || html;
  const heading=[...body.matchAll(/<h[12]\b[^>]*>([\s\S]*?)<\/h[12]>/gi)].map(h=>plain(h[1]));
  if(!heading.some(t=>t.toLowerCase().includes(name.toLowerCase()))) throw Error("公告标题与登记文书不符");
  const text=plain(body), escaped=name.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  if(/\b(?:draft|proposed|repealed|revoked|superseded|withdrawn|historical version)\b/i.test(text))
    changed("公告含草案、历史或失效标记");
  const adopted=isoDay(text.match(new RegExp("Brisbane City Council (?:made|adopted) (?:the )?"+escaped+" on "+englishDate,"i"))?.[1] ||
    text.match(new RegExp("On "+englishDate+",? Brisbane City Council (?:made|adopted) (?:the )?"+escaped,"i"))?.[1]);
  const starts=[...text.matchAll(new RegExp("(?:this local law|the local law|"+escaped+") (?:commences|commenced|comes into effect|came into effect) on "+englishDate,"gi"))];
  if(starts.length>1) changed("正式文本所列生效日期不唯一");
  const effective=starts.length===1?isoDay(starts[0][1]):null;
  const today=new Date(Date.parse(checkedAt)+10*3600000).toISOString().slice(0,10);
  if(!adopted||!effective||adopted>today||effective<adopted) throw Error("未能确认正式通过日期和唯一生效日");
  const active=effective<=today;
  return {source:"布里斯班市议会 · 正式地方条例公告",url,
    policyRevision:name.toLowerCase().replace(/\s+/g,"-")+"-"+effective+(active?"-in-force":"-adopted"),
    title:"布里斯班短租地方条例 · "+(active?"已生效":"已通过，待生效"),status:active?"已生效":"已通过（待生效）",
    audience:"该正式条例所列范围内的布里斯班短期住宿经营者",eventDate:active?effective:adopted,effectiveDate:effective,
    publishedAt:null,
    summary:"布里斯班市议会于 "+adopted+" 正式通过《"+name+"》。公告明确规定生效日为 "+effective+"。适用范围、条件及过渡安排以正式文书为准。",
    officialLinks:[{name:"正式地方条例公告",url},{name:"市议会现行地方条例目录",url:laws}]};
}
async function registeredLaw(html,name,checkedAt,fetcher) {
  const candidates=lawLinks(html,laws,name).filter(url=>!/\.pdf(?:[?#]|$)/i.test(url));
  if(candidates.length===1) {
    try { return enactedNotice(await page(candidates[0],fetcher,true),name,candidates[0],checkedAt); }
    catch(err) { if(err.changed) throw err; }
  }
  const archive=await page(notices,fetcher,true);
  const links=lawLinks(archive,notices,name).filter(url=>!/\.pdf(?:[?#]|$)/i.test(url));
  if(links.length!==1) changed("现行条例目录出现短租条目，未找到可核实的正式生效公告");
  return enactedNotice(await page(links[0],fetcher,true),name,links[0],checkedAt);
}

export async function readBrisbanePolicy(checkedAt, fetcher=fetch) {
  // The live law register guards against repeating the old announcement after a new law appears.
  const checkRegister = async () => {
    const html=await page(laws,fetcher,true), text=plain(html);
    const list = text.match(/Download and read the local laws that help protect Brisbane.{0,120}?community([\s\S]*?)Numbered Ordinances/i)?.[1];
    verify(list && /Advertising Devices Local Law/i.test(list) && /Public Land and Council Assets Local Law/i.test(list));
    if (/short[ -](?:term|stay)|holiday (?:letting|rental)/i.test(list)) {
      const names=[...new Set([...list.matchAll(new RegExp(actName.source,"gi"))].map(m=>m[0]))];
      if(names.length!==1) changed("现行条例目录出现短租条目，文书名称待核实");
      try { return await registeredLaw(html,names[0],checkedAt,fetcher); }
      catch(err) { changed("现行条例目录出现短租条目，生效公告未核实（"+issue(err)+"）"); }
    }
  };
  const item = {
    id:"brisbane-short-stay-planning",policyKey:"brisbane-short-stay-planning",policyRevision:"address-assessment-2026-05",
    section:"policy",region:brisbane,audience:"该市拟提供短期住宿的业主及运营者",status:"现行规划指引",
    title:"布里斯班短期住宿须按物业用途核查规划要求",checkedAt,datePrecision:"day",
    eventDate:null,effectiveDate:null,publishedAt:null,
    uncertainty:"网页资料只适用于 Brisbane City。具体物业须核对规划分区、获批用途和适用的审批要求。",
    officialLinks:councilSources.slice(0,3).map(([name,,url])=>({name,url})),
  };
  // Share the single register read across both paths, including when the primary guide fails.
  let register;
  const liveRegister = () => register ??= checkRegister();
  return withBackup(brisbane,async()=>{
    const text = await page(guide,fetcher);
    verify(/Businesses that do not qualify as home-based.{0,350}short-term accommodation.{0,90}permanent resident is not on-site with the guest/i.test(text) &&
      /home-based business code in City Plan/i.test(text));
    const law=await liveRegister();
    if(law) return {...item,...law};
    return {...item,source:councilSources[0][0],url:guide,
      summary:"市议会将常住者不与客人同住的短租列在居家经营类别之外。经营者须核对该地址在 Brisbane City Plan 下的用途和审批要求。现行地方条例目录未列出单独的短租许可条例。"};
  },async()=>{
    const law=await liveRegister();
    if(law) return {...item,...law};
    const text = await page(mayor,fetcher);
    verify(/A proposed permit scheme for short-term accommodation providers will not proceed at this time/i.test(text) &&
      /short-term accommodation operating without the required development approval/i.test(text) && /12 May 2026|May\s*12\s*2026/i.test(text));
    return {...item,source:councilSources[1][0],url:laws,
      summary:"现行市议会地方条例目录未列出单独的短租许可条例。市长在 2026 年 5 月 12 日公告中说明当时暂缓许可提案，并说明仍会核查所需的规划批准。"};
  });
}

export async function readIpswichPolicy(checkedAt,fetcher=fetch) {
  const read = async (url,source) => {
    const text = await page(url,fetcher);
    let notice=text, publishedAt=null;
    if(url===alerts) {
      // Read an individual bulletin. Older consultation and commencement notices coexist on this page.
      const entries=text.split(/(?=Number \d+:\s*\d{1,2} [A-Za-z]+ 20\d\d)/i);
      const newest=entries.find(e=>/^Number \d+:.*?\b(?:Ipswich City Plan 2025 Amendment Package \d+|short[ -](?:stay|term) accommodation)/i.test(e));
      if(newest && !/^Number 220:/.test(newest)) changed("出现较新的相关规划通告，须核实其适用范围");
      notice=entries.find(e=>e.startsWith("Number 220: 1 July 2026 "))||"";
      publishedAt="2026-07-01";
    }
    verify(/Amendment Package 1 has now been (?:adopted and )?incorporated into the Ipswich City Plan 2025 version 2, effective on and from 1 July 2026/i.test(notice) &&
      /adopt(?:ed|ing) Amendment Package 1 on 22 June 2026|Amendment Package 1 adopted on 22 June 2026/i.test(notice));
    return {id:"ipswich-city-plan-2025-v2",policyKey:"ipswich-short-stay-planning",policyRevision:"city-plan-v2-effective-2026-07-01",
      section:"policy",title:"Ipswich 短租规划核查依据 · 城市规划 2025 第 2 版",region:ipswich,
      source,url,checkedAt,datePrecision:"day",eventDate:"2026-06-22",publishedAt,
      effectiveDate:"2026-07-01",status:"已生效",audience:"Ipswich 市内拟作短期住宿或变更物业用途的业主、运营者",
      summary:"Ipswich 市议会于 2026 年 6 月 22 日采纳第 1 号规划修订，纳入自 7 月 1 日起生效的《Ipswich City Plan 2025》第 2 版。拟作短期住宿的物业须按 Ipswich 的地址、用途和适用规划条文核查。",
      uncertainty:"该修订适用于当地规划体系。个别房屋的短租许可情况须另查；公告没有宣布全市短租统一获批。",
      officialLinks:councilSources.slice(3).map(([name,,url])=>({name,url}))};
  };
  try { return [await read(alerts,councilSources[3][0])]; }
  catch (first) {
    let historical;
    const gap=ipswich+"：该辖区来源未核实（主来源："+issue(first);
    try { historical=await read(adoption,councilSources[4][0]); }
    catch (second) { throw Error(gap+"；备用来源："+issue(second)+"）"); }
    // The adoption notice remains evidence that v2 took effect, even after a later
    // amendment. Only the official bulletin index can establish subsequent activity.
    const note="备用公告证实第 2 版于 2026-07-01 生效，未能核实此后是否还有修订";
    throw Object.assign(Error(gap+"；"+note+"）"),{verifiedReferences:[{
      ...historical,title:"Ipswich 短租规划依据 · 已核实的第 2 版历史记录",
      status:"历史生效记录 · 当前版本待核实",sourceCheckNote:note,sourceStale:true,checkStatus:"failed",
    }]});
  }
}
