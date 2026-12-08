# 股票学院内容与核验记录

资料查阅日期为 2026 年 11 月 18 日。十三节课的解释、课堂练习、公式、测验和界面均为本项目原创。课程中的价格、权重、收益和汇率仅用于教学，应用不会将这些数值送入持仓或行情服务。课程内「核对原始资料」列出对应英文原文。

| 课程 | 核验范围 | 原始资料 |
| --- | --- | --- |
| 股票、ETF 与市值 | 股权、基金份额、发行在外股数 | [Investor.gov 股票](https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks)、[Moneysmart ETF](https://moneysmart.gov.au/managed-funds-and-etfs/exchange-traded-funds-etfs)、[Investor.gov 市值](https://www.investor.gov/introduction-investing/investing-basics/glossary/market-capitalization) |
| 订单、交易时段与盘前盘后 | 限价、市价、核心时段与延长交易风险 | [Investor.gov 订单](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-14)、[NYSE 时段与日历](https://www.nyse.com/markets/hours-calendars)、[ASX 现货市场时段](https://www.asx.com.au/markets/market-resources/trading-hours-calendar/cash-market-trading-hours)、[Investor.gov 延长时段](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-42) |
| 交割 | 美国多数适用证券交易 T+1，澳洲现货股市通常 T+2 | [SEC 投资者公告](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/new-t1-settlement-cycle-what-investors-need-know-investor-bulletin)、[ASX 交割周期](https://www.asx.com.au/markets/clearing-and-settlement-services/t1-settlement-cycle) |
| 交易成本、财报和估值 | 券商费用及换汇、三表、每股收益、市盈率 | [ASIC Moneysmart](https://moneysmart.gov.au/shares/how-to-buy-and-sell-shares)、[阅读 10-K](https://www.investor.gov/introduction-investing/getting-started/researching-investments/how-read-10-k)、[EPS](https://www.investor.gov/introduction-investing/investing-basics/glossary/earnings-share)、[P/E](https://www.investor.gov/introduction-investing/investing-basics/glossary/price-earnings-pe-ratio) |
| 新闻、分散与进阶风险 | 市场预期与股价、重叠持仓、买入期权及借款风险 | [ASX 股价教学材料](https://game.asx.com.au/static/documents/20_smg_shareprices.pdf)、[Moneysmart 分散](https://moneysmart.gov.au/how-to-invest/investment-diversification)、[SEC 期权](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-63)、[Moneysmart 杠杆](https://moneysmart.gov.au/how-to-invest/borrowing-to-invest) |

## InvestSkill 固定版本与使用范围

查阅仓库 [yennanliu/InvestSkill，提交 4d61af4ae5545a8fae8a78642c4f1a56ea3a20ec](https://github.com/yennanliu/InvestSkill/tree/4d61af4ae5545a8fae8a78642c4f1a56ea3a20ec)。本项目仅参考「学习者解释概念、课后自测、回到原始资料复核」的组织方式。未复制上游课程、提示词和交易信号。未安装、运行或打包任何上游程序，也没有将其加入运行或构建依赖。

已静态检查此提交的 [学习教练提示词](https://github.com/yennanliu/InvestSkill/blob/4d61af4ae5545a8fae8a78642c4f1a56ea3a20ec/prompts/learning-coach.md)、[事实核查提示词](https://github.com/yennanliu/InvestSkill/blob/4d61af4ae5545a8fae8a78642c4f1a56ea3a20ec/prompts/fact-check.md)、[安装器](https://github.com/yennanliu/InvestSkill/blob/4d61af4ae5545a8fae8a78642c4f1a56ea3a20ec/install.sh) 和 [许可证](https://github.com/yennanliu/InvestSkill/blob/4d61af4ae5545a8fae8a78642c4f1a56ea3a20ec/LICENSE)。教练提示检查来源、单位和缺失分母；核查提示要求按事实分别寻找证据。上游安装器默认从可移动的 main 分支下载并解包，可写入模型指令文件；本站不调用该脚本。上述审阅覆盖列出的文件与本站使用范围，未进行上游全库审计。

原始许可记录：

```text
MIT License

Copyright (c) 2026 yennanliu

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

