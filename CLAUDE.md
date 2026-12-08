# Claude Code 接手指南

「杰克想知道」是一个极简的个人股票信息站：**每小时更新的股票新闻** + **每个美股交易日收盘后的当日市场总结（重点看科技板块）** + 事件日历。没有服务器、数据库或登录，部署的是纯静态文件。

- Node.js 22+ 即可，无依赖。`npm run content` 校验并生成 `public/data.js`，`npm test` 跑测试，`npm run build:public` 生成 `dist/`。
- 内容全部在 `content/`，规则见 `content/README.md`。改内容 → `npm run content` → `npm test` → 分支 + PR。
- 只用可核实的公开来源，每条都要有 https 链接；不编造数字。不放个人持仓、Slack 内容、账户或密钥。
- 部署：合并到 `main` 后 Cloudflare Workers 自动构建发布 `dist/`（见 `DEPLOY.md`）。
- 旧版的私人工作台、股票学院、主题地图、术语词典已在 2026-12 精简时删除，需要时可从 git 历史找回。
