import test from "node:test";
import assert from "node:assert/strict";
import {openDB} from "../scripts/db.mjs";
import {marketsApi,tickPortfolio,portfolioRunStatus} from "../src/markets.js";
import {portfolioSession} from "../src/portfolio-refresh.js";

const when=new Date("2026-11-18T04:30:00Z");
async function fixture(t,options={}) {
  t.mock.timers.enable({apis:["Date"],now:when});
  const db=openDB(":memory:"), env={DB:db,OWNER_KEY:"fixture",...options};
  t.after(()=>db.close());
  async function api(route,body,owner="fixture") {
    const path="/api/markets/"+route;
    return marketsApi(new Request("https://example.invalid"+path,body===undefined?{}:{method:"POST",body:JSON.stringify(body)}),env,path,owner);
  }
  await api("watchlist");
  const entries=[["a","QQQ",3],["b","QQQ",4],["a","BHP.AX",1],["a","AAPL",0],["gone","AMD",4]].map(([account,symbol,quantity],i)=>({
    account,symbol,quantity,price:2,fee:0,kind:"opening",date:"2026-10-01",sequence:i,currency:symbol.endsWith(".AX")?"AUD":"USD"
  }));
  const book=JSON.stringify({watch:[],accounts:[{id:"a",alias:"hidden-one"},{id:"b",alias:"hidden-two"}],entries,events:[],historyReports:[{note:"private-old-record"}]});
  db.prepare("INSERT INTO portable_mk_book VALUES(?,1,?)").bind("fixture",book).run();
  return {env,db,api,book};
}
test("due at 14:30 Brisbane, no entitlement or inferred positions, manual dedup and owner receipts",async t=>{
  const {env,db,api,book}=await fixture(t);
  const noFetch=t.mock.method(globalThis,"fetch",()=>{throw Error("must not fetch");});
  assert.equal((await tickPortfolio(env,{now:new Date(when.getTime()-60000)})).status,"never");
  const r=await tickPortfolio(env);
  assert.equal(r.status,"failed");assert.equal(r.missing,2);assert.equal(r.total,2);
  assert.deepEqual(r.rows.map(x=>x.symbol).sort(),["BHP.AX","QQQ"]);
  assert.equal(noFetch.mock.calls.length,0);
  assert.doesNotMatch(JSON.stringify(r),/hidden-|private-old-record|quantity|basis/);
  assert.equal((await tickPortfolio(env)).skipped,true);
  assert.equal((await (await api("portfolio-refresh",{})).json()).skipped,true);
  assert.equal((await portfolioRunStatus(env,"other")).status,"never");
  assert.equal(db.prepare("SELECT data FROM portable_mk_book WHERE owner='fixture'").first().data,book);
  assert.equal((await api("portfolio-refresh",{owner:"other"})).status,400);
});
test("off-watchlist identity resolves once; stale/source failure retain EOD; acquisition terms and quantities never leave the site",async t=>{
  const {env,db,api}=await fixture(t,{TWELVE_DATA_API_KEY:"test",MARKET_STORAGE_APPROVED:"yes",MARKET_US_MODE:"eod",MARKET_ASX_MODE:"eod"});
  let fail=false;
  const fetch=t.mock.method(globalThis,"fetch",async url=>{
    const u=new URL(url), s=u.searchParams.get("symbol");
    assert.equal(u.hostname,"api.twelvedata.com");assert.match(s,/^(QQQ|BHP)$/);
    if(fail)return Response.json({code:429,status:"error"});
    if(u.pathname==="/symbol_search")return Response.json({data:[{symbol:"QQQ",country:"United States",currency:"USD",mic_code:"XNGS"}]});
    assert.equal(u.pathname,"/eod");
    return Response.json({symbol:s,currency:s==="QQQ"?"USD":"AUD",mic_code:s==="QQQ"?"XNGS":"XASX",datetime:"2026-11-17",close:8});
  });
  const r=await tickPortfolio(env); assert.equal(r.status,"done");assert.equal(r.updated,2);assert.equal(fetch.mock.calls.length,3);
  assert.ok(r.rows.every(row=>row.tradeDate==="2026-11-17" && row.source==="Twelve Data"));
  const p=await (await api("portfolio")).json();
  assert.deepEqual(p.positions.filter(row=>row.symbol==="QQQ").map(x=>x.marketValue),[24,32]);
  assert.equal(p.refresh.lastSuccess,r.finishedAt);
  fail=true;t.mock.timers.setTime(Date.parse("2026-11-19T04:30:00Z"));
  const old=await tickPortfolio(env); assert.equal(old.stale,2);assert.equal(old.history.length,2);assert.equal(old.lastSuccess,r.finishedAt);
  assert.ok(old.rows.every(row=>row.state==="stale" && row.tradeDate==="2026-11-17"));
  env.MARKET_STORAGE_APPROVED="no";
  const revoked=await (await api("portfolio")).json();
  assert.ok(revoked.positions.filter(row=>row.quantity>0).every(row=>row.marketValue===null));
  assert.equal(db.prepare("SELECT count(*) AS c FROM portable_mk_portfolio_run").first().c,2);
});
test("只读持仓回执和未到期检查不会建表或写入",async t=>{
  const db=openDB(":memory:"), env={DB:db,OWNER_KEY:"test"};
  t.after(()=>db.close());
  const path="/api/markets/portfolio-refresh";
  const response=await marketsApi(new Request("https://example.invalid"+path),env,path,"test");
  assert.equal((await response.json()).status,"never");
  assert.equal((await tickPortfolio(env,{now:"2026-11-18T04:26:00Z"})).skipped,true);
  assert.equal(db.prepare("SELECT count(*) n FROM sqlite_master WHERE type='table'").first().n,0);
});
test("weekends, DST, exchange holidays and half-day cutoffs",()=>{
  const us=date=>portfolioSession(new Date(date),false),au=date=>portfolioSession(new Date(date),true);
  assert.equal(us("2026-11-26T23:00Z").completed,"2026-11-25");
  assert.equal(us("2026-11-27T18:01Z").completed,"2026-11-27");
  assert.equal(us("2026-06-17T19:59Z").session,"open");
  assert.equal(au("2026-12-24T03:11Z").completed,"2026-12-24");
  assert.equal(au("2026-12-28T06:00Z").completed,"2026-12-24");
  assert.equal(au("2026-11-18T04:30Z").session,"open");
  assert.equal(us("2029-01-02T22:00Z").session,"unknown");
});
