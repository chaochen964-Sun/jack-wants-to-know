import { NEWS_LOOKBACK_MS } from "./news-cadence.js";
export const qldNewsSource = [
  "昆州政府部长公告", "大布里斯班", "https://statements.qld.gov.au/"
];
const localName = /\b(?:Brisbane|Ipswich|Moreton Bay|City of Moreton Bay|Redlands?|Logan City|Logan Hospital|Loganlea|Springfield Central|North Lakes|Caboolture|Redcliffe|Petrie|Wynnum|Fortitude Valley|South Bank|Indooroopilly|Chermside)\b/i;

function textOf(input) {
  return String(input || "").replace(/<[^>]+>/g," ")
    .replace(/&(amp|#39|apos|quot|lt|gt|nbsp|rsquo|lsquo|ndash|mdash);/gi,(_,key)=>({
      amp:"&","#39":"'",apos:"'",quot:'"',lt:"<",gt:">",nbsp:" ",rsquo:"’",lsquo:"‘",ndash:"–",mdash:"—"
    })[key.toLowerCase()]).replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();
}
function published(value) {
  // On the Queensland site an offset-free wall time is AEST throughout the year.
  const stamp=String(value || "").trim();
  if(!/^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d+)?)?(?:Z|[+-]\d\d:\d\d)?$/i.test(stamp))return null;
  const parsed=Date.parse(/(?:Z|[+-]\d\d:\d\d)$/i.test(stamp)?stamp:stamp+"+10:00");
  return Number.isFinite(parsed)?parsed:null;
}
function cardExcerpts(html) {
  const rows = new Map();
  // These two adjacent paragraphs belong to the same news card. Never cross a card boundary.
  const cards = /<p\s+class=["']card-title["']\s*>\s*<a\s+href=["']\/statements\/(\d+)\/?["']\s*>[^<]*<\/a>\s*<\/p>\s*<p\s+class=["']card-text["']\s*>([^<]*)<\/p>/gi;
  for (const [, id, raw] of html.matchAll(cards)) {
    const excerpt = textOf(raw).replace(/(?:\.{3}|…)\s*$/, "…");
    if (excerpt) rows.set(id, excerpt);
  }
  return rows;
}
export function parseQldNews(html, now=Date.now()) {
  const excerpts=cardExcerpts(html);
  const found=new Map();let validArticles=0;
  for(const match of html.matchAll(/<script\b[^>]*\btype\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)){
    let node;
    try {node=JSON.parse(match[1]);} catch {continue;}
    for(const item of Array.isArray(node)?node:(node?.["@graph"]||[node])){
      if(![].concat(item?.["@type"]||[]).some(t=>t==="NewsArticle"||t==="Article"))continue;
      const link=item.mainEntityOfPage?.["@id"]||item.mainEntityOfPage||item.url;
      if(typeof link!=="string")continue;
      let u;
      try{u=new URL(link,qldNewsSource[2]);}catch{continue;}
      const id=u.pathname.match(/^\/statements\/(\d+)\/?$/i)?.[1];
      const title=textOf(item.headline||item.name),ms=published(item.datePublished);
      if(!id||u.origin!==new URL(qldNewsSource[2]).origin||u.username||u.password||!title||ms===null)continue;
      validArticles++;
      if(ms<now-NEWS_LOOKBACK_MS||ms>now)continue;
      const summary=textOf(item.description)||excerpts.get(id)||"";
      if(!localName.test(title+" "+summary))continue;
      const url=qldNewsSource[2]+"statements/"+id;
      found.set(url,{id:"qld-"+id,url,summaryTruncated:/(?:\.{3}|…)$/.test(summary)||summary.split(/\s+/).length>24,title:title.slice(0,320),summary:summary.split(/\s+/).slice(0,24).join(" "),
        source:qldNewsSource[0],region:qldNewsSource[1],section:"news",publishedAt:new Date(ms).toISOString(),
        eventDate:null,checkedAt:new Date(now).toISOString(),license:"CC BY 4.0",licenseURL:"https://www.qld.gov.au/legal/copyright",views:"原文表述代表发布公告的部长。原文版权属于 The State of Queensland，本站摘译。"});
    }
  }
  if(!validArticles)throw Error("昆州政府公告未提供可核验的文章、原文链接及发布时间");
  return [...found.values()].sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt)).slice(0,6);
}
export async function readQldNews(now=Date.now(),fetcher=fetch) {
  const response=await fetcher(qldNewsSource[2],{headers:{Accept:"text/html"},redirect:"manual",signal:AbortSignal.timeout(10000)});
  if(!response.ok||!response.body)throw Error("HTTP "+response.status);
  const reader=response.body.getReader(),decoder=new TextDecoder();let size=0,html="";
  for(;;){
    const {done,value}=await reader.read();
    if(done)break;
    if((size+=value.length)>1200000){await reader.cancel();throw Error("页面超出读取上限");}
    html+=decoder.decode(value,{stream:true});
  }
  return parseQldNews(html+decoder.decode(),now);
}
