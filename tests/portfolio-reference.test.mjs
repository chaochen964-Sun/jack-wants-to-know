import test from "node:test";
import assert from "node:assert/strict";
import { openDB } from "../scripts/db.mjs";
import { eodSchema, normalizeIex, syncPublicEod } from "../src/public-eod.js";
import { refreshPortfolioReferences, withPortfolioReferences } from "../src/portfolio-reference.js";
import { marketsApi, tickPortfolio } from "../src/markets.js";

const manifest = { v: 1, source: "IEX", asOf: "2026-11-18", generatedAt: "2026-11-19T17:00:00Z" };
const now = new Date("2026-11-20T04:30:00Z");
const item = { symbol: "AAPL", exchange: "NASDAQ", currency: "USD" };
const file = { ...manifest, symbol:item.symbol, coverage:"ok", splits:[], breaks:[],
  bars:[[20261110,10,12,9,10,1000,10],[20261118,10,12,9,11,1000,10]] };
const mockData = t => t.mock.method(globalThis, "fetch", async (url, options) => {
  assert.equal(options.body, undefined);
  const {hostname,search,pathname} = new URL(url);
  assert.equal(hostname, "vibistic-hq.github.io");
  assert.equal(search, "");
  assert.match(pathname, /^\/vibistic-iex-data\/v1\/(?:manifest|s\/AAPL)\.json$/);
  return Response.json(pathname.endsWith("manifest.json") ? manifest : file);
});

test("手动和定时查询只传公开代码，参考值不会替换券商快照或上报为获准估值", async t => {
  t.mock.timers.enable({apis:["Date"],now});
  const db=openDB(":memory:"), env={DB:db,OWNER_KEY:"fixture"};
  t.after(()=>db.close());
  const request=async (route, body) => {
    const path="/api/markets/"+route;
    const res=await marketsApi(new Request("https://example.invalid"+path,
      body === undefined ? {} : {method:"POST",body:JSON.stringify(body)}),env,path,"fixture");
    assert.equal(res.status,200);
    return res.json();
  };
  await request("watchlist");
  const entry={account:"test",symbol:item.symbol,currency:"USD",date:"2026-11-12",kind:"opening",
    quantity:2,price:8,fee:0,sequence:1,brokerSnapshot:{marketValue:20,unrealized:4,dayPnl:0,confirmedOn:"2026-11-13",currency:"USD"}};
  const entries=[entry,{...entry,account:"second",date:manifest.asOf}];
  db.prepare("INSERT INTO portable_mk_book VALUES(?,1,?)").bind("fixture",JSON.stringify({watch:[],accounts:[
    {id:"test",alias:"private-name"},{id:"second",alias:"private-name-2"}],entries,events:[]})).run();
  const fetch=mockData(t);
  const run=await request("portfolio-refresh",{});
  assert.equal(run.status,"failed");
  assert.equal(run.covered,0);
  assert.equal(fetch.mock.calls.length,2);
  let positions=(await request("portfolio")).positions;
  const valued=positions.find(p=>p.account==="test");
  assert.equal(valued.reference.marketValue,22);
  assert.equal(valued.reference.close,11);
  assert.equal(valued.reference.date,manifest.asOf);
  assert.deepEqual([valued.marketValue,valued.unrealized,valued.dayPnl,valued.valuationSource],[20,4,0,"broker"]);
  assert.equal(positions.find(p=>p.account==="second").reference,undefined);
  assert.equal(fetch.mock.calls.length,2);
  assert.equal(db.prepare("SELECT COUNT(*) n FROM portable_mk_eod_check").first().n,0);
  const watch=await syncPublicEod(db,"fixture",[item]);
  assert.equal(watch.available,1);
  assert.equal(fetch.mock.calls.length,3);
  t.mock.timers.tick(86400000);
  const scheduled=await tickPortfolio(env);
  assert.equal(scheduled.trigger,"scheduled");
  assert.equal(fetch.mock.calls.length,4);
  assert.equal((await request("portfolio")).positions[0].reference.marketValue,22);
});

test("参考市值受币种、数量基准、日期及所有者限制", async t => {
  const db=openDB(":memory:");
  t.after(()=>db.close());
  await db.batch(eodSchema(db));
  const fetch=mockData(t);
  await refreshPortfolioReferences(db,"owner",[{symbol:"AU.AX",exchange:"ASX",currency:"AUD"},
    {symbol:"UNRESOLVED",exchange:null,currency:"USD"}],now);
  assert.equal(fetch.mock.calls.length,0);
  const position={account:"example",symbol:item.symbol,currency:"USD",quantity:2,start:"2026-11-12",quoteDate:"2026-11-17"};
  const entries=[{...position,date:"2026-11-12"}];
  const put=(bar,issue=null)=>db.prepare("INSERT OR REPLACE INTO portable_mk_public_eod(owner,symbol,data,issue) VALUES(?,?,?,?)")
    .bind("owner",item.symbol,JSON.stringify(bar),issue).run();
  const ref=async (p=position,owner="owner",completedDay=manifest.asOf) =>
    (await withPortfolioReferences(db,owner,[p],entries,completedDay))[0].reference;
  const bar=normalizeIex(file,item,manifest);
  put(bar);
  assert.equal((await ref()).marketValue,22);
  assert.equal(await ref(position,"other"),undefined);
  assert.equal(await ref(position,"owner","2026-11-17"),undefined);
  assert.equal(await ref({...position,quoteDate:manifest.asOf}),undefined);
  assert.equal(await ref({...position,quantity:0}),undefined);
  assert.equal(await ref({...position,currency:"AUD"}),undefined);
  for(const amended of [{...file,splits:[{date:"2026-11-16",new:2,old:1}]},
    {...file,breaks:[{date:"2026-11-16",kind:"quiet"}]},
    {...file,breaks:undefined},{...file,generatedAt:"older"},
    {...file,bars:[file.bars[1]]},{...file,bars:[file.bars[0]]}]) {
    put(normalizeIex(amended,item,manifest));
    assert.equal(await ref(),undefined);
  }
  put({...bar,volume:0});
  assert.equal(await ref(),undefined);
  put(bar,"coverage sparse");
  assert.equal(await ref(),undefined);
});
