import {dailyCount} from "./watch-eod.js";
const permissionLabel={missing_key:"本站报价未接入",storage_not_approved:"缓存许可待确认",not_entitled:"此市场尚未获授权"};
const qualityLabel={realtime:"实时源快照",delayed:"延迟行情",eod:"日终收盘"};
const stamp=s=>s?new Intl.DateTimeFormat("zh-CN",{timeZone:"Australia/Brisbane",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date(s))+" AEST":"";
const number=(v,digits=3)=>v==null?"未知":new Intl.NumberFormat("zh-CN",{maximumFractionDigits:digits}).format(v);
export function quoteSummary(item,history=false){
  const q=history?item.history?.quote:item.quote;
  const permission=history?item.historyPermission:item.quotePermission;
  const a=(history?item.historyAttempt:item.quoteAttempt)||{};
  const canRead=permission==="configured"||(!history&&item.historyPermission==="configured");
  if(!canRead)return permissionLabel[permission]||"权限待核对";
  if(a.state==="running")return q?"正在更新 · "+q.tradeDate+" 缓存":"正在更新";
  if(a.state==="interrupted"||a.state==="unknown")return q?"上次更新中断 · "+q.tradeDate+" 缓存":"上次尝试未确认完成";
  if(a.state==="failed"){
    const why={provider_rate_limited:"供应商限流",provider_denied:"供应商拒绝访问",network:"网络请求失败"}[a.code]||"更新失败";
    return why+(q?" · 已存 "+q.tradeDate:" · 暂无报价");
  }
  if(q)return (qualityLabel[q.quality]||"行情快照")+" · "+q.tradeDate;
  return "已配置 · 尚无成功记录";
}
export function attemptNote(a){
  if(!a || a.state==="never")return "";
  if(a.state==="failed")return "失败原因："+(a.detail||"来源未提供原因")+(a.finishedAt?" · "+stamp(a.finishedAt):a.startedAt?" · 尝试始于 "+stamp(a.startedAt):"");
  if(a.state==="running"||a.state==="interrupted"||a.state==="unknown")return a.startedAt?"上次尝试始于 "+stamp(a.startedAt):"";
  if(a.finishedAt)return "核查于 "+stamp(a.finishedAt)+(a.result==="older"?" · 来源较旧，保留原快照":a.result==="same"?" · 数据时间未变":"");
  return "";
}
export function watchNote(watch,logged){
  if(!logged)return "登录后查看个人关注名单。";
  if(!watch)return "读取关注名单失败，请重新打开。";
  if(!watch.items.length)return "尚未添加关注股票。";
  const daily=dailyCount(watch.items);
  if(daily)return daily+" / "+watch.items.length+" 只已有日终数值，交易日与来源见关注名单。";
  const ready=watch.items.filter(i=>i.quote).length;
  if(ready)return ready+" / "+watch.items.length+" 只已有价格 · 时间见个股页";
  if(!watch.provider?.keyPresent)return "尚无已保存的日终记录。个股页可查看外部参考图。";
  if(!watch.provider?.storageApproved)return "尚未确认行情缓存许可。";
  return watch.items.some(i=>i.quotePermission==="configured"||i.historyPermission==="configured")?"尚无成功报价，各股票的更新状态见下方。":"关注市场尚未获授权。";
}
export function candles(item,e){
  const bars=item.history?.bars||[];
  const label=quoteSummary(item,true),note=attemptNote(item.historyAttempt);
  let content="<p>"+e(label)+(note?"<br>"+e(note):"")+"</p>";
  if(!bars.length)return content+"<p>取得已授权的日线后将在此显示。</p>";
  const min=Math.min(...bars.map(b=>b.low)),max=Math.max(...bars.map(b=>b.high));
  const difference=max-min||Math.max(0.01,max*0.01),lo=min-difference*.10,hi=max+difference*.10;
  const left=64,right=600,top=18,bottom=158,width=right-left,step=width/bars.length;
  const y=v=>bottom-(v-lo)/(hi-lo)*(bottom-top);
  const maxVol=Math.max(0,...bars.map(b=>b.volume||0));
  let graphic="";
  for(const fraction of [0,.5,1]){
    const level=min+(max-min)*fraction,py=y(level);
    if(max===min&&fraction>0)continue;
    graphic+='<line x1="'+left+'" x2="'+right+'" y1="'+py+'" y2="'+py+'" stroke="#d8d5cc"/><text x="'+(left-5)+'" y="'+(py+4)+'" text-anchor="end" font-size="12">'+e(number(level))+"</text>";
  }
  bars.forEach((bar,i)=>{
    const x=left+(i+.5)*step,w=Math.min(21,step*.58),up=bar.close>=bar.open,col=up?"#12765d":"#a14438",oy=y(bar.open),cy=y(bar.close);
    graphic+='<g><title>'+e(bar.date+"　开 "+bar.open+"　高 "+bar.high+"　低 "+bar.low+"　收 "+bar.close+"　成交量 "+number(bar.volume,0))+'</title><line stroke="'+col+'" stroke-width="2" x1="'+x+'" x2="'+x+'" y1="'+y(bar.high)+'" y2="'+y(bar.low)+'"/><rect x="'+(x-w/2)+'" y="'+Math.min(oy,cy)+'" width="'+w+'" height="'+Math.max(1,Math.abs(cy-oy))+'" stroke="'+col+'" stroke-width="2" fill="'+(up?"white":col)+'"/>';
    if(bar.volume!==null&&maxVol>0){const height=bar.volume/maxVol*30;graphic+='<rect x="'+(x-w/2)+'" y="'+(204-height)+'" width="'+w+'" height="'+height+'" fill="'+col+'" opacity=".56"/>';}
    if(i===0||i===bars.length-1||i===Math.floor(bars.length/2))graphic+='<text x="'+x+'" y="227" text-anchor="middle" font-size="12">'+e(bar.date.slice(5))+"</text>";
    graphic+="</g>";
  });
  return content+'<p>Twelve Data · '+e(item.currency)+' · '+e(item.exchange==='ASX'?'悉尼':'纽约')+'交易日 · 未复权</p><svg style="display:block;width:100%;max-width:760px;height:auto" viewBox="0 0 620 236" role="img" aria-label="最近 '+bars.length+' 个交易日的价格蜡烛与成交量，完整数字见下方明细"><text x="3" y="201" font-size="12">成交量</text>'+graphic+'</svg><small>空心为上涨或持平，实心为下跌。下排为成交量。</small><details><summary>查看 '+bars.length+' 天开高低收及成交量</summary><div style="overflow:auto"><table><thead><tr><th>交易日</th><th>开</th><th>高</th><th>低</th><th>收</th><th>成交量</th></tr></thead><tbody>'+bars.slice().reverse().map(b=>"<tr><th>"+e(b.date)+"</th>"+[b.open,b.high,b.low,b.close,b.volume].map(v=>"<td>"+e(number(v,5))+"</td>").join("")+"</tr>").join("")+"</tbody></table></div></details>";
}
