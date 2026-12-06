import test from "node:test";
import assert from "node:assert/strict";
import {
  dailyView,
  dailyCount,
  dailyMarkup,
  dailyMini,
  iexCredit,
} from "../public/watch-eod.js";

const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const bar = {
  date: "2026-01-06",
  open: 11,
  high: 13,
  low: 10,
  close: 12,
  volume: 0,
  currency: "USD",
  source: "IEX · Vibistic",
  coverage: "IEX 单场成交",
  sourceUrl: "https://example.test/data",
  partial: true,
};
test("公开日终优先并显示来源、交易日、覆盖、零量与署名", () => {
  const item = { eod: bar, quote: { quality: "realtime", price: 999 } };
  assert.equal(dailyView(item), bar);
  const html = dailyMarkup(item, esc);
  for (const s of [
    "IEX 单场成交",
    "2026-01-06",
    "USD",
    "部分覆盖",
    "<dt>成交量</dt><dd>0</dd>",
    "https://example.test/data",
  ])
    assert.ok(html.includes(s), s);
  assert.ok(!html.includes("999"));
  assert.ok(dailyMini(item, esc).includes("IEX 单场"));
  assert.match(
    iexCredit([item]),
    /Data provided for free by IEX\. By accessing or using IEX Historical Data, you agree to the <a href="https:\/\/www\.iex\.io\/legal\/hist-data-terms"/,
  );
  assert.equal(iexCredit([{ quote: null }]), "");
});
test("日内快照不会补作日终；授权日终允许历史或快照权限", () => {
  const quote = {
    quality: "eod",
    close: 14,
    tradeDate: "2026-01-06",
    currency: "AUD",
    source: "Twelve Data",
  };
  assert.equal(dailyView({ quote }), null);
  const item = { quote, historyPermission: "configured" };
  assert.equal(dailyView(item).close, 14);
  assert.match(dailyMarkup(item, esc), /来源未提供 4 项/);
  assert.equal(
    dailyCount([
      item,
      {
        quote: { ...quote, quality: "delayed" },
        quotePermission: "configured",
      },
      { eod: { close: null } },
    ]),
    1,
  );
});
test("缺数证券可按代码核查，已有日线直接展示", () => {
  for (const code of ["BHP", "WES", "COL"]) {
    const item = { symbol: code + ".AX", exchange: "ASX" };
    const html = dailyMarkup(item, esc);
    assert.ok(html.includes('data-eod-lookup="' + item.symbol + '"'));
    assert.ok(html.includes("https://stockanalysis.com/quote/asx/" + code + "/history/"));
    assert.ok(!dailyMarkup({ ...item, eod: bar }, esc).includes("data-eod-lookup"));
  }
  const custom = dailyMarkup({symbol:"SHOP",exchange:"NASDAQ",name:"private-name"},esc);
  assert.ok(custom.includes("google.com/search?q=NASDAQ%20SHOP"));
  assert.ok(!custom.includes("private-name"));
  assert.ok(!dailyMarkup({symbol:"1234567890",exchange:"ASX"},esc).includes("google.com"));
});
test("缺失原因、来源文字与链接遵循普通文本及安全链接边界", () => {
  assert.match(dailyMarkup({ eodReason: "来源未覆盖 <x>" }, esc), /&lt;x&gt;/);
  const html = dailyMarkup(
    {
      eod: {
        ...bar,
        source: "<x>",
        sourceUrl: "javascript:alert(1)",
        status: "等待更新",
      },
    },
    esc,
  );
  assert.ok(!html.includes("<a"));
  assert.ok(html.includes("&lt;x&gt;"));
  assert.ok(html.includes("等待更新"));
});
