// 由 scripts/build-content.mjs 根据 content/ 生成，请勿直接修改。改 content/ 后运行 npm run content。
export const overview = {
  "asOf": "2026-12-21",
  "note": "每个美股交易日收盘后更新的快照，不是实时行情。数值来自公开报道，不同数据源可能有小差异；需要精确数字请点「核对」看原始来源。",
  "groups": [
    {
      "id": "equities",
      "title": "股市",
      "items": [
        {
          "name": "标普 500",
          "value": "7,349.16",
          "change": "+0.66%",
          "asOf": "2026-12-21",
          "why": "涨约 48 点，连续第四天上涨。Alphabet、亚马逊、微软、Meta、苹果等大型科技股和汽车股带动，通用汽车涨 7.4%；必需消费品最弱，对应 ETF 跌约 2.1%。圣诞假期周成交偏清淡。",
          "source": "Chip Dispatch 收盘报道",
          "url": "https://chipdispatch.com/articles/anthropic-slips-4-2-in-nasdaq-100-debut-as-chip-equipment-names-fall"
        },
        {
          "name": "纳斯达克综合指数",
          "value": "25,017.28",
          "change": "+0.52%",
          "asOf": "2026-12-21",
          "why": "涨约 129 点，重新站上 25,000。Alphabet 涨 2.7%、博通涨约 2%；Anthropic 进入纳指 100 首日跌 4.24%，加上芯片设备股下跌，纳指 100 只涨 0.26% 到 27,897.92。",
          "source": "Chip Dispatch 收盘报道",
          "url": "https://chipdispatch.com/articles/anthropic-slips-4-2-in-nasdaq-100-debut-as-chip-equipment-names-fall"
        },
        {
          "name": "道琼斯工业指数",
          "value": "49,799.83",
          "change": "+0.45%",
          "asOf": "2026-12-21",
          "why": "涨约 225 点，连涨第四天。微软、苹果、亚马逊等大型科技股上涨带动。",
          "source": "Investrade 每日市场回顾",
          "url": "https://investrade.com/market-review-december-21-2026/"
        },
        {
          "name": "费城半导体指数 SOX",
          "value": "10,125.62",
          "change": "-0.67%",
          "asOf": "2026-12-21",
          "why": "盘中一度跌约 1.8%，收盘跌幅收窄。参议院周日通过收紧对华芯片和设备出口的法案，众议院周一以 331 比 0 通过、送总统签署：科磊跌 3.8%、应用材料跌 3.2%、泛林跌 3.1%；博通涨约 2%、英伟达微涨 0.2% 抵消一部分。",
          "source": "Chip Dispatch 收盘报道",
          "url": "https://chipdispatch.com/articles/anthropic-slips-4-2-in-nasdaq-100-debut-as-chip-equipment-names-fall"
        }
      ]
    },
    {
      "id": "rates",
      "title": "利率",
      "items": [
        {
          "name": "美国 10 年期国债收益率",
          "value": "约 5.01%",
          "change": "约 +3 个基点",
          "asOf": "2026-12-21",
          "why": "继续在 5% 附近走高。市场押注美联储 1 月再加息的概率约 83%，等周三公布的 11 月 PCE 物价。",
          "source": "Investrade 每日市场回顾",
          "url": "https://investrade.com/market-review-december-21-2026/"
        }
      ]
    },
    {
      "id": "fx",
      "title": "汇率",
      "items": [
        {
          "name": "澳元兑美元 AUD/USD",
          "value": "约 0.649",
          "change": "约 +0.5%（对比周一亚洲早盘约 0.646）",
          "asOf": "2026-12-21",
          "why": "美元指数小跌约 0.1%，澳元延续上周反弹；澳洲 11 月失业率降到 4.8% 也有支撑，但美联储偏鹰限制涨幅。（Alpha Vantage 美东收盘后报价）",
          "source": "Alpha Vantage 汇率；TMGM 外汇报道",
          "url": "https://www.tmgm.com/en/analysis/market-news/article/australian-dollar-edges-higher-above-06450-despite-fed-hawkish-rhetoric-rba-minutes-looms-202612202321"
        }
      ]
    },
    {
      "id": "commodities",
      "title": "大宗商品",
      "items": [
        {
          "name": "布伦特原油",
          "value": "约 90.6 美元/桶",
          "change": "约 +0.7%",
          "asOf": "2026-12-21",
          "why": "波斯湾油轮遇袭让供应担心持续。WTI 约 81.7 美元，涨约 1.2%；油价今年已涨超 40%。",
          "source": "Investrade 每日市场回顾",
          "url": "https://investrade.com/market-review-december-21-2026/"
        },
        {
          "name": "黄金",
          "value": "约 3,636 美元/盎司",
          "change": "约 -1.1%",
          "asOf": "2026-12-21",
          "why": "美债收益率升到 5% 以上，不付息的黄金吸引力下降；股市连涨也减少避险需求。",
          "source": "Investrade 每日市场回顾",
          "url": "https://investrade.com/market-review-december-21-2026/"
        }
      ]
    },
    {
      "id": "crypto",
      "title": "加密货币",
      "items": [
        {
          "name": "比特币 BTC",
          "value": "约 45,000 美元",
          "change": "约 -2%（24 小时约 -2% 至 -3%）",
          "asOf": "2026-12-21",
          "why": "美国现货比特币 ETF 上周净流出约 9 亿美元，各国央行收紧、量子计算威胁加密安全的担心也压制买盘；Strategy 又买 1,500 枚没有带动价格。今年已跌约 48%。",
          "source": "Investing.com；CoinGecko",
          "url": "https://www.investing.com/news/cryptocurrency-news/bitcoin-falls-below-46000-as-etf-outflows-security-fears-weigh-5097449"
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
      "date": "2026-12-15",
      "brisbane": "早上（美东周一收盘后）",
      "title": "甲骨文发布季度财报",
      "kind": "财报",
      "why": "已公布：第二财季营收 221 亿美元、调整后每股收益 2.04 美元，都高于预期；云收入增 80% 到 143 亿美元，本季指引也高于预期，盘后股价涨约 3%–4%。",
      "source": "Unusual Whales 收盘报道",
      "url": "https://unusualwhales.com/news/stock-market-close-tech-slides-oracle-after-hours-2026-12-14",
      "confirmed": true,
      "tickers": [
        "ORCL"
      ]
    },
    {
      "date": "2026-12-15",
      "brisbane": "晚上 11:30",
      "title": "美国 11 月 PPI 生产者物价",
      "kind": "数据",
      "why": "已公布：11 月 PPI 环比 −0.1%（汽油大跌 15.6%），符合预期，同比 5.7%；但核心 PPI 环比 +0.4%，是预期的两倍，加深明年继续加息的担心，当天标普 500 跌 1.30%。",
      "source": "investingLive 收盘外汇汇总",
      "url": "https://investinglive.com/news/investinglive-americas-fx-news-wrap-15-dec-dow-and-nasdaq-erase-their-2026-gains/",
      "confirmed": true
    },
    {
      "date": "2026-12-16",
      "brisbane": "晚上 11:30",
      "title": "美国 11 月零售销售",
      "kind": "数据",
      "why": "看假日季消费强不强。消费太强会推高加息预期，太弱则引发衰退担忧。",
      "source": "PYE Markets 日程（引用人口普查局）",
      "url": "https://proveyouredge.com/earnings",
      "confirmed": true
    },
    {
      "date": "2026-12-16",
      "brisbane": "凌晨 0:00（美东 12 月 15 日上午 10 点）",
      "title": "美联储副主席鲍曼到参议院银行委员会作证",
      "kind": "利率",
      "why": "负责金融监管的副主席，市场会听她对银行监管和利率路径的说法；当天银行股刚因网络安全担忧下跌。",
      "source": "ZeroHedge 本周要事",
      "url": "https://www.zerohedge.com/markets/key-events-busy-week-ppi-retail-sales-pmis-oracle-and-central-banks-galore",
      "confirmed": true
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
      "why": "已通过：参议院周日全票、众议院周一 331 比 0 通过《出口管制现代化法案》，收紧先进 AI 芯片和芯片制造设备对华销售。接下来看特朗普是否签署，以及中国会不会反制。",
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
      "why": "同一天早上 8:30（美东）集中公布。PCE 是美联储最看重的通胀指标，10 月 PCE 同比 3.8%、核心 3.3%；如果继续偏高，市场会更相信明年要加息两到三次。",
      "source": "纽约联储经济数据日程",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html",
      "confirmed": true
    },
    {
      "date": "2026-12-23",
      "brisbane": "晚上 10:30 前后（美东 12 月 22 日开盘前）",
      "title": "Paychex 发布季度财报",
      "kind": "财报",
      "why": "美国中小企业薪资服务商，财报可以看出小企业招聘和用工情况。",
      "source": "Earnings Whispers 财报日程",
      "url": "https://www.earningswhispers.com/calweek/20261221",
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
      "why": "看加息和股市下跌后消费者信心有没有转弱，影响假日季和明年消费预期。",
      "source": "纽约联储经济数据日程",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html",
      "confirmed": true
    },
    {
      "date": "2026-12-23",
      "brisbane": "时间未公布（美东 12 月 22 日）",
      "title": "美国最大电网 PJM 公布 2029/30 年度容量拍卖结果",
      "kind": "政策",
      "why": "决定发电厂 2029 年 6 月起一年的待命收入，价格上限每兆瓦日 337.83 美元；影响 Vistra、星座能源等发电商和数据中心用电成本。",
      "source": "Premier Energy Management",
      "url": "https://www.premierenergymanagement.com/post/pjm-s-capacity-auction-opened-on-schedule-and-data-centers-have-already-added-29-4-billion",
      "confirmed": false,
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
      "why": "10 年期美债收益率回到 5% 附近，看高房贷利率有没有压住买房需求。",
      "source": "Kagels Trading 经济日历",
      "url": "https://kagels-trading.com/blog/economic-calendar/",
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
      "date": "2027-01-10",
      "brisbane": "时间未公布",
      "title": "中美贸易休战到期",
      "kind": "政策",
      "why": "到期的包括中国暂停的 24% 对美附加关税、部分关键矿产出口管制豁免，以及美国的 50% 关联企业规则。中国商务部 12 月 17 日说会延长，但没说延多久；新的芯片出口法案可能增加变数。",
      "source": "Chip Dispatch",
      "url": "https://chipdispatch.com/articles/beijing-confirms-trade-truce-extension-talks-deadline",
      "confirmed": true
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
      "session": "2026-12-21",
      "sessionLabel": "美东周一收盘，即布里斯班周二早上（澳股是周一澳交所收盘）",
      "threshold": 3.5,
      "summary": "AI 分析：自选名单里 11 只涨超 3.5%、8 只跌超 3.5%。上涨主要靠合作和合同消息：AST 太空移动被三大运营商的合资公司选中、大涨 16.8%，Vistra 有亚马逊核电合作，Cloudflare 的 AI 算力合同热度延续；中国智能车、太空和国防股也走强。下跌集中在 AI 算力（Nebius 被降级，Applied Digital、Astera Labs、Anthropic 同跌）和比特币相关产品，特朗普媒体延续合并后的跌势。",
      "source": "每日看盘收盘价（Yahoo Finance）；原因见每只股票的来源",
      "url": "https://chipdispatch.com/articles/anthropic-slips-4-2-in-nasdaq-100-debut-as-chip-equipment-names-fall",
      "gainers": [
        {
          "symbol": "ASTS",
          "name": "AST 太空移动",
          "kind": "公司",
          "change": "+16.75%",
          "about": "美国卫星通信公司，用大型低轨卫星直接给普通手机提供信号和上网，补上没有地面基站的地方。",
          "why": "AT&T、T-Mobile 和 Verizon 的合资公司选它做首个卫星合作伙伴，预计 2027 年开始商用。协议是初步的、不排他，还要签正式合同和过监管；股价盘中最高到 35.46 美元，收盘回落到 32.83 美元。",
          "sources": [
            [
              "Yahoo 财经 / Proactive",
              "https://finance.yahoo.com/technology/articles/ast-spacemobile-shares-surge-21-155800536.html"
            ],
            [
              "Motley Fool",
              "https://www.fool.com/coverage/stock-market-today/2026/12/21/stock-market-today-dec-21-ast-spacemobile-jumps-on-carrier-joint-venture-naming-it-direct-to-device-partner/"
            ]
          ]
        },
        {
          "symbol": "PONY",
          "name": "小马智行",
          "kind": "公司",
          "change": "+8.01%",
          "about": "中国自动驾驶公司，在北京、上海、广州、深圳运营无人驾驶出租车，也做自动驾驶卡车和技术授权。",
          "why": "和克罗地亚公司 Verne 把萨格勒布的全无人试运营从 22 公里线路扩大到 100 多公里道路，目标是 2027 年年中开始收费。当天港股自动驾驶和电动车股也普遍上涨，带动情绪。",
          "sources": [
            [
              "Shattered.io",
              "https://shattered.io/pony-ai-verne-zagreb-fully-driverless-robotaxi-100-km-400-km-mid-2027-dec-21/"
            ],
            [
              "EverHint 早间快讯",
              "https://www.everhint.com/stock-market-news-december-21-2026-morning-update-last-10-hours-pacific-time/"
            ]
          ]
        },
        {
          "symbol": "SERV",
          "name": "Serve 机器人",
          "kind": "公司",
          "change": "+7.87%",
          "about": "美国人行道配送机器人公司，用自动驾驶小车为 DoorDash、Grubhub 等平台送外卖。",
          "why": "没有查到公司自身的消息。报道认为是低价股反弹和空头回补：股价 12 月 16 日盘中跌到 1.70 美元，17 日大涨约 22%，当天继续走高，收 2.33 美元。",
          "sources": [
            [
              "Tickeron",
              "https://tickeron.com/blogs/why-is-serve-robotics-serv-stock-up-6-02-today-71242/"
            ]
          ]
        },
        {
          "symbol": "VST",
          "name": "Vistra 维斯特拉",
          "kind": "公司",
          "change": "+6.46%",
          "about": "美国大型电力公司，拥有核电、天然气和储能电站，是 AI 数据中心用电的主要受益股。",
          "why": "和亚马逊签下 20 年合同，出售宾州 Beaver Valley 核电站的电力；亚马逊还出资做前期研究，考虑在当地建 12 座 X-Energy 小型堆、最多新增 960 兆瓦。新堆仍要看可行性、审批和成本。",
          "sources": [
            [
              "Yahoo Finance",
              "https://finance.yahoo.com/markets/stocks/article/amazons-nuclear-deal-lights-up-vistra-and-x-energy-stocks-211624283.html"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/en/artikel/sp-500-analyse-des-tages-21-12-2026"
            ]
          ]
        },
        {
          "symbol": "NET",
          "name": "Cloudflare",
          "kind": "公司",
          "change": "+6.18%",
          "about": "美国云网络和安全公司，做网站加速、防攻击和零信任办公网络，也给开发者提供边缘计算和 AI 推理平台。",
          "why": "上周公布的 7 年、超过 86 亿美元 AI 算力合同热度还在，Stifel 把目标价从 370 美元提到 410 美元，Susquehanna 从 300 美元提到 350 美元。股价收 398 美元，盘中创历史新高。",
          "sources": [
            [
              "Benzinga",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64350240/cloudflare-stock-hits-52-week-high-whats-going-on"
            ],
            [
              "Investing.com",
              "https://www.investing.com/news/company-news/cloudflare-stock-reaches-alltime-high-at-38926-usd-93CH-5098571"
            ]
          ]
        },
        {
          "symbol": "LI",
          "name": "理想汽车",
          "kind": "公司",
          "change": "+4.79%",
          "about": "中国新能源车企，主打家庭用户的大型 SUV 和 MPV，有增程和纯电车型。",
          "why": "没有查到公司自身的消息，跟随中国电动车股上涨：小鹏被报道要分拆自研芯片业务、引入外部投资，小鹏港股涨 13.2%、蔚来涨 9.9%，理想港股涨 5.5%，美股随后补涨。",
          "sources": [
            [
              "Tesla Newswire",
              "https://teslanewswire.com/articles/xpeng-shares-jump-turing-chip-unit-spinoff-external-funding-jirui-zhixin-dec-2026"
            ],
            [
              "EletricVehicles",
              "https://eletric-vehicles.com/nio/nio-xpeng-extend-gains-in-u-s-premarket-after-hong-kong-shares-jump/"
            ],
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9266560/li-auto-li-up-48-gf-value-2069-vs-1224"
            ]
          ]
        },
        {
          "symbol": "SBIT",
          "name": "两倍做空比特币 ETF",
          "kind": "基金",
          "change": "+4.44%",
          "about": "ProShares 发行的两倍做空比特币 ETF，比特币当天跌 1%，它大约涨 2%。",
          "why": "比特币下跌，反向产品上涨。比特币跌破 4.5 万美元：上周美国现货比特币 ETF 净流出约 9.02 亿美元，10 年期美债收益率又回到 5% 以上。",
          "sources": [
            [
              "CoinDesk 实时更新",
              "https://www.coindesk.com/markets/2026/12/21/bitcoin-is-heading-for-its-first-ever-back-to-back-annual-loss"
            ]
          ]
        },
        {
          "symbol": "AVAV",
          "name": "AeroVironment",
          "kind": "公司",
          "change": "+4.33%",
          "about": "美国国防科技公司，生产小型无人机、Switchblade 巡飞弹、反无人机系统和激光武器。",
          "why": "没有查到公司当天的消息，主要是国防和无人机股走强：日本批准的五年防卫计划比上一期增加约 54%，同行 Ondas 因陆军反无人机合同大涨。公司 12 月 8 日财报超预期并上调指引后，股价也一直偏强。",
          "sources": [
            [
              "24/7 Wall St.",
              "https://247wallst.com/investing/2026/12/21/ondas-jumps-11-as-oppenheimer-calls-the-armys-dzyne-counter-drone-pick-a-massive-win-putting-it-on-track-to-snap-a-three-month-losing-streak/"
            ],
            [
              "Tickeron",
              "https://tickeron.com/blogs/why-is-defiance-daily-target-2x-long-avav-etf-avxx-stock-up-6-37-today-71598/"
            ]
          ]
        },
        {
          "symbol": "SOUN",
          "name": "SoundHound",
          "kind": "公司",
          "change": "+4.04%",
          "about": "美国语音 AI 公司，给汽车、餐厅点餐和客服中心提供语音助手和 AI 客服。",
          "why": "没有查到公司自身的消息。报道认为是 AI 软件股反弹加上空头回补：它 12 月 16 日刚收在 2.34 美元的 52 周低点，之后连续回升。",
          "sources": [
            [
              "Tickeron",
              "https://tickeron.com/blogs/why-is-soundhound-ai-soun-stock-up-4-78-today-71509/"
            ],
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-soundhound-ai-nasdaq-soun-shares-climb-72-heres-why-2026-12-21/"
            ]
          ]
        },
        {
          "symbol": "ETHD",
          "name": "两倍做空以太坊 ETF",
          "kind": "基金",
          "change": "+3.60%",
          "about": "ProShares 发行的两倍做空以太坊 ETF，以太坊当天跌 1%，它大约涨 2%。",
          "why": "以太坊跟随比特币下跌，反向产品上涨。以太坊 24 小时跌约 4.4% 到 1,487 美元附近；大买家 Bitmine 已达到持有总量 5% 的目标，市场担心它停止买入。",
          "sources": [
            [
              "CoinDesk 实时更新",
              "https://www.coindesk.com/markets/2026/12/21/bitcoin-is-heading-for-its-first-ever-back-to-back-annual-loss"
            ],
            [
              "The Block",
              "https://www.theblock.co/news/markets/2026-12-21-strategy-buys-1500-bitcoin-855000-btc-strive-bitmine-456324"
            ]
          ]
        },
        {
          "symbol": "LUNR",
          "name": "Intuitive Machines",
          "kind": "公司",
          "change": "+3.51%",
          "about": "美国太空公司，设计和运营月球着陆器，为 NASA 和商业客户把载荷送上月球。",
          "why": "没有查到公司自身的消息，太空和国防股整体走强：Rocket Lab 完成 2.66 亿美元太空军合同的首次发射，日本又批准大幅增加防卫预算。它延续了周五的涨势。",
          "sources": [
            [
              "Benzinga",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64343888/intuitive-machines-stock-is-gaining-monday-whats-going-on"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "DJT",
          "name": "特朗普媒体",
          "kind": "公司",
          "change": "−9.70%",
          "about": "特朗普媒体科技集团，运营社交平台 Truth Social 和流媒体 Truth+，12 月 16 日完成和核聚变公司 TAE 的合并。",
          "why": "没有查到当天的新消息，延续合并后的跌势：和 TAE 的全股票合并完成时新发约 2.46 亿股，摊薄老股东，TAE 又在亏损、还需要大量资金。股价收 2.70 美元，盘中低至 2.69 美元。",
          "sources": [
            [
              "FinanceFeeds",
              "https://financefeeds.com/djt-stock-after-the-tae-merger-closed-co-ceos-fusion-and-a-review-of-truth-social/"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/DJT/"
            ]
          ]
        },
        {
          "symbol": "APLD",
          "name": "Applied Digital",
          "kind": "公司",
          "change": "−7.25%",
          "about": "美国 AI 数据中心开发商，在北达科他州等地建设和出租高性能计算园区。",
          "why": "没有查到公司自身的消息。AI 算力和数据中心股当天偏弱：Nebius 被 Cantor 下调评级、跌 6.4%，《金融时报》又报道 Nscale 为 Anthropic 建的数据中心钢架倒塌后停工，可能让市场更担心这类项目的工期和融资。",
          "sources": [
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-applied-digital-nasdaq-apld-stock-falls-63-whats-next-2026-12-21/"
            ],
            [
              "TipRanks",
              "https://www.tipranks.com/news/nbis-crwv-cantor-fitzgerald-downgrades-nebius-calls-coreweave-one-of-its-top-picks-for-2027"
            ],
            [
              "Chip Dispatch（引述《金融时报》）",
              "https://chipdispatch.com/articles/steel-collapse-hits-nscale-s-45-billion-anthropic-build"
            ]
          ]
        },
        {
          "symbol": "ALAB",
          "name": "Astera Labs",
          "kind": "公司",
          "change": "−6.70%",
          "about": "做 AI 数据中心高速连接芯片的公司，帮助处理器、加速卡和内存之间传数据。",
          "why": "没有查到公司自身的消息。报道认为是前几天急涨后的回吐，当天半导体板块整体也偏弱。",
          "sources": [
            [
              "Seeking Alpha",
              "https://seekingalpha.com/news/4685188-astera-labs-retreats-8-giving-back-part-of-recent-four-day-gain"
            ],
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-astera-labs-nasdaq-alab-shares-down-67-should-you-sell-2026-12-21/"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/handel-in-new-york-nasdaq-100-zum-ende-des-montagshandels-mit-gruenem-vorzeichen-16128218"
            ]
          ]
        },
        {
          "symbol": "NBIS",
          "name": "Nebius",
          "kind": "公司",
          "change": "−6.40%",
          "about": "AI 云算力公司，用英伟达 GPU 建数据中心，出租给 AI 企业。",
          "why": "Cantor Fitzgerald 把它从增持降到中性，目标价从 182 美元砍到 125 美元，理由包括新增产能延迟。",
          "sources": [
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-nebius-group-nasdaq-nbis-shares-down-64-after-analyst-downgrade-2026-12-21/"
            ],
            [
              "Investrade 每日市场回顾",
              "https://investrade.com/market-review-december-21-2026/"
            ]
          ]
        },
        {
          "symbol": "CRNC",
          "name": "Cerence",
          "kind": "公司",
          "change": "−4.93%",
          "about": "汽车语音 AI 公司，给车企提供车内语音助手，从 Nuance 分拆而来。",
          "why": "没有查到利空消息。公司当天只宣布前英特尔高管 Christine Boles 加入董事会；股价周四、周五连涨后回落，可能是获利了结。",
          "sources": [
            [
              "Investing.com",
              "https://investing.com/news/company-news/cerence-ai-adds-exintel-executive-christine-boles-to-board-93CH-5098194"
            ],
            [
              "MarketBeat",
              "https://www.marketbeat.com/stocks/NASDAQ/CRNC/"
            ]
          ]
        },
        {
          "symbol": "BITX",
          "name": "两倍做多比特币 ETF",
          "kind": "基金",
          "change": "−4.52%",
          "about": "Volatility Shares 发行的两倍做多比特币 ETF，比特币当天跌 1%，它大约跌 2%。",
          "why": "比特币跌破 4.5 万美元，两倍产品把跌幅放大。上周美国现货比特币 ETF 净流出约 9.02 亿美元，10 年期美债收益率回到 5% 以上，也压制这类资产。",
          "sources": [
            [
              "CoinDesk 实时更新",
              "https://www.coindesk.com/markets/2026/12/21/bitcoin-is-heading-for-its-first-ever-back-to-back-annual-loss"
            ]
          ]
        },
        {
          "symbol": "ANT",
          "name": "Anthropic",
          "kind": "公司",
          "change": "−4.24%",
          "about": "美国 AI 公司，开发 Claude 系列大模型，向企业和个人卖模型调用和订阅。",
          "why": "进入纳指 100 的首日，指数基金的被动买盘大多已在周五收盘完成，周五大涨近 13% 后有人获利了结，盘中一度跌近 12%。《金融时报》还报道，为它建的西弗吉尼亚数据中心本月部分坍塌、工程暂停；1 月 5 日又有最多 3.03 亿股解禁。",
          "sources": [
            [
              "Yahoo Finance",
              "https://finance.yahoo.com/technology/article/anthropic-stock-sinks-4-on-its-first-day-in-the-nasdaq-100-214358443.html"
            ],
            [
              "Chip Dispatch 收盘报道",
              "https://chipdispatch.com/articles/anthropic-slips-4-2-in-nasdaq-100-debut-as-chip-equipment-names-fall"
            ]
          ]
        },
        {
          "symbol": "BITU",
          "name": "两倍做多比特币 ETF（ProShares）",
          "kind": "基金",
          "change": "−4.16%",
          "about": "ProShares 发行的两倍做多比特币 ETF，比特币当天跌 1%，它大约跌 2%。",
          "why": "和 BITX 同一原因：比特币跌破 4.5 万美元，现货 ETF 资金流出，两倍产品放大跌幅。",
          "sources": [
            [
              "CoinDesk 实时更新",
              "https://www.coindesk.com/markets/2026/12/21/bitcoin-is-heading-for-its-first-ever-back-to-back-annual-loss"
            ]
          ]
        }
      ]
    },
    {
      "id": "us",
      "title": "美股 · 标普 500",
      "universe": "标普 500 成分股",
      "session": "2026-12-21",
      "sessionLabel": "美东周一收盘，即布里斯班周二早上",
      "index": "标普 500 当天 +0.66%（收 7,349.16）",
      "summary": "AI 分析：标普 500 连涨第四天，领涨的是汽车、软件和核电股，零售和必需消费品垫底。半导体与 AI 板块内部分化：国会通过收紧对华芯片出口的法案，科磊、应用材料、泛林跌 3%–4%，费城半导体指数跌 0.67%，但英伟达微涨、博通涨约 2%。AI 用电需求仍是主线，Vistra 因亚马逊的核电合作涨超 6%。",
      "source": "aktiencheck 标普 500 当日分析；Alpha Vantage 收盘行情核对",
      "url": "https://aktiencheck.de/en/artikel/sp-500-analyse-des-tages-21-12-2026",
      "gainers": [
        {
          "symbol": "CSGP",
          "name": "CoStar Group",
          "kind": "公司",
          "change": "+8.77%",
          "about": "美国房地产数据和在线平台公司，经营商业地产数据库和 Apartments.com 租房网站。",
          "why": "公司发布公寓市场展望，预计 2027 年美国多户住宅继续复苏、新增供应减少，买盘随之推高股价。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9266316/csgp-stock-jumps-7-on-multifamily-recovery-outlook"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/en/artikel/sp-500-analyse-des-tages-21-12-2026"
            ]
          ]
        },
        {
          "symbol": "GM",
          "name": "通用汽车",
          "kind": "公司",
          "change": "+7.44%",
          "about": "美国最大的汽车制造商之一，旗下有雪佛兰、凯迪拉克、GMC 等品牌。",
          "why": "几件利好叠加：高盛预计 2027 年全球车企利润增长约 20%，汇丰把它从持有上调到买入、目标价从 75 美元升到 105 美元；当天又是它进入纳指 100 的第一天，指数基金需要配置。国会通过的法案还限制中国相关车辆进入美国市场，福特同步大涨。",
          "sources": [
            [
              "Benzinga",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64357589/gm-stock-jumps-on-goldmans-auto-profit-call-and-nasdaq-100-debut-whats-going-on"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/en/artikel/sp-500-analyse-des-tages-21-12-2026"
            ]
          ]
        },
        {
          "symbol": "VST",
          "name": "Vistra 维斯特拉",
          "kind": "公司",
          "change": "+6.46%",
          "about": "美国大型电力公司，拥有核电、天然气和储能电站，是 AI 数据中心用电的主要受益股。",
          "why": "和亚马逊签下 20 年合同，出售宾州 Beaver Valley 核电站的电力；亚马逊还出资做前期研究，考虑在当地建 12 座 X-Energy 小型堆、最多新增 960 兆瓦。新堆仍要看可行性、审批和成本。",
          "sources": [
            [
              "Yahoo Finance",
              "https://finance.yahoo.com/markets/stocks/article/amazons-nuclear-deal-lights-up-vistra-and-x-energy-stocks-211624283.html"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/en/artikel/sp-500-analyse-des-tages-21-12-2026"
            ]
          ]
        },
        {
          "symbol": "TWLO",
          "name": "Twilio",
          "kind": "公司",
          "change": "+5.58%",
          "about": "云通信软件公司，让企业用接口发短信、打电话和做客户互动。",
          "why": "没有查到公司自身的消息。当天软件和互联网股气氛好，资金从芯片设备股转出，它收回了周五约 4.7% 的跌幅。",
          "sources": [
            [
              "aktiencheck Twilio",
              "https://aktiencheck.de/en/artikel/warum-steigt-twilio-aktie-heute-21-dezember-2026"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/en/artikel/sp-500-analyse-des-tages-21-12-2026"
            ]
          ]
        },
        {
          "symbol": "F",
          "name": "福特汽车",
          "kind": "公司",
          "change": "+5.40%",
          "about": "美国第二大传统车企，主力是 F-150 皮卡、SUV 和商用车。",
          "why": "没有查到公司自身的重大消息，主要跟随汽车板块：高盛预计 2027 年全球车企利润增长约 20%，通用汽车同日涨 7.4%。",
          "sources": [
            [
              "FX Leaders",
              "https://www.fxleaders.com/news/2026/12/21/gm-and-ford-stock-soar-on-tariff-policy-and-goldman-sachs-20-auto-profit-growth-forecast/"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/en/artikel/sp-500-analyse-des-tages-21-12-2026"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "HAS",
          "name": "孩之宝",
          "kind": "公司",
          "change": "-6.50%",
          "about": "美国玩具和游戏公司，旗下有变形金刚、大富翁和《万智牌》。",
          "why": "当天没有公司新消息，延续周五的下跌：Seaport Global 把它从买入降到中性，担心《万智牌》增长放慢。两个交易日合计跌近 9%，消费股整体也弱。",
          "sources": [
            [
              "aktiencheck 孩之宝",
              "https://aktiencheck.de/en/artikel/warum-faellt-hasbro-aktie-heute-21-dezember-2026"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/en/artikel/sp-500-analyse-des-tages-21-12-2026"
            ]
          ]
        },
        {
          "symbol": "CHTR",
          "name": "Charter 通讯",
          "kind": "公司",
          "change": "-4.89%",
          "about": "美国大型有线电视和宽带公司，品牌是 Spectrum。",
          "why": "没有查到公司的利空消息。周五刚涨 6.2%，报道认为是获利了结；花旗当天维持买入、把目标价从 150 美元升到 212 美元也没挡住卖压，市场仍担心高负债和宽带客户流失。",
          "sources": [
            [
              "aktiencheck Charter",
              "https://aktiencheck.de/en/artikel/warum-faellt-charter-communications-aktie-heute-21-dezember-2026"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/en/artikel/sp-500-analyse-des-tages-21-12-2026"
            ]
          ]
        },
        {
          "symbol": "TGT",
          "name": "塔吉特",
          "kind": "公司",
          "change": "-4.58%",
          "about": "美国大型连锁百货超市，卖日用品、服装、家居和食品。",
          "why": "没有查到公司自身的消息。零售股当天普遍下跌（百思买、Ulta、Dollar Tree 都跌约 4%），资金偏向科技和汽车；高盛 12 月 10 日刚把它降到卖出，情绪一直偏弱。",
          "sources": [
            [
              "aktiencheck 塔吉特",
              "https://aktiencheck.de/en/artikel/warum-faellt-target-aktie-heute-21-dezember-2026"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/en/artikel/sp-500-analyse-des-tages-21-12-2026"
            ]
          ]
        },
        {
          "symbol": "CLX",
          "name": "高乐氏",
          "kind": "公司",
          "change": "-4.32%",
          "about": "美国家用清洁和日用品公司，主打 Clorox 漂白水和清洁剂。",
          "why": "没有查到公司自身的消息。必需消费品是当天最弱的板块，对应 ETF 跌约 2.1%，资金从防御股转向科技和汽车。",
          "sources": [
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-spy-rises-communication-services-lead-staples-slide-2026-12-21"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/en/artikel/sp-500-analyse-des-tages-21-12-2026"
            ]
          ]
        },
        {
          "symbol": "BBY",
          "name": "百思买",
          "kind": "公司",
          "change": "-4.21%",
          "about": "美国最大的消费电子连锁零售商。",
          "why": "没有查到公司自身的消息，跟随零售板块下跌；市场可能在担心假日季消费，周二将公布消费者信心指数。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/en/artikel/sp-500-analyse-des-tages-21-12-2026"
            ]
          ]
        }
      ]
    },
    {
      "id": "ndx",
      "title": "美股 · 纳斯达克 100",
      "universe": "纳斯达克 100 成分股",
      "session": "2026-12-21",
      "sessionLabel": "美东周一收盘，即布里斯班周二早上",
      "index": "纳斯达克 100 当天 +0.26%（收 27,897.92）",
      "summary": "AI 分析：纳指 100 年度调整后的第一天，下午一度转跌，最后小涨 0.26%。跌幅榜全是半导体与 AI：Astera Labs 和 Nebius 跌超 6%，新成员 Anthropic 跌 4.24%，芯片设备股受对华出口法案拖累；大型科技股和软件股上涨把指数托住。另一个新成员通用汽车领涨。",
      "source": "finanzen.net 纳指 100 收盘",
      "url": "https://www.finanzen.net/nachricht/aktien/handel-in-new-york-nasdaq-100-zum-ende-des-montagshandels-mit-gruenem-vorzeichen-16128218",
      "gainers": [
        {
          "symbol": "GM",
          "name": "通用汽车",
          "kind": "公司",
          "change": "+7.44%",
          "about": "美国最大的汽车制造商之一，旗下有雪佛兰、凯迪拉克、GMC 等品牌。",
          "why": "几件利好叠加：高盛预计 2027 年全球车企利润增长约 20%，汇丰把它从持有上调到买入、目标价从 75 美元升到 105 美元；当天又是它进入纳指 100 的第一天，指数基金需要配置。国会通过的法案还限制中国相关车辆进入美国市场，福特同步大涨。",
          "sources": [
            [
              "Benzinga",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64357589/gm-stock-jumps-on-goldmans-auto-profit-call-and-nasdaq-100-debut-whats-going-on"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/en/artikel/sp-500-analyse-des-tages-21-12-2026"
            ]
          ]
        },
        {
          "symbol": "SHOP",
          "name": "Shopify",
          "kind": "公司",
          "change": "+4.79%",
          "about": "加拿大电商软件公司，帮商家开网店、收款和管理订单。",
          "why": "没有单一明确的原因。软件股整体反弹，公司当天还推出 AI 应用 Shell；商家在黑五到网络星期一的销售额达 181 亿美元、同比增 24%，也支撑情绪。",
          "sources": [
            [
              "aktiencheck Shopify",
              "https://aktiencheck.de/en/artikel/warum-steigt-shopify-aktie-heute-21-dezember-2026"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/handel-in-new-york-nasdaq-100-zum-ende-des-montagshandels-mit-gruenem-vorzeichen-16128218"
            ]
          ]
        },
        {
          "symbol": "CPRT",
          "name": "Copart",
          "kind": "公司",
          "change": "+3.47%",
          "about": "美国在线汽车拍卖公司，主要处理保险公司的事故车和二手车。",
          "why": "公司周五晚间公布新融资：17.5 亿美元无抵押贷款，并把信用额度增加 5 亿到 17.5 亿美元，用于一般用途。报道没有找到其他原因。",
          "sources": [
            [
              "aktiencheck Copart",
              "https://aktiencheck.de/en/artikel/warum-steigt-copart-aktie-heute-21-dezember-2026"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/handel-in-new-york-nasdaq-100-zum-ende-des-montagshandels-mit-gruenem-vorzeichen-16128218"
            ]
          ]
        },
        {
          "symbol": "ISRG",
          "name": "直觉外科",
          "kind": "公司",
          "change": "+2.97%",
          "about": "手术机器人龙头，卖达芬奇手术系统和配套耗材。",
          "why": "没有查到公司自身的消息，也没有查到明确的板块原因，当天大盘整体上涨。",
          "sources": [
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/handel-in-new-york-nasdaq-100-zum-ende-des-montagshandels-mit-gruenem-vorzeichen-16128218"
            ]
          ]
        },
        {
          "symbol": "FTNT",
          "name": "飞塔",
          "kind": "公司",
          "change": "+2.80%",
          "about": "网络安全公司，主要卖防火墙设备和安全订阅服务。",
          "why": "TD Cowen 维持买入，并把目标价从 190 美元上调到 225 美元；网络安全股当天整体偏强，延续上周涨势。",
          "sources": [
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-fortinet-nasdaq-ftnt-shares-up-28-on-analyst-upgrade-2026-12-21/"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/handel-in-new-york-nasdaq-100-zum-ende-des-montagshandels-mit-gruenem-vorzeichen-16128218"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "ALAB",
          "name": "Astera Labs",
          "kind": "公司",
          "change": "-6.70%",
          "about": "做 AI 数据中心高速连接芯片的公司，帮助处理器、加速卡和内存之间传数据。",
          "why": "没有查到公司自身的消息。报道认为是前几天急涨后的回吐，当天半导体板块整体也偏弱。",
          "sources": [
            [
              "Seeking Alpha",
              "https://seekingalpha.com/news/4685188-astera-labs-retreats-8-giving-back-part-of-recent-four-day-gain"
            ],
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-astera-labs-nasdaq-alab-shares-down-67-should-you-sell-2026-12-21/"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/handel-in-new-york-nasdaq-100-zum-ende-des-montagshandels-mit-gruenem-vorzeichen-16128218"
            ]
          ]
        },
        {
          "symbol": "NBIS",
          "name": "Nebius",
          "kind": "公司",
          "change": "-6.40%",
          "about": "AI 云算力公司，用英伟达 GPU 建数据中心，出租给 AI 企业。",
          "why": "Cantor Fitzgerald 把它从增持降到中性，目标价从 182 美元砍到 125 美元，理由包括新增产能延迟。",
          "sources": [
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-nebius-group-nasdaq-nbis-shares-down-64-after-analyst-downgrade-2026-12-21/"
            ],
            [
              "Investrade 每日市场回顾",
              "https://investrade.com/market-review-december-21-2026/"
            ]
          ]
        },
        {
          "symbol": "ANT",
          "name": "Anthropic",
          "kind": "公司",
          "change": "-4.24%",
          "about": "美国 AI 公司，开发 Claude 系列大模型，向企业和个人卖模型调用和订阅。",
          "why": "进入纳指 100 的首日，指数基金的被动买盘大多已在周五收盘完成，周五大涨近 13% 后有人获利了结，盘中一度跌近 12%。《金融时报》还报道，为它建的西弗吉尼亚数据中心本月部分坍塌、工程暂停；1 月 5 日又有最多 3.03 亿股解禁。",
          "sources": [
            [
              "Yahoo Finance",
              "https://finance.yahoo.com/technology/article/anthropic-stock-sinks-4-on-its-first-day-in-the-nasdaq-100-214358443.html"
            ],
            [
              "Chip Dispatch 收盘报道",
              "https://chipdispatch.com/articles/anthropic-slips-4-2-in-nasdaq-100-debut-as-chip-equipment-names-fall"
            ]
          ]
        },
        {
          "symbol": "KLAC",
          "name": "科磊",
          "kind": "公司",
          "change": "-3.78%",
          "about": "芯片制造检测和量测设备龙头，客户是台积电、三星等晶圆厂。",
          "why": "国会通过收紧对华出口的法案，其中 MATCH 法案限制向中国卖关键芯片制造设备。科磊约三分之一收入来自中国，盘中一度跌约 6%，收盘收窄。",
          "sources": [
            [
              "Yahoo Finance",
              "https://finance.yahoo.com/markets/stocks/articles/kla-sinks-6-senate-passes-165044367.html"
            ],
            [
              "Axios：众议院通过芯片出口管制",
              "https://www.axios.com/2026/12/21/house-passes-chip-export-controls-ai-nvidia"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/en/artikel/sp-500-analyse-des-tages-21-12-2026"
            ]
          ]
        },
        {
          "symbol": "AMAT",
          "name": "应用材料",
          "kind": "公司",
          "change": "-3.20%",
          "about": "全球最大的芯片制造设备公司之一，做沉积、刻蚀等设备。",
          "why": "和科磊同一原因：对华芯片和设备出口法案在众议院以 331 比 0 通过。公司约四分之一收入来自中国，法案还需总统签署。",
          "sources": [
            [
              "Axios：众议院通过芯片出口管制",
              "https://www.axios.com/2026/12/21/house-passes-chip-export-controls-ai-nvidia"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/en/artikel/sp-500-analyse-des-tages-21-12-2026"
            ]
          ]
        }
      ]
    }
  ]
};
// 有往日记录的美股交易日，最新的在前。内容在 market-history.js，点开往日时才读取。
export const historyDays = ["2026-12-21","2026-12-18","2026-12-17","2026-12-16","2026-12-15","2026-12-14","2026-12-11","2026-12-10","2026-12-09","2026-12-08","2026-12-07","2026-12-04"];
