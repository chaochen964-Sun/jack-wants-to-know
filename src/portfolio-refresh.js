import { heldMarketData, refreshHeldPrice } from "./markets.js";
import { refreshPortfolioReferences } from "./portfolio-reference.js";

const SCHEDULE = { time: "14:30", zone: "Australia/Brisbane" };
const messages = {
  never: "尚无持仓行情更新记录。", running: "正在核查持仓行情。", empty: "没有已录入且数量大于零的持仓。",
  done: "本轮持仓均有对应交易日的可用行情。", partial: "部分持仓仍有行情或时效缺口。", failed: "本轮未取得可用于当前持仓的行情。"
};
const counts = { total:0, covered:0, updated:0, missing:0, stale:0 };
const iso = value => value == null ? null : new Date(value).toISOString();
const dayAt = (date, zone) => new Intl.DateTimeFormat("en-CA",{timeZone:zone,year:"numeric",month:"2-digit",day:"2-digit"}).format(date);
const hhmm = (date, zone) => new Intl.DateTimeFormat("en-GB",{timeZone:zone,hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(date);
const closed = {
  US: new Set("2026-01-01 2026-01-19 2026-02-16 2026-04-03 2026-05-25 2026-06-19 2026-07-03 2026-09-07 2026-11-26 2026-12-25 2027-01-01 2027-01-18 2027-02-15 2027-03-26 2027-05-31 2027-06-18 2027-07-05 2027-09-06 2027-11-25 2027-12-24".split(" ")),
  AU: new Set("2026-01-01 2026-01-26 2026-04-03 2026-04-06 2026-06-08 2026-12-25 2026-12-28 2027-01-01 2027-01-26 2027-03-26 2027-03-29 2027-06-14 2027-12-27 2027-12-28".split(" "))
};
const early = { US:new Set(["2026-11-27","2026-12-24","2027-11-26"]), AU:new Set(["2026-12-24","2026-12-31","2027-12-24","2027-12-31"]) };
const prior = day => iso(Date.parse(day)-86400000).slice(0,10);
function tradingDay(day, market) {
  const weekday=new Date(day+"T12:00:00Z").getUTCDay();
  return weekday!==6 && weekday!==0 && !closed[market].has(day);
}
// Official calendars for 2026–27. Outside that interval the dated price stays explicitly unverified.
export function portfolioSession(now, australian) {
  const market=australian?"AU":"US", zone=australian?"Australia/Sydney":"America/New_York";
  const today=dayAt(now,zone), time=hhmm(now,zone);
  const publishedCalendar=today>="2026-01-01" && today<="2027-12-31";
  const end=australian?(early.AU.has(today)?"14:10":"16:11"):(early.US.has(today)?"13:00":"16:00");
  const open=tradingDay(today,market) && time>=(australian?"10:00":"09:30") && time<end;
  let completed=today;
  if(time<end || !tradingDay(today,market)) completed=prior(completed);
  while(!tradingDay(completed,market)) completed=prior(completed);
  return {today,completed,session:publishedCalendar?(open?"open":"closed"):"unknown",publishedCalendar};
}
function inspect(target, q, now) {
  const calendar=portfolioSession(now,target.symbol.endsWith(".AX"));
  if(!q || q.source!=="Twelve Data" || q.currency!==target.currency || q.price<=0 || !Number.isFinite(q.price) || q.tradeDate>calendar.today || q.tradeDate<target.lastEntry)
    return {state:"missing",tradeDate:null,source:null,quality:null,session:calendar.session,detail:"缺少日期和币种匹配的获准行情。"};
  const snapshot=q.quality!=="eod";
  const want=snapshot && calendar.session==="open"?calendar.today:calendar.completed;
  let stale=!calendar.publishedCalendar || q.tradeDate<want || (snapshot && calendar.session==="closed" && !Number.isFinite(q.close));
  if(snapshot && calendar.session==="open") {
    const age=now.getTime()-Date.parse(q.asOf);
    if(!Number.isFinite(age)||age<0||age>(q.quality==="delayed"?3600000:1200000))stale=true;
  }
  if(!snapshot && q.tradeDate>calendar.completed)
    return {state:"missing",tradeDate:null,source:null,quality:null,session:calendar.session,detail:"该交易日尚未完成，等待已收盘价格。"};
  return {state:stale?"stale":"cached",tradeDate:q.tradeDate,source:q.source,quality:q.quality,session:calendar.session,
    detail:!calendar.publishedCalendar?"该年度休市日历尚未核实。":stale?"已保存的行情早于本次估值所需时点。":q.quality==="eod"?"已完成交易日的价格。":"供应商常规时段快照。"};
}
export function positionQuoteStatus(position, q, now, lastEntry) {
  const info=inspect({...position,lastEntry},q,now);
  return {quoteSource:info.source,quoteState:info.state,quoteSession:info.session,quoteQuality:info.quality,quoteAsOf:info.source?(q.asOf||q.tradeDate):null};
}
async function init(db) {
  await db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS portable_mk_portfolio_run(id TEXT PRIMARY KEY, owner TEXT NOT NULL,day TEXT NOT NULL,trigger TEXT NOT NULL,started INTEGER NOT NULL,heartbeat INTEGER NOT NULL,finished INTEGER,status TEXT NOT NULL,receipt TEXT NOT NULL)"),
    db.prepare("CREATE UNIQUE INDEX IF NOT EXISTS mk_portfolio_day ON portable_mk_portfolio_run(owner,day) WHERE trigger='scheduled'"),
    db.prepare("CREATE UNIQUE INDEX IF NOT EXISTS mk_portfolio_busy ON portable_mk_portfolio_run(owner) WHERE status='running'"),
    db.prepare("CREATE INDEX IF NOT EXISTS mk_portfolio_owner ON portable_mk_portfolio_run(owner,started DESC)")
  ]);
}
function summary(row) {
  if(!row)return {status:"never",message:messages.never,lastAttempt:null,startedAt:null,finishedAt:null,trigger:null,...counts,rows:[]};
  const data=JSON.parse(row.receipt);
  return {...counts,rows:[],...data,status:row.status,message:data.message||messages[row.status],lastAttempt:iso(row.started),startedAt:iso(row.started),finishedAt:iso(row.finished),trigger:row.trigger};
}
async function recover(db,owner,time) {
  await db.prepare("UPDATE portable_mk_portfolio_run SET status='failed',finished=?,receipt=json_set(receipt,'$.message',?) WHERE owner=? AND status='running' AND heartbeat<?")
    .bind(time,"上次更新中断，先前成功行情仍保留。",owner,time-240000).run();
}
export async function portfolioRunStatus(env, owner, now=new Date()) {
  if(!owner) throw Error("需要已认证的持仓所有者。");
  const db=env.DB;
  const exists=await db.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name='portable_mk_portfolio_run'").first();
  if(!exists)return {...summary(null),lastSuccess:null,schedule:SCHEDULE,history:[]};
  const list=(await db.prepare("SELECT * FROM portable_mk_portfolio_run WHERE owner=? ORDER BY started DESC,id DESC LIMIT 12").bind(owner).all()).results;
  for(const row of list) {
    if(row.status==="running" && now.getTime()-row.heartbeat>240000){
      row.status="failed";
      row.receipt=JSON.stringify({...JSON.parse(row.receipt),message:"上次更新中断，已保留此前行情。"});
    }
  }
  const last=await db.prepare("SELECT MAX(finished) AS at FROM portable_mk_portfolio_run WHERE owner=? AND status='done'").bind(owner).first();
  return {...summary(list[0]),lastSuccess:iso(last?.at),schedule:SCHEDULE,history:list.map(row=>{
    const {startedAt,finishedAt,status,total,updated,covered,missing,stale,trigger}=summary(row);
    return {startedAt,finishedAt,status,total,updated,covered,missing,stale,trigger};
  })};
}
export async function tickPortfolio(env, options={}) {
  const owner=options.owner || env.OWNER_KEY || "jack", now=new Date(options.now ?? Date.now());
  const get=()=>portfolioRunStatus(env,owner,now);
  const day=dayAt(now,SCHEDULE.zone);
  if(!options.manual && hhmm(now,SCHEDULE.zone)<SCHEDULE.time) return {...await get(),skipped:true};
  const db=env.DB, started=now.getTime(), id=crypto.randomUUID();
  await init(db);
  await recover(db,owner,started);
  const previous=await get();
  if(previous.status==="running" || (options.manual && previous.lastAttempt && started-Date.parse(previous.lastAttempt)<300000))
    return {...previous,skipped:true};
  const trigger=options.manual?"manual":"scheduled";
  const claim=await db.prepare("INSERT OR IGNORE INTO portable_mk_portfolio_run(id,owner,day,trigger,started,heartbeat,status,receipt) SELECT ?,?,?,?,?,?,'running','{}' WHERE NOT EXISTS(SELECT 1 FROM portable_mk_portfolio_run WHERE owner=? AND started>=?)")
    .bind(id,owner,day,trigger,started,started,owner,started-(options.manual?300000:60000)).run();
  if(!claim.meta.changes)return {...await get(),skipped:true};
  const report={...counts,rows:[]};
  const wall=Date.now(), elapsed=()=>started+(Date.now()-wall);
  async function save(status) {
    const tick=elapsed();
    return (await db.prepare("UPDATE portable_mk_portfolio_run SET receipt=?,status=?,heartbeat=?,finished=? WHERE id=? AND owner=? AND status='running'")
      .bind(JSON.stringify(report),status,tick,status==="running"?null:tick,id,owner).run()).meta.changes===1;
  }
  try {
    const {targets,quotes}=await heldMarketData(env,owner);
    report.total=targets.length;
    for(const target of targets) {
      let q=quotes[target.symbol]?.quote, detail="", refreshed=false;
      if(!target.issue) {
        try { q=await refreshHeldPrice(env,owner,target); refreshed=true; }
        catch(error) { detail=error.clientStatus?error.message:"供应商未返回可核验行情。"; }
      } else detail=target.issue;
      const info=inspect(target,q,now);
      if(info.state==="cached" && refreshed)info.state="updated";
      if(detail)info.detail=detail+(info.source?" 已保留上次可读行情。":"");
      report.rows.push({symbol:target.symbol,currency:target.currency,exchange:target.exchange||q?.exchange||null,checkedAt:iso(elapsed()),...info});
      if(info.state==="missing")report.missing++;
      else if(info.state==="stale")report.stale++;
      else {report.covered++; if(info.state==="updated")report.updated++;}
      if(!(await save("running"))) return {...await get(),skipped:true};
    }
    try {
      await refreshPortfolioReferences(db, owner, targets, now);
    } catch {
      // IEX is supplementary. A publisher outage must preserve the primary valuation receipt.
    }
    await save(!report.total?"empty":!report.covered&&!report.stale?"failed":report.missing||report.stale||report.updated<report.total?"partial":"done");
  } catch {
    report.message="本轮持仓行情更新中断，已完成部分及上一份行情仍保留。";
    await save("failed");
  }
  return get();
}
