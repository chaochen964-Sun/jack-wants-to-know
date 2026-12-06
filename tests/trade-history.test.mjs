import test from 'node:test';
import assert from 'node:assert/strict';
import {openDB} from '../scripts/db.mjs';
import {marketsApi} from '../src/markets.js';
import {normalizeHistory} from '../src/trade-history.js';

function example(){
  const account={holder:'测试甲',alias:'测试账户',positions:[{symbol:'TEST',currency:'USD',realized:null,trades:[
    {date:'2025-08-20',side:'sell',quantity:2,price:14.25,fee:null,net:28.3,note:'费用未列'},
    {date:'2025-08-20',side:'sell',quantity:2,price:14.25,fee:null,net:28.3,note:'另一笔同额成交'}
  ]}],cashFlows:[{date:'2025-08-01',kind:'deposit',currency:'AUD',amount:80}],realized:[{currency:'USD',amount:null}]};
  return {schema:'jack-trade-history-v1',reportId:'sample-review',revision:1,source:'虚构报告',asOf:'2025-08-31',
    accounts:[account,{...structuredClone(account),holder:'测试乙'}]};
}
test('archive remains owner-scoped and separate from open positions; repeat, conflict, revisions and DB readback',async()=>{
  const db=openDB(':memory:');
  async function call(path,body,owner='test'){
    const url='/api/markets/'+path;
    const res=await marketsApi(new Request('https://example.invalid'+url,body===undefined?{}:{method:'POST',body:JSON.stringify(body)}),{DB:db},url,owner);
    return {status:res.status,data:await res.json()};
  }
  try{
    assert.equal((await call('portfolio')).data.historyReports.length,0);
    await call('account',{version:0,holder:'当前账户持有人',alias:'当前账户'});
    const {accounts}= (await call('portfolio')).data;
    await call('entry',{version:1,account:accounts[0].id,id:crypto.randomUUID(),kind:'opening',date:'2025-05-01',currency:'USD',symbol:'TEST',quantity:3,price:11,fee:0});
    const original=(await call('portfolio')).data;
    const report=example(),body={version:original.version,report};
    assert.equal((await call('history-import',body)).status,200);
    const saved=(await call('portfolio')).data;
    assert.deepEqual(saved.positions,original.positions);assert.deepEqual(saved.accounts,original.accounts);assert.deepEqual(saved.entries,original.entries);
    assert.deepEqual(saved.historyReports,[normalizeHistory(report)]);assert.equal(saved.historyReports[0].accounts[0].positions[0].trades.length,2);
    assert.equal(saved.historyReports[0].accounts[0].positions[0].trades[0].fee,null);
    assert.equal((await call('history-import',body)).data.repeated,true);
    assert.equal((await call('portfolio')).data.version,saved.version);
    const change={...report,note:'修订'};
    assert.equal((await call('history-import',{version:saved.version,report:change})).status,409);
    assert.equal((await call('history-import',{version:body.version,report:{...change,revision:2}})).status,409);
    assert.equal((await call('history-import',{version:saved.version,report:{...change,revision:2}})).status,200);
    assert.equal((await call('portfolio',undefined,'different-owner')).data.historyReports.length,0);
    const stored=JSON.parse((await db.prepare('SELECT data FROM portable_mk_book WHERE owner=?').bind('test').first()).data);
    assert.equal(stored.historyReports.length,2);assert.equal(stored.entries.length,1);
  }finally{db.close();}
});
test('strict report rejects unknown fields, credentials, invalid dates and malformed quantities',()=>{
  for(const change of [
    r=>{r.accounts[0].accountNumber='dummy';},
    r=>{r.accounts[0].alias='123456789';},
    r=>{r.accounts[0].positions[0].trades[0].date='2025-02-30';},
    r=>{r.accounts[0].positions[0].trades[0].date='2026-01-01';},
    r=>{r.accounts[0].positions[0].trades[0].quantity='2';},
    r=>{r.accounts[0].positions[0].trades[0].fee=Infinity;},
    r=>{r.accounts[1].holder=r.accounts[0].holder;}
  ]){const r=example();change(r);assert.throws(()=>normalizeHistory(r));}
});
