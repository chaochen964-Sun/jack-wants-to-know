// 由 scripts/build-content.mjs 根据 content/ 生成，请勿直接修改。改 content/ 后运行 npm run content。
export const overview = {
  "asOf": "2026-12-18",
  "note": "每个美股交易日收盘后更新的快照，不是实时行情。数值来自公开报道，不同数据源可能有小差异；需要精确数字请点「核对」看原始来源。",
  "groups": [
    {
      "id": "equities",
      "title": "股市",
      "items": [
        {
          "name": "标普 500",
          "value": "7,301.33",
          "change": "+1.46%",
          "asOf": "2026-12-18",
          "why": "涨约 105 点，连续第三天上涨，本周累计涨 3.33%（周二曾跌到 6,893.46）。资金从存储芯片转向软件、网络安全和大型科技股：微软、苹果涨约 3%，特斯拉涨约 4.6%；嘉年华邮轮财报好、达登饭店上调指引。当天是季度「四巫日」，指数调仓让尾盘波动放大。",
          "source": "The Company Chronicle 收盘报道；Investrade 每日市场回顾",
          "url": "https://thecompanychronicle.com/story/stocks-close-nasdaq-up-1-9-percent-sp500-3-3-percent-week-micron-falls-6-2-percent-december-18-2026"
        },
        {
          "name": "纳斯达克综合指数",
          "value": "24,888.18",
          "change": "+1.92%",
          "asOf": "2026-12-18",
          "why": "涨约 468 点。纳指 100 涨 1.53% 到 27,826.76：AppLovin 涨 9.25%，CoreWeave、CrowdStrike、Fortinet、Palo Alto 等网络安全和软件股涨 5%–8%；美光财报后跌 6.22%，拖累存储股。",
          "source": "The Company Chronicle 收盘报道；finanzen.at 纳指 100 收盘",
          "url": "https://thecompanychronicle.com/story/stocks-close-nasdaq-up-1-9-percent-sp500-3-3-percent-week-micron-falls-6-2-percent-december-18-2026"
        },
        {
          "name": "道琼斯工业指数",
          "value": "49,574.63",
          "change": "+1.23%",
          "asOf": "2026-12-18",
          "why": "涨约 602 点。思科涨超 4% 创历史新高，领涨道指；耐克财报后跌约 6.7%，是道指里最弱的。密歇根大学 12 月消费者信心终值 56.4，好于预期的 55.7。",
          "source": "Investrade 每日市场回顾；The Company Chronicle",
          "url": "https://investrade.com/market-review-december-18-2026/"
        },
        {
          "name": "费城半导体指数 SOX",
          "value": "10,194.41",
          "change": "+0.14%",
          "asOf": "2026-12-18",
          "why": "前两天累计大涨约 15% 后基本持平：美光财报创纪录但下季指引增长放缓、提到 NAND 需求逆风，跌 6.22%，闪迪、西部数据、希捷、泰瑞达跟跌；英伟达等大型芯片股小涨抵消。",
          "source": "The Company Chronicle 收盘报道；aktiencheck 纳指 100 收盘",
          "url": "https://thecompanychronicle.com/story/stocks-close-nasdaq-up-1-9-percent-sp500-3-3-percent-week-micron-falls-6-2-percent-december-18-2026"
        }
      ]
    },
    {
      "id": "rates",
      "title": "利率",
      "items": [
        {
          "name": "美国 10 年期国债收益率",
          "value": "约 4.98%",
          "change": "约持平（±1 个基点）",
          "asOf": "2026-12-18",
          "why": "欧洲央行前一天加息后全球利率维持高位；2 年期收益率从 4.74% 升到约 4.81%，短端更受加息预期影响。密歇根大学 1 年期通胀预期 3.5%。不同来源对前一天收盘略有出入（4.97%–4.99%）。",
          "source": "Investrade 每日市场回顾；The Company Chronicle",
          "url": "https://investrade.com/market-review-december-18-2026/"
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
          "value": "约 90.0 美元/桶",
          "change": "约 +0.4%",
          "asOf": "2026-12-18",
          "why": "中东油轮遇袭让供应担心持续，布油本周涨约 6.2%；美国原油库存减少约 210 万桶，但市场预期 2027 年供应过剩，周五涨幅很小。WTI 收 81.25 美元，跌 0.3%。",
          "source": "EnergyNow（引用路透结算价）",
          "url": "https://energynow.com/2026/12/oil-prices-rebound-more-than-5-this-week-as-middle-east-tanker-attacks-renew-supply-concerns-wti-closes-at-81-25-brent-at-90-01/"
        },
        {
          "name": "黄金",
          "value": "约 3,670–3,680 美元/盎司",
          "change": "约 -1.5% 至 -1.7%",
          "asOf": "2026-12-18",
          "why": "前一天大涨后回吐；美元偏强、短端美债收益率上升，股市回暖也减少了避险需求。",
          "source": "Investrade 每日市场回顾；The Company Chronicle",
          "url": "https://investrade.com/market-review-december-18-2026/"
        }
      ]
    },
    {
      "id": "crypto",
      "title": "加密货币",
      "items": [
        {
          "name": "比特币 BTC",
          "value": "约 45,800 美元",
          "change": "约 +0.4%（24 小时）",
          "asOf": "2026-12-18",
          "why": "在 4.4 万–4.8 万美元区间横盘，本周整体偏弱；股市风险偏好回升没有明显带动加密货币。",
          "source": "CoinGecko",
          "url": "https://www.coingecko.com/en/coins/bitcoin"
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
      "id": "jack",
      "title": "杰克关注",
      "universe": "每日看盘自选名单（涨跌超过 3.5%）",
      "session": "2026-12-18",
      "sessionLabel": "美东周五收盘，即布里斯班周六早上（澳股是周五澳交所收盘）",
      "threshold": 3.5,
      "summary": "AI 分析：这天自选名单有 25 只涨超 3.5%、4 只跌超 3.5%。主线有三条：一是资金从存储芯片转向软件和网络安全，美银重新给 10 家网安股买入、富国把网安列为 2027 年软件里最看好的子行业，CrowdStrike、Zscaler、Fortinet、Palo Alto、Okta、SentinelOne 齐涨；二是美光财报后增速放缓、提到 NAND 需求逆风，美光、闪迪、Credo 等 AI 硬件股回调；三是高波动小盘股和 Anthropic 大涨，Anthropic 在周一进入纳指 100 前尾盘暴涨 12.8%，量子、太空和 AI 小盘股普遍反弹。耐克因财报差领跌。当天是季度「四巫日」，纳指 100 年度调整前最后一个交易日，尾盘波动放大。",
      "source": "每日看盘收盘价（Yahoo Finance）；原因见每只股票的来源",
      "url": "https://thecompanychronicle.com/story/stocks-close-nasdaq-up-1-9-percent-sp500-3-3-percent-week-micron-falls-6-2-percent-december-18-2026",
      "gainers": [
        {
          "symbol": "LUNR",
          "name": "Intuitive Machines",
          "kind": "公司",
          "change": "+15.47%",
          "about": "Intuitive Machines 是美国太空公司，设计和运营月球着陆器（IM 系列），为 NASA 和商业客户运送载荷到月球表面。",
          "why": "没有查到公司自身的消息。当天高波动的太空、量子和 AI 小盘股集体反弹，Intuitive Machines 收涨约 15.5% 到 10.8 美元附近，本周累计涨约 15%，但仍远低于 52 周高点 46.75 美元。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9265122/intuitive-machines-lunr-jumps-155-gf-score-54100"
            ],
            [
              "The Company Chronicle 12/18 收盘",
              "https://thecompanychronicle.com/story/stocks-close-nasdaq-up-1-9-percent-sp500-3-3-percent-week-micron-falls-6-2-percent-december-18-2026"
            ]
          ]
        },
        {
          "symbol": "BBAI",
          "name": "BigBear.ai",
          "kind": "公司",
          "change": "+15.00%",
          "about": "BigBear.ai 是美国 AI 决策智能公司，为国防和国家安全、供应链物流、机场和边境（Pangiam 人脸识别和安检威胁识别）提供 AI 分析软件。",
          "why": "没有查到公司自身的消息。报道把它归因于大盘上涨和 IT 服务、AI 软件股走强（埃森哲涨约 4.5%、CDW 涨约 5%），股价只有 1.8 美元左右，波动很大。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9264671/bigbearai-bbai-stock-jumps-119-today-in-broad-market-rally"
            ],
            [
              "The Company Chronicle 12/18 收盘",
              "https://thecompanychronicle.com/story/stocks-close-nasdaq-up-1-9-percent-sp500-3-3-percent-week-micron-falls-6-2-percent-december-18-2026"
            ]
          ]
        },
        {
          "symbol": "ANT",
          "name": "Anthropic",
          "kind": "公司",
          "change": "+12.78%",
          "about": "Anthropic 是美国 AI 公司，开发 Claude 系列大模型，向企业和个人卖模型调用和订阅，2026 年 11 月在纳斯达克上市。",
          "why": "收在 155.07 美元创上市以来新高，市值约 2.07 万亿美元，一天内超过博通、台积电和 Meta 成全球第七。它在 12 月 21 日周一开盘前进入纳指 100、权重约 2.8%，指数基金在周五收盘被动买入，涨幅约一半出现在最后 10 分钟；本周累计涨约 27%。",
          "sources": [
            [
              "Benzinga",
              "https://www.benzinga.com/markets/equities/26/12/64322265/anthropic-overtakes-meta-tsmc-broadcom-nasdaq-100-inclusion"
            ],
            [
              "The Company Chronicle 12/18 收盘",
              "https://thecompanychronicle.com/story/stocks-close-nasdaq-up-1-9-percent-sp500-3-3-percent-week-micron-falls-6-2-percent-december-18-2026"
            ]
          ]
        },
        {
          "symbol": "IONQ",
          "name": "IonQ",
          "kind": "公司",
          "change": "+11.10%",
          "about": "IonQ 是美国量子计算公司，用离子阱技术制造量子计算机，通过 AWS Braket、Azure Quantum 等云平台和直接销售提供算力。",
          "why": "量子股周五集体大涨：Rigetti 涨约 17%、D-Wave 涨约 12%，IonQ 涨约 11%。推动因素是 D-Wave 12 月 16 日拿到康涅狄格州机构的门模型量子计算机订单，以及美国国家安全局建议尽快转向后量子加密让量子话题持续升温。",
          "sources": [
            [
              "Finexus 12/18 收盘综述",
              "https://api.finexus.net/api/news/earnings/139699/html"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/IONQ/"
            ]
          ]
        },
        {
          "symbol": "INDI",
          "name": "indie 半导体",
          "kind": "公司",
          "change": "+8.75%",
          "about": "indie Semiconductor 是美国汽车芯片公司，设计用于高级驾驶辅助（ADAS）、自动驾驶、车内监控、车联网和电动化的芯片和软件。",
          "why": "没有查到公司自身的消息。当天高波动小盘科技股普遍反弹，indie 跟着走高；费城半导体指数只涨 0.14%，说明不是芯片板块整体上涨。",
          "sources": [
            [
              "The Company Chronicle 12/18 收盘",
              "https://thecompanychronicle.com/story/stocks-close-nasdaq-up-1-9-percent-sp500-3-3-percent-week-micron-falls-6-2-percent-december-18-2026"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/INDI/"
            ]
          ]
        },
        {
          "symbol": "ASTS",
          "name": "AST 太空移动",
          "kind": "公司",
          "change": "+8.32%",
          "about": "AST SpaceMobile 正在建设天基蜂窝宽带网络：用大型低轨卫星直接连接普通智能手机，在没有地面基站覆盖的地方提供手机信号和上网。",
          "why": "没有查到当天的新消息。延续周三和 AT&T 完成 FirstNet 应急网络与卫星间通话切换（11 月以来第三个里程碑）后的反弹，周五收涨约 8.4% 到 28.13 美元，但今年仍跌约 61%。",
          "sources": [
            [
              "Unusual Whales",
              "https://unusualwhales.com/news/ast-spacemobile-stock-rises-firstnet-handoff-2026-12-18"
            ],
            [
              "heygotrade",
              "https://www.heygotrade.com/en/news/ast-spacemobile-asts-stock-news-december-18-2026/"
            ]
          ]
        },
        {
          "symbol": "CRWV",
          "name": "CoreWeave",
          "kind": "公司",
          "change": "+7.56%",
          "about": "CoreWeave 是美国最大的「新云」AI 算力公司，用英伟达 GPU 建数据中心，把 AI 算力按合同租给 OpenAI、微软等大客户。",
          "why": "没有查到当天的新消息。几天前刚完成 43 亿美元投资级贷款，近一个月反弹约 16%；它 12 月 21 日起被移出纳指 100，当天是指数调仓前最后一个交易日。",
          "sources": [
            [
              "Unusual Whales",
              "https://unusualwhales.com/news/coreweave-stock-rises-financing-rebound-2026-12-18"
            ],
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/nasdaq-100-aktuell-nasdaq-100-letztendlich-im-plus-1036848000"
            ]
          ]
        },
        {
          "symbol": "S",
          "name": "SentinelOne",
          "kind": "公司",
          "change": "+6.08%",
          "about": "SentinelOne 是美国网络安全公司，主要卖用 AI 做终端防护、云安全和威胁检测的软件（Singularity 平台）。",
          "why": "没有查到公司自身的消息。网络安全股集体大涨：美银重新给 10 家网安股买入评级，富国银行 2027 年软件展望把网安列为最有增长潜力的子行业，资金也从芯片转向软件。",
          "sources": [
            [
              "ROIC.ai 网络安全股报道",
              "https://www.roic.ai/news/cybersecurity-stocks-surge-as-investors-bet-on-ai-driven-security-spending-12-18-2026"
            ],
            [
              "GuruFocus 美银网安评级",
              "https://www.gurufocus.com/news/9264314/why-fortinet-ftnt-stock-is-up-today-cybersecurity-rally-on-bofa-buy-ratings"
            ]
          ]
        },
        {
          "symbol": "APLD",
          "name": "Applied Digital",
          "kind": "公司",
          "change": "+5.96%",
          "about": "Applied Digital 是美国 AI 数据中心开发商，在北达科他州等地建设和运营高性能计算（HPC）数据中心（Polaris Forge 园区）。",
          "why": "摩根士丹利周五给出 22 美元目标价（比前一天收盘高约 88%），AI 云和数据中心股又因 Anthropic 要借钱买英伟达芯片的报道整体走强。",
          "sources": [
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/analyst-applied-digital-nasdaq-apld-pt-set-at-2200-by-morgan-stanley-2026-12-18/"
            ],
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9265044/applied-digital-apld-jumps-60-gf-score-45100"
            ]
          ]
        },
        {
          "symbol": "UUUU",
          "name": "Energy Fuels",
          "kind": "公司",
          "change": "+5.91%",
          "about": "Energy Fuels 是美国最大的铀生产商之一，在犹他州运营美国唯一全面运行的常规铀加工厂（White Mesa）。",
          "why": "没有查到当天的新消息。本周三公布和德国、荷兰政府及欧洲企业签的稀土永磁扩产谅解备忘录（德国可能入股最多 1.5 亿欧元，取决于它收购 Vacuumschmelze），股价之后继续反弹；不过近半年仍跌约六成。",
          "sources": [
            [
              "Investing.com",
              "https://www.investing.com/news/stock-market-news/energy-fuels-stock-rises-after-signing-rare-earth-magnet-mou-5090296"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/UUUU/"
            ]
          ]
        },
        {
          "symbol": "CRWD",
          "name": "CrowdStrike",
          "kind": "公司",
          "change": "+5.82%",
          "about": "CrowdStrike 是美国网络安全公司，主要卖云端终端防护软件（Falcon 平台），也做身份安全、云安全和安全日志分析。",
          "why": "没有查到公司自身的消息。网络安全股集体大涨：美银重新给它买入、目标价 295 美元，Palo Alto 创历史新高，Zscaler、SentinelOne、Cloudflare 都涨约 5%–7%；资金从存储芯片转向软件。",
          "sources": [
            [
              "GuruFocus 美银网安评级",
              "https://www.gurufocus.com/news/9264314/why-fortinet-ftnt-stock-is-up-today-cybersecurity-rally-on-bofa-buy-ratings"
            ],
            [
              "ROIC.ai 网络安全股报道",
              "https://www.roic.ai/news/cybersecurity-stocks-surge-as-investors-bet-on-ai-driven-security-spending-12-18-2026"
            ]
          ]
        },
        {
          "symbol": "ZS",
          "name": "Zscaler",
          "kind": "公司",
          "change": "+5.78%",
          "about": "Zscaler 是美国云安全公司，提供「零信任」网络访问服务，让员工经过它的云平台安全地上网和连接公司系统。",
          "why": "没有查到公司自身的消息。跟随网络安全板块大涨：美银重新给多家网安股买入，富国把网安列为 2027 年软件里最看好的子行业；CrowdStrike 11 月宣布全股票收购 Zscaler，两者走势联动。",
          "sources": [
            [
              "ROIC.ai 网络安全股报道",
              "https://www.roic.ai/news/cybersecurity-stocks-surge-as-investors-bet-on-ai-driven-security-spending-12-18-2026"
            ],
            [
              "GuruFocus 美银网安评级",
              "https://www.gurufocus.com/news/9264314/why-fortinet-ftnt-stock-is-up-today-cybersecurity-rally-on-bofa-buy-ratings"
            ]
          ]
        },
        {
          "symbol": "FTNT",
          "name": "飞塔",
          "kind": "公司",
          "change": "+5.76%",
          "about": "飞塔（Fortinet）是美国网络安全公司，以防火墙起家，核心是自研的 FortiOS 操作系统和 ASIC 安全芯片。",
          "why": "没有查到公司自身的消息。跟随网络安全板块大涨，盘中一度涨约 8%，接近 52 周高点；美银和富国当天都看好网安股。",
          "sources": [
            [
              "GuruFocus 美银网安评级",
              "https://www.gurufocus.com/news/9264314/why-fortinet-ftnt-stock-is-up-today-cybersecurity-rally-on-bofa-buy-ratings"
            ],
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/nasdaq-100-aktuell-nasdaq-100-letztendlich-im-plus-1036848000"
            ]
          ]
        },
        {
          "symbol": "ETH",
          "name": "以太坊",
          "kind": "加密货币",
          "change": "+5.54%",
          "about": "以太坊是 2015 年上线的区块链平台，原生币叫以太币（ETH），市值仅次于比特币。",
          "why": "以太坊表现比比特币强：24 小时涨约 3% 到约 1,520 美元，市值超过稳定币 USDT 回到第二位；以太坊现货 ETF 前一天净流入约 4,900 万美元，是 11 月 4 日以来最多。比特币同期一度跌到约 4.38 万美元。",
          "sources": [
            [
              "Bitcoin Magazine",
              "https://bitcoinmagazine.com/markets/bitcoin-price-falls-below-44000-as-micron"
            ],
            [
              "The Crypto Basic",
              "https://thecryptobasic.com/2026/12/18/bitcoin-etfs-lose-1-15-billion-in-six-trading-days-as-ethereum-etfs-attract-49-million/"
            ]
          ]
        },
        {
          "symbol": "TMUS",
          "name": "T-Mobile",
          "kind": "公司",
          "change": "+5.42%",
          "about": "T-Mobile 美国是美国第二大无线运营商，为个人和企业提供手机通话、短信和 5G 数据服务（后付费、预付费 Metro 和批发）。",
          "why": "没有查到当天的新消息。报道归因于 12 月 8 日投资者更新里重申 2026 年指引、2027 年最多 150 亿美元回购和分红的计划，加上大盘上涨；成交量低于平均。",
          "sources": [
            [
              "TickerSpark",
              "https://tickerspark.ai/market/t-mobile-us-inc-tmus-rises-5-on-buyback-outlook-1797624065636"
            ],
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9264809/tmobile-us-tmus-up-54-and-still-undervalued"
            ]
          ]
        },
        {
          "symbol": "OKTA",
          "name": "Okta",
          "kind": "公司",
          "change": "+5.22%",
          "about": "Okta 是美国最大的独立身份管理公司，帮企业管理员工和客户的登录、单点登录和多因素验证。",
          "why": "美银重新覆盖给买入、目标价 250 美元，富国银行在 2027 年软件展望里把目标价提到 245 美元，收涨约 5% 到约 223 美元；网安股整体大涨。",
          "sources": [
            [
              "GuruFocus 美银评级",
              "https://www.gurufocus.com/news/9264330/okta-coverage-resumed-at-bofa-with-buy-250-target"
            ],
            [
              "GuruFocus 富国目标价",
              "https://www.gurufocus.com/news/9264541/okta-stocks-jump-640-as-wells-fargo-raises-its-target-to-245"
            ]
          ]
        },
        {
          "symbol": "PLTR",
          "name": "Palantir",
          "kind": "公司",
          "change": "+4.86%",
          "about": "Palantir 是美国大数据分析和 AI 软件公司，客户包括美国政府、军方和大企业，主要产品有 Gotham、Foundry 和 AIP。",
          "why": "资金从芯片转向软件，Palantir 接近 52 周高点（约 206 美元）：摩根大通前一天把它列为 2027 年十大科技首选，美国联邦航空局（FAA）周三说打算给它单一来源合同，Anthropic 融资买芯片的报道也缓解了 AI 投资担忧。",
          "sources": [
            [
              "Benzinga",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64296383/palantir-stock-nears-52-week-high-as-chip-stocks-slide-whats-going-on"
            ],
            [
              "The Company Chronicle 12/18 收盘",
              "https://thecompanychronicle.com/story/stocks-close-nasdaq-up-1-9-percent-sp500-3-3-percent-week-micron-falls-6-2-percent-december-18-2026"
            ]
          ]
        },
        {
          "symbol": "PANW",
          "name": "派拓网络",
          "kind": "公司",
          "change": "+4.61%",
          "about": "派拓网络（Palo Alto Networks）是全球市值最大的网络安全公司之一，卖防火墙、云安全和安全运营平台。",
          "why": "美银重新覆盖给买入、目标价 560 美元，富国把目标价从 510 提到 540 美元，股价创历史新高（收约 487 美元）；网安股集体大涨。",
          "sources": [
            [
              "GuruFocus 美银网安评级",
              "https://www.gurufocus.com/news/9264314/why-fortinet-ftnt-stock-is-up-today-cybersecurity-rally-on-bofa-buy-ratings"
            ],
            [
              "Unusual Whales 52 周新高",
              "https://unusualwhales.com/news/cisco-52-week-closing-high-technology-leads-highs-2026-12-18"
            ]
          ]
        },
        {
          "symbol": "TSLA",
          "name": "特斯拉",
          "kind": "公司",
          "change": "+4.60%",
          "about": "特斯拉是全球最大的电动车公司之一，也做储能电池、自动驾驶和 Robotaxi（无人驾驶出租车）及人形机器人。",
          "why": "Seaport Global 把目标价从 475 提到 483 美元、维持买入，预计 2027 年底 Robotaxi 年收入 30 亿–40 亿美元；大型科技股是周五指数上涨主力之一。另一边一辆空载 Cybercab 在得州撞护栏，两地暂停 Robotaxi，但没挡住涨势。",
          "sources": [
            [
              "ROIC.ai",
              "https://www.roic.ai/news/seaport-global-lifts-tesla-price-target-to-483-sticks-with-buy-12-18-2026"
            ],
            [
              "The Company Chronicle 12/18 收盘",
              "https://thecompanychronicle.com/story/stocks-close-nasdaq-up-1-9-percent-sp500-3-3-percent-week-micron-falls-6-2-percent-december-18-2026"
            ]
          ]
        },
        {
          "symbol": "TQQQ",
          "name": "三倍做多纳指 100 ETF",
          "kind": "基金",
          "change": "+4.60%",
          "about": "TQQQ 是 ProShares 发行的三倍做多纳斯达克 100 ETF，目标是每天提供纳斯达克 100 指数当日涨幅的三倍，通过持有成分股加掉期和期货实现。",
          "why": "纳指 100 当天涨 1.53%，三倍杠杆后约 4.6%：资金买入软件、网络安全和微软、苹果、特斯拉等大型科技股，抵消了存储芯片的下跌。",
          "sources": [
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/nasdaq-100-aktuell-nasdaq-100-letztendlich-im-plus-1036848000"
            ],
            [
              "The Company Chronicle 12/18 收盘",
              "https://thecompanychronicle.com/story/stocks-close-nasdaq-up-1-9-percent-sp500-3-3-percent-week-micron-falls-6-2-percent-december-18-2026"
            ]
          ]
        },
        {
          "symbol": "CSCO",
          "name": "思科",
          "kind": "公司",
          "change": "+4.59%",
          "about": "思科是全球最大的网络设备公司，卖路由器、交换机、网络安全和协作软件，也给 AI 数据中心提供网络设备。",
          "why": "没有查到公司自身的消息。思科涨约 4.6% 到 130.97 美元，创 6 月以来首个 52 周收盘新高、盘中创历史新高，领涨道指；资金从存储芯片转向网络设备和软件，Arista 也创新高。",
          "sources": [
            [
              "Unusual Whales",
              "https://unusualwhales.com/news/cisco-52-week-closing-high-technology-leads-highs-2026-12-18"
            ],
            [
              "Investrade",
              "https://investrade.com/market-review-december-18-2026/"
            ]
          ]
        },
        {
          "symbol": "SOUN",
          "name": "SoundHound",
          "kind": "公司",
          "change": "+4.21%",
          "about": "SoundHound AI 是美国语音 AI 公司，为汽车、餐厅点餐、客服电话等提供语音识别和对话 AI。",
          "why": "没有查到公司自身的消息。前一天已随科技股大涨约 10%，周五高波动的 AI 和量子小盘股继续反弹。",
          "sources": [
            [
              "GuruFocus 12/17",
              "https://www.gurufocus.com/news/9262545/soun-stock-jumps-10-as-tech-rally-lifts-shares"
            ],
            [
              "The Company Chronicle 12/18 收盘",
              "https://thecompanychronicle.com/story/stocks-close-nasdaq-up-1-9-percent-sp500-3-3-percent-week-micron-falls-6-2-percent-december-18-2026"
            ]
          ]
        },
        {
          "symbol": "DJT",
          "name": "特朗普媒体",
          "kind": "公司",
          "change": "+4.18%",
          "about": "特朗普媒体科技集团运营社交平台 Truth Social，2026 年 12 月与核聚变公司 TAE Technologies 合并，主业转向核聚变和电力技术。",
          "why": "没有查到当天的新消息。公司周三刚完成和核聚变公司 TAE 的全股票合并，董事会要评估出售或分拆 Truth Social 等媒体业务；股价此前跌到上市以来新低，周五随小盘股反弹。",
          "sources": [
            [
              "Investing.com 合并完成",
              "https://www.investing.com/news/company-news/trump-media-completes-allstock-merger-with-tae-technologies-93CH-5090944"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/DJT/"
            ]
          ]
        },
        {
          "symbol": "SOFI",
          "name": "SoFi",
          "kind": "公司",
          "change": "+4.12%",
          "about": "SoFi 是美国数字银行和金融科技公司，持有全国性银行牌照，提供个人贷款、学生贷款、房贷、存款和投资服务。",
          "why": "没有查到明确原因。收涨约 4.1% 到 13.13 美元，成交略高于平均；近期消息是 EDX Markets 将用 SoFi 的银行和结算服务做 24 小时法币和数字资产结算，并计划上架 SoFiUSD。银行股周五也被奥本海默等上调评级。",
          "sources": [
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-sofi-technologies-nasdaq-sofi-shares-up-41-whats-next-2026-12-18/"
            ],
            [
              "Unusual Whales 评级周报",
              "https://unusualwhales.com/news/analyst-upgrades-downgrades-week-micron-ge-vernova-salesforce-2026-12-18"
            ]
          ]
        },
        {
          "symbol": "NBIS",
          "name": "Nebius",
          "kind": "公司",
          "change": "+3.74%",
          "about": "Nebius 是总部在荷兰的 AI 云计算公司，建数据中心出租英伟达 GPU 算力，前身是 Yandex N.V.。",
          "why": "Cloudflare 宣布把边缘安全和流量管理服务整合进 Nebius 的 AI 云；Anthropic 要借钱买英伟达芯片的报道也带动 AI 云同行。不过 Baird 同日下调目标价，提到新泽西 Vineland 数据中心延误和 2027 年 400 亿–450 亿美元建设的融资风险。",
          "sources": [
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-nebius-group-nasdaq-nbis-stock-jumps-37-heres-what-happened-2026-12-18/"
            ],
            [
              "The Company Chronicle 12/18 收盘",
              "https://thecompanychronicle.com/story/stocks-close-nasdaq-up-1-9-percent-sp500-3-3-percent-week-micron-falls-6-2-percent-december-18-2026"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "NKE",
          "name": "耐克",
          "kind": "公司",
          "change": "−6.65%",
          "about": "耐克（Nike）是全球最大的运动鞋服公司，旗下有 Nike、Jordan 和 Converse 品牌，设计并销售运动鞋、服装和装备。",
          "why": "前一天收盘后公布财季营收下滑 11%，大中华区销售暴跌 29%，收入和利润都不及预期；管理层冻结招聘、限制差旅，并说压力会持续到 2028 财年。收跌约 6.5% 到 31.79 美元，是标普 500 当天跌得最多的，今年已跌掉约一半。",
          "sources": [
            [
              "Motley Fool",
              "https://www.fool.com/coverage/stock-market-today/2026/12/18/stock-market-today-dec-18-nike-falls-as-revenue-and-eps-continue-to-slide/"
            ],
            [
              "Finexus 12/18 收盘综述",
              "https://api.finexus.net/api/news/earnings/139699/html"
            ]
          ]
        },
        {
          "symbol": "MU",
          "name": "美光",
          "kind": "公司",
          "change": "−6.22%",
          "about": "美光是美国最大的存储芯片公司，生产 DRAM 内存、HBM 高带宽内存和 NAND 闪存。",
          "why": "前一天收盘后公布创纪录季度营收 636 亿美元、下季指引 680 亿美元，都超预期，还宣布 190 亿美元回购；但下季增速放慢、指引只比预期高不到 1%，管理层提到 NAND 需求逆风和出口管制，市场担心存储周期见顶，盘中一度跌近 8%。",
          "sources": [
            [
              "Motley Fool",
              "https://www.fool.com/investing/2026/12/18/why-micron-stock-is-down-today/"
            ],
            [
              "Benzinga",
              "https://www.benzinga.com/markets/earnings/26/12/64287359/micron-stock-falls-earnings-beat-19-billion-buyback-nand"
            ]
          ]
        },
        {
          "symbol": "CRDO",
          "name": "Credo",
          "kind": "公司",
          "change": "−4.41%",
          "about": "Credo 是高速连接芯片和线缆公司，主要产品是数据中心里连接服务器和交换机的有源电缆（AEC）和高速信号芯片。",
          "why": "没有查到公司自身的消息。美光的指引让市场重新担心 AI 芯片行情见顶，AI 硬件股被卖出，Credo 跌约 4.3% 到约 102.5 美元。",
          "sources": [
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-credo-technology-group-nasdaq-crdo-stock-falls-43-heres-why-2026-12-18/"
            ],
            [
              "The Company Chronicle 12/18 收盘",
              "https://thecompanychronicle.com/story/stocks-close-nasdaq-up-1-9-percent-sp500-3-3-percent-week-micron-falls-6-2-percent-december-18-2026"
            ]
          ]
        },
        {
          "symbol": "SNDK",
          "name": "闪迪",
          "kind": "公司",
          "change": "−4.38%",
          "about": "闪迪（Sandisk）是 NAND 闪存公司，生产固态硬盘、存储卡和闪存芯片，2025 年 2 月从西部数据分拆上市。",
          "why": "没有查到公司自身的消息。美光提到 NAND 需求逆风，闪存同行跟着被卖；前两天存储股刚大涨过。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-18"
            ],
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/nasdaq-100-aktuell-nasdaq-100-letztendlich-im-plus-1036848000"
            ]
          ]
        }
      ]
    },
    {
      "id": "us",
      "title": "美股 · 标普 500",
      "universe": "标普 500 成分股",
      "session": "2026-12-18",
      "sessionLabel": "美东周五收盘，即布里斯班周六早上",
      "index": "标普 500 当天 +1.46%（收 7,301.33）",
      "summary": "AI 分析：标普 500 涨 1.46%，连续第三天上涨，本周涨 3.33%。半导体与 AI 板块当天分化：美光财报后增速放缓、NAND 需求逆风，存储股（美光、闪迪、西部数据）领跌，费城半导体指数只涨 0.14%；资金转向软件、网络安全和大型科技股（微软、苹果、特斯拉）。涨幅榜还有财报超预期的嘉年华邮轮（带动挪威邮轮），跌幅榜有中国销售暴跌 29% 的耐克。当天是季度「四巫日」，尾盘波动放大。（涨跌幅用 aktiencheck 收盘分析，部分用 Alpha Vantage 收盘行情核对。）",
      "source": "aktiencheck 标普 500 当日分析；Alpha Vantage 收盘行情核对",
      "url": "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-18",
      "gainers": [
        {
          "symbol": "APP",
          "name": "AppLovin",
          "kind": "公司",
          "change": "+9.25%",
          "about": "做手机应用和游戏广告投放平台（AXON 广告引擎）的软件公司。",
          "why": "没有查到公司自身的消息。当天资金从存储芯片转向软件和互联网股，AppLovin 涨幅最大；摩根大通 12 月 11 日刚上调过它的评级。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-18"
            ],
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/nasdaq-100-aktuell-nasdaq-100-letztendlich-im-plus-1036848000"
            ]
          ]
        },
        {
          "symbol": "RDDT",
          "name": "Reddit",
          "kind": "公司",
          "change": "+7.27%",
          "about": "美国大型论坛社区网站，靠广告和数据授权（卖给 AI 公司训练）赚钱。",
          "why": "没有查到公司自身的消息。资金买入互联网和软件股，Reddit 跟着大涨（Alpha Vantage 收盘行情核对为 +7.27%，收 107.84 美元）。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-18"
            ],
            [
              "Alpha Vantage 收盘行情",
              "https://www.alphavantage.co/"
            ]
          ]
        },
        {
          "symbol": "NCLH",
          "name": "挪威邮轮",
          "kind": "公司",
          "change": "+6.96%",
          "about": "美国邮轮公司，旗下有 Norwegian、Oceania、Regent 三个品牌。",
          "why": "没有查到公司自身的消息。同行嘉年华公布季度财报超预期、加息派 33%，并说 2027–2028 年预订创纪录，整个邮轮板块被带动（收 19.51 美元）。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-18"
            ],
            [
              "Zacks 嘉年华财报",
              "https://www.zacks.com/stock/news/3047947/carnival-q4-earnings-beat-estimates-on-demand-and-cost-control"
            ]
          ]
        },
        {
          "symbol": "CCL",
          "name": "嘉年华邮轮",
          "kind": "公司",
          "change": "+6.50%",
          "about": "全球最大的邮轮公司，旗下有嘉年华、公主、歌诗达等品牌。",
          "why": "第四季调整后每股收益 0.24 美元，高于预期的 0.22 美元，营收 64.6 亿美元创同期新高，季度股息提高 33%，并说 2027–2028 年预订创纪录；虽然 2027 年展望偏保守，股价仍大涨。",
          "sources": [
            [
              "Zacks",
              "https://www.zacks.com/stock/news/3047947/carnival-q4-earnings-beat-estimates-on-demand-and-cost-control"
            ],
            [
              "Benzinga",
              "https://www.benzinga.com/markets/earnings/26/12/64307216/carnival-stock-jumps-after-earnings-why-a-weak-2027-outlook-isnt-spoiling-the-rally"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-18"
            ]
          ]
        },
        {
          "symbol": "AXON",
          "name": "Axon Enterprise",
          "kind": "公司",
          "change": "+6.32%",
          "about": "做泰瑟电击枪、警用执法记录仪和配套云软件的公司。",
          "why": "没有查到公司当天的新消息。前几天连跌后反弹，和软件股一起被买；近期有联邦合同和 AI 软件扩张的报道。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-18"
            ],
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/nasdaq-100-aktuell-nasdaq-100-letztendlich-im-plus-1036848000"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "NKE",
          "name": "耐克",
          "kind": "公司",
          "change": "-6.65%",
          "about": "全球最大的运动鞋服品牌。",
          "why": "前一天收盘后公布财季营收下滑 11%，大中华区销售暴跌 29%，利润也下降；管理层说压力会持续到 2028 财年，扭亏比市场预期慢。",
          "sources": [
            [
              "Motley Fool",
              "https://www.fool.com/coverage/stock-market-today/2026/12/18/stock-market-today-dec-18-nike-falls-as-revenue-and-eps-continue-to-slide/"
            ],
            [
              "TradingView / GuruFocus",
              "https://www.tradingview.com/news/gurufocus:61c0a675f094b:0-nike-stocks-fall-4-73-as-greater-china-sales-sink-29/"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-18"
            ]
          ]
        },
        {
          "symbol": "MU",
          "name": "美光科技",
          "kind": "公司",
          "change": "-6.22%",
          "about": "美国最大的存储芯片厂，做 DRAM 内存（含 AI 用的 HBM）和 NAND 闪存。",
          "why": "前一天收盘后公布创纪录季度营收 636 亿美元、下季指引 680 亿美元，都超预期，还宣布 190 亿美元回购；但下季增速放慢到约 7%（上季约 17%），管理层提到 NAND 近期需求逆风和出口管制、中国需求转弱，市场担心存储周期见顶，盘中一度跌约 11%。",
          "sources": [
            [
              "Motley Fool",
              "https://www.fool.com/investing/2026/12/18/why-micron-stock-is-down-today/"
            ],
            [
              "Benzinga",
              "https://www.benzinga.com/markets/earnings/26/12/64287359/micron-stock-falls-earnings-beat-19-billion-buyback-nand"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-18"
            ]
          ]
        },
        {
          "symbol": "TWLO",
          "name": "Twilio",
          "kind": "公司",
          "change": "-4.67%",
          "about": "做短信、语音、邮件等客户沟通 API 的云软件公司。",
          "why": "没有查到公司自身的消息。当天软件股普遍上涨，Twilio 逆势下跌，可能是前期涨多后获利了结。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-18"
            ]
          ]
        },
        {
          "symbol": "SNDK",
          "name": "闪迪",
          "kind": "公司",
          "change": "-4.38%",
          "about": "从西部数据分拆出来的 NAND 闪存和固态硬盘公司。",
          "why": "没有查到公司自身的消息。美光提到 NAND 需求逆风，闪存同行跟着被卖。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-18"
            ],
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/nasdaq-100-aktuell-nasdaq-100-letztendlich-im-plus-1036848000"
            ]
          ]
        },
        {
          "symbol": "WDC",
          "name": "西部数据",
          "kind": "公司",
          "change": "-3.93%",
          "about": "做机械硬盘（数据中心大容量硬盘为主）的存储公司。",
          "why": "没有查到公司自身的消息。美光财报后整个存储板块回调，前两天刚大涨过。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-18"
            ],
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/nasdaq-100-aktuell-nasdaq-100-letztendlich-im-plus-1036848000"
            ]
          ]
        }
      ]
    },
    {
      "id": "ndx",
      "title": "美股 · 纳斯达克 100",
      "universe": "纳斯达克 100 成分股",
      "session": "2026-12-18",
      "sessionLabel": "美东周五收盘，即布里斯班周六早上",
      "index": "纳斯达克 100 当天 +1.53%（收 27,826.76）",
      "summary": "AI 分析：纳指 100 涨 1.53%，开盘一度跌约 100 点后翻红。当天是「换仓日」：资金卖出前两天暴涨的存储芯片（美光、闪迪、西部数据、希捷）和测试设备股泰瑞达，买入软件和网络安全股（AppLovin、CrowdStrike、Fortinet），以及微软、苹果、特斯拉等大型科技股。AI 算力租赁商 CoreWeave 在下周被移出纳指 100 前仍大涨。这也是纳指 100 年度调整生效前最后一个交易日，指数基金收盘调仓。",
      "source": "finanzen.at 纳指 100 收盘；aktiencheck 纳指 100 当日",
      "url": "https://www.finanzen.at/nachrichten/aktien/nasdaq-100-aktuell-nasdaq-100-letztendlich-im-plus-1036848000",
      "gainers": [
        {
          "symbol": "APP",
          "name": "AppLovin",
          "kind": "公司",
          "change": "+9.25%",
          "about": "做手机应用和游戏广告投放平台（AXON 广告引擎）的软件公司。",
          "why": "没有查到公司自身的消息。当天资金从存储芯片转向软件和互联网股，AppLovin 涨幅最大；摩根大通 12 月 11 日刚上调过它的评级。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-18"
            ],
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/nasdaq-100-aktuell-nasdaq-100-letztendlich-im-plus-1036848000"
            ]
          ]
        },
        {
          "symbol": "CRWV",
          "name": "CoreWeave",
          "kind": "公司",
          "change": "+7.56%",
          "about": "给 AI 公司出租英伟达 GPU 算力的云服务商。",
          "why": "没有查到当天的新消息。几天前刚完成 43 亿美元投资级贷款（由长期客户合同支持），近一个月反弹约 16%；它 12 月 21 日起将被移出纳指 100，当天是指数调仓前最后一个交易日。",
          "sources": [
            [
              "Unusual Whales",
              "https://unusualwhales.com/news/coreweave-stock-rises-financing-rebound-2026-12-18"
            ],
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/nasdaq-100-aktuell-nasdaq-100-letztendlich-im-plus-1036848000"
            ]
          ]
        },
        {
          "symbol": "AXON",
          "name": "Axon Enterprise",
          "kind": "公司",
          "change": "+6.32%",
          "about": "做泰瑟电击枪、警用执法记录仪和配套云软件的公司。",
          "why": "没有查到公司当天的新消息。前几天连跌后反弹，和软件股一起被买；近期有联邦合同和 AI 软件扩张的报道。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-18"
            ],
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/nasdaq-100-aktuell-nasdaq-100-letztendlich-im-plus-1036848000"
            ]
          ]
        },
        {
          "symbol": "CRWD",
          "name": "CrowdStrike",
          "kind": "公司",
          "change": "+5.82%",
          "about": "做终端安全和云安全的网络安全公司（Falcon 平台）。",
          "why": "没有查到公司自身的消息。网络安全股集体大涨：Palo Alto 创历史新高，Zscaler、SentinelOne、Cloudflare 都涨约 6%–7%；背景是 AI 带来的网络攻击增加、行业并购预期（CrowdStrike 11 月宣布全股票收购 Zscaler），以及资金从芯片转向软件。",
          "sources": [
            [
              "ROIC.ai 网络安全股报道",
              "https://www.roic.ai/news/cybersecurity-stocks-surge-as-investors-bet-on-ai-driven-security-spending-12-18-2026"
            ],
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/nasdaq-100-aktuell-nasdaq-100-letztendlich-im-plus-1036848000"
            ]
          ]
        },
        {
          "symbol": "FTNT",
          "name": "Fortinet",
          "kind": "公司",
          "change": "+5.76%",
          "about": "做防火墙和网络安全设备、软件的公司。",
          "why": "没有查到公司自身的消息。跟随网络安全板块大涨，接近 52 周高点。",
          "sources": [
            [
              "ROIC.ai 网络安全股报道",
              "https://www.roic.ai/news/cybersecurity-stocks-surge-as-investors-bet-on-ai-driven-security-spending-12-18-2026"
            ],
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/nasdaq-100-aktuell-nasdaq-100-letztendlich-im-plus-1036848000"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "MU",
          "name": "美光科技",
          "kind": "公司",
          "change": "-6.22%",
          "about": "美国最大的存储芯片厂，做 DRAM 内存（含 AI 用的 HBM）和 NAND 闪存。",
          "why": "前一天收盘后公布创纪录季度营收 636 亿美元、下季指引 680 亿美元，都超预期，还宣布 190 亿美元回购；但下季增速放慢到约 7%（上季约 17%），管理层提到 NAND 近期需求逆风和出口管制、中国需求转弱，市场担心存储周期见顶，盘中一度跌约 11%。",
          "sources": [
            [
              "Motley Fool",
              "https://www.fool.com/investing/2026/12/18/why-micron-stock-is-down-today/"
            ],
            [
              "Benzinga",
              "https://www.benzinga.com/markets/earnings/26/12/64287359/micron-stock-falls-earnings-beat-19-billion-buyback-nand"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-18"
            ]
          ]
        },
        {
          "symbol": "SNDK",
          "name": "闪迪",
          "kind": "公司",
          "change": "-4.38%",
          "about": "从西部数据分拆出来的 NAND 闪存和固态硬盘公司。",
          "why": "没有查到公司自身的消息。美光提到 NAND 需求逆风，闪存同行跟着被卖。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-18"
            ],
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/nasdaq-100-aktuell-nasdaq-100-letztendlich-im-plus-1036848000"
            ]
          ]
        },
        {
          "symbol": "WDC",
          "name": "西部数据",
          "kind": "公司",
          "change": "-3.93%",
          "about": "做机械硬盘（数据中心大容量硬盘为主）的存储公司。",
          "why": "没有查到公司自身的消息。美光财报后整个存储板块回调，前两天刚大涨过。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-2026-12-18"
            ],
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/nasdaq-100-aktuell-nasdaq-100-letztendlich-im-plus-1036848000"
            ]
          ]
        },
        {
          "symbol": "TER",
          "name": "泰瑞达",
          "kind": "公司",
          "change": "-3.81%",
          "about": "做半导体测试设备和工业机器人的公司，AI 芯片和存储芯片测试是重点业务。",
          "why": "没有查到公司自身的消息。美光对存储需求的谨慎说法让半导体设备和测试股跟着回调。",
          "sources": [
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/nasdaq-100-aktuell-nasdaq-100-letztendlich-im-plus-1036848000"
            ],
            [
              "aktiencheck 纳指 100 当日",
              "https://aktiencheck.de/artikel/nasdaq-100-aktuell-18-12-2026-abend"
            ]
          ]
        },
        {
          "symbol": "STX",
          "name": "希捷科技",
          "kind": "公司",
          "change": "-2.73%",
          "about": "做机械硬盘的存储公司，数据中心大容量硬盘是主力。",
          "why": "没有查到公司自身的消息。前一天大涨超 11% 后，随美光财报后的存储股回调下跌。",
          "sources": [
            [
              "finanzen.at 纳指 100 收盘",
              "https://www.finanzen.at/nachrichten/aktien/nasdaq-100-aktuell-nasdaq-100-letztendlich-im-plus-1036848000"
            ],
            [
              "aktiencheck 纳指 100 当日",
              "https://aktiencheck.de/artikel/nasdaq-100-aktuell-18-12-2026-abend"
            ]
          ]
        }
      ]
    }
  ]
};
// 有往日记录的美股交易日，最新的在前。内容在 market-history.js，点开往日时才读取。
export const historyDays = ["2026-12-18","2026-12-17","2026-12-16","2026-12-15","2026-12-14","2026-12-11","2026-12-10","2026-12-09","2026-12-08","2026-12-07","2026-12-04"];
