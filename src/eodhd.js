import { portfolioSession } from "./portfolio-refresh.js";

const asxSymbol = /^[A-Z0-9]{1,7}\.AX$/;
const apiRoot = "https://eodhd.com/api/";
const planError = "EODHD 澳股日线需要有效的个人账户密钥。";

export function eodhdEligible(env, item) {
  const token = env.EODHD_API_KEY?.trim();
  return Boolean(token && token.toLowerCase() !== "demo" && item?.exchange === "ASX" &&
    item.currency === "AUD" && asxSymbol.test(item.symbol));
}

async function requestRows(path, params, token) {
  const url = new URL(path, apiRoot);
  url.search = new URLSearchParams({ ...params, fmt: "json", api_token: token });
  let response;
  try {
    response = await fetch(url, {redirect:"error", headers:{Accept:"application/json"},
      signal:AbortSignal.timeout(8000)});
  } catch {
    // The upstream URL contains the private key. Keep all upstream messages out of logs and responses.
    throw Error("EODHD 请求未完成，请稍后再试。");
  }
  if (response.status === 401 || response.status === 403) throw Error(planError);
  if (response.status === 429) throw Error("EODHD 配额或访问频率已达上限。");
  if (!response.ok) throw Error("EODHD 本次未返回证券数据。");
  let rows;
  try { rows = await response.json(); } catch { /* Use a safe error below. */ }
  if (!Array.isArray(rows)) throw Error("EODHD 返回的数据格式无法核验。");
  return rows;
}

function completedAsxTradeDate(date, from, to) {
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) || date < from || date > to)
    return false;
  const afterClose = new Date(date + "T12:00:00Z");
  if (!Number.isFinite(afterClose.getTime()) || afterClose.toISOString().slice(0,10) !== date) return false;
  const session = portfolioSession(afterClose,true);
  return session.publishedCalendar && session.completed === date;
}

export async function fetchEodhdBar(env, item, now=new Date()) {
  if (!eodhdEligible(env,item)) throw Error(planError);
  const session = portfolioSession(now,true);
  if (!session.publishedCalendar) throw Error("尚未核对该年度的澳交所收盘日历。");
  const ticker = item.symbol.slice(0,-3), vendorSymbol = ticker + ".AU";
  const token = env.EODHD_API_KEY.trim();
  // The daily history response omits identity and currency. Verify against the provider's directory first.
  const matches = await requestRows("search/" + ticker, {exchange:"AU",limit:"50"}, token);
  const identities = matches.filter(r => r?.Code === ticker && r.Exchange === "AU");
  if (identities.length !== 1 || identities[0].Currency !== "AUD")
    throw Error("EODHD 尚未确认该证券的澳洲上市代码和澳元计价。");

  const to = session.completed;
  const from = new Date(Date.parse(to) - 14 * 86400000).toISOString().slice(0,10);
  const rows = await requestRows("eod/" + vendorSymbol, {from,to,period:"d",order:"d"}, token);
  const bar = rows.filter(r => completedAsxTradeDate(r?.date,from,to)).sort((a,b)=>b.date.localeCompare(a.date))[0];
  if (!bar) throw Error("EODHD 尚未发布可核验的已收盘澳股日线。");
  const {date,open,high,low,close,volume} = bar;
  if (![open,high,low,close].every(v=>Number.isFinite(v) && v>0) ||
      high < Math.max(open,low,close) || low > Math.min(open,high,close) ||
      (volume != null && !(Number.isSafeInteger(volume) && volume>=0)))
    throw Error("EODHD 澳股日线的价格或成交量不完整。");
  return {source:"EODHD",symbol:item.symbol,exchange:"ASX",currency:"AUD",quality:"eod",tradeDate:date,
    open,high,low,close,volume:volume ?? null,sourceUrl:"https://eodhd.com/financial-summary/" + vendorSymbol,
    coverage:"澳股常规时段 · 未复权价格",asOf:null,recordedAt:now.toISOString()};
}
