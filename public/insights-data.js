// 由 scripts/build-content.mjs 根据 content/ 生成，请勿直接修改。改 content/ 后运行 npm run content。
export const overview = {
  "asOf": "2026-12-23",
  "note": "每个美股交易日收盘后更新的快照，不是实时行情。数值来自公开报道，不同数据源可能有小差异；需要精确数字请点「核对」看原始来源。",
  "groups": [
    {
      "id": "equities",
      "title": "股市",
      "items": [
        {
          "name": "标普 500",
          "value": "7,378.44",
          "change": "+0.82%",
          "asOf": "2026-12-23",
          "why": "涨约 60 点，收回周二跌幅还有余，约八成成分股上涨，11 个板块全部收高。芯片股反弹、油价大跌、特朗普对签署对华芯片法案犹豫，盖过了偏高的通胀数据。",
          "source": "The Company Chronicle 收盘报道",
          "url": "https://thecompanychronicle.com/story/stocks-close-nvidia-rebound-dow-50000-december-23-2026"
        },
        {
          "name": "纳斯达克综合指数",
          "value": "25,028.96",
          "change": "+1.14%",
          "asOf": "2026-12-23",
          "why": "涨约 283 点，重回 25,000 以上。英伟达涨 4.4%、Anthropic 涨 10.9% 贡献最大；纳指 100 涨 1.22% 到 27,865.04。",
          "source": "The Company Chronicle 收盘报道",
          "url": "https://thecompanychronicle.com/story/stocks-close-nvidia-rebound-dow-50000-december-23-2026"
        },
        {
          "name": "道琼斯工业指数",
          "value": "50,106.46",
          "change": "+0.65%",
          "asOf": "2026-12-23",
          "why": "涨约 325 点，12 月 9 日以来首次收在 50,000 以上。英伟达涨 4.4%，迪士尼和卡特彼勒各涨约 2.1%；30 只成分股里 26 只上涨。",
          "source": "aktiencheck 道指收盘分析",
          "url": "https://aktiencheck.de/artikel/dow-jones-check-handelsschluss-23-12-2026-nvidia-disney-caterpillar-salesforce"
        },
        {
          "name": "费城半导体指数 SOX",
          "value": "9,831.27",
          "change": "+1.75%",
          "asOf": "2026-12-23",
          "why": "周二跌 4.57% 后收回一部分。特朗普说对华芯片法案可能引发贸易战，市场觉得他未必签；纽约时报又报道 SpaceX 明年可能买约 2,500 亿美元英伟达芯片。英伟达涨 4.4%、博通涨 2.8%、AMD 涨 2.5%，美光微跌 0.4%。",
          "source": "钜亨网美股盘后",
          "url": "https://news.cnyes.com/news/id/6703128"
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
          "change": "约 +1 个基点",
          "asOf": "2026-12-23",
          "why": "11 月核心 PCE 物价同比 3.4%，是三年来最高，期货市场估计 1 月再加息的概率约 83%；但新屋销售大跌 11.1%，收益率只小幅上升。2 年期 4.86%。",
          "source": "The Company Chronicle 收盘报道",
          "url": "https://thecompanychronicle.com/story/stocks-close-nvidia-rebound-dow-50000-december-23-2026"
        }
      ]
    },
    {
      "id": "fx",
      "title": "汇率",
      "items": [
        {
          "name": "澳元兑美元 AUD/USD",
          "value": "约 0.650",
          "change": "大致持平",
          "asOf": "2026-12-23",
          "why": "连涨四天后停下。美国核心通胀偏高推升美元，澳洲 12 月 PMI 初值又明显走弱，澳元守在 0.65 附近。（数值为 Alpha Vantage 美东收盘后报价）",
          "source": "Alpha Vantage 汇率；FXStreet",
          "url": "https://www.fxstreet.com/analysis/australian-dollar-price-forecast-the-price-is-bearish-the-market-less-so-202612231834"
        }
      ]
    },
    {
      "id": "commodities",
      "title": "大宗商品",
      "items": [
        {
          "name": "布伦特原油",
          "value": "约 88.3 美元/桶",
          "change": "约 -3.4%",
          "asOf": "2026-12-23",
          "why": "3 月合约。特朗普说暂时没有对伊朗采取新军事行动的计划，中东供应担忧降温。WTI 约 81.2–81.4 美元，跌约 3.5%–3.8%。（周二记录的约 93.9 美元是另一个合约，不能直接相减）",
          "source": "The Company Chronicle 收盘报道",
          "url": "https://thecompanychronicle.com/story/stocks-close-nvidia-rebound-dow-50000-december-23-2026"
        },
        {
          "name": "黄金",
          "value": "约 3,636–3,640 美元/盎司",
          "change": "约 +0.8%",
          "asOf": "2026-12-23",
          "why": "期货收盘附近的价格。现货受偏高的通胀数据和强美元压制，盘中一度低于 3,600 美元；期货报价则小幅收高，不同口径方向不一致。",
          "source": "Yahoo Finance；TheStreet Pro",
          "url": "https://finance.yahoo.com/markets/live/stock-market-today-wednesday-december-23-dow-sp-500-nasdaq-090642629.html"
        }
      ]
    },
    {
      "id": "crypto",
      "title": "加密货币",
      "items": [
        {
          "name": "比特币 BTC",
          "value": "约 47,100 美元（美股收盘时）",
          "change": "大致持平（对比周二美股收盘）",
          "asOf": "2026-12-23",
          "why": "周二晚间冲上 4.9 万美元后没有站稳，周三大部分时间在 4.62 万到 4.75 万美元之间。加息预期升温不利于比特币，但没有查到单一的下跌原因。",
          "source": "CoinGecko；Yahoo Finance",
          "url": "https://finance.yahoo.com/markets/live/stock-market-today-wednesday-december-23-dow-sp-500-nasdaq-090642629.html"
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
      "date": "2026-12-17",
      "brisbane": "晚上 11:15",
      "title": "欧洲央行议息",
      "kind": "利率",
      "why": "已公布：加息 25 个基点，存款利率升到 2.75%，并表示可能继续收紧。欧美同时加息推高全球债券收益率，美国 10 年期收益率当天升到约 4.97%。",
      "source": "Investrade 每日市场回顾",
      "url": "https://investrade.com/market-review-december-17-2026/",
      "confirmed": true
    },
    {
      "date": "2026-12-17",
      "brisbane": "凌晨 0:45（美东 12 月 16 日上午 9:45）",
      "title": "美国 12 月 S&P Global 制造业和服务业 PMI 初值",
      "kind": "数据",
      "why": "最新的景气度数据，同一天还有 11 月工业产出，看经济在加息后是否放慢。",
      "source": "ZeroHedge 本周要事",
      "url": "https://www.zerohedge.com/markets/key-events-busy-week-ppi-retail-sales-pmis-oracle-and-central-banks-galore",
      "confirmed": true
    },
    {
      "date": "2026-12-17",
      "brisbane": "晚上 11:30（美东 12 月 17 日上午 8:30）",
      "title": "美国每周初请失业金人数、费城联储制造业指数",
      "kind": "数据",
      "why": "已公布：初请失业金 18.1 万人（前值 19.5 万，符合预期），续请升到 168.3 万；费城联储制造业指数只有 2.3，远低于预期的 12。新屋开工和建筑许可也下滑。",
      "source": "Investrade 每日市场回顾",
      "url": "https://investrade.com/market-review-december-17-2026/",
      "confirmed": true
    },
    {
      "date": "2026-12-17",
      "brisbane": "晚上（时间未公布）",
      "title": "英国央行议息",
      "kind": "利率",
      "why": "已公布：以 5 比 4 的投票维持利率 4% 不变。",
      "source": "Investrade 每日市场回顾",
      "url": "https://investrade.com/market-review-december-17-2026/",
      "confirmed": true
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
      "date": "2026-12-24",
      "brisbane": "晚上 23:30（美东周四 8:30）",
      "title": "美国每周初请失业金人数；美股平安夜下午 1 点提前收盘",
      "kind": "数据",
      "why": "假期前最后一份就业周数据，近期初请在 18 万人左右，劳动力市场仍稳；平安夜美股提前收盘，成交清淡容易放大波动。",
      "source": "eOption 每周事件日历",
      "url": "https://www.eoption.com/weekly-event-calendar-12-21-2026-12-25-2026/",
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
      "why": "12 月 24 日纽约股市提前到下午 1 点收盘，25 日圣诞节全天休市，节前成交通常偏清淡。",
      "source": "Deutsche Börse（dpa-AFX）两周日程",
      "url": "https://app.bigdata.com/documents/C3C89BF4B74E2438F0B836D19F46A458",
      "confirmed": true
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
      "date": "2027-01-02",
      "brisbane": "美东 1 月 1 日为止",
      "title": "特朗普签署或否决对华芯片出口法案的期限",
      "kind": "政策",
      "why": "法案 12 月 21 日送达，总统有 10 天（不算周日）决定。特朗普 12 月 23 日说法案可能引发大规模贸易战，只想限制最先进的英伟达芯片，还没说签不签。即使否决，1 月 3 日开始的新一届国会也可能再通过一次。",
      "source": "StockAnalysis",
      "url": "https://stockanalysis.com/news/trump-chip-export-bill-trade-war-veto/",
      "confirmed": true,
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
      "session": "2026-12-23",
      "sessionLabel": "美东周三收盘，即布里斯班周四早上（澳股是周三澳交所收盘）",
      "threshold": 3.5,
      "summary": "自选名单里这天有 6 只涨超 3.5%、25 只跌超 3.5%（按每日看盘收盘价算）。逐只的原因分析稍后补上。",
      "source": "每日看盘收盘价（Yahoo Finance）",
      "url": "https://finance.yahoo.com/markets/stocks/most-active/",
      "gainers": [
        {
          "symbol": "UUUU",
          "name": "Energy Fuels",
          "kind": "公司",
          "change": "+12.54%",
          "about": "Energy Fuels 是美国最大的铀生产商之一，在犹他州运营美国唯一全面运行的常规铀加工厂（White Mesa）。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/UUUU/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "BITX",
          "name": "两倍做多比特币 ETF",
          "kind": "基金",
          "change": "+11.24%",
          "about": "BITX 是 Volatility Shares 发行的两倍做多比特币 ETF。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/BITX/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "BITU",
          "name": "两倍做多比特币 ETF（ProShares）",
          "kind": "基金",
          "change": "+10.46%",
          "about": "BITU 是 ProShares 发行的两倍做多比特币 ETF（ProShares Ultra Bitcoin），目标是每天提供彭博比特币指数当日涨跌幅的两倍。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/BITU/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "SOXS",
          "name": "三倍做空半导体 ETF",
          "kind": "基金",
          "change": "+8.33%",
          "about": "SOXS 是 Direxion 发行的三倍做空半导体 ETF，目标是每天提供 ICE 半导体指数（NYSE Semiconductor Index。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/SOXS/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "ZTO",
          "name": "中通快递",
          "kind": "公司",
          "change": "+3.95%",
          "about": "中通快递（ZTO Express）是中国包裹量最大的快递公司，市场份额约 20%，采用加盟网点 + 自营干线运输和分拣中心的模式，另做快运、仓储和国际货代。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/ZTO/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "SMCI",
          "name": "超微电脑",
          "kind": "公司",
          "change": "+3.59%",
          "about": "超微电脑是美国服务器公司，总部在加州圣何塞，由梁见后创立。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/SMCI/"
            ]
          ],
          "pending": true
        }
      ],
      "losers": [
        {
          "symbol": "DJT",
          "name": "特朗普媒体",
          "kind": "公司",
          "change": "−21.48%",
          "about": "特朗普媒体科技集团（Trump Media & Technology Group）运营社交平台 Truth Social、流媒体 Truth+ 和金融服务品牌 …",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/DJT/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "ETHD",
          "name": "两倍做空以太坊 ETF",
          "kind": "基金",
          "change": "−14.19%",
          "about": "ETHD 是 ProShares 发行的两倍做空以太坊 ETF（ProShares UltraShort Ether ETF）。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/ETHD/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "IONQ",
          "name": "IonQ",
          "kind": "公司",
          "change": "−13.86%",
          "about": "IonQ 是美国量子计算公司，用离子阱技术制造量子计算机，通过 AWS Braket、Azure Quantum 等云平台和直接销售提供算力。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/IONQ/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "ASTS",
          "name": "AST 太空移动",
          "kind": "公司",
          "change": "−13.01%",
          "about": "AST SpaceMobile 正在建设天基蜂窝宽带网络：用大型低轨卫星直接连接普通智能手机，在没有地面基站覆盖的地方提供手机信号和上网。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/ASTS/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "SBIT",
          "name": "两倍做空比特币 ETF",
          "kind": "基金",
          "change": "−11.17%",
          "about": "SBIT 是 ProShares 发行的两倍做空比特币 ETF（ProShares UltraShort Bitcoin）。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/SBIT/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "SNPS",
          "name": "新思科技",
          "kind": "公司",
          "change": "−10.61%",
          "about": "新思科技是美国芯片设计软件公司，总部在加州桑尼维尔，是全球两大 EDA（电子设计自动化）厂商之一，另一家是楷登电子（Cadence）。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/SNPS/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "BBAI",
          "name": "BigBear.ai",
          "kind": "公司",
          "change": "−10.56%",
          "about": "BigBear.ai 是美国 AI 决策智能公司，为国防和国家安全、供应链物流、机场和边境（Pangiam 人脸识别和安检威胁识别）提供 AI 分析软件。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/BBAI/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "SOUN",
          "name": "SoundHound",
          "kind": "公司",
          "change": "−10.25%",
          "about": "SoundHound AI 是美国独立语音 AI 公司。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/SOUN/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "LUNR",
          "name": "Intuitive Machines",
          "kind": "公司",
          "change": "−9.73%",
          "about": "Intuitive Machines 是美国太空公司，设计和运营月球着陆器（IM 系列），为 NASA 和商业客户运送载荷到月球表面。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/LUNR/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "SOXL",
          "name": "三倍做多半导体 ETF",
          "kind": "基金",
          "change": "−9.47%",
          "about": "SOXL 是 Direxion 发行的三倍做多半导体 ETF，目标是每天提供 ICE 半导体指数（NYSE Semiconductor Index。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/SOXL/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "SERV",
          "name": "Serve 机器人",
          "kind": "公司",
          "change": "−9.01%",
          "about": "Serve Robotics 是美国人行道配送机器人公司，从 Uber 的 Postmates 分拆而来。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/SERV/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "BITI",
          "name": "做空比特币 ETF",
          "kind": "基金",
          "change": "−8.17%",
          "about": "BITI 是 ProShares 发行的做空比特币 ETF（ProShares Short Bitcoin），目标是每天提供彭博比特币指数当日涨跌幅的负一倍。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/BITI/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "COHR",
          "name": "Coherent 高意",
          "kind": "公司",
          "change": "−8.02%",
          "about": "Coherent（高意）是美国光学和激光公司，总部在宾州，前身是 II-VI，2022 年收购原 Coherent 后改用现名。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/COHR/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "CRNC",
          "name": "Cerence",
          "kind": "公司",
          "change": "−6.93%",
          "about": "Cerence 是汽车语音 AI 公司，从 Nuance 分拆而来。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/CRNC/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "LITE",
          "name": "Lumentum",
          "kind": "公司",
          "change": "−6.50%",
          "about": "Lumentum 是美国光通信和激光公司，总部在加州，2015 年从 JDSU 分拆。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/LITE/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "MRVL",
          "name": "迈威尔",
          "kind": "公司",
          "change": "−5.90%",
          "about": "迈威尔科技是美国芯片设计公司（无晶圆厂，生产外包给台积电等），总部注册在特拉华州。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/MRVL/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "ALAB",
          "name": "Astera Labs",
          "kind": "公司",
          "change": "−5.58%",
          "about": "Astera Labs 是美国芯片设计公司，总部在加州圣何塞。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/ALAB/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "PONY",
          "name": "小马智行",
          "kind": "公司",
          "change": "−5.16%",
          "about": "小马智行（Pony.ai）是中国自动驾驶公司，在北京、上海、广州、深圳运营无人驾驶出租车（Robotaxi）服务，并做自动驾驶卡车物流和技术授权。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/PONY/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "SNDK",
          "name": "闪迪",
          "kind": "公司",
          "change": "−4.94%",
          "about": "闪迪（Sandisk）是 NAND 闪存公司，总部在加州米尔皮塔斯，2025 年 2 月从西部数据分拆后重新独立上市。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/SNDK/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "ARM",
          "name": "Arm",
          "kind": "公司",
          "change": "−4.87%",
          "about": "Arm 是英国剑桥的芯片架构公司，软银集团持有绝大多数股份。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/ARM/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "VRT",
          "name": "维谛技术",
          "kind": "公司",
          "change": "−4.16%",
          "about": "维谛技术是美国的数据中心基础设施公司，总部在俄亥俄州韦斯特维尔，2016 年从艾默生电气分拆独立。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/VRT/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "NBIS",
          "name": "Nebius",
          "kind": "公司",
          "change": "−4.09%",
          "about": "Nebius 是总部在荷兰阿姆斯特丹的 AI 云计算公司，前身是 Yandex N.V.，2024 年 8 月剥离俄罗斯业务后改名。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/NBIS/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "AVAV",
          "name": "AeroVironment",
          "kind": "公司",
          "change": "−4.05%",
          "about": "AeroVironment（AV）是美国国防科技公司。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/AVAV/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "CRDO",
          "name": "Credo",
          "kind": "公司",
          "change": "−3.81%",
          "about": "Credo 是高速连接芯片和线缆公司，注册在开曼群岛，主要运营在美国加州圣何塞。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/CRDO/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "MU",
          "name": "美光",
          "kind": "公司",
          "change": "−3.62%",
          "about": "美光是美国最大的存储芯片公司，总部在爱达荷州博伊西。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/MU/"
            ]
          ],
          "pending": true
        }
      ],
      "pending": true
    },
    {
      "id": "us",
      "title": "美股 · 标普 500",
      "universe": "标普 500 成分股",
      "session": "2026-12-23",
      "sessionLabel": "美东周三收盘，即布里斯班周四早上",
      "index": "标普 500 当天 +0.82%（收 7,378.44）",
      "summary": "AI 分析：周二跌得最重的芯片和 AI 链条带头反弹，涨得最多的四只都和数据中心建设有关，费城半导体指数涨 1.75%。但英伟达以外，多数没有公司自身的新消息，更像是特朗普对芯片法案犹豫后的修复，法案风险还没有解除。跌得最多的集中在在线消费和房地产平台，受评级下调和疲弱的新屋销售影响，跌幅都不到 3%。",
      "source": "aktiencheck 标普 500 当日分析；TheStreet Pro 收盘整理核对",
      "url": "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-23-12-2026",
      "gainers": [
        {
          "symbol": "SMCI",
          "name": "超微电脑",
          "kind": "公司",
          "change": "+5.47%",
          "about": "美国服务器公司，组装和销售 AI 服务器和液冷机柜，大量采用英伟达 GPU。",
          "why": "没有查到公司自身的消息，跟着 AI 硬件股一起反弹。它一周已经涨了约 29%，属于年底超跌后的急涨。",
          "sources": [
            [
              "24/7 Wall St.",
              "https://247wallst.com/investing/2026/12/23/super-micro-computer-has-surged-29-in-a-week-including-5-today-what-will-it-take-to-get-smci-stock-back-to-43/"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-23-12-2026"
            ]
          ]
        },
        {
          "symbol": "COHR",
          "name": "Coherent 高意",
          "kind": "公司",
          "change": "+5.27%",
          "about": "美国光学和激光公司，卖数据中心光模块、光通信器件和工业激光器。",
          "why": "没有查到公司自身的消息，是周二跌 12.62% 之后的反弹，只收回一小部分。芯片法案能不能落地仍不确定，它对中国市场和原料的依赖也没有变。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-23-12-2026"
            ],
            [
              "TheStreet Pro 收盘整理",
              "https://pro.thestreet.com/stock-market-today/2026-12-23"
            ]
          ]
        },
        {
          "symbol": "BE",
          "name": "Bloom 能源",
          "kind": "公司",
          "change": "+5.07%",
          "about": "美国燃料电池公司，卖可以现场发电的固体氧化物燃料电池，数据中心是主要新客户。",
          "why": "没有查到公司当天的消息，随 AI 数据中心概念股反弹。此前 12 月 17 日，和甲骨文数据中心有关的天然气管道获批，对它是支撑。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-23-12-2026"
            ],
            [
              "TheStreet Pro 收盘整理",
              "https://pro.thestreet.com/stock-market-today/2026-12-23"
            ]
          ]
        },
        {
          "symbol": "NVDA",
          "name": "英伟达",
          "kind": "公司",
          "change": "+4.36%",
          "about": "全球最大的 AI 芯片公司，卖数据中心 GPU、网络设备和配套软件。",
          "why": "收回周二大部分跌幅，收 140.81 美元。特朗普说对华芯片法案可能引发大规模贸易战，还没决定签不签；纽约时报又引述知情人士说，SpaceX 明年可能买约 2,500 亿美元英伟达芯片，这个消息还没有得到证实。",
          "sources": [
            [
              "StockAnalysis：特朗普与芯片法案",
              "https://stockanalysis.com/news/trump-chip-export-bill-trade-war-veto/"
            ],
            [
              "Unusual Whales（引述纽约时报）",
              "https://unusualwhales.com/news/spacex-nvidia-chips-rebates-nyt-report-stock-2026-12-23"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-23-12-2026"
            ]
          ]
        },
        {
          "symbol": "LULU",
          "name": "露露乐蒙 Lululemon",
          "kind": "公司",
          "change": "+4.11%",
          "about": "加拿大运动服饰品牌，主打瑜伽裤和高端运动休闲装。",
          "why": "没有查到公司自身的消息。股价此前接近 2018 年以来的最低周收盘位，这次上涨可能是低位反弹。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-23-12-2026"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "EBAY",
          "name": "eBay",
          "kind": "公司",
          "change": "-2.80%",
          "about": "美国老牌电商平台，个人和商家在上面卖新品、二手货和收藏品。",
          "why": "Erste 集团把评级从买入降到持有，理由是营收增长放慢、公司正在裁员重组，以及 GameStop 提出收购带来的不确定性。GameStop 持有约 9.9% 的股份，报价曾被 eBay 董事会拒绝。",
          "sources": [
            [
              "GuruFocus（TradingView）",
              "https://www.tradingview.com/news/gurufocus:802233a9e094b:0-erste-downgrades-ebay-stock-as-gamestop-s-9-9-stake-adds-risk/"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-23-12-2026"
            ]
          ]
        },
        {
          "symbol": "EXPE",
          "name": "Expedia",
          "kind": "公司",
          "change": "-2.55%",
          "about": "美国大型在线旅游平台，旗下有 Expedia、Hotels.com、Vrbo 等。",
          "why": "花旗把目标价从 330 美元下调到 265 美元，12 月以来已有多家机构下调。油价下跌带动航空股上涨，但没有帮到它。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9269314/expe-maintained-by-citigroup-pt-lowered-to-265"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-23-12-2026"
            ]
          ]
        },
        {
          "symbol": "CSGP",
          "name": "CoStar Group",
          "kind": "公司",
          "change": "-2.46%",
          "about": "美国房地产数据和在线平台公司，经营商业地产数据库和 Apartments.com 租房网站。",
          "why": "吐回周一 8.77% 涨幅的一部分。11 月新屋销售比上月下降 11.1%，10 年期美债收益率又在 5% 附近，对利率敏感的房地产平台股一起走弱。",
          "sources": [
            [
              "Kalkine",
              "https://kalkine.com/news/technology/costar-group-nasdaqcsgp-stock-trading-down-4-today-as-an-apartment-supply-outlook-rally-fades"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-23-12-2026"
            ]
          ]
        },
        {
          "symbol": "RKT",
          "name": "Rocket Companies",
          "kind": "公司",
          "change": "-2.04%",
          "about": "美国大型房贷公司，经营 Rocket Mortgage 线上贷款和房产经纪业务。",
          "why": "没有查到公司自身的消息。11 月新屋销售年化只有 56.2 万套，是 2022 年 9 月以来最低，加上 1 月再加息的预期升温，房贷需求前景变差。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-23-12-2026"
            ],
            [
              "aktiencheck 道指收盘分析",
              "https://aktiencheck.de/artikel/dow-jones-check-handelsschluss-23-12-2026-nvidia-disney-caterpillar-salesforce"
            ]
          ]
        },
        {
          "symbol": "GDDY",
          "name": "GoDaddy",
          "kind": "公司",
          "change": "-2.01%",
          "about": "美国域名注册和建站服务公司，主要客户是小企业。",
          "why": "没有查到公司自身的消息。当天资金回到芯片和 AI 硬件，多只软件和互联网服务股逆势下跌。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-23-12-2026"
            ]
          ]
        }
      ]
    },
    {
      "id": "ndx",
      "title": "美股 · 纳斯达克 100",
      "universe": "纳斯达克 100 成分股",
      "session": "2026-12-23",
      "sessionLabel": "美东周三收盘，即布里斯班周四早上",
      "index": "纳斯达克 100 当天 +1.22%（收 27,865.04）",
      "summary": "AI 分析：反弹由少数大公司带动，Anthropic 涨近 11%，英伟达涨 4.36%，SpaceX 涨 3%，两只硬盘存储股也回升。背景是特朗普对签署对华芯片法案犹豫，周二的恐慌缓和。下跌的一边有四只是软件股，跌幅都在 2% 以内，说明资金继续从应用软件转向 AI 硬件和模型公司。",
      "source": "finanzen.net 纳指 100 收盘",
      "url": "https://www.finanzen.net/nachricht/aktien/optimismus-in-new-york-schlussendlich-pluszeichen-im-nasdaq-100-16131793",
      "gainers": [
        {
          "symbol": "ANT",
          "name": "Anthropic",
          "kind": "公司",
          "change": "+10.92%",
          "about": "美国 AI 公司，开发 Claude 系列大模型，向企业和个人卖模型调用和订阅，2026 年 11 月在纳斯达克上市。",
          "why": "收 152.91 美元，收回周一、周二约 11% 跌幅的大部分。Jefferies 维持首选股和 165 美元目标价，分析师 Dan Ives 给出 200 美元的乐观情景价；特朗普对芯片法案的犹豫也带动 AI 股。1 月 5 日起有大批股票解禁，仍是压力。",
          "sources": [
            [
              "The Motley Fool",
              "https://www.fool.com/coverage/stock-market-today/2026/12/23/stock-market-today-dec-23-anthropic-rises-on-bullish-sentiment-from-wall-street-analysts/"
            ],
            [
              "24/7 Wall St.",
              "https://247wallst.com/investing/2026/12/23/dan-ives-just-set-a-200-bull-case-for-anthropic-today-ant-stock-is-climbing-7-as-he-says-it-keeps-shipping-product-without-cutting-price/"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/optimismus-in-new-york-schlussendlich-pluszeichen-im-nasdaq-100-16131793"
            ]
          ]
        },
        {
          "symbol": "NVDA",
          "name": "英伟达",
          "kind": "公司",
          "change": "+4.36%",
          "about": "全球最大的 AI 芯片公司，卖数据中心 GPU、网络设备和配套软件。",
          "why": "收回周二大部分跌幅，收 140.81 美元。特朗普说对华芯片法案可能引发大规模贸易战，还没决定签不签；纽约时报又引述知情人士说，SpaceX 明年可能买约 2,500 亿美元英伟达芯片，这个消息还没有得到证实。",
          "sources": [
            [
              "StockAnalysis：特朗普与芯片法案",
              "https://stockanalysis.com/news/trump-chip-export-bill-trade-war-veto/"
            ],
            [
              "Unusual Whales（引述纽约时报）",
              "https://unusualwhales.com/news/spacex-nvidia-chips-rebates-nyt-report-stock-2026-12-23"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/optimismus-in-new-york-schlussendlich-pluszeichen-im-nasdaq-100-16131793"
            ]
          ]
        },
        {
          "symbol": "WDC",
          "name": "西部数据",
          "kind": "公司",
          "change": "+3.16%",
          "about": "做机械硬盘（数据中心大容量硬盘为主）的存储公司。",
          "why": "没有查到公司自身的消息，随 AI 硬件和芯片股反弹，同行希捷也涨近 3%。",
          "sources": [
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/optimismus-in-new-york-schlussendlich-pluszeichen-im-nasdaq-100-16131793"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-23-12-2026"
            ]
          ]
        },
        {
          "symbol": "SPCX",
          "name": "SpaceX 太空探索",
          "kind": "公司",
          "change": "+3.03%",
          "about": "SpaceX 是马斯克 2002 年创立的火箭和卫星公司，经营猎鹰火箭发射和星链卫星上网，2026 年 6 月在纳斯达克上市。",
          "why": "星舰的助推器和飞船都成功回收后，分析师上调目标价，盘中一度涨约 6%。纽约时报还报道它明年可能花约 2,500 亿美元买英伟达芯片，这笔开支很大，收盘时涨幅收窄。",
          "sources": [
            [
              "Yahoo Finance 当日直播",
              "https://finance.yahoo.com/markets/live/stock-market-today-wednesday-december-23-dow-sp-500-nasdaq-090642629.html"
            ],
            [
              "Unusual Whales（引述纽约时报）",
              "https://unusualwhales.com/news/spacex-nvidia-chips-rebates-nyt-report-stock-2026-12-23"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/optimismus-in-new-york-schlussendlich-pluszeichen-im-nasdaq-100-16131793"
            ]
          ]
        },
        {
          "symbol": "STX",
          "name": "希捷科技",
          "kind": "公司",
          "change": "+2.91%",
          "about": "做机械硬盘的存储公司，数据中心大容量硬盘是主力。",
          "why": "没有查到确定的当天原因，随存储和 AI 硬件股反弹。Baird 近期把它列入 2027 年看好名单，认为硬盘供应偏紧。",
          "sources": [
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-seagate-technology-nasdaq-stx-shares-climb-29-should-you-buy-2026-12-23/"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/optimismus-in-new-york-schlussendlich-pluszeichen-im-nasdaq-100-16131793"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "ADSK",
          "name": "Autodesk",
          "kind": "公司",
          "change": "-1.96%",
          "about": "设计软件公司，产品有 AutoCAD、Revit 等，用于建筑、工程和制造设计。",
          "why": "没有查到公司自身的消息，基本吐回周二 1.92% 的涨幅。周一它曾因市场担心新 AI 模型抢走三维建模生意而下跌，软件股整体仍偏弱。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-23-12-2026"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/optimismus-in-new-york-schlussendlich-pluszeichen-im-nasdaq-100-16131793"
            ]
          ]
        },
        {
          "symbol": "AXON",
          "name": "Axon Enterprise",
          "kind": "公司",
          "change": "-1.87%",
          "about": "做泰瑟电击枪、警用执法记录仪和配套云软件的公司。",
          "why": "没有查到公司自身的消息。它前一个月涨了约 48%，这次更像是获利回吐。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-23-12-2026"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/optimismus-in-new-york-schlussendlich-pluszeichen-im-nasdaq-100-16131793"
            ]
          ]
        },
        {
          "symbol": "WDAY",
          "name": "Workday",
          "kind": "公司",
          "change": "-1.53%",
          "about": "美国企业软件公司，卖人力资源和财务管理的云软件。",
          "why": "没有查到公司自身的消息，和其他软件股一起走弱。市场担心 AI 助手会减少企业购买的软件账号。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-23-12-2026"
            ],
            [
              "aktiencheck 道指收盘分析",
              "https://aktiencheck.de/artikel/dow-jones-check-handelsschluss-23-12-2026-nvidia-disney-caterpillar-salesforce"
            ]
          ]
        },
        {
          "symbol": "ROP",
          "name": "Roper Technologies",
          "kind": "公司",
          "change": "-1.36%",
          "about": "美国多元化科技公司，收购并经营一批行业专用软件和测量设备业务。",
          "why": "没有查到公司自身的消息，随软件板块走弱。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-23-12-2026"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/optimismus-in-new-york-schlussendlich-pluszeichen-im-nasdaq-100-16131793"
            ]
          ]
        },
        {
          "symbol": "BKNG",
          "name": "Booking 缤客",
          "kind": "公司",
          "change": "-1.05%",
          "about": "全球最大的在线旅游公司之一，旗下有 Booking.com、Agoda 和 Priceline。",
          "why": "没有查到公司自身的消息。同行 Expedia 被花旗下调目标价后跌 2.55%，在线旅游股情绪偏弱。",
          "sources": [
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/optimismus-in-new-york-schlussendlich-pluszeichen-im-nasdaq-100-16131793"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-23-12-2026"
            ]
          ]
        }
      ]
    }
  ]
};
// 有往日记录的美股交易日，最新的在前。内容在 market-history.js，点开往日时才读取。
export const historyDays = ["2026-12-23","2026-12-22","2026-12-21","2026-12-18","2026-12-17","2026-12-16","2026-12-15","2026-12-14","2026-12-11","2026-12-10","2026-12-09","2026-12-08","2026-12-07","2026-12-04"];
