import test from "node:test";
import assert from "node:assert/strict";
import {eodhdEligible,fetchEodhdBar} from "../src/eodhd.js";

const env = {EODHD_API_KEY:"synthetic-token"};
const stock = {symbol:"BHP.AX",currency:"AUD",exchange:"ASX"};
const afternoon = new Date("2026-11-19T07:30:00Z");
const identity = {Code:"BHP",Exchange:"AU",Currency:"AUD"};
const bar = {date:"2026-11-19",open:11,high:12,low:9,close:10,adjusted_close:4,volume:123};
const mock = (t,handler) => t.mock.method(globalThis,"fetch",async (input,opts)=>{
  const url=new URL(input);
  assert.equal(url.protocol,"https:");
  assert.equal(url.origin,"https://eodhd.com");
  assert.equal(url.searchParams.get("api_token"),env.EODHD_API_KEY);
  assert.equal(opts.redirect,"error");
  assert.equal(opts.body,undefined);
  return handler(url);
});

test("按来源证券目录识别澳元上市代码，读取近期原始已收盘日线",async t=>{
  const paths=[];
  const req=mock(t,url=>{
    paths.push(url.pathname);
    if (url.pathname==="/api/search/BHP") return Response.json([identity]);
    assert.equal(url.searchParams.get("to"),"2026-11-19");
    assert.equal(url.searchParams.get("period"),"d");
    return Response.json([{...bar,date:"2026-11-13"},{...bar,date:"2026-11-20"},bar]);
  });
  const value=await fetchEodhdBar(env,stock,afternoon);
  assert.deepEqual(paths,["/api/search/BHP","/api/eod/BHP.AU"]);
  assert.equal(value.tradeDate,"2026-11-19");
  assert.deepEqual([value.high,value.low,value.close,value.volume],[12,9,10,123]);
  assert.equal(value.sourceUrl,"https://eodhd.com/financial-summary/BHP.AU");
  assert.equal(value.recordedAt,afternoon.toISOString());
  assert.equal(value.asOf,null);
  assert.ok(!JSON.stringify(value).includes(env.EODHD_API_KEY));
  assert.equal(req.mock.calls.length,2);
});

test("盘中只取上一已完成交易日；悉尼休市和不可靠交易日排除",async t=>{
  const req=mock(t,url=>{
    if (url.pathname.includes("/search/")) return Response.json([identity]);
    const through=url.searchParams.get("to");
    return Response.json([{...bar,date:"2026-12-27"},{...bar,date:"2026-12-28"},{...bar,date:through},
      {...bar,date:"2026-12-23"}]);
  });
  // The ASX closes early on Christmas Eve; the following Monday is a holiday.
  const before=await fetchEodhdBar(env,stock,new Date("2026-12-24T03:05:00Z"));
  const after=await fetchEodhdBar(env,stock,new Date("2026-12-28T08:00:00Z"));
  assert.equal(before.tradeDate,"2026-12-23");
  assert.equal(after.tradeDate,"2026-12-24");
  await assert.rejects(()=>fetchEodhdBar(env,stock,new Date("2030-03-20T09:00Z")),/日历/);
  assert.equal(req.mock.calls.length,4);
});

test("无密钥、演示密钥或非澳股不请求；网络及供应商消息不会泄露凭据",async t=>{
  const req=mock(t,()=>{throw Error("upstream URL included "+env.EODHD_API_KEY);});
  for(const [service,item] of [[{},stock],[{EODHD_API_KEY:"  DeMo "},stock],[env,{...stock,currency:"USD"}],
    [env,{...stock,exchange:"NASDAQ"}],[env,{...stock,symbol:"BHP/other.AX"}],[env,{...stock,symbol:"BHP.US"}]]) {
    assert.equal(eodhdEligible(service,item),false);
    await assert.rejects(()=>fetchEodhdBar(service,item,afternoon));
  }
  assert.equal(req.mock.calls.length,0);
  await assert.rejects(()=>fetchEodhdBar(env,stock,afternoon),err=>err.message.includes("未完成") && !err.message.includes(env.EODHD_API_KEY));
  assert.equal(req.mock.calls.length,1);
});

test("币种、交易所、重复身份、无效日及未复权价缺失都会拒绝使用",async t=>{
  let identities,rows;
  const req=mock(t,url=>Response.json(url.pathname.includes("/search/")?identities:rows));
  for(const result of [[],[{...identity,Exchange:"US"}],[{...identity,Currency:"USD"}],[{...identity,Code:"OTHER"}],[identity,identity]]) {
    identities=result;
    await assert.rejects(()=>fetchEodhdBar(env,stock,afternoon),/上市代码/);
  }
  assert.equal(req.mock.calls.length,5);
  identities=[identity];
  for(const invalid of [{...bar,date:"2026-02-31"},{...bar,date:"2026-11-15"},{...bar,close:null},
    {...bar,high:8},{...bar,close:NaN},{...bar,volume:-2}]) {
    rows=[invalid];
    await assert.rejects(()=>fetchEodhdBar(env,stock,afternoon));
  }
});
