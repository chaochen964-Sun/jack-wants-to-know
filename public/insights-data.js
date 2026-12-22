// 由 scripts/build-content.mjs 根据 content/ 生成，请勿直接修改。改 content/ 后运行 npm run content。
export const overview = {
  "asOf": "2026-12-22",
  "note": "每个美股交易日收盘后更新的快照，不是实时行情。数值来自公开报道，不同数据源可能有小差异；需要精确数字请点「核对」看原始来源。",
  "groups": [
    {
      "id": "equities",
      "title": "股市",
      "items": [
        {
          "name": "标普 500",
          "value": "7,318.07",
          "change": "-0.42%",
          "asOf": "2026-12-22",
          "why": "跌约 31 点，结束四连涨。芯片股因对华出口管制法案大跌，12 月消费者信心也意外降到 92.2；但上涨的股票（297 只）多过下跌的（192 只），能源、通信和必需消费品撑住了跌幅。",
          "source": "The Company Chronicle 收盘报道",
          "url": "https://thecompanychronicle.com/story/stocks-close-chips-nvidia-cadence-sp500-december-22-2026"
        },
        {
          "name": "纳斯达克综合指数",
          "value": "24,745.98",
          "change": "-1.08%",
          "asOf": "2026-12-22",
          "why": "跌约 271 点，跌回 25,000 以下。英伟达跌 4.6%、AMD 跌 5.8% 拖累最大；纳指 100 跌 1.33% 到 27,528.26，午后收回一部分跌幅。",
          "source": "The Company Chronicle 收盘报道",
          "url": "https://thecompanychronicle.com/story/stocks-close-chips-nvidia-cadence-sp500-december-22-2026"
        },
        {
          "name": "道琼斯工业指数",
          "value": "49,781.23",
          "change": "-0.04%",
          "asOf": "2026-12-22",
          "why": "只跌约 19 点。英伟达跌 4.6%，但雪佛龙、Visa 和旅行者保险上涨抵消；芯片股在道指里权重小，所以最抗跌。",
          "source": "aktiencheck 道指收盘分析",
          "url": "https://aktiencheck.de/artikel/dow-jones-check-handelsschluss-22-12-2026-chevron-visa-nvidia-unitedhealth"
        },
        {
          "name": "费城半导体指数 SOX",
          "value": "9,662.63",
          "change": "-4.57%",
          "asOf": "2026-12-22",
          "why": "国会通过的对华芯片和设备出口管制法案在等特朗普签署，中国商务部警告会反制。迈威尔跌 7.6%、AMD 跌 5.8%、应用材料跌 5.6%、英伟达跌 4.6%；标普全球还把英伟达信用评级从 AA 降到 AA-。指数比 6 月 22 日的收盘高点低约 34%。",
          "source": "The Company Chronicle 收盘报道",
          "url": "https://thecompanychronicle.com/story/stocks-close-chips-nvidia-cadence-sp500-december-22-2026"
        }
      ]
    },
    {
      "id": "rates",
      "title": "利率",
      "items": [
        {
          "name": "美国 10 年期国债收益率",
          "value": "5.02%",
          "change": "持平（财政部口径）",
          "asOf": "2026-12-22",
          "why": "股市下跌和偏弱的消费者信心没有压低收益率，仍在 5% 以上；市场等周三晚公布的 11 月 PCE 物价。2 年期 4.85%，降 1 个基点。",
          "source": "The Company Chronicle 收盘报道",
          "url": "https://thecompanychronicle.com/story/stocks-close-chips-nvidia-cadence-sp500-december-22-2026"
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
          "change": "约 +0.2%",
          "asOf": "2026-12-22",
          "why": "澳洲央行会议纪要没有支持明年初降息的说法，澳元升到一周高位附近；中美芯片管制争端和美联储可能再加息限制了涨幅。（数值为 Alpha Vantage 美东收盘后报价）",
          "source": "Alpha Vantage 汇率；FXStreet",
          "url": "https://www.fxstreet.com/news/australian-dollar-climbs-to-06500-as-rba-minutes-temper-early-rate-cut-expectations-202612221649"
        }
      ]
    },
    {
      "id": "commodities",
      "title": "大宗商品",
      "items": [
        {
          "name": "布伦特原油",
          "value": "约 93.9 美元/桶",
          "change": "约 +3.6%",
          "asOf": "2026-12-22",
          "why": "有未经证实的消息说霍尔木兹海峡附近有油轮起火，市场担心中东供应。WTI 约 84.3 美元，涨约 3.3%。（3 月合约较低，约 91.5 美元）",
          "source": "aktiencheck 标普 500 当日分析",
          "url": "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-22-12-2026"
        },
        {
          "name": "黄金",
          "value": "约 3,613 美元/盎司",
          "change": "约 -0.6%",
          "asOf": "2026-12-22",
          "why": "2 月期货尾盘价。美债收益率停在 5% 以上，不付息的黄金继续承压，股市下跌和中东紧张也没有带来明显买盘。",
          "source": "The Company Chronicle 收盘报道",
          "url": "https://thecompanychronicle.com/story/stocks-close-chips-nvidia-cadence-sp500-december-22-2026"
        }
      ]
    },
    {
      "id": "crypto",
      "title": "加密货币",
      "items": [
        {
          "name": "比特币 BTC",
          "value": "约 47,000 美元（美股收盘时）",
          "change": "约 +4.5%（对比周一美股收盘）",
          "asOf": "2026-12-22",
          "why": "美东下午 3:25 起突然拉升，收盘后最高到 48,337 美元，布里斯班周三早上约 4.9 万美元。交易员归因于 Anthropic 公布的一批抗量子密码研究笔记，以及做空仓位被强平，但没有证据证明是笔记带动的。",
          "source": "Bitcoin Magazine；CoinGecko",
          "url": "https://bitcoinmagazine.com/markets/bitcoin-price-soars-past-48000"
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
      "date": "2027-01-03",
      "brisbane": "最早 1 月 3 日前后（美东 1 月 2 日），取决于法案何时送达总统",
      "title": "特朗普签署对华芯片出口法案的期限",
      "kind": "政策",
      "why": "法案送达后总统有 10 天（不算周日）决定；如果 12 月 22 日送达，第 10 天是美东 1 月 2 日。送得更晚就会碰上本届国会 1 月 3 日结束，不签的话法案可能作废（法律上有争议）。结果直接影响芯片和设备股。",
      "source": "Tech Times",
      "url": "https://www.techtimes.com/articles/332842/20261222/chip-export-bill-passed-331-0-can-die-unsigned-if-donald-trump-gets-it-after-tuesday.htm",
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
      "session": "2026-12-22",
      "sessionLabel": "美东周二收盘，即布里斯班周三早上（澳股是周二澳交所收盘）",
      "threshold": 3.5,
      "summary": "自选名单里这天有 5 只涨超 3.5%、33 只跌超 3.5%（按每日看盘收盘价算）。逐只的原因分析稍后补上。",
      "source": "每日看盘收盘价（Yahoo Finance）",
      "url": "https://finance.yahoo.com/markets/stocks/most-active/",
      "gainers": [
        {
          "symbol": "SOXS",
          "name": "三倍做空半导体 ETF",
          "kind": "基金",
          "change": "+13.91%",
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
          "symbol": "BITX",
          "name": "两倍做多比特币 ETF",
          "kind": "基金",
          "change": "+10.65%",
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
          "change": "+9.95%",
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
          "symbol": "UUUU",
          "name": "Energy Fuels",
          "kind": "公司",
          "change": "+4.64%",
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
          "symbol": "ZTO",
          "name": "中通快递",
          "kind": "公司",
          "change": "+3.86%",
          "about": "中通快递（ZTO Express）是中国包裹量最大的快递公司，市场份额约 20%，采用加盟网点 + 自营干线运输和分拣中心的模式，另做快运、仓储和国际货代。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/ZTO/"
            ]
          ],
          "pending": true
        }
      ],
      "losers": [
        {
          "symbol": "SOXL",
          "name": "三倍做多半导体 ETF",
          "kind": "基金",
          "change": "−13.77%",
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
          "symbol": "COHR",
          "name": "Coherent 高意",
          "kind": "公司",
          "change": "−12.62%",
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
          "symbol": "SNPS",
          "name": "新思科技",
          "kind": "公司",
          "change": "−10.68%",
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
          "symbol": "SBIT",
          "name": "两倍做空比特币 ETF",
          "kind": "基金",
          "change": "−10.60%",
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
          "symbol": "DJT",
          "name": "特朗普媒体",
          "kind": "公司",
          "change": "−10.37%",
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
          "symbol": "IONQ",
          "name": "IonQ",
          "kind": "公司",
          "change": "−9.74%",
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
          "symbol": "SERV",
          "name": "Serve 机器人",
          "kind": "公司",
          "change": "−9.66%",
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
          "symbol": "LUNR",
          "name": "Intuitive Machines",
          "kind": "公司",
          "change": "−9.02%",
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
          "symbol": "ASTS",
          "name": "AST 太空移动",
          "kind": "公司",
          "change": "−8.25%",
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
          "symbol": "SOUN",
          "name": "SoundHound",
          "kind": "公司",
          "change": "−8.13%",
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
          "symbol": "LITE",
          "name": "Lumentum",
          "kind": "公司",
          "change": "−8.12%",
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
          "symbol": "BBAI",
          "name": "BigBear.ai",
          "kind": "公司",
          "change": "−7.78%",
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
          "symbol": "MRVL",
          "name": "迈威尔",
          "kind": "公司",
          "change": "−7.64%",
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
          "symbol": "CRDO",
          "name": "Credo",
          "kind": "公司",
          "change": "−7.46%",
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
          "symbol": "ETHD",
          "name": "两倍做空以太坊 ETF",
          "kind": "基金",
          "change": "−7.21%",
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
          "symbol": "ALAB",
          "name": "Astera Labs",
          "kind": "公司",
          "change": "−7.19%",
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
          "symbol": "ANT",
          "name": "Anthropic",
          "kind": "公司",
          "change": "−7.17%",
          "about": "Anthropic 是一家人工智能公司，2021 年成立，总部在旧金山，2026 年 11 月 19 日在纳斯达克上市。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/ANT/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "VRT",
          "name": "维谛技术",
          "kind": "公司",
          "change": "−6.85%",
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
          "symbol": "PONY",
          "name": "小马智行",
          "kind": "公司",
          "change": "−6.77%",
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
          "symbol": "NBIS",
          "name": "Nebius",
          "kind": "公司",
          "change": "−6.38%",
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
          "symbol": "APLD",
          "name": "Applied Digital",
          "kind": "公司",
          "change": "−6.15%",
          "about": "Applied Digital 是美国 AI 数据中心开发商，在北达科他州等地建设和运营高性能计算（HPC）数据中心（Polaris Forge 园区）。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/APLD/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "SNDK",
          "name": "闪迪",
          "kind": "公司",
          "change": "−6.00%",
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
          "symbol": "AMD",
          "name": "AMD 超威",
          "kind": "公司",
          "change": "−5.80%",
          "about": "AMD（超威半导体）是美国芯片设计公司，总部在加州圣克拉拉，芯片主要由台积电代工。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/AMD/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "BITI",
          "name": "做空比特币 ETF",
          "kind": "基金",
          "change": "−5.31%",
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
          "symbol": "ARM",
          "name": "Arm",
          "kind": "公司",
          "change": "−5.11%",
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
          "symbol": "SMH",
          "name": "半导体 ETF",
          "kind": "基金",
          "change": "−4.74%",
          "about": "SMH 是 VanEck 发行的半导体 ETF，跟踪 MVIS 美国上市半导体 25 指数。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/SMH/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "CRWV",
          "name": "CoreWeave",
          "kind": "公司",
          "change": "−4.72%",
          "about": "CoreWeave 是美国最大的「新云」AI 算力公司，总部在新泽西州利文斯顿，原本做以太坊挖矿，后来转型。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/CRWV/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "NVDA",
          "name": "英伟达",
          "kind": "公司",
          "change": "−4.60%",
          "about": "英伟达是全球最大的 AI 芯片公司，总部在加州圣克拉拉，1993 年由黄仁勋等人创立。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/NVDA/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "SKHY",
          "name": "SK 海力士",
          "kind": "公司",
          "change": "−4.59%",
          "about": "SK 海力士是韩国存储芯片公司，属于 SK 集团，总部在韩国利川，主要在韩国证券交易所交易，2026 年 7 月在美国纳斯达克发行 ADR（代码 SKHY。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/SKHY/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "ASML",
          "name": "阿斯麦",
          "kind": "公司",
          "change": "−4.16%",
          "about": "阿斯麦是荷兰的芯片制造设备公司，总部在费尔德霍芬，是全球唯一能造 EUV 极紫外光刻机的厂商，光刻机是生产先进芯片最关键的设备。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/ASML/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "INDI",
          "name": "indie 半导体",
          "kind": "公司",
          "change": "−4.07%",
          "about": "indie Semiconductor 是美国汽车芯片公司，设计用于高级驾驶辅助（ADAS）、自动驾驶、车内监控、车联网和电动化的芯片和软件。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/INDI/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "INTC",
          "name": "英特尔",
          "kind": "公司",
          "change": "−3.94%",
          "about": "英特尔是美国老牌芯片公司，总部在加州圣克拉拉，主要设计和制造电脑和服务器用的 CPU 处理器。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/INTC/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "TQQQ",
          "name": "三倍做多纳指 100 ETF",
          "kind": "基金",
          "change": "−3.89%",
          "about": "TQQQ 是 ProShares 发行的三倍做多纳斯达克 100 ETF，目标是每天提供纳斯达克 100 指数当日涨幅的三倍，通过持有成分股加掉期和期货实现。",
          "why": "原因分析稍后补上：收盘价刚到，AI 会在一两个小时内查当天的公开报道写好。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/TQQQ/"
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
      "session": "2026-12-22",
      "sessionLabel": "美东周二收盘，即布里斯班周三早上",
      "index": "标普 500 当天 -0.42%（收 7,318.07）",
      "summary": "AI 分析：标普 500 结束四连涨，但不是普跌，上涨的股票比下跌的多一百多只。跌得最多的五只全在半导体与 AI 链条上：对华芯片出口法案等特朗普签署，市场担心管制从芯片、设备扩大到设计软件和光通信，楷登电子跌近 14%，费城半导体指数跌 4.57%。涨幅榜由天然气和石油股领头，天气转冷和中东局势推高能源价格。",
      "source": "aktiencheck 标普 500 当日分析；Unusual Whales 收盘报道核对",
      "url": "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-22-12-2026",
      "gainers": [
        {
          "symbol": "EXE",
          "name": "Expand Energy",
          "kind": "公司",
          "change": "+4.96%",
          "about": "美国最大的天然气生产商之一，由切萨皮克能源和西南能源合并而成。",
          "why": "没有查到公司自身的消息。天气预报转冷、取暖需求预期上升，带动天然气涨价，天然气生产商一起上涨；油价大涨也让能源成为当天最强板块。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-22-12-2026"
            ],
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-expand-energy-nasdaq-exe-stock-jumps-35-still-a-buy-2026-12-22/"
            ]
          ]
        },
        {
          "symbol": "EQT",
          "name": "EQT 能源",
          "kind": "公司",
          "change": "+4.42%",
          "about": "美国大型天然气生产商，主要在阿巴拉契亚地区开采，也有输气管道。",
          "why": "天气预报转冷推高天然气期货，加上每日产量小幅下降、液化天然气出口保持高位。公司正以全股票方式收购 Range Resources，约 130 亿美元，预计明年一季度完成。",
          "sources": [
            [
              "Kalkine",
              "https://kalkine.com/news/energy/why-is-eqt-nyseeqt-up-333-as-colder-forecasts-lift-natural-gas"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-22-12-2026"
            ]
          ]
        },
        {
          "symbol": "GILD",
          "name": "吉利德科学 Gilead",
          "kind": "公司",
          "change": "+3.76%",
          "about": "美国生物制药公司，主要做艾滋病、肝炎和癌症药物。",
          "why": "美国药监局加速批准它的细胞疗法 Zenddmya，用于复发或难治的多发性骨髓瘤（一种血癌），只需一次输注。这是当天少有的公司自身利好。",
          "sources": [
            [
              "吉利德公告",
              "https://investors.gilead.com/news/news-details/2026/FDA-Approves-ZENDDMYA-anitocabtagene-autoleucel-or-anito-cel-a-Single-Infusion-CAR-T-Cell-Therapy-for-Relapsed-or-Refractory-Multiple-Myeloma/default.aspx"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-22-12-2026"
            ]
          ]
        },
        {
          "symbol": "OXY",
          "name": "西方石油",
          "kind": "公司",
          "change": "+2.73%",
          "about": "美国大型石油和天然气生产商，主力在二叠纪盆地。",
          "why": "没有查到公司自身的消息，主要跟随油价：霍尔木兹海峡附近传出油轮起火的未证实消息，布伦特原油涨约 3.6%，能源板块领涨。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-22-12-2026"
            ]
          ]
        },
        {
          "symbol": "HCA",
          "name": "HCA 医疗",
          "kind": "公司",
          "change": "+2.72%",
          "about": "美国最大的营利性连锁医院集团。",
          "why": "没有查到公司自身的消息。芯片股大跌时，资金偏向和 AI、出口管制无关的股票，这可能帮了它，但报道没有给出确定原因。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-22-12-2026"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "CDNS",
          "name": "楷登电子 Cadence",
          "kind": "公司",
          "change": "-13.86%",
          "about": "芯片设计软件（EDA）两大厂商之一，另一家是新思科技。",
          "why": "2008 年 12 月以来最差一天。对华芯片出口法案没有点名设计软件，但市场担心卖给部分中国芯片厂的软件也会被管到；中国约占它收入的 16%，估值又高。具体范围要等商务部定规则，没有查到公司自身的利空。",
          "sources": [
            [
              "AI Stock Wire",
              "https://aistockwire.com/blog/cadence-cdns-synopsys-snps-stock-worst-day-chip-export-bill-december-2026"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-22-12-2026"
            ]
          ]
        },
        {
          "symbol": "COHR",
          "name": "Coherent 高意",
          "kind": "公司",
          "change": "-12.62%",
          "about": "美国光学和激光公司，卖数据中心光模块、光通信器件和工业激光器。",
          "why": "国会通过收紧对华芯片出口的法案，芯片板块普遍下跌，它跌得更重：中国约占收入 11%，而且生产光芯片要用的磷化铟，出口许可由中国掌握，市场担心反制。没有查到其他公司利空。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-22-12-2026"
            ],
            [
              "Invezz",
              "https://invezz.com/news/2026/12/22/coherent-stock-plunges-14-as-us-chip-export-curbs-trigger-ai-selloff/"
            ]
          ]
        },
        {
          "symbol": "SNPS",
          "name": "新思科技",
          "kind": "公司",
          "change": "-10.68%",
          "about": "全球两大芯片设计软件（EDA）厂商之一，另一家是楷登电子（Cadence）。",
          "why": "和楷登电子同一个原因：市场担心对华出口法案会管到芯片设计软件。中国约占它收入的 10%，而它的 2027 年目标是按出口规则不再变化来定的。",
          "sources": [
            [
              "AI Stock Wire",
              "https://aistockwire.com/blog/cadence-cdns-synopsys-snps-stock-worst-day-chip-export-bill-december-2026"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-22-12-2026"
            ]
          ]
        },
        {
          "symbol": "TER",
          "name": "泰瑞达",
          "kind": "公司",
          "change": "-8.35%",
          "about": "做半导体测试设备和工业机器人的公司，AI 芯片和存储芯片测试是重点业务。",
          "why": "没有查到公司自身的消息。国会通过收紧对华芯片出口的法案，芯片板块普遍下跌，设备股受影响更直接；它过去一个月涨了约 19%，回落也更快。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9267867/teradyne-ter-stock-falls-9-on-chip-equipment-worries"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-22-12-2026"
            ]
          ]
        },
        {
          "symbol": "LITE",
          "name": "Lumentum",
          "kind": "公司",
          "change": "-8.12%",
          "about": "美国光通信和激光公司，卖数据中心和电信网络用的光模块、光芯片和激光器。",
          "why": "迈威尔正用股票收购它，迈威尔当天跌 7.6%，收购价值跟着缩水；交易还在反垄断审查，加上芯片和光通信股普遍下跌。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-22-12-2026"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-chip-export-bill-tech-selloff-2026-12-22"
            ]
          ]
        }
      ]
    },
    {
      "id": "ndx",
      "title": "美股 · 纳斯达克 100",
      "universe": "纳斯达克 100 成分股",
      "session": "2026-12-22",
      "sessionLabel": "美东周二收盘，即布里斯班周三早上",
      "index": "纳斯达克 100 当天 -1.33%（收 27,528.26）",
      "summary": "AI 分析：芯片股让纳指 100 跌得比标普 500 多，盘中一度跌约 2%，尾盘收回一部分。跌得最多的五只里有四只来自半导体与 AI 链条，两家芯片设计软件公司跌超 10%；英伟达跌 4.6%，信用评级还被标普全球下调，Anthropic 跌 7.2%。Strategy 靠比特币尾盘拉升逆势涨 6%。",
      "source": "finanzen.net 纳指 100 收盘",
      "url": "https://www.finanzen.net/nachricht/aktien/schwacher-handel-in-new-york-nasdaq-100-faellt-zum-ende-des-dienstagshandels-16129983",
      "gainers": [
        {
          "symbol": "MSTR",
          "name": "Strategy（原 MicroStrategy）",
          "kind": "公司",
          "change": "+6.09%",
          "about": "大量持有比特币的公司，股价基本跟着比特币走。",
          "why": "比特币尾盘突然拉升，美股收盘时比前一天涨约 4.5%，它跟着放大上涨。公司周一披露又买了 1,500 枚，共持有 85.5 万枚，平均成本 75,340 美元，仍高于现价。",
          "sources": [
            [
              "Benzinga",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64378442/strategy-stock-rises-with-bitcoin-what-to-know"
            ],
            [
              "Bitcoin Magazine",
              "https://bitcoinmagazine.com/markets/bitcoin-price-soars-past-48000"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/schwacher-handel-in-new-york-nasdaq-100-faellt-zum-ende-des-dienstagshandels-16129983"
            ]
          ]
        },
        {
          "symbol": "GILD",
          "name": "吉利德科学 Gilead",
          "kind": "公司",
          "change": "+3.76%",
          "about": "美国生物制药公司，主要做艾滋病、肝炎和癌症药物。",
          "why": "美国药监局加速批准它的细胞疗法 Zenddmya，用于复发或难治的多发性骨髓瘤（一种血癌），只需一次输注。这是当天少有的公司自身利好。",
          "sources": [
            [
              "吉利德公告",
              "https://investors.gilead.com/news/news-details/2026/FDA-Approves-ZENDDMYA-anitocabtagene-autoleucel-or-anito-cel-a-Single-Infusion-CAR-T-Cell-Therapy-for-Relapsed-or-Refractory-Multiple-Myeloma/default.aspx"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-22-12-2026"
            ]
          ]
        },
        {
          "symbol": "CMCSA",
          "name": "Comcast 康卡斯特",
          "kind": "公司",
          "change": "+2.67%",
          "about": "美国最大的有线电视和宽带公司之一，也拥有 NBC 环球和环球影城。",
          "why": "没有查到带动股价的公司消息。通信服务是当天较强的板块，涨约 0.9%；联席 CEO 罗伯茨在出售分拆出去的 Versant 股份，但报道没有把上涨归因于此。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-22-12-2026"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-chip-export-bill-tech-selloff-2026-12-22"
            ]
          ]
        },
        {
          "symbol": "MNST",
          "name": "怪物饮料",
          "kind": "公司",
          "change": "+2.18%",
          "about": "美国能量饮料公司，主打 Monster 品牌。",
          "why": "没有查到当天的公司消息。必需消费品板块涨约 0.8%，属于避开芯片股的方向；BTIG 上周五刚首次覆盖，给买入评级、目标价 53 美元。",
          "sources": [
            [
              "BBNS",
              "https://baseballnewssource.com/2026/12/21/monster-beverage-nasdaqmnst-stock-rated-buy-in-new-coverage-at-btig-research/11388465.html"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/schwacher-handel-in-new-york-nasdaq-100-faellt-zum-ende-des-dienstagshandels-16129983"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-chip-export-bill-tech-selloff-2026-12-22"
            ]
          ]
        },
        {
          "symbol": "ADSK",
          "name": "Autodesk",
          "kind": "公司",
          "change": "+1.92%",
          "about": "设计软件公司，产品有 AutoCAD、Revit 等，用于建筑、工程和制造设计。",
          "why": "没有查到公司新消息，属于反弹：周一因市场担心新的 AI 模型会抢走三维建模软件的生意，跌了约 3%。",
          "sources": [
            [
              "Kalkine",
              "https://kalkine.com/news/technology/autodesk-nasdaqadsk-stock-edges-higher-today-as-it-rebounds-from-ai-model-worries"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/schwacher-handel-in-new-york-nasdaq-100-faellt-zum-ende-des-dienstagshandels-16129983"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "CDNS",
          "name": "楷登电子 Cadence",
          "kind": "公司",
          "change": "-13.86%",
          "about": "芯片设计软件（EDA）两大厂商之一，另一家是新思科技。",
          "why": "2008 年 12 月以来最差一天。对华芯片出口法案没有点名设计软件，但市场担心卖给部分中国芯片厂的软件也会被管到；中国约占它收入的 16%，估值又高。具体范围要等商务部定规则，没有查到公司自身的利空。",
          "sources": [
            [
              "AI Stock Wire",
              "https://aistockwire.com/blog/cadence-cdns-synopsys-snps-stock-worst-day-chip-export-bill-december-2026"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-22-12-2026"
            ]
          ]
        },
        {
          "symbol": "SNPS",
          "name": "新思科技",
          "kind": "公司",
          "change": "-10.68%",
          "about": "全球两大芯片设计软件（EDA）厂商之一，另一家是楷登电子（Cadence）。",
          "why": "和楷登电子同一个原因：市场担心对华出口法案会管到芯片设计软件。中国约占它收入的 10%，而它的 2027 年目标是按出口规则不再变化来定的。",
          "sources": [
            [
              "AI Stock Wire",
              "https://aistockwire.com/blog/cadence-cdns-synopsys-snps-stock-worst-day-chip-export-bill-december-2026"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-22-12-2026"
            ]
          ]
        },
        {
          "symbol": "TER",
          "name": "泰瑞达",
          "kind": "公司",
          "change": "-8.35%",
          "about": "做半导体测试设备和工业机器人的公司，AI 芯片和存储芯片测试是重点业务。",
          "why": "没有查到公司自身的消息。国会通过收紧对华芯片出口的法案，芯片板块普遍下跌，设备股受影响更直接；它过去一个月涨了约 19%，回落也更快。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9267867/teradyne-ter-stock-falls-9-on-chip-equipment-worries"
            ],
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-22-12-2026"
            ]
          ]
        },
        {
          "symbol": "LITE",
          "name": "Lumentum",
          "kind": "公司",
          "change": "-8.12%",
          "about": "美国光通信和激光公司，卖数据中心和电信网络用的光模块、光芯片和激光器。",
          "why": "迈威尔正用股票收购它，迈威尔当天跌 7.6%，收购价值跟着缩水；交易还在反垄断审查，加上芯片和光通信股普遍下跌。",
          "sources": [
            [
              "aktiencheck 标普 500 当日分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-22-12-2026"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-chip-export-bill-tech-selloff-2026-12-22"
            ]
          ]
        },
        {
          "symbol": "RKLB",
          "name": "火箭实验室 Rocket Lab",
          "kind": "公司",
          "change": "-7.98%",
          "about": "小型火箭发射和卫星零部件公司，正在研发中型火箭 Neutron。",
          "why": "没有查到公司自身的消息。芯片股大跌后，资金撤出高波动的成长股，太空股一起走弱，AST 太空移动和 Intuitive Machines 盘中也跌 8%–9%。",
          "sources": [
            [
              "Yahoo Finance",
              "https://finance.yahoo.com/markets/stocks/articles/rocket-lab-down-8-today-185641185.html"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/schwacher-handel-in-new-york-nasdaq-100-faellt-zum-ende-des-dienstagshandels-16129983"
            ]
          ]
        }
      ]
    }
  ]
};
// 有往日记录的美股交易日，最新的在前。内容在 market-history.js，点开往日时才读取。
export const historyDays = ["2026-12-22","2026-12-21","2026-12-18","2026-12-17","2026-12-16","2026-12-15","2026-12-14","2026-12-11","2026-12-10","2026-12-09","2026-12-08","2026-12-07","2026-12-04"];
