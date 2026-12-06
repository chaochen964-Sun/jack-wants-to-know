import { portfolioSession } from "./portfolio-refresh.js";
import { cacheIexBars, readIexManifest, readPublicEod, PRIOR_CLOSE_SQL } from "./public-eod.js";

const zone = "Australia/Brisbane";
const dateFormat = new Intl.DateTimeFormat("en-CA", {timeZone:zone,year:"numeric",month:"2-digit",day:"2-digit"});
const timeFormat = new Intl.DateTimeFormat("en-GB", {timeZone:zone,hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
const at = ms => ms ? new Date(ms).toISOString() : null;
const eligibleIex = i => i.currency === "USD" && ["NASDAQ","NYSE","NYSEARCA"].includes(i.exchange);
const runTime = schedule => schedule?.enabled ? schedule.time : "18:30";
const statusRow = (db,owner) => db.prepare("SELECT * FROM portable_mk_watch_eod_sync WHERE owner=?").bind(owner).first();

export function watchEodSchema(db) {
  return [
    db.prepare("CREATE TABLE IF NOT EXISTS portable_mk_watch_eod_sync(owner TEXT PRIMARY KEY,day TEXT,done TEXT NOT NULL DEFAULT '[]',started INTEGER,finished INTEGER,lastSuccess INTEGER,issue TEXT)"),
    db.prepare("CREATE TABLE IF NOT EXISTS portable_mk_watch_licensed_eod(owner TEXT,symbol TEXT,data TEXT,issue TEXT,PRIMARY KEY(owner,symbol))"),
  ];
}
function validBar(bar,item,limit) {
  return bar && bar.currency === item.currency && /^\d{4}-\d{2}-\d{2}$/.test(bar.date) && bar.date <= limit &&
    Number.isFinite(bar.close) && bar.close > 0 && (bar.high == null || (Number.isFinite(bar.high) && bar.high >= bar.close)) &&
    (bar.low == null || (Number.isFinite(bar.low) && bar.low > 0 && bar.low <= bar.close));
}
export function licensedEodBar(q) {
  if (!["Twelve Data","EODHD"].includes(q?.source) || q.quality !== "eod" || !Number.isFinite(q.close) || q.close <= 0) return null;
  return {date:q.tradeDate,currency:q.currency,high:q.high ?? null,low:q.low ?? null,close:q.close,
    source:q.source,sourceUrl:q.sourceUrl || "https://twelvedata.com/",coverage:q.coverage || "授权行情 · 常规时段收盘",
    sourceAsOf:q.tradeDate,publishedAt:null,checkedAt:q.recordedAt || null};
}
export async function readWatchEod(db,owner,book,quotes,perm,now=new Date()) {
  const [publicRows,licensed,run] = await Promise.all([readPublicEod(db,owner,book.watch),
    db.prepare("SELECT symbol,data,issue FROM portable_mk_watch_licensed_eod WHERE owner=?").bind(owner).all(),statusRow(db,owner)]);
  const stored = new Map(licensed.results.map(r=>[r.symbol,r]));
  const items = book.watch.map(item=>{
    const au = item.exchange === "ASX", calendar = portfolioSession(now,au);
    const fromPublic = publicRows[item.symbol], row = stored.get(item.symbol), rights = perm(item);
    const official = row?.data && JSON.parse(row.data);
    const c = quotes[item.symbol];
    const candidates = [licensedEodBar(c?.history?.quote),licensedEodBar(c?.quote),
      rights && official?.entitlement === rights ? official : null, fromPublic?.eod]
      .filter(bar=>validBar(bar,item,calendar.completed));
    // Prefer the most recent session; for the same date prefer a complete bar, then the licensed source.
    candidates.sort((a,b)=>b.date.localeCompare(a.date) ||
      Number(b.high != null && b.low != null)-Number(a.high != null && a.low != null));
    const eod=candidates[0] || null;
    const stale=!!eod && (!calendar.publishedCalendar || eod.date<calendar.completed);
    const reason = (!eod || stale) ? (rights && row?.issue) || (rights && au ? (stale ? "来源尚未发布更近的交易日。" : "等待首次同步获准的澳股日线。") : null) || (!eligibleIex(item) && !au ?
      "当前来源未覆盖此交易所。" : fromPublic?.eodReason) || "" : "";
    return {symbol:item.symbol,name:item.name,exchange:item.exchange,currency:item.currency,
      expectedDate:calendar.publishedCalendar ? calendar.completed : null,stale,eod,reason};
  });
  return {items,schedule:{time:runTime(book.schedule),zone},lastAttempt:at(run?.started),
    lastSuccess:at(run?.lastSuccess),issue:run?.issue || null};
}

export async function syncWatchEod(db,owner,book,scheduled,perm,refreshLicensed,now=new Date()) {
  const day=dateFormat.format(now), ms=now.getTime();
  const due=timeFormat.format(now)>=runTime(book.schedule);
  if (!book.watch.length || (scheduled && !due)) return;
  const previous=await statusRow(db,owner);
  const priorKeys=new Set(JSON.parse(previous?.done || "[]"));
  const done=new Set();
  if (previous?.day===day) {
    for (const saved of priorKeys) {
      // Older receipts encoded both the exchange session and whether the daily task was due.
      const [symbol,date,phase]=saved.split("|");
      done.add(phase ? symbol+"|"+date : saved);
      if (phase==="due") done.add(symbol+"|due");
    }
  }
  const dueKey=item=>item.symbol+"|due";
  const sessionKey=item=>item.symbol+"|"+portfolioSession(now,item.exchange==="ASX").completed;
  let todo=book.watch.filter(i=>!done.has(scheduled ? dueKey(i) : sessionKey(i)));
  // On a very large list that rolled into another day, prioritise symbols not yet attempted.
  if(previous?.day!==day) {
    const priorSymbols=new Set([...priorKeys].map(k=>k.split("|")[0]));
    todo.sort((a,b)=>Number(priorSymbols.has(a.symbol))-Number(priorSymbols.has(b.symbol)));
  }
  if (scheduled && !todo.length) return;
  if (!todo.length) todo=book.watch;
  const lock=await db.prepare("INSERT INTO portable_mk_watch_eod_sync(owner,started) VALUES(?,?) ON CONFLICT(owner) DO UPDATE SET started=excluded.started WHERE (finished>=started AND started<=?) OR started<=?")
    .bind(owner,ms,ms-180000,ms-600000).run();
  if (!lock.meta.changes) return;
  // A large watchlist continues at the next scheduler tick. Keep the source calls per Worker invocation bounded.
  const batch=[];
  let budget=32;
  for (const item of todo) {
    const entitlement=perm(item);
    const weight=(eligibleIex(item)?1:0)+(["history","eodhd"].includes(entitlement)?2:entitlement?1:0);
    if (weight>budget) break;
    batch.push(item);
    budget-=weight;
  }
  const us=batch.filter(eligibleIex), licensed=batch.filter(perm);
  const errors=[];
  let successful=false;
  if (us.length) {
    try {
      const manifest=await readIexManifest(ms);
      await cacheIexBars(db,owner,us,manifest);
      const rows=await db.prepare("SELECT symbol,issue FROM portable_mk_public_eod WHERE owner=? AND checked=?").bind(owner,manifest.generatedAt).all();
      const processed=new Map(rows.results.map(r=>[r.symbol,r]));
      successful=us.some(i=>processed.has(i.symbol) && !processed.get(i.symbol).issue);
      if (us.some(i=>!processed.has(i.symbol) || processed.get(i.symbol).issue)) errors.push("部分美股未取得本批次日线。");
    } catch { errors.push("本次未能读取 IEX 发布数据，已保留以前的日线。"); }
  }
  for (const item of licensed) {
    try {
      const entitlement=perm(item);
      const saved=await db.prepare("SELECT data FROM portable_mk_watch_licensed_eod WHERE owner=? AND symbol=?").bind(owner,item.symbol).first();
      const previousBar=saved?.data && JSON.parse(saved.data);
      const completed=portfolioSession(now,item.exchange==="ASX").completed;
      if (previousBar?.entitlement===entitlement && previousBar.date===completed) {
        successful=true;
        continue;
      }
      const bar=licensedEodBar(await refreshLicensed(item,entitlement));
      if(!validBar(bar,item,portfolioSession(now,item.exchange==="ASX").completed))
        throw Error("本次没有可核实的已收盘记录。");
      await db.prepare("INSERT INTO portable_mk_watch_licensed_eod(owner,symbol,data) VALUES(?,?,?) ON CONFLICT(owner,symbol) DO UPDATE SET data=" + PRIOR_CLOSE_SQL("json_extract(portable_mk_watch_licensed_eod.data,'$.date')", "portable_mk_watch_licensed_eod") + ",issue=NULL WHERE data IS NULL OR json_extract(excluded.data,'$.date')>=json_extract(data,'$.date')")
        .bind(owner,item.symbol,JSON.stringify({...bar,entitlement})).run();
      successful=true;
    } catch (error) {
      const message=error.clientStatus || (perm(item)==="eodhd" && error.message.startsWith("EODHD ")) ?
        error.message : "授权来源本次没有返回可核验的收盘行情。";
      await db.prepare("INSERT INTO portable_mk_watch_licensed_eod(owner,symbol,issue) VALUES(?,?,?) ON CONFLICT(owner,symbol) DO UPDATE SET issue=excluded.issue").bind(owner,item.symbol,message).run();
      if (!errors.includes(message)) errors.push(message);
    }
  }
  for (const item of batch) {
    done.add(sessionKey(item));
    if (due) done.add(dueKey(item));
  }
  if (!us.length && !licensed.length) errors.push("本批证券尚无可用的获准行情来源。");
  await db.prepare("UPDATE portable_mk_watch_eod_sync SET day=?,done=?,finished=?,lastSuccess=coalesce(?,lastSuccess),issue=? WHERE owner=? AND started=?")
    .bind(day,JSON.stringify([...done]),Date.now(),successful?Date.now():null,errors.join(" ")||null,owner,ms).run();
}
