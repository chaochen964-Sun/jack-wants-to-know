import test from "node:test";
import assert from "node:assert/strict";
import {councilSources,readBrisbanePolicy,readIpswichPolicy} from "../src/policy-councils.js";

const at="2026-11-21T00:00:00.000Z";
const [guide,register,mayor,alerts,adoption]=councilSources.map(s=>s[2]);
const guideText="Businesses that do not qualify as home-based: short-term accommodation (e.g. an Airbnb where the permanent resident is not on-site with the guest). Home-based business code in City Plan";
const registerText="Download and read the local laws that help protect Brisbane’s community. Advertising Devices Local Law 2021. Public Land and Council Assets Local Law 2014. Numbered Ordinances.";
const mayorText="12 May 2026. A proposed permit scheme for short-term accommodation providers will not proceed at this time. Concerns about short-term accommodation operating without the required development approval.";
const alertText="Number 221: 2 September 2026 Activity reports. Number 220: 1 July 2026 Ipswich City Plan 2025 Amendment Package 1 has now been incorporated into the Ipswich City Plan 2025 version 2, effective on and from 1 July 2026. Amendment Package 1 adopted on 22 June 2026. Number 219: 23 April 2026 Previous notices.";
const adoptionText="Amendment Package 1 has now been adopted and incorporated into the Ipswich City Plan 2025 version 2, effective on and from 1 July 2026. Council adopting Amendment Package 1 on 22 June 2026.";
const pages={[guide]:guideText,[register]:registerText,[mayor]:mayorText,[alerts]:alertText,[adoption]:adoptionText};
function local(overrides={},seen=[]) {
  return async (url,options)=>{
    assert.equal(options.redirect,"manual"); seen.push(url);
    const value={...pages,...overrides}[url];
    assert.notEqual(value,undefined);
    return typeof value==="number"?new Response("",{status:value}):new Response("<main>"+value+"</main>",{headers:{"Content-Type":"text/html"}});
  };
}
test("Brisbane 规划指引与现行地方条例目录相符，日期未披露保持未知",async()=>{
  const seen=[];
  const [item]=await readBrisbanePolicy(at,local({},seen));
  assert.deepEqual(seen,[guide,register]);assert.equal(item.url,guide);
  assert.equal(item.effectiveDate,null);assert.equal(item.publishedAt,null);
  assert.match(item.summary,/常住者/);assert.match(item.region,/Brisbane/);
});
test("Brisbane 的主源 403、404 或正文解析失败均使用正式公告及现行目录；同一事项沿用其标识",async()=>{
  const [first]=await readBrisbanePolicy(at,local());
  for(const failure of [403,404,"网页无法按预期识别"]) {
    const seen=[];
    const [item]=await readBrisbanePolicy(at,local({[guide]:failure},seen));
    assert.deepEqual(seen,[guide,register,mayor]);assert.equal(item.url,register);
    assert.equal(first.policyKey,item.policyKey);assert.equal(first.policyRevision,item.policyRevision);
    assert.ok(item.sourceCheckNote);assert.doesNotMatch(item.summary,/常住者/);
  }
});
test("双失败／未来短租条例不能由旧公告补作已核实",async()=>{
  await assert.rejects(readBrisbanePolicy(at,local({[guide]:404,[register]:403})),/该辖区来源未核实.*404.*403/);
  await assert.rejects(readBrisbanePolicy(at,local({[guide]:404,[mayor]:"Short Stay Accommodation Local Law 2025 commences 1 July 2026"})),/该辖区来源未核实/);
  await assert.rejects(readBrisbanePolicy(at,local({[register]:registerText.replace("Numbered Ordinances","Short Stay Accommodation Local Law 2027. Numbered Ordinances")})),/该辖区来源未核实.*短租条目/);
});
test("Ipswich 使用自己的公告与规划，只报告当期生效的图则且不用核查日填发布日期",async()=>{
  const [first]=await readIpswichPolicy(at,local());
  assert.equal(first.publishedAt,"2026-07-01");assert.equal(first.eventDate,"2026-06-22");assert.equal(first.effectiveDate,"2026-07-01");assert.match(first.region,/Ipswich/);
  const seen=[];
  await assert.rejects(readIpswichPolicy(at,local({[alerts]:403},seen)), err=>{
    assert.match(err.message,/该辖区来源未核实.*HTTP 403.*未能核实此后/);
    const [second]=err.verifiedReferences;
    assert.equal(second.publishedAt,null);assert.equal(second.checkStatus,"failed");
    assert.equal(first.policyRevision,second.policyRevision);assert.equal(second.url,adoption);
    return true;
  });
  assert.deepEqual(seen,[alerts,adoption]);
  await assert.rejects(readIpswichPolicy(at,local({[alerts]:403,[adoption]:404})),/Ipswich.*该辖区来源未核实.*403.*404/);
});
test("Ipswich 新一期的相关通告不能由旧版的备用公告盖过",async()=>{
  await assert.rejects(readIpswichPolicy(at,local({[alerts]:"Number 222: 21 November 2026 Ipswich City Plan 2025 Amendment Package 2. "+alertText})),/较新的相关规划通告/);
});
test("正式新条例必须有同一文书的最终公告；生效日前后只改变一次状态",async()=>{
  const yearName="Short Stay Accommodation Local Law 2027";
  const url="https://www.brisbane.qld.gov.au/laws-and-permits/local-laws/short-stay-notice";
  const reg=registerText.replace("Numbered Ordinances",'<a href="'+url+'">'+yearName+"</a>. Numbered Ordinances");
  const text="<h1>Notice of making: "+yearName+"</h1>Brisbane City Council made the "+yearName+" on 1 June 2027. This local law commences on 1 July 2027.";
  const check=(at,overrides={})=>readBrisbanePolicy(at,local({[register]:reg,[url]:text,...overrides}));
  const [pending]=await check("2027-06-30T13:00:00Z");
  const [active]=await check("2027-06-30T14:00:00Z");
  const [again]=await check("2027-07-01T14:00:00Z");
  assert.equal(pending.status,"已通过（待生效）");assert.equal(active.status,"已生效");
  assert.equal(pending.eventDate,"2027-06-01");assert.equal(active.eventDate,"2027-07-01");
  assert.equal(active.effectiveDate,pending.effectiveDate);assert.equal(active.policyKey,pending.policyKey);
  assert.notEqual(active.policyRevision,pending.policyRevision);assert.equal(active.policyRevision,again.policyRevision);
  assert.equal(active.publishedAt,null);assert.equal(active.url,url);
  const [fromBackup]=await check("2027-07-01T14:00:00Z",{[guide]:404});
  assert.equal(fromBackup.policyRevision,active.policyRevision);assert.equal(fromBackup.url,url);
  for(const bad of [text.replace("Brisbane City","Ipswich City"),text.replace("1 July 2027","31 June 2027"),
    text.replace("Notice of making:","Draft:"),text.replace("commences on","was last updated on"),text+" This local law was repealed."]) {
    await assert.rejects(check("2027-07-01T14:00:00Z",{[url]:bad}),/该辖区来源未核实/);
  }
});
test("正式文书只有 PDF 时，跟随市议会公告的同名网页核实日期",async()=>{
  const name="Short Stay Accommodation Local Law 2027";
  const reg=registerText.replace("Numbered Ordinances",'<a href="/files/law.pdf">'+name+"</a>. Numbered Ordinances");
  const notices="https://www.brisbane.qld.gov.au/laws-and-permits/local-laws/community-consultation-and-new-local-laws";
  const url="https://www.brisbane.qld.gov.au/laws-and-permits/short-stay-public-notice";
  const [item]=await readBrisbanePolicy("2027-11-01T00:00:00Z",local({[register]:reg,
    [notices]:'<a href="'+url+'">Public notice: '+name+"</a>",
    [url]:"<h1>"+name+"</h1>On 10 August 2027, Brisbane City Council adopted the "+name+". The local law came into effect on 1 September 2027."}));
  assert.equal(item.url,url);assert.equal(item.effectiveDate,"2027-09-01");
});
