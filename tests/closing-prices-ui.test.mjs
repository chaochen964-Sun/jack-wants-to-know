import test from "node:test";
import assert from "node:assert/strict";
import { closingTables } from "../public/closing-prices.js";

const iex = {symbol:"TEST",name:"测试公司",exchange:"NASDAQ",currency:"USD",expectedDate:"2026-11-18",
  eod:{date:"2026-11-17",high:24.55,low:21.63,close:23.24,source:"IEX · Vibistic",sourceUrl:"https://example.org/history"}};
const aus = {symbol:"TEST.AX",name:"示例澳股",exchange:"ASX",currency:"AUD",expectedDate:"2026-11-18",
  eod:{date:"2026-11-18",high:null,low:null,close:41.39,source:"Twelve Data"}};
test("按市场列出完整名单、交易日、原始价格和来源；保留旧交易日和授权的单项收盘", () => {
  const html=closingTables([iex,aus,{...aus,symbol:"MISSING.AX",reason:"来源未覆盖。",eod:null}],String);
  for (const text of ["澳股 · 澳元 AUD","美股 · 美元 USD","24.55","21.63","23.24","41.39","较早交易日",
    "2026-11-17","最近已收盘交易日 2026-11-18","缺项未公布","MISSING.AX","来源未覆盖。","Data provided for free by IEX."]) {
    assert.ok(html.includes(text),text);
  }
  assert.equal((html.match(/aria-label="暂无数据"/g)||[]).length,5);
  assert.match(html,/https:\/\/example.org\/history/);
});
test("未来或未收盘的记录不给价格及署名，空名单显示管理入口提示", () => {
  const html=closingTables([{...iex,expectedDate:"2026-11-16"}, {...aus,eod:{...aus.eod,sourceUrl:"javascript:alert(1)"}}],String);
  assert.doesNotMatch(html,/24\.55|javascript:|Data provided for free by IEX/);
  assert.match(html,/暂无已核实记录/);
  assert.match(closingTables([],String),/名单为空/);
});

test("三只澳股缺数时链接到对应历史价原表，有授权价格时显示 EODHD 来源", () => {
  const missing=["BHP","WES","COL"].map(code=>({...aus,symbol:code+".AX",eod:null}));
  for(const item of missing) {
    const html=closingTables([item],String);
    assert.ok(html.includes("https://stockanalysis.com/quote/asx/"+item.symbol.slice(0,-3)+"/history/"));
    assert.match(html,/查看历史价格原表/);
  }
  const supplied=closingTables([{...aus,eod:{...aus.eod,source:"EODHD",sourceUrl:"https://eodhd.com/financial-summary/BHP.AU",coverage:"澳股日终 · 未复权"}}],String);
  assert.match(supplied,/EODHD ↗/);assert.match(supplied,/澳股日终 · 未复权/);assert.doesNotMatch(supplied,/Stock Analysis|Data provided for free by IEX/);
});
