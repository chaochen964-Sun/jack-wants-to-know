import { policySources, policySchema, policyDaySchema, verifiedEdition, currentPolicy, dailyPolicy, weeklyPolicy, samePolicyEdition, planningURL as migrationURL } from "./policy-reports.js";
import { NEWS_LOOKBACK_MS, isNewsCycleDay } from "./news-cadence.js";
import { canLeadNews, dailyNews } from "./news-quality.js";
import { json } from "./core.js";
import { qldNewsSource, readQldNews } from "./qld-news.js";
import { translateBriefs, displayBrief, pendingBrief } from "./translation.js";
const names = {
  news: "澳洲和国际新闻",
  policy: "政策与生活",
  property: "房价与物业",
  business: "餐饮生意机会",
  tech: "AI 与科技",
};
const sections = Object.keys(names);
const feeds = {
  news: [
    ["Ipswich First", "大布里斯班", "https://www.ipswichfirst.com.au/feed/"],
    ["ABC 昆州", "大布里斯班", "https://www.abc.net.au/news/feed/5555988/rss.xml"],
    ["Brisbane Times 昆州", "大布里斯班", "https://www.brisbanetimes.com.au/rss/national/queensland.xml"],
    ["澳洲总理办公室", "澳洲全国", "https://www.pm.gov.au/rss.xml"],
    [
      "澳洲储备银行",
      "澳洲",
      "https://www.rba.gov.au/rss/rss-cb-media-releases.xml",
    ],
    ["美联储", "美国", "https://www.federalreserve.gov/feeds/press_all.xml"],
    ["欧洲央行", "欧洲", "https://www.ecb.europa.eu/rss/press.html"],
    ["新华网", "中国", "https://www.xinhuanet.com/politics/news_politics.xml"],
  ],
  tech: [
    [
      "Google AI",
      "国际",
      "https://blog.google/innovation-and-ai/technology/ai/rss/",
    ],
    ["NVIDIA", "美国", "https://blogs.nvidia.com/feed/"],
  ],
};
const schema = [
  policySchema,
  policyDaySchema,
  "CREATE TABLE IF NOT EXISTS portable_jr_report_zh_queue(owner TEXT,id TEXT,checked INTEGER NOT NULL,done INTEGER NOT NULL DEFAULT 0,failures INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(owner,id))",
  "CREATE TABLE IF NOT EXISTS portable_jr_report_zh(owner TEXT NOT NULL,id TEXT NOT NULL,data TEXT NOT NULL DEFAULT '{}',started INTEGER NOT NULL DEFAULT 0,token TEXT NOT NULL DEFAULT '',PRIMARY KEY(owner,id))",
  "CREATE TABLE IF NOT EXISTS portable_jr_reports(id TEXT PRIMARY KEY,owner TEXT NOT NULL,section TEXT NOT NULL,kind TEXT NOT NULL,date TEXT NOT NULL,version INTEGER NOT NULL,generatedAt TEXT NOT NULL,cutoff TEXT,count INTEGER NOT NULL,issues TEXT NOT NULL,items TEXT NOT NULL,UNIQUE(owner,section,kind,date,version))",
  "CREATE TABLE IF NOT EXISTS portable_jr_runs(owner TEXT,section TEXT,kind TEXT,started TEXT,ended TEXT,token TEXT,state TEXT,message TEXT,PRIMARY KEY(owner,section,kind))",
  "CREATE TABLE IF NOT EXISTS portable_jr_schedule(owner TEXT,section TEXT,daily TEXT,weekly TEXT,weekday INTEGER,enabled INTEGER,PRIMARY KEY(owner,section))",
  "CREATE TABLE IF NOT EXISTS portable_jr_entries(owner TEXT,section TEXT,url TEXT,data TEXT NOT NULL,PRIMARY KEY(owner,section,url))",
  "CREATE TABLE IF NOT EXISTS portable_jr_favs(owner TEXT,id TEXT,PRIMARY KEY(owner,id))",
];
schema.push("CREATE TABLE IF NOT EXISTS portable_jr_run_coverage(owner TEXT,section TEXT,kind TEXT,token TEXT,details TEXT,PRIMARY KEY(owner,section,kind))");
const ready = new WeakMap();
function init(db) {
  if (!ready.has(db))
    ready.set(
      db,
      db.batch(schema.map((t) => db.prepare(t))).catch((e) => {
        ready.delete(db);
        throw e;
      }),
    );
  return ready.get(db);
}
const iso = () => new Date().toISOString();
const day = (ms) => new Date(ms + 36000000).toISOString().slice(0, 10);
const all = async (db, sql, ...args) =>
  (
    await db
      .prepare(sql)
      .bind(...args)
      .all()
  ).results;
const first = (db, sql, ...args) =>
  db
    .prepare(sql)
    .bind(...args)
    .first();
const run = (db, sql, ...args) =>
  db
    .prepare(sql)
    .bind(...args)
    .run();
const trim = (s, n = 400) =>
  String(s ?? "")
    .trim()
    .slice(0, n);
function safeURL(raw) {
  try {
    const u = new URL(raw);
    if (!["http:", "https:"].includes(u.protocol) || u.username || u.password)
      return "";
    u.hash = "";
    for (const k of [...u.searchParams.keys()])
      if (/^utm_|^(fbclid|gclid)$/i.test(k)) u.searchParams.delete(k);
    return u.href;
  } catch {
    return "";
  }
}
function clean(v) {
  return trim(v, 4500)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]*>/g, " ")
    .replace(
      /&(amp|lt|gt|quot|apos|nbsp|#39);/g,
      (_, k) =>
        ({
          amp: "&",
          lt: "<",
          gt: ">",
          quot: '"',
          apos: "'",
          nbsp: " ",
          "#39": "'",
        })[k],
    )
    .replace(/<\/?[a-z][\w:-]*\b[^>]*>/gi," ")
    .replace(/\s+/g, " ")
    .trim();
}
function xmlValue(x, keys) {
  for (const k of keys) {
    const m = x.match(
      new RegExp("<" + k + "(?:\\s[^>]*)?>([\\s\\S]*?)</" + k + ">", "i"),
    );
    if (m) return clean(m[1]);
  }
  return "";
}
function validDate(s) {
  const ms = Date.parse(s);
  return Number.isFinite(ms) ? new Date(ms).toISOString() : null;
}
async function hash(s) {
  return Array.from(
    new Uint8Array(
      await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)),
    ).slice(0, 12),
  )
    .map((x) => x.toString(16).padStart(2, "0"))
    .join("");
}
export async function readFeed(xml, src, section, now = Date.now()) {
  if (!/<(?:rss|feed|rdf:RDF)\b/i.test(xml))
    throw Error("返回的内容不是订阅源");
  const out = [];
  for (const m of xml.matchAll(/<(item|entry)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
    const b = m[2],
      title = xmlValue(b, ["title"]),
      raw =
        xmlValue(b, ["link"]) || b.match(/<link\b[^>]*href=["']([^"']+)/i)?.[1],
      url = safeURL(raw);
    const publishedAt = validDate(
      xmlValue(b, ["pubDate", "published", "dc:date"]),
    );
    if (
      !url ||
      !title ||
      !publishedAt ||
      Date.parse(publishedAt) > now + 300000 ||
      Date.parse(publishedAt) < now - (section === "news" ? NEWS_LOOKBACK_MS : 86400000)
    )
      continue;
    const words = xmlValue(b, ["description", "summary"]).split(/\s+/);
    if (["ABC 昆州", "Brisbane Times 昆州"].includes(src[0]) && !/\b(?:Brisbane|Ipswich|Redlands?|Moreton Bay|Logan City|Logan Hospital|North Lakes|Caboolture|Redcliffe|Petrie|South Bank)\b/i.test(title+" "+words.join(" "))) continue;
    const cap = section === "news" ? 100 : 24, chars = section === "news" ? 750 : 230;
    out.push({
      id: await hash(url),
      title: trim(title, 330),
      summary: trim(words.slice(0, cap).join(" "), chars),
      summaryTruncated: words.length > cap || words.join(" ").length > chars || /(?:\.{3}|…)$/.test(words.join(" ")),
      source: src[0],
      region: src[1],
      url,
      publishedAt,
      eventDate: null,
      section,
    });
    if (out.length >= 6) break;
  }
  return out;
}
async function getFeed(src, section, now) {
  const abort = new AbortController(),
    timer = setTimeout(() => abort.abort(), 10000);
  try {
    const r = await fetch(src[2], {
      signal: abort.signal,
      redirect: "manual",
      headers: {
        Accept:
          "application/rss+xml, application/atom+xml, application/xml, text/xml, */*",
      },
    });
    if (!r.ok) throw Error("HTTP " + r.status);
    const reader = r.body.getReader(),
      decoder = new TextDecoder(),
      limit = 3500000;
    let size = 0,
      body = "";
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > limit) {
        await reader.cancel();
        throw Error("订阅内容超出读取上限");
      }
      body += decoder.decode(value, { stream: true });
    }
    return readFeed(body + decoder.decode(), src, section, now);
  } finally {
    clearTimeout(timer);
  }
}
function unique(items) {
  const urls = new Set(),
    titles = new Set();
  return items.filter((i) => {
    const t =
      (i.originalTitle || i.title)
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]/gu, "") + (i.publishedAt || "").slice(0, 10);
    if (urls.has(i.url) || titles.has(t)) return false;
    urls.add(i.url);
    titles.add(t);
    return true;
  });
}
function homeHeadline(report, now) {
  let lead = null, newest = -Infinity;
  for (const item of report?.items || []) {
    const published = Date.parse(item.publishedAt);
    if (!Number.isFinite(published) || published > now || published < now - NEWS_LOOKBACK_MS || published <= newest) continue;
    if (item.section !== "news" || !trim(item.id) || !trim(item.source) || !safeURL(item.url) || !canLeadNews(item)) continue;
    lead = { ...item, reportId: report.id };
    newest = published;
  }
  return lead;
}
const policyMarker = "CASE WHEN r.section='policy' THEN "+verifiedEdition+" END AS policyVerified";
const fields = "id,section,kind,date,version,generatedAt,cutoff,count,issues,"+policyMarker;
const withZh = "SELECT r.*,"+policyMarker+",(SELECT z.data FROM portable_jr_report_zh z WHERE z.owner=r.owner AND z.id=r.id) zh FROM portable_jr_reports r ";
function savedArticles(row) {const translations=JSON.parse(row.zh||'{}');return JSON.parse(row.items).map(i=>Object.hasOwn(translations,i.id)?{...i,...translations[i.id]}:i);}
const summary = (row) => {if(!row)return null;const {zh,policyVerified,...r}=row;return {...r,...(r.section==="policy"?{policyVerified:!!policyVerified}:{}),title:names[r.section]+' · '+(r.kind==='weekly'?'周报':'日报'),issues:JSON.parse(r.issues),...(r.items?{items:savedArticles(row).map(i=>['news','tech'].includes(r.section)?displayBrief({...i,summary:i.manual?i.summary:clean(i.summary),...(i.originalSummary?{originalSummary:clean(i.originalSummary)}:{})}):i.url===absURL?{...i,title:chineseQuarter(i.title)}:i)}:{})};};
const defaults = (s) => ({
  section: s,
  daily: "07:00",
  weekly: "18:00",
  weekday: 0,
  enabled: 1,
});
async function schedules(db, owner) {
  const rows = await all(
    db,
    "SELECT section,daily,weekly,weekday,enabled FROM portable_jr_schedule WHERE owner=?",
    owner,
  );
  return sections.map((s) => rows.find((r) => r.section === s) || defaults(s));
}
function chineseQuarter(value) {
  const quarters={march:"一",june:"二",september:"三",december:"四"};
  return String(value||"").replace(/(March|June|September|December) Quarter (20\d{2})$/i,(_,month,year)=>year+"年第"+quarters[month.toLowerCase()]+"季度");
}
const absURL =
  "https://www.abs.gov.au/statistics/economy/price-indexes-and-inflation/total-value-dwellings/latest-release";
const qgsoURL = "https://www.qgso.qld.gov.au/statistics/theme/industry-development/residential-land-supply-development/residential-development";
const ipswichSalesURL = "https://www.rdaiwm.org.au/ipswich-west-moreton-data/";
const references = {
  policy: policySources,
  property: [
    ["澳洲统计局 · 住宅总值和转让价格", "澳洲", absURL],
    ["昆州统计局 · 住宅开发与成交活动", "布里斯班市", qgsoURL],
    ["Ipswich 与 West Moreton 区域发展委员会 · 住宅成交统计", "Ipswich", ipswichSalesURL],
    ["Ipswich 市议会 · 规划审批", "Ipswich", "https://www.ipswich.qld.gov.au/"],
  ],
  business: [
    ["LINK · Ipswich 餐饮个案（挂牌状态须在原页核查）", "Ipswich", "https://linkbusiness.com.au/business-for-sale/upmarket-cafe-in-ipswich-for-sale/"],
    ["澳洲商业登记查询", "澳洲", "https://abr.business.gov.au/"],
    ["昆士兰政府 · 经营许可", "昆士兰", "https://www.business.qld.gov.au/"],
  ],
};
async function officialPage(url) {
  const ac = new AbortController(),
    timer = setTimeout(() => ac.abort(), 10000);
  try {
    const r = await fetch(url, { signal: ac.signal, redirect: "manual", headers: {Accept:"text/html, application/xhtml+xml"} });
    if (!r.ok) throw Error("HTTP " + r.status);
    const reader = r.body.getReader(),
      decoder = new TextDecoder();
    let raw = "",
      size = 0;
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 3000000) {
        await reader.cancel();
        throw Error("页面超出读取上限");
      }
      raw += decoder.decode(value, { stream: true });
    }
    raw += decoder.decode();
    if (url === migrationURL) {
      // The department also serves the public page content in its SharePoint page schema.
      const embedded = raw.match(/<input\b[^>]*\bid="ctl00_PlaceHolderMain_PageSchemaHiddenField_Input"[^>]*\bvalue="([^"]*)"/i);
      if (embedded) {
        const field=embedded[1].replaceAll("&quot;", '"').replaceAll("&#39;", "'").replaceAll("&amp;", "&");
        try {
          const blocks=JSON.parse(field).content;
          if (Array.isArray(blocks)) raw=blocks.map(b=>typeof b.block==="string"?b.block:"").join(" ")+" "+raw;
        } catch { /* The visible page may still provide the complete announcement. */ }
      }
    }
    return raw
      .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;|&#160;/gi, " ")
      .replace(/&[nm]dash;|&#821[13];|&#x201[34];/gi,"–")
      .replace(/[\u200b\ufeff]/g,"")
      .replace(/\s+/g, " ");
  } finally {
    clearTimeout(timer);
  }
}
async function referenceItem(section, at) {
  const html = await officialPage(absURL);
  const period = html.match(
    /Reference period\s+((?:March|June|September|December) Quarter 20\d\d)/i,
  )?.[1];
  const release = html.match(
    /Release date and time\s+(\d{1,2})\/(\d{1,2})\/(20\d\d)\s+(\d{1,2}):(\d{2})(am|pm)\s+(AEST|AEDT)/i,
  );
  if (!period || !release) throw Error("ABS 发布页格式变更，请查看原始统计表");
  const [, d, m, y, h, min, am, zone] = release,
    hh = (Number(h) % 12) + (am.toLowerCase() === "pm" ? 12 : 0);
  const atRelease = validDate(
    y +
      "-" +
      m.padStart(2, "0") +
      "-" +
      d.padStart(2, "0") +
      "T" +
      String(hh).padStart(2, "0") +
      ":" +
      min +
      ":00" +
      (zone.toUpperCase() === "AEDT" ? "+11:00" : "+10:00"),
  );
  const mean = html.match(
    /mean price of residential dwellings (fell|rose) by (\$[\d,]+) to (\$[\d,]+)/i,
  );
  const description = mean
    ? "全国住宅平均价值" +
      (mean[1].toLowerCase() === "rose" ? "上升" : "下降") +
      mean[2] +
      " 至 " +
      mean[3] +
      " 澳元。"
    : "详见原始统计中的均值、中位成交价及住宅转让数量。";
  return {
    id: await hash(absURL + period),
    url: absURL,
    title: "澳洲住宅统计 · " + chineseQuarter(period),
    summary: description,
    source: "澳洲统计局 ABS",
    region: "澳洲全国",
    type: "住宅价格统计",
    publishedAt: atRelease,
    eventDate: null,
    checkedAt: at,
    section,
    uncertainty: "全国统计无法代表某套挂牌的成交价。",
  };
}
const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];
function printedDay(d,m,y) {
  const month = monthNames.findIndex(name => name.toLowerCase() === m.toLowerCase()) + 1;
  const value = y+"-"+String(month).padStart(2,"0")+"-"+String(d).padStart(2,"0");
  return month && validDate(value)?.slice(0,10) === value ? value : null;
}
async function migrationItem(checkedAt) {
  const page = await officialPage(migrationURL);
  const found = page.match(/On\s+(\d{1,2})\s+([A-Za-z]+)\s+(20\d\d),?\s+the Australian Government announced that the\s+(20\d\d)[–—-](\d{2})\s+Permanent Migration Program.{0,100}?will be set at\s+([\d,]+)\s+places/i);
  if(!found) throw Error("内政部计划口径或页面格式已变更");
  const [,d,m,y,start,end,places] = found, announcement=printedDay(d,m,y);
  if(!announcement || announcement>checkedAt.slice(0,10) || (Number(start)+1)%100!==Number(end)) throw Error("内政部公布日期或计划年度待复核");
  return {id:await hash(migrationURL+start),policyKey:"au-permanent-program",policyRevision:start+"-"+end+"-"+places,url:migrationURL,title:start+"–"+end+" 财年澳洲永久移民计划",
    summary:"澳洲政府公布该财年永久移民计划，规划名额为 "+places+" 个。具体签证类别仍按各自的申请条件审理。",
    section:"policy",region:"澳洲全国",source:"澳洲内政部",audience:"考虑申请澳洲永久居留的人士",
    status:"已公布计划",effectiveDate:null,referencePeriod:start+"–"+end+" 财年",eventDate:announcement,publishedAt:null,datePrecision:"day",checkedAt,officialLinks:[{name:"内政部永久移民计划",url:migrationURL}],
    uncertainty:"原文明确给出政府宣布日。该日期与网页首次发布日、个别签证生效日分别记录。"};
}
async function brisbaneSales(checkedAt) {
  const page=await officialPage(qgsoURL);
  const m=page.match(/Brisbane\s*\(C\)\s+local government area\s*\(LGA\)\s+had the largest number of detached residential dwelling sales of all monitored LGAs in Queensland during (March|June|September|December) quarter (20\d\d) with ([\d,]+) sales/i);
  if(!m)throw Error("昆州统计局布里斯班成交口径或页面格式已变更");
  const quarter=chineseQuarter(m[1]+" Quarter "+m[2]);
  return {id:await hash(qgsoURL+quarter),url:qgsoURL,section:"property",region:"布里斯班市辖区",source:"昆州政府统计局",title:"布里斯班市独立住宅成交量 · "+quarter,
    summary:"该季度共登记 "+m[3]+" 笔独立住宅成交，在昆州统计局监测的地方政府辖区中最多。",type:"住宅成交量",referencePeriod:quarter,
    checkedAt,eventDate:null,publishedAt:null,uncertainty:"仅覆盖 Brisbane 市辖区的独立住宅。季度成交量不代表房价涨跌。"};
}
async function ipswichSales(checkedAt) {
  const page=await officialPage(ipswichSalesURL);
  const block=page.match(/Residential dwelling sales by LGA,\s*RDAIWM region and Queensland,\s*12 months ending\s+(\d{1,2})\s+([A-Za-z]+)\s+(20\d\d)([\s\S]{0,3500}?)Queensland Valuation and Sales/i);
  if(!block)throw Error("区域发展委员会未能核实住宅成交统计表");
  const [,d,m,y,table]=block, periodEnd=printedDay(d,m,y);
  const row=table.match(/\bIpswich\s*\(C\)\s+([\d,]+)\s+([\d,]+)\s+([\d,]+)\s+([\d,]+)\s+([\d,]+)\s+([\d,]+)\b/i);
  if(!row || !periodEnd || periodEnd>checkedAt.slice(0,10) || !/Number of sales.+Median sale price/i.test(table) || !/Detached dwellings.+Attached dwellings.+Total dwellings/i.test(table))
    throw Error("区域发展委员会的表头、日期或 Ipswich 行已变更");
  if(+row[1].replaceAll(",","") + +row[2].replaceAll(",","") !== +row[3].replaceAll(",","")) throw Error("区域发展委员会的成交笔数未能核对");
  return {id:await hash(ipswichSalesURL+periodEnd),url:ipswichSalesURL,section:"property",region:"Ipswich 市辖区",source:"Ipswich 与 West Moreton 区域发展委员会",title:"Ipswich 住宅成交中位价 · 截至 "+periodEnd+" 的一年",
    summary:"这 12 个月共记录 "+row[3]+" 笔住宅成交，中位成交价为 "+row[6]+" 澳元。独立住宅中位价为 "+row[4]+" 澳元，附连住宅为 "+row[5]+" 澳元。",
    price:"A$"+row[6],priceType:"住宅中位成交价",type:"住宅成交统计",referencePeriod:"截至 "+periodEnd+" 的 12 个月",
    checkedAt,eventDate:null,publishedAt:null,uncertainty:"数据来自昆州估值与销售数据库，经昆州政府统计局整理。统计期末与网页发布日期分别记录。"};
}
function message(e) {
  if (e?.name === "AbortError") return "来源请求超时";
  return /^(HTTP \d{3}|返回的内容|订阅内容|页面超出|市议会|内政部长|内政部|昆州统计局|区域发展委员会|ABS 发布页|本周尚无)/.test(
    e?.message || "",
  )
    ? e.message
    : "来源连接暂不可用";
}
function listingSnapshot(item,now){
  if(!["property","business"].includes(item.section) || !(item.manual || item.listingFeed))return item;
  if(item.status==="挂牌中" && (!item.checkedAt || now-Date.parse(item.checkedAt)>7*86400000))
    return {...item,lastKnownStatus:item.status,status:"待核实",sourceStale:true};
  return item;
}
async function readDaily(env, owner, section, now) {
  const results=[],issues=[],coverage=[],badSources=new Set(),at=new Date(now).toISOString();
  const tracked=await all(env.DB,"SELECT data FROM portable_jr_entries WHERE owner=? AND section=? ORDER BY json_extract(data,'$.checkedAt') DESC LIMIT 100",owner,section);
  const manual=tracked.map(r=>JSON.parse(r.data)).map(i=>listingSnapshot(i,now));
  const tasks=(feeds[section]||[]).map(source=>[source[0],()=>getFeed(source,section,now)]);
  if(section==="news") tasks.push([qldNewsSource[0],()=>readQldNews(now)]);
  if(section==="property") tasks.push(["澳洲统计局 ABS",()=>referenceItem(section,at)],["昆州政府统计局",()=>brisbaneSales(at)],["Ipswich 与 West Moreton 区域发展委员会",()=>ipswichSales(at)]);
  if(["property","business"].includes(section)){
    const configured=section==="property"?env.PROPERTY_FEED_URL:env.BUSINESS_FEED_URL;
    if(configured)tasks.push(["授权挂牌源",()=>licensedListings(env,section,now)]);
    else coverage.push({source:"授权挂牌源",status:"unconfigured",count:0,checkedAt:null});
  }
  const checks=await Promise.allSettled(tasks.map(([,read])=>read()));
  checks.forEach((check,n)=>{
    const source=tasks[n][0];
    if(check.status==="fulfilled"){
      const items=[].concat(check.value||[]).map(i=>listingSnapshot(i,now));
      results.push(...items);
      coverage.push({source,status:items.length?"ok":"empty",count:items.length,checkedAt:at});
    }else{
      const reason=check.reason?.message||"";
      const description=/^(尚未确认|挂牌源|HTTP )/.test(reason)?reason:message(check.reason);
      issues.push(source+" · "+description);
      badSources.add(source);
      coverage.push({source,status:"failed",count:0,checkedAt:at,reason:description});
    }
  });
  if(manual.length)coverage.push({source:"手动记录",status:"saved",count:manual.length,checkedAt:null});
  if(!manual.length && checks.length && checks.every(c=>c.status==="rejected")){
    const failure=Error(issues.join("；"));failure.coverage=coverage;throw failure;
  }
  if(section==="business" && !manual.length && !results.length && !env.BUSINESS_FEED_URL)
    issues.push("尚无经核实的餐饮挂牌，授权挂牌源未配置。");
  return {coverage,badSources,
    publicItems: unique(results).sort((a, b) =>
      (b.publishedAt || "").localeCompare(a.publishedAt || ""),
    ),
    manual,
    issues,
  };
}
async function generate(env, owner, section, kind, scheduled = false) {
  const db = env.DB,
    now = Date.now(),
    started = new Date(now).toISOString(),
    date = day(now),
    token = crypto.randomUUID();
  const pos = [owner, section, kind],
    prev = await first(
      db,
      "SELECT * FROM portable_jr_runs WHERE owner=? AND section=? AND kind=?",
      ...pos,
    );
  if (scheduled && prev && day(Date.parse(prev.started)) === date)
    return { skipped: true };
  const locked = await run(
    db,
    "INSERT INTO portable_jr_runs VALUES(?,?,?,?,NULL,?,'running','') ON CONFLICT(owner,section,kind) DO UPDATE SET started=excluded.started,ended=NULL,token=excluded.token,state='running',message='' WHERE (portable_jr_runs.state!='running' OR portable_jr_runs.started<?) AND portable_jr_runs.started<?",
    ...pos,
    started,
    token,
    new Date(now - 600000).toISOString(),
    new Date(now - 60000).toISOString(),
  );
  if (!locked.meta.changes)
    return { skipped: true, message: "此板块刚刚更新或仍在更新" };
  let coverage=[], policyResult;
  const coverageStatement=(details)=>db.prepare("INSERT INTO portable_jr_run_coverage(owner,section,kind,token,details) SELECT ?,?,?,?,? WHERE EXISTS(SELECT 1 FROM portable_jr_runs WHERE owner=? AND section=? AND kind=? AND token=?) ON CONFLICT(owner,section,kind) DO UPDATE SET token=excluded.token,details=excluded.details")
    .bind(...pos,token,JSON.stringify(details),...pos,token);
  const policyDayStatement=state=>db.prepare("INSERT INTO portable_jr_policy_days(owner,date,state) SELECT ?,?,? WHERE EXISTS(SELECT 1 FROM portable_jr_runs WHERE owner=? AND section=? AND kind=? AND token=?) ON CONFLICT(owner,date) DO UPDATE SET state=excluded.state")
    .bind(owner,date,state,...pos,token);
  try {
    let items = [], issues = [], outcome = "success";
    const prior = await first(
      db,
      withZh+"WHERE r.owner=? AND r.section=? AND r.kind=? AND r.date=? ORDER BY r.version DESC LIMIT 1",
      ...pos,
      date,
    );
    if (section === "policy") {
      policyResult=kind==="weekly"?await weeklyPolicy(db,owner,now):await dailyPolicy(db,owner,started,migrationItem);
      ({items,issues,coverage}=policyResult);
      if(prior?.policyVerified) {
        prior.policyRefs=(await first(db,"SELECT refs FROM portable_jr_policy_editions WHERE owner=? AND reportId=?",owner,prior.id))?.refs;
      }
    } else if (kind === "weekly") {
      const days = await all(
        db,
        withZh+"WHERE r.owner=? AND r.section=? AND r.kind='daily' AND r.count>0 AND r.date>=? AND r.date<=? ORDER BY r.date DESC,r.version DESC",
        owner,
        section,
        day(now - 6 * 86400000),
        date,
      );
      if (!days.length) throw Error("本周尚无可归档的日报");
      const seen = new Set();
      for (const r of days)
        if (!seen.has(r.date)) {
          seen.add(r.date);
          items.push(...savedArticles(r));
        }
      items = unique(items);
      if (section === "news") {
        const expected = Array.from({ length: 7 }, (_, n) => day(now - n * 86400000)).filter(isNewsCycleDay);
        if (expected.some(d => !seen.has(d))) issues.push("滚动七日的 " + expected.length + " 个三日刊计划日中，已保存 " + expected.filter(d => seen.has(d)).length + " 期");
      } else if (seen.size < 7)
        issues.push("滚动七日中有 " + seen.size + " 天已保存日报");
    } else {
      const data = await readDaily(env, owner, section, now);
      issues = data.issues;
      coverage=data.coverage;
      // Recover the latest available material even when the failed source last succeeded on a previous date.
      const lastAvailable=prior?.count?prior:await first(db,withZh+"WHERE r.owner=? AND r.section=? AND r.kind=? AND r.count>0 ORDER BY r.date DESC,r.version DESC LIMIT 1",...pos);
      const old=lastAvailable?savedArticles(lastAvailable):[];
      const available = new Map(
        old.filter((i) => i.translation === "中文编译" && !pendingBrief(i)).map((i) => [i.id, i]),
      );
      const unchanged = (i) => {
        const o = available.get(i.id);
        return o &&
          o.originalTitle === i.title &&
          o.originalSummary === i.summary
          ? o
          : null;
      };
      const fresh = data.publicItems.filter((i) => !unchanged(i));
      const translated =
        fresh.length && ["news", "tech"].includes(section)
          ? await translateBriefs(env,fresh,owner)
          : fresh;
      const byId = new Map(translated.map((i) => [i.id, i]));
      const present = data.publicItems.map(
        (i) => unchanged(i) || byId.get(i.id) || i,
      );
      items = unique([
        ...data.manual,
        ...present,
        ...(section !== "news" && issues.length && (present.length || data.manual.length)
          ? old
              .filter((i) =>
                data.badSources.has(i.source) || (i.listingFeed && data.badSources.has("授权挂牌源")),
              )
              .map((i) => listingSnapshot({ ...i, sourceStale: true },now))
          : []),
      ]);
    }
    if(section==="news" && kind==="daily"){
      const news=dailyNews(items.filter(i => !i.manual || (i.publishedAt && Date.parse(i.publishedAt) <= now && Date.parse(i.publishedAt) >= now - NEWS_LOOKBACK_MS))); items=news.items; issues.push(...news.gaps);
    }
    if(!items.length && !policyResult) {
      const detail=issues.join("；") || (kind==="weekly"?"本周没有可归档的条目。":"本次核查没有符合条件的条目。");
      await db.batch([coverageStatement(coverage),db.prepare("UPDATE portable_jr_runs SET ended=?,state='empty',message=? WHERE owner=? AND section=? AND kind=? AND token=?").bind(iso(),detail,...pos,token)]);
      return {state:"empty",count:0,id:null,issues:[detail],coverage};
    }
    if(issues.length)outcome="partial";
    if(section==="business" && !items.some(i=>i.status==="挂牌中" && !i.sourceStale)){
      outcome="empty";
      issues.push("本次没有核实到仍在售的餐饮挂牌，保存的条目仅记录最近已知状态。");
    }
    const comparable = (list) =>
      JSON.stringify(
        list.map(({ retrievedAt, ...i }) =>
          [absURL,qgsoURL,ipswichSalesURL].includes(i.url)
            ? { ...i, checkedAt: undefined }
            : i,
        ),
      );
    const same = policyResult ? samePolicyEdition(prior,policyResult) :
      prior &&
      comparable(savedArticles(prior)) === comparable(items) &&
      prior.issues === JSON.stringify(issues);
    const id = same ? prior.id : crypto.randomUUID(),
      v = same ? prior.version : (prior?.version || 0) + 1;
    const end = iso(),
      statements = [coverageStatement(coverage)];
    if (!same)
      statements.push(
        db
          .prepare(
            "INSERT INTO portable_jr_reports SELECT ?,?,?,?,?,?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM portable_jr_runs WHERE owner=? AND section=? AND kind=? AND token=?)",
          )
          .bind(
            id,
            ...pos,
            date,
            v,
            end,
            started,
            items.length,
            JSON.stringify(issues),
            JSON.stringify(items),
            ...pos,
            token,
          ),
      );
    if(policyResult && kind==="daily") statements.push(policyDayStatement(outcome));
    if(policyResult && !same)
      statements.push(db.prepare("INSERT INTO portable_jr_policy_editions(owner,reportId,refs) SELECT ?,?,? WHERE EXISTS(SELECT 1 FROM portable_jr_reports WHERE owner=? AND id=?)").bind(owner,id,JSON.stringify(policyResult.refs),owner,id));
    statements.push(
      db
        .prepare(
          "UPDATE portable_jr_runs SET ended=?,state=?,message=? WHERE owner=? AND section=? AND kind=? AND token=?",
        )
        .bind(end, outcome, policyResult?.message || issues.join("；"), ...pos, token),
    );
    await db.batch(statements);
    return { id, version: v, unchanged: !!same, count: items.length, issues, state:outcome, ...(policyResult?{message:policyResult.message}:{}), coverage };
  } catch (e) {
    const msg = trim(e.message) || "报告处理未完成";
    await db.batch([coverageStatement(e.coverage || coverage),...(section==="policy" && kind==="daily"?[policyDayStatement("failed")]:[]),
      db.prepare("UPDATE portable_jr_runs SET ended=?,state='failed',message=? WHERE owner=? AND section=? AND kind=? AND token=?")
      .bind(iso(),msg,...pos,token)]);
    return { failed: true, message: msg };
  }
}
async function backfillChinese(env,owner) {
  if(!env.OPENAI_API_KEY)return;
  const db=env.DB,now=Date.now();
  const rows=await all(db,withZh+"LEFT JOIN portable_jr_report_zh_queue q ON q.owner=r.owner AND q.id=r.id WHERE r.owner=? AND r.section IN ('news','tech') AND COALESCE(q.done,0)=0 AND COALESCE(q.failures,0)<3 AND COALESCE(q.checked,0)<? ORDER BY r.generatedAt DESC LIMIT 8",owner,now-3600000);
  for(const row of rows) {
    const publishers=new Set(feeds[row.section].map(source=>source[0]));
    const pending=savedArticles(row).some(i=>publishers.has(i.source)&&pendingBrief(i));
    const claimed=await run(db,"INSERT INTO portable_jr_report_zh_queue(owner,id,checked,done) VALUES(?,?,?,?) ON CONFLICT(owner,id) DO UPDATE SET checked=excluded.checked,done=excluded.done WHERE portable_jr_report_zh_queue.checked<?",owner,row.id,now,pending?0:1,now-3600000);
    if(!pending||!claimed.meta.changes)continue;
    const path="/api/reports/translate";
    const res=await reportsApi(new Request("https://internal.invalid"+path,{method:"POST",body:JSON.stringify({id:row.id})}),env,path,owner);
    if(res.status!==409){
      const result=await res.json();
      await run(db,"UPDATE portable_jr_report_zh_queue SET failures=CASE WHEN ?=1 THEN 0 ELSE failures+1 END,done=? WHERE owner=? AND id=?",res.ok?1:0,res.ok&&result.remaining===0?1:0,owner,row.id);
    }
    break;
  }
}
export async function tickReports(env) {
  await init(env.DB);
  const owner = env.OWNER_KEY || "jack",
    when = new Date(Date.now() + 36000000),
    hh = when.toISOString().slice(11, 16),
    settings = await schedules(env.DB, owner);
  const outcomes = [];
  for (const s of settings) {
    if (!s.enabled) continue;
    if (hh >= s.daily && (s.section !== "news" || isNewsCycleDay(when.toISOString().slice(0, 10))))
      outcomes.push(await generate(env, owner, s.section, "daily", true));
    if (when.getUTCDay() === s.weekday && hh >= s.weekly)
      outcomes.push(await generate(env, owner, s.section, "weekly", true));
  }
  await backfillChinese(env,owner);
  return outcomes;
}
const error = (text, code = 400) => json({ error: text }, code);
function entryFields(body, url) {
  const textKeys = [
    "title",
    "source",
    "region",
    "type",
    "price",
    "priceType",
    "status",
    "audience",
    "effectiveDate",
    "lease",
    "operations",
    "approval",
    "background",
    "impact",
    "views",
    "uncertainty",
    "summary",
  ];
  const entry = { section: body.section, url };
  for (const k of textKeys)
    if (body[k] != null)
      entry[k] = trim(
        body[k],
        ["summary", "background", "impact", "views", "uncertainty"].includes(k)
          ? 1500
          : 300,
      );
  for (const k of ["eventDate", "publishedAt"]) {
    if (body[k] && !validDate(body[k])) return null;
    entry[k] = body[k]
      ? k === "eventDate"
        ? trim(body[k], 10)
        : validDate(body[k])
      : null;
  }
  return {
    ...entry,
    status: entry.status || "待核实",
    checkedAt: iso(),
    manual: true,
  };
}
async function reportRuns(db,owner,section) {
  const rows=await all(db,
    "SELECT j.section,j.kind,j.started,j.ended,j.state,j.message,r.id reportId,r.generatedAt lastSuccess,c.details coverage "+
    "FROM portable_jr_runs j LEFT JOIN portable_jr_reports r ON r.id=(SELECT p.id FROM portable_jr_reports p WHERE p.owner=j.owner AND p.section=j.section AND p.kind=j.kind AND ((j.section='policy' AND EXISTS(SELECT 1 FROM portable_jr_policy_editions pe WHERE pe.reportId=p.id AND pe.owner=p.owner)) OR (j.section!='policy' AND p.count>0)) ORDER BY p.date DESC,p.version DESC LIMIT 1) "+
    "LEFT JOIN portable_jr_run_coverage c ON c.owner=j.owner AND c.section=j.section AND c.kind=j.kind AND c.token=j.token WHERE j.owner=?"+
    (section?" AND j.section=?":""),owner,...(section?[section]:[]));
  return rows.map(row=>({...row,coverage:JSON.parse(row.coverage||"[]"),retained:!!row.reportId && (row.state==="failed" || (row.state==="empty" && row.lastSuccess<row.started))}));
}
export async function reportsApi(req, env, path, owner) {
  if (!path.startsWith("/api/reports/")) return null;
  const db = env.DB,
    p = new URL(req.url).searchParams,
    mode = path.slice(13);
  await init(db);
  const b = req.method === "POST" ? await req.json() : {},
    section = b.section || p.get("section"),
    id = trim(b.id || p.get("id"), 80);
  const known = sections.includes(section),
    latest = (s) =>
      first(
        db,
        withZh+"WHERE r.owner=? AND r.section=? AND r.kind='daily' AND "+(s==="policy"?verifiedEdition:"r.count>0")+" ORDER BY r.date DESC,r.version DESC LIMIT 1",
        owner,
        s,
      );
  if (req.method === "GET") {
    if (mode === "home") {
      const rows = (await Promise.all(sections.map(latest)))
        .filter(Boolean)
        .map(summary);
      const reports = rows.map(({ items, ...report }) => report);
      const items = unique(
        rows
          .filter((r) => ["news", "tech", "policy"].includes(r.section))
          .flatMap((r) =>
            r.items
              .filter((i) => i.publishedAt && !i.manual && (r.section!=="policy" || (i.datePrecision==="day" ? i.publishedAt===day(Date.now()) : Date.parse(i.publishedAt)>=Date.now()-86400000)))
              .map((i) => ({ ...i, reportId: r.id })),
          )
          .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
      ).slice(0, 35);
      const last = await first(
        db,
        "SELECT max(generatedAt) AS t FROM portable_jr_reports WHERE owner=? AND count>0",
        owner,
      );
      return json({
        reports,
        items,
        headline: homeHeadline(rows.find(r => r.section === "news"), Date.now()),
        lastSuccess:
          last?.t ||
          reports
            .map((r) => r.generatedAt)
            .sort()
            .pop() ||
          null,
      });
    }
    if (mode === "section" && known) {
      const report = summary(await latest(section)),
        runs = await reportRuns(db,owner,section);
      const entries = (
        await all(
          db,
          "SELECT data FROM portable_jr_entries WHERE owner=? AND section=? ORDER BY json_extract(data,'$.checkedAt') DESC",
          owner,
          section,
        )
      ).map((r) => JSON.parse(r.data));
      const sources = (feeds[section] || references[section] || []).map(
        ([name, region, url]) => ({ name, region, url }),
      );
      return json({
        report,
        runs,
        entries,
        ...(section==="policy"?{policyReferences:await currentPolicy(db,owner,runs.find(r=>r.kind==="daily")?.coverage),policyVerification:!!report?.policyVerified}:{}),
        sources,
        favorite: !!(
          report &&
          (await first(
            db,
            "SELECT id FROM portable_jr_favs WHERE owner=? AND id=?",
            owner,
            report.id,
          ))
        ),
      });
    }
    if (mode === "archive") {
      const filters = ["r.owner=?"],
        args = [owner],
        q = trim(p.get("q"), 160),
        kind = p.get("kind");
      if (known) {
        filters.push("r.section=?");
        args.push(section);
      }
      if (["daily", "weekly"].includes(kind)) {
        filters.push("r.kind=?");
        args.push(kind);
      }
      if (p.get("favorites") === "1")
        filters.push(
          "EXISTS(SELECT 1 FROM portable_jr_favs f WHERE f.owner=r.owner AND f.id=r.id)",
        );
      if (q) {
        const matches = sections.filter((s) => names[s].includes(q));
        filters.push(
          "(instr(lower(r.items),lower(?))>0 OR EXISTS (SELECT 1 FROM portable_jr_report_zh z WHERE z.owner=r.owner AND z.id=r.id AND instr(lower(z.data),lower(?))>0) OR instr(r.date,?)>0 OR instr(?,r.section)>0 OR r.kind=?)",
        );
        args.push(
          q,
          q,
          q,
          matches.join(","),
          ["周报", "日报"].includes(q)
            ? q === "周报"
              ? "weekly"
              : "daily"
            : "",
        );
      }
      const offset = Math.max(
        0,
        Math.min(1000000, Number.parseInt(p.get("offset"), 10) || 0),
      );
      const rows = await all(
        db,
        "SELECT " +
          fields +
          " FROM portable_jr_reports r WHERE " +
          filters.join(" AND ") +
          " ORDER BY generatedAt DESC LIMIT 51 OFFSET ?",
        ...args,
        offset,
      );
      return json({
        reports: rows.slice(0, 50).map(summary),
        more: rows.length > 50,
      });
    }
    if (mode === "detail") {
      const report = summary(
        await first(
          db,
          withZh+"WHERE r.owner=? AND r.id=?",
          owner,
          id,
        ),
      );
      return report
        ? json({
            report,
            favorite: !!(await first(
              db,
              "SELECT id FROM portable_jr_favs WHERE owner=? AND id=?",
              owner,
              id,
            )),
          })
        : error("未找到这个报告版本。", 404);
    }
    if (mode === "settings")
      return json({
        schedules: await schedules(db, owner),
        runs: await reportRuns(db,owner),
      });
  }
  if (req.method === "POST") {
    if(mode==='translate') {
      let row=await first(db,withZh+'WHERE r.owner=? AND r.id=?',owner,id);
      if(!row)return error('未找到这份报告。',404);
      if(!feeds[row.section])return error('此报告不属于公开新闻订阅板块。');
      const publisher=new Set(feeds[row.section].map(x=>x[0]));
      const eligible=i=>!i.manual&&publisher.has(i.source)&&pendingBrief(i);
      const choose=list=>list.filter(i=>!b.itemId||i.id===b.itemId).slice(0,16);
      let pending=savedArticles(row).filter(eligible),batch=choose(pending);
      if(!batch.length)return json({translated:0,remaining:pending.length});
      if(!env.OPENAI_API_KEY)return error('请在设置中连接 OpenAI 后补译。',503);
      const token=crypto.randomUUID(),now=Date.now();
      const lock=await run(db,"INSERT INTO portable_jr_report_zh(owner,id,started,token) VALUES(?,?,?,?) ON CONFLICT(owner,id) DO UPDATE SET started=excluded.started,token=excluded.token WHERE portable_jr_report_zh.started<?",owner,id,now,token,now-120000);
      if(!lock.meta.changes)return error('这份报告正在补译，或刚刚尝试过。稍后可再查。',429);
      try{
        row=await first(db,withZh+'WHERE r.owner=? AND r.id=?',owner,id);
        pending=savedArticles(row).filter(eligible);batch=choose(pending);
        if(!batch.length){await run(db,"UPDATE portable_jr_report_zh SET started=0,token='' WHERE owner=? AND id=? AND token=?",owner,id,token);return json({translated:0,remaining:pending.length});}
        const translated=(await translateBriefs(env,batch,owner)).filter(i=>i.translation==='中文编译'&&!pendingBrief(i));
        if(!translated.length)return error('尚未取得有效中文译文。请检查 OpenAI 模型和用量，稍后再试。',502);
        const overlay=JSON.parse(row.zh||'{}');
        for(const i of translated)overlay[i.id]={title:i.title,summary:i.summary,originalTitle:i.originalTitle,originalSummary:i.originalSummary,translation:i.translation};
        const persisted=await run(db,"UPDATE portable_jr_report_zh SET data=?,started=0,token='' WHERE owner=? AND id=? AND token=?",JSON.stringify(overlay),owner,id,token);
        if(!persisted.meta.changes)return error('报告补译已由其他任务接手，请重开此页。',409);
        return json({translated:translated.length,remaining:pending.length-translated.length});
      }catch{return error('补译暂未完成，原文仍可阅读。',502);}
    }
    if (mode === "favorite") {
      if (
        !(await first(
          db,
          "SELECT id FROM portable_jr_reports WHERE owner=? AND id=?",
          owner,
          id,
        ))
      )
        return error("报告不存在。", 404);
      if (typeof b.enabled !== "boolean") return error("请指定收藏状态。");
      if (b.enabled)
        await run(db, "INSERT OR IGNORE INTO portable_jr_favs VALUES(?,?)", owner, id);
      else
        await run(db, "DELETE FROM portable_jr_favs WHERE owner=? AND id=?", owner, id);
      return json({ ok: true });
    }
    if (!known) return error("未知板块。");
    if (mode === "refresh") {
      const kind = b.kind || "daily";
      if (!["daily", "weekly"].includes(kind)) return error("报告周期无效。");
      const result = await generate(env, owner, section, kind);
      if (result.failed) return error(result.message, 502);
      if (result.skipped)
        return error(result.message || "重复请求已合并。", 429);
      return json(result);
    }
    if (mode === "settings") {
      const hh = /^(?:[01]\d|2[0-3]):[0-5]\d$/,
        weekday = Number(b.weekday);
      if (
        !hh.test(b.daily) ||
        !hh.test(b.weekly) ||
        !Number.isInteger(weekday) ||
        weekday < 0 ||
        weekday > 6 ||
        ![true, false, 1, 0].includes(b.enabled)
      )
        return error("请检查布里斯班时间、星期和启用状态。");
      await run(
        db,
        "INSERT INTO portable_jr_schedule VALUES(?,?,?,?,?,?) ON CONFLICT(owner,section) DO UPDATE SET daily=excluded.daily,weekly=excluded.weekly,weekday=excluded.weekday,enabled=excluded.enabled",
        owner,
        section,
        b.daily,
        b.weekly,
        weekday,
        Number(b.enabled),
      );
      return json({ ok: true });
    }
    if (mode === "entry") {
      const url = safeURL(trim(b.url, 2000));
      if (!url || !trim(b.title) || !trim(b.region) || !trim(b.source))
        return error("请填写标题、适用地区、来源和有效的原始网页链接。");
      const entry = entryFields(b, url);
      if (!entry) return error("日期格式无效。");
      if (
        entry.publishedAt &&
        Date.parse(entry.publishedAt) > Date.now() + 300000
      )
        return error("发布日期不能晚于当前时间。活动日期可另填。");
      entry.id = await hash(url);
      await run(
        db,
        "INSERT INTO portable_jr_entries VALUES(?,?,?,?) ON CONFLICT(owner,section,url) DO UPDATE SET data=excluded.data",
        owner,
        section,
        url,
        JSON.stringify(entry),
      );
      return json({ ok: true, entry });
    }
  }
  return error("未找到报告操作。", 404);
}

// A partner feed is configured only by the site administrator after agreeing storage/display rights.
async function licensedListings(env, section, now) {
  const url =
    section === "business" ? env.BUSINESS_FEED_URL : env.PROPERTY_FEED_URL;
  if (!url) return [];
  if (env.LISTINGS_STORAGE_APPROVED !== "yes")
    throw Error("尚未确认挂牌源存储和展示授权");
  const target = new URL(url);
  if (target.protocol !== "https:" || target.username || target.password)
    throw Error("挂牌源地址无效");
  const ac = new AbortController(),
    timer = setTimeout(() => ac.abort(), 10000);
  try {
    const headers = { Accept: "application/json" },
      token =
        section === "business"
          ? env.BUSINESS_FEED_TOKEN
          : env.PROPERTY_FEED_TOKEN;
    if (token) headers.Authorization = "Bearer " + token;
    const res = await fetch(target.href, {
      signal: ac.signal,
      headers,
      redirect: "manual",
    });
    if (!res.ok) throw Error("HTTP " + res.status);
    const reader = res.body.getReader(),
      decoder = new TextDecoder();
    let n = 0,
      raw = "";
    for (;;) {
      const part = await reader.read();
      if (part.done) break;
      if ((n += part.value.length) > 1500000) {
        await reader.cancel();
        throw Error("挂牌源超过读取上限");
      }
      raw += decoder.decode(part.value, { stream: true });
    }
    const list = JSON.parse(raw + decoder.decode()).items;
    if (!Array.isArray(list)) throw Error("挂牌源缺少 items 数组");
    const out = [];
    for (const input of list.slice(0, 250)) {
      if(!input || typeof input!=="object" || !/^https:\/\//i.test(String(input.url||"")) || !/(?:Z|[+-]\d\d:\d\d)$/i.test(String(input.checkedAt||""))) continue;
      const url = safeURL(input.url),
        checked = validDate(input.checkedAt);
      if (
        !url ||
        !trim(input.title) ||
        !trim(input.region) ||
        !trim(input.source) ||
        !checked ||
        Date.parse(checked) > now + 300000
      )
        continue;
      if (
        !/ipswich|布里斯班|伊普斯维奇|brisbane|moreton bay|logan|redland|lockyer valley|scenic rim|somerset/i.test(
          input.region + " " + (input.metro || ""),
        )
      )
        continue;
      const subject=String(input.type||"")+" "+String(input.title||"");
      if(section==="business" && !/\b(caf[eé]s?|restaurants?|takeaways?|bistro|food|dining|hospitality|bakery|pizzeria|sushi|kitchen|bar|pub|pizza|franchise restaurant)\b|餐饮|咖啡|饭店|餐厅|外卖|酒吧|烘焙|面包|奶茶|寿司/i.test(subject))continue;
      if(section==="property" && !/\b(commercial|industrial|retail|warehouse|offices?|duplex|rooming house|granny flat)\b|商业|工业|商铺|仓库|办公室|双拼|分租|附属住宅/i.test(subject))continue;
      const e = entryFields({ ...input, section }, url);
      if (!e || (e.publishedAt && Date.parse(e.publishedAt) > now + 300000))
        continue;
      if (!["挂牌中", "已撤下", "已成交", "待核实"].includes(e.status))
        e.status = "待核实";
      e.id = await hash(url);
      e.checkedAt = checked;
      e.retrievedAt = new Date(now).toISOString();
      e.manual = false;
      e.listingFeed = true;
      e.approval = e.approval ? "供应方说明：" + e.approval : "未知";
      out.push(e);
    }
    return out.sort(
      (a, b) =>
        Number(/ipswich|伊普斯维奇/i.test(b.region)) -
          Number(/ipswich|伊普斯维奇/i.test(a.region)) ||
        b.checkedAt.localeCompare(a.checkedAt),
    );
  } finally {
    clearTimeout(timer);
  }
}
