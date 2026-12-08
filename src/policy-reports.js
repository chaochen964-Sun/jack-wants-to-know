import { migrationSources, readMigrationPriorities } from "./policy-migration.js";
import { councilSources, readBrisbanePolicy, readIpswichPolicy } from "./policy-councils.js";

export const planningURL = "https://immi.homeaffairs.gov.au/what-we-do/migration-program-planning-levels";
const planSource = "澳洲内政部 · 永久移民计划";
export const policySources = [...migrationSources, ...councilSources, [planSource, "澳洲全国", planningURL]];
export const policySchema = "CREATE TABLE IF NOT EXISTS portable_jr_policy_editions(owner TEXT NOT NULL,reportId TEXT PRIMARY KEY,refs TEXT NOT NULL)";
export const policyDaySchema = "CREATE TABLE IF NOT EXISTS portable_jr_policy_days(owner TEXT,date TEXT,state TEXT,PRIMARY KEY(owner,date))";
export const verifiedEdition = "EXISTS(SELECT 1 FROM portable_jr_policy_editions p WHERE p.owner=r.owner AND p.reportId=r.id)";
const dayMs=86400000;
const localDay=ms=>new Date(ms+10*3600000).toISOString().slice(0,10);
const eventId=item=>JSON.stringify([item.policyKey,item.policyRevision]);

export async function currentPolicy(db,owner,coverage=[]) {
  const row=await db.prepare("SELECT p.refs FROM portable_jr_policy_editions p JOIN portable_jr_reports r ON r.id=p.reportId AND r.owner=p.owner WHERE r.owner=? AND r.kind='daily' ORDER BY r.date DESC,r.version DESC LIMIT 1").bind(owner).first();
  const groups=new Map(coverage.map(c=>[c.source,c]));
  return JSON.parse(row?.refs || "[]").map(item=>{
    const check=groups.get(item.policyGroup);
    if(check?.status==="failed") return {...item,sourceStale:true,checkStatus:"failed"};
    if(check?.status==="ok" && check.checkedAt>=item.checkedAt) return {...item,checkedAt:check.checkedAt};
    return item;
  });
}

// Discovery and wording changes alone do not date an event. A confirmed change of
// legal status can also be established between two readings when no date is printed.
export function materialPolicyChange(item, previous, today) {
  if (/提案|征求意见|草案|拟议|待生效/.test(item.status) || item.status==="已通过" ||
      (previous?.policyRevision===item.policyRevision && previous.status===item.status)) return false;
  const dates=[item.eventDate,item.publishedAt,...(/已生效|现行/.test(item.status)?[item.effectiveDate]:[])]
    .filter(Boolean).map(s=>s.slice(0,10)).filter(s=>/^\d{4}-\d{2}-\d{2}$/.test(s) && s<=today);
  const lastDate=dates.sort().at(-1);
  if(!previous) return lastDate===today;
  const priorDay=localDay(Date.parse(previous.checkedAt));
  if(lastDate) return lastDate>=priorDay;
  return previous.status!==item.status && /已生效|已废止/.test(item.status);
}

export async function dailyPolicy(db,owner,started,readPlan,checks=[
  [migrationSources[0][0],readMigrationPriorities],["布里斯班市议会",readBrisbanePolicy],
  ["Ipswich 市议会",readIpswichPolicy],[planSource,readPlan],
]) {
  const previous=await currentPolicy(db,owner);
  const priorByKey=new Map(previous.map(i=>[i.policyKey,i]));
  const today=localDay(Date.parse(started));
  const {results:history}=await db.prepare("SELECT r.date,r.items FROM portable_jr_reports r WHERE r.owner=? AND r.section='policy' AND r.kind='daily' AND r.count>0 AND "+verifiedEdition+" ORDER BY r.date,r.version").bind(owner).all();
  const seen=new Set(), events=new Map();
  for(const row of history) for(const i of JSON.parse(row.items)){
    seen.add(eventId(i));
    if(row.date===today) events.set(eventId(i),i);
  }
  const refs=[], coverage=[], issues=[];
  let newCount=0;
  const results=await Promise.allSettled(checks.map(async ([,read])=>{
    const rows=[].concat(await read(started));
    if(!rows.length || rows.some(i=>!i?.policyKey || !i.policyRevision || !i.status || !i.url))
      throw Error("未取得可核实的政策记录");
    return rows;
  }));
  for(const [n,result] of results.entries()){
    const source=checks[n][0];
    if(result.status==="rejected"){
      const reason=String(result.reason?.message||"来源读取失败").slice(0,300);
      issues.push(source+" · "+reason);
      coverage.push({source,status:"failed",count:0,checkedAt:started,reason});
      const prior=previous.filter(i=>i.policyGroup===source);
      const historyOnly=prior.length?prior:(result.reason?.verifiedReferences||[]).map(i=>({...i,policyGroup:source,historicalOnly:true}));
      refs.push(...historyOnly.map(i=>({...i,sourceStale:true,checkStatus:"failed"})));
      continue;
    }
    const note=[...new Set(result.value.map(i=>i.sourceCheckNote).filter(Boolean))].join("；");
    coverage.push({source,status:"ok",count:result.value.length,checkedAt:started,...(note?{note}:{})});
    for(const item of result.value){
      refs.push({...item,policyGroup:source});
      const key=eventId(item);
      if(!seen.has(key) && materialPolicyChange(item,priorByKey.get(item.policyKey),today)){
        const digest=new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(key)));
        const id=Array.from(digest.slice(0,12),b=>b.toString(16).padStart(2,"0")).join("");
        seen.add(key); events.set(key,{...item,id}); newCount++;
      }
    }
  }
  if(coverage.every(c=>c.status==="failed")) throw Object.assign(Error(issues.join("；")),{coverage});
  return {items:[...events.values()],refs,coverage,issues,message:issues.length?"部分来源失败，"+issues.join("；"):
    newCount?"已核实 "+newCount+" 条实质更新。":"已核实无新变化。"};
}

export async function weeklyPolicy(db,owner,now) {
  const start=localDay(now-6*dayMs), end=localDay(now);
  const {results}=await db.prepare("SELECT r.date,r.issues,r.items FROM portable_jr_reports r WHERE r.owner=? AND r.section='policy' AND r.kind='daily' AND r.date BETWEEN ? AND ? AND "+verifiedEdition+" ORDER BY r.date DESC,r.version DESC")
    .bind(owner,start,end).all();
  const {results:attempts}=await db.prepare("SELECT date,state FROM portable_jr_policy_days WHERE owner=? AND date BETWEEN ? AND ? ORDER BY date").bind(owner,start,end).all();
  if(!results.length) throw Error(attempts.length?"本周尚无成功核实的政策日报，已尝试的日期全部来源失败。":"本周尚无按现行来源校验的政策日报");
  const dates=new Set(),events=new Map(),issues=[];
  const latest=new Map(attempts.map(a=>[a.date,a.state]));
  for(const row of results) {
    if(dates.has(row.date)) continue;
    dates.add(row.date);
    if(!latest.has(row.date) && JSON.parse(row.issues).length) latest.set(row.date,"partial");
    for(const item of JSON.parse(row.items)) events.set(eventId(item),item);
  }
  for(const [date,state] of latest) {
    if(state==="failed") issues.push(date+" 全部来源失败");
    if(state==="partial") issues.push(date+" 部分来源失败");
  }
  if(dates.size<7) issues.push("滚动七日中有 "+dates.size+" 天已按现行来源核查。");
  return {items:[...events.values()],refs:[],issues,coverage:[],message:issues.join("；")||(events.size?"已汇总本周实质更新。":"已核实无新变化。")};
}

export function samePolicyEdition(prior, result) {
  if(!prior?.policyVerified || prior.issues!==JSON.stringify(result.issues)) return false;
  const compare=data=>JSON.stringify(data,(key,val)=>key==="checkedAt"?undefined:val);
  return compare(JSON.parse(prior.items))===compare(result.items) && compare(JSON.parse(prior.policyRefs||"[]"))===compare(result.refs);
}
