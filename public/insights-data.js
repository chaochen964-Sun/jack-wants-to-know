// 由 scripts/build-content.mjs 根据 content/ 生成，请勿直接修改。改 content/ 后运行 npm run content。
export const overview = {
  "asOf": "2026-12-17",
  "note": "每个美股交易日收盘后更新的快照，不是实时行情。数值来自公开报道，不同数据源可能有小差异；需要精确数字请点「核对」看原始来源。",
  "groups": [
    {
      "id": "equities",
      "title": "股市",
      "items": [
        {
          "name": "标普 500",
          "value": "7,196.60",
          "change": "+3.19%",
          "asOf": "2026-12-17",
          "why": "涨约 222.5 点，今年第二大单日涨幅（仅次于 11 月 23 日），但仍比 10 月 6 日的纪录高点低约 8%。商务部长卢特尼克在参议院作证时说英伟达芯片「不太可能」直接流入中国，彭博又报道 Anthropic 在谈约 170 亿美元贷款购买英伟达芯片，芯片股带头狂涨；所有板块 ETF 都上涨，科技涨约 5.7%。等权重标普只涨约 1.7%，涨幅集中在大型科技股。",
          "source": "The Company Chronicle 收盘报道；aktiencheck 标普 500 当日分析",
          "url": "https://thecompanychronicle.com/story/stocks-close-sp500-up-3-2-percent-nasdaq-4-1-percent-chips-december-17-2026"
        },
        {
          "name": "纳斯达克综合指数",
          "value": "24,420.18",
          "change": "+4.14%",
          "asOf": "2026-12-17",
          "why": "涨约 972 点。英伟达涨 11.75% 到 137.77 美元、AMD 涨 11.6%、Arm 涨 12.8%、Astera Labs 涨 14.7%；纳指 100 涨 4.39% 到 27,406.29，市值一天增加超过 1.5 万亿美元，但仍比历史高点低 12% 以上。",
          "source": "The Company Chronicle 收盘报道；finanzen.at 纳指 100 收盘；Yahoo Finance",
          "url": "https://finance.yahoo.com/markets/stocks/articles/tech-stocks-gain-1-5-185011319.html"
        },
        {
          "name": "道琼斯工业指数",
          "value": "48,973.79",
          "change": "+2.21%",
          "asOf": "2026-12-17",
          "why": "涨约 1,058 点。除了科技股，摩根大通、美国银行和卡特彼勒也涨 3%–5%；每周初请失业金 18.1 万人，劳动力市场仍稳。三大指数都回到今年上涨。",
          "source": "The Company Chronicle 收盘报道；Investrade 每日市场回顾",
          "url": "https://thecompanychronicle.com/story/stocks-close-sp500-up-3-2-percent-nasdaq-4-1-percent-chips-december-17-2026"
        },
        {
          "name": "费城半导体指数 SOX",
          "value": "约 10,180（按前一天收盘 9,369.93 和当天涨幅推算）",
          "change": "+8.65%",
          "asOf": "2026-12-17",
          "why": "连续第二天大涨（周三 +5.99%）。卢特尼克听证没有拿出英伟达违规的「确凿证据」，Anthropic 大笔采购英伟达芯片的报道，加上美光收盘后发财报前存储股抢跑，希捷、Monolithic Power、Marvell 都涨超 11%。",
          "source": "The Company Chronicle 收盘报道；Yahoo Finance",
          "url": "https://thecompanychronicle.com/story/stocks-close-sp500-up-3-2-percent-nasdaq-4-1-percent-chips-december-17-2026"
        }
      ]
    },
    {
      "id": "rates",
      "title": "利率",
      "items": [
        {
          "name": "美国 10 年期国债收益率",
          "value": "约 4.97%",
          "change": "约 +7.6 个基点",
          "asOf": "2026-12-17",
          "why": "欧洲央行当天加息 25 个基点到 2.75% 并表示可能继续收紧，英国央行以 5 比 4 维持 4%，全球利率偏紧；油价大涨也推高通胀预期。美国数据好坏参半：初请失业金 18.1 万人，费城联储制造业指数只有 2.3（预期 12），新屋开工和建筑许可下滑。",
          "source": "Investrade 每日市场回顾；The Company Chronicle",
          "url": "https://investrade.com/market-review-december-17-2026/"
        }
      ]
    },
    {
      "id": "fx",
      "title": "汇率",
      "items": [
        {
          "name": "澳元兑美元 AUD/USD",
          "value": "约 0.645",
          "change": "约 +1%",
          "asOf": "2026-12-17",
          "why": "美元指数从 21 个月高点回落约 0.5% 到约 106.1，风险偏好回升；澳洲 11 月失业率意外降到 4.8%（预期 4.9%），但全职岗位减少约 4.2 万个。（Alpha Vantage 美东收盘后报价，前一天约 0.638）",
          "source": "Alpha Vantage 汇率；FinScans 外汇报道",
          "url": "https://finscans.com/news/2026/12/17/audusd-rebounds-above-06400-as-bbh-calls-recent-losses"
        }
      ]
    },
    {
      "id": "commodities",
      "title": "大宗商品",
      "items": [
        {
          "name": "布伦特原油",
          "value": "约 87.5–89.7 美元/桶",
          "change": "约 +1.5% 至 +4.0%",
          "asOf": "2026-12-17",
          "why": "曼德海峡附近又有油轮受损，中东航运风险推高油价；美国 WTI 原油收约 80.6–81.5 美元，涨约 3%–4%。不同报道引用的合约不同，所以写区间。",
          "source": "The Company Chronicle；Investrade 每日市场回顾",
          "url": "https://investrade.com/market-review-december-17-2026/"
        },
        {
          "name": "黄金",
          "value": "约 3,720–3,735 美元/盎司",
          "change": "约 +2.2% 至 +2.6%",
          "asOf": "2026-12-17",
          "why": "美元从 21 个月高点回落，金价反弹（2 月期货收 3,734.60 美元、涨 2.63%）；白银涨约 4.7%。",
          "source": "Investrade 每日市场回顾；The Company Chronicle",
          "url": "https://investrade.com/market-review-december-17-2026/"
        }
      ]
    },
    {
      "id": "crypto",
      "title": "加密货币",
      "items": [
        {
          "name": "比特币 BTC",
          "value": "约 45,600 美元",
          "change": "约 +3.8%（24 小时）",
          "asOf": "2026-12-17",
          "why": "跟着美股科技股反弹，主要是空头回补：现货比特币 ETF 周三仍净流出约 2.8 亿美元（连续第五天），12 月 10 日以来累计流出约 10.6 亿美元，所以反弹基础不算稳。",
          "source": "CoinGecko；Invezz",
          "url": "https://invezz.com/news/2026/12/17/bitcoin-price-today-rebounds-highest-since-tuesday-despite-etf-outflows/"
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
      "date": "2026-12-11",
      "brisbane": "时间未公布（美东 12 月 10 日）",
      "title": "黄仁勋出席众议院情报委员会闭门听证",
      "kind": "个股",
      "why": "已出席（美东 12 月 10 日），闭门听证，这是他一周内第三次到国会。英伟达当天跌约 5.5%。",
      "source": "NewsMax（路透社）收盘报道",
      "url": "https://app.bigdata.com/documents/E076463C0137BFCCABE4F12000F08737",
      "confirmed": true,
      "tickers": [
        "NVDA"
      ]
    },
    {
      "date": "2026-12-11",
      "brisbane": "早上（美东周四收盘后）",
      "title": "好市多（Costco）发布季度财报",
      "kind": "财报",
      "why": "已公布：第一财季每股收益 5.66 美元（含关税退款带来的 0.26 美元），营收高于预期，可比销售增长 11%；盘后股价小涨约 1%。",
      "source": "Barchart 收盘报道里的财报日程（经 Bigdata.com）",
      "url": "https://app.bigdata.com/documents/6D4DD275B4845A19B5CB7CE427C04F37",
      "confirmed": true,
      "tickers": [
        "COST"
      ]
    },
    {
      "date": "2026-12-12",
      "brisbane": "下午 3:01（美东周六 0:01）",
      "title": "美国政府临时拨款到期（已避免停摆）",
      "kind": "政策",
      "why": "已解决：参议院 12 月 11 日（美东）以 85 比 14 通过众议院版本临时拨款，大部分政府部门资金延长到 2027 年 3 月 19 日，退伍军人、军事建设和国会经费到 2027 年 9 月底，送总统签署。下一个停摆风险点是 3 月 19 日。",
      "source": "Express Gazette",
      "url": "https://www.express-gazette.com/us-politics/senate-passes-stopgap-spending-bill-averting-government-shutdown-271444",
      "confirmed": true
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
      "why": "已公布：第一财季营收 636.1 亿美元，同比增 366%，调整后每股收益 39.93 美元，都高于预期；本季营收指引约 680 亿美元，也略高于预期。但股价正常交易时段已涨约 7%，盘后反而跌约 4%–6%。",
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
      "why": "已公布：第二财季营收 110.2 亿美元，同比降 11%，每股收益 0.37 美元，都低于预期；大中华区营收降 29%。维持全年指引，盘后跌约 2%。",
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
      "why": "加入 Anthropic、通用汽车、希尔顿、金佰利和 Medline，移出 CoreWeave、微芯科技、DexCom、Alnylam 和 Old Dominion。QQQ 等指数基金通常在生效前最后一个交易日（美东 12 月 18 日周五）收盘时调仓，相关股票成交可能放大。",
      "source": "StockTitan 纳指 100 调整整理",
      "url": "https://www.stocktitan.net/articles/nasdaq-100-reconstitution-december-2026-stocks-added-removed",
      "confirmed": true,
      "tickers": [
        "ANT",
        "CRWV"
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
      "id": "us",
      "title": "美股 · 标普 500",
      "universe": "标普 500 成分股",
      "session": "2026-12-17",
      "sessionLabel": "美东周四收盘，即布里斯班周五早上",
      "index": "标普 500 当天 +3.19%",
      "summary": "AI 分析：标普 500 大涨 3.19%，今年第二好的一天，几乎全是芯片和 AI 股的功劳：卢特尼克听证没给英伟达带来新麻烦，Anthropic 大单采购英伟达芯片的报道又缓解了 AI 投资回报的担心，费城半导体指数暴涨 8.65%。涨幅前十里九只是半导体、存储、光通信和 AI 基础设施，唯一例外是申请银行牌照的 Robinhood。跌幅榜是财报失望的个股：莱纳房屋、埃森哲，以及前一天刚大涨过的 TKO、Fair Isaac。美光收盘后财报超预期，但盘后仍跌约 4%–6%。（涨跌幅用 aktiencheck 收盘分析，部分用 Alpha Vantage 收盘行情核对。）",
      "source": "aktiencheck 标普 500 当日分析；Alpha Vantage 收盘行情核对",
      "url": "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-17",
      "gainers": [
        {
          "symbol": "HOOD",
          "name": "Robinhood",
          "kind": "公司",
          "change": "+12.12%",
          "about": "美国网上券商，做零佣金股票、期权和加密货币交易。",
          "why": "向美国货币监理署（OCC）申请全国性信托银行牌照，用来扩大加密货币托管业务（托管客户资产约 379 亿美元），市场看好它向银行业务扩张；加密股和风险偏好一起回升，Coinbase 也涨约 7%。没有新的业绩或指引。",
          "sources": [
            [
              "Zacks",
              "https://www.zacks.com/stock/news/3046835/robinhood-seeks-bank-charter-can-it-gain-an-edge-over-coin-ibkr"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-17"
            ]
          ]
        },
        {
          "symbol": "NVDA",
          "name": "英伟达 NVIDIA",
          "kind": "公司",
          "change": "+11.75%",
          "about": "全球最大的 AI 芯片（GPU）公司，数据中心算力的核心供应商。",
          "why": "卢特尼克在参议院银行委员会作证时说，商务部认为英伟达芯片「不太可能」直接流入中国，市场认为这对英伟达是解压；彭博又报道 Anthropic 在谈约 170 亿美元贷款买英伟达芯片，AI 算力需求担忧缓解。市值一天增加约 3,500 亿美元，但仍比 10 月 6 日高点低 40% 以上。",
          "sources": [
            [
              "Yahoo Finance",
              "https://finance.yahoo.com/markets/stocks/articles/tech-stocks-gain-1-5-185011319.html"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-17"
            ]
          ]
        },
        {
          "symbol": "AMD",
          "name": "超威半导体 AMD",
          "kind": "公司",
          "change": "+11.60%",
          "about": "做 CPU 和 AI GPU 的芯片公司，是英伟达在 AI 加速器上的主要对手。",
          "why": "没有查到公司自身的消息。跟着英伟达一起涨：对华出口前景改善，加上 AI 数据中心大额支出的报道带动整个 AI 芯片板块。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-17"
            ],
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/handel-in-new-york-nasdaq-100-verbucht-schlussendlich-kraftige-zuschlage-1036846405"
            ]
          ]
        },
        {
          "symbol": "MPWR",
          "name": "芯源系统 Monolithic Power",
          "kind": "公司",
          "change": "+11.38%",
          "about": "做电源管理芯片，给 AI 服务器和 GPU 供电模块是重要业务。",
          "why": "没有查到公司自身的消息。和 AMD 同样的原因：AI 芯片板块全面反弹，AI 服务器供电需求预期回暖。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-17"
            ],
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/handel-in-new-york-nasdaq-100-verbucht-schlussendlich-kraftige-zuschlage-1036846405"
            ]
          ]
        },
        {
          "symbol": "STX",
          "name": "希捷科技 Seagate",
          "kind": "公司",
          "change": "+11.14%",
          "about": "全球最大的硬盘厂商之一，AI 数据中心存储需求的主要受益者。",
          "why": "美光收盘后发财报前，投资人押注内存和存储需求继续强劲，存储股集体大涨，西部数据也涨约 9.2%。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-17"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "LEN",
          "name": "莱纳房屋 Lennar",
          "kind": "公司",
          "change": "−5.49%",
          "about": "美国最大的住宅建筑商之一。",
          "why": "周三收盘后公布第四季度业绩：调整后每股收益 0.79 美元，远低于预期的 1.41 美元；新订单减少 20%，房屋销售毛利率只有 12.2%，下季度指引约 11%。高房贷利率（30 年期约 7.15%）继续压着买房需求。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-17"
            ],
            [
              "Investrade 每日市场回顾",
              "https://investrade.com/market-review-december-17-2026/"
            ]
          ]
        },
        {
          "symbol": "TKO",
          "name": "TKO 集团",
          "kind": "公司",
          "change": "−4.91%",
          "about": "拥有 UFC 综合格斗和 WWE 摔角的体育娱乐公司。",
          "why": "Seaport Global 周三把评级从买入下调到中性，说股价已到 214 美元目标价、估值约 60 倍市盈率；内部人按预先计划卖股也有压力。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-17"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-nvidia-leads-tech-rally-2026-12-17"
            ]
          ]
        },
        {
          "symbol": "FICO",
          "name": "Fair Isaac",
          "kind": "公司",
          "change": "−3.78%",
          "about": "做 FICO 信用评分的公司，美国房贷和信用卡审批的主要依据。",
          "why": "没有查到公司自身的消息。周三刚在长期下跌后反弹约 8%，当天回吐；今年以来股价已经腰斩，资金从防御和高估值股转向芯片股。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-17"
            ]
          ]
        },
        {
          "symbol": "ACN",
          "name": "埃森哲 Accenture",
          "kind": "公司",
          "change": "−3.15%",
          "about": "全球最大的 IT 咨询和外包服务公司之一。",
          "why": "早上公布第一财季业绩，营收增 4% 到 194.4 亿美元，盘前一度涨超 6%，但把 2027 财年每股收益指引下调到 14.11–14.53 美元（公司说是汇率原因），开盘后转跌。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-17"
            ],
            [
              "Investrade 每日市场回顾",
              "https://investrade.com/market-review-december-17-2026/"
            ]
          ]
        },
        {
          "symbol": "CMG",
          "name": "Chipotle",
          "kind": "公司",
          "change": "−2.45%",
          "about": "美国快餐连锁墨西哥卷饼品牌。",
          "why": "彭博报道公司要在约 2,000 家餐厅更换烤炉，成本约 2 亿美元；市场担心增加开支压利润。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-17"
            ]
          ]
        }
      ]
    },
    {
      "id": "ndx",
      "title": "美股 · 纳斯达克 100",
      "universe": "纳斯达克 100 成分股",
      "session": "2026-12-17",
      "sessionLabel": "美东周四收盘，即布里斯班周五早上",
      "index": "纳斯达克 100 当天 +4.39%（收 27,406.29）",
      "summary": "AI 分析：纳指 100 大涨 4.39%，101 只成分股有 92 只上涨，市值一天增加超过 1.5 万亿美元。涨幅前五全是 AI 芯片：Astera Labs、Arm、英伟达、AMD 和芯源系统都涨超 11%，因为卢特尼克的听证被看成对英伟达的解压，Anthropic 又被报道要贷款约 170 亿美元买英伟达芯片。跌的只有少数几只，而且跌幅都不到 2.5%，主要是资金从非科技股和前期涨多的股票流向芯片。",
      "source": "finanzen.at 纳指 100 收盘；aktiencheck 纳指 100 当日",
      "url": "https://www.finanzen.at/nachrichten/aktien/handel-in-new-york-nasdaq-100-verbucht-schlussendlich-kraftige-zuschlage-1036846405",
      "gainers": [
        {
          "symbol": "ALAB",
          "name": "Astera Labs",
          "kind": "公司",
          "change": "+14.66%",
          "about": "做 AI 服务器里的高速互连芯片（PCIe/CXL 重定时器、交换芯片），让 GPU 之间和 GPU 与 CPU 之间传数据更快。",
          "why": "彭博报道 Anthropic 在和贷款方谈约 170 亿美元贷款买英伟达处理器，这会是英伟达 5,000 亿美元融资计划下的第一笔；AI 互连芯片跟着大涨，涨幅居纳指 100 之首。",
          "sources": [
            [
              "Unusual Whales",
              "https://unusualwhales.com/news/astera-labs-stock-jumps-anthropic-nvidia-chip-loan-talks-2026-12-17"
            ],
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/handel-in-new-york-nasdaq-100-verbucht-schlussendlich-kraftige-zuschlage-1036846405"
            ]
          ]
        },
        {
          "symbol": "ARM",
          "name": "Arm 控股",
          "kind": "公司",
          "change": "+12.77%",
          "about": "英国芯片架构授权公司，手机芯片和越来越多数据中心 CPU 都用它的设计。",
          "why": "Arm 宣布和 Anthropic 合作制定「模型硬件标准」，让 AI 智能体可以安全地操作实体设备，Arm 贡献 Device Connect 技术；再加上芯片板块全面反弹。",
          "sources": [
            [
              "Around Prague（Arm 涨幅分析）",
              "https://aroundprague.cz/en/news/us/why-is-arm-stock-up-today-shares-jump-10-67-to-189-01-as-an-anthropic-deal-and"
            ],
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/handel-in-new-york-nasdaq-100-verbucht-schlussendlich-kraftige-zuschlage-1036846405"
            ]
          ]
        },
        {
          "symbol": "NVDA",
          "name": "英伟达 NVIDIA",
          "kind": "公司",
          "change": "+11.75%",
          "about": "全球最大的 AI 芯片（GPU）公司，数据中心算力的核心供应商。",
          "why": "卢特尼克在参议院银行委员会作证时说，商务部认为英伟达芯片「不太可能」直接流入中国，市场认为这对英伟达是解压；彭博又报道 Anthropic 在谈约 170 亿美元贷款买英伟达芯片，AI 算力需求担忧缓解。收 137.77 美元。",
          "sources": [
            [
              "Yahoo Finance",
              "https://finance.yahoo.com/markets/stocks/articles/tech-stocks-gain-1-5-185011319.html"
            ],
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/handel-in-new-york-nasdaq-100-verbucht-schlussendlich-kraftige-zuschlage-1036846405"
            ]
          ]
        },
        {
          "symbol": "AMD",
          "name": "超威半导体 AMD",
          "kind": "公司",
          "change": "+11.60%",
          "about": "做 CPU 和 AI GPU 的芯片公司，是英伟达在 AI 加速器上的主要对手。",
          "why": "没有查到公司自身的消息。跟着英伟达一起涨：对华出口和 AI 数据中心需求的担心同时缓解，收 507.18 美元。",
          "sources": [
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/handel-in-new-york-nasdaq-100-verbucht-schlussendlich-kraftige-zuschlage-1036846405"
            ],
            [
              "aktiencheck 纳指 100 当日",
              "https://aktiencheck.de/artikel/nasdaq-100-aktuell-17-12-2026"
            ]
          ]
        },
        {
          "symbol": "MPWR",
          "name": "芯源系统 Monolithic Power",
          "kind": "公司",
          "change": "+11.38%",
          "about": "做电源管理芯片，给 AI 服务器和 GPU 供电模块是重要业务。",
          "why": "没有查到公司自身的消息。AI 芯片板块全面反弹，收 1,539.97 美元。",
          "sources": [
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/handel-in-new-york-nasdaq-100-verbucht-schlussendlich-kraftige-zuschlage-1036846405"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "FER",
          "name": "法罗里奥 Ferrovial",
          "kind": "公司",
          "change": "−2.48%",
          "about": "西班牙基建公司，经营机场、收费公路和建筑业务，在纳斯达克上市。",
          "why": "纽约肯尼迪机场新航站楼项目计提减值，拖累股价。",
          "sources": [
            [
              "aktiencheck 纳指 100 当日",
              "https://aktiencheck.de/artikel/nasdaq-100-aktuell-17-12-2026"
            ],
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/handel-in-new-york-nasdaq-100-verbucht-schlussendlich-kraftige-zuschlage-1036846405"
            ]
          ]
        },
        {
          "symbol": "SHOP",
          "name": "Shopify",
          "kind": "公司",
          "change": "−0.97%",
          "about": "加拿大电商平台，帮商家开网店和收款。",
          "why": "获利了结：股价从 11 月 20 日低点 11 个交易日涨了约 22%，估值约 75 倍自由现金流，方舟投资在反弹中减持；美联储 12 月加息也压着高估值成长股。当天 Mizuho 上调目标价到 200 美元也没挡住。",
          "sources": [
            [
              "Investing.com",
              "https://www.investing.com/news/stock-market-news/why-is-shopify-stock-sliding-today-93CH-5092983"
            ],
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/handel-in-new-york-nasdaq-100-verbucht-schlussendlich-kraftige-zuschlage-1036846405"
            ]
          ]
        },
        {
          "symbol": "CPRT",
          "name": "科帕特 Copart",
          "kind": "公司",
          "change": "−0.82%",
          "about": "美国最大的二手车和事故车网上拍卖平台。",
          "why": "没有查到公司自身的消息。截至周三已连涨 9 天、累计涨约 18%，当天小幅回吐。",
          "sources": [
            [
              "Trefis",
              "https://www.trefis.com/stock/cprt/articles/635694/copart-stock-rides-a-9-day-winning-streak-to-an-18-gain/2026-12-17"
            ],
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/handel-in-new-york-nasdaq-100-verbucht-schlussendlich-kraftige-zuschlage-1036846405"
            ]
          ]
        },
        {
          "symbol": "GEHC",
          "name": "GE 医疗 GE HealthCare",
          "kind": "公司",
          "change": "−0.58%",
          "about": "做医学影像（CT、核磁共振、超声）和诊断药物的医疗设备公司。",
          "why": "没有查到公司自身的消息。资金从医疗等防御板块流向芯片股，小幅下跌。",
          "sources": [
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/handel-in-new-york-nasdaq-100-verbucht-schlussendlich-kraftige-zuschlage-1036846405"
            ]
          ]
        },
        {
          "symbol": "GILD",
          "name": "吉利德科学 Gilead",
          "kind": "公司",
          "change": "−0.44%",
          "about": "美国生物制药公司，主要做艾滋病和肝炎药物。",
          "why": "没有查到公司自身的消息。和其他防御性医药股一样，资金转向科技股，小幅下跌。",
          "sources": [
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/handel-in-new-york-nasdaq-100-verbucht-schlussendlich-kraftige-zuschlage-1036846405"
            ]
          ]
        }
      ]
    }
  ]
};
// 有往日记录的美股交易日，最新的在前。内容在 market-history.js，点开往日时才读取。
export const historyDays = ["2026-12-17","2026-12-16","2026-12-15","2026-12-14","2026-12-11","2026-12-10","2026-12-09","2026-12-08","2026-12-07","2026-12-04"];
