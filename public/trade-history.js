const flowNames={deposit:'入金',withdrawal:'出金',fee:'费用',other:'其他'};
function amount(value,currency) {
  return value===undefined||value===null?'未知':String(value)+(currency?' '+currency:'');
}
function note(x,esc) {return x?'<p class="pale">'+esc(x)+'</p>':'';}
function accountRows(a,esc) {
  const securities=a.positions.map(p=>{
    const rows=p.trades.map(t=>'<div class="chat-entry"><b>'+esc(t.date)+' · '+(t.side==='buy'?'买入':'卖出')+' '+esc(t.quantity)+' 股</b>'+
      '<dl class="mk-metrics"><div><dt>成交单价</dt><dd>'+esc(amount(t.price,p.currency))+'</dd></div>'+
      '<div><dt>费用（原列）</dt><dd>'+esc(amount(t.fee,p.currency))+'</dd></div>'+
      '<div><dt>交易净额（原列）</dt><dd>'+esc(amount(t.net,p.currency))+'</dd></div></dl>'+note(t.note,esc)+'</div>').join('');
    return '<details><summary>'+esc(p.symbol)+' · '+esc(p.currency)+' · '+p.trades.length+' 笔成交</summary>'+
      '<p>本批已实现盈亏 · '+esc(amount(p.realized,p.currency))+'</p>'+note(p.note,esc)+
      (rows||'<p>原报告没有逐笔成交。</p>')+'</details>';
  }).join('');
  const cash=(a.cashFlows||[]).map(r=>'<div class="chat-entry">'+esc(r.date)+' · '+esc(flowNames[r.kind]||r.kind)+' · '+esc(amount(r.amount,r.currency))+note(r.note,esc)+'</div>').join('');
  const realized=(a.realized||[]).map(r=>'<p>账户已实现盈亏（原报告） · '+esc(amount(r.amount,r.currency))+'</p>'+note(r.note,esc)).join('');
  return '<section class="chat-entry"><h3>'+esc(a.holder)+' · '+esc(a.alias)+'</h3>'+note(a.note,esc)+realized+securities+
    (cash?'<details><summary>出入金与费用（'+a.cashFlows.length+'）</summary>'+cash+'</details>':'')+'</section>';
}
export function historyPanel(reports,esc) {
  const summaries=[...reports].sort((a,b)=>b.asOf.localeCompare(a.asOf)||a.reportId.localeCompare(b.reportId)||b.revision-a.revision).map(r=>{
    const n=r.accounts.reduce((c,a)=>c+a.positions.reduce((v,p)=>v+p.trades.length,0),0);
    return '<details class="settings-doc chat-entry"><summary>'+esc(r.source)+' · 截至 '+esc(r.asOf)+' · 第 '+r.revision+' 版</summary>'+
      '<p>'+r.accounts.length+' 个账户 · '+n+' 笔成交</p>'+note(r.note,esc)+r.accounts.map(a=>accountRows(a,esc)).join('')+'</details>';
  }).join('');
  return '<section class="panel mk-panel"><h2>历史成交档案</h2><p>按原报告查看各账户的成交、费用和已实现盈亏。当前持仓另行核对录入。</p>'+
    (summaries||'<p class="empty">尚无已核历史报告。</p>')+
    '<details class="settings-doc"><summary>导入已核历史报告</summary>'+
    '<p>选择本站格式的 JSON 文件。报告只使用持有人与账户昵称，来源和核查说明中也请省略真实账号。</p>'+
    '<form data-history-import class="stack"><label>已核历史报告 JSON<input name="history" type="file" accept=".json,application/json" required></label>'+
    '<div class="button-row"><button type="submit" class="mk-primary">导入到历史档案</button></div><p role="status" aria-live="polite"></p></form>'+
    '<details><summary>查看 JSON 格式示例</summary><p>以下为格式示例，数值均为虚构。金额或费用未披露时使用 null；net 与 realized 按来源原值保留。</p>'+
    '<pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(JSON.stringify({schema:'jack-trade-history-v1',reportId:'sample-report',revision:1,asOf:'2025-12-31',source:'虚构格式示例',note:'示例',accounts:[{holder:'示例持有人',alias:'示例账户',positions:[{symbol:'EXAMPLE',currency:'USD',realized:null,trades:[{date:'2025-12-12',side:'sell',quantity:2,price:3,fee:null,net:null}]}],cashFlows:[{date:'2025-12-01',kind:'deposit',currency:'USD',amount:10}],realized:[{currency:'USD',amount:null}]}]},null,2))+'</pre></details></details></section>';
}
export function bindHistoryImport(root,ctx,version,rerun) {
  const form=root.querySelector('[data-history-import]');if(!form)return;
  form.onsubmit=async ev=>{
    ev.preventDefault();
    const button=form.querySelector('button'), status=form.querySelector('[role=status]');
    if(button.disabled)return;
    const file=form.elements.history.files[0];if(!file){status.textContent='请选择历史报告 JSON。';return;}
    button.disabled=true;status.textContent='正在校验并保存…';
    try {
      if(file.size>128000)throw Error('文件超过单次导入上限 128 KB。');
      let report;
      try{report=JSON.parse((await file.text()).replace(/^\uFEFF/,''));}
      catch{throw Error('文件不是有效的 JSON，请检查格式。');}
      const result=await ctx.api('/api/markets/history-import',{version,report});
      if(root.isConnected){await rerun();ctx.toast(result.repeated?'相同版本已存在。':'历史报告已保存。');}
    }catch(err){status.textContent=err.message||'导入未完成，请重新核对文件。';}
    finally{button.disabled=false;}
  };
}
