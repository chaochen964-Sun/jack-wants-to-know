const key = s => String(s || "").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const eventKey = i => {
  const t = [i.originalTitle, i.title, i.originalSummary, i.summary].filter(Boolean).join(" ");
  if (/\becb\.fsr/i.test(i.url || "") || (/ecb\.pr|ecb\.sp/.test(i.url || "") && /financial stability review|金融稳定评估|金融稳定(?:前景|报告)/i.test(t))) {
    return "ecb-fsr-" + String(i.publishedAt || "").slice(0, 7);
  }
  return key(i.eventKey || i.originalTitle || i.title);
};
const targets = [["大布里斯班",5], ["澳洲全国",5], ["国际",3]];
const group = i => i.region === "大布里斯班"?0:/^澳洲(?:全国)?$/.test(i.region)?1:2;
export const meaningfulNews = i => {
  const title = key(i.originalTitle || i.title);
  const summary = key(i.originalSummary || i.summary);
  return summary.length >= (/\p{Script=Han}/u.test(summary)?28:65) &&
    summary !== title && !(summary.includes(title) && summary.length-title.length < 28) &&
    !i.sourceStale && !i.summaryTruncated;
};
// displayBrief marks unfinished translations; older reports may have no language tag.
export function canLeadNews(item) {
  return !item.manual && !item.translationPending && !item.briefIncomplete &&
    /\p{Script=Han}/u.test(item.title || "") && /\p{Script=Han}/u.test(item.summary || "") &&
    key(item.title) !== key(item.summary) && meaningfulNews(item);
}
export function dailyNews(items) {
  const unique = new Map();
  for(const item of items) {
    const k=eventKey(item);
    if (!k) continue;
    const old=unique.get(k);
    if(!old || (!meaningfulNews(old) && meaningfulNews(item))) unique.set(k,item);
  }
  const selected=[], gaps=[];
  for(let n=0;n<targets.length;n++){
    const [name,goal]=targets[n];
    const entries=[...unique.values()].filter(item=>group(item)===n);
    const qualified=entries.filter(meaningfulNews);
    const picked=qualified.slice(0,goal);
    selected.push(...picked,...entries.filter(i=>!meaningfulNews(i)).slice(0,goal-picked.length).map(i=>({...i,briefIncomplete:true})));
    if(picked.length < goal) gaps.push(name+"：核实到 "+picked.length+"/"+goal+" 条有实质摘要；不足部分不以标题或旧闻补齐");
  }
  return {items:selected, gaps};
}
