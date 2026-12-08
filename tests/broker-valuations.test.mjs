import test from "node:test";
import assert from "node:assert/strict";
import {openDB} from "../scripts/db.mjs";
import {ledger, marketsApi} from "../src/markets.js";

test("券商截图按账户匹配，批量原子保存，重读保留原币种及盈亏", async t => {
  const db=openDB(":memory:");
  t.after(()=>db.close());
  const call=async (route,body,owner="owner")=>{
    const path="/api/markets/"+route;
    return marketsApi(new Request("https://test.invalid"+path,body===undefined ? {} :
      {method:"POST",body:JSON.stringify(body)}),{DB:db},path,owner);
  };
  await call("account",{holder:"示例",alias:"甲",version:0});
  await call("account",{holder:"示例",alias:"乙",version:1});
  const read=async()=>(await call("portfolio")).json();
  const [a,b]=(await read()).accounts;
  const date="2025-08-01",confirmedOn="2025-08-02";
  const position={symbol:"TEST",date,confirmedOn,quantity:5,currency:"USD"};
  await call("openings",{version:2,items:[{...position,account:a.id,price:9},{...position,account:b.id,price:12}]});
  const input={version:3,items:[
    {...position,account:a.alias,lastPrice:10.02,displayTime:"03:04:05"},
    {...position,account:b.id,marketValue:51,unrealized:-8.95,dayPnl:0},
  ],accounts:[{account:a.id,currency:"AUD",confirmedOn,marketValue:72,basis:64,total:8,dayPnl:-3}]};
  assert.equal((await call("broker-valuations",input,"")).status,401);
  assert.equal((await call("broker-valuations",input,"separate")).status,400);
  for(const change of [{quantity:6},{confirmedOn:"2025-08-03"},{displayTime:"25:30:00"},{marketValue:-1}]) {
    const invalid={...input,items:[input.items[0],{...input.items[1],...change}]};
    assert.ok((await call("broker-valuations",invalid)).status>=400);
    assert.equal((await read()).version,3);
  }
  assert.deepEqual(await (await call("broker-valuations",input)).json(),{ok:true,changed:3,skipped:0});
  assert.deepEqual(await (await call("broker-valuations",input)).json(),{ok:true,changed:0,skipped:3});
  assert.equal((await call("broker-valuations",{...input,items:[{...input.items[1],marketValue:52}]})).status,409);
  const result=await read();
  assert.equal(result.entries.length,2);
  assert.equal(result.positions[0].basis,45);
  assert.equal(result.positions[0].marketValue.toFixed(2),"50.10");
  assert.equal(result.positions[0].dayPnl,null);
  assert.equal(result.positions[0].valuationSource,"broker");
  assert.equal(result.positions[1].unrealized,-8.95);
  assert.equal(result.positions[1].dayPnl,0);
  assert.deepEqual(result.accountSnapshots,input.accounts);
  assert.equal(result.positions[0].quoteDate,null);
  const row=result.entries[0];
  assert.equal((await call("entry-edit",{...row,version:4})).status,200);
  assert.deepEqual((await read()).entries[0].brokerSnapshot,row.brokerSnapshot);
  assert.equal((await call("entry-edit",{...row,version:5,price:10})).status,200);
  assert.equal((await read()).positions[0].valuationSource,null);
});

test("券商快照与交易隔离，后续有效行情优先，截图金额保留原始显示精度",()=>{
  const opening={id:"x",account:"a",symbol:"TEST",currency:"USD",quantity:3,price:12,
    date:"2026-09-14",kind:"opening",sequence:0,
    brokerSnapshot:{currency:"USD",confirmedOn:"2026-09-15",date:"2026-09-14",lastPrice:11.999,marketValue:36,dayPnl:-3}};
  const quote={tradeDate:"2026-09-15",source:"Twelve Data",quality:"eod",currency:"USD",price:13,previous:12,close:13};
  const at=new Date("2026-09-16T02:00:00Z");
  const value=(positions,q)=>ledger(positions,{TEST:{quote:q}},at)[0];
  assert.equal(value([opening],{...quote,tradeDate:opening.date}).marketValue,36);
  assert.equal(value([opening],{...quote,currency:"AUD"}).valuationSource,"broker");
  const newer=value([opening],quote);
  assert.equal(newer.valuationSource,"quote");
  assert.equal(newer.marketValue,39);
  assert.equal(newer.unrealized,3);
  assert.equal(newer.dayPnl,3);
  assert.equal(newer.brokerSnapshot.marketValue,36);
  const buy={...opening,id:"y",kind:"buy",sequence:1,quantity:2,fee:0};
  const after=value([opening,buy],null);
  assert.equal(after.basis,60);
  assert.equal(after.marketValue,null);
  assert.equal(after.brokerSnapshot,undefined);
  const replacement={...opening,id:"z",sequence:2,brokerSnapshot:undefined};
  assert.equal(value([opening,buy,replacement],null).marketValue,null);
});
