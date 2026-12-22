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
      "summary": "AI 分析：自选名单里 5 只涨超 3.5%、33 只跌超 3.5%。主线是国会通过、等特朗普签署的对华芯片出口法案：芯片、设计软件、光通信和 AI 算力股一起大跌，新思科技和 Coherent 跌超 10%。上周涨得多的太空、量子和小型 AI 股也在回吐。上涨的很少：比特币尾盘拉升带动两倍做多产品，稀土题材带动 Energy Fuels，中通快递随中概股走强。",
      "source": "每日看盘收盘价（Yahoo Finance）；原因见每只股票的来源",
      "url": "https://thecompanychronicle.com/story/stocks-close-chips-nvidia-cadence-sp500-december-22-2026",
      "gainers": [
        {
          "symbol": "SOXS",
          "name": "三倍做空半导体 ETF",
          "kind": "基金",
          "change": "+13.91%",
          "about": "Direxion 发行的三倍做空半导体 ETF，半导体指数当天跌 1%，它大约涨 3%。",
          "why": "半导体股大跌，反向产品跟着大涨。国会通过的对华芯片出口法案在等特朗普签署，中国商务部警告会反制，费城半导体指数跌 4.57%，它大约放大三倍。",
          "sources": [
            [
              "The Company Chronicle 收盘报道",
              "https://thecompanychronicle.com/story/stocks-close-chips-nvidia-cadence-sp500-december-22-2026"
            ]
          ]
        },
        {
          "symbol": "BITX",
          "name": "两倍做多比特币 ETF",
          "kind": "基金",
          "change": "+10.65%",
          "about": "Volatility Shares 发行的两倍做多比特币 ETF，比特币当天涨 1%，它大约涨 2%。",
          "why": "比特币在美东下午 3:25 起突然拉升，美股收盘时到约 4.7 万美元，比周一收盘高约 4.5%，两倍产品放大涨幅。交易员提到 Anthropic 公布的抗量子密码研究笔记和空头被强平，但没有证据证明是笔记带动的。",
          "sources": [
            [
              "Bitcoin Magazine",
              "https://bitcoinmagazine.com/markets/bitcoin-price-soars-past-48000"
            ],
            [
              "Finwire",
              "https://finwire.io/news/stock-markets-news/crypto-stocks-rally-as-bitcoin-jumps-on-anthropic-quantum-research"
            ]
          ]
        },
        {
          "symbol": "BITU",
          "name": "两倍做多比特币 ETF（ProShares）",
          "kind": "基金",
          "change": "+9.95%",
          "about": "ProShares 发行的两倍做多比特币 ETF，比特币当天涨 1%，它大约涨 2%。",
          "why": "和 BITX 同一原因：比特币尾盘突然拉升，收盘时比周一高约 4.5%，两倍产品放大涨幅。",
          "sources": [
            [
              "Bitcoin Magazine",
              "https://bitcoinmagazine.com/markets/bitcoin-price-soars-past-48000"
            ]
          ]
        },
        {
          "symbol": "UUUU",
          "name": "Energy Fuels",
          "kind": "公司",
          "change": "+4.64%",
          "about": "美国铀和稀土生产商，在犹他州运营 White Mesa 加工厂，提炼铀，也分离稀土。",
          "why": "中国商务部警告会反制芯片法案后，资金押注稀土可能成为反制手段，美国本土稀土股普遍大涨，MP Materials 涨 16%。但中国并没有提到稀土。公司周一还宣布买入约 1,048 吨澳洲独居石（稀土原料），预计明年初运到。",
          "sources": [
            [
              "FinancialMarkets",
              "https://www.financialmarkets.com/article/rare-earth-stocks-surged-after-beijing-threatened-to-answer-the-chip-bill-china"
            ],
            [
              "Yahoo Finance",
              "https://finance.yahoo.com/energy/articles/uuuu-stock-gains-energy-fuels-132928030.html"
            ]
          ]
        },
        {
          "symbol": "ZTO",
          "name": "中通快递",
          "kind": "公司",
          "change": "+3.86%",
          "about": "中国包裹量最大的快递公司，用加盟网点加自营干线和分拣中心的模式，也做快运和仓储。",
          "why": "没有查到公司自身的消息。中概股当天逆市走强，纳斯达克中国金龙指数涨 1.24%，领涨的多是快递、消费和娱乐公司，和芯片管制关系不大。",
          "sources": [
            [
              "星岛环球网",
              "https://m.stnn.cc/detail/6b2af0108f9d2b19ddb32e64.html"
            ],
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9268290/zto-express-cayman-zto-up-39-and-still-undervalued"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "SOXL",
          "name": "三倍做多半导体 ETF",
          "kind": "基金",
          "change": "−13.77%",
          "about": "Direxion 发行的三倍做多半导体 ETF，半导体指数当天跌 1%，它大约跌 3%。",
          "why": "对华芯片出口法案送到特朗普桌上，芯片股普遍大跌，费城半导体指数跌 4.57%，三倍产品把跌幅放大。",
          "sources": [
            [
              "The Company Chronicle 收盘报道",
              "https://thecompanychronicle.com/story/stocks-close-chips-nvidia-cadence-sp500-december-22-2026"
            ]
          ]
        },
        {
          "symbol": "COHR",
          "name": "Coherent 高意",
          "kind": "公司",
          "change": "−12.62%",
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
          "change": "−10.68%",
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
          "symbol": "SBIT",
          "name": "两倍做空比特币 ETF",
          "kind": "基金",
          "change": "−10.60%",
          "about": "ProShares 发行的两倍做空比特币 ETF，比特币当天涨 1%，它大约跌 2%。",
          "why": "比特币尾盘突然拉升，美股收盘时比周一高约 4.5%，两倍做空产品反向大跌。",
          "sources": [
            [
              "Bitcoin Magazine",
              "https://bitcoinmagazine.com/markets/bitcoin-price-soars-past-48000"
            ],
            [
              "Finwire",
              "https://finwire.io/news/stock-markets-news/crypto-stocks-rally-as-bitcoin-jumps-on-anthropic-quantum-research"
            ]
          ]
        },
        {
          "symbol": "DJT",
          "name": "特朗普媒体",
          "kind": "公司",
          "change": "−10.37%",
          "about": "特朗普媒体科技集团，运营社交平台 Truth Social 和流媒体 Truth+，12 月 16 日完成和核聚变公司 TAE 的合并。",
          "why": "没有查到当天的单一导火索，延续跌势：收 2.42 美元，跌破 52 周低点。报道提到公司持续亏损、自由现金流为负，长期靠增发股票维持；和 TAE 合并时又新发约 2.46 亿股，摊薄了老股东。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9268021/djt-stock-sinks-9-breaks-below-52week-low-of-268"
            ],
            [
              "FinanceFeeds",
              "https://financefeeds.com/djt-stock-after-the-tae-merger-closed-co-ceos-fusion-and-a-review-of-truth-social/"
            ]
          ]
        },
        {
          "symbol": "IONQ",
          "name": "IonQ",
          "kind": "公司",
          "change": "−9.74%",
          "about": "美国量子计算公司，用离子阱技术造量子计算机，通过云平台和直接销售提供算力。",
          "why": "公司提交文件，为一名现有股东登记转售约 345 万股。没有新增股票，但市场担心多出卖盘。它过去一个月涨了约 60%，又碰上科技股抛售，其他量子股也一起回落。",
          "sources": [
            [
              "GazeWire",
              "https://gazewire.com/economy/capital-markets/ionq-falls-9-as-resale-filing-adds-a-supply-overhang-to-chip-policy-selloff"
            ],
            [
              "24/7 Wall St.",
              "https://247wallst.com/investing/2026/12/22/ionq-sinks-9-after-registering-3-45-million-shares-for-resale-by-an-existing-holder-as-chip-curbs-weigh-on-tech-stocks/"
            ]
          ]
        },
        {
          "symbol": "SERV",
          "name": "Serve 机器人",
          "kind": "公司",
          "change": "−9.66%",
          "about": "美国人行道配送机器人公司，用自动驾驶小车为 DoorDash、Grubhub 等平台送外卖。",
          "why": "没有查到公司自身的消息。报道认为是急涨后的获利了结：它 12 月 17 日涨约 22%，周一又涨 7.9%，当天随高风险科技股回吐。",
          "sources": [
            [
              "Kalkine",
              "https://kalkine.com/news/artificial-intelligence/why-is-serve-robotics-nasdaqserv-down-687-after-a-sharp-two-session-rally"
            ]
          ]
        },
        {
          "symbol": "LUNR",
          "name": "Intuitive Machines",
          "kind": "公司",
          "change": "−9.02%",
          "about": "美国太空公司，设计和运营月球着陆器，为 NASA 和商业客户把载荷送上月球。",
          "why": "没有查到公司自身的消息。太空股当天普遍走弱，火箭实验室跌约 8%；它前三个交易日连涨，周五一天就涨了 15.5%，这次回吐了一部分。",
          "sources": [
            [
              "The Lincolnian",
              "https://www.thelincolnianonline.com/2026/12/22/intuitive-machines-nasdaqlunr-stock-price-down-8-6-whats-next.html"
            ],
            [
              "24/7 Wall St.",
              "https://247wallst.com/investing/2026/12/22/rocket-lab-is-down-8-today-and-19-this-year-as-space-stocks-slide-what-will-it-take-to-get-rklb-stock-back-to-70/"
            ]
          ]
        },
        {
          "symbol": "ASTS",
          "name": "AST 太空移动",
          "kind": "公司",
          "change": "−8.25%",
          "about": "美国卫星通信公司，用大型低轨卫星直接给普通手机提供信号和上网，补上没有地面基站的地方。",
          "why": "没有查到新的利空，像是获利了结：周一因被三大运营商的合资公司选为卫星伙伴，大涨 16.8%，当天成长股又普遍下跌。那份协议不排他，也还没签正式合同。",
          "sources": [
            [
              "24/7 Wall St.",
              "https://247wallst.com/investing/2026/12/22/ast-spacemobile-is-down-7-today-and-58-this-year-despite-a-big-three-wireless-carrier-win-can-asts-hit-53-by-2028/"
            ]
          ]
        },
        {
          "symbol": "SOUN",
          "name": "SoundHound",
          "kind": "公司",
          "change": "−8.13%",
          "about": "美国语音 AI 公司，给汽车、餐厅点餐和客服中心提供语音助手和 AI 客服。",
          "why": "没有查到公司自身的消息。芯片法案拖累 AI 股整体回落，它从 12 月 16 日的低点连涨三天后，回吐了部分涨幅。",
          "sources": [
            [
              "Kalkine",
              "https://kalkine.com/news/artificial-intelligence/soundhound-ai-nasdaqsoun-stock-falls-5-today-as-ai-software-names-give-back-part-of-the-rally"
            ],
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-soundhound-ai-nasdaq-soun-stock-falls-83-heres-what-happened-2026-12-22/"
            ]
          ]
        },
        {
          "symbol": "LITE",
          "name": "Lumentum",
          "kind": "公司",
          "change": "−8.12%",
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
          "symbol": "BBAI",
          "name": "BigBear.ai",
          "kind": "公司",
          "change": "−7.78%",
          "about": "美国 AI 决策软件公司，主要客户是国防和国家安全部门，也做机场和边境的人脸识别、安检。",
          "why": "没有查到公司当天的消息。它上周五在没有公司新闻的情况下涨了 15%，周末被 Wall Street Zen 从持有降到卖出；周二 AI 股普遍下跌，低价小盘股可能因此继续回吐。",
          "sources": [
            [
              "Defense World",
              "https://www.defenseworld.net/2026/12/19/bigbear-ai-nysebbai-stock-rating-cut-to-sell-at-wall-street-zen.html"
            ],
            [
              "Kalkine",
              "https://kalkine.com/news/artificial-intelligence/bigbearai-nysebbai-catches-a-bid-as-traders-embrace-low-priced-ai-plays"
            ]
          ]
        },
        {
          "symbol": "MRVL",
          "name": "迈威尔",
          "kind": "公司",
          "change": "−7.64%",
          "about": "美国芯片设计公司，主做数据中心的定制 AI 芯片、光通信和网络芯片，生产外包给台积电等。",
          "why": "市场担心对华芯片出口法案：上季约 43% 的收入发货到中国，虽然公司说产品一般不受管制。它又正用股票收购 Lumentum，两只股票一起跌。当天公司宣布安全芯片通过抗量子算法认证，没能托住股价。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9267651/marvell-stock-falls-7-as-china-chip-bill-overshadows-security-win"
            ],
            [
              "Yahoo Finance",
              "https://finance.yahoo.com/markets/stocks/articles/lumentum-sinks-8-marvell-congress-194103906.html"
            ]
          ]
        },
        {
          "symbol": "CRDO",
          "name": "Credo",
          "kind": "公司",
          "change": "−7.46%",
          "about": "高速连接芯片和线缆公司，产品用来连接 AI 数据中心里的服务器和交换机。",
          "why": "没有查到公司自身的消息。芯片法案引发板块抛售，做数据中心连接的同行迈威尔、Astera Labs 也跌超 7%；它前五天刚涨了约 9%，报道看作短线涨势的反转。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9267821/crdo-stock-falls-7-as-chip-selloff-spreads-across-peers"
            ]
          ]
        },
        {
          "symbol": "ETHD",
          "name": "两倍做空以太坊 ETF",
          "kind": "基金",
          "change": "−7.21%",
          "about": "ProShares 发行的两倍做空以太坊 ETF，以太坊当天涨 1%，它大约跌 2%。",
          "why": "以太坊跟随比特币在尾盘拉升，两倍做空产品反向下跌。加密市场当天有大量空头被强平，也推高了价格。",
          "sources": [
            [
              "Coinpaper",
              "https://coinpaper.com/41100/crypto-market-live-bitcoin-hits-49-000-as-zcash-ethereum-and-solana-rally"
            ],
            [
              "Bitcoin Magazine",
              "https://bitcoinmagazine.com/markets/bitcoin-price-soars-past-48000"
            ]
          ]
        },
        {
          "symbol": "ALAB",
          "name": "Astera Labs",
          "kind": "公司",
          "change": "−7.19%",
          "about": "做 AI 数据中心高速连接芯片的公司，帮助处理器、加速卡和内存之间传数据。",
          "why": "对华芯片出口法案让市场担心它的销售：报道统计，中国约占它收入的 29.8%，美国只占 2.3%。法案对它的实际影响还不清楚，没有查到其他公司利空。",
          "sources": [
            [
              "Invezz",
              "https://invezz.com/news/2026/12/22/astera-labs-stock-falls-on-china-chip-bill-is-a-rebound-ahead/"
            ]
          ]
        },
        {
          "symbol": "ANT",
          "name": "Anthropic",
          "kind": "公司",
          "change": "−7.17%",
          "about": "美国 AI 公司，开发 Claude 系列大模型，向企业和个人卖模型调用和订阅，2026 年 11 月在纳斯达克上市。",
          "why": "报道列出三个原因：芯片出口法案拖累整个 AI 板块、纳入纳指 100 后有人获利了结，以及 1 月有两批股票解禁，第一批在 1 月 5 日。前一天发布的新模型没能托住股价。",
          "sources": [
            [
              "Motley Fool",
              "https://www.fool.com/coverage/stock-market-today/2026/12/22/stock-market-today-dec-22-anthropic-falls-amid-tighter-ai-chip-export-limits/"
            ]
          ]
        },
        {
          "symbol": "VRT",
          "name": "维谛技术",
          "kind": "公司",
          "change": "−6.85%",
          "about": "美国数据中心设备公司，卖供电、散热和液冷系统。",
          "why": "没有查到公司自身的坏消息，主要跟随科技股抛售。做 AI 电力和散热配套的股票当天普遍回吐，股价收 181.71 美元，约为 52 周高点的一半。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9267930/vrt-shares-fall-7-as-tech-selloff-hits-vertiv"
            ]
          ]
        },
        {
          "symbol": "PONY",
          "name": "小马智行",
          "kind": "公司",
          "change": "−6.77%",
          "about": "中国自动驾驶公司，在北京、上海、广州、深圳运营无人驾驶出租车，也做自动驾驶卡车和技术授权。",
          "why": "没有查到公司当天的消息。周一因克罗地亚无人出租车扩大试运营涨了 8%，周二回吐了大部分；同一天中概股整体是涨的，所以不是中概股的普遍问题。",
          "sources": [
            [
              "长桥隔夜美股",
              "https://longbridge.com/en/news/309525933"
            ],
            [
              "Shattered.io",
              "https://shattered.io/pony-ai-verne-zagreb-fully-driverless-robotaxi-100-km-400-km-mid-2027-dec-21/"
            ]
          ]
        },
        {
          "symbol": "NBIS",
          "name": "Nebius",
          "kind": "公司",
          "change": "−6.38%",
          "about": "AI 云算力公司，用英伟达 GPU 建数据中心，出租给 AI 企业。",
          "why": "芯片法案有一条要求商务部制定规则，管理中国等地用户远程使用先进芯片，出租算力的公司因此受关注。当天以色列政府公布和它的 6 年、约 7.78 亿美元算力合同，也没能止跌；周一它刚被 Cantor 下调评级。",
          "sources": [
            [
              "24/7 Wall St.",
              "https://247wallst.com/investing/2026/12/22/nebius-falls-7-despite-landing-a-778-million-ai-computing-deal-with-israel-as-chip-curbs-rattle-ai-infrastructure-stocks/"
            ]
          ]
        },
        {
          "symbol": "APLD",
          "name": "Applied Digital",
          "kind": "公司",
          "change": "−6.15%",
          "about": "美国 AI 数据中心开发商，在北达科他州等地建设和出租高性能计算园区。",
          "why": "没有查到公司自身的新消息。市场担心靠借钱盖数据中心的公司融资太贵，同行 IREN 被 Cantor 把目标价从 47 美元砍到 24 美元，AI 股当天又普遍下跌。",
          "sources": [
            [
              "FX Leaders",
              "https://www.fxleaders.com/news/2026/12/22/applied-digital-apld-and-iren-stock-sink-toward-10-as-data-centre-funding-concerns-hit-ai-shares/"
            ]
          ]
        },
        {
          "symbol": "SNDK",
          "name": "闪迪",
          "kind": "公司",
          "change": "−6.00%",
          "about": "美国闪存公司，做固态硬盘和数据中心用的 NAND 闪存，2025 年从西部数据分拆上市。",
          "why": "存储股随芯片法案一起被抛售，虽然法案针对的是先进计算芯片，不是闪存。另一个担心是需求：美光 12 月 17 日说有几个因素影响闪存的短期需求，而闪迪没有内存业务可以弥补。",
          "sources": [
            [
              "Chip Dispatch",
              "https://chipdispatch.com/articles/sandisk-falls-7-5-to-84-95-as-export-bill-and-nand-worries-stack-up"
            ]
          ]
        },
        {
          "symbol": "AMD",
          "name": "AMD 超威",
          "kind": "公司",
          "change": "−5.80%",
          "about": "美国芯片设计公司，做电脑和服务器处理器，也是英伟达在 AI 芯片上的主要对手。",
          "why": "对华芯片出口法案等特朗普签署，市场担心丢掉中国生意、中国又会反制。不过公司财务长 12 月初说，中国数据中心 GPU 收入今年二、三季度都不大，2027 年展望也按这个假设。",
          "sources": [
            [
              "Invezz",
              "https://invezz.com/news/2026/12/22/why-intel-amd-shares-are-tumbling-on-tuesday/"
            ],
            [
              "The Company Chronicle 收盘报道",
              "https://thecompanychronicle.com/story/stocks-close-chips-nvidia-cadence-sp500-december-22-2026"
            ]
          ]
        },
        {
          "symbol": "BITI",
          "name": "做空比特币 ETF",
          "kind": "基金",
          "change": "−5.31%",
          "about": "ProShares 发行的一倍做空比特币 ETF，比特币当天涨 1%，它大约跌 1%。",
          "why": "比特币尾盘突然拉升，美股收盘时比周一高约 4.5%，做空产品反向下跌。",
          "sources": [
            [
              "Bitcoin Magazine",
              "https://bitcoinmagazine.com/markets/bitcoin-price-soars-past-48000"
            ]
          ]
        },
        {
          "symbol": "ARM",
          "name": "Arm",
          "kind": "公司",
          "change": "−5.11%",
          "about": "英国芯片架构公司，把处理器设计授权给手机和服务器芯片厂收取费用，软银是大股东。",
          "why": "随芯片板块一起下跌，没有查到新的公司利空。中国约占它上季收入的 15%，而且那部分收入同比已经下降 15%；股价 12 月 17 日刚涨了约 13%，也有回吐空间。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9267861/arms-china-revenue-fell-15-while-everything-else-grew-39"
            ],
            [
              "Benzinga",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64385950/why-is-arm-stock-falling-on-tuesday"
            ]
          ]
        },
        {
          "symbol": "SMH",
          "name": "半导体 ETF",
          "kind": "基金",
          "change": "−4.74%",
          "about": "VanEck 发行的半导体 ETF，一次买入 25 家在美国上市的大型芯片公司，不带杠杆。",
          "why": "对华芯片出口法案压低整个芯片板块，英伟达跌 4.6%、AMD 跌 5.8%、迈威尔跌 7.6%，基金跟着下跌。",
          "sources": [
            [
              "The Company Chronicle 收盘报道",
              "https://thecompanychronicle.com/story/stocks-close-chips-nvidia-cadence-sp500-december-22-2026"
            ]
          ]
        },
        {
          "symbol": "CRWV",
          "name": "CoreWeave",
          "kind": "公司",
          "change": "−4.72%",
          "about": "美国 AI 云算力公司，用英伟达 GPU 建数据中心，出租给大型科技和 AI 公司。",
          "why": "做空名人 Steve Eisman 警告它负债太高、最终可能破产；公司 9 月底总债务 475 亿美元。它周一起被移出纳指 100，指数基金要调仓，加上芯片法案拖累 AI 股。",
          "sources": [
            [
              "Invezz",
              "https://invezz.com/news/2026/12/22/coreweave-shares-slide-after-stark-warning-company-could-go-bankrupt"
            ]
          ]
        },
        {
          "symbol": "NVDA",
          "name": "英伟达",
          "kind": "公司",
          "change": "−4.60%",
          "about": "全球最大的 AI 芯片公司，卖数据中心 GPU、网络设备和配套软件。",
          "why": "国会通过的法案禁止向中国卖较先进的 Blackwell 芯片，还要求出口芯片能核实位置，中国商务部警告会反制。当天标普全球又把它的信用评级从 AA 降到 AA-，理由是内部控制缺陷和未结束的出口调查，但股价在降级前已经在跌。",
          "sources": [
            [
              "The Company Chronicle 收盘报道",
              "https://thecompanychronicle.com/story/stocks-close-chips-nvidia-cadence-sp500-december-22-2026"
            ],
            [
              "The Company Chronicle",
              "https://thecompanychronicle.com/story/sp-cuts-nvidia-credit-rating-aa-minus-negative-outlook"
            ]
          ]
        },
        {
          "symbol": "SKHY",
          "name": "SK 海力士",
          "kind": "公司",
          "change": "−4.59%",
          "about": "韩国存储芯片公司，AI 芯片用的高带宽内存（HBM）主要供应商之一，2026 年 7 月在美国上市。",
          "why": "韩国股价先跌 5.2%，美股跟跌。投资者担心芯片法案会影响它在中国的工厂：能不能拿到豁免，设备供应和维修会不会受限。",
          "sources": [
            [
              "Chip Dispatch",
              "https://chipdispatch.com/articles/house-sends-ai-chip-export-controls-to-trump-sk-hynix-tumbles-5-2"
            ]
          ]
        },
        {
          "symbol": "ASML",
          "name": "阿斯麦",
          "kind": "公司",
          "change": "−4.16%",
          "about": "荷兰芯片设备公司，全球唯一能造 EUV 极紫外光刻机的厂商。",
          "why": "芯片法案里的 MATCH 部分要求盟友同步限制对华设备，市场担心它向中国出货和维修 DUV 光刻机受阻。公司回应说，国会投票不会马上改变业务，2027 年扩产计划照旧。",
          "sources": [
            [
              "阿斯麦声明",
              "https://investor.asml.com/news-releases/news-release-details/asml-statement-match-act"
            ],
            [
              "Investrade 盘中点评",
              "https://investrade.com/mid-morning-look-december-22-2026/"
            ]
          ]
        },
        {
          "symbol": "INDI",
          "name": "indie 半导体",
          "kind": "公司",
          "change": "−4.07%",
          "about": "美国汽车芯片公司，做辅助驾驶、车内监控和车联网用的芯片。",
          "why": "没有查到公司自身的消息，主要随半导体板块下跌。它是 1 美元多的低价股，波动大，上周四、周五两天合计涨了约 20%，这次回吐一部分。",
          "sources": [
            [
              "The Company Chronicle 收盘报道",
              "https://thecompanychronicle.com/story/stocks-close-chips-nvidia-cadence-sp500-december-22-2026"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/INDI/"
            ]
          ]
        },
        {
          "symbol": "INTC",
          "name": "英特尔",
          "kind": "公司",
          "change": "−3.94%",
          "about": "美国老牌芯片公司，设计并制造电脑和服务器处理器，也做芯片代工。",
          "why": "路透报道，字节、阿里、腾讯等承诺买超过 200 万颗它的 AI 芯片，估计值 160 亿到 220 亿美元。但这还不是正式订单，新的出口法案又可能挡住这笔生意，股价随芯片板块下跌。",
          "sources": [
            [
              "The Next Web（引路透独家）",
              "https://thenextweb.com/news/intel-crescent-island-china-ai-chips-bytedance-alibaba-tencent-reuters"
            ],
            [
              "Invezz",
              "https://invezz.com/news/2026/12/22/why-intel-amd-shares-are-tumbling-on-tuesday/"
            ]
          ]
        },
        {
          "symbol": "TQQQ",
          "name": "三倍做多纳指 100 ETF",
          "kind": "基金",
          "change": "−3.89%",
          "about": "ProShares 发行的三倍做多纳斯达克 100 ETF，指数当天跌 1%，它大约跌 3%。",
          "why": "纳斯达克 100 当天跌 1.33%，三倍产品放大跌幅。拖累主要来自芯片和 AI 股：楷登电子跌近 14%，英伟达跌 4.6%。",
          "sources": [
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/schwacher-handel-in-new-york-nasdaq-100-faellt-zum-ende-des-dienstagshandels-16129983"
            ],
            [
              "The Company Chronicle 收盘报道",
              "https://thecompanychronicle.com/story/stocks-close-chips-nvidia-cadence-sp500-december-22-2026"
            ]
          ]
        }
      ]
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
