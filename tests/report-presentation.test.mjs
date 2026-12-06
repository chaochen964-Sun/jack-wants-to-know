import test from 'node:test';
import assert from 'node:assert/strict';
import {itemFields,readItem} from '../public/reports.js';
import {parseQldNews} from '../src/qld-news.js';
test('区域统计显示统计期间，不冒充挂牌或要求个别物业审批',()=>{
 const html=itemFields({section:'property',type:'住宅成交统计',referencePeriod:'截至 2026-06-30 的 12 个月',price:'A$800,000',priceType:'住宅中位成交价'});
 assert.match(html,/统计期间/); assert.match(html,/2026-06-30/);assert.match(html,/区域统计，非个别物业挂牌/);assert.doesNotMatch(html,/挂牌状态|用途与审批/);
 assert.match(itemFields({section:'property',manual:true,status:'挂牌中'}),/挂牌状态/);
});
test('截短摘要明确提示，不补写未读原文',()=>{
 const html=readItem({section:'news',title:'报道',summary:'短摘要',summaryTruncated:true});
 assert.match(html,/截短摘要，不是完整报道/);
 assert.doesNotMatch(readItem({section:'news',title:'报道',summary:'全文'}),/截短摘要/);
 const article={'@type':'NewsArticle',headline:'Brisbane news',description:Array(30).fill('word').join(' '),url:'/statements/1',datePublished:'2026-11-18T10:00:00+10:00'};
 const rows=parseQldNews('<script type="application/ld+json">'+JSON.stringify(article)+'</script>',Date.parse('2026-11-18T01:00:00Z'));
 assert.equal(rows[0].summaryTruncated,true);
});
