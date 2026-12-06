import { iexCredit } from "./watch-eod.js";

const endpoint = "/api/markets/watch-eod";
const prices = new Intl.NumberFormat("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 6 });
const brisbane = new Intl.DateTimeFormat("zh-CN", {
  timeZone: "Australia/Brisbane", dateStyle: "short", timeStyle: "short", hourCycle: "h23",
});
const fields = [["high", "最高价"], ["low", "最低价"], ["close", "收盘价"]];

function sourceLink(raw, label, esc) {
  try {
    const url = new URL(raw);
    if (url.protocol === "https:" && !url.username && !url.password) {
      return '<a href="' + esc(url.href) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + ' ↗</a>';
    }
  } catch { /* A source can be named without a public link. */ }
  return esc(label);
}

function barFor(item) {
  const bar = item.eod;
  if (!bar?.date || (item.expectedDate && bar.date > item.expectedDate)) return null;
  return fields.some(([key]) => Number.isFinite(bar[key])) ? bar : null;
}

function priceRow(item, esc) {
  const bar = barFor(item);
  const symbol = String(item.symbol);
  const name = item.name && item.name !== symbol ? '<small>' + esc(item.name) + '</small>' : '';
  const isIex = bar?.source === "IEX · Vibistic";
  const stale = bar && (item.stale || (item.expectedDate && bar.date < item.expectedDate));
  const time = bar ? '<time datetime="' + esc(bar.date) + '">' + esc(bar.date) + '</time>' : '暂无已核实记录';
  const detail = [];
  if (bar) {
    const label = isIex ? 'IEX 单一场所' : (bar.source || '来源待核实');
    detail.push(sourceLink(bar.sourceUrl, label, esc));
    if (bar.coverage && !isIex) detail.push(esc(bar.coverage));
    if (fields.some(([key]) => !Number.isFinite(bar[key]))) detail.push('缺项未公布');
  }
  if (!bar || stale) {
    if (item.reason) detail.push(esc(item.reason));
    if (item.exchange === "ASX" && /^[A-Z0-9]{2,8}\.AX$/.test(symbol)) {
      const code = symbol.slice(0,-3);
      const verified = ["BHP","WES","COL"].includes(code);
      const label = verified ? '查看历史价格原表' : '查询历史价格（收录待核实）';
      detail.push(sourceLink('https://stockanalysis.com/quote/asx/' + encodeURIComponent(code) + '/history/', label, esc));
    } else if (item.lookupUrl) detail.push(sourceLink(item.lookupUrl, '查看历史价格', esc));
  }
  const numeric = fields.map(([key]) => {
    const value = bar?.[key];
    return '<td data-price="' + key + '">' +
      (Number.isFinite(value) ? prices.format(value) : '<span class="close-missing" aria-label="暂无数据">—</span>') + '</td>';
  }).join("");
  return '<tr data-close-symbol="' + esc(symbol) + '"><th scope="row"><a href="#research/' +
    encodeURIComponent(symbol) + '">' + esc(symbol) + '</a>' + name + '</th>' + numeric +
    '<td class="close-meta">' + time + (stale ? ' <span class="close-prior">' + (item.expectedDate ? '较早交易日' : '休市日历待核实') + '</span>' : '') +
    (detail.length ? '<small>' + detail.join(' · ') + '</small>' : '') + '</td></tr>';
}

export function closingTables(items, esc) {
  if (!items.length) return '<p class="panel">关注名单为空。可在「管理关注公司」添加股票。</p>';
  const groups = new Map();
  for (const item of items) {
    const market = item.exchange === "ASX" ? "澳股" : (item.currency === "USD" ? "美股" : "其他市场");
    const group = market + ' · ' + ({ USD: "美元 USD", AUD: "澳元 AUD" }[item.currency] || item.currency || '币种待核实');
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push(item);
  }
  const sections = Array.from(groups, ([name, rows]) => {
    const dates = [...new Set(rows.map(i => i.expectedDate).filter(Boolean))];
    const target = dates.length === 1 ? ' · 最近已收盘交易日 ' + esc(dates[0]) : '';
    return '<section class="panel close-group"><header><h2>' + esc(name) + '</h2><p>' + rows.length + ' 只' + target +
      '</p></header><table aria-label="' + esc(name) + '日终行情"><thead><tr><th scope="col">股票</th>' +
      fields.map(([,label]) => '<th scope="col">' + label + '</th>').join('') +
      '<th scope="col" class="close-meta">交易日与来源</th></tr></thead><tbody>' +
      rows.map(i => priceRow(i, esc)).join('') + '</tbody></table></section>';
  });
  const rendered = items.map(item => ({eod:barFor(item)}));
  const credit = iexCredit(rendered);
  return sections.join('') + (credit ? '<aside class="close-attribution"><p>IEX 数据仅覆盖该场所常规时段成交，按拆股调整，收盘后延迟公布。全美市场的高低价和收盘价可能不同。</p>' + credit + '</aside>' : '');
}

export async function renderClosingPrices(root, ctx) {
  root.innerHTML = '<div class="mk closing-prices"><header class="page-head"><div><h1>关注股票行情</h1>' +
    '<p class="muted">按交易所当地交易日查看已收盘的最高、最低和收盘价。</p></div>' +
    '<div class="closing-actions"><a href="#stocks/manage">管理关注公司</a><button type="button" class="primary" data-close-refresh>更新收盘行情</button></div></header>' +
    '<p class="close-updated" data-close-updated></p><p role="status" data-close-status></p><div data-close-tables></div></div>';
  const button = root.querySelector('[data-close-refresh]');
  const info = root.querySelector('[data-close-updated]');
  const status = root.querySelector('[data-close-status]');
  const body = root.querySelector('[data-close-tables]');
  async function load(refresh) {
    if (button.disabled) return;
    button.disabled = true;
    status.textContent = refresh ? '正在核查日终记录…' : '正在读取已保存的行情…';
    try {
      const result = await ctx.api(endpoint, refresh ? {} : undefined);
      if (!root.isConnected) return;
      body.innerHTML = closingTables(result.items, ctx.esc);
      const details = [];
      if (result.schedule?.time) details.push('每日 ' + result.schedule.time + ' 起检查');
      if (result.lastAttempt && Number.isFinite(Date.parse(result.lastAttempt))) details.push('上次检查 ' + brisbane.format(new Date(result.lastAttempt)));
      info.textContent = details.length ? details.join(' · ') + '（布里斯班时间）' : '';
      status.textContent = result.issue || (refresh ? '已完成本次检查。各股票的交易日见下表。' : '');
    } catch (err) {
      if (root.isConnected) status.textContent = err.message || '暂时无法读取收盘行情。';
    } finally { button.disabled = false; }
  }
  button.onclick = () => load(true);
  await load(false);
}
