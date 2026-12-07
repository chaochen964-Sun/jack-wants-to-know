# 内容目录

网站的编辑内容都放在这里，改完运行 `npm run content` 重新生成前端文件，然后一起提交。`npm test` 会检查生成文件是否过期。

| 文件 | 生成到 | 页面 |
| --- | --- | --- |
| `editorial/<id>.json` | `public/editorial.js` | 首页专题、`#article/<id>` |
| `editorial/_order.json` | 同上 | 专题的显示顺序和整体核查日期 |
| `markets/overview.json` | `public/insights-data.js` | `#markets` 市场总览 |
| `markets/calendar.json` | 同上 | `#calendar` 事件日历 |
| `markets/themes.json` | 同上 | `#themes` 主题地图 |
| `markets/movers.json` | 同上 | `#movers` 每日涨跌榜：每个市场涨跌各最多 5 只，带「是什么」介绍、AI 分析和来源 |
| `markets/glossary.json` | 同上 | `#glossary` 术语词典，以及专题正文里的虚线提示 |

## 规则

- 每个数值、事件都要有日期和 https 来源；第三方估算的日期写 `"confirmed": false`。
- 专题可加 `themes`（主题编号）和 `lessons`（股票学院课程编号），构建时会检查引用是否存在。
- 主题里的股票角色只能是「受益」「受损」「反向」「观察」，描述报道中的同期走势，不写买卖建议。
- 涨跌榜只取指数成分股（美股用标普 500、澳股用 ASX 200），涨跌幅照抄公开收盘汇总；`why` 是 AI 根据当天报道的分析，查不到原因就写「没有查到公司自身的消息」，不编造。
- 不放个人持仓、Slack 原文、账户或联系方式。挂牌数据走 `scripts/import-entries.mjs`，不放在这里。

## 自动更新与部署

1. **内容更新**：每周在分支里改 `content/` → `npm run content` → `npm test` → PR。将来可以用定时任务自动起草这个 PR，由人审核合并。
2. **公开只读站**：已实现，见 `DEPLOY.md`。`npm run build:public` 生成 `dist/`，只含专题、看懂市场和学院，不带登录、不带编辑接口。
3. **受保护的编辑端**：挂牌录入、关注名单、新闻刷新放在单独的受保护入口，独立凭据，不和公开站共用。
4. 在以上设计确认前，`npm start` 只作本机预览，不直接部署到公网。
