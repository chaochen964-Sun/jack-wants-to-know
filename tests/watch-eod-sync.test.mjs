import test from "node:test";
import assert from "node:assert/strict";
import { openDB } from "../scripts/db.mjs";
import { marketsApi, tickWatchEod } from "../src/markets.js";
import { licensedEodBar } from "../src/watch-eod.js";

const us={symbol:"EXM",name:"示例",exchange:"NYSE",currency:"USD"};
const au={symbol:"XMP.AX",name:"示例澳股",exchange:"ASX",currency:"AUD"};
const manifest={v:1,source:"IEX",asOf:"2026-11-17",generatedAt:"2026-11-17T23:30:00Z"};
async function setup(t,watch,options={}) {
  t.mock.timers.enable({apis:["Date"],now:new Date("2026-11-18T08:29:00Z")});
  const db=openDB(":memory:"),env={DB:db,OWNER_KEY:"fixture",...options};
  t.after(()=>db.close());
  const route="/api/markets/watch-eod";
  const req=(body,owner="fixture")=>marketsApi(new Request("https://example.invalid"+route,
    body===undefined?{}:{method:"POST",body:JSON.stringify(body)}),env,route,owner);
  await req();
  db.prepare("INSERT INTO portable_mk_book VALUES(?,1,?)").bind("fixture",JSON.stringify({watch})).run();
  return {db,env,req};
}
test("实际名单只读，布里斯班每日触发一次，失败保留旧日线和成功时间",async t=>{
  const {env,req}=await setup(t,[us,au]);
  let fail=false;
  const net=t.mock.method(globalThis,"fetch",async url=>{
    if(fail) throw Error("offline");
    if(url.endsWith("manifest.json")) return Response.json(manifest);
    assert.ok(url.endsWith("/s/EXM.json"));
    return Response.json({...manifest,coverage:"ok",symbol:us.symbol,bars:[[20261117,20,22,18,21,100]]});
  });
  let view=await (await req()).json();
  assert.equal(view.items.length,2);
  assert.deepEqual(view.items.map(i=>i.symbol),["EXM","XMP.AX"]);
  assert.ok(view.items.every(i=>!i.eod));assert.equal(net.mock.calls.length,0);
  await tickWatchEod(env);assert.equal(net.mock.calls.length,0);
  t.mock.timers.tick(60000);
  await Promise.all([tickWatchEod(env),tickWatchEod(env)]);
  await tickWatchEod(env);await req({});
  assert.equal(net.mock.calls.length,2);
  view=await (await req()).json();
  assert.deepEqual([view.items[0].eod.high,view.items[0].eod.low,view.items[0].eod.close],[22,18,21]);
  assert.equal(view.items[0].expectedDate,manifest.asOf);assert.equal(view.items[0].stale,false);
  assert.equal(view.items[1].expectedDate,"2026-11-18");assert.match(view.items[1].reason,/ASX/);
  assert.equal((await (await req(undefined,"other")).json()).items.some(i=>i.eod),false);
  assert.equal((await req({symbol:"EXM"})).status,400);
  const success=view.lastSuccess;
  t.mock.timers.tick(86400000);fail=true;
  await tickWatchEod(env);
  view=await (await req()).json();
  assert.equal(view.lastSuccess,success);assert.equal(view.items[0].stale,true);
  assert.equal(view.items[0].eod.date,manifest.asOf);assert.match(view.issue,/IEX/);
});
test("上午手动更新不阻止晚间自动获取澳股收盘，只有日终授权时不请求历史",async t=>{
  const {env,req}=await setup(t,[au],{MARKET_STORAGE_APPROVED:"yes",TWELVE_DATA_API_KEY:"fixture",MARKET_ASX_MODE:"eod"});
  t.mock.timers.setTime(Date.parse("2026-11-17T21:20:00Z"));
  let date="2026-11-17";
  const net=t.mock.method(globalThis,"fetch",async url=>{
    const u=new URL(url);assert.equal(u.pathname,"/eod");assert.equal(u.searchParams.get("symbol"),"XMP");
    return Response.json({symbol:"XMP",currency:"AUD",mic_code:"XASX",close:12,datetime:date});
  });
  let view=await (await req({})).json();
  assert.deepEqual([view.items[0].eod.date,view.items[0].eod.high,view.items[0].eod.close],[date,null,12]);
  date="2026-11-18";t.mock.timers.setTime(Date.parse(date+"T08:30:00Z"));
  await tickWatchEod(env);
  view=await (await req()).json();
  assert.equal(net.mock.calls.length,2);assert.equal(view.items[0].eod.date,date);assert.equal(view.items[0].stale,false);
  t.mock.timers.tick(180001);await req({});
  assert.equal(net.mock.calls.length,2);
  env.MARKET_STORAGE_APPROVED="no";
  assert.equal((await (await req()).json()).items[0].eod,null);
});
test("延迟或盘中快照即使附收盘字段也不能当成日线",()=>{
  const q={source:"Twelve Data",quality:"delayed",close:32,tradeDate:"2026-11-17"};
  assert.equal(licensedEodBar(q),null);assert.equal(licensedEodBar({...q,quality:"realtime"}),null);
});
test("EODHD 实际绑定澳交所代码，已成功交易日手动重试不再扣额度，密钥撤销后隐藏",async t=>{
  const {env,req}=await setup(t,[au],{EODHD_API_KEY:"fixture-key"});
  const net=t.mock.method(globalThis,"fetch",async url=>{
    const path=new URL(url).pathname;
    if(path==="/api/search/XMP") return Response.json([{Code:"XMP",Exchange:"AU",Currency:"AUD"}]);
    assert.equal(path,"/api/eod/XMP.AU");
    return Response.json([{date:"2026-11-18",open:12,high:14,low:10,close:13}]);
  });
  let view=await (await req({})).json();
  assert.equal(view.items[0].eod.source,"EODHD");assert.equal(view.items[0].eod.close,13);
  assert.equal(view.items[0].eod.high,14);assert.equal(view.items[0].eod.low,10);
  assert.doesNotMatch(JSON.stringify(view),/fixture-key/);
  t.mock.timers.tick(180001);await req({});
  assert.equal(net.mock.calls.length,2);
  env.EODHD_API_KEY="";view=await (await req()).json();assert.equal(view.items[0].eod,null);
});
test("07:00 计划同日只自动处理每一只一次；收盘后新增代码可自动同步，旧代码可手动追上",async t=>{
  const {db,env,req}=await setup(t,[au],{MARKET_STORAGE_APPROVED:"yes",TWELVE_DATA_API_KEY:"fixture",MARKET_ASX_MODE:"eod"});
  db.prepare("UPDATE portable_mk_book SET data=json_set(data,'$.schedule',json(?)) WHERE owner=?")
    .bind(JSON.stringify({enabled:true,time:"07:00"}),"fixture").run();
  const requested=[];
  let day="2026-11-17";
  t.mock.method(globalThis,"fetch",async url=>{
    const symbol=new URL(url).searchParams.get("symbol");
    requested.push(symbol);
    return Response.json({symbol,currency:"AUD",mic_code:"XASX",close:12,datetime:day});
  });
  t.mock.timers.setTime(Date.parse("2026-11-17T21:30:00Z")); // 07:30 Brisbane
  await tickWatchEod(env);
  assert.deepEqual(requested,["XMP"]);
  // Production can still contain receipts from the previous scheduler.
  db.prepare("UPDATE portable_mk_watch_eod_sync SET done=? WHERE owner=?")
    .bind(JSON.stringify(["XMP.AX|2026-11-17|due"]),"fixture").run();
  day="2026-11-18";t.mock.timers.setTime(Date.parse(day+"T08:30:00Z"));
  await tickWatchEod(env);
  assert.deepEqual(requested,["XMP"]);
  assert.equal((await (await req()).json()).items[0].eod.date,"2026-11-17");
  const added={...au,symbol:"XMQ.AX"};
  db.prepare("UPDATE portable_mk_book SET data=json_insert(data,'$.watch[#]',json(?)) WHERE owner=?")
    .bind(JSON.stringify(added),"fixture").run();
  await tickWatchEod(env);
  assert.deepEqual(requested,["XMP","XMQ"]);
  t.mock.timers.tick(180001);
  const view=await (await req({})).json();
  assert.deepEqual(requested,["XMP","XMQ","XMP"]);
  assert.ok(view.items.every(i=>i.eod.date===day));
  t.mock.timers.tick(3600000);await tickWatchEod(env);
  assert.deepEqual(requested,["XMP","XMQ","XMP"]);
});
