import test from "node:test";
import assert from "node:assert/strict";
import { openDB } from "../scripts/db.mjs";
import { handle } from "../src/server.js";

test("公开开发版保留挂牌、股票和新闻，拒绝历史问答、备份和跨站写入",async t=>{
  const DB=openDB(":memory:");t.after(()=>DB.close());
  const env={DB,listings:[{title:"样例餐馆",section:"business",status:"待核实"}]};
  const get=path=>handle(new Request("http://127.0.0.1:4176"+path),env,()=>null);
  assert.equal((await get("/api/reports/section?section=business")).status,200);
  assert.equal((await (await get("/api/reports/section?section=business")).json()).entries[0].title,"样例餐馆");
  assert.equal((await get("/api/reports/home")).status,200);
  assert.equal((await get("/api/markets/watchlist")).status,200);
  assert.equal((await get("/api/ai/history")).status,404);
  assert.equal((await get("/api/backup")).status,404);
  assert.equal((await get("/api/markets/portfolio")).status,404);
  const res=await handle(new Request("http://127.0.0.1:4176/api/state/bookmarks",{method:"POST",
   headers:{origin:"https://example.invalid","content-type":"application/json"},body:'{"value":[]}' }),env,()=>null);
  assert.equal(res.status,403);
});
