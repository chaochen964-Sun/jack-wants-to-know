const endpoint="/api/markets/company-news";
const dateFmt=new Intl.DateTimeFormat("zh-CN",{timeZone:"Australia/Brisbane",month:"numeric",day:"numeric",year:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
function dateLabel(value,precision) {
  if(precision==="date")return value.slice(0,10)+" · 仅提供日期";
  const t=Date.parse(value);
  if(!Number.isFinite(t))return "发布时间未知";
  const m=Math.floor((Date.now()-t)/60000);
  const age=m<0?"":m<1?"刚刚":m<60?m+" 分钟前":m<1440?Math.floor(m/60)+" 小时前":"";
  return (age?age+" · ":"")+dateFmt.format(t)+"（布里斯班）";
}
export function renderCompanyNews(root,ctx,manage=false) {
  const e=ctx.esc;
  root.innerHTML='<div class="mk company-news"><div class="page-head"><div><h1>关注公司动态</h1><p class="muted" data-updated></p></div><div class="closing-actions"><a href="#stocks/quotes">关注股票行情</a><button type="button" class="primary" data-company-news-refresh>更新最新新闻</button></div></div>'+
    '<p role="status" data-feed-status></p><details class="company-tools"><summary>筛选与管理关注公司</summary><label>只看这家公司<select data-company-filter><option value="">全部公司</option></select></label>'+
    '<details data-manage><summary>管理关注公司</summary><form data-company-add class="mk-form"><label>股票代码<input name="symbol" required maxlength="16" placeholder="例如 NVDA 或 BHP.AX"></label><label>交易所<select name="exchange"><option value="NASDAQ">纳斯达克</option><option value="NYSE">纽约证券交易所</option><option value="ASX">澳大利亚证券交易所</option></select></label><button>添加关注</button></form>'+
    '<form data-company-remove class="mk-form"><label>移出名单<select name="symbol" required></select></label><button>移出关注</button></form><p role="status" data-edit-status></p></details>'+
    '<a href="#research">进入公司研究 →</a></details><section class="panel company-feed" aria-label="公司事件"><div data-company-news-list></div></section></div>';
  const page=root.querySelector(".company-news");
  const el=s=>page.querySelector(s),list=el("[data-company-news-list]"),filter=el("[data-company-filter]"),btn=el("[data-company-news-refresh]"),status=el("[data-feed-status]");
  const add=el("[data-company-add]"),remove=el("[data-company-remove]"),editStatus=el("[data-edit-status]");
  if(manage){el(".company-tools").open=true;el("[data-manage]").open=true;}
  let data={items:[],symbols:[]}, timer, polls=0, revision=0, editing=false;
  function options(select,first){
    const selected=select.value;
    select.replaceChildren(new Option(first,""),...data.symbols.map(s=>new Option(s.name&&s.name!==s.symbol?s.name+" · "+s.symbol:s.symbol,s.symbol)));
    if(data.symbols.some(s=>s.symbol===selected)) select.value=selected;
  }
  function draw(){
    const rows=data.items.filter(i=>!filter.value||i.symbols.includes(filter.value));
    list.innerHTML=rows.map((i,index)=>{
      let u;try{u=new URL(i.url);}catch{return "";}
      if(u.protocol!=="https:"||u.username||u.password)return "";
      const symbols=filter.value?[filter.value]:i.symbols;
      const links=symbols.map(symbol=>{
        const href="#research/"+encodeURIComponent(symbol)+"?story="+encodeURIComponent(i.id);
        return '<a class="company-research-entry" href="'+e(href)+'">'+(symbols.length===1?"研究这家公司":"研究 "+e(symbol))+'</a>';
      }).join("");
      return '<article class="company-event"><div class="company-meta"><b>'+e(i.symbols.join(" · "))+'</b><span>'+e(i.category||"公司动态")+'</span><time datetime="'+e(i.publishedAt)+'">'+e(dateLabel(i.publishedAt,i.precision))+'</time></div>'+
        '<h2><a target="_blank" rel="noopener noreferrer" href="'+e(u.href)+'">'+e(i.title)+'</a></h2>'+(i.summary?'<p>'+e(i.summary)+'</p>':'')+
        '<div class="company-actions"><a class="company-source" target="_blank" rel="noopener noreferrer" href="'+e(u.href)+'">'+e(i.source||u.hostname)+' · 查看原文 ↗</a>'+links+'<button type="button" class="company-ask" data-story-index="'+index+'">问 AI</button></div></article>';
    }).join("")||'<p class="company-empty">'+(filter.value?"这家公司暂无已核实的近日报道。":"暂无已保存的公司报道。可点「更新最新新闻」查询。")+'</p>';
  }
  list.onclick=event=>{
    const button=event.target.closest("[data-story-index]");
    if(!button)return;
    const i=data.items.filter(row=>!filter.value||row.symbols.includes(filter.value))[Number(button.dataset.storyIndex)];
    if(i)ctx.ask(i.title,[i.summary,i.symbols.join("、"),i.source,i.publishedAt,i.url].join("\n"));
  };
  function show(next) {
    data=next;options(filter,"全部公司");options(remove.elements.symbol,"选择公司");draw();
    el("[data-updated]").textContent=(data.lastSuccess?"上次更新 "+dateFmt.format(new Date(data.lastSuccess))+" · ":"")+"每天约 "+(ctx.session?.local?data.schedule.time:data.schedule.time.slice(0,3)+"30")+"（布里斯班）更新";
    const working=data.status==="working";btn.disabled=working;btn.textContent=working?"正在更新…":"更新最新新闻";
    status.textContent=data.message||(working?"正在查找新报道，已有新闻可继续阅读。":"");
    if(working&&polls++<35)timer=setTimeout(()=>{if(page.isConnected)void request();},5000);
    else if(working){btn.disabled=false;btn.textContent="查看更新进度";}
  }
  async function request(body){
    clearTimeout(timer);const seq=++revision;btn.disabled=true;
    if(body){btn.textContent="正在更新…";status.textContent="正在查找新报道，已有新闻可继续阅读。";}
    try{const next=await ctx.api(endpoint,body);if(page.isConnected&&seq===revision)show(next);}
    catch(err){if(!page.isConnected||seq!==revision)return;status.textContent=err.message||"无法读取公司报道。";btn.disabled=false;btn.textContent=data.status==="working"?"查看更新进度":"更新最新新闻";}
  }
  btn.onclick=()=>{if(!btn.disabled){polls=0;void request(data.status==="working"?undefined:{action:"refresh"});}};
  filter.onchange=draw;
  for(const form of [add,remove])form.onsubmit=async ev=>{
    ev.preventDefault();if(editing)return;editing=true;const adding=form===add;
    const buttons=[add.querySelector("button"),remove.querySelector("button")];buttons.forEach(b=>b.disabled=true);
    const symbol=form.elements.symbol.value.trim().toUpperCase();
    try{const book=await ctx.api("/api/markets/watchlist");if(!root.isConnected)return;
      await ctx.api("/api/markets/watchlist",{action:adding?"add":"remove",symbol,version:book.version,...(adding?{exchange:form.elements.exchange.value}:{})});
      if(!root.isConnected)return;if(adding)form.reset();editStatus.textContent=adding?"已添加关注。":"已移出关注。";await request();
    }catch(err){editStatus.textContent=err.message||"未能保存关注名单。";}finally{editing=false;buttons.forEach(b=>b.disabled=false);}
  };
  return request();
}
