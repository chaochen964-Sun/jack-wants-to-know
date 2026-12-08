import test from "node:test";
import assert from "node:assert/strict";
import { openDB } from "../scripts/db.mjs";
import { marketsApi } from "../src/markets.js";

test("核对快照分别保存布里斯班核对日与交易所日期，兼容旧版编辑", async t => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.parse("2025-08-01T16:00:00Z") });
  const db = openDB(":memory:"), env = { DB: db };
  t.after(() => db.close());
  async function call(route, body) {
    const path = "/api/markets/" + route;
    const request = new Request("https://tests.invalid" + path, body === undefined ? {} :
      {method:"POST", body:JSON.stringify(body)});
    return marketsApi(request,env,path,"test");
  }
  assert.equal((await call("account",{holder:"甲",alias:"样例",version:0})).status,200);
  const read = async () => (await call("portfolio")).json();
  const account = (await read()).accounts[0].id;
  const row = {id:crypto.randomUUID(), account, symbol:"TEST", quantity:2, price:5, kind:"opening",
    currency:"USD", date:"2025-08-01"};
  for (const confirmedOn of ["2025-08-03","2025-02-30",false])
    assert.equal((await call("entry",{...row,confirmedOn,version:1})).status,400);
  assert.equal((await call("entry",{...row,date:"2025-08-02",confirmedOn:"2025-08-02",version:1})).status,400);
  assert.equal((await call("entry",{...row,confirmedOn:"2025-08-02",version:1})).status,200);
  assert.equal((await call("entry-edit",{...row,price:6,version:2})).status,200);
  const result = await read();
  assert.equal(result.entries[0].date,"2025-08-01");
  assert.equal(result.entries[0].confirmedOn,"2025-08-02");
  assert.equal(result.positions[0].basis,12);
  assert.equal((await call("entry-edit",{...row,confirmedOn:"",version:3})).status,200);
  assert.equal(Object.hasOwn((await read()).entries[0],"confirmedOn"),false);
  assert.equal((await call("entry-edit",{...row,kind:"buy",confirmedOn:"2025-08-02",version:4})).status,200);
  assert.equal(Object.hasOwn((await read()).entries[0],"confirmedOn"),false);
  assert.equal((await call("entry",{...row,id:crypto.randomUUID(),version:5})).status,200);
  assert.equal(Object.hasOwn((await read()).entries[1],"confirmedOn"),false);
});

test("批量核对快照按账户一次保存，重复提交可重试，冲突时全批保留原状", async t => {
  const db = openDB(":memory:");
  t.after(() => db.close());
  async function call(route, body, owner="test") {
    const path = "/api/markets/" + route;
    const request = new Request("https://tests.invalid" + path,
      body === undefined ? {} : {method:"POST",body:JSON.stringify(body)});
    return marketsApi(request,{DB:db},path,owner);
  }
  const read = async () => (await call("portfolio")).json();
  await call("account",{holder:"甲",alias:"测试一",version:0});
  await call("account",{holder:"乙",alias:"测试二",version:1});
  const [a,b] = (await read()).accounts;
  const one = {account:a.id,symbol:"TEST",currency:"USD",date:"2025-08-01",confirmedOn:"2025-08-02",
    quantity:3.75,price:12.3456};
  const two = {...one,account:b.id,price:null};
  const batch = (items,version=2) => call("openings",{items,version});
  for (const invalid of [{...two,confirmedOn:""}, {...two,account:"missing"}, {...two,quantity:-2}]) {
    assert.equal((await batch([one,invalid])).status,400);
    assert.equal((await read()).entries.length,0);
  }
  assert.equal((await call("openings",{items:[one],version:2},"")).status,401);
  assert.equal((await batch([one,{...one,currency:"AUD"}])).status,409);
  assert.equal((await read()).version,2);
  const spoofed = {...two,id:"spoofed",kind:"sell",fee:99};
  assert.deepEqual(await (await batch([one,spoofed])).json(),{ok:true,added:2,skipped:0});
  const result = await read();
  assert.equal(result.version,3);
  assert.equal(result.entries.length,2);
  assert.equal(result.entries[1].kind,"opening");
  assert.equal(result.entries[1].fee,0);
  assert.notEqual(result.entries[1].id,spoofed.id);
  assert.deepEqual(await (await batch([one,two])).json(),{ok:true,added:0,skipped:2});
  const another = {...two,symbol:"DEMO"};
  assert.equal((await batch([another, {...one,price:5}],3)).status,409);
  assert.equal((await batch([another],2)).status,409);
  assert.deepEqual((await read()).entries,result.entries);
  assert.equal((await read()).version,3);
  assert.deepEqual(await (await batch([two,another],3)).json(),{ok:true,added:1,skipped:1});
});
