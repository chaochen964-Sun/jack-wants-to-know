// 由 scripts/build-content.mjs 根据 content/ 生成，请勿直接修改。改 content/ 后运行 npm run content。
export const overview = {
  "asOf": "2026-12-24",
  "note": "每个美股交易日收盘后更新的快照，不是实时行情。数值来自公开报道，不同数据源可能有小差异；需要精确数字请点「核对」看原始来源。",
  "groups": [
    {
      "id": "equities",
      "title": "股市",
      "items": [
        {
          "name": "标普 500",
          "value": "7,430.93",
          "change": "+0.71%",
          "asOf": "2026-12-24",
          "why": "涨约 52 点，11 个板块全部收高，438 只股票上涨，收在 11 月 13 日以来最高。中美贸易休战延长到 7 月 10 日提振气氛，大型科技股走强。平安夜下午 1 点提前收盘，成交清淡。",
          "source": "TheStreet Pro 收盘整理",
          "url": "https://pro.thestreet.com/stock-market-today/2026-12-24"
        },
        {
          "name": "纳斯达克综合指数",
          "value": "25,187.15",
          "change": "+0.63%",
          "asOf": "2026-12-24",
          "why": "涨约 158 点。微软涨 1.4%、Alphabet 涨 1.2%，Anthropic 涨 2.7%、收盘创上市以来新高；尾盘芯片股转弱压缩了涨幅。纳指 100 涨 0.50% 到 28,003.51。",
          "source": "钜亨网美股盘后",
          "url": "https://news.cnyes.com/news/id/6704454"
        },
        {
          "name": "道琼斯工业指数",
          "value": "50,539.15",
          "change": "+0.86%",
          "asOf": "2026-12-24",
          "why": "涨约 433 点，30 只成分股全部上涨。Salesforce 涨 1.87%、思科涨 1.63%、IBM 涨 1.59% 领先。",
          "source": "aktiencheck 道指收盘分析",
          "url": "https://aktiencheck.de/artikel/dow-jones-check-handelsschluss-24-12-2026-salesforce-cisco-ibm-home-depot-amazon"
        },
        {
          "name": "费城半导体指数 SOX",
          "value": "9,743.25",
          "change": "-0.90%",
          "asOf": "2026-12-24",
          "why": "尾盘转跌：特朗普对 NBC 说，国会送来对华芯片出口法案后他会签署，不会否决。美光跌约 1.4%、迈威尔跌 2.4%，英伟达仍涨 0.72%。整周跌约 4.4%。",
          "source": "钜亨网美股盘后",
          "url": "https://news.cnyes.com/news/id/6704454"
        }
      ]
    },
    {
      "id": "rates",
      "title": "利率",
      "items": [
        {
          "name": "美国 10 年期国债收益率",
          "value": "5.03%",
          "change": "大致持平",
          "asOf": "2026-12-24",
          "why": "节前交易清淡，收益率在 5% 上方小幅波动，2 年期约 4.86%。每周初请失业金 18.1 万人，低于预期的 19 万，市场基本按 1 月底再加息 25 个基点定价。",
          "source": "aktiencheck 道指收盘分析",
          "url": "https://aktiencheck.de/artikel/dow-jones-check-handelsschluss-24-12-2026-salesforce-cisco-ibm-home-depot-amazon"
        }
      ]
    },
    {
      "id": "fx",
      "title": "汇率",
      "items": [
        {
          "name": "澳元兑美元 AUD/USD",
          "value": "约 0.652",
          "change": "约 +0.3%",
          "asOf": "2026-12-24",
          "why": "中美贸易休战延长，对澳洲最大贸易伙伴的担忧减轻，美元指数又跌约 0.3%，澳元站回 0.65 上方。铁矿石价格偏低仍是压力。（数值为 Alpha Vantage 美东收盘后报价）",
          "source": "Alpha Vantage 汇率；FinScans",
          "url": "https://finscans.com/news/2026/12/24/audusd-rallies-for-fifth-day-as-trade-truce-extension"
        }
      ]
    },
    {
      "id": "commodities",
      "title": "大宗商品",
      "items": [
        {
          "name": "布伦特原油",
          "value": "约 88.2 美元/桶",
          "change": "大致持平",
          "asOf": "2026-12-24",
          "why": "3 月合约结算价 88.22 美元；2 月合约 90.80 美元，涨 0.2%。WTI 2 月合约 80.93 美元，跌 0.4%。特朗普说暂时没有对伊朗的新行动计划，但阿曼附近又有油轮遇袭，跌势止住。",
          "source": "Global Oil Shock 原油结算",
          "url": "https://globaloilshock.com/en/news/brent-crude-price-tanker-hit-oman-kuwait-drones-24-december-2026/"
        },
        {
          "name": "黄金",
          "value": "约 3,648 美元/盎司",
          "change": "约 +0.8%",
          "asOf": "2026-12-24",
          "why": "美元走弱，金价小幅上涨，是 12 月 18 日以来的高位。（期货午间到收盘附近的价格）",
          "source": "TheStreet Pro 收盘整理",
          "url": "https://pro.thestreet.com/stock-market-today/2026-12-24"
        }
      ]
    },
    {
      "id": "crypto",
      "title": "加密货币",
      "items": [
        {
          "name": "比特币 BTC",
          "value": "约 4.9 万美元（美股收盘前后）",
          "change": "约 +4%（对比周三美股收盘）",
          "asOf": "2026-12-24",
          "why": "一度突破 5 万美元，是 12 月 9 日以来首次。报道归因于约 100 亿美元期权在圣诞节到期前空头被迫回补，以及对量子计算破解加密的担忧缓和。",
          "source": "CoinGecko；Benzinga",
          "url": "https://www.benzinga.com/markets/equities/26/12/64436387/stock-market-today-sp500-best-seven-day-run-since-april-2025-bitcoin-santa-rally"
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
      "date": "2026-12-18",
      "brisbane": "早上（美东周四收盘后）",
      "title": "美光发布季度财报",
      "kind": "财报",
      "why": "已公布（美东 12 月 17 日收盘后）：营收 636 亿美元创纪录、下季指引 680 亿美元，都超预期，但增速放缓、提到 NAND 需求逆风，12 月 18 日股价跌 6.22%，存储股跟跌。",
      "source": "StockAnalysis 财报新闻",
      "url": "https://stockanalysis.com/news/mu-q1-fy2027-earnings-beat/",
      "confirmed": true,
      "tickers": [
        "MU"
      ]
    },
    {
      "date": "2026-12-18",
      "brisbane": "中午前后（时间未公布）",
      "title": "日本央行议息结果",
      "kind": "利率",
      "why": "日元兑美元在 160 附近。日本央行若收紧政策、日元走强，可能引发套利交易平仓，曾多次带动美国科技股急跌。",
      "source": "MT Newswires 外汇早报（经 Bigdata.com）",
      "url": "https://app.bigdata.com/documents/0409746C909394C7A03B07716208F66C",
      "confirmed": true
    },
    {
      "date": "2026-12-18",
      "brisbane": "早上（美东周四收盘后）",
      "title": "耐克发布季度财报",
      "kind": "财报",
      "why": "已公布（美东 12 月 17 日收盘后）：营收降 11%，大中华区降 29%，12 月 18 日股价跌 6.65%。",
      "source": "StockAnalysis 财报新闻",
      "url": "https://stockanalysis.com/news/nke-q2-fy2027-earnings-miss/",
      "confirmed": true,
      "tickers": [
        "NKE"
      ]
    },
    {
      "date": "2026-12-18",
      "brisbane": "时间未公布（美东 12 月 17 日）",
      "title": "商务部长卢特尼克出席参议院银行委员会听证",
      "kind": "政策",
      "why": "已出席（美东 12 月 17 日）：卢特尼克说商务部认为英伟达芯片「不太可能」直接流入中国，没有拿出新的违规证据。市场视为解压，英伟达当天涨 11.75%，费城半导体指数涨 8.65%。",
      "source": "Yahoo Finance",
      "url": "https://finance.yahoo.com/markets/stocks/articles/tech-stocks-gain-1-5-185011319.html",
      "confirmed": true,
      "tickers": [
        "NVDA"
      ]
    },
    {
      "date": "2026-12-19",
      "brisbane": "早上（美东周五全天）",
      "title": "美股季度「四巫日」：股票期权、指数期权和期货同日到期",
      "kind": "市场",
      "why": "12 月 18 日（美东）是季度衍生品集中到期日，也是标普 500（加入 Cheniere、Roivant）和纳指 100（加入 Anthropic 等）调整生效前的最后一个交易日，指数基金收盘调仓，成交量通常大增、波动放大。",
      "source": "Winus 四巫日整理（引用 Cboe、CME）",
      "url": "https://winus.ai/blog/quadruple-witching",
      "confirmed": true,
      "tickers": [
        "ANT"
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
      "why": "用来估算第四季度 GDP，也能看出关税和 AI 设备进口的变化。",
      "source": "Kagels Trading 经济日历",
      "url": "https://kagels-trading.com/blog/economic-calendar/",
      "confirmed": true
    },
    {
      "date": "2026-12-28",
      "title": "新加坡法院起诉英伟达前客户 Megaspeed",
      "kind": "个股",
      "why": "两项处理犯罪所得的罪名，和英伟达芯片是否被转运到中国的调查有关。指控只针对公司，没有起诉英伟达。",
      "source": "StockAnalysis",
      "url": "https://stockanalysis.com/news/singapore-to-charge-megaspeed-criminal-proceeds/",
      "confirmed": true,
      "tickers": [
        "NVDA"
      ]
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
      "why": "特朗普 12 月 27 日改口：不签，但会让法案生效。总统有 10 天（不算周日）处理，国会仍在会期，不签也会成为法律，报道说是 1 月 1 日。要看中国是否同时公布反制，例如稀土管制。",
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
      "session": "2026-12-24",
      "sessionLabel": "美东周四收盘，即布里斯班周五早上（澳股是周四澳交所收盘）",
      "threshold": 3.5,
      "summary": "AI 分析：自选名单里 5 只涨超 3.5%、3 只跌超 3.5%。主线只有一条，就是加密货币反弹：比特币涨 4.7%、一度突破 5 万美元，两只两倍做多的基金涨约 10%，三只做空基金相应下跌，八只里占了六只。另外两只是 Serve 机器人和 SoundHound，没有新消息，属于超跌小盘 AI 股的反弹。平安夜提前收盘、成交清淡，涨跌信号不宜看得太重。",
      "source": "每日看盘收盘价（Yahoo Finance）；原因见每只股票的来源",
      "url": "https://unusualwhales.com/news/stock-market-close-christmas-eve-trade-truce-2026-12-24",
      "gainers": [
        {
          "symbol": "BITX",
          "name": "两倍做多比特币 ETF",
          "kind": "基金",
          "change": "+10.46%",
          "about": "Volatility Shares 发行的比特币 ETF，目标是每天提供比特币涨跌幅的两倍，做多。",
          "why": "它放大比特币的走势。比特币当天盘中涨近 6%，逼近并一度突破 5 万美元。报道提到三个原因：中美贸易休战延长到明年 7 月 10 日，伊朗局势缓和，以及约 100 亿美元期权圣诞节到期前空头被迫回补。节前成交少，也容易放大波动。",
          "sources": [
            [
              "Cointelegraph",
              "https://cointelegraph.com/markets/bitcoin-nears-50k-as-global-tensions-ease-but-christmas-rally-faces-risks"
            ],
            [
              "Benzinga 当日市场",
              "https://www.benzinga.com/markets/equities/26/12/64436387/stock-market-today-sp500-best-seven-day-run-since-april-2025-bitcoin-santa-rally"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/BITX/"
            ]
          ]
        },
        {
          "symbol": "BITU",
          "name": "两倍做多比特币 ETF（ProShares）",
          "kind": "基金",
          "change": "+10.16%",
          "about": "ProShares 发行的比特币 ETF，目标是彭博比特币指数当日涨跌幅的两倍，做多。",
          "why": "和 BITX 同一原因：比特币在中美休战延长、空头回补推动下大涨，两倍做多的基金跟着放大。",
          "sources": [
            [
              "Cointelegraph",
              "https://cointelegraph.com/markets/bitcoin-nears-50k-as-global-tensions-ease-but-christmas-rally-faces-risks"
            ],
            [
              "Benzinga 当日市场",
              "https://www.benzinga.com/markets/equities/26/12/64436387/stock-market-today-sp500-best-seven-day-run-since-april-2025-bitcoin-santa-rally"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/BITU/"
            ]
          ]
        },
        {
          "symbol": "SERV",
          "name": "Serve 机器人",
          "kind": "公司",
          "change": "+6.13%",
          "about": "美国人行道配送机器人公司，用自动驾驶小车在洛杉矶、迈阿密、芝加哥等城市送外卖。",
          "why": "没有查到公司自身的消息。它周二刚大跌近一成，这次更像超跌反弹，加上节前成交清淡、大盘普涨。压力还在：9 月底现金 5,080 万美元，而今年运营开支预计约 1.5 亿美元，做空的人押注它还要再融资。",
          "sources": [
            [
              "Kalkine（12 月 23 日）",
              "https://kalkine.com/news/artificial-intelligence/why-is-serve-robotics-nasdaqserv-down-263-as-cash-runway-questions-follow-its-december-rally"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/SERV/"
            ]
          ]
        },
        {
          "symbol": "BTC",
          "name": "比特币",
          "kind": "加密货币",
          "change": "+4.66%",
          "about": "市值最大的加密货币，2009 年上线，总量上限 2,100 万枚，没有发行公司，常被称为「数字黄金」。",
          "why": "盘中涨到 5 万美元附近，是约两周来最高。报道归因于中美贸易休战延长到明年 7 月 10 日，以及伊朗局势缓和，美股也同步上涨。前一天现货比特币 ETF 转为净流入，但只有 1,980 万美元，圣诞节还有约 95 亿美元期权到期，波动可能放大。",
          "sources": [
            [
              "Cointelegraph",
              "https://cointelegraph.com/markets/bitcoin-nears-50k-as-global-tensions-ease-but-christmas-rally-faces-risks"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/BTC-USD/"
            ]
          ]
        },
        {
          "symbol": "SOUN",
          "name": "SoundHound",
          "kind": "公司",
          "change": "+4.33%",
          "about": "美国语音 AI 公司，为汽车、电视、餐厅点餐和客服中心提供语音助手。",
          "why": "没有查到公司自身的消息，更像连跌两天后的反弹。此前的下跌被归因于年底避税抛售，股价今年已跌约 74%。第三季度营收增 48.5% 到 6,240 万美元，但主要靠收购拉动，公司仍在亏损。",
          "sources": [
            [
              "The Motley Fool",
              "https://www.fool.com/investing/2026/12/24/soundhound-ai-stock-down-88-from-peak-heading-into-2027-buy-dip-run-hills/"
            ],
            [
              "Kalkine（12 月 23 日）",
              "https://kalkine.com/news/artificial-intelligence/is-the-ai-and-robotics-rally-fading-for-agility-robotics-nasdaqaglt-serve-robotics-nasdaqserv-soundhound-ai-nasdaqsoun-and-maase-nasdaqmaas"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/SOUN/"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "SBIT",
          "name": "两倍做空比特币 ETF",
          "kind": "基金",
          "change": "−10.45%",
          "about": "ProShares 发行的比特币 ETF，目标是彭博比特币指数当日涨跌幅的负两倍，做空。",
          "why": "它反向放大比特币的走势。比特币因中美休战延长和空头回补大涨，两倍做空的基金就加倍下跌。",
          "sources": [
            [
              "Cointelegraph",
              "https://cointelegraph.com/markets/bitcoin-nears-50k-as-global-tensions-ease-but-christmas-rally-faces-risks"
            ],
            [
              "Benzinga 当日市场",
              "https://www.benzinga.com/markets/equities/26/12/64436387/stock-market-today-sp500-best-seven-day-run-since-april-2025-bitcoin-santa-rally"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/SBIT/"
            ]
          ]
        },
        {
          "symbol": "ETHD",
          "name": "两倍做空以太坊 ETF",
          "kind": "基金",
          "change": "−6.66%",
          "about": "ProShares 发行的以太坊 ETF，目标是彭博以太坊指数当日涨跌幅的负两倍，做空。",
          "why": "它反向放大以太坊的走势。以太坊当天随比特币一起反弹，美股开盘时报约 1,568 美元，24 小时涨约 3.2%；24 小时内约 2,270 万美元的以太坊空单被强制平仓，也推高了价格。",
          "sources": [
            [
              "The Coin Republic",
              "https://www.thecoinrepublic.com/2026/12/24/why-is-the-crypto-market-up-today-2/"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/ETHD/"
            ]
          ]
        },
        {
          "symbol": "BITI",
          "name": "做空比特币 ETF",
          "kind": "基金",
          "change": "−5.19%",
          "about": "ProShares 发行的比特币 ETF，目标是彭博比特币指数当日涨跌幅的负一倍，做空，不加杠杆。",
          "why": "和 SBIT 同一原因：比特币大涨，做空的基金下跌。它没有加杠杆，所以跌幅约为 SBIT 的一半。",
          "sources": [
            [
              "Cointelegraph",
              "https://cointelegraph.com/markets/bitcoin-nears-50k-as-global-tensions-ease-but-christmas-rally-faces-risks"
            ],
            [
              "Benzinga 当日市场",
              "https://www.benzinga.com/markets/equities/26/12/64436387/stock-market-today-sp500-best-seven-day-run-since-april-2025-bitcoin-santa-rally"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/BITI/"
            ]
          ]
        }
      ]
    },
    {
      "id": "us",
      "title": "美股 · 标普 500",
      "universe": "标普 500 成分股",
      "session": "2026-12-24",
      "sessionLabel": "美东周四下午 1 点提前收盘，即布里斯班周五凌晨 4 点",
      "index": "标普 500 当天 +0.71%（收 7,430.93）",
      "summary": "AI 分析：大盘普涨，但芯片和 AI 链条掉队。跌得最多的五只是芯片测试、光通信和数据中心供电，跌幅都不到 3%，多数是回吐周三的反弹；特朗普说会签署对华芯片出口法案，尾盘压低了半导体。上涨的一边比较分散：Generac 因电网设备新规比担心的温和而大涨，Coinbase 跟着比特币走高。",
      "source": "aktiencheck 标普 500 当日分析；TheStreet Pro、Unusual Whales 核对",
      "url": "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-24-12-2026",
      "gainers": [
        {
          "symbol": "GNRC",
          "name": "Generac",
          "kind": "公司",
          "change": "+6.41%",
          "about": "美国发电机公司，卖家用和商用备用发电机，数据中心备用电源是增长最快的业务。",
          "why": "美国能源部关于外国电网设备的规则草案，比投资者担心的温和：会审查部分交易的安全风险，但不直接禁止特定设备，也不要求拆除已装的。Piper Sandler 提醒审查过长仍可能拖慢采购，规则也还没定稿。",
          "sources": [
            [
              "Yahoo Finance（GuruFocus）",
              "https://finance.yahoo.com/energy/articles/piper-sandler-calls-grid-rule-172640942.html"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-24-12-2026"
            ]
          ]
        },
        {
          "symbol": "TPR",
          "name": "Tapestry",
          "kind": "公司",
          "change": "+5.79%",
          "about": "美国轻奢集团，旗下有 Coach（蔻驰）和 Kate Spade，Coach 是主要收入来源。",
          "why": "没有查到公司自身的消息。股价 12 月上旬曾明显回落，这次可能是反弹。11 月公布的季度营收增 11%，Coach 增 16%，并上调了全年营收指引。",
          "sources": [
            [
              "Kalkine",
              "https://kalkine.com/news/retail/tapestry-nysetpr-stock-jumps-6-as-coach-maker-leads-the-sp-500-on-christmas-eve"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-24-12-2026"
            ]
          ]
        },
        {
          "symbol": "LVS",
          "name": "金沙集团 Las Vegas Sands",
          "kind": "公司",
          "change": "+3.98%",
          "about": "赌场度假村公司，主要业务在澳门和新加坡。",
          "why": "没有查到公司自身的消息。中美贸易休战延长，缓和了对澳门业务的担心，同行永利也涨 2.5%。它 12 月 17 日刚因花旗下调跌到 2025 年 4 月以来最低，也有超跌反弹的成分。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-24-12-2026"
            ],
            [
              "24/7 Wall St.（12 月 17 日）",
              "https://247wallst.com/investing/2026/12/17/las-vegas-sands-stock-sinks-to-its-lowest-since-april-2025-after-a-citi-cut/"
            ]
          ]
        },
        {
          "symbol": "AXON",
          "name": "Axon Enterprise",
          "kind": "公司",
          "change": "+3.92%",
          "about": "做泰瑟电击枪、警用执法记录仪和配套云软件的公司。",
          "why": "没有查到公司自身的消息。当天软件股普遍走强，Workday 涨 2.6%、Adobe 涨 2.1%；它收回了前两天大部分跌幅，节前成交少也容易放大波动。",
          "sources": [
            [
              "aktiencheck 个股分析",
              "https://aktiencheck.de/artikel/warum-steigt-axon-aktie-heute-24-dezember-2026"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-24-12-2026"
            ]
          ]
        },
        {
          "symbol": "COIN",
          "name": "Coinbase",
          "kind": "公司",
          "change": "+3.55%",
          "about": "美国最大的加密货币交易平台。",
          "why": "跟着比特币上涨。比特币当天涨约 4%，一度突破 5 万美元，加密概念股一起走强。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-24-12-2026"
            ],
            [
              "TheStreet Pro 收盘整理",
              "https://pro.thestreet.com/stock-market-today/2026-12-24"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "TER",
          "name": "泰瑞达",
          "kind": "公司",
          "change": "-2.67%",
          "about": "做半导体测试设备和工业机器人的公司，AI 芯片和存储芯片测试是重点业务。",
          "why": "没有查到公司自身的消息。特朗普说会签署更严的对华芯片出口法案后，芯片设备股走弱。它 2025 年约 14% 的收入来自中国，但法案是否管到测试设备还不清楚。",
          "sources": [
            [
              "aktiencheck 个股分析",
              "https://aktiencheck.de/artikel/warum-faellt-teradyne-aktie-heute-24-dezember-2026"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-24-12-2026"
            ]
          ]
        },
        {
          "symbol": "CIEN",
          "name": "Ciena",
          "kind": "公司",
          "change": "-2.56%",
          "about": "光网络设备公司，做数据中心之间和电信网络的高速光传输设备。",
          "why": "没有查到公司自身的消息，随光通信股一起在午后走弱。此前公布的季度调整后每股收益 1.89 美元低于预期，12 月 Needham 和瑞银下调了目标价，利润率仍是担心的重点。",
          "sources": [
            [
              "aktiencheck 个股分析",
              "https://aktiencheck.de/artikel/warum-faellt-ciena-aktie-heute-24-dezember-2026"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-24-12-2026"
            ]
          ]
        },
        {
          "symbol": "MRVL",
          "name": "迈威尔",
          "kind": "公司",
          "change": "-2.41%",
          "about": "美国芯片设计公司，主做数据中心的定制 AI 芯片、光通信和网络芯片，生产外包给台积电等。",
          "why": "没有公司新公告。特朗普说会签芯片出口法案，让芯片股转跌；市场也担心中美争端使它用股票收购 Lumentum 的交易更难拿到中国批准。美国 FTC 12 月 21 日已要求补充材料。",
          "sources": [
            [
              "aktiencheck 个股分析",
              "https://aktiencheck.de/artikel/warum-faellt-marvell-aktie-heute-24-dezember-2026"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-24-12-2026"
            ]
          ]
        },
        {
          "symbol": "BE",
          "name": "Bloom 能源",
          "kind": "公司",
          "change": "-2.34%",
          "about": "美国燃料电池公司，卖可以现场发电的固体氧化物燃料电池，数据中心是主要新客户。",
          "why": "没有查到公司自身的消息，回吐了周三 5.07% 涨幅的将近一半。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-24-12-2026"
            ]
          ]
        },
        {
          "symbol": "GLW",
          "name": "康宁 Corning",
          "kind": "公司",
          "change": "-1.82%",
          "about": "美国玻璃和光纤公司，做手机盖板玻璃、显示玻璃，以及数据中心用的光纤光缆。",
          "why": "没有查到公司自身的消息，和 Ciena、迈威尔、Lumentum 等光通信股一起走弱。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-24-12-2026"
            ],
            [
              "aktiencheck 个股分析",
              "https://aktiencheck.de/artikel/warum-faellt-ciena-aktie-heute-24-dezember-2026"
            ]
          ]
        }
      ]
    },
    {
      "id": "ndx",
      "title": "美股 · 纳斯达克 100",
      "universe": "纳斯达克 100 成分股",
      "session": "2026-12-24",
      "sessionLabel": "美东周四下午 1 点提前收盘，即布里斯班周五凌晨 4 点",
      "index": "纳斯达克 100 当天 +0.50%（收 28,003.51）",
      "summary": "AI 分析：比特币概念和软件股领涨，Anthropic 再涨 2.7%，收盘创上市以来新高，说明资金仍愿意买 AI 模型公司。跌得最多的五只里有四只是芯片和光通信股：特朗普说会签署对华芯片出口法案后，半导体尾盘转跌，费城半导体指数跌 0.90%。跌幅都不到 3%，节前成交很少，信号不宜看得太重。",
      "source": "finanzen.net 纳指 100 收盘",
      "url": "https://www.finanzen.net/nachricht/aktien/gewinne-in-new-york-nasdaq-100-beendet-die-donnerstagssitzung-mit-gewinnen-16132917",
      "gainers": [
        {
          "symbol": "MSTR",
          "name": "Strategy（原 MicroStrategy）",
          "kind": "公司",
          "change": "+7.31%",
          "about": "大量持有比特币的公司，股价基本跟着比特币走。",
          "why": "跟着比特币上涨。比特币一度突破 5 万美元，报道归因于大额期权到期前空头回补，以及对量子计算破解加密的担忧缓和。股价仍远低于 52 周高点。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9270838/mstr-stock-jumps-7-as-bitcoin-recovers-toward-50k"
            ],
            [
              "Benzinga 当日市场",
              "https://www.benzinga.com/markets/equities/26/12/64436387/stock-market-today-sp500-best-seven-day-run-since-april-2025-bitcoin-santa-rally"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/gewinne-in-new-york-nasdaq-100-beendet-die-donnerstagssitzung-mit-gewinnen-16132917"
            ]
          ]
        },
        {
          "symbol": "AXON",
          "name": "Axon Enterprise",
          "kind": "公司",
          "change": "+3.92%",
          "about": "做泰瑟电击枪、警用执法记录仪和配套云软件的公司。",
          "why": "没有查到公司自身的消息。当天软件股普遍走强，Workday 涨 2.6%、Adobe 涨 2.1%；它收回了前两天大部分跌幅，节前成交少也容易放大波动。",
          "sources": [
            [
              "aktiencheck 个股分析",
              "https://aktiencheck.de/artikel/warum-steigt-axon-aktie-heute-24-dezember-2026"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-24-12-2026"
            ]
          ]
        },
        {
          "symbol": "KHC",
          "name": "卡夫亨氏 Kraft Heinz",
          "kind": "公司",
          "change": "+2.80%",
          "about": "包装食品公司，品牌有亨氏番茄酱、卡夫芝士等。",
          "why": "没有查到公司自身的消息，也没有查到确定原因。当天 11 个板块全部上涨，节前成交清淡。",
          "sources": [
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/gewinne-in-new-york-nasdaq-100-beendet-die-donnerstagssitzung-mit-gewinnen-16132917"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-24-12-2026"
            ]
          ]
        },
        {
          "symbol": "ANT",
          "name": "Anthropic",
          "kind": "公司",
          "change": "+2.71%",
          "about": "美国 AI 公司，开发 Claude 系列大模型，向企业和个人卖模型调用和订阅，2026 年 11 月在纳斯达克上市。",
          "why": "收 157.05 美元，创上市以来收盘新高，盘中一度超过 160 美元。报道提到 AI 股重新受追捧，以及新模型 Claude Opus 5.6 和 Sonnet 5.6 能力提升而没有涨价。1 月 5 日起有大批股票解禁，仍是压力。",
          "sources": [
            [
              "The Motley Fool",
              "https://www.fool.com/coverage/stock-market-today/2026/12/24/stock-market-today-dec-24-anthropic-stock-hits-record-high-putting-its-usd2-trillion-valuation-in-focus/"
            ],
            [
              "钜亨网美股盘后",
              "https://news.cnyes.com/news/id/6704454"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/gewinne-in-new-york-nasdaq-100-beendet-die-donnerstagssitzung-mit-gewinnen-16132917"
            ]
          ]
        },
        {
          "symbol": "WDAY",
          "name": "Workday",
          "kind": "公司",
          "change": "+2.62%",
          "about": "美国企业软件公司，卖人力资源和财务管理的云软件。",
          "why": "没有查到公司自身的消息，随软件股整体反弹，Adobe 涨 2.1%、Intuit 涨 1.9%。",
          "sources": [
            [
              "aktiencheck 个股分析",
              "https://aktiencheck.de/artikel/warum-steigt-axon-aktie-heute-24-dezember-2026"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/gewinne-in-new-york-nasdaq-100-beendet-die-donnerstagssitzung-mit-gewinnen-16132917"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "TER",
          "name": "泰瑞达",
          "kind": "公司",
          "change": "-2.67%",
          "about": "做半导体测试设备和工业机器人的公司，AI 芯片和存储芯片测试是重点业务。",
          "why": "没有查到公司自身的消息。特朗普说会签署更严的对华芯片出口法案后，芯片设备股走弱。它 2025 年约 14% 的收入来自中国，但法案是否管到测试设备还不清楚。",
          "sources": [
            [
              "aktiencheck 个股分析",
              "https://aktiencheck.de/artikel/warum-faellt-teradyne-aktie-heute-24-dezember-2026"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-24-12-2026"
            ]
          ]
        },
        {
          "symbol": "MRVL",
          "name": "迈威尔",
          "kind": "公司",
          "change": "-2.41%",
          "about": "美国芯片设计公司，主做数据中心的定制 AI 芯片、光通信和网络芯片，生产外包给台积电等。",
          "why": "没有公司新公告。特朗普说会签芯片出口法案，让芯片股转跌；市场也担心中美争端使它用股票收购 Lumentum 的交易更难拿到中国批准。美国 FTC 12 月 21 日已要求补充材料。",
          "sources": [
            [
              "aktiencheck 个股分析",
              "https://aktiencheck.de/artikel/warum-faellt-marvell-aktie-heute-24-dezember-2026"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-24-12-2026"
            ]
          ]
        },
        {
          "symbol": "ALAB",
          "name": "Astera Labs",
          "kind": "公司",
          "change": "-2.32%",
          "about": "做 AI 数据中心高速连接芯片的公司，帮助处理器、加速卡和内存之间传数据。",
          "why": "没有查到公司自身的消息。它做 AI 处理器之间的连接芯片，如果对华 AI 芯片出口收紧，相关需求可能减少，特朗普说会签法案后随芯片股走弱。",
          "sources": [
            [
              "aktiencheck 个股分析",
              "https://aktiencheck.de/artikel/warum-faellt-astera-labs-aktie-heute-24-dezember-2026"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/gewinne-in-new-york-nasdaq-100-beendet-die-donnerstagssitzung-mit-gewinnen-16132917"
            ]
          ]
        },
        {
          "symbol": "LITE",
          "name": "Lumentum",
          "kind": "公司",
          "change": "-1.81%",
          "about": "美国光通信和激光公司，卖数据中心和电信网络用的光模块、光芯片和激光器。",
          "why": "被迈威尔拖累：收购对价是每股换 4.5 股迈威尔股票，迈威尔下跌，报价就缩水。股价比报价低约 12%，反映交易还要过美国 FTC 和中国审批，双方股东 2 月 9 日投票。",
          "sources": [
            [
              "aktiencheck 个股分析",
              "https://aktiencheck.de/artikel/warum-faellt-marvell-aktie-heute-24-dezember-2026"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/gewinne-in-new-york-nasdaq-100-beendet-die-donnerstagssitzung-mit-gewinnen-16132917"
            ]
          ]
        },
        {
          "symbol": "RKLB",
          "name": "火箭实验室 Rocket Lab",
          "kind": "公司",
          "change": "-1.66%",
          "about": "小型火箭发射和卫星零部件公司，正在研发中型火箭 Neutron。",
          "why": "没有查到新的利空，回吐了周三因 NASA 发射成功带来的大部分涨幅。新火箭 Neutron 的首飞已推迟到 2027 年。",
          "sources": [
            [
              "aktiencheck 个股分析",
              "https://aktiencheck.de/artikel/warum-faellt-rocket-lab-aktie-heute-24-dezember-2026"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/gewinne-in-new-york-nasdaq-100-beendet-die-donnerstagssitzung-mit-gewinnen-16132917"
            ]
          ]
        }
      ]
    }
  ]
};
// 有往日记录的美股交易日，最新的在前。内容在 market-history.js，点开往日时才读取。
export const historyDays = ["2026-12-24","2026-12-23","2026-12-22","2026-12-21","2026-12-18","2026-12-17","2026-12-16","2026-12-15","2026-12-14","2026-12-11","2026-12-10","2026-12-09","2026-12-08","2026-12-07","2026-12-04"];
