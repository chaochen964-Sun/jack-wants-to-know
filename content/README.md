# 内容目录

网站的编辑内容都放在这里，改完运行 `npm run content` 重新生成前端文件，然后一起提交。`npm test` 会检查生成文件是否过期。

| 文件 | 生成到 | 页面 |
| --- | --- | --- |
| `watch/list.json` | `public/watch-data.js` | 第一页「每日看盘」：自选名单按 8 个板块，`#watch/<板块>/<日期>`，每只股票每天的开盘、收盘、涨跌、周涨跌（和 7 天前收盘比）、年涨跌（和一年前收盘比；上市不到一年的和上市首日开盘价比，标「上市以来」） |
| `watch/prices/<代码>.json` | `public/watch-data.js`、`public/watch/<代码>.json` | 最近 13 个月日线 + 最近一个交易日的 5 分钟走势（`intraday`，详情页「当日」图），**GitHub Actions 自动更新**（`.github/workflows/daily-watch.yml`，美股收盘后，`scripts/fetch-watch.mjs`，数据来自 Yahoo Finance），不要手改 |
| `companies/<代码>.json` | `public/watch/<代码>.json` | `#stock/<代码>` 股票详情页的公司资料：简介、关键数据、财报、重要事件（每周更新） |
| `news/<布里斯班日期>.json` | `public/news-data.js` | 底栏「新闻」（默认半导体与 AI，`#sector/<板块>` 切换）、`#brief/<id>` 新闻全文（每天早上和收盘价一起更新）；带 `tickers` 的新闻也会出现在股票详情页的「相关新闻」 |
| `editorial/<id>.json` | `public/editorial.js` | 专题，和新闻一起按板块显示，`#article/<id>` |
| `editorial/_order.json` | 同上 | 专题的显示顺序和整体核查日期 |
| `markets/overview.json` | `public/insights-data.js` | `#markets` 市场总览（每个美股交易日收盘后更新） |
| `markets/calendar.json` | 同上 | `#calendar` 事件日历 |
| `markets/themes.json` | 同上 | 主题地图页面已下线，数据保留供涨跌榜和专题引用 |
| `markets/movers.json` | 同上 | `#movers` 每日涨跌榜：每个市场涨跌各最多 5 只，带「是什么」介绍、AI 分析和来源。另有 `id: "jack"` 的「杰克关注」榜（`threshold: 3.5`，不限只数）：每日看盘自选名单里当天涨跌超过 3.5% 的全部股票，名单用 `node scripts/jack-movers.mjs <美东日期>` 列出（按看盘收盘价算），每只写「是什么」和原因分析 |
| `markets/history/<美东交易日>.json` | `public/market-history.js` | 市场总览和涨跌榜的「往日记录」：`#markets/<日期>`、`#movers/<日期>`。`npm run content` 会自动把当前总览和涨跌榜存成这一天的一份，旧日子不动；不要删除 |
| `markets/glossary.json` | 同上 | 术语词典页面已下线，只用于专题正文里的虚线提示 |

## 公司资料 `companies/NVDA.json`

```json
{ "symbol": "NVDA", "updated": "2026-12-09",
  "about": "三五句中文：做什么、主要业务和收入来源、客户。",
  "facts": [["市值", "约 3.13 万亿美元（12月8日）"], ["CEO", "黄仁勋"]],
  "earnings": { "last": { "date": "2026-11-17", "text": "每股收益和营收，对比预期" },
                "next": { "date": "2027-02-24", "confirmed": false, "text": "" } },
  "events": [{ "date": "2026-12-01", "title": "重要事件一句话", "url": "https://..." }],
  "sources": [["来源名", "https://..."]] }
```

- 只写可核实的公开资料，数字写日期；不写买卖建议，不写个人持仓。ETF 写跟踪什么、几倍杠杆、做多还是做空。
- 名单 `watch/list.json` 只放代码、中文名和 `market`（`ASX` 澳交所，`crypto` 加密币，美股不写）。

## 板块（`sector`）

每条新闻和每篇专题都要写 `sector`，只能是：

| 编号 | 板块 | 收什么 |
| --- | --- | --- |
| `ai` | 半导体与 AI（重点） | 芯片、存储、AI 模型与算力、大型科技公司的 AI 业务 |
| `world` | 宏观与国际 | 美联储、利率、通胀数据、贸易政策、关税、战争、各国政治、亚洲市场 |
| `power` | 电力与周边 | AI 带来的电力需求和配套：超级算力中心/数据中心的供电、电网、核电与小型堆、燃气轮机、储能、冷却与液冷、变压器和电气设备、数据中心地产与建设（如 VST、CEG、GEV、ETN、VRT、OKLO、SMR、NRG、TLN、EQIX、DLR、MOD），以及其他 AI 周边硬件和基础设施 |
| `crypto` | 加密与网安 | 比特币、加密公司、网络安全、量子安全 |
| `finance` | 金融 | 美股金融公司的消息：银行、投行、券商、资管与私募、保险、支付、交易所（美股第二大板块，仅次于科技） |
| `uschina` | 美中股 | 在美国上市、有中国背景的公司的新闻（阿里、拼多多、京东、百度、蔚来、小鹏、理想、网易、腾讯音乐、富途、贝壳等），以及美中关系对它们的影响 |
| `growth` | 潜力股 | 股价可能被低估的公司，以中小盘为主：新合同、业绩大超预期、新上市、分析师首次覆盖或大幅上调、并购传闻、新题材 |
| `general` | 综合 | 非科技、非金融的其他美股公司：Uber、Airbnb、超市零售、消费品、餐饮、航空出行、汽车、矿业与能源、医药医疗、工业、军工、媒体娱乐等各行各业 |

只收美股和与美股有关的国际要闻，不收澳洲本地生活新闻。

数量：每个板块每天都要有新闻。每小时一轮按 8 个板块逐个搜，每轮通常 8–15 条，每个板块有新消息就至少 1 条；半导体与 AI 最多。标题写清公司和数字，摘要三四句：发生了什么、关键数字、市场反应、为什么重要。重要新闻加 `body`。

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
- 涨跌榜只取指数成分股（美股用标普 500 和纳斯达克 100 两个榜，澳股用 ASX 200），涨跌幅照抄公开收盘汇总；`why` 是 AI 根据当天报道的分析，查不到原因就写「没有查到公司自身的消息」，不编造。
- 不放个人持仓、Slack 原文、账户或联系方式。挂牌数据走 `scripts/import-entries.mjs`，不放在这里。

## 自动更新与部署

1. **内容更新**：收盘价由 GitHub Actions 自动抓；定时任务每天早上写新闻（`content/news/`），每个美股交易日收盘后更新市场总览、涨跌榜（标普 500 和纳斯达克 100）和事件日历，每周更新公司资料（`content/companies/`）。`overview.json`、`movers.json` 只放最新一天；改完运行 `npm run content`，它会把这一天存进 `markets/history/`，提交时要一起提交（`npm test` 会检查）。都是分支 → `npm run content` → `npm test` → PR → 合并。
2. **公开只读站**：已实现，见 `DEPLOY.md`。`npm run build:public` 生成 `dist/`，只含专题、看懂市场和学院，不带登录、不带编辑接口。
3. **受保护的编辑端**：挂牌录入、关注名单、新闻刷新放在单独的受保护入口，独立凭据，不和公开站共用。
4. 在以上设计确认前，`npm start` 只作本机预览，不直接部署到公网。
