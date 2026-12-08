// The archive preserves statement values. Current positions use book.entries exclusively.
function reject(message, status=400) {
  throw Object.assign(new Error(message),{clientStatus:status});
}
function shape(value, allowed, path) {
  if(!value || typeof value !== 'object' || Array.isArray(value) ||
    Object.keys(value).some(k=>!allowed.includes(k)))reject(path+' 的字段或结构不符合历史报告格式。');
}
function list(value,path,optional=false) {
  if(optional && value===undefined)return [];
  if(!Array.isArray(value))reject(path+' 应是数组。');
  return value;
}
function label(value,path,limit=160) {
  if(typeof value!=='string'||!value.trim()||value.length>limit||/[\u0000-\u001f\u007f]/.test(value))
    reject(path+' 应填写规定长度以内的单行文字。');
  return value.trim();
}
function alias(value,path) {
  const name=label(value,path,60);
  if(/@|(?:\d[\s-]*){7,}/.test(name))reject(path+' 请使用昵称，不要填写账号或邮箱。');
  return name;
}
function note(value,path) {
  if(value===undefined||value===null)return '';
  if(typeof value !== 'string'||value.length>1500||/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value))reject(path+' 说明文字无效或超过 1500 字符。');
  return value.trim();
}
function currency(value,path) {
  if(typeof value!=='string'||!(/^[A-Z]{3}$/).test(value))reject(path+' 需要三位大写币种代码。');
  return value;
}
function number(value,path,{positive=false,nonnegative=false,required=false}={}) {
  if(value===null||value===undefined){if(!required)return null;reject(path+' 缺少数值。');}
  if(typeof value!=='number'||!Number.isFinite(value)||Math.abs(value)>Number.MAX_SAFE_INTEGER||
    (positive&&value<=0)||(nonnegative&&value<0))reject(path+' 数值无效。');
  return value;
}
function date(value,path,cutoff) {
  if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value)||!Number.isFinite(Date.parse(value))||
    new Date(value).toISOString().slice(0,10)!==value)reject(path+' 需要有效的 YYYY-MM-DD 日期。');
  if(cutoff&&value>cutoff)reject(path+' 晚于原报告截至日。');
  return value;
}
function unique(rows,key,path) {
  if(new Set(rows.map(key)).size!==rows.length)reject(path+' 内同一分组出现了两次，请保留各笔成交并合并分组。');
}
function trade(t,path,cutoff){
  shape(t,['date','side','quantity','price','fee','net','note'],path);
  if(!['buy','sell'].includes(t.side))reject(path+' 买卖方向仅接受 buy 或 sell。');
  return {
    date:date(t.date,path+'.date',cutoff),side:t.side,
    quantity:number(t.quantity,path+'.quantity',{positive:true,required:true}),
    price:number(t.price,path+'.price',{nonnegative:true}),
    fee:number(t.fee,path+'.fee'),net:number(t.net,path+'.net'),note:note(t.note,path)
  };
}
function position(p,path,cutoff) {
  shape(p,['symbol','currency','realized','note','trades'],path);
  if(typeof p.symbol!=='string'|| !/^[A-Z0-9][A-Z0-9.\-]{0,19}$/.test(p.symbol))reject(path+' 证券代码无效。');
  return {
    symbol:p.symbol,currency:currency(p.currency,path),realized:number(p.realized,path+'.realized'),note:note(p.note,path),
    trades:list(p.trades,path+'.trades').map((t,i)=>trade(t,path+'.trades['+i+']',cutoff))
  };
}
function account(a,path,cutoff){
  shape(a,['holder','alias','positions','cashFlows','realized','note'],path);
  const positions=list(a.positions,path+'.positions').map((p,i)=>position(p,path+'.positions['+i+']',cutoff));
  unique(positions,p=>p.symbol+' '+p.currency,path+'.positions');
  const cashFlows=list(a.cashFlows,path+'.cashFlows',true).map((r,i)=>{
    const loc=path+'.cashFlows['+i+']';shape(r,['date','kind','currency','amount','note'],loc);
    if(!['deposit','withdrawal','fee','other'].includes(r.kind))reject(loc+' 的现金变动种类无效。');
    return {date:date(r.date,loc+'.date',cutoff),kind:r.kind,currency:currency(r.currency,loc),amount:number(r.amount,loc+'.amount'),note:note(r.note,loc)};
  });
  const realized=list(a.realized,path+'.realized',true).map((r,i)=>{
    const loc=path+'.realized['+i+']';shape(r,['currency','amount','note'],loc);
    return {currency:currency(r.currency,loc),amount:number(r.amount,loc+'.amount'),note:note(r.note,loc)};
  });
  unique(realized,r=>r.currency,path+'.realized');
  return {holder:alias(a.holder,path+'.holder'),alias:alias(a.alias,path+'.alias'),positions,cashFlows,realized,note:note(a.note,path)};
}

export function normalizeHistory(report) {
  shape(report,['schema','reportId','revision','asOf','source','note','accounts'],'报告');
  if(report.schema!=='jack-trade-history-v1')reject('历史报告 schema 不受支持。');
  if(typeof report.reportId!=='string'||!/^[a-zA-Z][a-zA-Z0-9._-]{0,79}$/.test(report.reportId))
    reject('reportId 需要英文开头的稳定标识，最多 80 个字符。');
  if(!Number.isSafeInteger(report.revision)||report.revision<1)reject('revision 需要正整数。');
  const asOf=date(report.asOf,'asOf');
  const accounts=list(report.accounts,'accounts').map((a,i)=>account(a,'accounts['+i+']',asOf));
  if(!accounts.length)reject('报告至少要有一组账户资料。');
  unique(accounts,a=>JSON.stringify([a.holder,a.alias]),'accounts');
  return {schema:report.schema,reportId:report.reportId,revision:report.revision,asOf,
    source:label(report.source,'source'),note:note(report.note,'报告'),accounts};
}

export function stageHistoryImport(book,body) {
  shape(body,['report','version'],'导入请求');
  const report=normalizeHistory(body.report);
  const reports=book.data.historyReports || [];
  const existing=reports.find(r=>r.reportId===report.reportId && r.revision===report.revision);
  if(existing) {
    if(JSON.stringify(existing)!==JSON.stringify(report))reject('同一报告标识和版本已有不同内容。核对原件后用新版本记录更正。',409);
    return {repeated:true};
  }
  if(body.version!==book.version)reject('账本已更新，请重新读取后再导入。',409);
  book.data.historyReports=[...reports,report];
  return {repeated:false};
}
