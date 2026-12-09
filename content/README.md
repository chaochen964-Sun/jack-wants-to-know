# 内容目录

网站的编辑内容都放在这里，改完运行 `npm run content` 重新生成前端文件，然后一起提交。`npm test` 会检查生成文件是否过期。

| 文件 | 生成到 | 页面 |
| --- | --- | --- |
| `news/<布里斯班日期>.json` | `public/news-data.js` | 第一页「今日新闻」（默认半导体与 AI，`#sector/<板块>` 切换）、`#brief/<id>` 新闻全文（每小时更新） |
| `editorial/<id>.json` | `public/editorial.js` | 专题，和新闻一起按板块显示，`#article/<id>` |
| `editorial/_order.json` | 同上 | 专题的显示顺序和整体核查日期 |
| `markets/overview.json` | `public/insights-data.js` | `#markets` 市场总览（每个美股交易日收盘后更新） |
| `markets/calendar.json` | 同上 | `#calendar` 事件日历 |
| `markets/themes.json` | 同上 | 主题地图页面已下线，数据保留供涨跌榜和专题引用 |
| `markets/movers.json` | 同上 | `#movers` 每日涨跌榜：每个市场涨跌各最多 5 只，带「是什么」介绍、AI 分析和来源 |
| `markets/history/<美东交易日>.json` | `public/market-history.js` | 市场总览和涨跌榜的「往日记录」：`#markets/<日期>`、`#movers/<日期>`。`npm run content` 会自动把当前总览和涨跌榜存成这一天的一份，旧日子不动；不要删除 |
| `markets/glossary.json` | 同上 | 术语词典页面已下线，只用于专题正文里的虚线提示 |

## 板块（`sector`）

每条新闻和每篇专题都要写 `sector`，只能是：

| 编号 | 板块 | 收什么 |
| --- | --- | --- |
| `ai` | 半导体与 AI（重点） | 芯片、存储、AI 模型与算力、大型科技公司的 AI 业务 |
| `world` | 宏观与国际 | 美联储、利率、通胀数据、贸易政策、关税、战争、各国政治、亚洲市场 |
| `power` | 电力与周边 | 电力公司、核电、电网、燃气轮机、数据中心用电 |
| `crypto` | 加密与网安 | 比特币、加密公司、网络安全、量子安全 |
| `finance` | 金融 | 银行、券商、保险、支付 |
| `uschina` | 美中股 | 中概股、在美上市的中国公司、美中关系对个股的影响 |
| `growth` | 潜力股 | 小盘成长股、新上市公司、新题材 |
| `general` | 综合 | 其他美股大公司（特斯拉、SpaceX、消费、医药等） |

只收美股和与美股有关的国际要闻，不收澳洲本地生活新闻。

## 新闻 `news/2026-12-08.json`

```json
{ "items": [ {
  "id": "fed-hike-week-ahead-2026-12-08",
  "time": "2026-12-08T01:41:00+10:00",
  "sector": "world",
  "tickers": ["NVDA"],
  "lead": true,
  "title": "一句话中文标题",
  "summary": "两三句：发生了什么、数字、影响。",
  "sources": [["来源名", "https://..."]],
  "body": [["小标题", "段落", [["来源名", "https://..."]]]]
} ] }
```

- 文件名是布里斯班日期；`time` 写新闻发布时间（带 +10:00），不知道具体时间就只写日期。
- `lead: true` 标记当天最重要的一条（目前页面按时间排序，不单独突出）。
- `body` 可选。每条至少一个 https 来源。同一事件有新进展就新写一条，不改旧的。往日的新闻文件一直保留，不要删除（页面按日期分组显示）。

## 规则

- 每个数值、事件都要有日期和 https 来源；第三方估算的日期写 `"confirmed": false`。
- 专题可加 `themes` 和 `lessons`（页面已下线，构建时仍检查引用是否存在）。
- 主题里的股票角色只能是「受益」「受损」「反向」「观察」，描述报道中的同期走势，不写买卖建议。
- 涨跌榜只取指数成分股（美股用标普 500、澳股用 ASX 200），涨跌幅照抄公开收盘汇总；`why` 是 AI 根据当天报道的分析，查不到原因就写「没有查到公司自身的消息」，不编造。
- 不放个人持仓、Slack 原文、账户或联系方式。挂牌数据走 `scripts/import-entries.mjs`，不放在这里。

## 自动更新与部署

1. **内容更新**：定时任务每小时写新闻（`content/news/`），每个美股交易日收盘后更新市场总览、美股涨跌榜和事件日历。`overview.json`、`movers.json` 只放最新一天；改完运行 `npm run content`，它会把这一天存进 `markets/history/`，提交时要一起提交（`npm test` 会检查）。都是分支 → `npm run content` → `npm test` → PR → 合并。
2. **公开只读站**：已实现，见 `DEPLOY.md`。`npm run build:public` 生成 `dist/`，只含专题、看懂市场和学院，不带登录、不带编辑接口。
3. **受保护的编辑端**：挂牌录入、关注名单、新闻刷新放在单独的受保护入口，独立凭据，不和公开站共用。
4. 在以上设计确认前，`npm start` 只作本机预览，不直接部署到公网。
