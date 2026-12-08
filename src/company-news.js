import { getState, setState, json } from "./core.js";
import { collectCompanyNews } from "./company-news-source.js";

const zone = "Australia/Brisbane", retention = 14 * 86400000;
async function init(db) {
  await db.prepare("CREATE TABLE IF NOT EXISTS portable_mk_company_news(owner TEXT PRIMARY KEY,token TEXT,started INTEGER NOT NULL,day TEXT,state TEXT NOT NULL,success TEXT,items TEXT NOT NULL,message TEXT NOT NULL)").run();
}
const scheduleTime = async (db,owner) => (await getState(db,owner,"company-news-hour")) || "07:00";
const local = ms => new Date(ms + 10 * 3600000).toISOString();
function articleURL(raw) {
  try {
    const u = new URL(raw);
    if(u.protocol !== "https:" || u.username || u.password) return "";
    u.hash = "";
    for(const k of [...u.searchParams.keys()]) if(/^utm_|^fbclid$|^gclid$/i.test(k))u.searchParams.delete(k);
    return u.href;
  } catch {return "";}
}
export function currentCompanyPublication(stamp, precision, now = Date.now()) {
  if (typeof stamp !== "string" || !["time","date"].includes(precision)) return false;
  const time = Date.parse(stamp);
  if (!Number.isFinite(time) || time < now-retention) return false;
  if (precision === "time") return time <= now+60000 && /(Z|[+-]\d\d:\d\d)$/i.test(stamp);
  return /^\d{4}-\d\d-\d\d$/.test(stamp) && new Date(time).toISOString().slice(0,10)===stamp && stamp<=local(now).slice(0,10);
}
function publicItems(rows, watch, now) {
  const allowed = new Set(watch.map(i=>i.symbol));
  const output = [], byUrl = new Map(), byTitle = new Map();
  for (const row of rows) {
    const url = articleURL(row.url);
    const title = String(row.title || "").trim(), summary = String(row.summary || "").trim();
    const symbols = [...new Set((row.symbols||[]).filter(s=>allowed.has(s)))];
    if (!url || !symbols.length || !/\p{Script=Han}/u.test(title) || (summary && !/\p{Script=Han}/u.test(summary))) continue;
    const precision = row.precision || ({day:"date",instant:"time"})[row.datePrecision];
    let publishedAt = String(row.publishedAt || "");
    if (precision==="date") publishedAt=publishedAt.slice(0,10);
    if (!currentCompanyPublication(publishedAt,precision,now)) continue;
    if (precision==="time") publishedAt=new Date(publishedAt).toISOString();
    const key = publishedAt.slice(0,10) + "|" + title.replace(/[\s\p{P}]/gu,"").toLowerCase();
    const duplicate = byUrl.get(url) || byTitle.get(key);
    if (duplicate) {
      duplicate.symbols=[...new Set([...duplicate.symbols,...symbols])];
      continue;
    }
    const article={id:row.id || url,url,title,summary,symbols,source:row.publisher||row.source||new URL(url).hostname,
      publishedAt,precision,category:row.category||"公司动态",translation:row.translation||"",
      originalTitle:row.originalTitle||"",originalSummary:row.originalSummary||""};
    byUrl.set(url,article);byTitle.set(key,article);output.push(article);
  }
  return output.sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt)).slice(0,160);
}
async function view(env,owner,watch,time,now) {
  const row=await env.DB.prepare("SELECT * FROM portable_mk_company_news WHERE owner=?").bind(owner).first();
  const interrupted=row?.state==="working" && now-row.started>5*60000;
  return {symbols:watch.map(({symbol,name})=>({symbol,name})),schedule:{time,zone},
    lastSuccess:row?.success||null,lastAttempt:row?new Date(row.started).toISOString():null,
    status:interrupted?"failed":row?.state||"idle",message:interrupted?"上次更新中断，可手动重试。":row?.message||"",
    items:publicItems(JSON.parse(row?.items||"[]"),watch,now)};
}
export async function updateCompanyNews(env,owner,watch,{scheduled=false,now=Date.now(),collect=collectCompanyNews}={}) {
  const db=env.DB;
  await init(db);
  const time=await scheduleTime(db,owner),stamp=local(now),day=stamp.slice(0,10);
  const state=()=>view(env,owner,watch,time,now);
  if(!watch.length) return {...await state(),message:"添加关注的公司后即可更新新闻。"};
  if(scheduled && stamp.slice(11,16)<time) return {skipped:true};
  const token=crypto.randomUUID();
  const claim=await db.prepare("INSERT INTO portable_mk_company_news(owner,token,started,day,state,items,message) VALUES(?,?,?,?,'working','[]','') "+
    "ON CONFLICT(owner) DO UPDATE SET token=excluded.token,started=excluded.started,day=COALESCE(excluded.day,portable_mk_company_news.day),state='working',message='' "+
    "WHERE (portable_mk_company_news.state!='working' OR portable_mk_company_news.started<=?) AND portable_mk_company_news.started<=? "+
    "AND (?=0 OR COALESCE(portable_mk_company_news.day,'')!=?)").bind(owner,token,now,scheduled?day:null,now-5*60000,now-60000,scheduled?1:0,day).run();
  if(!claim.meta.changes) {
    if(scheduled)return {skipped:true};
    const saved=await state();
    if(saved.status!=="working") saved.message=[saved.message,"刚刚已检查过，一分钟后可以再更新。"].filter(Boolean).join(" ");
    return saved;
  }
  try {
    const old=await state();
    const feeds=await collect(env,watch.map(({symbol,name,exchange})=>({symbol,name,exchange})),{now,owner});
    if(feeds.status==="failed")throw Error((feeds.warnings||[]).join("；") || "公司新闻来源暂时不可用。");
    const collected=publicItems(feeds.items||[],watch,now);
    if(feeds.items?.length && !collected.length)throw Error("没有可以核实发布日期、来源及中文译文的新报道。");
    const items=publicItems([...collected,...old.items],watch,now);
    const warnings=(feeds.warnings||[]).filter(Boolean);
    const message=[collected.length?"":"此次未发现新的已核实报道。",warnings.length?"部分来源暂未取得可核实的中文报道。":""].filter(Boolean).join(" ");
    await db.prepare("UPDATE portable_mk_company_news SET state='done',success=?,items=?,message=? WHERE owner=? AND token=?")
      .bind(new Date().toISOString(),JSON.stringify(items),message,owner,token).run();
  } catch(e) {
    await db.prepare("UPDATE portable_mk_company_news SET state='failed',message=? WHERE owner=? AND token=?").bind(
      (/\p{Script=Han}/u.test(e.message||"")?e.message:"此次更新未完成，可稍后重试。").slice(0,600),owner,token).run();
  }
  return state();
}
export async function companyNewsApi(req,env,owner,watch) {
  await init(env.DB);
  if(req.method==="GET") {
    const time=await scheduleTime(env.DB,owner);
    if(new URL(req.url).searchParams.has("schedule"))return json({time,zone});
    return json(await view(env,owner,watch,time,Date.now()));
  }
  const b=await req.json();
  if(b?.action==="schedule" && /^(?:[01]\d|2[0-3]):00$/.test(b.time)) {
    await setState(env.DB,owner,"company-news-hour",b.time);
    return json({time:b.time,zone});
  }
  if(b?.action!=="refresh")return json({error:"请选择更新新闻，或填写每天更新的整点时间。"},400);
  return json(await updateCompanyNews(env,owner,watch));
}
