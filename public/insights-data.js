// 由 scripts/build-content.mjs 根据 content/ 生成，请勿直接修改。改 content/ 后运行 npm run content。
export const overview = {
  "asOf": "2026-12-28",
  "note": "每个美股交易日收盘后更新的快照，不是实时行情。数值来自公开报道，不同数据源可能有小差异；需要精确数字请点「核对」看原始来源。",
  "groups": [
    {
      "id": "equities",
      "title": "股市",
      "items": [
        {
          "name": "标普 500",
          "value": "7,418.97",
          "change": "-0.16%",
          "asOf": "2026-12-28",
          "why": "跌约 12 点，盘中一度跌 0.7% 后收回大半，245 只上涨、252 只下跌。周末前后两件事压低情绪：美军空袭古巴军事目标，特朗普让对华芯片出口法案不签也生效。能源最强，通信服务最弱。",
          "source": "TheStreet Pro 收盘整理",
          "url": "https://pro.thestreet.com/stock-market-today/2026-12-28"
        },
        {
          "name": "纳斯达克综合指数",
          "value": "25,090.63",
          "change": "-0.38%",
          "asOf": "2026-12-28",
          "why": "跌约 97 点。Alphabet、Meta 各跌约 1%，特斯拉跌 1.95%，苹果和微软各跌约 0.6%；另有报道说 OpenAI 没达到季度目标，加重对 AI 花费的担心。纳指 100 跌 0.28% 到 27,924.63。",
          "source": "钜亨网美股盘后",
          "url": "https://news.cnyes.com/news/id/6707032"
        },
        {
          "name": "道琼斯工业指数",
          "value": "50,481.92",
          "change": "-0.11%",
          "asOf": "2026-12-28",
          "why": "跌约 57 点，盘中最多跌 229 点。11 只上涨、19 只下跌：雪佛龙涨 1.66%、联合健康涨 1.39%，IBM 跌 0.96%。",
          "source": "aktiencheck 道指收盘分析",
          "url": "https://aktiencheck.de/artikel/dow-jones-analyse-des-tages-2026-12-28"
        },
        {
          "name": "费城半导体指数 SOX",
          "value": "9,825.07",
          "change": "+0.84%",
          "asOf": "2026-12-28",
          "why": "开盘跌约 1.7%，尾盘转涨。上周跌得多的设备股反弹：阿斯麦涨 4.28%、泛林涨 3.84%、应用材料涨 2.17%。博通涨 1.44%，英伟达基本持平在 141.85 美元，美光跌 1.83%。",
          "source": "钜亨网美股盘后",
          "url": "https://news.cnyes.com/news/id/6707032"
        }
      ]
    },
    {
      "id": "rates",
      "title": "利率",
      "items": [
        {
          "name": "美国 10 年期国债收益率",
          "value": "约 5.03%–5.04%",
          "change": "大致持平",
          "asOf": "2026-12-28",
          "why": "节日周变动很小。2 年期和 5 年期国债拍卖需求偏弱，2 年期收益率约 4.85%。市场等周三的美联储 12 月会议纪要。",
          "source": "TheStreet Pro 收盘整理",
          "url": "https://pro.thestreet.com/stock-market-today/2026-12-28"
        }
      ]
    },
    {
      "id": "fx",
      "title": "汇率",
      "items": [
        {
          "name": "澳元兑美元 AUD/USD",
          "value": "约 0.651",
          "change": "大致持平",
          "asOf": "2026-12-28",
          "why": "盘中一度跌到 0.650 附近，后来收回。美元指数涨约 0.3%，古巴局势和中美芯片争端让投资者偏向避险；澳洲当天补休节礼日，本地消息少。",
          "source": "Babypips 外汇市场总结",
          "url": "https://www.babypips.com/news/daily-financial-forex-market-recap-2026-12-28"
        }
      ]
    },
    {
      "id": "commodities",
      "title": "大宗商品",
      "items": [
        {
          "name": "布伦特原油",
          "value": "约 88.0 美元/桶",
          "change": "约 -0.3%",
          "asOf": "2026-12-28",
          "why": "3 月合约约 87.99 美元；2 月合约结算 90.15 美元，跌 0.7%。WTI 2 月合约结算 79.89 美元，跌 1.3%。空袭古巴只让油价短暂跳涨，因为对供应影响小；美元走强、明年供应过剩的预期压价。",
          "source": "Rigzone 原油结算",
          "url": "https://www.rigzone.com/news/crude_falls_as_stronger_dollar_limits_gains-28-dec-2026-185416-article"
        },
        {
          "name": "黄金",
          "value": "约 3,603 美元/盎司",
          "change": "约 -1.2%",
          "asOf": "2026-12-28",
          "why": "美元走强，加上市场押注美联储还会加息，盖过了避险需求。（期货收盘附近价格）",
          "source": "钜亨网美股盘后",
          "url": "https://news.cnyes.com/news/id/6707032"
        }
      ]
    },
    {
      "id": "crypto",
      "title": "加密货币",
      "items": [
        {
          "name": "比特币 BTC",
          "value": "约 4.86 万美元（美股收盘前后）",
          "change": "约 -2%（24 小时）",
          "asOf": "2026-12-28",
          "why": "周日还在 5 万美元上方，周一一度跌破 4.8 万美元。报道归因于美军空袭古巴、芯片法案生效带来的避险情绪，以及 Mt. Gox 钱包转移约 3.4 万枚比特币。",
          "source": "CoinGecko；Babypips",
          "url": "https://www.babypips.com/news/daily-financial-forex-market-recap-2026-12-28"
        }
      ]
    }
  ]
};
export const calendar = {
  "note": "时间都换算成布里斯班时间（全年 UTC+10，不实行夏令时）。「待确认」表示日期来自估算或第三方追踪，官方尚未确认。",
  "events": [
    {
      "date": "2026-12-08",
      "title": "SpaceX（SPCX）上市 180 天，大批老股解禁",
      "kind": "个股",
      "why": "约 8 亿股可能可以卖出。解禁不等于一定抛售，但常带来股价压力。",
      "source": "专题整理的公开追踪",
      "url": "https://stockanalysis.com/stocks/spcx/",
      "confirmed": false,
      "articles": [
        "spacex-lockup-2026-12-08"
      ],
      "tickers": [
        "SPCX"
      ]
    },
    {
      "date": "2026-12-22",
      "brisbane": "凌晨 0:30（美东 12 月 21 日开盘前生效）",
      "title": "纳指 100 年度调整生效：Anthropic 等加入，CoreWeave 等移出",
      "kind": "个股",
      "why": "已生效：加入 Anthropic、通用汽车、希尔顿、金佰利和 Medline，移出 CoreWeave、微芯科技、DexCom、Alnylam 和 Old Dominion。首日通用汽车涨 7.44%，Anthropic 跌 4.24%。",
      "source": "StockTitan 纳指 100 调整整理",
      "url": "https://www.stocktitan.net/articles/nasdaq-100-reconstitution-december-2026-stocks-added-removed",
      "confirmed": true,
      "tickers": [
        "ANT",
        "CRWV"
      ]
    },
    {
      "date": "2026-12-22",
      "brisbane": "早上（美东 12 月 21 日）",
      "title": "美国众议院通过对华芯片出口管制法案，送总统签署",
      "kind": "政策",
      "why": "已通过：参议院周日全票、众议院周一 331 比 0 通过，收紧先进 AI 芯片和芯片制造设备对华销售。中国商务部警告会反制，12 月 22 日费城半导体指数跌 4.57%。接下来看特朗普是否签署，白宫还没有表态。",
      "source": "Axios：众议院通过芯片出口管制",
      "url": "https://www.axios.com/2026/12/21/house-passes-chip-export-controls-ai-nvidia",
      "confirmed": true,
      "tickers": [
        "NVDA",
        "ASML",
        "AMD"
      ]
    },
    {
      "date": "2026-12-23",
      "brisbane": "晚上 11:30",
      "title": "美国 11 月 PCE 物价、个人收支、第三季度 GDP 终值和耐用品订单",
      "kind": "数据",
      "why": "已公布：11 月 PCE 同比 3.8%（预期 3.7%），核心 3.4%，是三年来最高；第三季度 GDP 增长 4.3%，耐用品订单降 1.6%。期货市场估计 1 月再加息的概率约 83%。",
      "source": "aktiencheck 道指收盘分析",
      "url": "https://aktiencheck.de/artikel/dow-jones-check-handelsschluss-23-12-2026-nvidia-disney-caterpillar-salesforce",
      "confirmed": true
    },
    {
      "date": "2026-12-23",
      "brisbane": "晚上 10:30 前后（美东 12 月 22 日开盘前）",
      "title": "Paychex 发布季度财报",
      "kind": "财报",
      "why": "已公布：第二财季营收 16.26 亿美元，增 4%；调整后每股收益 1.30 美元，增 3%。全年营收增幅指引维持 5%–6%，每股收益增幅下限从 7% 提到 8%。",
      "source": "Paychex 公告",
      "url": "https://www.globenewswire.com/news-release/2026/12/22/3425943/0/en/paychex-reports-second-quarter-fiscal-2027-results.html",
      "confirmed": true,
      "tickers": [
        "PAYX"
      ]
    },
    {
      "date": "2026-12-23",
      "brisbane": "凌晨 1:00（美东 12 月 22 日上午 10 点）",
      "title": "美国 12 月世界大型企业联合会消费者信心指数",
      "kind": "数据",
      "why": "已公布：12 月降到 92.2，远低于约 101.5 的预期（11 月修正为 102.4）；预期分项 73.8，低于常和衰退风险联系的 80。经济学家提到股市下跌、加息、物价和就业转弱。",
      "source": "StockAnalysis",
      "url": "https://stockanalysis.com/news/conference-board-consumer-confidence-december-2026/",
      "confirmed": true
    },
    {
      "date": "2026-12-23",
      "brisbane": "时间未公布（美东 12 月 22 日）",
      "title": "美国最大电网 PJM 公布 2029/30 年度容量拍卖结果",
      "kind": "政策",
      "why": "已公布：价格又顶到上限每兆瓦日 337.83 美元，容量比可靠性要求少 16,313 兆瓦，缺口是前两次的两倍多，用电增长主要来自数据中心。发电商的待命收入有保障，但供电缺口可能引来更多政策干预。",
      "source": "PJM 公告",
      "url": "https://www.prnewswire.com/news-releases/pjm-capacity-auction-underscores-urgent-need-for-new-electricity-supply-302973983.html",
      "confirmed": true,
      "tickers": [
        "VST",
        "CEG",
        "NRG"
      ]
    },
    {
      "date": "2026-12-23",
      "brisbane": "晚上 11:30（美东 12 月 23 日上午 8:30，因圣诞提前一天）",
      "title": "美国每周初请失业金人数",
      "kind": "数据",
      "why": "已公布：18.1 万人，低于预期的 19 万，和前一周持平，就业市场仍然偏紧，支持 1 月再加息的预期。",
      "source": "aktiencheck 道指收盘分析",
      "url": "https://aktiencheck.de/artikel/dow-jones-check-handelsschluss-24-12-2026-salesforce-cisco-ibm-home-depot-amazon",
      "confirmed": true,
      "tickers": []
    },
    {
      "date": "2026-12-24",
      "brisbane": "凌晨 1:00（美东 12 月 23 日上午 10 点）",
      "title": "美国 11 月新屋销售",
      "kind": "数据",
      "why": "已公布：年化 56.2 万套，比上月降 11.1%，远低于约 65 万套的预期，是 2022 年 9 月以来最低，高房贷利率明显压住了买房需求。",
      "source": "Unusual Whales 收盘报道",
      "url": "https://unusualwhales.com/news/stock-market-close-anthropic-tech-rally-2026-12-23",
      "confirmed": true
    },
    {
      "date": "2026-12-24",
      "brisbane": "早上（美东 12 月 23 日）",
      "title": "中美贸易休战延长六个月，到 2027 年 7 月 10 日",
      "kind": "政策",
      "why": "已公布：财政部长贝森特和贸易代表格里尔宣布延期，原定 1 月 10 日到期。关税和稀土出口管制暂时不会升级，稀土股 MP Materials 从盘中涨超 10% 转为收跌约 1.9%。芯片出口法案仍可能引来中方反制。",
      "source": "Yahoo Finance",
      "url": "https://finance.yahoo.com/economy/policy/article/us-china-agree-to-extend-trade-truce-for-another-6-months-treasury-sec-bessent-says-215039753.html",
      "confirmed": true
    },
    {
      "date": "2026-12-25",
      "brisbane": "清晨 4:00（美东 12 月 24 日下午 1 点）",
      "title": "美股平安夜提前收盘，圣诞节休市一天",
      "kind": "休市",
      "why": "12 月 24 日已提前收盘：标普 500 涨 0.71%，费城半导体指数跌 0.90%。25 日圣诞节全天休市，周一（12 月 28 日）恢复交易。",
      "source": "The Company Chronicle 收盘报道",
      "url": "https://thecompanychronicle.com/story/stocks-close-early-trade-truce-december-24-2026",
      "confirmed": true
    },
    {
      "date": "2026-12-25",
      "brisbane": "晚上 6:00（美东凌晨 3 点）",
      "title": "约 100 亿美元比特币期权到期",
      "kind": "市场",
      "why": "Deribit 年底大额到期。到期前空头回补推动比特币一度突破 5 万美元，到期后波动可能变大，影响 Strategy、Coinbase 等股票。",
      "source": "Global View（引用 QCP Capital）",
      "url": "https://global-view.com/market-desk/christmas-eve-market-wrap-santa-rally/",
      "confirmed": true,
      "tickers": [
        "MSTR",
        "COIN"
      ]
    },
    {
      "date": "2026-12-28",
      "brisbane": "晚上 11:30（美东上午 8:30）",
      "title": "美国 11 月商品贸易和库存初值",
      "kind": "数据",
      "why": "已公布：11 月商品贸易逆差扩大到 1,627 亿美元，创纪录，远高于约 1,456 亿的预期，AI 相关设备进口是主要推手。逆差扩大会拖低第四季度 GDP 估算。",
      "source": "TheStreet Pro 收盘整理",
      "url": "https://pro.thestreet.com/stock-market-today/2026-12-28",
      "confirmed": true
    },
    {
      "date": "2026-12-28",
      "title": "新加坡法院起诉英伟达前客户 Megaspeed",
      "kind": "个股",
      "why": "已起诉：Megaspeed 被控两项罪名，涉及 576 台装有英伟达芯片的服务器，价值约 1.62 亿美元。公司否认，案件延到 2 月 22 日。指控没有针对英伟达，英伟达周一收盘基本持平。",
      "source": "StockAnalysis",
      "url": "https://stockanalysis.com/news/singapore-charges-megaspeed-nvidia-servers/",
      "confirmed": true,
      "tickers": [
        "NVDA"
      ],
      "brisbane": "下午（新加坡时间周一）"
    },
    {
      "date": "2026-12-31",
      "brisbane": "清晨 5:00",
      "title": "美联储 12 月会议纪要",
      "kind": "利率",
      "why": "纽约时间 12 月 30 日下午 2 点发布，看官员内部对加息或降息的分歧。",
      "source": "美联储 FOMC 日程",
      "url": "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm",
      "confirmed": true
    },
    {
      "date": "2027-01-02",
      "brisbane": "全天（美东 1 月 1 日周五）",
      "title": "美股元旦休市",
      "kind": "休市",
      "why": "纽约证交所和纳斯达克 2027 年 1 月 1 日休市一天，12 月 31 日正常收盘。",
      "source": "ICE（纽约证交所母公司）2025–2027 休市日程",
      "url": "https://ir.theice.com/press/news-details/2024/NYSE-Group-Announces-2025-2026-and-2027-Holiday-and-Early-Closings-Calendar/default.aspx",
      "confirmed": true
    },
    {
      "date": "2027-01-02",
      "brisbane": "预计 1 月 2 日至 5 日之间，公司未公布时间",
      "title": "特斯拉公布第四季度交付量",
      "kind": "个股",
      "why": "特斯拉通常在季度结束后第二天公布；2027 年 1 月 2 日是周六，也可能推到美东 1 月 4 日周一。交付量是财报前最直接的销量数据。",
      "source": "Leverage Shares 整理",
      "url": "https://leverageshares.com/us/insights/tesla-q4-2026-deliveries/",
      "confirmed": false,
      "tickers": [
        "TSLA"
      ]
    },
    {
      "date": "2027-01-01",
      "brisbane": "美东 1 月 1 日前后，具体时刻未定",
      "title": "对华芯片出口法案预计自动成为法律（特朗普不签）",
      "kind": "政策",
      "why": "特朗普 12 月 27 日改口：不签，但会让法案生效。多数报道说是 1 月 1 日，也有说 1 月 2 日。生效后美国要用 90 天列出受限设备和工厂，再和荷兰、日本等盟友谈约 150 天。要看中国是否同时公布反制，例如稀土管制。",
      "source": "Investing.com",
      "url": "https://www.investing.com/news/stock-market-news/trump-says-he-wont-sign-china-chip-bill-but-will-let-it-become-law-5104214",
      "confirmed": false,
      "tickers": [
        "NVDA",
        "AMD",
        "SNPS",
        "ASML"
      ]
    },
    {
      "date": "2027-01-05",
      "brisbane": "晚上 9:00 起（美东上午 6 点）",
      "title": "Anthropic 最多 3.03 亿股解禁",
      "kind": "个股",
      "why": "按 12 月 18 日收盘价算最多约 470 亿美元，是 1 月到 2 月初三批解禁的第一批（另两批 1 月 19 日、2 月 2 日）。可以卖不等于一定卖，但可能带来股价压力。",
      "source": "Yahoo Finance",
      "url": "https://finance.yahoo.com/markets/stocks/articles/anthropic-stockholders-circle-january-5-130358530.html",
      "confirmed": true,
      "tickers": [
        "ANT"
      ]
    },
    {
      "date": "2027-01-06",
      "brisbane": "凌晨 4:00 起（美东 1 月 5 日下午 1 点）",
      "title": "CES 2027：AMD、英特尔、英伟达发布活动",
      "kind": "个股",
      "why": "AMD 苏姿丰凌晨 4 点演讲，英特尔早上 9 点；英伟达黄仁勋据报道在早上 6 点，未列入官方日程。展会 1 月 6 日至 9 日，可能公布新的 AI 芯片和产品。",
      "source": "FPSGen 整理的 CES 日程",
      "url": "https://fpsgen.com/news/ces-2027-schedule-nvidia-amd-intel-keynote-times",
      "confirmed": false,
      "tickers": [
        "NVDA",
        "AMD",
        "INTC"
      ]
    },
    {
      "date": "2027-01-06",
      "brisbane": "凌晨 1:00（美东 1 月 5 日上午 10 点）",
      "title": "美国 12 月 ISM 制造业 PMI",
      "kind": "数据",
      "why": "新年第一个重要景气数据，看加息和芯片管制争端有没有拖累工厂订单和物价。",
      "source": "ISM 发布日程",
      "url": "https://www.ismworld.org/supply-management-news-and-reports/reports/rob-report-calendar/",
      "confirmed": true
    },
    {
      "date": "2027-01-06",
      "brisbane": "凌晨 1:00（美东 1 月 5 日上午 10 点）",
      "title": "美国 11 月职位空缺（JOLTS）",
      "kind": "数据",
      "why": "看企业招人意愿有没有降温，是周五非农就业报告前的参考。",
      "source": "Lynx Trades（引用劳工统计局日程）",
      "url": "https://www.lynxtrades.com/economic-calendar/jolts",
      "confirmed": true
    },
    {
      "date": "2027-01-07",
      "brisbane": "早上（美东 1 月 6 日收盘后）",
      "title": "星座品牌（Corona 啤酒）发布季度财报",
      "kind": "财报",
      "why": "看美国消费者在高物价和高利率下还愿不愿意花钱买啤酒。电话会在布里斯班时间 1 月 7 日晚上 11 点。",
      "source": "星座品牌公告",
      "url": "https://ir.cbrands.com/news-events/press-releases/detail/349/constellation-brands-to-report-third-quarter-fiscal-2027-financial-results-on-january-6-2027-after-market-close-and-host-conference-call-on-january-7-2027-at-8-00-am-et",
      "confirmed": true,
      "tickers": [
        "STZ"
      ]
    },
    {
      "date": "2027-01-08",
      "brisbane": "晚上 11:30（美东上午 8:30）",
      "title": "美国 12 月非农就业报告",
      "kind": "数据",
      "why": "1 月底美联储议息前最重要的就业数据；就业太强会推高再加息的预期。",
      "source": "EconGlance 经济日历",
      "url": "https://econglance.com/economic-calendar",
      "confirmed": true
    },
    {
      "date": "2027-01-08",
      "brisbane": "凌晨 1:00（美东 1 月 7 日上午 10 点）",
      "title": "美国 12 月 ISM 服务业 PMI",
      "kind": "数据",
      "why": "服务业占美国经济大头，其中的价格分项能看出通胀压力。",
      "source": "ISM 发布日程",
      "url": "https://www.ismworld.org/supply-management-news-and-reports/reports/rob-report-calendar/",
      "confirmed": true
    },
    {
      "date": "2027-01-08",
      "brisbane": "下午 3:30（美东凌晨 0:30）",
      "title": "台积电公布 12 月营收",
      "kind": "个股",
      "why": "可以算出第四季度总营收，是 AI 芯片需求最早的硬数据之一。正式季报预计 1 月下旬，日期还没确认。",
      "source": "CM Elite Group 整理的台积电日程",
      "url": "https://www.cmelitegroup.com/knowledge-hub/tsmc-earnings-date/",
      "confirmed": true,
      "tickers": [
        "TSM"
      ]
    },
    {
      "date": "2027-01-13",
      "brisbane": "凌晨 1:00 电话会（美东 1 月 12 日上午 10 点）",
      "title": "达美航空公布第四季度和全年业绩",
      "kind": "财报",
      "why": "通常是财报季最早的航空公司，看假期出行需求和油价波动对利润的影响。",
      "source": "达美航空公告",
      "url": "https://news.delta.com/delta-air-lines-announces-webcast-december-quarter-and-full-year-2026-financial-results",
      "confirmed": true,
      "tickers": [
        "DAL"
      ]
    },
    {
      "date": "2027-01-13",
      "brisbane": "晚上 11:30（美东上午 8:30）",
      "title": "美国 12 月 CPI 通胀",
      "kind": "数据",
      "why": "1 月底美联储议息前最后一份 CPI。11 月核心 PCE 同比已到 3.4%，再偏高会巩固加息预期，压力主要在高估值科技股。",
      "source": "Kagels Trading 经济日历",
      "url": "https://kagels-trading.com/blog/economic-calendar/",
      "confirmed": true
    },
    {
      "date": "2027-01-09",
      "brisbane": "凌晨（美东 1 月 8 日）",
      "title": "美国最高法院讨论是否受理预测市场案",
      "kind": "政策",
      "why": "三份上诉请求涉及 Kalshi、Robinhood 和 Crypto.com，核心是体育预测合约归联邦还是归各州管。这天只是闭门讨论，是否受理会在之后公布，具体时间未定。",
      "source": "Yahoo Finance / Cryptonews：最高法院将审议三份请求",
      "url": "https://finance.yahoo.com/markets/options/articles/supreme-court-weigh-kalshi-robinhood-161253368.html",
      "confirmed": true,
      "tickers": [
        "HOOD",
        "IBKR",
        "CME"
      ]
    },
    {
      "date": "2027-01-15",
      "brisbane": "期限在英国时间 1 月 15 日，具体时刻未查到",
      "title": "奥驰亚和日本烟草收购帝国烟草：正式出价期限",
      "kind": "个股",
      "why": "报价每股 40 英镑、约 385 亿美元。两家要在这天之前正式出价或宣布退出，之前也可能提前公布或申请延期。",
      "source": "Yahoo Finance",
      "url": "https://finance.yahoo.com/markets/stocks/articles/japan-tobacco-shares-rise-imperial-060858499.html",
      "confirmed": true,
      "tickers": [
        "MO"
      ]
    },
    {
      "date": "2027-01-01",
      "brisbane": "美东 1 月 1 日，具体时刻未定",
      "title": "美国对加拿大汽车、零件和钢铁的 50% 关税期限",
      "kind": "政策",
      "why": "特朗普 8 月宣布从 1 月 1 日起提高到 50%，但到 12 月 26 日还没有正式命令，双方仍可能在最后达成协议。通用、福特等在加拿大生产或采购的车企成本会受影响。",
      "source": "Daijiworld",
      "url": "https://daijiworld.com/news/newsDisplay?newsID=1340030",
      "confirmed": false,
      "tickers": [
        "GM",
        "F"
      ]
    },
    {
      "date": "2026-12-31",
      "brisbane": "凌晨 0:45（美东 12 月 30 日上午 9:45）",
      "title": "美国 12 月芝加哥采购经理人指数",
      "kind": "数据",
      "why": "市场预期约 56，11 月是 57.4。看工厂订单有没有被加息和贸易争端拖慢。",
      "source": "aktiencheck 道指收盘分析",
      "url": "https://aktiencheck.de/artikel/dow-jones-analyse-des-tages-2026-12-28",
      "confirmed": true
    },
    {
      "date": "2026-12-31",
      "brisbane": "晚上 11:30（美东上午 8:30）",
      "title": "美国每周初请失业金人数",
      "kind": "数据",
      "why": "上周 18.1 万人，低于预期。就业一直偏紧，会支持 1 月底再加息的预期。",
      "source": "Vanderbilt Report 一周日程",
      "url": "https://vanderbiltreport.com/week-ahead-december-28-2026-january-3-2027/",
      "confirmed": true
    },
    {
      "date": "2027-01-14",
      "brisbane": "晚上 10:00 起（美东上午 7 点起）",
      "title": "摩根大通、摩根士丹利、花旗公布第四季度财报",
      "kind": "财报",
      "why": "财报季正式开始。看高利率对贷款和坏账的影响，以及 AI 公司发债给投行带来的收入。",
      "source": "Admiral Markets 财报季日程",
      "url": "https://admiralmarkets.com/analytics/traders-blog/earnings-season-january-2027",
      "confirmed": true,
      "tickers": [
        "JPM",
        "MS",
        "C"
      ]
    },
    {
      "date": "2027-01-15",
      "brisbane": "晚上 9:45 起（美东上午 6:45 起）",
      "title": "美国银行、联合健康公布第四季度业绩",
      "kind": "财报",
      "why": "美国银行看消费者存款和信用卡还款情况；联合健康看医疗成本有没有回落，电话会在布里斯班晚上 11 点。",
      "source": "Admiral Markets 财报季日程",
      "url": "https://admiralmarkets.com/analytics/traders-blog/earnings-season-january-2027",
      "confirmed": true,
      "tickers": [
        "BAC",
        "UNH"
      ]
    },
    {
      "date": "2027-01-01",
      "brisbane": "早上 7:00（美东 12 月 31 日周四收盘）",
      "title": "IonQ 纳入标普中型股 400：指数基金预计买入",
      "kind": "个股",
      "why": "标普指数公司美东 12 月 28 日公布，1 月 4 日开盘前生效，IonQ 取代 Equitable。1 月 1 日美股休市，所以跟踪基金多半在 12 月 31 日收盘前后买入；这个买入日是按一般做法推算的。",
      "source": "Investing.com：标普指数成分调整",
      "url": "https://www.investing.com/news/stock-market-news/axiom-solutions-to-join-sp-500-as-ionq-enters-midcap-400-in-index-reshuffle-5105351",
      "confirmed": false,
      "tickers": [
        "IONQ"
      ]
    }
  ]
};
export const themes = {
  "note": "主题地图把同一件事牵动的股票放在一起看。「受益」「受损」只描述报道中的同期走势，不代表以后还会这样，也不构成投资建议。",
  "themes": [
    {
      "id": "post-quantum",
      "title": "量子安全（后量子密码）",
      "summary": "美澳安全机构 12 月初呼吁加快把加密算法换成能抵御量子计算机的新标准。市场把它理解成：网络安全公司有新生意，而依赖现有签名算法的比特币有长期风险。",
      "articles": [
        "post-quantum-2026-12-03",
        "pq-stocks-2026-12-04"
      ],
      "tickers": [
        {
          "symbol": "LAES",
          "name": "SEALSQ",
          "role": "受益",
          "why": "做后量子安全芯片，一周涨逾一倍；小公司，波动极大。"
        },
        {
          "symbol": "ARQQ",
          "name": "Arqit Quantum",
          "role": "受益",
          "why": "量子加密概念股，12 月 3 日涨约四成。"
        },
        {
          "symbol": "CRWD",
          "name": "CrowdStrike",
          "role": "受益",
          "why": "网络安全龙头，同日涨约 13%–14%。"
        },
        {
          "symbol": "PANW",
          "name": "Palo Alto Networks",
          "role": "受益",
          "why": "同上，安全预算可能增加的预期。"
        },
        {
          "symbol": "NET",
          "name": "Cloudflare",
          "role": "受益",
          "why": "已有约 73% 真人流量使用后量子加密，被视为先行者。"
        },
        {
          "symbol": "ZS",
          "name": "Zscaler",
          "role": "受益",
          "why": "网络安全股同步上涨。"
        },
        {
          "symbol": "COIN",
          "name": "Coinbase",
          "role": "受损",
          "why": "业务与加密货币交易量和价格挂钩，一周跌约 15%。"
        },
        {
          "symbol": "MSTR",
          "name": "Strategy",
          "role": "受损",
          "why": "大量持有比特币，一周跌约 21%。"
        },
        {
          "symbol": "SBIT",
          "name": "ProShares UltraShort Bitcoin",
          "role": "反向",
          "why": "每天做比特币涨跌幅的 −2 倍，比特币跌它就涨。"
        }
      ]
    },
    {
      "id": "crypto-deleveraging",
      "title": "加密货币去杠杆",
      "summary": "很多人借钱押注比特币上涨。价格急跌时，交易所会强制平掉保证金不够的仓位，卖单又把价格往下砸，形成连环爆仓。",
      "articles": [
        "crypto-liquidation-2026-12-05",
        "sbit-2026-12-04"
      ],
      "tickers": [
        {
          "symbol": "MSTR",
          "name": "Strategy",
          "role": "受损",
          "why": "股价相当于放大版的比特币。"
        },
        {
          "symbol": "COIN",
          "name": "Coinbase",
          "role": "受损",
          "why": "币价跌时交易者亏损，但爆仓期交易量反而可能放大，影响要分开看。"
        },
        {
          "symbol": "SBIT",
          "name": "ProShares UltraShort Bitcoin",
          "role": "反向",
          "why": "一周涨约 42%；但长期持有会有「波动损耗」。"
        }
      ]
    },
    {
      "id": "ai-infrastructure",
      "title": "AI 基建与芯片",
      "summary": "过去两年股市最大的主线。12 月 4 日一则「OpenAI 收入增长放缓」的报道加上英伟达的治理问题，让整条产业链一起下跌——说明市场对 AI 投入能否回本非常敏感。",
      "articles": [
        "nvidia-10q-2026-12-05"
      ],
      "tickers": [
        {
          "symbol": "NVDA",
          "name": "英伟达",
          "role": "受损",
          "why": "12 月 4 日跌约 7.8%，10-Q 延期和内控缺陷是公司自身问题。"
        },
        {
          "symbol": "AMD",
          "name": "AMD",
          "role": "受损",
          "why": "同属 AI 芯片，随板块下跌。"
        },
        {
          "symbol": "ORCL",
          "name": "甲骨文",
          "role": "受损",
          "why": "大量建设 AI 数据中心，收入依赖 OpenAI 等客户。"
        },
        {
          "symbol": "ALAB",
          "name": "Astera Labs",
          "role": "观察",
          "why": "做数据中心连接芯片，属于同一产业链。"
        },
        {
          "symbol": "MSFT",
          "name": "微软",
          "role": "观察",
          "why": "OpenAI 的主要投资者和云服务商。"
        },
        {
          "symbol": "GOOGL",
          "name": "Alphabet",
          "role": "观察",
          "why": "既是 AI 模型公司，也向 SpaceX 租用算力。"
        },
        {
          "symbol": "TSM",
          "name": "台积电",
          "role": "观察",
          "why": "代工几乎所有高端 AI 芯片。"
        },
        {
          "symbol": "AVGO",
          "name": "博通",
          "role": "受损",
          "why": "定制 AI 芯片和网络芯片，12 月 4 日随 AI 板块下跌。"
        },
        {
          "symbol": "ASML",
          "name": "阿斯麦",
          "role": "观察",
          "why": "造芯片必需的光刻机，几乎独家供应。"
        },
        {
          "symbol": "MU",
          "name": "美光科技",
          "role": "观察",
          "why": "AI 服务器需要的高带宽内存（HBM）。"
        },
        {
          "symbol": "ANT",
          "name": "Anthropic",
          "role": "观察",
          "why": "11 月 19 日在纳斯达克上市的 AI 模型公司。"
        },
        {
          "symbol": "CRWV",
          "name": "CoreWeave",
          "role": "观察",
          "why": "出租 GPU 算力的云公司，借债扩张较多。"
        },
        {
          "symbol": "NBIS",
          "name": "Nebius",
          "role": "观察",
          "why": "同类 AI 算力云服务商。"
        },
        {
          "symbol": "VRT",
          "name": "Vertiv",
          "role": "观察",
          "why": "数据中心的供电和散热设备。"
        },
        {
          "symbol": "ANET",
          "name": "Arista Networks",
          "role": "观察",
          "why": "数据中心交换机和网络。"
        },
        {
          "symbol": "DELL",
          "name": "戴尔科技",
          "role": "观察",
          "why": "组装和销售 AI 服务器。"
        },
        {
          "symbol": "SMCI",
          "name": "超微电脑",
          "role": "观察",
          "why": "AI 服务器厂商，过去有财报延迟的历史。"
        }
      ]
    },
    {
      "id": "ai-power",
      "title": "AI 用电：电力与核能",
      "summary": "AI 数据中心非常耗电，市场因此追捧能稳定供电的公司：核电、天然气发电、燃料电池和电网设备。它们原本是「慢公司」，现在跟着 AI 情绪一起大起大落。",
      "tickers": [
        {
          "symbol": "CEG",
          "name": "Constellation Energy",
          "role": "观察",
          "why": "美国最大的核电运营商，和科技公司签长期供电合同。"
        },
        {
          "symbol": "VST",
          "name": "Vistra",
          "role": "观察",
          "why": "核电加天然气发电，在德州电力市场。"
        },
        {
          "symbol": "NRG",
          "name": "NRG Energy",
          "role": "观察",
          "why": "发电和零售电力公司。"
        },
        {
          "symbol": "GEV",
          "name": "GE Vernova",
          "role": "观察",
          "why": "燃气轮机和电网设备，订单排到数年后。"
        },
        {
          "symbol": "BE",
          "name": "Bloom Energy",
          "role": "观察",
          "why": "燃料电池，可以在数据中心旁边直接发电。"
        },
        {
          "symbol": "NEE",
          "name": "NextEra Energy",
          "role": "观察",
          "why": "美国最大的可再生能源公司之一。"
        },
        {
          "symbol": "SO",
          "name": "Southern Company",
          "role": "观察",
          "why": "美国东南部的传统电力公司，数据中心用电需求上升。"
        },
        {
          "symbol": "AEP",
          "name": "American Electric Power",
          "role": "观察",
          "why": "输电网络规模很大的电力公司。"
        }
      ],
      "articles": []
    },
    {
      "id": "ipo-lockup",
      "title": "新股解禁",
      "summary": "公司上市后，员工和早期投资者的股票通常要锁定约 180 天。到期那天能卖的股票一下子变多，股价常在之前就承压。",
      "articles": [
        "spacex-lockup-2026-12-08"
      ],
      "tickers": [
        {
          "symbol": "SPCX",
          "name": "SpaceX",
          "role": "观察",
          "why": "12 月 8 日约 8 亿股解禁。"
        }
      ]
    },
    {
      "id": "australia-rates-resources",
      "title": "澳洲利率与资源股",
      "summary": "澳洲央行 11 月加息到 4.85%，12 月 8 日再议。澳股以银行和矿业为主，铁矿石价格、中国需求和澳元会一起影响 BHP 这类公司。",
      "articles": [],
      "tickers": [
        {
          "symbol": "BHP.AX",
          "name": "BHP",
          "role": "观察",
          "why": "铁矿石和铜是主要收入，近期矿业股领涨澳股。"
        },
        {
          "symbol": "WES.AX",
          "name": "Wesfarmers",
          "role": "观察",
          "why": "零售集团，利率上升会压缩家庭消费。"
        },
        {
          "symbol": "COL.AX",
          "name": "Coles",
          "role": "观察",
          "why": "超市属于必需消费，加息时通常相对抗跌。"
        }
      ]
    },
    {
      "id": "leveraged-etfs",
      "title": "杠杆与反向 ETF",
      "summary": "这些 ETF 每天放大或反向跟踪一个指数，适合非常短期的交易。持有越久，越可能因为每日重置而偏离预期，详见学院「反向 ETF 损耗」一课。",
      "articles": [
        "sbit-2026-12-04"
      ],
      "tickers": [
        {
          "symbol": "TQQQ",
          "name": "三倍做多纳斯达克 100",
          "role": "观察",
          "why": "纳指 100 每天涨 1%，它目标涨约 3%。"
        },
        {
          "symbol": "SOXL",
          "name": "三倍做多半导体",
          "role": "观察",
          "why": "跟踪半导体指数的 3 倍。"
        },
        {
          "symbol": "SOXS",
          "name": "三倍做空半导体",
          "role": "反向",
          "why": "半导体指数跌 1%，它目标涨约 3%。"
        },
        {
          "symbol": "SBIT",
          "name": "两倍做空比特币",
          "role": "反向",
          "why": "比特币跌，它涨。"
        },
        {
          "symbol": "ETHD",
          "name": "两倍做空以太坊",
          "role": "反向",
          "why": "以太坊跌，它涨。"
        },
        {
          "symbol": "QQQ",
          "name": "纳斯达克 100 ETF",
          "role": "观察",
          "why": "不加杠杆的对照组。"
        },
        {
          "symbol": "SMH",
          "name": "半导体 ETF",
          "role": "观察",
          "why": "不加杠杆的半导体一篮子。"
        }
      ]
    },
    {
      "id": "small-cap-growth",
      "title": "小盘成长股与新兴科技",
      "summary": "市值小、故事性强的公司：量子计算、卫星、机器人、自动驾驶、AI 软件。很多还没有稳定盈利，股价对情绪和利率特别敏感，一天涨跌两成并不少见。",
      "tickers": [
        {
          "symbol": "IONQ",
          "name": "IonQ",
          "role": "观察",
          "why": "离子阱量子计算。"
        },
        {
          "symbol": "ASTS",
          "name": "AST SpaceMobile",
          "role": "观察",
          "why": "卫星直连普通手机。"
        },
        {
          "symbol": "LUNR",
          "name": "Intuitive Machines",
          "role": "观察",
          "why": "登月着陆器和航天服务。"
        },
        {
          "symbol": "APLD",
          "name": "Applied Digital",
          "role": "观察",
          "why": "为 AI 建设和出租数据中心。"
        },
        {
          "symbol": "SOUN",
          "name": "SoundHound AI",
          "role": "观察",
          "why": "语音 AI，用于汽车和餐厅点餐。"
        },
        {
          "symbol": "BBAI",
          "name": "BigBear.ai",
          "role": "观察",
          "why": "面向政府和国防的 AI 分析。"
        },
        {
          "symbol": "SERV",
          "name": "Serve Robotics",
          "role": "观察",
          "why": "人行道送餐机器人。"
        },
        {
          "symbol": "PONY",
          "name": "小马智行",
          "role": "观察",
          "why": "自动驾驶出租车。"
        },
        {
          "symbol": "AUR",
          "name": "Aurora Innovation",
          "role": "观察",
          "why": "自动驾驶卡车。"
        },
        {
          "symbol": "CRNC",
          "name": "Cerence",
          "role": "观察",
          "why": "车载语音助手。"
        },
        {
          "symbol": "INDI",
          "name": "indie Semiconductor",
          "role": "观察",
          "why": "汽车辅助驾驶芯片。"
        },
        {
          "symbol": "SHLS",
          "name": "Shoals Technologies",
          "role": "观察",
          "why": "太阳能电站的电气连接设备。"
        },
        {
          "symbol": "SOFI",
          "name": "SoFi",
          "role": "观察",
          "why": "网上银行和个人贷款。"
        },
        {
          "symbol": "TOST",
          "name": "Toast",
          "role": "观察",
          "why": "餐厅收银和管理系统。"
        },
        {
          "symbol": "PAYO",
          "name": "Payoneer",
          "role": "观察",
          "why": "跨境收付款。"
        },
        {
          "symbol": "GRAB",
          "name": "Grab",
          "role": "观察",
          "why": "东南亚打车、外卖和支付。"
        },
        {
          "symbol": "HIMS",
          "name": "Hims & Hers",
          "role": "观察",
          "why": "线上看诊和减重药。"
        },
        {
          "symbol": "DJT",
          "name": "特朗普媒体科技集团",
          "role": "观察",
          "why": "Truth Social 母公司，股价主要受政治新闻影响。"
        }
      ],
      "articles": []
    },
    {
      "id": "china-adr",
      "title": "中概股",
      "summary": "在美国上市的中国公司。除了业绩，还受中美关系、关税、中国刺激政策和人民币汇率影响，常常整体一起涨跌。",
      "tickers": [
        {
          "symbol": "BABA",
          "name": "阿里巴巴",
          "role": "观察",
          "why": "电商和云计算。"
        },
        {
          "symbol": "PDD",
          "name": "拼多多",
          "role": "观察",
          "why": "拼多多和海外 Temu。"
        },
        {
          "symbol": "JD",
          "name": "京东",
          "role": "观察",
          "why": "自营电商和物流。"
        },
        {
          "symbol": "BIDU",
          "name": "百度",
          "role": "观察",
          "why": "搜索和 AI 大模型、自动驾驶。"
        },
        {
          "symbol": "NTES",
          "name": "网易",
          "role": "观察",
          "why": "游戏。"
        },
        {
          "symbol": "TME",
          "name": "腾讯音乐",
          "role": "观察",
          "why": "在线音乐。"
        },
        {
          "symbol": "BILI",
          "name": "哔哩哔哩",
          "role": "观察",
          "why": "视频社区和游戏。"
        },
        {
          "symbol": "LI",
          "name": "理想汽车",
          "role": "观察",
          "why": "电动车。"
        },
        {
          "symbol": "EDU",
          "name": "新东方",
          "role": "观察",
          "why": "教育培训。"
        },
        {
          "symbol": "YMM",
          "name": "满帮",
          "role": "观察",
          "why": "货车运力匹配平台。"
        },
        {
          "symbol": "ZTO",
          "name": "中通快递",
          "role": "观察",
          "why": "快递。"
        },
        {
          "symbol": "YUMC",
          "name": "百胜中国",
          "role": "观察",
          "why": "肯德基和必胜客在中国的运营商。"
        }
      ],
      "articles": []
    },
    {
      "id": "blue-chips",
      "title": "大盘蓝筹与消费",
      "summary": "业务成熟、现金流稳定的大公司。市场恐慌或利率上升时，资金常从高估值科技股转到这里避险；反过来科技股大涨时，它们可能显得「不动」。",
      "tickers": [
        {
          "symbol": "BRK-B",
          "name": "伯克希尔·哈撒韦",
          "role": "观察",
          "why": "巴菲特的公司，持有大量现金和保险业务。"
        },
        {
          "symbol": "WMT",
          "name": "沃尔玛",
          "role": "观察",
          "why": "零售龙头，经济差时也有人买。"
        },
        {
          "symbol": "COST",
          "name": "Costco",
          "role": "观察",
          "why": "会员制仓储超市。"
        },
        {
          "symbol": "KO",
          "name": "可口可乐",
          "role": "观察",
          "why": "典型的防守型消费股，派息稳定。"
        },
        {
          "symbol": "PG",
          "name": "宝洁",
          "role": "观察",
          "why": "日用品。"
        },
        {
          "symbol": "MCD",
          "name": "麦当劳",
          "role": "观察",
          "why": "快餐，看低收入消费者的状况。"
        },
        {
          "symbol": "TJX",
          "name": "TJX",
          "role": "观察",
          "why": "折扣服装零售。"
        },
        {
          "symbol": "NKE",
          "name": "耐克",
          "role": "观察",
          "why": "运动品牌，近年业绩调整中。"
        },
        {
          "symbol": "DIS",
          "name": "迪士尼",
          "role": "观察",
          "why": "乐园、流媒体和电影。"
        },
        {
          "symbol": "NFLX",
          "name": "奈飞",
          "role": "观察",
          "why": "流媒体。"
        },
        {
          "symbol": "TTWO",
          "name": "Take-Two",
          "role": "观察",
          "why": "游戏公司，《GTA》开发商。"
        },
        {
          "symbol": "HD",
          "name": "家得宝",
          "role": "观察",
          "why": "家装零售，受房贷利率影响。"
        },
        {
          "symbol": "TMUS",
          "name": "T-Mobile",
          "role": "观察",
          "why": "美国电信运营商。"
        },
        {
          "symbol": "UNH",
          "name": "联合健康",
          "role": "观察",
          "why": "美国最大医疗保险公司。"
        },
        {
          "symbol": "LLY",
          "name": "礼来",
          "role": "观察",
          "why": "减重药和糖尿病药。"
        },
        {
          "symbol": "JNJ",
          "name": "强生",
          "role": "观察",
          "why": "医药和医疗器械。"
        },
        {
          "symbol": "ABBV",
          "name": "艾伯维",
          "role": "观察",
          "why": "制药，派息较高。"
        },
        {
          "symbol": "ABNB",
          "name": "爱彼迎",
          "role": "观察",
          "why": "短租平台。"
        },
        {
          "symbol": "BKNG",
          "name": "Booking",
          "role": "观察",
          "why": "在线订酒店和机票。"
        },
        {
          "symbol": "UBER",
          "name": "优步",
          "role": "观察",
          "why": "打车和外卖。"
        },
        {
          "symbol": "DASH",
          "name": "DoorDash",
          "role": "观察",
          "why": "外卖平台。"
        }
      ],
      "articles": []
    },
    {
      "id": "energy-materials",
      "title": "能源、资源与工业",
      "summary": "油价、金价、铜价和经济周期决定这些公司的利润。它们常和澳股的资源股一起看。",
      "tickers": [
        {
          "symbol": "XOM",
          "name": "埃克森美孚",
          "role": "观察",
          "why": "石油天然气，看油价。"
        },
        {
          "symbol": "CVX",
          "name": "雪佛龙",
          "role": "观察",
          "why": "石油天然气，看油价。"
        },
        {
          "symbol": "NEM",
          "name": "纽蒙特",
          "role": "观察",
          "why": "全球最大金矿公司，看金价。"
        },
        {
          "symbol": "SCCO",
          "name": "南方铜业",
          "role": "观察",
          "why": "铜矿，铜是电网和数据中心的重要材料。"
        },
        {
          "symbol": "CAT",
          "name": "卡特彼勒",
          "role": "观察",
          "why": "工程机械，也卖数据中心发电机。"
        },
        {
          "symbol": "LIN",
          "name": "林德",
          "role": "观察",
          "why": "工业气体。"
        },
        {
          "symbol": "PLD",
          "name": "安博",
          "role": "观察",
          "why": "物流仓库地产。"
        }
      ],
      "articles": []
    }
  ]
};
export const glossary = {
  "terms": [
    {
      "term": "10-Q",
      "short": "美国上市公司每季度必须向 SEC 提交的正式季报，比新闻稿里的业绩更完整，包含审计相关披露。",
      "lesson": "statements"
    },
    {
      "term": "重大缺陷",
      "short": "审计术语：公司财务内控有漏洞，可能让财报错误没被及时发现。不等于已经做假账。"
    },
    {
      "term": "内部控制",
      "short": "公司用来保证财务数据准确的流程和制度，比如审批、对账和职责分离。"
    },
    {
      "term": "解禁",
      "short": "上市时承诺一段时间不卖股票的锁定期结束，老股东从这天起可以卖出。"
    },
    {
      "term": "强平",
      "short": "强制平仓：借钱或用保证金交易时，亏损让抵押不够，平台直接替你卖掉仓位。",
      "lesson": "liquidation"
    },
    {
      "term": "爆仓",
      "short": "通俗说法，指仓位被强制平仓，保证金大部分或全部亏光。",
      "lesson": "liquidation"
    },
    {
      "term": "保证金",
      "short": "做杠杆交易时押在平台的钱。亏损先从这里扣，不够了就会被要求补钱或被强平。",
      "lesson": "liquidation"
    },
    {
      "term": "杠杆",
      "short": "用借来的钱或衍生品放大仓位，赚和亏都会按倍数放大。",
      "lesson": "leverage"
    },
    {
      "term": "多头",
      "short": "押注价格上涨的一方（买入持有）。"
    },
    {
      "term": "空头",
      "short": "押注价格下跌的一方，例如先借来卖出、以后再低价买回。"
    },
    {
      "term": "反向 ETF",
      "short": "每天跑出某个指数涨跌幅相反方向（常是 −1 或 −2 倍）的基金，适合非常短期使用。",
      "lesson": "leveraged-etf"
    },
    {
      "term": "损耗",
      "short": "杠杆或反向 ETF 每天重新平衡，市场来回震荡时，即使指数回到原点，基金也会亏。",
      "lesson": "leveraged-etf"
    },
    {
      "term": "期货",
      "short": "约定将来某天按今天谈好的价格买卖某样东西的标准化合约，只需交一部分保证金。",
      "lesson": "futures"
    },
    {
      "term": "永续合约",
      "short": "加密市场常见的没有到期日的期货，靠「资金费率」让价格贴近现货。",
      "lesson": "perpetuals"
    },
    {
      "term": "资金费率",
      "short": "永续合约中多空双方定期互相支付的费用。多头太多时由多头付给空头。",
      "lesson": "perpetuals"
    },
    {
      "term": "后量子密码",
      "short": "能抵御未来量子计算机破解的新一代加密算法，可以在现在的普通电脑上运行。"
    },
    {
      "term": "现金利率",
      "short": "澳洲央行设定的基准利率，影响房贷、存款利率和澳元。",
      "lesson": "rates-stocks"
    },
    {
      "term": "国债收益率",
      "short": "买国债持有到期每年大约能拿到的回报率。收益率上升时，股票估值通常承压。",
      "lesson": "rates-stocks"
    },
    {
      "term": "基点",
      "short": "利率单位，1 个基点 = 0.01%。加息 25 个基点就是加 0.25%。",
      "lesson": "rates-stocks"
    },
    {
      "term": "CPI",
      "short": "消费者物价指数，最常用的通胀指标。",
      "lesson": "rates-stocks"
    },
    {
      "term": "主题交易",
      "short": "资金按一个故事（比如 AI、量子）集中买入相关股票，名字沾边的小公司往往涨得最猛，也最容易回落。"
    },
    {
      "term": "市值",
      "short": "股价 × 发行在外股数，代表整家公司股票的市场价格。",
      "lesson": "cap"
    }
  ]
};
export const movers = {
  "note": "每个交易日收盘后整理一次：指数成分股里涨得最多和跌得最多的各 5 只；「杰克关注」是每日看盘自选名单里涨跌超过 3.5% 的全部股票。涨跌幅来自公开收盘汇总；「为什么」是 AI 根据当天公开报道做的分析，不一定是唯一原因，点来源可以核对。",
  "boards": [
    {
      "id": "jack",
      "title": "杰克关注",
      "universe": "每日看盘自选名单（涨跌超过 3.5%）",
      "session": "2026-12-28",
      "sessionLabel": "美东周一收盘，即布里斯班周二早上（澳股是周一澳交所收盘）",
      "threshold": 3.5,
      "summary": "AI 分析：自选名单 3 只涨超 3.5%、11 只跌超 3.5%，主要有三条线。第一，对华芯片出口法案将不签也生效：阿斯麦因为没有担心的那么强硬而反弹，稀土股 Energy Fuels 押中国反制而上涨，百度、哔哩哔哩等中概股下跌。第二，比特币一度跌破 4.8 万美元，两倍做多的基金跌、做空的涨。第三，假期成交清淡，投资者年底获利了结，太空、量子、语音 AI 等波动大的股票跌得多，大多没有公司自身的坏消息。",
      "source": "每日看盘收盘价（Yahoo Finance）；原因见每只股票的来源",
      "url": "https://unusualwhales.com/news/stock-market-close-cuba-strike-chip-export-bill-2026-12-28",
      "gainers": [
        {
          "symbol": "UUUU",
          "name": "Energy Fuels",
          "kind": "公司",
          "change": "+5.78%",
          "about": "美国铀和稀土生产商，在犹他州运营美国唯一全面运行的常规铀加工厂（White Mesa），也用它提炼稀土。",
          "why": "跟着稀土股一起涨。对华芯片出口法案将不签也生效，中国说会反制，投资者押注中国可能限制稀土出口，美国本土的供应商会更抢手。同行 USA Rare Earth 当天涨约 13%。出口限制目前还没有发生，这是预期推动的上涨。",
          "sources": [
            [
              "Benzinga：Energy Fuels 上涨",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64456186/energy-fuels-stock-gains-as-investors-weigh-risks-of-chinese-export-restrictions"
            ],
            [
              "雅虎财经：稀土股大涨",
              "https://finance.yahoo.com/markets/article/rare-earth-stocks-jump-on-chinas-threat-of-an-export-ban-history-has-a-2027-warning-171144000.html"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/UUUU/"
            ]
          ]
        },
        {
          "symbol": "ASML",
          "name": "阿斯麦",
          "kind": "公司",
          "change": "+4.28%",
          "about": "荷兰芯片设备公司，全球唯一能造 EUV 极紫外光刻机的厂商。",
          "why": "特朗普说对华芯片法案他不签、但让它生效，投资者觉得没有担心的那么强硬。法案生效后美国要用 90 天列出受限设备和工厂，再和盟友谈约 150 天，荷兰政府也反对，留有协商空间。中国约占它收入两成，长期影响还不清楚。",
          "sources": [
            [
              "StreetInsider",
              "https://www.streetinsider.com/Investing/ASML+shares+rise+after+Trump+declines+to+sign+chip+export+law/27516898.html"
            ],
            [
              "TradingNews：芯片法案时间表",
              "https://www.tradingnews.com/news/asml-stock-forecast-shares-rally-3-9-to-1396-1305-floor-protects-1590-usd-target"
            ],
            [
              "finanzen.ch 纳指 100 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/zurueckhaltung-in-new-york-nasdaq-100-faellt-zum-handelsende-zurueck-1036854769"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/ASML/"
            ]
          ]
        },
        {
          "symbol": "SBIT",
          "name": "两倍做空比特币 ETF",
          "kind": "基金",
          "change": "+4.25%",
          "about": "ProShares 发行的两倍做空比特币 ETF：比特币一天跌 1%，它的目标是涨约 2%。",
          "why": "比特币下跌，做空的基金就上涨。比特币从周日的 5 万美元上方回落，周一一度跌破 4.8 万美元，报道归因于美军空袭古巴、芯片法案带来的避险情绪，以及 Mt. Gox 转移约 3.4 万枚比特币。",
          "sources": [
            [
              "BeInCrypto：Mt. Gox 转币",
              "https://beincrypto.com/mt-gox-bitcoin-transfer-new-wallets/"
            ],
            [
              "The Company Chronicle 收盘报道",
              "https://thecompanychronicle.com/story/stocks-close-chip-index-rises-cuba-china-curbs-december-28-2026"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/SBIT/"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "DJT",
          "name": "特朗普媒体",
          "kind": "公司",
          "change": "−9.18%",
          "about": "特朗普媒体科技集团，运营社交平台 Truth Social 和流媒体 Truth+，12 月刚和核聚变公司 TAE Technologies 合并。",
          "why": "没有查到当天的新坏消息，更像合并完成后抛压的延续。盘中跌到 1.82 美元，创历史新低，收 1.88 美元。报道提到它收入很少、短期资金偏紧；公司还在评估分拆或出售 Truth Social 等媒体业务，前景不清楚。",
          "sources": [
            [
              "GuruFocus：DJT 创历史新低",
              "https://www.gurufocus.com/news/9273381/djt-hits-record-low-of-182-after-tae-fusion-merger"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/DJT/"
            ]
          ]
        },
        {
          "symbol": "BILI",
          "name": "哔哩哔哩",
          "kind": "公司",
          "change": "−8.14%",
          "about": "哔哩哔哩（B 站），中国年轻人聚集的视频社区，收入来自广告、手机游戏、直播和付费会员。",
          "why": "没有查到公司当天的新消息，主要是跟着中概股跌：芯片法案将生效，金龙指数跌 2.77%。它跌得更多，报道认为和获利了结有关：股价从 11 月 20 日的 10.60 美元涨到上周四的 13.39 美元，涨了约 26%。12 月上海监管部门因电信诈骗风险约谈公司、CEO 卖出约 3,100 万美元股票，这些旧事也还压着股价。",
          "sources": [
            [
              "Tickeron：哔哩哔哩为什么跌",
              "https://tickeron.com/blogs/why-is-bilibili-inc-bili-stock-down-5-68-today-79446/"
            ],
            [
              "智通（长桥）：隔夜美股",
              "https://longbridge.com/en/news/309912022"
            ],
            [
              "路透（WHTC）：上海监管部门约谈 B 站",
              "https://whtc.com/2026/12/11/shanghai-regulator-summons-bilibili-over-telecom-fraud-risks/"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/BILI/"
            ]
          ]
        },
        {
          "symbol": "PONY",
          "name": "小马智行",
          "kind": "公司",
          "change": "−6.09%",
          "about": "中国自动驾驶公司，在北京、上海、广州、深圳运营无人驾驶出租车，也做自动驾驶卡车和技术授权。",
          "why": "没有查到公司自身的坏消息。周一港股先跌，恒生科技指数跌 3.48%，小马智行港股跌 5.34%，美股开盘后跟着走低。报道还提到年底获利了结和为抵税卖出亏损股。几位高管当天申报卖股，是为了交限制性股票的税，金额很小。",
          "sources": [
            [
              "Tickeron：小马智行为什么跌",
              "https://tickeron.com/blogs/why-is-pony-ai-inc-pony-stock-down-5-92-today-79453/"
            ],
            [
              "Kalkine：彭军申报卖股",
              "https://kalkine.com/news/announcements/peng-jun-files-to-sell-145973-pony-ai-ads-for-tax-coverage"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/PONY/"
            ]
          ]
        },
        {
          "symbol": "LUNR",
          "name": "Intuitive Machines",
          "kind": "公司",
          "change": "−5.56%",
          "about": "美国太空公司，设计和运营月球着陆器，为 NASA 和商业客户把设备送上月球。",
          "why": "没有查到公司自身的消息，是太空股一起跌。报道说假期前后成交少、又没有新的利好，投资者年底获利了结，资金从波动大的股票撤出。同行火箭实验室跌 3.96%，AST 太空移动跌 4.78%。",
          "sources": [
            [
              "Tickeron：Intuitive Machines 下跌",
              "https://tickeron.com/blogs/intuitive-machines-lunr-down-4-9-is-this-space-sell-off-a-dip-worth-watching-80145/"
            ],
            [
              "长桥：太空股普跌",
              "https://longbridge.com/en/news/309891622"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/LUNR/"
            ]
          ]
        },
        {
          "symbol": "ASTS",
          "name": "AST 太空移动",
          "kind": "公司",
          "change": "−4.78%",
          "about": "正在建设卫星手机网络的美国公司，用大型低轨卫星直接连接普通手机，在没有基站的地方提供信号。",
          "why": "没有查到公司自身的坏消息，原因和 Intuitive Machines 相同：成交清淡，太空股年底被获利了结。同一天有报道说，美国频谱新规提案可能给手机直连卫星多开放最多 482 兆赫，本来算好消息，但几家大运营商反对其中一部分，没能撑住股价。",
          "sources": [
            [
              "24/7 Wall St：AST 下跌与频谱计划",
              "https://247wallst.com/investing/2026/12/28/ast-spacemobile-slides-5-despite-an-fcc-plan-that-could-open-up-to-482-mhz-more-spectrum-for-satellite-to-phone-service/"
            ],
            [
              "长桥：太空股普跌",
              "https://longbridge.com/en/news/309891622"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/ASTS/"
            ]
          ]
        },
        {
          "symbol": "IONQ",
          "name": "IonQ",
          "kind": "公司",
          "change": "−4.67%",
          "about": "美国量子计算公司，用离子阱技术制造量子计算机，通过云平台和直接销售提供算力。",
          "why": "没有查到公司自身的坏消息。报道认为它是跟着科技股被卖：芯片法案将生效，中国说会反制，虽然 IonQ 并不是芯片公司。量子股当天普遍下跌，Rigetti 盘中跌约 5%。收盘后才宣布它 1 月 4 日纳入标普中型股 400，这个消息没有反映在当天的跌幅里。",
          "sources": [
            [
              "Benzinga：IonQ 受芯片法案拖累",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64459072/ionq-stock-slides-on-china-chip-law-pressure"
            ],
            [
              "长桥：量子股盘中下跌",
              "https://longbridge.com/en/news/309891374"
            ],
            [
              "Investing.com：标普指数成分调整",
              "https://www.investing.com/news/stock-market-news/axiom-solutions-to-join-sp-500-as-ionq-enters-midcap-400-in-index-reshuffle-5105351"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/IONQ/"
            ]
          ]
        },
        {
          "symbol": "BITU",
          "name": "两倍做多比特币 ETF（ProShares）",
          "kind": "基金",
          "change": "−3.98%",
          "about": "ProShares 发行的两倍做多比特币 ETF，目标是每天提供比特币当日涨跌幅的两倍。",
          "why": "跟着比特币下跌，两倍杠杆放大了跌幅。比特币周一一度跌破 4.8 万美元，原因和上面的 SBIT 相同。",
          "sources": [
            [
              "BeInCrypto：Mt. Gox 转币",
              "https://beincrypto.com/mt-gox-bitcoin-transfer-new-wallets/"
            ],
            [
              "The Company Chronicle 收盘报道",
              "https://thecompanychronicle.com/story/stocks-close-chip-index-rises-cuba-china-curbs-december-28-2026"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/BITU/"
            ]
          ]
        },
        {
          "symbol": "BIDU",
          "name": "百度",
          "kind": "公司",
          "change": "−3.96%",
          "about": "中国最大的搜索引擎公司，正在转型做 AI，业务包括搜索广告、AI 云和萝卜快跑无人驾驶出租车。",
          "why": "没有查到公司自身的坏消息，主要是政策影响：芯片法案将收紧中国公司买先进 AI 芯片的渠道，投资者担心百度训练模型和发展 AI 云会受限。中概股当天普跌，金龙指数跌 2.77%。",
          "sources": [
            [
              "Tickeron：百度跌约 4%",
              "https://tickeron.com/blogs/baidu-bidu-vs-kweb-why-a-4-slide-revives-the-single-stock-vs-china-tech-basket-debate-80147/"
            ],
            [
              "智通（长桥）：隔夜美股",
              "https://longbridge.com/en/news/309912022"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/BIDU/"
            ]
          ]
        },
        {
          "symbol": "BITX",
          "name": "两倍做多比特币 ETF",
          "kind": "基金",
          "change": "−3.85%",
          "about": "Volatility Shares 发行的两倍做多比特币 ETF，目标是每天提供比特币当日涨跌幅的两倍。",
          "why": "和 BITU 一样，跟着比特币下跌，两倍杠杆放大了跌幅。",
          "sources": [
            [
              "BeInCrypto：Mt. Gox 转币",
              "https://beincrypto.com/mt-gox-bitcoin-transfer-new-wallets/"
            ],
            [
              "The Company Chronicle 收盘报道",
              "https://thecompanychronicle.com/story/stocks-close-chip-index-rises-cuba-china-curbs-december-28-2026"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/BITX/"
            ]
          ]
        },
        {
          "symbol": "SOUN",
          "name": "SoundHound",
          "kind": "公司",
          "change": "−3.77%",
          "about": "美国语音 AI 公司，为汽车、餐厅点餐和客服中心提供语音助手和 AI 客服。",
          "why": "没有查到公司自身的新消息。它股价低、波动大，科技股走弱时常跌得更多。报道提到的老问题还在：上季收入增长 48.5%，但毛利率从 59.3% 降到 50.3%，调整后亏损扩大，股数也在增加。",
          "sources": [
            [
              "24/7 Wall St：SoundHound 的分歧",
              "https://247wallst.com/investing/2026/12/28/an-ai-analyst-just-said-avoid-soundhound-under-3-wall-street-completely-disagreed/"
            ],
            [
              "MarketBeat：SoundHound 下跌",
              "https://www.marketbeat.com/instant-alerts/price-soundhound-ai-nasdaq-soun-stock-price-down-51-time-to-sell-2026-12-28/"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/SOUN/"
            ]
          ]
        },
        {
          "symbol": "AVAV",
          "name": "AeroVironment",
          "kind": "公司",
          "change": "−3.53%",
          "about": "美国国防科技公司，生产小型无人机、弹簧刀巡飞弹、反无人机系统和激光武器，客户主要是美国国防部和盟国军队。",
          "why": "没有查到公司自身的消息。美军空袭古巴后，无人机股早盘一度上涨，但国防股很快回落，报道说一次空袭改变不了国防预算。它过去一个月涨了约 36%，近一周已在回调，当天可能是获利了结的延续，这是 AI 的推断。",
          "sources": [
            [
              "雅虎财经：空袭古巴后国防股变化不大",
              "https://finance.yahoo.com/markets/stocks/article/defense-stocks-little-changed-after-us-strikes-havana-175020293.html"
            ],
            [
              "GuruFocus：AeroVironment 跌 3.5%",
              "https://www.gurufocus.com/news/9273514/aerovironment-avav-down-35-now-undervalued"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/AVAV/"
            ]
          ]
        }
      ]
    },
    {
      "id": "us",
      "title": "美股 · 标普 500",
      "universe": "标普 500 成分股",
      "session": "2026-12-28",
      "sessionLabel": "美东周一下午 4 点收盘，即布里斯班周二早上 7 点",
      "index": "标普 500 当天 -0.16%（收 7,418.97）",
      "summary": "AI 分析：指数只小跌，个股分成几条线。芯片设备股是半导体里最强的一环：泛林和泰瑞达反弹，因为芯片法案的坏消息上周已跌过一轮；AI 算力一边较弱，Cerebras 受 OpenAI 没达到收入目标的报道拖累。折扣店和食品股受避险资金欢迎。下跌的一边，天然气一天跌约 14% 拖累两家天然气商，比特币回落拖累 Robinhood。节日周成交少，涨跌容易放大。",
      "source": "finanzen.ch 标普 500 收盘；Alpha Vantage、Unusual Whales 核对（EQT 按收盘价补入）",
      "url": "https://www.finanzen.ch/nachrichten/aktien/nyse-handel-s-p-500-schlussendlich-in-rot-1036854768",
      "gainers": [
        {
          "symbol": "DLTR",
          "name": "美元树 Dollar Tree",
          "kind": "公司",
          "change": "+4.26%",
          "about": "美国折扣连锁店，以低价日用品为主，主要顾客是精打细算的家庭。",
          "why": "12 月 27 日的报道说，盖茨基金会信托在第三季度买入约 136 万股，价值约 1.55 亿美元。公司上季同店销售增 4.6%，还上调了全年利润指引。股价接近 52 周高点。",
          "sources": [
            [
              "Investing.com",
              "https://www.investing.com/news/stock-market-news/why-is-dollar-tree-stock-surging-today-93CH-5104796"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-cuba-strike-chip-export-bill-2026-12-28"
            ],
            [
              "finanzen.ch 标普 500 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/nyse-handel-s-p-500-schlussendlich-in-rot-1036854768"
            ]
          ]
        },
        {
          "symbol": "LRCX",
          "name": "泛林集团 Lam Research",
          "kind": "公司",
          "change": "+3.84%",
          "about": "美国芯片设备公司，主要做刻蚀和薄膜沉积设备，存储芯片厂是大客户。",
          "why": "报道没有提到公司自身的新消息，更像超跌反弹：上周跌了约 10%，芯片法案的坏消息大多已反映在股价里。法案生效后还要先列清单、再和盟友谈判，不会马上断掉生意。但它约 35% 的收入来自中国，风险仍在。",
          "sources": [
            [
              "Investing.com：泛林集团",
              "https://www.investing.com/news/stock-market-news/why-is-lam-research-stock-climbing-today-93CH-5104803"
            ],
            [
              "TradingNews：芯片法案时间表",
              "https://www.tradingnews.com/news/asml-stock-forecast-shares-rally-3-9-to-1396-1305-floor-protects-1590-usd-target"
            ],
            [
              "finanzen.ch 标普 500 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/nyse-handel-s-p-500-schlussendlich-in-rot-1036854768"
            ]
          ]
        },
        {
          "symbol": "DG",
          "name": "达乐 Dollar General",
          "kind": "公司",
          "change": "+3.52%",
          "about": "美国门店最多的折扣零售商，主要开在小镇和乡村，卖食品和日用品。",
          "why": "没有查到公司自身的消息。同行美元树因盖茨基金会信托持股的报道大涨，零售股整体走强，塔吉特也涨 2.7%；报道称是年底行情带动零售股。",
          "sources": [
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-cuba-strike-chip-export-bill-2026-12-28"
            ],
            [
              "finanzen.ch 标普 500 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/nyse-handel-s-p-500-schlussendlich-in-rot-1036854768"
            ]
          ]
        },
        {
          "symbol": "TER",
          "name": "泰瑞达",
          "kind": "公司",
          "change": "+3.50%",
          "about": "做半导体测试设备和工业机器人的公司，AI 芯片和存储芯片测试是重点业务。",
          "why": "没有查到公司自身的消息。它周四还是跌得最多的之一（-2.67%），周一跟着芯片设备股午后反弹，把跌幅补了回来。",
          "sources": [
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-cuba-strike-chip-export-bill-2026-12-28"
            ],
            [
              "finanzen.ch 标普 500 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/nyse-handel-s-p-500-schlussendlich-in-rot-1036854768"
            ]
          ]
        },
        {
          "symbol": "HSY",
          "name": "好时 Hershey",
          "kind": "公司",
          "change": "+3.15%",
          "about": "美国最大的巧克力和糖果公司之一。",
          "why": "没有查到公司自身的消息。当天必需消费品板块上涨约 0.3%，资金在地缘风险升温时偏向食品等防守股。成交量不大，涨幅不宜看得太重。",
          "sources": [
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-hershey-nyse-hsy-shares-climb-32-heres-what-happened-2026-12-28/"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-cuba-strike-chip-export-bill-2026-12-28"
            ],
            [
              "finanzen.ch 标普 500 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/nyse-handel-s-p-500-schlussendlich-in-rot-1036854768"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "MRNA",
          "name": "莫德纳 Moderna",
          "kind": "公司",
          "change": "-6.39%",
          "about": "美国 mRNA 疫苗和药物公司，正在从新冠疫苗转向癌症和罕见病药物。",
          "why": "没有查到明确的坏消息，更像好消息出尽后的获利了结。上周四公布罕见病药 mRNA-3927 的数据，代谢危象减少 54%；但股价一年涨了约六倍，12 月 16 日已见顶，节日期间成交又少，容易放大跌幅。",
          "sources": [
            [
              "Benzinga",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64458366/moderna-stock-moves-lower-whats-happening"
            ],
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9273310/moderna-mrna-shares-fall-8-on-propionic-acidemia-data"
            ],
            [
              "finanzen.ch 标普 500 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/nyse-handel-s-p-500-schlussendlich-in-rot-1036854768"
            ]
          ]
        },
        {
          "symbol": "CBRS",
          "name": "Cerebras Systems",
          "kind": "公司",
          "change": "-5.15%",
          "about": "AI 芯片公司，用整片晶圆做成一颗超大芯片，主打高速 AI 推理。",
          "why": "《金融时报》报道 OpenAI 上季烧掉 135 亿美元现金、没达到第四季度收入目标。OpenAI 占 Cerebras 第三季度收入 34%，也占未来订单的大部分，所以它受的冲击特别大。芯片法案生效又添了压力；盘中一度跌约 10%。",
          "sources": [
            [
              "Yahoo Finance",
              "https://finance.yahoo.com/markets/stocks/articles/cerebras-sinks-9-openai-reported-154041051.html"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-cuba-strike-chip-export-bill-2026-12-28"
            ],
            [
              "finanzen.ch 标普 500 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/nyse-handel-s-p-500-schlussendlich-in-rot-1036854768"
            ]
          ]
        },
        {
          "symbol": "EXE",
          "name": "Expand Energy",
          "kind": "公司",
          "change": "-4.39%",
          "about": "美国最大的天然气生产商之一，由切萨皮克能源和西南能源合并而成。",
          "why": "天然气期货一天跌约 14%，到 2.96 美元左右，是 2 月以来最大单日跌幅。预报显示 1 月初偏暖、取暖需求少，库存又比五年均值高约 6.6%。气价下跌直接减少它的收入。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9273416/why-is-expand-energy-exe-stock-down-today-natural-gas-slump-hits-producers"
            ],
            [
              "Boston Report：天然气大跌",
              "https://thebostonreport.com/2026/12/28/natural-gas-futures-plunge-warm-january-forecast-2026"
            ],
            [
              "finanzen.ch 标普 500 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/nyse-handel-s-p-500-schlussendlich-in-rot-1036854768"
            ]
          ]
        },
        {
          "symbol": "HOOD",
          "name": "Robinhood",
          "kind": "公司",
          "change": "-3.67%",
          "about": "美国网上券商，做零佣金股票、期权和加密货币交易。",
          "why": "跟着比特币下跌，把平安夜的涨幅吐了回去。报道还提到它 11 月加密交易量同比少约 48%，Needham 和 Cantor 上周都下调了目标价，但仍维持看多评级。",
          "sources": [
            [
              "Investing.com",
              "https://www.investing.com/news/stock-market-news/why-is-robinhood-stock-sliding-today-93CH-5104607"
            ],
            [
              "Kalkine",
              "https://kalkine.com/news/financial/why-robinhood-markets-nasdaqhood-is-sliding-on-the-sp-500-bitcoins-slide-wipes-out-its-christmas-eve-rally"
            ],
            [
              "finanzen.ch 标普 500 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/nyse-handel-s-p-500-schlussendlich-in-rot-1036854768"
            ]
          ]
        },
        {
          "symbol": "EQT",
          "name": "EQT",
          "kind": "公司",
          "change": "-3.61%",
          "about": "美国主要天然气生产商之一，气田集中在东部阿巴拉契亚地区。",
          "why": "没有查到公司自身的消息。原因和 Expand Energy 相同：1 月初天气预报偏暖、库存充足，天然气期货一天跌约 14%，天然气生产商一起下跌。",
          "sources": [
            [
              "Boston Report：天然气大跌",
              "https://thebostonreport.com/2026/12/28/natural-gas-futures-plunge-warm-january-forecast-2026"
            ],
            [
              "TheStreet Pro 收盘整理",
              "https://pro.thestreet.com/stock-market-today/2026-12-28"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-cuba-strike-chip-export-bill-2026-12-28"
            ]
          ]
        }
      ]
    },
    {
      "id": "ndx",
      "title": "美股 · 纳斯达克 100",
      "universe": "纳斯达克 100 成分股",
      "session": "2026-12-28",
      "sessionLabel": "美东周一下午 4 点收盘，即布里斯班周二早上 7 点",
      "index": "纳斯达克 100 当天 -0.28%（收 27,924.63）",
      "summary": "AI 分析：涨得最多的五只全是芯片股，其中四只做芯片设备或测试。特朗普让对华芯片出口法案不签也生效，但落实还要经过列清单和盟友谈判，上周大跌的设备股因此反弹，费城半导体指数由跌转涨 0.84%。AI 芯片大厂没跟上，英伟达持平、美光跌 1.8%。跌的一边比较分散：莫德纳获利回吐，Strategy 跟着比特币跌，火箭实验室和 Shopify 没有明确坏消息。",
      "source": "finanzen.ch 纳指 100 收盘；Alpha Vantage、钜亨网核对",
      "url": "https://www.finanzen.ch/nachrichten/aktien/zurueckhaltung-in-new-york-nasdaq-100-faellt-zum-handelsende-zurueck-1036854769",
      "gainers": [
        {
          "symbol": "ASML",
          "name": "阿斯麦",
          "kind": "公司",
          "change": "+4.28%",
          "about": "荷兰芯片设备公司，全球唯一能造 EUV 极紫外光刻机的厂商。",
          "why": "特朗普说对华芯片法案他不签、但让它生效，投资者觉得没有担心的那么强硬。法案生效后美国要用 90 天列出受限设备和工厂，再和盟友谈约 150 天，荷兰政府也反对，留有协商空间。中国约占它收入两成，长期影响还不清楚。",
          "sources": [
            [
              "StreetInsider",
              "https://www.streetinsider.com/Investing/ASML+shares+rise+after+Trump+declines+to+sign+chip+export+law/27516898.html"
            ],
            [
              "TradingNews：芯片法案时间表",
              "https://www.tradingnews.com/news/asml-stock-forecast-shares-rally-3-9-to-1396-1305-floor-protects-1590-usd-target"
            ],
            [
              "finanzen.ch 纳指 100 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/zurueckhaltung-in-new-york-nasdaq-100-faellt-zum-handelsende-zurueck-1036854769"
            ]
          ]
        },
        {
          "symbol": "LRCX",
          "name": "泛林集团 Lam Research",
          "kind": "公司",
          "change": "+3.84%",
          "about": "美国芯片设备公司，主要做刻蚀和薄膜沉积设备，存储芯片厂是大客户。",
          "why": "报道没有提到公司自身的新消息，更像超跌反弹：上周跌了约 10%，芯片法案的坏消息大多已反映在股价里。法案生效后还要先列清单、再和盟友谈判，不会马上断掉生意。但它约 35% 的收入来自中国，风险仍在。",
          "sources": [
            [
              "Investing.com：泛林集团",
              "https://www.investing.com/news/stock-market-news/why-is-lam-research-stock-climbing-today-93CH-5104803"
            ],
            [
              "TradingNews：芯片法案时间表",
              "https://www.tradingnews.com/news/asml-stock-forecast-shares-rally-3-9-to-1396-1305-floor-protects-1590-usd-target"
            ],
            [
              "finanzen.ch 纳指 100 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/zurueckhaltung-in-new-york-nasdaq-100-faellt-zum-handelsende-zurueck-1036854769"
            ]
          ]
        },
        {
          "symbol": "TER",
          "name": "泰瑞达",
          "kind": "公司",
          "change": "+3.50%",
          "about": "做半导体测试设备和工业机器人的公司，AI 芯片和存储芯片测试是重点业务。",
          "why": "没有查到公司自身的消息。它周四还是跌得最多的之一（-2.67%），周一跟着芯片设备股午后反弹，把跌幅补了回来。",
          "sources": [
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-cuba-strike-chip-export-bill-2026-12-28"
            ],
            [
              "finanzen.ch 纳指 100 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/zurueckhaltung-in-new-york-nasdaq-100-faellt-zum-handelsende-zurueck-1036854769"
            ]
          ]
        },
        {
          "symbol": "INTC",
          "name": "英特尔",
          "kind": "公司",
          "change": "+2.40%",
          "about": "美国老牌芯片公司，设计并制造电脑和服务器处理器，也做芯片代工。",
          "why": "没有查到公司自身的消息。盘中一度下跌，午后跟着芯片板块转涨。它下周在 CES 展会有发布活动，但没有报道说这是当天上涨的原因。",
          "sources": [
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-cuba-strike-chip-export-bill-2026-12-28"
            ],
            [
              "finanzen.ch 纳指 100 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/zurueckhaltung-in-new-york-nasdaq-100-faellt-zum-handelsende-zurueck-1036854769"
            ]
          ]
        },
        {
          "symbol": "KLAC",
          "name": "科磊",
          "kind": "公司",
          "change": "+2.28%",
          "about": "芯片制造检测和量测设备龙头，客户是台积电、三星等晶圆厂。",
          "why": "没有查到公司自身的消息。它和泛林、应用材料面对同一个芯片法案风险，上周一起跌、周一一起反弹。",
          "sources": [
            [
              "Investing.com：泛林集团",
              "https://www.investing.com/news/stock-market-news/why-is-lam-research-stock-climbing-today-93CH-5104803"
            ],
            [
              "finanzen.ch 纳指 100 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/zurueckhaltung-in-new-york-nasdaq-100-faellt-zum-handelsende-zurueck-1036854769"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "MRNA",
          "name": "莫德纳 Moderna",
          "kind": "公司",
          "change": "-6.39%",
          "about": "美国 mRNA 疫苗和药物公司，正在从新冠疫苗转向癌症和罕见病药物。",
          "why": "没有查到明确的坏消息，更像好消息出尽后的获利了结。上周四公布罕见病药 mRNA-3927 的数据，代谢危象减少 54%；但股价一年涨了约六倍，12 月 16 日已见顶，节日期间成交又少，容易放大跌幅。",
          "sources": [
            [
              "Benzinga",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64458366/moderna-stock-moves-lower-whats-happening"
            ],
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9273310/moderna-mrna-shares-fall-8-on-propionic-acidemia-data"
            ],
            [
              "finanzen.ch 纳指 100 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/zurueckhaltung-in-new-york-nasdaq-100-faellt-zum-handelsende-zurueck-1036854769"
            ]
          ]
        },
        {
          "symbol": "RKLB",
          "name": "火箭实验室 Rocket Lab",
          "kind": "公司",
          "change": "-3.96%",
          "about": "小型火箭发射和卫星零部件公司，正在研发中型火箭 Neutron。",
          "why": "周日刚完成今年第 26 次发射、创公司纪录，但市场早有预期，股价从 11 月低点已反弹约三成，投资者借机获利了结。大盘避险、节日成交少也放大了跌幅。",
          "sources": [
            [
              "Tickeron",
              "https://tickeron.com/blogs/why-is-rocket-lab-corporation-rklb-stock-down-3-24-today-79416/"
            ],
            [
              "finanzen.ch 纳指 100 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/zurueckhaltung-in-new-york-nasdaq-100-faellt-zum-handelsende-zurueck-1036854769"
            ]
          ]
        },
        {
          "symbol": "MSTR",
          "name": "Strategy（原 MicroStrategy）",
          "kind": "公司",
          "change": "-3.49%",
          "about": "大量持有比特币的公司，股价基本跟着比特币走。",
          "why": "跟着比特币下跌。比特币从周日的 5 万美元上方回落，周一一度跌破 4.8 万美元，报道归因于空袭古巴和芯片法案带来的避险情绪。它周四刚涨了 7.31%。",
          "sources": [
            [
              "Yahoo Finance：加密股盘前下跌",
              "https://finance.yahoo.com/markets/crypto/articles/crypto-stocks-slide-premarket-bitcoin-131200744.html"
            ],
            [
              "The Company Chronicle 收盘报道",
              "https://thecompanychronicle.com/story/stocks-close-chip-index-rises-cuba-china-curbs-december-28-2026"
            ],
            [
              "finanzen.ch 纳指 100 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/zurueckhaltung-in-new-york-nasdaq-100-faellt-zum-handelsende-zurueck-1036854769"
            ]
          ]
        },
        {
          "symbol": "SHOP",
          "name": "Shopify",
          "kind": "公司",
          "change": "-2.73%",
          "about": "加拿大电商软件公司，帮商家开网店、收款和管理订单。",
          "why": "没有查到公司自身的消息。报道只提到大盘波动中投资者重新衡量它的估值，也有技术性卖盘。",
          "sources": [
            [
              "JKN News",
              "https://news.jkn.co.kr/editions/english/post/1204823"
            ],
            [
              "finanzen.ch 纳指 100 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/zurueckhaltung-in-new-york-nasdaq-100-faellt-zum-handelsende-zurueck-1036854769"
            ]
          ]
        },
        {
          "symbol": "CEG",
          "name": "星座能源",
          "kind": "公司",
          "change": "-1.99%",
          "about": "美国最大的核电运营商，也是最大的无碳电力生产商，和微软等科技公司签长期供电合同。",
          "why": "没有查到公司自身的消息。可能的压力来自天然气一天跌约 14%：气价低通常会拉低批发电价，核电厂卖电收入预期也跟着降。这是 AI 的推断，报道没有直接点名。股价 12 月已反弹约 17%，也可能有获利了结。",
          "sources": [
            [
              "Boston Report：天然气大跌",
              "https://thebostonreport.com/2026/12/28/natural-gas-futures-plunge-warm-january-forecast-2026"
            ],
            [
              "24/7 Wall St.",
              "https://247wallst.com/investing/2026/12/28/con-edison-stock-is-having-its-best-year-since-2014-while-constellation-and-nrg-sink/"
            ],
            [
              "finanzen.ch 纳指 100 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/zurueckhaltung-in-new-york-nasdaq-100-faellt-zum-handelsende-zurueck-1036854769"
            ]
          ]
        }
      ]
    }
  ]
};
// 有往日记录的美股交易日，最新的在前。内容在 market-history.js，点开往日时才读取。
export const historyDays = ["2026-12-28","2026-12-24","2026-12-23","2026-12-22","2026-12-21","2026-12-18","2026-12-17","2026-12-16","2026-12-15","2026-12-14","2026-12-11","2026-12-10","2026-12-09","2026-12-08","2026-12-07","2026-12-04"];
