# 公开只读版部署（Cloudflare Pages）

公开版只有阅读页面：今日头条（报纸版首页）、板块新闻、专题、市场总览、涨跌榜、事件日历和站内搜索。
不含服务器代码、数据库、登录、编辑端、关注名单或挂牌资料，也不会请求 `/api`。

## 本机检查

```
npm run content        # 改了 content/ 之后
npm test
npm run build:public   # 生成 dist/
python3 -m http.server 8788 --directory dist   # 打开 http://127.0.0.1:8788 预览
```

## Cloudflare Workers（当前使用）

仓库里的 `wrangler.jsonc` 只发布 `dist/` 静态文件，没有服务器脚本。项目设置：

- Build command：`npm run build:public`
- Deploy command：`npx wrangler deploy`
- 在项目的 **Settings → Domains & Routes**（或 **Domains** 标签）打开 Production 的 `workers.dev` 开关，网址是 `https://jack-wants-to-know.<账户子域>.workers.dev`。Preview 开关可以保持关闭。

## 另一种方式：Cloudflare Pages（只需一次）

1. 注册或登录 Cloudflare，进入 **Workers & Pages → Create → Pages → Connect to Git**。
2. 授权 GitHub，选择仓库 `jack-wants-to-know`，生产分支选 `main`。
3. 构建设置：
   - Framework preset：**None**
   - Build command：`npm run build:public`
   - Build output directory：`dist`
4. 点 **Save and Deploy**。完成后会得到 `https://<项目名>.pages.dev` 地址，可以发给朋友。

之后每次合并 PR 到 `main`，Cloudflare 会自动重新构建。其他分支的 PR 也会有单独的预览地址。

## 说明

- `robots.txt` 和 `X-Robots-Tag: noindex` 让搜索引擎不收录，只有拿到链接的人会访问。想公开被搜到时再去掉。
- `_headers` 设置了内容安全策略：只允许加载本站的脚本和样式，禁止被其他网站嵌入。
- 想只给特定朋友看，可以在 Cloudflare 的 **Zero Trust → Access** 给这个地址加邮箱验证（50 人以内免费）。
- 私人工作台（`npm start`）仍然只在本机运行，不部署。
