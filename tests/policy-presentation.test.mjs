import test from "node:test";
import assert from "node:assert/strict";
import { readItem, renderReports } from "../public/reports.js";

const guidance = {
  id:"test-direction", section:"policy", title:"技术签证审理顺序", summary:"仅涉及审理先后。",
  region:"澳洲全国", audience:"有关技术签证申请人", status:"已生效",
  effectiveDate:"2026-09-19", publishedAt:null, checkedAt:"2026-11-21T01:00:00Z",
  url:"https://example.test/guide", source:"内政部",
  officialLinks:[
    {name:"内政部指引",url:"https://example.test/guide"},
    {name:"第 121 号指令",url:"https://example.test/121"},
    {name:"第 122 号指令",url:"https://example.test/122"},
    {name:"无效链接",url:"javascript:alert(0)"},
  ],
};
const report = { id:"policy-test", section:"policy",kind:"daily",date:"2026-11-21",version:1,items:[],count:0,issues:[],policyVerified:true };

async function page(section, data, sub="") {
  const root = {
    innerHTML:"", querySelector:()=>({setAttribute(){}}), querySelectorAll:()=>[],
  };
  await renderReports(root,{api:async()=>data},section,sub);
  return root.innerHTML;
}

test("政策详情及指引逐项显示适用范围、日期与经过转义去重的文件链接",()=>{
  const html=readItem(guidance);
  for (const text of ["发布日期","未注明","生效日期","2026-09-19","有关技术签证申请人","已生效","澳洲全国","第 121 号","第 122 号"]) assert.ok(html.includes(text),text);
  assert.equal(html.match(/href="https:\/\/example.test\/guide"/g).length,1);
  assert.ok(!html.includes("javascript:"));
});

test("政策页保留各辖区核查结果，失败辖区的旧指引标明上次核查时间",async()=>{
  const data = {report:{...report,issues:["Ipswich：该辖区来源未核实"]},
    runs:[{section:"policy",kind:"daily",state:"partial",message:"部分来源失败",coverage:[
      {source:"Brisbane",status:"ok",note:"已查备用法规"},
      {source:"Ipswich",status:"failed",reason:"该辖区来源未核实"},
    ]}],
    policyReferences:[guidance,{...guidance,title:"Ipswich 规划指引",region:"Ipswich",sourceStale:true,checkedAt:"2026-11-20"}]};
  const html=await page("policy",data);
  for (const text of ["部分来源失败","备用法规","该辖区来源未核实","上次核实","2026-11-20","现行指引","技术签证审理顺序","录入或更新政策记录"]) assert.ok(html.includes(text),text);
  assert.ok(!html.includes("已核实无新变化"));
  const complete=await page("policy",{report,policyReferences:[guidance]});
  assert.match(complete,/已核实无新变化/);
  assert.ok(!complete.includes("data-items"));
  const failed=await page("policy",{report,policyReferences:[],runs:[{
    section:"policy",kind:"daily",state:"failed",message:"各辖区来源均未核实",
  }]});
  assert.match(failed,/各辖区来源均未核实/);
  assert.ok(!failed.includes("已核实无新变化"));
});

test("新版政策页不把旧预告列入更新，历史档案保留原文和单独的资料日期",async()=>{
  const old={...report,policyVerified:false,items:[{...guidance,title:"九月改革预告",publishedAt:"2026-09-17"}],count:1};
  assert.ok(!(await page("policy",{report:old})).includes("九月改革预告"));
  const archive=await page("archive",{report:old},old.id);
  assert.match(archive,/历史报告/);
  assert.match(archive,/九月改革预告/);
  assert.match(archive,/2026-09-17/);
  assert.match(archive,/href="#policy"/);
});

test("周报区分尚无七天记录和来源失败",async()=>{
  const week={...report,kind:"weekly",issues:["滚动七日中有 2 天已按现行来源核查。"]};
  const incomplete=await page("archive",{report:week},week.id);
  assert.match(incomplete,/核查不足七天/);
  assert.doesNotMatch(incomplete,/来源失败|来源核查失败|已核实无新变化/);
  week.issues.push("2026-11-21 全部来源失败");
  const partial=await page("archive",{report:week},week.id);
  assert.match(partial,/核查不足七天，有来源核查失败/);
  assert.match(partial,/2026-11-21 全部来源失败/);
  assert.doesNotMatch(partial,/已核实无新变化/);
});
