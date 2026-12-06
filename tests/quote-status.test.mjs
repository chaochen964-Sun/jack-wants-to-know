import test from "node:test";
import assert from "node:assert/strict";
import {openDB} from "../scripts/db.mjs";
import {marketsApi} from "../src/markets.js";
import {quoteSummary,candles,watchNote} from "../public/quote-view.js";
function setup(t,settings={}){
 const db=openDB(":memory:"),env={DB:db,...settings};
 t.after(()=>db.close());
 async function call(path,data){
  const u="/api/markets/"+path,req=new Request("https://private.invalid"+u,data===undefined?{}:{method:"POST",body:JSON.stringify(data)});
  const r=await marketsApi(req,env,u,"tester");return {s:r.status,b:await r.json()};
 }
 return {db,env,call,item:async(symbol="AAPL")=>(await call("stock/"+symbol)).b.item};
}
const quote={symbol:"AAPL",name:"Apple Inc.",mic_code:"XNAS",currency:"USD",datetime:"2025-07-10",open:"117",close:"119",high:"122",low:"115",previous_close:"118",volume:"2800",is_market_open:false,last_quote_at:1752177600};
const permitted={TWELVE_DATA_API_KEY:"fixture",MARKET_STORAGE_APPROVED:"yes"};
test("未请求、无授权、在途、陈旧锁、旧失败记录分别可辨",async t=>{
 const {db,env,call,item}=setup(t);const noFetch=t.mock.method(globalThis,"fetch",()=>{throw Error("unexpected");});
 assert.equal((await item()).quotePermission,"missing_key");
 assert.equal((await call("history-refresh",{symbol:"AAPL"})).s,409);
 Object.assign(env,permitted,{MARKET_US_MODE:"delayed"});
 assert.equal((await item()).quoteAttempt.state,"never");assert.equal((await item()).historyPermission,"not_entitled");
 db.prepare("INSERT INTO portable_mk_quote(owner,symbol,lastAttempt,reason) VALUES(?,?,?,?)").bind("tester","AAPL",Date.now(),JSON.stringify({version:1,state:"running",finishedAt:null})).run();
 assert.equal(quoteSummary(await item()),"正在更新");
 db.prepare("UPDATE portable_mk_quote SET lastAttempt=?").bind(Date.now()-90000).run();
 assert.equal((await item()).quoteAttempt.state,"interrupted");
 db.prepare("UPDATE portable_mk_quote SET reason='旧服务故障'").run();
 const old=await item();assert.equal(old.quoteAttempt.state,"failed");assert.equal(old.quoteAttempt.finishedAt,null);assert.equal(old.quote,null);
 assert.equal(noFetch.mock.calls.length,0);assert.match(watchNote(null,true),/失败/);
});
test("供应商限流、站内防重、真实错误时间、旧快照保护及许可撤回",async t=>{
 const {db,call,item,env}=setup(t,{...permitted,MARKET_US_MODE:"delayed"});let b={status:"error",code:429};
 const f=t.mock.method(globalThis,"fetch",async()=>Response.json(b));
 assert.equal((await call("refresh",{symbol:"AAPL"})).s,502);
 const first=await item();assert.equal(first.quoteAttempt.code,"provider_rate_limited");assert.ok(first.quoteAttempt.finishedAt);assert.match(quoteSummary(first),/限流/);
 assert.equal((await call("refresh",{symbol:"AAPL"})).s,429);assert.equal((await item()).quoteAttempt.finishedAt,first.quoteAttempt.finishedAt);assert.equal(f.mock.calls.length,1);
 db.prepare("UPDATE portable_mk_quote SET lastAttempt=0").run();b=quote;
 assert.equal((await call("refresh",{symbol:"AAPL"})).s,200);
 db.prepare("UPDATE portable_mk_quote SET lastAttempt=0").run();b={...quote,datetime:"2025-07-09",close:"118"};
 assert.equal((await call("refresh",{symbol:"AAPL"})).s,200);assert.equal((await item()).quote.price,119);assert.equal((await item()).quoteAttempt.result,"older");
 db.prepare("UPDATE portable_mk_quote SET lastAttempt=0").run();b={code:403,status:"error"};await call("refresh",{symbol:"AAPL"});
 const cached=await item();assert.match(quoteSummary(cached),/拒绝访问.*已存/);assert.equal(cached.quote.tradeDate,"2025-07-10");
 env.MARKET_STORAGE_APPROVED="no";assert.equal((await item()).quote,null);
});
test("独立澳股日线授权纳入悉尼已收市当日，保留原始价、零量和未知量，网页读取不调用供应商",async t=>{
 t.mock.timers.enable({apis:["Date"],now:new Date("2026-11-17T05:40:00Z")}); // Sydney 16:40; Brisbane 15:40.
 const {env,call,item}=setup(t,{...permitted,MARKET_ASX_HISTORY_APPROVED:"yes"});
 const symbol="BHP.AX",meta={symbol:"BHP",currency:"AUD",mic_code:"XASX"};
 const dates=["2026-11-03","2026-11-04","2026-11-05","2026-11-06","2026-11-09","2026-11-10","2026-11-11","2026-11-12","2026-11-13","2026-11-16","2026-11-17"];
 const bars=dates.map((date,j)=>({datetime:date,open:41,high:43,low:40,close:42,volume:j===9?null:j===10?"0":"123"})).reverse();
 const fetchMock=t.mock.method(globalThis,"fetch",async url=>{
   const u=new URL(url);assert.equal(u.hostname,"api.twelvedata.com");assert.equal(u.searchParams.get("mic_code"),"XASX");
   if(u.pathname==="/eod")return Response.json({...meta,datetime:dates.at(-1),close:"42"});
   assert.equal(u.pathname,"/time_series");assert.equal(u.searchParams.get("end_date"),"2026-11-17 23:59:59");assert.equal(u.searchParams.get("adjust"),"none");
   return Response.json({meta,values:bars});
 });
 assert.equal((await call("history-refresh",{symbol})).s,200);
 const result=await item(symbol);assert.equal(result.quotePermission,"not_entitled");assert.equal(result.quote.quality,"eod");assert.equal(result.quote.asOf,null);assert.equal(result.quote.open,41);assert.equal(result.quote.tradeDate,dates.at(-1));
 assert.equal(result.history.bars.length,10);assert.equal(result.history.bars.at(-1).volume,0);assert.equal(result.history.bars.at(-2).volume,null);assert.match(candles(result,String),/2026-11-17/);assert.equal(fetchMock.mock.calls.length,2);
 env.MARKET_ASX_HISTORY_APPROVED="no";const hidden=await item(symbol);assert.equal(hidden.history,null);assert.equal(hidden.quote,null);assert.equal((await call("history-refresh",{symbol})).s,409);assert.equal(fetchMock.mock.calls.length,2);
});
