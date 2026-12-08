# 内容目录

改完运行 `npm run content` 生成 `public/data.js`，和内容一起提交。`npm test` 会检查生成文件是否过期。

| 文件 | 页面 | 更新频率 |
| --- | --- | --- |
| `news/<布里斯班日期>.json` | `#news` 股票新闻（首页） | 每小时 |
| `summaries/<美东交易日>.json` | `#summary` 当日市场总结 | 每个美股交易日收盘后 |
| `calendar.json` | `#calendar` 事件日历 | 需要时 |

## 新闻 `news/2026-12-08.json`

```json
{ "items": [ {
  "id": "tesla-spacex-talks-end-2026-12-07",
  "time": "2026-12-08T07:00:00+10:00",
  "tag": "公司",
  "tickers": ["TSLA"],
  "title": "一句话标题",
  "summary": "两三句：发生了什么、数字、影响。",
  "sources": [["来源名", "https://..."]],
  "body": [["小标题", "段落", [["来源名", "https://..."]]]]
} ] }
```

- 文件名是新闻的布里斯班日期。`time` 写带时区的时间（不知道具体时间就只写日期）。
- `tag` 只能是：科技、公司、宏观、加密、市场。`body` 可选，有 `body` 的新闻会有全文页。
- 新闻只收和股票有关的：个股、板块（科技优先）、利率汇率、商品、加密。每条至少一个 https 来源。
- 同一事件有新进展时，新写一条，不改旧的。超过 30 天的新闻文件可以删除。

## 当日市场总结 `summaries/2026-12-07.json`

文件名和 `date` 是美东交易日。字段：`label`、`headline`、`analysis`（以「AI 分析：」开头）、`indices`（标普 500、纳指、道指等，`name/value/change/source/url`）、`tech`（`summary` + `items`：`symbol/name/change/note/source/url`）、`movers`（标普 500 涨跌前五，每只 `symbol/name/kind(公司|基金)/change/about/why/sources`）、`other`（美债收益率、原油、黄金、比特币等）、`sources`。

- 涨跌幅格式 `+8.3%` / `−8.3%`；盘中数字要注明「盘中」。来源说法不一致时写区间或「约」。
- `why` 是 AI 根据当天报道的分析；查不到原因就写「没有查到公司自身的消息」，不编造。

## 日历 `calendar.json`

每个事件：`date`、`brisbane`（可选，布里斯班时间）、`title`、`kind`、`why`、`source`、`url`、`confirmed`、`tickers`（可选）。
