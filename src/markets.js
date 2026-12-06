import { tickPortfolio, portfolioRunStatus, positionQuoteStatus, portfolioSession } from "./portfolio-refresh.js";
export { tickPortfolio, portfolioRunStatus };
import { recordUsage } from "./usage.js";
import { stageHistoryImport } from "./trade-history.js";
import { eodSchema, readPublicEod, syncPublicEod } from "./public-eod.js";
import { watchEodSchema, readWatchEod, syncWatchEod } from "./watch-eod.js";
import { eodhdEligible, fetchEodhdBar } from "./eodhd.js";
import { withPortfolioReferences } from "./portfolio-reference.js";
const LIST = [
  ["AAPL", "苹果"],
  ["NVDA", "英伟达"],
  ["MSFT", "微软"],
  ["GOOG", "Alphabet · C 类"],
  ["GOOGL", "Alphabet · A 类"],
  ["AMZN", "亚马逊"],
  ["META", "Meta Platforms"],
  ["ORCL", "甲骨文", "NYSE"],
  ["INTC", "英特尔"],
  ["AMD", "超威半导体"],
  ["SPCX", "Space Exploration Technologies · A 类"],
  ["BRK-B", "伯克希尔·哈撒韦 B 类", "NYSE"],
  ["ABNB", "爱彼迎"],
  ["BKNG", "Booking Holdings"],
  ["DASH", "DoorDash"],
  ["UBER", "优步", "NYSE"],
  ["TEM", "Tempus AI"],
  ["ALAB", "Astera Labs"],
  // 芯片与半导体
  ["ASML", "阿斯麦"],
  ["TSM", "台积电 ADR", "NYSE"],
  ["AVGO", "博通"],
  ["MU", "美光科技"],
  ["SNDK", "闪迪"],
  ["MRVL", "迈威尔科技"],
  ["CRDO", "Credo Technology"],
  ["COHR", "Coherent", "NYSE"],
  ["LITE", "Lumentum"],
  // AI 服务器、云与数据中心
  ["ANT", "Anthropic · A 类"],
  ["PLTR", "Palantir"],
  ["SMCI", "超微电脑"],
  ["DELL", "戴尔科技", "NYSE"],
  ["ANET", "Arista Networks", "NYSE"],
  ["CSCO", "思科"],
  ["CRWV", "CoreWeave"],
  ["NBIS", "Nebius Group"],
  ["VRT", "Vertiv", "NYSE"],
  ["APH", "安费诺", "NYSE"],
  ["EQIX", "Equinix"],
  ["PSTG", "Pure Storage", "NYSE"],
  // 电力与能源
  ["VST", "Vistra", "NYSE"],
  ["CEG", "Constellation Energy"],
  ["NRG", "NRG Energy", "NYSE"],
  ["GEV", "GE Vernova", "NYSE"],
  ["BE", "Bloom Energy", "NYSE"],
  ["NEE", "NextEra Energy", "NYSE"],
  ["SO", "Southern Company", "NYSE"],
  ["AEP", "American Electric Power"],
  // 其他
  ["TSLA", "特斯拉"],
  ["PANW", "Palo Alto Networks"],
  ["IBKR", "盈透证券"],
  // ETF（含杠杆与反向）
  ["QQQ", "Invesco QQQ · 纳斯达克 100"],
  ["SMH", "VanEck 半导体 ETF"],
  ["TQQQ", "ProShares 三倍做多纳斯达克 100"],
  ["SOXL", "Direxion 三倍做多半导体", "NYSEARCA"],
  ["SOXS", "Direxion 三倍做空半导体", "NYSEARCA"],
  ["SBIT", "ProShares 两倍做空比特币", "NYSEARCA"],
  ["ETHD", "ProShares 两倍做空以太坊", "NYSEARCA"],
  ["BHP.AX", "必和必拓", "ASX"],
  ["WES.AX", "Wesfarmers", "ASX"],
  ["COL.AX", "Coles Group", "ASX"],
];
export const initialWatchlist = LIST.map(
  ([symbol, name, exchange = "NASDAQ"]) => ({
    symbol,
    name,
    exchange,
    currency: exchange === "ASX" ? "AUD" : "USD",
  }),
);
const MIC = { NASDAQ: "XNAS", NYSE: "XNYS", ASX: "XASX", NYSEARCA:"ARCX", NYSEAMERICAN:"XASE", CBOEBZX:"BATS" };
const micExchange = {XNAS:"NASDAQ",XNGS:"NASDAQ",XNMS:"NASDAQ",XNCM:"NASDAQ",XNYS:"NYSE",ARCX:"NYSEARCA",XASE:"NYSEAMERICAN",BATS:"CBOEBZX",XASX:"ASX"};
const EMPTY = () => ({
  watch: [...initialWatchlist],
  accounts: [],
  entries: [],
  events: [],
  fx: null,
  schedule: { enabled: false, time: "07:00" },
});
const json = (body, status = 200) =>
  Response.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
const num = (n) =>
  n === null ||
  n === undefined ||
  String(n).trim() === "" ||
  !Number.isFinite(Number(n))
    ? null
    : Number(n);
const iso = (n) =>
  num(n) > 0 && num(n) < 1e11 ? new Date(num(n) * 1000).toISOString() : null;
function fail(message, status = 400) {
  throw Object.assign(new Error(message), { clientStatus: status });
}
function required(ok, message, status) {
  if (!ok) fail(message, status);
}
function textValue(v, max = 90) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}
function label(v) {
  const s = textValue(v, 45);
  required(
    s && !/[\d\s-]{7,}/.test(s) && !/@/.test(s),
    "请使用简短昵称，不要填写真实账号或邮箱。",
  );
  return s;
}
function symbolValue(v) {
  const s = textValue(v, 20).toUpperCase();
  required(
    /^[A-Z][A-Z0-9]{0,7}([.-][A-Z0-9]{1,4})?$/.test(s),
    "请输入美股代码或带 .AX 的澳股代码。",
  );
  return s;
}
const localDay = (d, zone) =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: zone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d);
const clock = (d, zone) =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: zone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(d);
const zoneFor = (item) =>
  item.exchange === "ASX" ? "Australia/Sydney" : "America/New_York";
function validDay(s) {
  return (
    typeof s === "string" &&
    /^\d{4}-\d\d-\d\d$/.test(s) &&
    Number.isFinite(Date.parse(s)) &&
    new Date(s).toISOString().slice(0, 10) === s
  );
}
function validateSize(state) {
  required(
    JSON.stringify(state).length < 650000,
    "账本已达当前容量，请先备份并归档记录。",
    409,
  );
}
async function initialize(db) {
  await db.batch([
    ...eodSchema(db),
    ...watchEodSchema(db),
    db.prepare(
      "CREATE TABLE IF NOT EXISTS portable_mk_book (owner TEXT PRIMARY KEY, version INTEGER NOT NULL, data TEXT NOT NULL)",
    ),
    db.prepare(
      "CREATE TABLE IF NOT EXISTS portable_mk_quote (owner TEXT NOT NULL, symbol TEXT NOT NULL, data TEXT, lastAttempt INTEGER NOT NULL DEFAULT 0, reason TEXT, PRIMARY KEY(owner,symbol))",
    ),
    db.prepare("CREATE TABLE IF NOT EXISTS portable_mk_daily(owner TEXT NOT NULL,symbol TEXT NOT NULL,data TEXT,lastAttempt INTEGER NOT NULL DEFAULT 0,reason TEXT,PRIMARY KEY(owner,symbol))"),
    db.prepare(
      "CREATE TABLE IF NOT EXISTS portable_mk_filings(owner TEXT NOT NULL,symbol TEXT NOT NULL,attempt INTEGER NOT NULL,data TEXT,error TEXT,checkedAt TEXT,PRIMARY KEY(owner,symbol))",
    ),
    db.prepare(
      "CREATE TABLE IF NOT EXISTS portable_mk_sec_limit(id INTEGER PRIMARY KEY,bucket INTEGER NOT NULL,n INTEGER NOT NULL)",
    ),
    db.prepare(
      "CREATE TABLE IF NOT EXISTS portable_mk_job (owner TEXT NOT NULL, day TEXT NOT NULL, symbol TEXT NOT NULL, PRIMARY KEY(owner,day,symbol))",
    ),
  ]);
}
// Extract only the public watch symbols and exchanges. The rest of portable_mk_book is private.
export async function researchCompanies(db, owner) {
  const builtins = new Map(initialWatchlist.map(({symbol,name,exchange})=>[symbol,{symbol,name,exchange}]));
  const table = await db.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name='portable_mk_book'").first();
  const current = table ? (await db.prepare(
    "SELECT json_extract(w.value,'$.symbol') AS symbol,json_extract(w.value,'$.exchange') AS exchange " +
    "FROM portable_mk_book b,json_each(b.data,'$.watch') w WHERE b.owner=? ORDER BY CAST(w.key AS INTEGER)"
  ).bind(owner).all()).results : [];
  const companies = new Map();
  for (const {symbol,exchange} of current) {
    if (typeof symbol === "string" && /^[A-Z][A-Z0-9]{0,7}([.-][A-Z0-9]{1,4})?$/.test(symbol) &&
        Object.hasOwn(MIC,exchange) && (exchange==="ASX")===symbol.endsWith(".AX"))
      companies.set(symbol,builtins.get(symbol) || {symbol,name:symbol,exchange});
  }
  for (const [symbol,record] of builtins) if (!companies.has(symbol)) companies.set(symbol,record);
  return [...companies.values()];
}

async function readBook(db, owner) {
  const row = await db
    .prepare("SELECT version,data FROM portable_mk_book WHERE owner=?")
    .bind(owner)
    .first();
  return row
    ? { version: row.version, data: JSON.parse(row.data) }
    : { version: 0, data: EMPTY() };
}
async function saveBook(db, owner, book) {
  validateSize(book.data);
  const data = JSON.stringify(book.data);
  const out =
    book.version === 0
      ? await db
          .prepare(
            "INSERT OR IGNORE INTO portable_mk_book(owner,version,data) VALUES(?,1,?)",
          )
          .bind(owner, data)
          .run()
      : await db
          .prepare(
            "UPDATE portable_mk_book SET version=version+1,data=? WHERE owner=? AND version=?",
          )
          .bind(data, owner, book.version)
          .run();
  required(
    out.meta.changes === 1,
    "另一窗口已更新，请重新打开此页后再保存。",
    409,
  );
}
function provider(env) {
  const configured = env.MARKET_STORAGE_APPROVED === "yes";
  const permitted = (v, modes) => (configured && modes.includes(v) ? v : "off");
  return {
    keyPresent: !!env.TWELVE_DATA_API_KEY,
    storageApproved: configured,
    us: permitted(env.MARKET_US_MODE, ["realtime", "delayed", "eod"]),
    asx: permitted(env.MARKET_ASX_MODE, ["eod"]),
    extended: configured && env.MARKET_US_EXTENDED === "yes",
    usHistory: configured && env.MARKET_US_HISTORY_APPROVED === "yes",
    asxHistory: configured && env.MARKET_ASX_HISTORY_APPROVED === "yes",
  };
}
function allowed(p, item) {
  return p.keyPresent && (item.exchange === "ASX" ? p.asx : p.us) !== "off";
}
const dailyAllowed=(p,item)=>p.keyPresent && (item.exchange==="ASX"?p.asxHistory:p.usHistory);
const modeFor=(p,item)=>item.exchange==="ASX"?p.asx:p.us;
function permission(p,item,history=false){
  if(!p.keyPresent)return "missing_key";
  if(!p.storageApproved)return "storage_not_approved";
  if(history?!dailyAllowed(p,item):!allowed(p,item))return "not_entitled";
  return "configured";
}
const timeISO=v=>Number.isFinite(Number(v)) && Number(v)>0?new Date(Number(v)).toISOString():null;
function attempt(row){
  if(!row)return {state:"never",startedAt:null,finishedAt:null};
  let a;
  try{a=JSON.parse(row.reason);}catch{}
  const startedAt=timeISO(row.lastAttempt);
  if(a?.version===1){
    if(a.state==="running" && Date.now()-row.lastAttempt>=60000)return {...a,state:"interrupted",startedAt};
    return {...a,startedAt};
  }
  return {state:row.reason?"failed":row.data?"success":"unknown",detail:row.reason||null,startedAt,finishedAt:null};
}
function parseCache(row){try{return JSON.parse(row?.data||"null");}catch{return null;}}
async function marketRows(db,owner,table){
  const out=await db.prepare("SELECT symbol,data,reason,lastAttempt FROM "+table+" WHERE owner=?").bind(owner).all();
  return Object.fromEntries(out.results.map(r=>[r.symbol,r]));
}
function observed(older,newer){
  if(!older || older.quality!==newer.quality || older.exchange!==newer.exchange || older.currency!==newer.currency)return 1;
  return newer.tradeDate.localeCompare(older.tradeDate) || (newer.asOf||"").localeCompare(older.asOf||"");
}
async function marketCache(db,owner,p,watch){
  const [live,daily]=await Promise.all([marketRows(db,owner,"portable_mk_quote"),marketRows(db,owner,"portable_mk_daily")]);
  const result={};
  const symbols=new Set([...watch.map(i=>i.symbol),...Object.keys(live),...Object.keys(daily)]);
  for(const symbol of symbols){
    const row=live[symbol],hr=daily[symbol],cache=parseCache(row),past=parseCache(hr);
    const spec=watch.find(i=>i.symbol===symbol)||initialWatchlist.find(i=>i.symbol===symbol)||{exchange:cache?.exchange||past?.quote?.exchange||(symbol.endsWith(".AX")?"ASX":"NASDAQ")};
    const hd=permission(p,spec,true),qd=permission(p,spec);
    const history=hd==="configured" && past?.quote?.exchange===spec.exchange?past:null;
    let q=qd==="configured" && cache?.exchange===spec.exchange && cache.quality===modeFor(p,spec)?cache:null;
    const dailyQuote=history?.quote;
    if(dailyQuote && (!q || dailyQuote.tradeDate>q.tradeDate || (dailyQuote.tradeDate===q.tradeDate && !q.close)))q=dailyQuote;
    if(q && !p.extended)q.extended=null;
    const last=attempt(row),dailyAttempt=attempt(hr);
    const useDaily=hd==="configured" && (!allowed(p,spec)||modeFor(p,spec)==="eod") && !!hr;
    const shown=useDaily?dailyAttempt:last;
    result[symbol]={quote:q||null,quotePermission:qd,historyPermission:hd,quoteAttempt:shown,
      lastError:shown.state==="failed"?shown.detail:null,lastAttempt:shown.startedAt,
      history,historyAttempt:dailyAttempt};
  }
  return result;
}
function itemFor(s, book, exchange) {
  const known =
    initialWatchlist.find((i) => i.symbol === s) ||
    book.watch.find((i) => i.symbol === s);
  if (known) return known;
  if (!exchange) return null;
  required(Object.hasOwn(MIC, exchange), "请指定正确交易所。");
  required(
    (exchange === "ASX") === s.endsWith(".AX"),
    "澳股须使用 .AX 后缀，美股请使用美国代码。",
  );
  return {
    symbol: s,
    name: s,
    exchange,
    currency: exchange === "ASX" ? "AUD" : "USD",
  };
}
function matching(meta, item, requireName=true) {
  const expected =
    item.symbol === "BRK-B" ? "BRK.B" : item.symbol.replace(/\.AX$/, "");
  required(
    meta.symbol?.toUpperCase() === expected &&
      meta.currency === item.currency &&
      micExchange[meta.mic_code] === item.exchange,
    "供应商返回的代码、币种或交易所不符，已跳过。",
    502,
  );
  if (item.symbol === "SPCX" && (requireName || meta.name || meta.instrument_name))
    required(
      /Space\s*(Exploration|X)/i.test(meta.name || "") ||
        /Space\s*(Exploration|X)/i.test(meta.instrument_name || ""),
      "供应商尚未确认 SPCX 的发行人，已跳过。",
      502,
    );
}
async function marketFetch(env, endpoint, params) {
  const url = new URL("https://api.twelvedata.com/" + endpoint);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const controller = new AbortController(),
    timer = setTimeout(() => controller.abort(), 8500);
  try {
    const r = await fetch(url, {
      headers: { Authorization: "apikey " + env.TWELVE_DATA_API_KEY },
      signal: controller.signal,
      redirect: "manual",
    });
    const b = await r.json().catch(()=>null);
    const status=Number(b?.code)||r.status;
    if(!r.ok || !b || b.status==="error"){
      const [code,message] = status===429 ? ["provider_rate_limited","行情供应商暂时限流或额度已用完。"] :
        [401,403].includes(status)?["provider_denied","供应商拒绝了密钥或订阅权限。"]:
        status===404?["not_found","供应商没有该证券的行情。"]:["provider_error","供应商未返回可用行情。"];
      throw Object.assign(new Error(message),{clientStatus:502,code});
    }
    await recordUsage(env, {
      service: "Twelve Data",
      operation: endpoint === "time_series" ? "日终行情" : "行情快照",
      status: "成功",
    });
    return b;
  } catch (e) {
    await recordUsage(env, {
      service: "Twelve Data",
      operation: "行情更新",
      status: ({provider_rate_limited:"供应商限流",provider_denied:"供应商拒绝授权",not_found:"无该证券数据",provider_error:"来源异常"})[e.code] || "网络错误",
    });
    throw e;
  } finally {
    clearTimeout(timer);
  }
}
function baseBar(item, bar, prev, quality, tradeDate, asOf, recordedAt) {
  const price = num(bar.close),
    previous = num(prev);
  required(
    price > 0 && validDay(tradeDate),
    "供应商缺少可核验价格或交易日。",
    502,
  );
  required(
    item.symbol !== "SPCX" || tradeDate >= "2026-06-12",
    "此交易日早于 SpaceX 上市。",
    502,
  );
  return {
    source: "Twelve Data",
    exchange: item.exchange,
    currency: item.currency,
    quality,
    price,
    previous,
    close: null,
    open: num(bar.open),
    high: num(bar.high),
    low: num(bar.low),
    volume: num(bar.volume),
    tradeDate,
    asOf,
    recordedAt,
    change: previous > 0 ? price - previous : null,
    percent: previous > 0 ? (price / previous - 1) * 100 : null,
    extended: null,
    session: "unknown",
  };
}
async function getEodQuote(env,item,params) {
  const raw=await marketFetch(env,"eod",{...params,prepost:"false"});
  matching(raw,item,false);
  const date=raw.datetime?.slice(0,10),now=new Date();
  const calendar=portfolioSession(now,item.exchange==="ASX");
  required(validDay(date)&&date<=calendar.completed,"尚无可核实的已完成交易日收盘行情。",502);
  const quote=baseBar(item,raw,null,"eod",date,null,now.toISOString());
  quote.close=quote.price;
  return quote;
}
async function getProviderQuote(env, item) {
  const p = provider(env),
    mode = item.exchange === "ASX" ? p.asx : p.us;
  required(
    allowed(p, item),
    "请先在服务端配置此市场的供应商密钥及个人展示、保存权限。",
    409,
  );
  const params = {
    symbol:
      item.symbol === "BRK-B" ? "BRK.B" : item.symbol.replace(/\.AX$/, ""),
    mic_code: MIC[item.exchange],
  };
  const now = new Date();
  if (mode === "eod") return getEodQuote(env,item,params);
  const res = await marketFetch(env, "quote", params);
  matching(res, item);
  required(!res.is_extended_hours, "供应商未返回常规时段行情。", 502);
  const at = iso(res.last_quote_at);
  const q = baseBar(
    item,
    res,
    res.previous_close,
    mode,
    res.datetime?.slice(0, 10),
    at,
    now.toISOString(),
  );
  required(q.tradeDate<=localDay(now,zoneFor(item)), "供应商返回未来交易日。",502);
  q.session =
    res.is_market_open === true
      ? "open"
      : res.is_market_open === false
        ? "closed"
        : "unknown";
  // A closed exchange before the regular session may still have yesterday's completed regular bar.
  if (q.session === "closed" && q.tradeDate < localDay(now, zoneFor(item)))
    q.close = q.price;
  if (
    q.session === "closed" &&
    q.tradeDate === localDay(now, zoneFor(item)) &&
    clock(now, zoneFor(item)) >= "16:00"
  )
    q.close = q.price;
  if (p.extended && item.exchange !== "ASX") {
    try {
      const ex = await marketFetch(env, "quote", {
        ...params,
        prepost: "true",
      });
      matching(ex, item);
      const extAt = iso(
        ex.extended_timestamp || (ex.is_extended_hours && ex.timestamp),
      );
      const price = num(
        ex.extended_price ?? (ex.is_extended_hours ? ex.close : null),
      );
      if (extAt && price > 0) {
        const time = clock(new Date(extAt), "America/New_York");
        q.extended = {
          price,
          asOf: extAt,
          session:
            time < "09:30" ? "盘前" : time >= "16:00" ? "盘后" : "延长时段",
        };
      }
    } catch {
      q.extendedError = "本次未取得延长时段记录。";
    }
  }
  return q;
}
async function fetchDaily(env,item,count){
  const symbol=item.symbol==="BRK-B"?"BRK.B":item.symbol.replace(/\.AX$/,"");
  const params={symbol,mic_code:MIC[item.exchange]};
  // The vendor's latest EOD date handles holidays, early closes, and finalisation lag.
  const end=await marketFetch(env,"eod",params);
  matching(end,item,false);
  const cutoff=end.datetime?.slice(0,10),now=new Date(),close=num(end.close);
  required(validDay(cutoff)&&cutoff<=localDay(now,zoneFor(item))&&close>0,"供应商未提供可信的收盘日期。",502);
  const session=portfolioSession(now,item.exchange==="ASX");
  required(!session.publishedCalendar||cutoff<=session.completed,"最近交易日尚未收盘，已保留上次日线。",502);
  const data=await marketFetch(env,"time_series",{...params,interval:"1day",outputsize:String(count),end_date:cutoff+" 23:59:59",adjust:"none",order:"desc"});
  matching(data.meta||{},item,false);
  const uniq=new Map();
  for(const val of data.values||[]){
    const date=val.datetime?.slice(0,10);
    if(!validDay(date)||date>cutoff||(item.symbol==="SPCX" && date<"2026-06-12")||uniq.has(date))continue;
    const open=num(val.open),high=num(val.high),low=num(val.low),c=num(val.close),volume=num(val.volume);
    required(open>0 && low>0 && c>0 && high>=Math.max(open,c) && low<=Math.min(open,c) && (volume===null || volume>=0),"日线 OHLCV 字段无效，已保留上次数据。",502);
    uniq.set(date,{date,open,high,low,close:c,volume});
  }
  const bars=[...uniq.values()].sort((a,b)=>a.date.localeCompare(b.date)).slice(-count),last=bars.at(-1);
  required(last?.date===cutoff && Math.abs(last.close-close)<=Math.max(1e-5,Math.abs(close)*0.000001),"已发布收盘价和日线暂未同步。",502);
  const q=baseBar(item,last,bars.at(-2)?.close,"eod",last.date,null,now.toISOString());q.close=last.close;
  return {bars:bars.slice(-10),quote:q};
}
async function refreshCache(env,owner,item,table,fetchData){
  const db=env.DB,now=Date.now(),running=JSON.stringify({version:1,state:"running",finishedAt:null});
  const lock=await db.prepare("INSERT INTO "+table+"(owner,symbol,lastAttempt,reason) VALUES(?,?,?,?) ON CONFLICT(owner,symbol) DO UPDATE SET lastAttempt=excluded.lastAttempt,reason=excluded.reason WHERE lastAttempt < ?").bind(owner,item.symbol,now,running,now-60000).run();
  required(lock.meta.changes===1,"刚刚尝试过更新。请等一分钟后再试。",429);
  try{
    const fresh=await fetchData(),row=await db.prepare("SELECT data FROM "+table+" WHERE owner=? AND symbol=?").bind(owner,item.symbol).first(),previous=parseCache(row);
    const isDaily=table==="portable_mk_daily",order=observed(isDaily?previous?.quote:previous,isDaily?fresh.quote:fresh);
    const value=order<0?previous:fresh,final={version:1,state:"success",result:order<0?"older":order===0?"same":"new",finishedAt:new Date().toISOString()};
    await db.prepare("UPDATE "+table+" SET data=?,reason=? WHERE owner=? AND symbol=? AND lastAttempt=?").bind(JSON.stringify(value),JSON.stringify(final),owner,item.symbol,now).run();
    return value;
  }catch(e){
    const detail=e.clientStatus?e.message:"行情服务连接失败或超时。";
    const final={version:1,state:"failed",code:e.code||(e.clientStatus?"invalid_response":"network"),detail,finishedAt:new Date().toISOString()};
    await db.prepare("UPDATE "+table+" SET reason=? WHERE owner=? AND symbol=? AND lastAttempt=?").bind(JSON.stringify(final),owner,item.symbol,now).run();
    fail(detail,e.clientStatus||502);
  }
}
async function updateDaily(env,owner,item){
  required(dailyAllowed(provider(env),item),"尚未授权保存此市场的历史日线。",409);
  return refreshCache(env,owner,item,"portable_mk_daily",()=>fetchDaily(env,item,11));
}
async function updateQuote(env,owner,item){
  const p=provider(env);
  if(dailyAllowed(p,item) && (!allowed(p,item)||modeFor(p,item)==="eod"))return (await updateDaily(env,owner,item)).quote;
  required(allowed(p,item),"尚未配置此市场的行情权限和服务端密钥。",409);
  return refreshCache(env,owner,item,"portable_mk_quote",()=>getProviderQuote(env,item));
}
// Positions are derived exclusively from dated ledger entries in registered accounts.
export async function heldMarketData(env, owner) {
  await initialize(env.DB);
  const {data}=await readBook(env.DB,owner);
  const accounts=new Set(data.accounts.map(a=>a.id));
  const entries=data.entries.filter(t=>accounts.has(t.account));
  const byKey=new Map(), latest=new Map();
  for(const t of entries) {
    const k=[t.account,t.symbol,t.currency].join("|");
    if(!latest.has(k)||t.date>latest.get(k))latest.set(k,t.date);
  }
  const entitlement=provider(env);
  for(const pos of ledger(entries)) {
    if(!(pos.quantity>0))continue;
    const {symbol,currency}=pos, k=symbol+"|"+currency;
    const lastEntry=latest.get([pos.account,symbol,currency].join("|"));
    if(byKey.has(k)){const target=byKey.get(k);if(lastEntry>target.lastEntry)target.lastEntry=lastEntry;continue;}
    const known=itemFor(symbol,data);
    const au=symbol.endsWith(".AX");
    const item={symbol,currency,name:known?.name||symbol,exchange:known?.exchange||(au?"ASX":null),lastEntry};
    if(currency!==(au?"AUD":"USD"))item.issue="账本币种与证券计价币种不匹配。";
    else if(!allowed(entitlement,item)&&!dailyAllowed(entitlement,item))item.issue="该市场尚未配置可用于持仓估值的行情与存储权限。";
    byKey.set(k,item);
  }
  const targets=[...byKey.values()];
  return {targets,quotes:await marketCache(env.DB,owner,entitlement,targets.filter(i=>i.exchange))};
}
export async function refreshHeldPrice(env,owner,target) {
  const p=provider(env),item={...target};
  required(!item.issue && (allowed(p,item)||dailyAllowed(p,item)),"此证券没有获准的估值来源。",409);
  const symbol=item.symbol==="BRK-B"?"BRK.B":item.symbol.replace(/\.AX$/,"");
  if(!item.exchange) {
    const directory=await marketFetch(env,"symbol_search",{symbol,outputsize:"30"});
    const matches=(directory.data||[]).filter(r=>r.symbol===symbol && r.currency===item.currency &&
      ["US","United States","United States of America"].includes(r.country) && Object.hasOwn(micExchange,r.mic_code));
    const markets=[...new Set(matches.map(r=>micExchange[r.mic_code]))];
    required(markets.length===1,"尚未唯一核实该持仓证券的上市市场。",409);
    item.exchange=markets[0];
  }
  if(dailyAllowed(p,item)) return (await updateDaily(env,owner,item)).quote;
  return updateQuote(env,owner,item);
}

export function ledger(entries, quotes = {}, valuationAt = null) {
  const groups = new Map();
  for (const t of [...entries].sort(
    (a, b) => a.date.localeCompare(b.date) || a.sequence - b.sequence,
  )) {
    const key = [t.account, t.symbol, t.currency].join("|");
    if (!groups.has(key))
      groups.set(key, {
        account: t.account,
        symbol: t.symbol,
        currency: t.currency,
        quantity: 0,
        basis: 0,
        realized: 0,
        start: t.date,
        history: [],
      });
    const row = groups.get(key);
    if (t.kind === "opening") {
      row.quantity = t.quantity;
      row.basis =
        t.quantity === 0 ? 0 : t.price === null ? null : t.quantity * t.price;
      row.realized = 0;
      row.start = t.date;
      row.history = [];
    } else if (t.kind === "buy") {
      row.quantity += t.quantity;
      if (row.basis !== null) row.basis += t.price * t.quantity + t.fee;
    } else {
      required(
        t.quantity <= row.quantity + 1e-9,
        "这笔卖出超出该账户当日已录入的数量，请核对日期与数量。",
      );
      const cost =
        row.basis === null ? null : (row.basis * t.quantity) / row.quantity;
      row.realized =
        cost === null || row.realized === null
          ? null
          : row.realized + t.quantity * t.price - t.fee - cost;
      row.quantity -= t.quantity;
      row.basis = cost === null ? null : row.basis - cost;
      if (Math.abs(row.quantity) < 1e-9) {
        row.quantity = 0;
        row.basis = 0;
      }
    }
    row.history.push(t);
  }
  return [...groups.values()].map((row) => {
    const q = quotes[row.symbol]?.quote;
    const last = row.history.at(-1);
    // A screenshot describes the exact opening balance. A later trade invalidates that valuation.
    const snapshot = last.kind === "opening" ? last.brokerSnapshot : null;
    const priceStatus=valuationAt?positionQuoteStatus(row,q,valuationAt,last.date):null;
    const usable =
      q &&
      q.currency === row.currency && priceStatus?.quoteState !== "missing" &&
      q.tradeDate >= last.date && (!snapshot || q.tradeDate > last.date);
    const fromBroker = snapshot && !usable;
    const marketValue =
      row.quantity === 0 ? 0 : usable ? row.quantity * q.price :
        fromBroker ? snapshot.marketValue ?? row.quantity * snapshot.lastPrice : null;
    const unrealized =
      fromBroker && snapshot.unrealized != null ? snapshot.unrealized : marketValue !== null && row.basis !== null
        ? marketValue - row.basis
        : null;
    const total =
      unrealized !== null && row.realized !== null
        ? unrealized + row.realized
        : null;
    let dayPnl = null;
    if (usable && q.previous > 0) {
      const trades = row.history.filter((t) => t.date === q.tradeDate);
      if (!trades.some((t) => t.kind === "opening") && q.asOf && !trades.length)
        dayPnl = row.quantity * (q.price - q.previous);
      if (
        !trades.some((t) => t.kind === "opening") &&
        (q.quality === "eod" || q.close !== null)
      ) {
        const buy = trades.filter((t) => t.kind === "buy"),
          sell = trades.filter((t) => t.kind === "sell");
        const oldQuantity =
          row.quantity -
          buy.reduce((v, t) => v + t.quantity, 0) +
          sell.reduce((v, t) => v + t.quantity, 0);
        const flow =
          sell.reduce((v, t) => v + t.price * t.quantity - t.fee, 0) -
          buy.reduce((v, t) => v + t.price * t.quantity + t.fee, 0);
        dayPnl = marketValue + flow - oldQuantity * q.previous;
      }
    }
    const { history, ...record } = row;
    return {
      ...record,
      marketValue,
      unrealized,
      total,
      dayPnl: fromBroker ? snapshot.dayPnl ?? null : priceStatus?.quoteState==="stale" ? null : dayPnl,
      ...(priceStatus||{}),
      valuationSource: usable ? "quote" : fromBroker ? "broker" : null,
      ...(snapshot ? {brokerSnapshot:snapshot} : {}),
      quoteDate: usable ? q.tradeDate : null,
    };
  });
}

function brokerObservation(item, accountTotal) {
  const keys = accountTotal ? ["marketValue", "basis", "total", "dayPnl"] :
    ["marketValue", "lastPrice", "unrealized", "dayPnl"];
  required(item.currency === "USD" || item.currency === "AUD", "请填写明确的美元或澳元币种。");
  required(validDay(item.confirmedOn) && item.confirmedOn <= localDay(new Date(), "Australia/Brisbane"),
    "请填写有效的布里斯班核对日期。");
  const result = {currency:item.currency, confirmedOn:item.confirmedOn};
  if (item.displayTime != null && item.displayTime !== "") {
    required(typeof item.displayTime === "string" && /^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d$/.test(item.displayTime),
      "截图显示时刻须按 HH:mm:ss 填写。");
    result.displayTime = item.displayTime;
  }
  for (const key of keys) {
    if (item[key] == null) continue;
    const amount = item[key];
    required(Number.isFinite(amount) && Math.abs(amount) <= 1e15 &&
      (!["marketValue","basis","lastPrice"].includes(key) || amount >= 0), "截图金额无效，请检查数值及币种。");
    result[key] = amount;
  }
  required(result.marketValue != null || (!accountTotal && result.lastPrice != null),
    accountTotal ? "账户汇总需要截图中的市值。" : "请提供截图中的证券市值或最后价格。");
  return result;
}

function stageBrokerValuations(book, input) {
  const d = book.data;
  required(Number.isSafeInteger(input.version) && input.version >= 0, "缺少有效的账本版本。");
  const items = input.items ?? [], accounts = input.accounts ?? [];
  required(Array.isArray(items) && Array.isArray(accounts) && items.length + accounts.length >= 1 &&
    items.length + accounts.length <= 150, "每批可保存 1 至 150 项券商截图数据。");
  const seen = new Set();
  let changed = 0;
  function accountId(item) {
    required(item && typeof item === "object" && typeof item.account === "string" && item.account,
      "截图记录需要明确的账本账户。");
    const matches = d.accounts.filter(a => a.id === item.account || a.alias === item.account);
    required(matches.length === 1, "账户昵称不存在或有重名，请使用唯一账户。");
    return matches[0].id;
  }
  function needsUpdate(key, oldValue, newValue) {
    required(!seen.has(key), "同一批中有重复的截图记录。");
    seen.add(key);
    if (JSON.stringify(oldValue) === JSON.stringify(newValue)) return false;
    changed++;
    return true;
  }
  for (const item of items) {
    const account = accountId(item);
    const symbol = symbolValue(item.symbol);
    required(Number.isFinite(item.quantity) && item.quantity > 0 && validDay(item.date), "请核对证券数量及交易所日期。");
    const value = {...brokerObservation(item,false), date:item.date};
    const matches = d.entries.filter(e => e.kind === "opening" && e.account === account && e.symbol === symbol &&
      e.currency === item.currency && e.date === item.date && e.confirmedOn === item.confirmedOn && e.quantity === item.quantity);
    required(matches.length === 1, "该证券未唯一匹配已核对的持仓，请检查账户、数量、币种及日期。", 409);
    const opening = matches[0];
    if (needsUpdate(opening.id, opening.brokerSnapshot, value)) opening.brokerSnapshot = value;
  }
  for (const item of accounts) {
    const account = accountId(item);
    const value = {account, ...brokerObservation(item,true)};
    required(d.entries.some(e => e.kind === "opening" && e.account === account && e.confirmedOn === item.confirmedOn),
      "账户汇总未匹配该核对日的持仓。",409);
    const saved = d.accountSnapshots ??= [];
    const i = saved.findIndex(a => a.account === account && a.currency === item.currency && a.confirmedOn === item.confirmedOn);
    if (needsUpdate([account,item.currency,item.confirmedOn].join("|"), saved[i], value)) {
      if (i < 0) saved.push(value);
      else saved[i] = value;
    }
  }
  if (changed) required(input.version === book.version, "另一窗口已更新，请重新打开此页后再保存。",409);
  return {ok:true,changed,skipped:seen.size-changed};
}

function makeEntry(body, book) {
  const account = book.accounts.find((x) => x.id === body.account);
  required(account, "请选择有效账户。");
  const kind = body.kind,
    symbol = symbolValue(body.symbol),
    currency = body.currency;
  required(
    ["opening", "buy", "sell"].includes(kind) &&
      ["USD", "AUD"].includes(currency),
    "请选择记录类型与币种。",
  );
  const date = body.date,
    zone = symbol.endsWith(".AX") ? "Australia/Sydney" : "America/New_York";
  required(
    validDay(date) && date <= localDay(new Date(), zone),
    "请填写不晚于交易所当日的有效交易日期。",
  );
  const confirmedOn = kind === "opening" ? body.confirmedOn : null;
  if (confirmedOn != null && confirmedOn !== "")
    required(validDay(confirmedOn) && confirmedOn <= localDay(new Date(), "Australia/Brisbane"),
      "请填写不晚于布里斯班今天的有效核对日期。");
  required(
    symbol !== "SPCX" || date >= "2026-06-12",
    "当前 SPCX 指 SpaceX；旧 ETF 的记录请核对后使用 SPCK。",
  );
  const quantity = num(body.quantity),
    price = num(body.price),
    fee = num(body.fee ?? 0);
  required(
    quantity !== null &&
      quantity >= 0 &&
      quantity <= 1e12 &&
      (kind === "opening" || quantity > 0),
    "请输入有效数量。",
  );
  required(
    (price === null &&
      kind === "opening" &&
      (body.price == null || body.price === "")) ||
      (price !== null &&
        price >= 0 &&
        price <= 1e12 &&
        (kind === "opening" || price > 0)),
    "请输入有效的单位价格。",
  );
  required(fee !== null && fee >= 0 && fee <= 1e10, "费用须为非负数。");
  required(
    typeof body.id === "string" && /^[\da-f-]{36}$/i.test(body.id),
    "缺少有效的记录标识。",
  );
  return {
    id: body.id,
    account: account.id,
    kind,
    symbol,
    currency,
    date,
    ...(confirmedOn ? { confirmedOn } : {}),
    quantity,
    price,
    fee: kind === "opening" ? 0 : fee,
    sequence: book.entries.length,
  };
}
function parseEvent(b, symbol) {
  const title = textValue(b.title, 180),
    kind = b.kind,
    date = b.date;
  required(
    title && ["news", "event", "earnings"].includes(kind) && validDay(date),
    "请填写标题、类别和有效日期。",
  );
  let link;
  try {
    link = new URL(b.url);
  } catch {
    fail("请提供原始来源 HTTPS 链接。");
  }
  required(
    link.protocol === "https:" &&
      !link.username &&
      !link.password &&
      link.href.length < 2000,
    "请提供有效的 HTTPS 来源。",
  );
  return {
    symbol,
    title,
    kind,
    date,
    url: link.href,
    checkedAt: new Date().toISOString(),
    confirmed: b.confirmed === true,
  };
}
const cikBySymbol = {
  AAPL: 320193,
  NVDA: 1045810,
  MSFT: 789019,
  GOOG: 1652044,
  GOOGL: 1652044,
  AMZN: 1018724,
  META: 1326801,
  ORCL: 1341439,
  INTC: 50863,
  AMD: 2488,
  SPCX: 1181412,
  "BRK-B": 1067983,
  ABNB: 1559720,
  BKNG: 1075531,
  DASH: 1792789,
  UBER: 1543151,
  TEM: 1717115,
  ALAB: 1736297,
};
function secEnabled(env) {
  return (
    typeof env.SEC_CONTACT_EMAIL === "string" &&
    /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(
      env.SEC_CONTACT_EMAIL,
    )
  );
}
async function filingsRow(db, owner, symbol) {
  const row = await db
    .prepare(
      "SELECT data,error,checkedAt FROM portable_mk_filings WHERE owner=? AND symbol=?",
    )
    .bind(owner, symbol)
    .first();
  return {
    events: row?.data ? JSON.parse(row.data) : [],
    error: row?.error || null,
    checkedAt: row?.checkedAt || null,
  };
}
async function refreshFilings(env, owner, symbol) {
  required(secEnabled(env), "请先配置 SEC 公开数据访问的联系邮箱。", 409);
  const cik = cikBySymbol[symbol],
    db = env.DB,
    now = Date.now();
  required(cik, "此证券暂未绑定 SEC 发行人，可手动保存披露。", 409);
  const lock = await db
    .prepare(
      "INSERT INTO portable_mk_filings(owner,symbol,attempt) VALUES(?,?,?) ON CONFLICT(owner,symbol) DO UPDATE SET attempt=excluded.attempt WHERE portable_mk_filings.attempt < ?",
    )
    .bind(owner, symbol, now, now - 300000)
    .run();
  required(lock.meta.changes === 1, "五分钟内已发出过此公司的披露更新。", 429);
  let status = "网络错误";
  const ctl = new AbortController(),
    timer = setTimeout(() => ctl.abort(), 8000);
  try {
    const bucket = Math.floor(now / 1000);
    const rate = await db
      .prepare(
        "INSERT INTO portable_mk_sec_limit(id,bucket,n) VALUES(1,?,1) ON CONFLICT(id) DO UPDATE SET bucket=excluded.bucket,n=CASE WHEN excluded.bucket=portable_mk_sec_limit.bucket THEN portable_mk_sec_limit.n+1 ELSE 1 END WHERE portable_mk_sec_limit.bucket<>excluded.bucket OR portable_mk_sec_limit.n<5",
      )
      .bind(bucket)
      .run();
    required(
      rate.meta.changes === 1,
      "当前披露请求过于集中，请稍后再试。",
      429,
    );
    const r = await fetch(
      "https://data.sec.gov/submissions/CIK" +
        String(cik).padStart(10, "0") +
        ".json",
      {
        headers: {
          "User-Agent": "JackInsight/1.0 " + env.SEC_CONTACT_EMAIL,
          Accept: "application/json",
        },
        redirect: "manual",
        signal: ctl.signal,
      },
    );
    status = String(r.status);
    required(r.ok, "SEC 暂未允许此请求或服务繁忙，请稍后再试。", 502);
    const data = await r.json(),
      recent = data?.filings?.recent;
    required(
      Number(data.cik) === cik &&
        data.tickers?.some((t) => t.replace(".", "-") === symbol) &&
        Array.isArray(recent?.form),
      "SEC 返回的发行人或表格信息不匹配。",
      502,
    );
    const items = [],
      checkedAt = new Date().toISOString();
    for (let j = 0; j < recent.form.length && items.length < 15; j++) {
      const form = recent.form[j],
        accession = recent.accessionNumber?.[j],
        published = recent.filingDate?.[j],
        period = recent.reportDate?.[j];
      if (
        !["8-K", "8-K/A", "10-K", "10-Q", "10-K/A", "10-Q/A"].includes(form) ||
        !validDay(published) ||
        !/^\d{10}-\d{2}-\d{6}$/.test(accession)
      )
        continue;
      const periodic = form.startsWith("10-"),
        results = (recent.items?.[j] || "")
          .split(",")
          .map((v) => v.trim())
          .includes("2.02");
      const title = periodic
        ? (form.startsWith("10-K") ? "年度报告" : "季度报告") + "已提交"
        : results
          ? "经营业绩公告已提交"
          : "重大事项公告已提交";
      items.push({
        symbol,
        kind: periodic ? "earnings" : results ? "news" : "event",
        date: published,
        title:
          title +
          " · " +
          form +
          (validDay(period) ? "（报告期／事件日期 " + period + "）" : ""),
        url:
          "https://www.sec.gov/Archives/edgar/data/" +
          cik +
          "/" +
          accession.replaceAll("-", "") +
          "/" +
          accession +
          "-index.htm",
        checkedAt,
        confirmed: true,
      });
    }
    await db
      .prepare(
        "UPDATE portable_mk_filings SET data=?,error=NULL,checkedAt=? WHERE owner=? AND symbol=? AND attempt=?",
      )
      .bind(JSON.stringify(items), checkedAt, owner, symbol, now)
      .run();
    status = "成功";
    return { count: items.length, checkedAt };
  } catch (e) {
    const message = e.clientStatus ? e.message : "SEC 连接中断或数据不可读取。";
    await db
      .prepare(
        "UPDATE portable_mk_filings SET error=? WHERE owner=? AND symbol=? AND attempt=?",
      )
      .bind(message, owner, symbol, now)
      .run();
    fail(message, e.clientStatus || 502);
  } finally {
    clearTimeout(timer);
    await recordUsage(env, {
      service: "SEC EDGAR",
      operation: "查询公司披露",
      status,
    });
  }
}

export async function tickCompanyNews(env, owner = env.OWNER_KEY || "jack") {
  await initialize(env.DB);
  const book=await readBook(env.DB,owner);
  const {updateCompanyNews}=await import("./company-news.js");
  const result=await updateCompanyNews(env,owner,book.data.watch,{scheduled:true});
  return result.skipped ? "skipped" : result.status;
}

function watchEntitlement(env,p,item) {
  if (dailyAllowed(p,item)) return "history";
  if (eodhdEligible(env,item)) return "eodhd";
  if (allowed(p,item) && modeFor(p,item)==="eod") return "eod";
  return null;
}
function runWatchSync(env,owner,book,scheduled) {
  const p=provider(env);
  return syncWatchEod(env.DB,owner,book,scheduled,item=>watchEntitlement(env,p,item),async (item,entitlement)=>{
    if (entitlement==="eodhd") return fetchEodhdBar(env,item);
    if (entitlement==="history") return (await updateDaily(env,owner,item)).quote;
    return updateQuote(env,owner,item);
  });
}
export async function tickWatchEod(env,owner=env.OWNER_KEY||"jack") {
  if (!env.DB) return;
  await initialize(env.DB);
  const {data}=await readBook(env.DB,owner);
  return runWatchSync(env,owner,data,true);
}
export async function readWatchSnapshot(env,owner,book,now=new Date()) {
  const p=provider(env),quotes=await marketCache(env.DB,owner,p,book.watch);
  return readWatchEod(env.DB,owner,book,quotes,item=>watchEntitlement(env,p,item),now);
}

export async function tickMarkets(env, owner = env.OWNER_KEY || "jack") {
  if (!env.DB)
    return { attempted: 0 };
  await initialize(env.DB);
  const { data } = await readBook(env.DB, owner),
    now = new Date(),
    day = localDay(now, "Australia/Brisbane");
  await runWatchSync(env,owner,data,true);
  if (
    !data.schedule.enabled ||
    clock(now, "Australia/Brisbane") < data.schedule.time
  )
    return { attempted: 0 };
  const prev = await env.DB.prepare(
    "SELECT symbol FROM portable_mk_job WHERE owner=? AND day=?",
  )
    .bind(owner, day)
    .all();
  const done = new Set(prev.results.map((r) => r.symbol));
  let attempted = 0;
  const candidates = data.watch.filter(
    (i) =>
      (allowed(provider(env), i) || dailyAllowed(provider(env),i) ||
        (secEnabled(env) && cikBySymbol[i.symbol])) &&
      !done.has(i.symbol),
  );
  for (const item of candidates.slice(0, 3)) {
    const lock = await env.DB.prepare(
      "INSERT OR IGNORE INTO portable_mk_job VALUES(?,?,?)",
    )
      .bind(owner, day, item.symbol)
      .run();
    if (lock.meta.changes) {
      attempted++;
      if (allowed(provider(env), item) || dailyAllowed(provider(env),item))
        try {
          await updateQuote(env, owner, item);
        } catch {
          /* Last error is retained with the snapshot. */
        }
      if (dailyAllowed(provider(env),item) && ["realtime","delayed"].includes(modeFor(provider(env),item))) {
        try { await updateDaily(env,owner,item); } catch { /* Daily history retains its own failure and previous snapshot. */ }
      }
      if (secEnabled(env) && cikBySymbol[item.symbol])
        try {
          await refreshFilings(env, owner, item.symbol);
        } catch {
          /* The last source result stays available. */
        }
    }
  }
  return { attempted, remaining: Math.max(0, candidates.length - attempted) };
}
export async function marketsApi(request, env, path, owner) {
  if (!path.startsWith("/api/markets/")) return null;
  try {
    required(owner, "请先登录。", 401);
    required(env.DB, "服务端数据库尚未配置。", 503);
    const db = env.DB,
      p = provider(env),
      route = path.slice("/api/markets/".length);
    if(route==="portfolio-refresh" && request.method==="GET") return json(await portfolioRunStatus(env,owner));
    await initialize(db);
    const book = await readBook(db, owner),
      d = book.data;
    if (route==="watch-eod") {
      required(["GET","POST"].includes(request.method),"请求方式不支持。",405);
      if (request.method==="POST") {
        const body=await request.json().catch(()=>null);
        required(body && typeof body==="object" && !Array.isArray(body) && !Object.keys(body).length,"请从关注行情页更新。");
        await runWatchSync(env,owner,d,false);
      }
      return json(await readWatchSnapshot(env,owner,d));
    }
    if(route==="portfolio-refresh") {
      required(request.method==="POST","请求方式不支持。",405);
      const b=await request.json().catch(()=>null);
      required(b && typeof b==="object" && !Array.isArray(b) && Object.keys(b).every(k=>k==="action") && (b.action===undefined||b.action==="refresh"),"请使用持仓估值更新入口。");
      return json(await tickPortfolio(env,{owner,manual:true}));
    }
    if (route === "company-news") {
      const { companyNewsApi } = await import("./company-news.js");
      return await companyNewsApi(request,env,owner,d.watch);
    }

    if (request.method === "GET") {
      const quotes = await marketCache(db, owner, p, d.watch);
      if (route === "watchlist") {
        const publicBars=await readPublicEod(db,owner,d.watch);
        return json({
          items: d.watch.map(i=>{const {history,...summary}=quotes[i.symbol];return {...i,...summary,...publicBars[i.symbol]};}),
          provider: p,
          schedule: d.schedule,
          version: book.version,
        });
      }
      if (route.startsWith("stock/")) {
        const s = symbolValue(route.slice(6)),
          i = itemFor(s, d);
        required(i, "请先将该股票加入关注。", 404);
        const filings = await filingsRow(db, owner, s),
          manual = d.events.filter((e) => e.symbol === s),
          seen = new Set(manual.map((e) => e.url));
        return json({
          item:{...i,quote:null,quotePermission:permission(p,i),historyPermission:permission(p,i,true),...quotes[s],...(await readPublicEod(db,owner,[i]))[s]},
          watched: d.watch.some((w) => w.symbol === s),
          events: [
            ...manual,
            ...filings.events.filter((e) => !seen.has(e.url)),
          ],
          filings: {
            supported: !!cikBySymbol[s],
            enabled: secEnabled(env),
            error: filings.error,
            checkedAt: filings.checkedAt,
          },
          provider: p,
          version: book.version,
        });
      }
      if (route === "portfolio")
        return json({
          accounts: d.accounts,
          entries: d.entries,
          accountSnapshots: d.accountSnapshots || [],
          historyReports: d.historyReports || [],
          positions: await withPortfolioReferences(db,owner,ledger(d.entries, quotes, new Date()),d.entries,portfolioSession(new Date(),false).completed),
          refresh: await portfolioRunStatus(env,owner),
          fx: d.fx,
          version: book.version,
        });
      fail("未找到该市场入口。", 404);
    }
    required(request.method === "POST", "请求方式不支持。", 405);
    let b;
    try {
      b = await request.json();
    } catch {
      fail("请输入有效记录。");
    }
    required(b && typeof b === "object", "请输入有效记录。");
    if (route === "filings") {
      const s = symbolValue(b.symbol);
      required(
        d.watch.some((w) => w.symbol === s),
        "请先添加该证券。",
      );
      return json(await refreshFilings(env, owner, s));
    }
    if (route === "eod-refresh") return json(await syncPublicEod(db,owner,d.watch));
    if (route === "history-refresh") {
      const s=symbolValue(b.symbol),item=d.watch.find(i=>i.symbol===s);
      required(item,"请先关注该证券。");
      return json(await updateDaily(env,owner,item));
    }
    if (route === "refresh") {
      const symbol = symbolValue(b.symbol),
        item = d.watch.find((w) => w.symbol === symbol);
      required(item, "请先添加需要更新的代码。");
      return json({ quote: await updateQuote(env, owner, item) });
    }
    if (route === "history-import") {
      const result = stageHistoryImport(book, b);
      if (!result.repeated) await saveBook(db,owner,book);
      return json({ok:true, ...result});
    }
    if (route === "broker-valuations") {
      const receipt = stageBrokerValuations(book,b);
      if (receipt.changed) await saveBook(db, owner, book);
      return json(receipt);
    }
    if (route === "openings") {
      required(Number.isSafeInteger(b.version) && b.version >= 0, "缺少有效的账本版本。");
      required(Array.isArray(b.items) && b.items.length > 0 && b.items.length <= 100,
        "每次请提交 1 至 100 项核对快照。");
      let added = 0;
      for (const item of b.items) {
        required(validDay(item?.confirmedOn), "每项快照均须填写布里斯班核对日期。");
        required(typeof item.quantity === "number" && (item.price === null || typeof item.price === "number"),
          "股数与单位成本应为数值，成本未知请留空。");
        const row = makeEntry({ ...item, kind:"opening", id:crypto.randomUUID(), fee:0 }, d);
        const existing = d.entries.filter(t =>
          t.account === row.account && t.symbol === row.symbol && t.date === row.date);
        if (existing.length) {
          const [prior] = existing;
          required(existing.length === 1 && prior.kind === "opening" && prior.currency === row.currency &&
            prior.quantity === row.quantity && prior.price === row.price && prior.confirmedOn === row.confirmedOn,
            "同一账户的该证券在同日已有不同记录，请核对后再保存。", 409);
          continue;
        }
        d.entries.push(row);
        added++;
      }
      if (added) {
        required(b.version === book.version, "页面已更新，请重新打开后再保存。", 409);
        ledger(d.entries);
        await saveBook(db, owner, book);
      }
      return json({ ok:true, added, skipped:b.items.length - added });
    }
    if (route === "entry" && d.entries.some((t) => t.id === b.id))
      return json({ ok: true, repeated: true });
    required(
      b.version === book.version,
      "页面已更新，请重新打开后再保存。",
      409,
    );
    if (route === "watchlist") {
      const s = symbolValue(b.symbol);
      if (b.action === "remove")
        d.watch = d.watch.filter((i) => i.symbol !== s);
      else {
        required(
          b.action === "add" && d.watch.length < 100,
          "最多可关注 100 只股票。",
        );
        required(!d.watch.some((i) => i.symbol === s), "已在关注名单中。");
        d.watch.push(itemFor(s, d, b.exchange));
        required(d.watch.at(-1), "请选择交易所。");
      }
    } else if (route === "account") {
      const holder = label(b.holder),
        alias = label(b.alias);
      required(
        !d.accounts.some((a) => a.holder === holder && a.alias === alias),
        "此持有人已有同名账户，请选用另一昵称。",
      );
      d.accounts.push({ id: crypto.randomUUID(), holder, alias });
    } else if (route === "entry" || route === "entry-edit") {
      const t = makeEntry(b, d);
      if (route === "entry-edit") {
        const index = d.entries.findIndex((row) => row.id === b.id);
        required(index >= 0, "记录不存在。", 404);
        const previous = d.entries[index];
        if (!Object.hasOwn(b, "confirmedOn") && previous.confirmedOn && t.kind === "opening" &&
            previous.kind === "opening" && previous.account === t.account && previous.symbol === t.symbol &&
            previous.currency === t.currency && previous.date === t.date)
          t.confirmedOn = previous.confirmedOn;
        if (previous.brokerSnapshot && ["kind","account","symbol","currency","date","confirmedOn","quantity","price"]
          .every(k => previous[k] === t[k])) t.brokerSnapshot = previous.brokerSnapshot;
        t.sequence = previous.sequence;
        d.entries[index] = t;
      } else d.entries.push(t);
      ledger(d.entries);
    } else if (route === "fx") {
      const rate = num(b.rate),
        asOf = new Date(b.asOf).getTime(),
        source = textValue(b.source, 90);
      required(
        rate > 0 &&
          rate < 100 &&
          typeof b.asOf === "string" &&
          Number.isFinite(asOf) &&
          asOf <= Date.now() &&
          source,
        "请提供有效汇率、来源和过去的核验时间。",
      );
      d.fx = { rate, asOf: new Date(asOf).toISOString(), source };
    } else if (route === "event") {
      const s = symbolValue(b.symbol);
      required(itemFor(s, d), "请先添加股票。");
      const record = parseEvent(b, s);
      d.events = d.events.filter(
        (e) =>
          !(
            e.symbol === s &&
            e.url === record.url &&
            e.kind === record.kind &&
            e.date === record.date
          ),
      );
      d.events.push(record);
    } else if (route === "schedule") {
      required(
        typeof b.enabled === "boolean" &&
          /^([01]\d|2[0-3]):[0-5]\d$/.test(b.time),
        "请填写有效的布里斯班时间。",
      );
      d.schedule = { enabled: b.enabled, time: b.time };
    } else fail("未找到该市场入口。", 404);
    await saveBook(db, owner, book);
    return json({ ok: true });
  } catch (e) {
    return json(
      {
        error: e.clientStatus
          ? e.message
          : "市场数据暂时无法读取或保存，请稍后再试。",
      },
      e.clientStatus || 503,
    );
  }
}
