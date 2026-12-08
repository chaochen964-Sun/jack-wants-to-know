import test from "node:test";
import assert from "node:assert/strict";
import { openDB } from "../scripts/db.mjs";
import { reportsApi, tickReports, readFeed } from "../src/reports.js";
const services = ["news", "policy", "tech", "property", "business"];
function setup() {
  const db = openDB(":memory:"),
    env = { DB: db };
  async function call(s, body, owner = "jack") {
    const u = new URL("/api/reports/" + s, "https://test.invalid"),
      r = await reportsApi(
        new Request(
          u,
          body ? { method: "POST", body: JSON.stringify(body) } : {},
        ),
        env,
        u.pathname,
        owner,
      );
    return { status: r.status, ...(await r.json()) };
  }
  return { db, env, call };
}
const fixture = (date = new Date().toISOString()) =>
  "<rss><channel><item><title>研究更新</title><description>仅供自动测试</description><link>https://example.invalid/n?utm_source=test</link><pubDate>" +
  date +
  "</pubDate></item></channel></rss>";
test("RSS 用来源发布时间筛选，留空事件日期，规范链接", async () => {
  const src = ["测试源", "澳洲", "https://example.invalid/feed"];
  const [n] = await readFeed(fixture(), src, "news");
  assert.equal(n.url, "https://example.invalid/n");
  assert.equal(n.eventDate, null);
  assert.equal(
    (await readFeed(fixture("2010-01-01T00:00:00Z"), src, "news")).length,
    0,
  );
  assert.equal((await readFeed(fixture("invalid"), src, "news")).length, 0);
});
test("同日竞争、旧版、收藏、失败回退和所有者隔离", async (t) => {
  const { db, env, call } = setup();
  t.after(() => db.close());
  const fetchMock = t.mock.method(
    globalThis,
    "fetch",
    async () => new Response(fixture()),
  );
  const responses = await Promise.all([
    call("refresh", { section: "news", kind: "daily" }),
    call("refresh", { section: "news", kind: "daily" }),
  ]);
  assert.deepEqual(responses.map((r) => r.status).sort(), [200, 429]);
  const good = responses.find((r) => r.status === 200);
  assert.equal(good.count, 1);
  assert.equal((await call("home")).items.length, 1);
  assert.equal(
    (await call("detail?id=" + good.id, undefined, "stranger")).status,
    404,
  );
  await call("favorite", { id: good.id, enabled: true });
  assert.equal((await call("archive?q=研究&favorites=1")).reports.length, 1);
  await db
    .prepare("UPDATE portable_jr_runs SET started='2000-01-01T00:00:00.000Z'")
    .run();
  fetchMock.mock.mockImplementation(async () => {
    throw Error("offline");
  });
  assert.equal((await call("refresh", { section: "news" })).status, 502);
  assert.equal((await call("section?section=news")).report.id, good.id);
  assert.equal((await call("section?section=news")).runs[0].state, "failed");
  const weekly = await call("refresh", { section: "news", kind: "weekly" });
  assert.equal(weekly.count, 1);
  assert.equal(weekly.status, 200);
  assert.equal((await call("archive?kind=weekly")).reports.length, 1);
});
test("挂牌以链接更新，资料归档，重复调度跳过", async (t) => {
  const { db, env, call } = setup();
  t.after(() => db.close());
  for (const section of services)
    await call("settings", {
      section,
      enabled: section === "business",
      daily: "00:00",
      weekly: "23:59",
      weekday: 0,
    });
  const body = {
    section: "business",
    title: "测试专用餐饮挂牌",
    url: "https://example.invalid/shop?utm_medium=test",
    source: "测试",
    region: "Ipswich",
    price: "AUD 100",
    priceType: "要价",
    status: "挂牌中",
  };
  assert.equal(
    (await call("entry", { ...body, url: "javascript:noop" })).status,
    400,
  );
  await call("entry", body);
  await call("entry", { ...body, price: "AUD 110" });
  const list = await call("section?section=business");
  assert.equal(list.entries.length, 1);
  assert.equal(list.entries[0].price, "AUD 110");
  await tickReports(env);
  await tickReports(env);
  const archive = await call("archive?section=business&kind=daily");
  assert.equal(archive.reports.length, 1);
  const id = archive.reports[0].id;
  await call("entry", { ...body, status: "已撤下" });
  await db
    .prepare("UPDATE portable_jr_runs SET started='2000-01-01T00:00:00.000Z'")
    .run();
  const revised = await call("refresh", { section: "business" });
  assert.equal(revised.version, 2);
  assert.equal(
    (await call("detail?id=" + id)).report.items[0].status,
    "挂牌中",
  );
  assert.equal(
    (await call("detail?id=" + revised.id)).report.items[0].status,
    "已撤下",
  );
});

test("空挂牌不会生成成功报告，旧版仅供回看，退出状态留有记录",async t=>{
  const {db,call}=setup();t.after(()=>db.close());
  let result=await call("refresh",{section:"business"});
  assert.equal(result.state,"empty");assert.equal(result.count,0);
  let section=await call("section?section=business");
  assert.equal(section.report,null);assert.equal(section.runs[0].coverage[0].status,"unconfigured");
  await call("entry",{section:"business",title:"餐饮挂牌（测试）",source:"测试",region:"Ipswich",status:"挂牌中",url:"https://example.invalid/food"});
  const unlock=()=>db.prepare("UPDATE portable_jr_runs SET started='2001-01-01T00:00:00Z'").run();
  await unlock();
  const prior=await call("refresh",{section:"business"});assert.equal(prior.state,"success");
  await db.prepare("DELETE FROM portable_jr_entries WHERE section='business'").run();await unlock();
  result=await call("refresh",{section:"business"});assert.equal(result.state,"empty");
  section=await call("section?section=business");
  assert.equal(section.report.id,prior.id);assert.equal(section.runs[0].reportId,prior.id);
  // Same-millisecond operations can coincide in a fast local test; ensure the saved report predates this attempt.
  await db.prepare("UPDATE portable_jr_reports SET generatedAt='2001-01-02T00:00:00Z'").run();
  assert.equal((await call("section?section=business")).runs[0].retained,true);
  assert.equal((await call("archive?section=business")).reports.length,1);
});
test("11 月 21 日生产旧政策报告只在归档保留；零变化、部分失败、全失败分开",async t=>{
  const {db,call}=setup();t.after(()=>db.close());
  t.mock.timers.enable({apis:["Date"],now:new Date("2026-11-21T00:00:00Z")});
  const {readFile}=await import("node:fs/promises");
  const old=JSON.parse(await readFile(new URL("./fixtures/policy-2026-11-21.json",import.meta.url),"utf8"));
  await call("section?section=policy");
  await db.prepare("INSERT INTO portable_jr_reports VALUES(?,?,?,?,?,?,?,?,?,?,?)").bind("legacy","jack","policy","daily",old.date,old.version,old.generatedAt,old.cutoff,old.count,JSON.stringify(old.issues),JSON.stringify(old.items)).run();
  assert.equal((await call("section?section=policy")).report,null);
  assert.equal((await call("home")).items.length,0);
  const legacy=await call("detail?id=legacy");
  assert.equal(legacy.report.items[0].publishedAt,"2026-09-17");
  assert.equal(legacy.report.policyVerified,false);
  const text="On 12 May 2026, the Australian Government announced that the 2026–27 Permanent Migration Program (Permanent Program) will be set at 185,000 places.";
  const fetched=t.mock.method(globalThis,"fetch",async url=>String(url).includes("migration-program-planning-levels")
    ? new Response(text):new Response("",{status:404}));
  const updated=await call("refresh",{section:"policy"});
  assert.equal(updated.state,"partial");assert.equal(updated.count,0);
  assert.equal(updated.coverage.filter(c=>c.status==="failed").length,3);
  assert.ok(updated.issues.some(s=>s.includes("该辖区来源未核实")));
  let view=await call("section?section=policy");
  assert.equal(view.report.version,2);assert.equal(view.report.policyVerified,true);
  assert.equal(view.policyReferences.length,1);
  assert.equal(view.policyReferences[0].publishedAt,null);
  assert.equal(view.policyReferences[0].eventDate,"2026-05-12");
  assert.ok(!fetched.mock.calls.some(c=>String(c.arguments[0]).includes("minister.homeaffairs")));
  assert.equal((await call("archive?section=policy&kind=daily")).reports.length,2);
  assert.deepEqual((await call("detail?id=legacy")).report.items,old.items);
  t.mock.timers.tick(61000);
  const same=await call("refresh",{section:"policy"});
  assert.equal(same.id,updated.id);assert.equal(same.unchanged,true);
  fetched.mock.mockImplementation(async()=>new Response("",{status:403}));
  t.mock.timers.tick(61000);
  assert.equal((await call("refresh",{section:"policy"})).status,502);
  view=await call("section?section=policy");assert.equal(view.report.id,updated.id);
  assert.equal(view.runs[0].state,"failed");assert.equal(view.runs[0].retained,true);
  assert.equal(view.policyReferences[0].sourceStale,true);
  const weekly=await call("refresh",{section:"policy",kind:"weekly"});
  assert.equal(weekly.state,"partial");assert.equal(weekly.count,0);
  assert.ok(weekly.issues.includes("2026-11-21 全部来源失败"));
  assert.equal((await call("home")).items.length,0);
});
test("ABS 被拒时保存昆州成交量及 Ipswich 成交价，区分发布日与统计期",async t=>{
  const {db,call}=setup();t.after(()=>db.close());
  t.mock.method(globalThis,"fetch",async url=>{
    if(String(url).includes("qgso.qld.gov.au"))return new Response("Brisbane (C) local government area (LGA) had the largest number of detached residential dwelling sales of all monitored LGAs in Queensland during June quarter 2026 with 2,856 sales.");
    if(String(url).includes("rdaiwm.org.au"))return new Response("Table 45: Residential dwelling sales by LGA, RDAIWM region and Queensland, 12 months ending 30 June 2026 Number of sales Median sale price Detached dwellings Attached dwellings Total dwellings Ipswich (C) 5,024 833 5,857 866,000 690,000 850,000 Source: DNRMMRRD Queensland Valuation and Sales");
    return new Response("",{status:403});
  });
  const r=await call("refresh",{section:"property"});assert.equal(r.state,"partial");assert.equal(r.count,2);
  const s=await call("section?section=property");
  assert.match(s.report.items.find(i=>i.region==="Ipswich 市辖区").summary,/850,000/);
  assert.equal(s.report.items.find(i=>i.region==="Ipswich 市辖区").publishedAt,null);
  assert.match(s.report.items.find(i=>i.region==="布里斯班市辖区").summary,/2,856/);
  assert.ok(s.runs[0].coverage.some(c=>c.source==="澳洲统计局 ABS" && c.status==="failed"));
});
test("授权源仅收当地餐饮；过期、明确售出和缺时区均不算在售",async t=>{
  const {db,env,call}=setup();t.after(()=>db.close());
  Object.assign(env,{BUSINESS_FEED_URL:"https://example.invalid/approved",LISTINGS_STORAGE_APPROVED:"yes"});
  const entry={source:"测试",region:"Ipswich",type:"Cafe",title:"Ipswich cafe",status:"挂牌中",checkedAt:new Date().toISOString()};
  t.mock.method(globalThis,"fetch",async()=>Response.json({items:[
    {...entry,url:"https://example.invalid/sold",status:"已成交"},
    {...entry,url:"https://example.invalid/old",title:"Old cafe",checkedAt:"2000-01-01T00:00:00Z"},
    {...entry,url:"https://example.invalid/other",type:"Mechanic",title:"Motor shop"},
    {...entry,url:"https://example.invalid/nodate",checkedAt:"2026-11-17"}
  ]}));
  const r=await call("refresh",{section:"business"});assert.equal(r.state,"empty");assert.equal(r.count,2);
  const {report}=await call("section?section=business");
  assert.deepEqual(report.items.map(i=>i.status).sort(),["已成交","待核实"].sort());
});
test("新闻本地来源403时独立读取备用来源，并标记全国覆盖不足", async (t) => {
  const { db, call }=setup(); t.after(()=>db.close());
  const seen=[];
  t.mock.method(globalThis,"fetch",async (raw)=>{
    const u=new URL(raw); seen.push(u.hostname);
    if(u.hostname==="www.ipswichfirst.com.au") return new Response("",{status:403});
    if(u.hostname==="www.abc.net.au") return new Response(fixture().replace("研究更新","Brisbane pedestrian upgrades").replace("仅供自动测试","The council will add new crossings and safer access near the local station as part of the transport upgrade."));
    return new Response("<rss><channel></channel></rss>");
  });
  const reply=await call("refresh",{section:"news",kind:"daily"});
  assert.equal(reply.state,"partial");
  assert.equal(reply.count,1);
  assert.deepEqual(seen.filter(h=>/ipswichfirst|abc|pm\.gov/.test(h)).sort(),["www.abc.net.au","www.ipswichfirst.com.au","www.pm.gov.au"]);
  assert.ok(reply.issues.some(s=>s.includes("澳洲全国：核实到 0/5")));
  assert.ok(reply.coverage.some(x=>x.source==="Ipswich First"&&x.status==="failed"));
});
