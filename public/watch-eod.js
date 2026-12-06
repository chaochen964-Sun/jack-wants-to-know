// Research-only daily bars. Rendering here does not feed the private position ledger.
const fields = [
  ["open", "开盘"],
  ["high", "最高"],
  ["low", "最低"],
  ["close", "收盘"],
  ["volume", "成交量"],
];
const priceFormat = new Intl.NumberFormat("zh-CN", {
  maximumFractionDigits: 8,
});
const volumeFormat = new Intl.NumberFormat("zh-CN", {
  maximumFractionDigits: 4,
});
const hasValue = (v) => typeof v === "number" && Number.isFinite(v);
function hasFields(row) {
  return row && fields.some(([k]) => hasValue(row[k]));
}
function safeURL(raw) {
  try {
    const u = new URL(raw);
    return ["https:", "http:"].includes(u.protocol) &&
      !u.username &&
      !u.password
      ? u.href
      : null;
  } catch {
    return null;
  }
}
export function dailyView(item) {
  if (hasFields(item?.eod)) return item.eod;
  const v = item?.quote;
  if (
    v?.quality !== "eod" ||
    (item.quotePermission !== "configured" &&
      item.historyPermission !== "configured")
  )
    return null;
  if (!hasFields(v)) return null;
  return {
    date: v.tradeDate,
    open: v.open,
    high: v.high,
    low: v.low,
    close: v.close,
    volume: v.volume,
    currency: v.currency,
    source: v.source,
    coverage: "已授权日终行情",
    freshnessNote: v.freshnessNote || null,
  };
}
export function dailyCount(items) {
  return items.reduce((sum, i) => sum + (dailyView(i) ? 1 : 0), 0);
}
const readable = (v) => (typeof v === "string" ? v.trim() : "");
function missingReason(item, fallback) {
  return (
    readable(item.eodReason) ||
    readable(item.eodReason?.message) ||
    readable(item.eodReason?.detail) ||
    (fallback && fallback !== "已配置 · 尚无成功记录"
      ? fallback
      : "尚未取得可显示的日终数据。")
  );
}
const asxHistory = { "BHP.AX": "BHP", "WES.AX": "WES", "COL.AX": "COL" };
function missingQuoteLinks(item, esc) {
  const symbol = item.symbol;
  if (!/^[A-Z][A-Z0-9]{0,9}(?:[.-][A-Z0-9]{1,4})?$/.test(symbol || "") ||
      !["ASX", "NYSE", "NASDAQ"].includes(item.exchange)) return "";
  const asxCode = item.exchange === "ASX" && asxHistory[symbol];
  const external = ' target="_blank" rel="noopener noreferrer"';
  if (asxCode)
    return '<div class="weod-lookup"><button type="button" data-eod-lookup="' + esc(symbol) +
      '">AI 联网核查</button><a href="https://stockanalysis.com/quote/asx/' + asxCode +
      '/history/"' + external + '>查看历史价格 ↗</a></div>';
  const query = encodeURIComponent(item.exchange + " " + symbol + " historical daily open high low close trading volume");
  return '<div class="weod-lookup"><a href="https://www.google.com/search?q=' + esc(query) + '"' +
    external + '>搜索日终行情 ↗</a></div>';
}
export function dailyMarkup(item, esc, fallback = "", { closeOnly = false } = {}) {
  const bar = dailyView(item);
  if (!bar)
    return (
      '<p class="weod-empty">' + esc(missingReason(item, fallback)) + "</p>" + missingQuoteLinks(item, esc)
    );
  const url = safeURL(bar.sourceUrl),
    source = readable(bar.source) || "来源待核实";
  const sourceTag = url
    ? '<a href="' +
      esc(url) +
      '" target="_blank" rel="noopener noreferrer">' +
      esc(source) +
      " ↗</a>"
    : esc(source);
  const meta = [
    readable(bar.coverage),
    bar.partial ? "部分覆盖" : "",
    readable(bar.freshnessNote),
    readable(bar.status),
    readable(item.eodReason),
  ].filter(Boolean);
  const visibleFields = closeOnly ? fields.filter(([key]) => ["high", "low", "close"].includes(key)) : fields;
  const omitted = visibleFields.filter(([k]) => !hasValue(bar[k])).length;
  return (
    '<div class="weod"><div class="weod-meta"><time>' +
    esc(bar.date || "交易日未知") +
    "</time> · " +
    esc(bar.currency || item.currency || "币种未知") +
    " · " +
    sourceTag +
    (meta.length ? " · " + esc([...new Set(meta)].join(" · ")) : "") +
    '</div><dl class="weod-grid">' +
    visibleFields
      .map(
        ([key, label]) =>
          "<div><dt>" +
          label +
          "</dt><dd>" +
          esc(
            hasValue(bar[key])
              ? (key === "volume" ? volumeFormat : priceFormat).format(bar[key])
              : "未知",
          ) +
          "</dd></div>",
      )
      .join("") +
    "</dl>" +
    (omitted
      ? '<small class="weod-missing">来源未提供 ' + omitted + " 项。</small>"
      : "") +
    "</div>"
  );
}
const iexSource = (bar) =>
  readable(bar?.source).trim().toLowerCase() === "iex · vibistic";
export function iexCredit(items) {
  if (!items.some((item) => iexSource(dailyView(item)))) return "";
  return '<p class="weod-credit">历史行情由 IEX 免费提供。访问或使用这些数据，即表示同意 <a href="https://www.iex.io/legal/hist-data-terms" target="_blank" rel="noopener noreferrer">IEX 历史数据使用条款</a>。</p><p class="weod-credit" lang="en">Data provided for free by IEX. By accessing or using IEX Historical Data, you agree to the <a href="https://www.iex.io/legal/hist-data-terms" target="_blank" rel="noopener noreferrer">IEX Historical Data Terms of Use</a>.</p>';
}
export function eodReason(item, fallback = "") {
  return missingReason(item, fallback);
}
export function dailyMini(item, esc) {
  const bar = dailyView(item);
  if (!bar) return "";
  return (
    (hasValue(bar.close) ? esc(priceFormat.format(bar.close)) : "收盘未知") +
    "<small>" +
    esc(
      [
        bar.currency || item.currency,
        bar.date,
        iexSource(bar)
          ? "IEX 单场日终"
          : [readable(bar.source), "日终"].filter(Boolean).join(" "),
      ]
        .filter(Boolean)
        .join(" · "),
    ) +
    "</small>"
  );
}
