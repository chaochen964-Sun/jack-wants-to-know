import { renderCompanyNews } from "./company-news.js";
import { renderClosingPrices } from "./closing-prices.js";
import { mountResearchPanel, researchPanel } from "./web-research.js";
import {dailyCount,dailyMarkup,iexCredit} from "./watch-eod.js";
import {quoteSummary,attemptNote,candles} from "./quote-view.js";
import { historyPanel, bindHistoryImport } from "./trade-history.js";
import { bindReferenceChart } from "./reference-chart.js";
const quality = {
  realtime: "实时授权快照",
  delayed: "延迟行情快照",
  eod: "日终记录",
  off: "待配置",
};
const session = {
  open: "查询时开市",
  closed: "查询时休市",
  unknown: "交易状态未知",
};
const events = { news: "公司新闻", event: "重要事件", earnings: "财报日期" };
const types = { opening: "期初／核对快照", buy: "买入", sell: "卖出" };
const n = (v) =>
  v === null || v === undefined
    ? "—"
    : new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 4 }).format(v);
const amt = (v, ccy) =>
  v === null || v === undefined ? "不可计算" : ccy + " " + n(v);
const exchangeTime = (s, z) =>
  s
    ? new Intl.DateTimeFormat("zh-CN", {
        timeZone: z,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
        timeZoneName: "short",
      }).format(new Date(s))
    : "未提供";
const sourceLinks = {
  issuer:
    "https://www.sec.gov/Archives/edgar/data/1181412/000162828026052515/earningsreleaseq22608042.htm",
  etf: "https://www.sec.gov/Archives/edgar/data/1719812/000199937126007611/cist-497_040226.htm",
  terms:
    "https://support.twelvedata.com/en/articles/5332349-commercial-and-personal-usage",
};
const link = (u, l) =>
  '<a href="' +
  u +
  '" target="_blank" rel="noopener noreferrer">' +
  l +
  " ↗</a>";
const field = (title, input) => "<label>" + title + input + "</label>";
const input = (name, attrs = "") => '<input name="' + name + '" ' + attrs + ">";
const select = (name, opts) =>
  '<select name="' + name + '">' + opts + "</select>";
const option = (v, t) => '<option value="' + v + '">' + t + "</option>";
const block = (t, content) =>
  '<section class="panel mk-panel"><h2>' + t + "</h2>" + content + "</section>";
const form = (id, fields, button) =>
  '<form data-mk="' +
  id +
  '" class="mk-form">' +
  fields +
  '<button class="mk-primary">' +
  button +
  '</button><p class="mk-error" role="status"></p></form>';
function setupForms(root, ctx, version, handlers, rerun) {
  for (const el of root.querySelectorAll("form[data-mk]")) {
    el.onsubmit = async (ev) => {
      ev.preventDefault();
      const btn = el.querySelector("button"),
        msg = el.querySelector("[role=status]");
      btn.disabled = true;
      msg.textContent = "";
      try {
        const b = Object.fromEntries(new FormData(el));
        b.version = version;
        await handlers[el.dataset.mk](b, el);
        await rerun();
      } catch (e) {
        msg.textContent = e.message || "操作未完成。";
      } finally {
        btn.disabled = false;
      }
    };
  }
}
function sourceStatus(p) {
  if(!p.keyPresent)return '';
  if(!p.storageApproved)return '<p class="mk-status">Twelve Data 行情缓存许可待确认</p>';
  const mode=v=>v==="off"?"尚未授权":quality[v];
  return '<div class="mk-status"><span>美股报价　'+mode(p.us)+'</span><span>澳股报价　'+mode(p.asx)+'</span><span>历史日线　美股'+(p.usHistory?'已配置':'待授权')+' · 澳股'+(p.asxHistory?'已配置':'待授权')+'</span></div>';
}
const fmtMoney=i=>i.quote?amt(i.quote.price,i.currency):quoteSummary(i);
function bindEodLookup(root, ctx) {
  for (const button of root.querySelectorAll("[data-eod-lookup]")) {
    const symbol = button.dataset.eodLookup;
    button.onclick = () => ctx.ask(symbol + " · 日终行情", "", symbol);
  }
}
function detail(root, ctx, b) {
  const e = ctx.esc,
    i = b.item,
    q = i.quote;
  const zone = i.exchange === "ASX" ? "Australia/Sydney" : "America/New_York";
  const src =
    i.exchange === "ASX"
      ? "https://www.asx.com.au/markets/company/" +
        encodeURIComponent(i.symbol.replace(/\.AX$/, "").toLowerCase())
      : "https://www.sec.gov/edgar/search/#/q=" + encodeURIComponent(i.symbol);
  const pair = (at) =>
    i.exchange === "ASX"
      ? "悉尼 " +
        exchangeTime(at, zone) +
        " · 布里斯班 " +
        exchangeTime(at, "Australia/Brisbane")
      : "美东 " +
        exchangeTime(at, zone) +
        " · 布里斯班 " +
        exchangeTime(at, "Australia/Brisbane");
  const metrics = [
    ["涨跌额", q?.change],
    ["涨跌幅", q?.percent == null ? null : n(q.percent) + "%"],
    ["今开", q?.open],
    ["日高", q?.high],
    ["日低", q?.low],
    ["成交量", q?.volume],
    ["收盘价", q?.close],
    ["昨收", q?.previous],
  ];
  const items = b.events.slice().sort((a, b) => b.date.localeCompare(a.date));
  root.innerHTML =
    '<div class="mk"><a href="#stocks/quotes">← 股票行情与研究</a><h1>' +
    e(i.name) +
    "</h1><p>" +
    e(i.symbol) +
    " · " +
    e(i.exchange) +
    " · " +
    e(i.currency) +
    '</p><a class="section-link" href="#research/' + encodeURIComponent(i.symbol) + '">研究这家公司 →</a>' +
    block("交易日收盘数据",dailyMarkup(i,e,i.quote ? "尚无已核实的日终记录。" : quoteSummary(i))+iexCredit([i])) +
    (q || i.quotePermission==="configured" || i.historyPermission==="configured" ? block(
      "Twelve Data 常规时段",
      '<strong class="mk-price">' +
        fmtMoney(i) +
        "</strong>" +
        (q
          ? "<p>" + e(quality[q.quality]) +
            " · " +
            e(session[q.session]) +
            " · 交易日 " +
            e(q.tradeDate) +
        '</p><dl class="mk-metrics">' +
        metrics
          .map(
            ([k, v]) =>
              "<div><dt>" +
              k +
              "</dt><dd>" +
              (typeof v === "string" ? e(v) : n(v)) +
              "</dd></div>",
          )
          .join("") +
        "</dl>" : "") +
        (q
          ? "<p>" +
            e(q.source) +
            " · " +
            (q.asOf ? e(pair(q.asOf)) : "来源仅提供交易日期") +
            "<br>保存于 " +
            e(exchangeTime(q.recordedAt, "Australia/Brisbane")) +
            "</p>"
          : "") +
        (attemptNote(i.quoteAttempt)?'<p>'+e(attemptNote(i.quoteAttempt))+'</p>':'') +
        (i.quote && i.quoteAttempt?.state==='failed'?'<p>显示上次成功保存的报价。</p>':'') +
        ((i.quotePermission==="configured"||i.historyPermission==="configured")?form("refresh", "", "更新行情"):"") +
        "<button data-ask>问 AI</button>",
    ) : block("研究这只股票","<button data-ask>问 AI</button>")) +
    (i.historyPermission==="configured" || i.history?.bars?.length ? block("已保存的日线",candles(i,e)+(i.historyPermission==="configured"?form("history","","更新日线"):"")) : "") +
    (i.symbol === "SPCX"
      ? block(
          "证券身份",
          "<p>2026 年 6 月 12 日起，SPCX 代表 Space Exploration Technologies Corp. 的 A 类普通股。此前使用此代码的 The SPAC and New Issue ETF 已于 4 月 7 日改用 SPCK。核验日期为 2026-11-18。</p>" +
            link(sourceLinks.issuer, "公司提交 SEC 的文件") +
            "　" +
            link(sourceLinks.etf, "基金更名文件"),
        )
      : "") +
    (i.exchange === "ASX"
      ? ""
      : block(
          "盘前／盘后",
          q?.extended
            ? "<strong>" +
                e(q.extended.session) +
                "　" +
                amt(q.extended.price, i.currency) +
                "</strong><p>" +
                e(pair(q.extended.asOf)) +
                "</p>"
            : "<p>"+e(q?.extendedError || (b.provider.extended ? "尚无可用的延长时段报价。" : "此市场的延长时段权限尚未启用。"))+"</p>",
        )) +
    block(
      "公司动态与财报",
      (b.filings?.supported
        ? "<p>SEC 披露 · " +
          (b.filings.checkedAt
            ? "核查于 " +
              e(exchangeTime(b.filings.checkedAt, "Australia/Brisbane"))
            : "尚未同步") +
          "</p>" +
          (b.filings.error
            ? '<p class="mk-error">' + e(b.filings.error) + "</p>"
            : "") +
          form("filings", "", "更新公司披露")
        : "") +
        Object.entries(events)
          .map(
            ([kind, label]) =>
              "<h3>" +
              label +
              "</h3>" +
              (items
                .filter((v) => v.kind === kind)
                .map(
                  (v) =>
                    "<article><time>" +
                    e(v.date) +
                    "</time>　" +
                    link(e(v.url), e(v.title)) +
                    "<small>" +
                    (v.confirmed ? "来源已确认" : "待确认") +
                    " · 核查于 " +
                    e(exchangeTime(v.checkedAt, "Australia/Brisbane")) +
                    "</small></article>",
                )
                .join("") || "<p>暂无已核查记录。</p>"),
          )
          .join("") +
        link(src, "查阅交易所或监管披露") +
        "<details><summary>收藏一条公司披露</summary>" +
        form(
          "event",
          field(
            "类别",
            select(
              "kind",
              Object.entries(events)
                .map(([k, v]) => option(k, v))
                .join(""),
            ),
          ) +
            field("标题", input("title", 'required maxlength="180"')) +
            field("事件／公告日期", input("date", 'type="date" required')) +
            field(
              "原始来源",
              input("url", 'type="url" placeholder="https://" required'),
            ) +
            field("来源已确认", input("confirmed", 'type="checkbox"')),
          "保存记录",
        ) +
        "</details>",
    ) +
    "</div>";
  async function refreshSaved(endpoint){
    try { await ctx.api("/api/markets/"+endpoint,{symbol:i.symbol}); }
    catch(err){ ctx.toast(err.message); } // Read the recorded outcome after an upstream failure.
  }
  bindEodLookup(root, ctx);
  bindReferenceChart(root, i);
  root.querySelector("[data-ask]").onclick = () =>
    ctx.ask(
      i.symbol + " · " + i.name,
      "研究公开公司 " + i.name + "（" + i.symbol + "，" + i.exchange + "）。",
    );
  setupForms(
    root,
    ctx,
    b.version,
    {
      filings: () => ctx.api("/api/markets/filings", { symbol: i.symbol }),
      history: () => refreshSaved("history-refresh"),
      refresh: () => refreshSaved("refresh"),
      event: (v, el) =>
        ctx.api("/api/markets/event", {
          ...v,
          symbol: i.symbol,
          confirmed: el.elements.confirmed.checked,
        }),
    },
    () => renderMarkets(root, ctx, "stocks", i.symbol),
  );
}
function watch(root, ctx, b, focusResearch = false) {
  const e = ctx.esc;
  root.innerHTML =
    '<div class="mk"><a href="#stocks">← 关注公司动态</a><div class="page-head"><h1>股票行情与研究</h1><button class="primary" data-add-focus>＋ 添加股票</button></div>' +
    '<section class="panel mk-panel"><div class="mk-row"><h2>关注名单</h2><span>' +
    dailyCount(b.items) + " / " + b.items.length +
    " 只已有日终数值</span></div>" +
    field(
      "查找股票",
      input("filter", 'type="search" placeholder="输入代码或名称"'),
    ) +
    "<div data-list></div>" + iexCredit(b.items) + "</section>" +
    block("全部同步", sourceStatus(b.provider) +
      '<div class="weod-actions"><button type="button" data-eod-sync>同步全名单日终数据</button><p data-eod-feedback role="status" aria-live="polite"></p></div>') +
    researchPanel +
    block(
      "管理名单",
      form(
        "add",
        field(
          "股票代码",
          input(
            "symbol",
            'required maxlength="16" placeholder="例如 AAPL 或 BHP.AX"',
          ),
        ) +
          field(
            "交易所",
            select(
              "exchange",
              option("NASDAQ", "Nasdaq") +
                option("NYSE", "NYSE") +
                option("ASX", "ASX"),
            ),
          ),
        "添加关注",
      ),
    ) +
    block(
      "行情更新",
      "<p>可手动同步全名单，或设定每天检查行情来源的布里斯班时间。</p>" +
        form(
          "schedule",
          field(
            "启用每日更新",
            input(
              "enabled",
              'type="checkbox" ' + (b.schedule.enabled ? "checked" : ""),
            ),
          ) +
            field(
              "布里斯班时间",
              input(
                "time",
                'type="time" value="' + e(b.schedule.time) + '" required',
              ),
            ),
          "保存时间",
        ) +
        "<p>" +
        link(sourceLinks.terms, "查阅行情使用许可") +
        "</p>",
    ) +
    "</div>";
  mountResearchPanel(root, ctx, focusResearch);
  const sync = root.querySelector("[data-eod-sync]");
  const feedback = root.querySelector("[data-eod-feedback]");
  sync.onclick = async () => {
    if(sync.disabled)return;
    sync.disabled=true;
    feedback.textContent="正在同步关注名单…";
    try {
      const result=await ctx.api("/api/markets/eod-refresh",{});
      const count=v=>Number.isInteger(v)&&v>=0?String(v):"未知";
      const message="已更新 "+count(result.updated)+" 只，可读 "+count(result.available)+" 只，暂无数值 "+count(result.missing)+" 只。"+
        (result.asOf?" 数据截至 "+result.asOf+"。":"");
      if(!sync.isConnected)return;
      await renderMarkets(root,ctx,"stocks","quotes");
      const refreshed=root.querySelector("[data-eod-feedback]");
      if(refreshed)refreshed.textContent=message;
    } catch(err) {
      feedback.textContent=err.message||"同步失败，可稍后再试。";
      sync.disabled=false;
    }
  };
  const focusButton = root.querySelector("[data-add-focus]");
  if (focusButton)
    focusButton.onclick = () => {
      const field = root.querySelector(
        'form[data-mk="add"] input[name="symbol"]',
      );
      field.scrollIntoView({ block: "center" });
      field.focus({ preventScroll: true });
    };
  const el = root.querySelector("[name=filter]"),
    list = root.querySelector("[data-list]");
  function draw() {
    const rows = b.items.filter((i) =>
      (i.symbol + " " + i.name)
        .toLowerCase()
        .includes(el.value.toLowerCase().trim()),
    );
    list.innerHTML =
      rows
        .map(i =>
          '<article class="weod-record"><div class="weod-head"><a href="#stocks/' +
          encodeURIComponent(i.symbol) + '"><b>' + e(i.symbol) + '</b><small>' +
          e(i.name) + ' · ' + e(i.exchange) + '</small></a><button data-remove="' +
          e(i.symbol) + '" aria-label="移出关注 ' + e(i.symbol) + '">移出</button></div>' +
          dailyMarkup(i,e,i.quote ? "尚无已核实的日终记录。" : quoteSummary(i), { closeOnly: true }) +
          '</article>')
        .join("") || "<p>没有匹配的股票。</p>";
    bindEodLookup(list, ctx);
    for (const btn of list.querySelectorAll("[data-remove]"))
      btn.onclick = async () => {
        btn.disabled = true;
        try {
          await ctx.api("/api/markets/watchlist", {
            symbol: btn.dataset.remove,
            action: "remove",
            version: b.version,
          });
          await renderMarkets(root, ctx, "stocks", "quotes");
        } catch (err) {
          ctx.toast(err.message);
          btn.disabled = false;
        }
      };
  }
  draw();
  el.oninput = draw;
  setupForms(
    root,
    ctx,
    b.version,
    {
      add: (v) => ctx.api("/api/markets/watchlist", { ...v, action: "add" }),
      schedule: (v, el) =>
        ctx.api("/api/markets/schedule", {
          ...v,
          enabled: el.elements.enabled.checked,
        }),
    },
    () => renderMarkets(root, ctx, "stocks", "quotes"),
  );
}
const portfolioEndpoint = "/api/markets/portfolio-refresh";
const portfolioStates = {
  never: "尚无运行记录", running: "正在更新", done: "已完成", partial: "部分完成",
  failed: "更新失败", empty: "暂无已录入的待估持仓",
};
const priceStates = {updated: "本次已更新", cached: "沿用已存报价", stale: "报价较旧", missing: "缺少可用报价"};
function portfolioRun(state, esc, positions = []) {
  if (!state) return '<p class="pale">暂时无法读取更新状态。</p>';
  const time = value => value && Number.isFinite(Date.parse(value))
    ? exchangeTime(value, "Australia/Brisbane") : "尚无记录";
  const count = value => Number.isInteger(value) && value >= 0 ? String(value) : "未知";
  const rows = Array.isArray(state.rows) ? state.rows : [];
  const schedule = state.schedule?.time || "14:30";
  if (state.status === "empty" && positions.some(p=>p.quantity>0)) {
    return '<p>持仓录入后，外部行情尚未更新。每天 '+esc(schedule)+'（布里斯班）检查行情。</p>';
  }
  return '<p>每天 ' + esc(schedule) + '（布里斯班）检查持仓行情。</p>' +
    '<dl class="mk-refresh-stats"><div><dt>最近运行</dt><dd>' +
    esc(portfolioStates[state.status] || "状态未知") + (state.lastAttempt ? ' · ' + esc(time(state.lastAttempt)) : '') +
    '</dd></div><div><dt>最近全部可估值</dt><dd>' + esc(time(state.lastSuccess)) +
    '</dd></div><div><dt>上次行情覆盖</dt><dd>' + count(state.covered) + ' / ' + count(state.total) +
    '（按证券和币种）</dd></div></dl>' +
    (state.total > 0 ? '<p>本次更新 ' + count(state.updated) + '，缺价 ' + count(state.missing) +
      '，报价较旧 ' + count(state.stale) + '。</p>' : '') +
    (state.message ? '<p class="pale">' + esc(state.message) + '</p>' : '') +
    (rows.length ? '<details><summary>查看各证券的报价日期与状态</summary><ul class="mk-quote-results">' +
      rows.map(row => '<li><b>' + esc(row.symbol) + ' · ' + esc(row.currency) + '</b>　' +
        esc(priceStates[row.state] || '状态未知') + '<small>报价交易日 ' + esc(row.tradeDate || '未知') +
        (row.source ? ' · ' + esc(row.source) : '') + (row.detail ? ' · ' + esc(row.detail) : '') +
        '</small></li>').join('') + '</ul></details>' : '');
}
const openingColumns = ["账户昵称", "股票代码", "币种", "股数", "单位成本", "交易所日期", "布里斯班核对日"];
export function parseOpeningRows(text, accounts) {
  const rows = text.split(/\r?\n/).filter(line => line.trim());
  if (rows[0]?.trim() === openingColumns.join("\t")) rows.shift();
  if (!rows.length) throw Error("请粘贴至少一行持仓资料。");
  if (rows.length > 100) throw Error("每次最多可保存 100 笔核对快照。");
  return rows.map((line, i) => {
    const columns = line.split("\t").map(s => s.trim());
    const [alias, symbol, currency, quantity, price, date, confirmedOn] = columns;
    const row = "第 " + (i + 1) + " 行";
    if (columns.length !== 7) throw Error(row + "需要七列，请使用制表符分隔。");
    const matches = accounts.filter(a => a.alias === alias);
    if (matches.length !== 1) throw Error(row + "的账户昵称没有唯一匹配，请核对后再提交。");
    const decimal = /^\d+(?:\.\d+)?$/;
    if (!decimal.test(quantity) || (price && !decimal.test(price))) throw Error(row + "的股数和单位成本请填写非负数，成本未知可留空。");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{4}-\d{2}-\d{2}$/.test(confirmedOn)) throw Error(row + "的日期请按 YYYY-MM-DD 填写。");
    return {account:matches[0].id, symbol:symbol.toUpperCase(), currency:currency.toUpperCase(),
      quantity:Number(quantity), price:price === "" ? null : Number(price), date, confirmedOn};
  });
}
const positionColumns = ["账户昵称","股票代码","币种","数量","交易所日期","布里斯班核对日","终端显示时间","每股末价","市值","未实现盈亏","当日盈亏"];
const statementColumns = ["账户昵称","汇总币种","布里斯班核对日","终端显示时间","市值","成本","累计盈亏","当日盈亏"];
export function parseBrokerRows(text, summary) {
  const columns = summary ? statementColumns : positionColumns;
  const keys = summary ? ["account","currency","confirmedOn","displayTime","marketValue","basis","total","dayPnl"] :
    ["account","symbol","currency","quantity","date","confirmedOn","displayTime","lastPrice","marketValue","unrealized","dayPnl"];
  const numeric = new Set(["quantity","lastPrice","marketValue","basis","total","unrealized","dayPnl"]);
  const rows = text.split(/\r?\n/).filter(row=>row.trim());
  if (rows[0] === columns.join("\t")) rows.shift();
  return rows.map((line,index)=>{
    const cells = line.split("\t").map(s=>s.trim());
    if (cells.length < (summary ? 5 : 8) || cells.length > columns.length) throw Error((summary?"账户汇总":"持仓明细")+"第 "+(index+1)+" 行应有 "+columns.length+" 列，空值请保留制表符。");
    const row = {};
    cells.forEach((value,i)=>{
      if (!value) return;
      if (numeric.has(keys[i])) {
        if (!/^-?\d+(?:\.\d+)?$/.test(value) || !Number.isFinite(Number(value)))
          throw Error("第 "+(index+1)+" 行的"+columns[i]+"应填写数字，未知可留空。");
        row[keys[i]]=Number(value);
      } else row[keys[i]]=value;
    });
    return row;
  });
}
const cents = new Intl.NumberFormat("zh-CN",{minimumFractionDigits:2,maximumFractionDigits:2});
const money = (v,ccy) => ccy+" "+cents.format(v);
function valueMetrics(fields,currency,esc) {
  const values = fields.filter(f=>Number.isFinite(f[1])).map(([label,value,unit]) =>
    '<div><dt>'+esc(label)+'</dt><dd>'+esc(unit ? amt(value,currency) : money(value,currency))+'</dd></div>');
  return values.length ? '<dl class="mk-metrics mk-valuations">'+values.join("")+'</dl>' : "";
}
function snapshotStamp(snap,e) {
  return "布里斯班核对日 "+e(snap.confirmedOn)+(snap.displayTime?" · 终端显示时间 "+e(snap.displayTime):"");
}
function accountStatements(snapshots,e) {
  const sorted=snapshots.slice().sort((a,b)=>b.confirmedOn.localeCompare(a.confirmedOn));
  const currencies=new Set();
  const latest=[],previous=[];
  for (const s of sorted) {
    (currencies.has(s.currency)?previous:latest).push(s);
    currencies.add(s.currency);
  }
  const markup=s=>
    '<div class="mk-statement"><h3>券商截图 · 账户汇总（'+e(s.currency)+'）</h3><small>'+snapshotStamp(s,e)+'</small>'+
    valueMetrics([["截图市值",s.marketValue],["截图成本",s.basis],["截图累计盈亏",s.total],["截图当日盈亏",s.dayPnl]],s.currency,e)+'</div>';
  return latest.map(markup).join("") + (previous.length ? '<details><summary>往期券商汇总</summary>'+previous.map(markup).join("")+'</details>' : "");
}
function positionMarkup(p,e) {
  const broker = p.valuationSource === "broker" ? p.brokerSnapshot : null;
  const quoted = p.valuationSource === "quote" || (!p.valuationSource && p.quoteDate);
  const average = p.quantity > 0 && Number.isFinite(p.basis) ? p.basis/p.quantity : null;
  const fields = [["持仓成本",p.basis],["单位成本",average,true],
    [broker ? "截图末价" : "每股估值",broker?.lastPrice ?? (quoted && p.quantity>0 && Number.isFinite(p.marketValue) ? p.marketValue/p.quantity : null),true],
    [broker ? (Number.isFinite(broker.marketValue)?"截图市值":"按截图末价估算市值") : "按报价估算市值",p.marketValue],
    [broker && !Number.isFinite(broker.unrealized)?"估算未实现盈亏":"未实现盈亏",p.unrealized],
    [broker?"截图当日盈亏":"报价当日盈亏",p.dayPnl]];
  if (p.realized || p.quantity === 0) fields.push(["已实现盈亏",p.realized]);
  fields.push(["核算期累计盈亏",p.total]);
  const meta = broker ? "券商截图 · "+snapshotStamp(broker,e)+" · 持仓交易所日期 "+e(broker.date) :
    quoted ? e(p.quoteSource || "已保存行情")+" · 报价交易日 "+e(p.quoteDate)+(p.quoteState==="stale"?" · 报价较旧":"") :
    p.quantity ? "已有持仓记录，等待券商估值或授权行情。" : "核算起点 "+e(p.start);
  const ref = p.reference;
  let reference = "";
  if (ref && ref.currency==="USD" && Number.isFinite(ref.marketValue) && Number.isFinite(ref.close)) {
    reference = '<p class="mk-reference">IEX 单一场所参考市值　<strong>'+e(money(ref.marketValue,ref.currency))+'</strong><small>'+
      e(ref.date)+' 日终延迟数据 · 每股 '+e(amt(ref.close,ref.currency))+
      ' · <a href="'+e(ref.sourceUrl)+'" target="_blank" rel="noopener noreferrer">查看来源</a></small></p>';
  }
  return '<article class="mk-position"><h3>'+e(p.symbol)+'　'+n(p.quantity)+' 股</h3><small>'+meta+'</small>'+
    valueMetrics(fields,p.currency,e)+reference+'</article>';
}
function brokerForms() {
  const table = (label,cols,name) => '<label>'+label+'<small>'+cols.join("、")+'</small><textarea aria-label="'+label+'" name="'+name+'" rows="3" maxlength="64000" spellcheck="false"></textarea></label>';
  return '<details class="mk-statement-input"><summary>补录券商估值</summary><p>从表格按列粘贴，金额使用原币种。没有显示的数值留空并保留该列；当日盈亏只填对应行的券商数值。</p>'+
    form("broker-values", table("持仓明细表格",positionColumns,"lines")+table("账户汇总表格",statementColumns,"summaries"),"保存券商估值")+'</details>';
}
function portfolio(root, ctx, b, refreshState) {
  const e = ctx.esc;
  const accountForm = form(
    "account",
    field("持有人昵称", input("holder", 'required maxlength="45"')) +
      field(
        "账户昵称",
        input("alias", 'required maxlength="45" placeholder="仅填昵称"'),
      ),
    "保存账户",
  );
  let editedId = null;
  const id = crypto.randomUUID(),
    opts = b.accounts
      .map((a) => option(e(a.id), e(a.holder) + " · " + e(a.alias)))
      .join("");
  const brisbaneDay = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Australia/Brisbane", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(new Date());
  const entryForm = form(
    "entry",
    field("账户", select("account", opts)) +
      field(
        "记录种类",
        select(
          "kind",
          Object.entries(types)
            .map(([k, v]) => option(k, v))
            .join(""),
        ),
      ) +
      field("股票代码", input("symbol", 'required maxlength="16"')) +
      field(
        "成本与成交币种",
        select(
          "currency",
          option("USD", "USD 美元") + option("AUD", "AUD 澳元"),
        ),
      ) +
      field("交易所当地日期", input("date", 'type="date" required')) +
      field("持仓核对日（布里斯班）", input("confirmedOn", 'type="date" value="' + brisbaneDay + '" max="' + brisbaneDay + '"')) +
      field(
        "股数",
        input("quantity", 'type="number" step="any" min="0" required'),
      ) +
      field(
        "单位成本／成交价",
        input(
          "price",
          'type="number" step="any" min="0" placeholder="快照成本未知可留空"',
        ),
      ) +
      field(
        "本笔交易费用",
        input("fee", 'type="number" step="any" min="0" value="0"'),
      ),
    "保存记录",
  );
  function accountCard(a) {
    const positions = b.positions.filter((p) => p.account === a.id),
      transactions = b.entries.filter((t) => t.account === a.id);
    return block(
      e(a.holder) + " · " + e(a.alias),
      accountStatements((b.accountSnapshots || []).filter(s=>s.account===a.id), e) +
        positions.map(p=>positionMarkup(p,e)).join("") +
        (positions.length ? "" : "<p>待录入</p>") +
        (positions.length ? totals(positions, b.fx, e) : "") +
        (transactions.length
          ? "<details><summary>已录入记录（" +
            transactions.length +
            "）</summary>" +
            transactions
              .slice()
              .sort(
                (x, y) =>
                  y.date.localeCompare(x.date) || y.sequence - x.sequence,
              )
              .map(
                (t) =>
                  "<p>" +
                  "交易所当地 " + e(t.date) +
                  " · " +
                  e(types[t.kind]) +
                  (t.kind === "opening" && t.confirmedOn ? " · 布里斯班核对日 " + e(t.confirmedOn) : "") +
                  " · " +
                  e(t.symbol) +
                  " · " +
                  n(t.quantity) +
                  " 股 × " +
                  (t.price == null ? "成本未知" : amt(t.price, t.currency)) +
                  " · 费用 " +
                  amt(t.fee, t.currency) +
                  ' <button type="button" data-edit="' +
                  e(t.id) +
                  '">编辑</button></p>',
              )
              .join("") +
            "</details>"
          : ""),
    );
  }
  root.innerHTML =
    '<div class="mk"><h1>我的持仓</h1>' +
    (!b.accounts.length
      ? block(
          b.historyReports?.length ? "当前持仓待核对" : "待录入",
          "<p>按账户录入已核实的数量和成本后，即可查看当前仓位。</p>",
        )
      : "") +
    '<div data-portfolio-accounts>' + b.accounts.map(accountCard).join("") + '</div>' +
    block("外部行情更新", '<div data-portfolio-run>' + portfolioRun(refreshState,e,b.positions) +
      '</div><button type="button" data-portfolio-refresh>' +
      (refreshState?.status === "running" ? "查看更新进度" : "更新持仓估值") +
      '</button><p role="status" data-portfolio-feedback></p>') +
    historyPanel(b.historyReports || [],e) +
    block("添加账户", accountForm) +
    (b.accounts.length
      ? block(
          "录入持仓或交易",
          "<p>新的核对快照会重设该证券的计算起点。买卖记录按移动平均成本核算。成本缺失时保留未知。</p>" +
            entryForm +
            '<details><summary>批量录入核对快照</summary><p>每行一笔，从表格复制以下七列，日期格式为 YYYY-MM-DD。</p><p>' +
            openingColumns.join("、") + '</p>' + form("openings",
              field("核对快照表格", '<textarea name="rows" rows="5" required maxlength="32000" spellcheck="false"></textarea>'),
              "保存核对快照") + '</details>' + brokerForms(),
        )
      : "") +
    block(
      "折算汇率",
      "<p>1 美元兑换的澳元数。只有各持仓的价格和对应汇率都齐全时，才显示该账户的折算总市值。</p>" +
        (b.fx
          ? "<p>1 USD = " +
            n(b.fx.rate) +
            " AUD · " +
            e(b.fx.source) +
            " · " +
            e(exchangeTime(b.fx.asOf, "Australia/Brisbane")) +
            "</p>"
          : "") +
        form(
          "fx",
          field(
            "USD → AUD",
            input("rate", 'type="number" min="0" step="any" required'),
          ) +
            field("来源", input("source", 'required maxlength="90"')) +
            field(
              "资料时间（设备当地时区）",
              input("asOf", 'type="datetime-local" required'),
            ),
          "保存汇率",
        ),
    ) +
    "</div>";
  bindHistoryImport(root,ctx,b.version,()=>renderMarkets(root,ctx,"portfolio"));
  const section = root.querySelector("[data-portfolio-run]");
  const update = root.querySelector("[data-portfolio-refresh]");
  const feedback = root.querySelector("[data-portfolio-feedback]");
  const accounts = root.querySelector("[data-portfolio-accounts]");
  const entryEditor = root.querySelector("form[data-mk=entry]");
  function showConfirmationDate() {
    const field = entryEditor.elements.confirmedOn;
    field.disabled = entryEditor.elements.kind.value !== "opening";
    field.closest("label").hidden = field.disabled;
  }
  if (entryEditor) entryEditor.elements.kind.onchange = showConfirmationDate;
  update.onclick = async () => {
    if (update.disabled) return;
    update.disabled = true;
    feedback.textContent = "正在读取持仓行情…";
    try {
      refreshState = refreshState?.status === "running"
        ? await ctx.api(portfolioEndpoint) : await ctx.api(portfolioEndpoint, {});
      if (!update.isConnected) return;
      section.innerHTML = portfolioRun(refreshState,e,b.positions);
      const latest = await ctx.api("/api/markets/portfolio");
      if (!update.isConnected) return;
      if (latest.version === b.version) {
        b.positions = latest.positions;
        b.accountSnapshots = latest.accountSnapshots;
        accounts.innerHTML = b.accounts.map(accountCard).join("");
        feedback.textContent = refreshState.status === "running" ? "正在更新，可再次查看进度。" : "已读取最新核查结果。";
      } else {
        feedback.textContent = "账户记录已在其他页面变更。请保存手头的录入，再重新打开本页核对估值。";
      }
    } catch (err) {
      feedback.textContent = err.message || "暂时无法更新，请稍后重试。";
    } finally {
      update.disabled = false;
      update.textContent = refreshState?.status === "running" ? "查看更新进度" : "更新持仓估值";
    }
  };
  accounts.onclick = (event) => {
      const button = event.target.closest("[data-edit]");
      if (!button) return;
      const entry = b.entries.find((t) => t.id === button.dataset.edit),
        el = root.querySelector("form[data-mk=entry]");
      if (!entry || !el) return;
      for (const key of [
        "account",
        "kind",
        "date",
        "confirmedOn",
        "symbol",
        "currency",
        "quantity",
        "price",
        "fee",
      ])
        el.elements[key].value = entry[key] ?? "";
      showConfirmationDate();
      editedId = entry.id;
      el.querySelector("button").textContent = "保存交易更正";
      el.scrollIntoView({ block: "center" });
      el.elements.quantity.focus({ preventScroll: true });
      if (!el.querySelector("[data-cancel-edit]")) {
        const cancel = document.createElement("button");
        cancel.type = "button";
        cancel.dataset.cancelEdit = "";
        cancel.textContent = "取消编辑";
        cancel.onclick = () => {
          editedId = null;
          el.reset();
          showConfirmationDate();
          el.querySelector("button").textContent = "保存记录";
          cancel.remove();
        };
        el.append(cancel);
      }
    };
  setupForms(
    root,
    ctx,
    b.version,
    {
      account: (v) => ctx.api("/api/markets/account", v),
      "broker-values": async (v) => {
        const items=parseBrokerRows(v.lines,false), accounts=parseBrokerRows(v.summaries,true);
        if (!items.length && !accounts.length) throw Error("请至少填写一行持仓明细或账户汇总。");
        const saved=await ctx.api("/api/markets/broker-valuations",{version:v.version,items,accounts});
        ctx.toast("已保存 "+saved.changed+" 行券商估值。"+(saved.skipped?"另有 "+saved.skipped+" 行已核对。":""));
      },
      openings: async (v) => {
        const items = parseOpeningRows(v.rows, b.accounts);
        const saved = await ctx.api("/api/markets/openings", {version:v.version, items});
        ctx.toast("已保存 " + saved.added + " 笔快照。" + (saved.skipped ? "已有 " + saved.skipped + " 笔相同记录。" : ""));
      },
      entry: (v) =>
        ctx.api(editedId ? "/api/markets/entry-edit" : "/api/markets/entry", {
          ...v,
          id: editedId || id,
        }),
      fx: (v) =>
        ctx.api("/api/markets/fx", {
          ...v,
          asOf: new Date(v.asOf).toISOString(),
        }),
    },
    () => renderMarkets(root, ctx, "portfolio"),
  );
}
function totals(rows, fx, e) {
  const active = rows.filter(p=>p.quantity>0);
  const currencies = [...new Set(active.map(p=>p.currency))];
  const sums = currencies.map(currency=>{
    const group=active.filter(p=>p.currency===currency);
    return {currency, count:group.length, value:group.every(p=>Number.isFinite(p.marketValue)) ?
      group.reduce((sum,p)=>sum+p.marketValue,0) : null};
  });
  let html = sums.filter(s=>(s.count>1||currencies.length>1) && s.value!==null).map(s=>
    '<p>持仓明细市值小计　'+e(money(s.value,s.currency))+'</p>').join("");
  if (currencies.length>1 && sums.every(s=>s.value!==null) && Number.isFinite(fx?.rate) && fx.rate>0) {
    const converted=sums.reduce((sum,s)=>sum+s.value*(s.currency==="USD"?fx.rate:1),0);
    html+='<p>持仓明细折算市值　'+e(money(converted,"AUD"))+' · 1 USD = '+e(n(fx.rate))+' AUD · '+
      e(exchangeTime(fx.asOf,"Australia/Brisbane"))+(fx.source?' · '+e(fx.source):'')+'</p>';
  }
  const references=rows.filter(p=>p.reference?.currency==="USD" && Number.isFinite(p.reference.marketValue) && Number.isFinite(p.reference.close));
  if (references.length) html+=iexCredit(references.map(p=>({eod:p.reference})));
  return html;
}
export async function renderMarkets(root, ctx, route, sub = "") {
  if (route === "portfolio") {
    const [book, refreshState] = await Promise.all([
      ctx.api("/api/markets/portfolio"),
      ctx.api(portfolioEndpoint).catch(() => null),
    ]);
    return portfolio(root, ctx, book, refreshState || book.refresh);
  }
  if (route === "stocks" && sub === "quotes") return renderClosingPrices(root, ctx);
  return renderCompanyNews(root,ctx,sub === "manage");
}
