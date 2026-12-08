const chartOrigin = "https://www.tradingview-widget.com";
const marketInfo = {
  NASDAQ: { zone: "America/New_York", history: new Set("AAPL NVDA MSFT GOOG GOOGL AMZN META INTC AMD SPCX ABNB BKNG DASH TEM ALAB".split(" ")) },
  NYSE: { zone: "America/New_York", history: new Set(["BRK.B", "UBER", "ORCL"]) },
  ASX: { zone: "Australia/Sydney", history: new Set(["BHP", "WES", "COL"]) },
};

function link(label, url) {
  const anchor = document.createElement("a");
  anchor.textContent = label;
  anchor.href = url;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  anchor.referrerPolicy = "no-referrer";
  return anchor;
}

function widgetUrl(symbol, timezone) {
  // TradingView's Advanced Chart loader uses locale in the query and chart settings in the fragment.
  const url = new URL("/embed-widget/advanced-chart/", chartOrigin);
  url.searchParams.set("locale", "zh_CN");
  url.hash = encodeURIComponent(JSON.stringify({
    symbol, timezone, interval: "D", style: "1", theme: "light",
    autosize: true, hide_volume: false, hide_side_toolbar: true,
    allow_symbol_change: false, extended_hours: false, withdateranges: true,
    save_image: false, support_host: "https://www.tradingview.com",
  }));
  return url.href;
}

export function bindReferenceChart(root, { symbol, exchange }) {
  const anchor = root.querySelector("[data-ask]")?.closest("section");
  if (!anchor || !Object.hasOwn(marketInfo, exchange) || typeof symbol !== "string") return;
  const au = exchange === "ASX";
  const ticker = au ? symbol.replace(/\.AX$/, "") : symbol === "BRK-B" ? "BRK.B" : symbol;
  if (!/^[A-Z0-9]{1,8}(?:[.-][A-Z0-9]{1,3})?$/.test(ticker)) return;
  const market = marketInfo[exchange];
  const tvSymbol = exchange + ":" + ticker;
  const panel = document.createElement("section");
  panel.className = "panel mk-panel";
  panel.setAttribute("aria-labelledby", "reference-chart-title");
  const heading = document.createElement("h2");
  heading.id = "reference-chart-title";
  heading.textContent = "日线与成交量";
  const coverage = document.createElement("p");
  coverage.textContent = au
    ? "ASX 延迟股票行情 · 澳元（AUD）· 悉尼时间。"
    : "Cboe One 延迟股票行情 · 美元（USD）· 美国东部时间。成交量反映该来源覆盖的交易。";
  const guide = document.createElement("p");
  guide.textContent = "按交易所当地日期选择最近一个已收盘交易日，查看开盘、最高、最低、收盘和成交量。当天仍在交易时，最后一根日线尚未定稿。";
  const privacy = document.createElement("p");
  privacy.textContent = "点击加载后，浏览器会连接 TradingView，并带上这只股票的公开代码。";
  const links = document.createElement("p");
  links.append(link(ticker + " 图表 · TradingView ↗",
    "https://www.tradingview.com/symbols/" + exchange + "-" + encodeURIComponent(ticker) + "/"));
  if (market.history.has(ticker)) {
    const path = au ? "quote/asx/" + ticker : "stocks/" + ticker.toLowerCase();
    links.append("　", link("历史价格表 · Stock Analysis ↗",
      "https://stockanalysis.com/" + path + "/history/"));
  }
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "加载 TradingView 日线";
  button.setAttribute("aria-expanded", "false");
  const host = document.createElement("div");
  host.id = "reference-chart-display";
  button.setAttribute("aria-controls", host.id);
  button.addEventListener("click", () => {
    if (host.firstChild) {
      host.replaceChildren();
      button.textContent = "加载 TradingView 日线";
      button.setAttribute("aria-expanded", "false");
      return;
    }
    const frame = document.createElement("iframe");
    frame.title = tvSymbol + " 历史日线图（TradingView）";
    frame.referrerPolicy = "no-referrer";
    frame.setAttribute("sandbox", "allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox");
    frame.style.cssText = "display:block;width:100%;height:clamp(350px,58vh,550px);border:0;margin-top:12px";
    frame.src = widgetUrl(tvSymbol, market.zone);
    host.append(frame);
    button.textContent = "关闭 TradingView 日线";
    button.setAttribute("aria-expanded", "true");
  });
  panel.append(heading, coverage, guide, privacy, button, host, links);
  anchor.before(panel);
}
