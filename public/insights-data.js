// 由 scripts/build-content.mjs 根据 content/ 生成，请勿直接修改。改 content/ 后运行 npm run content。
export const overview = {
  "asOf": "2026-12-11",
  "note": "每个美股交易日收盘后更新的快照，不是实时行情。数值来自公开报道，不同数据源可能有小差异；需要精确数字请点「核对」看原始来源。",
  "groups": [
    {
      "id": "equities",
      "title": "股市",
      "items": [
        {
          "name": "标普 500",
          "value": "7,066.17",
          "change": "+0.28%",
          "asOf": "2026-12-11",
          "why": "周四大跌后小幅反弹：芯片股回升、油价暴跌带动航空股大涨，但能源股跌近 5%、公用事业跌 2.5% 拖后腿；午盘一度涨约 1.1%，尾盘涨幅收窄。全周跌约 3.2%，距 10 月高点约 9.6%。",
          "source": "美联社收盘数据（Yahoo Finance）",
          "url": "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-212529439.html"
        },
        {
          "name": "纳斯达克综合指数",
          "value": "23,587.96",
          "change": "+1.09%",
          "asOf": "2026-12-11",
          "why": "博通涨 8.7%、美光涨 6.6%，Meta 获摩根大通列为 2027 年首选、涨约 5.7%，带动科技股反弹；英伟达只涨约 1.6%。纳指 100 约涨 1.3%（QQQ 收涨 1.3%）。全周仍跌约 2.5%。",
          "source": "美联社收盘数据（Yahoo Finance）",
          "url": "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-212529439.html"
        },
        {
          "name": "道琼斯工业指数",
          "value": "48,993.88",
          "change": "−0.31%",
          "asOf": "2026-12-11",
          "why": "跌 154.71 点。道指按股价加权，雪佛龙跌 5.5% 等能源股和金融股拖累，抵消了科技股反弹；全周跌约 3.5%。",
          "source": "美联社收盘数据（Yahoo Finance）",
          "url": "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-212529439.html"
        },
        {
          "name": "费城半导体指数 SOX",
          "value": "9,167.84",
          "change": "+4.24%",
          "asOf": "2026-12-11",
          "why": "周四跌 4.69% 后反弹：博通、美光领涨，泰瑞达、Coherent 涨近 7%；但新云算力公司 CoreWeave、Nebius 继续下跌，市场对 AI 数据中心融资的担心没有消除。全周跌约 2.1%。",
          "source": "The Company Chronicle 收盘报道",
          "url": "https://thecompanychronicle.com/story/stocks-close-chips-rebound-oil-slides-dow-falls-december-11-2026"
        }
      ]
    },
    {
      "id": "rates",
      "title": "利率",
      "items": [
        {
          "name": "美国 10 年期国债收益率",
          "value": "约 4.88%",
          "change": "约 −4.6 个基点",
          "asOf": "2026-12-11",
          "why": "油价大跌缓解了通胀担忧，收益率从约 4.93% 回落；但美联储官员（如理事库克）仍在说明年还要再加息两到三次。",
          "source": "Yahoo Finance 收盘直播",
          "url": "https://finance.yahoo.com/markets/live/stock-market-today-friday-december-11-dow-sp-500-nasdaq-091820304.html"
        }
      ]
    },
    {
      "id": "fx",
      "title": "汇率",
      "items": [
        {
          "name": "澳元兑美元 AUD/USD",
          "value": "约 0.65",
          "change": "约 −0.1%",
          "asOf": "2026-12-11",
          "why": "美联储加息后美元升到约 21 个月高点，澳洲年中预算又预计赤字扩大，澳元盘中跌到 0.6485 的年内低点；美股收盘时美元和美债收益率有所回落。（精确收盘价未查到）",
          "source": "FinScans 外汇报道",
          "url": "https://finscans.com/news/2026/12/11/audusd-slides-to-06485-yearly-low-as-us-dollar-hits-21"
        }
      ]
    },
    {
      "id": "commodities",
      "title": "大宗商品",
      "items": [
        {
          "name": "布伦特原油",
          "value": "约 82–83 美元/桶",
          "change": "约 −6%",
          "asOf": "2026-12-11",
          "why": "美国众议院通过限制对伊朗战争的决议、内塔尼亚胡下台、霍尔木兹海峡油轮通行增多，地缘风险降温；国际能源署又预计供应过剩。美国 WTI 原油跌约 5.9% 到约 77 美元，是 8 月初以来最低。（布伦特主力合约换月，各家报价略有不同）",
          "source": "路透社收盘报道（MarketScreener）",
          "url": "https://www.marketscreener.com/news/nasdaq-s-p-500-end-higher-with-pause-in-tech-selling-decline-in-oil-ce7850d9d88bf627"
        },
        {
          "name": "黄金",
          "value": "约 3,745 美元/盎司",
          "change": "约持平",
          "asOf": "2026-12-11",
          "why": "美元和美债收益率回落给金价支撑，但美联储暗示继续加息又压着金价，全天基本平收。",
          "source": "The Motley Fool 收盘报道",
          "url": "https://www.fool.com/coverage/stock-market-today/2026/12/11/stock-market-today-dec-11-broadcom-jumps-nearly-9-as-nasdaq-bounces-but-dow-slips/"
        }
      ]
    },
    {
      "id": "crypto",
      "title": "加密货币",
      "items": [
        {
          "name": "比特币 BTC",
          "value": "约 46,600 美元",
          "change": "约 −1.5%",
          "asOf": "2026-12-11",
          "why": "周四跌破 4.8 万美元后继续走弱，没有跟随科技股反弹；比特币矿企和 AI 算力股 IREN、CleanSpark、Cipher 跌 10%–12%，Strategy 跌约 5.5%。",
          "source": "Vista Partners 周度市场总结",
          "url": "https://vistapglobal.com/weekly-market-summary-wall-street-ends-a-turbulent-week-as-the-feds-rate-hike-ai-funding-worries-and-an-oil-plunge-dominate-friday-december-11-2026-aglt-amzn-ant-eprx-gme-googl-meta/"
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
      "date": "2026-12-10",
      "title": "英伟达补交第三季度 10-Q 的截止时间",
      "kind": "个股",
      "why": "已在截止前提交（SEC 文件 12 月 9 日）。美东周三下午 5:30 截止。看能否按期交、董事会调查有无新发现；逾期可能引来交易所和 SEC 的进一步要求。",
      "source": "Yahoo Finance（Proactive）本周看点",
      "url": "https://finance.yahoo.com/economy/policy/articles/week-ahead-fed-decision-inflation-154100255.html",
      "confirmed": true,
      "articles": [
        "nvidia-10q-2026-12-05"
      ],
      "tickers": [
        "NVDA"
      ],
      "brisbane": "早上 8:30"
    },
    {
      "date": "2026-12-10",
      "brisbane": "清晨 5:00",
      "title": "美联储议息结果与经济预测",
      "kind": "利率",
      "why": "已公布：加息 25 个基点到 4.00%–4.25%，点阵图显示 2027 年再加两次。纽约时间 12 月 9 日下午 2 点公布，附带官员对利率路径的预测（点阵图）。影响美元、美债收益率和全球股市。",
      "source": "美联储 FOMC 日程",
      "url": "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm",
      "confirmed": true
    },
    {
      "date": "2026-12-10",
      "brisbane": "晚上 11:30",
      "title": "美国 11 月 CPI 通胀数据",
      "kind": "数据",
      "why": "已公布：11 月 CPI 同比 3.7%，符合预期，环比 −0.1%；核心 CPI 同比 2.9%，五个月来最高。数据加深了继续加息的担心，当天标普 500 跌 2.91%。",
      "source": "美国劳工统计局发布日程",
      "url": "https://www.bls.gov/schedule/news_release/cpi.htm",
      "confirmed": true
    },
    {
      "date": "2026-12-10",
      "brisbane": "早上（美东周三收盘后）",
      "title": "博通、Adobe 发布季度财报",
      "kind": "财报",
      "why": "博通是 AI 定制芯片和网络芯片的代表，财报会被拿来检验 AI 数据中心订单有没有放慢；Adobe 看 AI 软件变现。",
      "source": "Yahoo Finance（Proactive）本周看点",
      "url": "https://finance.yahoo.com/economy/policy/articles/week-ahead-fed-decision-inflation-154100255.html",
      "confirmed": true,
      "tickers": [
        "AVGO",
        "ADBE"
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
      "why": "甲骨文的云合同很大一部分来自 OpenAI，财报会被拿来判断 AI 数据中心投资是否放缓。",
      "source": "Earnings Whispers 财报日程",
      "url": "https://www.earningswhispers.com/calweek/20261214",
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
      "why": "批发环节的通胀，和 CPI 一起影响市场对美联储继续加息的判断。",
      "source": "PYE Markets 日程（引用劳工统计局）",
      "url": "https://proveyouredge.com/earnings",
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
      "date": "2026-12-17",
      "brisbane": "晚上 11:15",
      "title": "欧洲央行议息",
      "kind": "利率",
      "why": "欧洲央行首席经济学家已为加息 25 个基点铺路，市场定价约 98%。欧美同时加息会推高全球债券收益率，压估值高的科技股。",
      "source": "MT Newswires 外汇早报（经 Bigdata.com）",
      "url": "https://app.bigdata.com/documents/0409746C909394C7A03B07716208F66C",
      "confirmed": true
    },
    {
      "date": "2026-12-18",
      "brisbane": "早上（美东周四收盘后）",
      "title": "美光发布季度财报",
      "kind": "财报",
      "why": "伯恩斯坦刚说内存价格接近见顶，美光的指引会直接检验这个说法，影响闪迪、SK 海力士等整个存储板块。",
      "source": "Earnings Whispers 财报日程",
      "url": "https://www.earningswhispers.com/calweek/20261214",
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
      "why": "看中国市场和关税对利润的影响；在自选名单里。",
      "source": "Earnings Whispers 财报日程",
      "url": "https://www.earningswhispers.com/calweek/20261214",
      "confirmed": true,
      "tickers": [
        "NKE"
      ]
    },
    {
      "date": "2026-12-23",
      "brisbane": "晚上 11:30",
      "title": "美国 11 月 PCE 物价指数与个人收支",
      "kind": "数据",
      "why": "美联储最看重的通胀指标。10 月 PCE 同比 3.8%、核心 3.3%；如果继续偏高，市场会更相信明年要加息两到三次。",
      "source": "Deutsche Börse（dpa-AFX）两周日程",
      "url": "https://app.bigdata.com/documents/C3C89BF4B74E2438F0B836D19F46A458",
      "confirmed": false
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
      "session": "2026-12-11",
      "sessionLabel": "美东周五收盘，即布里斯班周六早上（澳股是周五澳交所收盘）",
      "threshold": 3.5,
      "summary": "AI 分析：自选名单里这天有 20 只涨超 3.5%、14 只跌超 3.5%，主要是三条线。一是芯片股反弹：费城半导体指数涨 4.24%，博通、美光、高意、阿斯麦、Astera Labs、Lumentum 和三倍做多 SOXL 大涨，三倍做空 SOXS 大跌。二是油价暴跌约 6%：航空股（联合、达美）大涨，石油股（雪佛龙、埃克森）大跌。三是 AI 基建融资担忧没散：英伟达对区域云改为只租不卖，戴尔、超微电脑和新云股（CoreWeave、Nebius、Applied Digital）继续大跌。另外中概股（理想、百度、拼多多、小马、满帮）在政策宽松预期下反弹，比特币跌破 4.7 万美元。",
      "source": "每日看盘收盘价（Yahoo Finance）；原因见每只股票的来源",
      "url": "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-212529439.html",
      "gainers": [
        {
          "symbol": "UAL",
          "name": "联合航空",
          "kind": "公司",
          "change": "+10.81%",
          "about": "美国最大的航空公司之一，以芝加哥、旧金山、纽约等枢纽经营国内和国际航线。",
          "why": "油价当天暴跌约 6%（布伦特收 84.77 美元，8 月以来最低），燃油是航空公司最大的成本之一，航空股全线大涨，联合航空领涨标普 500。",
          "sources": [
            [
              "路透社收盘报道（MarketScreener）",
              "https://www.marketscreener.com/news/nasdaq-s-p-500-end-higher-with-pause-in-tech-selling-decline-in-oil-ce7850d9d88bf627"
            ],
            [
              "Investing.com 油价报道",
              "https://www.investing.com/news/commodities-news/oil-falls-after-us-house-vote-to-curb-iran-war-netanyahu-ouster-5080882"
            ]
          ]
        },
        {
          "symbol": "SOXL",
          "name": "三倍做多半导体 ETF",
          "kind": "基金",
          "change": "+10.37%",
          "about": "三倍做多费城半导体指数的杠杆 ETF，指数涨 1%，它大约涨 3%。",
          "why": "费城半导体指数周五反弹 4.24%（周四 AI 硬件股暴跌后的反弹），三倍杠杆放大到约 10%。",
          "sources": [
            [
              "Yahoo Finance 收盘报道",
              "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-212529439.html"
            ]
          ]
        },
        {
          "symbol": "AVGO",
          "name": "博通",
          "kind": "公司",
          "change": "+8.72%",
          "about": "做 AI 定制芯片（给谷歌、Meta 等做 ASIC）、网络交换芯片和企业软件（VMware）。",
          "why": "周三财报 AI 芯片收入大增并上调 2027 财年 AI 收入目标，周五又宣布最多 200 亿美元的新回购、股息上调 11%，芯片股反弹时领涨。",
          "sources": [
            [
              "路透社收盘报道（MarketScreener）",
              "https://www.marketscreener.com/news/nasdaq-s-p-500-end-higher-with-pause-in-tech-selling-decline-in-oil-ce7850d9d88bf627"
            ],
            [
              "JKN 博通收盘报道",
              "https://news.jkn.co.kr/editions/english/post/1159767"
            ]
          ]
        },
        {
          "symbol": "LI",
          "name": "理想汽车",
          "kind": "公司",
          "change": "+7.89%",
          "about": "中国新能源车公司，主打增程式和纯电 SUV，在纳斯达克和港股上市。",
          "why": "中国电动车股周五集体走强（蔚来涨 6.05%、小鹏涨 4.33%）；中央经济工作会议定调「适度宽松」、扩大内需，中概股普遍反弹。没有查到理想自身的新消息。",
          "sources": [
            [
              "Motley Fool 收盘报道",
              "https://www.fool.com/coverage/stock-market-today/2026/12/11/stock-market-today-dec-11-nio-rises-on-firefly-collector-edition-reveal/"
            ],
            [
              "中央经济工作会议（Longbridge）",
              "https://longbridge.com/en/news/308333076"
            ]
          ]
        },
        {
          "symbol": "COHR",
          "name": "Coherent 高意",
          "kind": "公司",
          "change": "+6.96%",
          "about": "做光通信器件（数据中心光模块）、激光器和工业材料，是 AI 数据中心光互联的供应商。",
          "why": "没有查到公司自身的消息；周四 AI 硬件股暴跌后，光通信和半导体板块周五集体反弹，费城半导体指数涨 4.24%。",
          "sources": [
            [
              "路透社收盘报道（MarketScreener）",
              "https://www.marketscreener.com/news/nasdaq-s-p-500-end-higher-with-pause-in-tech-selling-decline-in-oil-ce7850d9d88bf627"
            ]
          ]
        },
        {
          "symbol": "BIDU",
          "name": "百度",
          "kind": "公司",
          "change": "+6.94%",
          "about": "中国最大的搜索引擎公司，也做文心大模型、AI 云和萝卜快跑无人驾驶出租车。",
          "why": "董事会批准公司史上首次现金股息（每股普通股 0.06 美元，约 1.5 亿美元）；加上中央经济工作会议定调宽松、中概股普遍反弹。",
          "sources": [
            [
              "Benzinga",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64085615/baidu-stock-rallies-as-chinese-tech-shares-gain-on-policy-optimism-whats-happening"
            ]
          ]
        },
        {
          "symbol": "DAL",
          "name": "达美航空",
          "kind": "公司",
          "change": "+6.76%",
          "about": "美国三大航空公司之一，以亚特兰大为最大枢纽。",
          "why": "和联合航空同一原因：油价暴跌约 6%，燃油成本预期下降，航空股全线大涨。",
          "sources": [
            [
              "航空股收盘报道",
              "https://thecompanychronicle.com/story/stocks-close-chips-rebound-oil-slides-dow-falls-december-11-2026"
            ],
            [
              "Investing.com 油价报道",
              "https://www.investing.com/news/commodities-news/oil-falls-after-us-house-vote-to-curb-iran-war-netanyahu-ouster-5080882"
            ]
          ]
        },
        {
          "symbol": "MU",
          "name": "美光",
          "kind": "公司",
          "change": "+6.62%",
          "about": "美国最大的存储芯片公司，做 DRAM、NAND 和 AI 用的高带宽内存（HBM）。",
          "why": "收复周四跌幅：瑞银看好 DRAM 和 HBM 前景，公司又推出车用 AI 内存芯片；12 月 17 日（美东）公布财报。",
          "sources": [
            [
              "Motley Fool 午盘报道",
              "https://www.fool.com/coverage/stock-market-today/2026/12/11/stock-market-midday-dec-11-tech-shares-rebound-slightly-micron-climbs/"
            ],
            [
              "路透社收盘报道（MarketScreener）",
              "https://www.marketscreener.com/news/nasdaq-s-p-500-end-higher-with-pause-in-tech-selling-decline-in-oil-ce7850d9d88bf627"
            ]
          ]
        },
        {
          "symbol": "PONY",
          "name": "小马智行",
          "kind": "公司",
          "change": "+6.25%",
          "about": "小马智行，中国自动驾驶公司，做无人驾驶出租车（Robotaxi）和自动驾驶卡车，在纳斯达克和港股上市。",
          "why": "没有查到公司自身的新消息；当天中概股普遍反弹。12 月 9 日中金公司首次覆盖给「强烈买入」。",
          "sources": [
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-pony-ai-nasdaq-pony-shares-gap-up-should-you-buy-2026-12-11/"
            ],
            [
              "Defense World（中金首次覆盖）",
              "https://www.defenseworld.net/2026/12/09/pony-ai-nasdaqpony-stock-rated-strong-buy-in-new-coverage-at-china-intl-cap.html"
            ]
          ]
        },
        {
          "symbol": "META",
          "name": "Meta",
          "kind": "公司",
          "change": "+5.85%",
          "about": "Facebook、Instagram、WhatsApp 的母公司，收入主要来自广告，正在大举投资 AI。",
          "why": "摩根大通把 Meta 列为 2027 年互联网首选股，认为 2027 年是 AI 资本开支「烧钱高峰」、2028 年起自由现金流改善。",
          "sources": [
            [
              "Yahoo Finance",
              "https://finance.yahoo.com/markets/stocks/articles/meta-soars-5-jpmorgan-top-194624497.html"
            ]
          ]
        },
        {
          "symbol": "ASML",
          "name": "阿斯麦",
          "kind": "公司",
          "change": "+5.30%",
          "about": "荷兰光刻机公司，全球唯一能造 EUV 光刻机的厂商，台积电、三星、英特尔都是客户。",
          "why": "没有查到公司自身的消息；周五芯片股反弹，费城半导体指数涨 4.24%。",
          "sources": [
            [
              "Yahoo Finance 收盘报道",
              "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-212529439.html"
            ]
          ]
        },
        {
          "symbol": "ANT",
          "name": "Anthropic",
          "kind": "公司",
          "change": "+4.68%",
          "about": "Claude 大模型的开发公司，11 月 19 日在美股上市（发行价 83 美元）。",
          "why": "没有查到当天公司自身的消息；周五科技股反弹、纳指涨 1.09%。报道提醒 12 月 15 日起分批解禁，可能带来卖压。",
          "sources": [
            [
              "Motley Fool",
              "https://www.fool.com/investing/2026/12/11/should-long-term-investors-wait-for-an-anthropic-pullback-before-buying/"
            ],
            [
              "Yahoo Finance 收盘报道",
              "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-212529439.html"
            ]
          ]
        },
        {
          "symbol": "PDD",
          "name": "拼多多",
          "kind": "公司",
          "change": "+4.64%",
          "about": "拼多多和海外电商 Temu 的母公司。",
          "why": "中央经济工作会议把扩大内需放在突出位置、货币政策「适度宽松」，叠加「双十二」购物节，中概股普遍反弹；中方确认习近平出席 G20 峰会。",
          "sources": [
            [
              "中央经济工作会议（Longbridge）",
              "https://longbridge.com/en/news/308333076"
            ],
            [
              "Benzinga 中概股报道",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64085615/baidu-stock-rallies-as-chinese-tech-shares-gain-on-policy-optimism-whats-happening"
            ]
          ]
        },
        {
          "symbol": "ALAB",
          "name": "Astera Labs",
          "kind": "公司",
          "change": "+4.22%",
          "about": "做 AI 服务器里的高速互联芯片（PCIe/CXL 重定时器、交换芯片）。",
          "why": "没有查到公司自身的消息；AI 芯片股周五集体反弹，费城半导体指数涨 4.24%。",
          "sources": [
            [
              "Yahoo Finance 收盘报道",
              "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-212529439.html"
            ]
          ]
        },
        {
          "symbol": "ETHD",
          "name": "两倍做空以太坊 ETF",
          "kind": "基金",
          "change": "+4.06%",
          "about": "两倍做空以太坊的 ETF：以太坊跌 1%，它大约涨 2%。",
          "why": "以太坊当天走弱（约 1449 美元，24 小时跌约 1.4%），做空 ETF 上涨。加密币受 AI 股抛售、美联储加息和比特币 ETF 资金流出拖累。",
          "sources": [
            [
              "The Company Chronicle 加密币报道",
              "https://thecompanychronicle.com/story/crypto-prices-today-december-11-2026"
            ]
          ]
        },
        {
          "symbol": "LITE",
          "name": "Lumentum",
          "kind": "公司",
          "change": "+4.01%",
          "about": "做光通信器件和激光器，给 AI 数据中心提供光模块和光芯片。",
          "why": "没有查到公司自身的消息；光通信和半导体板块随芯片股反弹（费城半导体指数涨 4.24%）。",
          "sources": [
            [
              "路透社收盘报道（MarketScreener）",
              "https://www.marketscreener.com/news/nasdaq-s-p-500-end-higher-with-pause-in-tech-selling-decline-in-oil-ce7850d9d88bf627"
            ]
          ]
        },
        {
          "symbol": "SPCX",
          "name": "SpaceX 太空探索",
          "kind": "公司",
          "change": "+3.98%",
          "about": "SpaceX 太空探索，做火箭发射和星链卫星互联网，2026 年 6 月上市。",
          "why": "和特斯拉的合并谈判告吹，消除了不确定性；发射业务推进，并推出给航空公司实时发布火箭发射信息的 Cleared 平台。",
          "sources": [
            [
              "Motley Fool",
              "https://www.fool.com/coverage/stock-market-today/2026/12/11/stock-market-today-dec-11-spacex-stock-jumps-4-as-tesla-merger-talks-end-and-launch-ambitions-accelerate/"
            ]
          ]
        },
        {
          "symbol": "YMM",
          "name": "满帮",
          "kind": "公司",
          "change": "+3.69%",
          "about": "满帮集团，中国最大的数字货运平台，撮合货车司机和货主。",
          "why": "没有查到公司自身的消息；中央经济工作会议定调宽松后，中概股周五普遍反弹。",
          "sources": [
            [
              "Benzinga 中概股报道",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64085615/baidu-stock-rallies-as-chinese-tech-shares-gain-on-policy-optimism-whats-happening"
            ]
          ]
        },
        {
          "symbol": "DASH",
          "name": "DoorDash",
          "kind": "公司",
          "change": "+3.60%",
          "about": "美国最大的外卖配送平台，也做超市和零售配送。",
          "why": "没有查到公司自身的消息；报道认为是外卖配送板块整体走强。",
          "sources": [
            [
              "JKN",
              "https://news.jkn.co.kr/editions/english/post/1159570"
            ]
          ]
        },
        {
          "symbol": "SBIT",
          "name": "两倍做空比特币 ETF",
          "kind": "基金",
          "change": "+3.51%",
          "about": "两倍做空比特币的 ETF：比特币跌 1%，它大约涨 2%。",
          "why": "比特币跌破 4.7 万美元（24 小时跌约 3%），做空 ETF 上涨；AI 股抛售、美联储加息和比特币现货 ETF 资金流出拖累加密币。",
          "sources": [
            [
              "The Company Chronicle 加密币报道",
              "https://thecompanychronicle.com/story/crypto-prices-today-december-11-2026"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "SOXS",
          "name": "三倍做空半导体 ETF",
          "kind": "基金",
          "change": "−11.29%",
          "about": "三倍做空费城半导体指数的杠杆 ETF：指数涨 1%，它大约跌 3%。",
          "why": "费城半导体指数周五反弹 4.24%，三倍做空就跌了约 11%。",
          "sources": [
            [
              "Yahoo Finance 收盘报道",
              "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-212529439.html"
            ]
          ]
        },
        {
          "symbol": "DELL",
          "name": "戴尔",
          "kind": "公司",
          "change": "−8.85%",
          "about": "做电脑、服务器和存储，是 AI 服务器的主要组装商之一。",
          "why": "英伟达表示不再把最先进的 AI 系统卖给区域云厂商、改为只租不卖，打击 AI 服务器组装商；市场还担心数据中心项目融资，跌幅居标普 500 之首。",
          "sources": [
            [
              "Yahoo Finance",
              "https://finance.yahoo.com/markets/stocks/articles/dell-sinks-9-nvidia-rents-144142230.html"
            ],
            [
              "路透社收盘报道（MarketScreener）",
              "https://www.marketscreener.com/news/nasdaq-s-p-500-end-higher-with-pause-in-tech-selling-decline-in-oil-ce7850d9d88bf627"
            ]
          ]
        },
        {
          "symbol": "APLD",
          "name": "Applied Digital",
          "kind": "公司",
          "change": "−8.38%",
          "about": "Applied Digital，建 AI 数据中心并出租给云厂商（如 CoreWeave）。",
          "why": "AI 新云和数据中心股再遭抛售：英伟达 10-Q 披露对新云伙伴的大额担保、同行 Nscale 因融资未到位暂停西弗吉尼亚园区施工，加上美联储加息推高借贷成本，股价跌到一年新低，一周跌约三成。",
          "sources": [
            [
              "Benzinga",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64089488/applied-digital-stock-tumbles-amid-renewed-ai-financing-concerns"
            ],
            [
              "24/7 Wall St.",
              "https://247wallst.com/investing/2026/12/11/applied-digital-slides-6-and-is-down-32-in-a-week-despite-a-new-1-billion-ai-data-center-lease-as-debt-worries-weigh-on-the-stock/"
            ]
          ]
        },
        {
          "symbol": "CRWV",
          "name": "CoreWeave",
          "kind": "公司",
          "change": "−7.24%",
          "about": "CoreWeave，AI 云（新云）公司，出租英伟达 GPU 算力，客户包括微软、OpenAI。",
          "why": "博通称新云需求「开始收缩」、英伟达提示新云伙伴融资受阻，加上美联储加息，市场担心它约 475 亿美元的债务。",
          "sources": [
            [
              "Motley Fool",
              "https://www.fool.com/investing/2026/12/11/why-iren-stock-is-falling-again/"
            ],
            [
              "Benzinga",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64082288/why-is-coreweave-stock-falling-friday-2"
            ]
          ]
        },
        {
          "symbol": "NBIS",
          "name": "Nebius",
          "kind": "公司",
          "change": "−6.58%",
          "about": "Nebius，荷兰的 AI 云（新云）公司，出租 GPU 算力。",
          "why": "同行 Nscale 暂停建设、英伟达 10-Q 披露对新云伙伴最高 95 亿美元的信用担保并被分析师点名，新云股连续第二天大跌。",
          "sources": [
            [
              "Motley Fool",
              "https://www.fool.com/investing/2026/12/11/why-iren-stock-is-falling-again/"
            ],
            [
              "Longbridge",
              "https://longbridge.com/en/news/308503191"
            ]
          ]
        },
        {
          "symbol": "NET",
          "name": "Cloudflare",
          "kind": "公司",
          "change": "−6.48%",
          "about": "Cloudflare，做内容分发网络、网络安全和边缘计算。",
          "why": "网安股回吐月初涨幅（Okta 跌约 7%、CrowdStrike 跌约 6%）；「大空头」伯里披露做空部分网安股，压低板块估值。",
          "sources": [
            [
              "Yahoo Finance",
              "https://finance.yahoo.com/technology/ai/articles/never-seen-threat-environment-palo-082943667.html"
            ]
          ]
        },
        {
          "symbol": "CVX",
          "name": "雪佛龙",
          "kind": "公司",
          "change": "−5.53%",
          "about": "美国第二大石油公司，做油气开采、炼油和化工。",
          "why": "油价暴跌约 6%，能源股成为标普 500 最差板块；国际能源署预计 2027 年石油严重过剩。",
          "sources": [
            [
              "能源股收盘报道",
              "https://thecompanychronicle.com/story/stocks-close-chips-rebound-oil-slides-dow-falls-december-11-2026"
            ],
            [
              "Investing.com 油价报道",
              "https://www.investing.com/news/commodities-news/oil-falls-after-us-house-vote-to-curb-iran-war-netanyahu-ouster-5080882"
            ]
          ]
        },
        {
          "symbol": "XOM",
          "name": "埃克森美孚",
          "kind": "公司",
          "change": "−5.26%",
          "about": "美国最大的石油公司，做油气开采、炼油和化工。",
          "why": "和雪佛龙同一原因：油价单日暴跌约 6%，能源板块跌 4.8%。",
          "sources": [
            [
              "能源股收盘报道",
              "https://thecompanychronicle.com/story/stocks-close-chips-rebound-oil-slides-dow-falls-december-11-2026"
            ],
            [
              "Investing.com 油价报道",
              "https://www.investing.com/news/commodities-news/oil-falls-after-us-house-vote-to-curb-iran-war-netanyahu-ouster-5080882"
            ]
          ]
        },
        {
          "symbol": "VST",
          "name": "Vistra 维斯特拉",
          "kind": "公司",
          "change": "−4.69%",
          "about": "Vistra，美国大型发电公司，有核电和燃气电厂，给数据中心供电。",
          "why": "公用事业板块周五跌约 2.5%：美联储加息并暗示 2027 年继续加息，AI 交易降温，压低电力股估值。没有查到公司自身的消息。",
          "sources": [
            [
              "Investing.com",
              "https://www.investing.com/news/stock-market-news/why-is-bloom-energy-stock-sliding-today-93CH-5082283"
            ]
          ]
        },
        {
          "symbol": "LUNR",
          "name": "Intuitive Machines",
          "kind": "公司",
          "change": "−4.66%",
          "about": "Intuitive Machines，做月球着陆器和太空数据服务，接 NASA 合同。",
          "why": "没有查到当天公司自身的消息；本周有董事按预设计划小额减持，股价连日走弱。",
          "sources": [
            [
              "Defense World",
              "https://www.defenseworld.net/2026/12/11/intuitive-machines-nasdaqlunr-stock-price-down-3-7-following-insider-selling.html"
            ]
          ]
        },
        {
          "symbol": "BHP",
          "name": "必和必拓",
          "kind": "公司",
          "change": "−4.22%",
          "about": "必和必拓，全球最大的矿业公司，主要做铁矿石、铜和煤（这里是澳交所股价）。",
          "why": "没有查到公司自身的消息；周四美股 AI 股暴跌后亚洲市场周五跟跌，此前股价刚经历一轮反弹。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9251259/bhp-group-ltd-bhp-shares-fall-45-gf-value-says-still-overvalued"
            ]
          ]
        },
        {
          "symbol": "ASTS",
          "name": "AST 太空移动",
          "kind": "公司",
          "change": "−4.09%",
          "about": "AST SpaceMobile，做卫星直连普通手机的通信网络。",
          "why": "卫星发射一再推迟：BlueBird 14–16 号还没确定 SpaceX 发射日期，在轨约 45 颗卫星的目标推迟到 2027 年年中，一个月跌 28%。",
          "sources": [
            [
              "24/7 Wall St.",
              "https://247wallst.com/investing/2026/12/11/ast-spacemobile-is-down-28-in-a-month-and-67-this-year-as-launch-delays-weigh-what-will-it-take-to-get-asts-stock-back-to-30/"
            ]
          ]
        },
        {
          "symbol": "BITU",
          "name": "两倍做多比特币 ETF（ProShares）",
          "kind": "基金",
          "change": "−3.82%",
          "about": "ProShares 两倍做多比特币的 ETF：比特币涨 1%，它大约涨 2%。",
          "why": "比特币跌破 4.7 万美元，两倍做多放大跌幅；AI 股抛售、美联储加息和比特币 ETF 资金流出拖累加密币。",
          "sources": [
            [
              "The Company Chronicle 加密币报道",
              "https://thecompanychronicle.com/story/crypto-prices-today-december-11-2026"
            ]
          ]
        },
        {
          "symbol": "SMCI",
          "name": "超微电脑",
          "kind": "公司",
          "change": "−3.53%",
          "about": "超微电脑，做 AI 服务器和数据中心整机。",
          "why": "和戴尔同一原因：英伟达对区域云厂商改为只租不卖，AI 服务器组装商承压；没有查到公司自身的消息。",
          "sources": [
            [
              "Yahoo Finance",
              "https://finance.yahoo.com/markets/stocks/articles/dell-sinks-9-nvidia-rents-144142230.html"
            ]
          ]
        }
      ]
    },
    {
      "id": "us",
      "title": "美股 · 标普 500",
      "universe": "标普 500 成分股",
      "session": "2026-12-11",
      "sessionLabel": "美东周五收盘，即布里斯班周六早上",
      "index": "标普 500 当天 +0.28%",
      "summary": "AI 分析：周四大跌后的技术性反弹，标普 500 只涨 0.28%，板块分化很大。油价暴跌约 6% 是当天主线：航空股（联合航空、西南航空、达美）大涨，石油公司和油服（APA、哈里伯顿）大跌。半导体是另一条主线，费城半导体指数反弹 4.24%，博通、Coherent、泰瑞达涨近 7%–9%；但戴尔因 AI 服务器相关担忧大跌，说明市场对 AI 数据中心融资链条仍很谨慎。（涨跌幅为收盘数据，第 3–7 名都在 6.6%–7.0% 之间，达美 +6.76%、美光 +6.62% 紧随其后，不同数据源排名可能略有不同。）",
      "source": "路透社收盘报道（MarketScreener）；Slickcharts 涨跌榜；Coherent 涨幅用 Alpha Vantage 收盘行情核对",
      "url": "https://www.marketscreener.com/news/nasdaq-s-p-500-end-higher-with-pause-in-tech-selling-decline-in-oil-ce7850d9d88bf627",
      "gainers": [
        {
          "symbol": "UAL",
          "name": "联合航空 United Airlines",
          "kind": "公司",
          "change": "+10.81%",
          "about": "美国最大的航空公司之一，以芝加哥、旧金山、纽约等枢纽经营国内和国际航线。",
          "why": "燃油是航空公司最大的成本之一，当天油价暴跌约 6%，WTI 跌到 8 月初以来最低，航空股集体大涨，联合航空领涨标普 500。",
          "sources": [
            [
              "路透社收盘报道（MarketScreener）",
              "https://www.marketscreener.com/news/nasdaq-s-p-500-end-higher-with-pause-in-tech-selling-decline-in-oil-ce7850d9d88bf627"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-oil-slide-energy-gamestop-2026-12-11"
            ]
          ]
        },
        {
          "symbol": "AVGO",
          "name": "博通 Broadcom",
          "kind": "公司",
          "change": "+8.72%",
          "about": "做 AI 定制芯片（给谷歌、Meta 等做 ASIC）、网络交换芯片和企业软件（VMware）。",
          "why": "周三公布的财报里 AI 芯片收入同比增约 245%、并上调 2027 财年 AI 展望；周四大盘暴跌时它已逆势小涨，周五芯片股反弹，它继续领涨。",
          "sources": [
            [
              "路透社收盘报道（MarketScreener）",
              "https://www.marketscreener.com/news/nasdaq-s-p-500-end-higher-with-pause-in-tech-selling-decline-in-oil-ce7850d9d88bf627"
            ],
            [
              "美股午盘报道（The Library）",
              "https://thelibraryestate.com/united-states-markets-midday-update-indexes-rebound-as-chips-and-airlines-rally-and-energy-sinks-on-oils-slide-dec-11-2026/"
            ]
          ]
        },
        {
          "symbol": "COHR",
          "name": "Coherent",
          "kind": "公司",
          "change": "+6.96%",
          "about": "做光通信器件（数据中心光模块、激光器）和工业激光，是 AI 数据中心光互联的主要供应商之一。",
          "why": "没有查到公司自身的消息；周四 AI 硬件股暴跌后，光通信和半导体板块周五集体反弹。",
          "sources": [
            [
              "Slickcharts 标普 500 涨幅榜",
              "https://www.slickcharts.com/sp500/gainers"
            ],
            [
              "Alpha Vantage 收盘行情",
              "https://www.alphavantage.co/"
            ]
          ]
        },
        {
          "symbol": "LUV",
          "name": "西南航空 Southwest Airlines",
          "kind": "公司",
          "change": "+6.84%",
          "about": "美国最大的低成本航空公司，以国内航线为主。",
          "why": "同样受益于当天油价暴跌约 6%，WTI 跌到 8 月初以来最低，燃油成本预期下降，航空股集体上涨。",
          "sources": [
            [
              "路透社收盘报道（MarketScreener）",
              "https://www.marketscreener.com/news/nasdaq-s-p-500-end-higher-with-pause-in-tech-selling-decline-in-oil-ce7850d9d88bf627"
            ]
          ]
        },
        {
          "symbol": "TER",
          "name": "泰瑞达 Teradyne",
          "kind": "公司",
          "change": "+6.78%",
          "about": "做半导体测试设备（测试 AI 芯片、存储芯片）和工业机器人。",
          "why": "没有查到公司自身的消息；半导体指数反弹 4.24%，芯片设备股跟随回升。",
          "sources": [
            [
              "路透社收盘报道（MarketScreener）",
              "https://www.marketscreener.com/news/nasdaq-s-p-500-end-higher-with-pause-in-tech-selling-decline-in-oil-ce7850d9d88bf627"
            ],
            [
              "Slickcharts 标普 500 涨幅榜",
              "https://www.slickcharts.com/sp500/gainers"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "DELL",
          "name": "戴尔 Dell Technologies",
          "kind": "公司",
          "change": "−8.85%",
          "about": "做个人电脑、服务器和存储，近两年 AI 服务器（装英伟达 GPU）是增长最快的业务。",
          "why": "报道提到与英伟达支持的数据中心项目融资有关的担忧、英伟达的分销策略调整，以及财务长警告 PC 出货量可能下滑，跌幅居标普 500 之首。",
          "sources": [
            [
              "路透社收盘报道（MarketScreener）",
              "https://www.marketscreener.com/news/nasdaq-s-p-500-end-higher-with-pause-in-tech-selling-decline-in-oil-ce7850d9d88bf627"
            ],
            [
              "美股午盘报道（The Library）",
              "https://thelibraryestate.com/united-states-markets-midday-update-indexes-rebound-as-chips-and-airlines-rally-and-energy-sinks-on-oils-slide-dec-11-2026/"
            ]
          ]
        },
        {
          "symbol": "PFG",
          "name": "信安金融 Principal Financial",
          "kind": "公司",
          "change": "−8.63%",
          "about": "美国大型退休金和资产管理公司，管理大量企业 401(k) 退休计划。",
          "why": "受网络安全事件影响，系统持续停机，部分客户无法访问退休计划账户，本周累计跌超 15%。",
          "sources": [
            [
              "路透社收盘报道（MarketScreener）",
              "https://www.marketscreener.com/news/nasdaq-s-p-500-end-higher-with-pause-in-tech-selling-decline-in-oil-ce7850d9d88bf627"
            ],
            [
              "Yahoo Finance 收盘直播",
              "https://finance.yahoo.com/markets/live/stock-market-today-friday-december-11-dow-sp-500-nasdaq-091820304.html"
            ]
          ]
        },
        {
          "symbol": "APA",
          "name": "APA Corp",
          "kind": "公司",
          "change": "−8.26%",
          "about": "美国石油天然气勘探开采公司，在美国二叠纪盆地和埃及等地有油气田。",
          "why": "当天油价暴跌约 6%，WTI 跌到 8 月初以来最低，油价敏感的勘探开采股领跌。",
          "sources": [
            [
              "路透社收盘报道（MarketScreener）",
              "https://www.marketscreener.com/news/nasdaq-s-p-500-end-higher-with-pause-in-tech-selling-decline-in-oil-ce7850d9d88bf627"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-oil-slide-energy-gamestop-2026-12-11"
            ]
          ]
        },
        {
          "symbol": "HAL",
          "name": "哈里伯顿 Halliburton",
          "kind": "公司",
          "change": "−7.97%",
          "about": "全球第二大油田服务公司，为石油公司提供钻井、压裂等服务。",
          "why": "当天油价暴跌约 6%，WTI 跌到 8 月初以来最低，市场担心石油公司削减钻井开支，油服股大跌。",
          "sources": [
            [
              "路透社收盘报道（MarketScreener）",
              "https://www.marketscreener.com/news/nasdaq-s-p-500-end-higher-with-pause-in-tech-selling-decline-in-oil-ce7850d9d88bf627"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-oil-slide-energy-gamestop-2026-12-11"
            ]
          ]
        },
        {
          "symbol": "CF",
          "name": "CF Industries",
          "kind": "公司",
          "change": "−7.39%",
          "about": "全球最大的氮肥（氨、尿素）生产商之一，主要原料是天然气。",
          "why": "没有查到公司自身的消息；当天能源和大宗商品相关股票普遍下跌。",
          "sources": [
            [
              "路透社收盘报道（MarketScreener）",
              "https://www.marketscreener.com/news/nasdaq-s-p-500-end-higher-with-pause-in-tech-selling-decline-in-oil-ce7850d9d88bf627"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-oil-slide-energy-gamestop-2026-12-11"
            ]
          ]
        }
      ]
    },
    {
      "id": "ndx",
      "title": "美股 · 纳斯达克 100",
      "universe": "纳斯达克 100 成分股",
      "session": "2026-12-11",
      "sessionLabel": "美东周五收盘，即布里斯班周六早上",
      "index": "纳斯达克 100 当天约 +1.3%",
      "summary": "AI 分析：纳指 100 约涨 1.3%，比标普强，芯片和大型互联网股带头反弹：博通、美光、泰瑞达涨 6%–9%，Meta 被摩根大通列为 2027 年首选。但 AI 链条内部分化明显：靠借钱扩张的新云算力公司 CoreWeave、Nebius 继续下跌，英伟达 10-Q 披露对这类公司的大额采购和信用担保，加上美联储加息推高融资成本，市场仍在为 AI 基建的融资风险重新定价。（跌幅榜和 Meta 涨幅来自 Slickcharts 收盘后快照，其余为收盘报道数据，可能有小差异。）",
      "source": "Slickcharts 纳指 100 涨跌榜；路透社收盘报道（MarketScreener）",
      "url": "https://www.slickcharts.com/nasdaq100/gainers",
      "gainers": [
        {
          "symbol": "SHOP",
          "name": "Shopify",
          "kind": "公司",
          "change": "+10.31%",
          "about": "加拿大电商建站平台，为数百万商家提供网店、支付和物流工具。",
          "why": "周四跌约 5% 后大幅反弹，市场看好假日季销售势头；同日 Meta 的 AI 助手 Muse 登上欧盟 iPhone 免费榜第一，报道把它和 Shopify 的电商生态联系在一起。",
          "sources": [
            [
              "The Motley Fool",
              "https://www.fool.com/coverage/stock-market-today/2026/12/11/stock-market-today-dec-11-shopify-jumps-on-strong-holiday-sales-momentum-and-broadening-growth/"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-oil-slide-energy-gamestop-2026-12-11"
            ]
          ]
        },
        {
          "symbol": "AVGO",
          "name": "博通 Broadcom",
          "kind": "公司",
          "change": "+8.72%",
          "about": "做 AI 定制芯片、网络交换芯片和企业软件（VMware）。",
          "why": "AI 芯片收入同比增约 245%、上调 2027 财年 AI 展望，芯片股反弹时领涨。",
          "sources": [
            [
              "路透社收盘报道（MarketScreener）",
              "https://www.marketscreener.com/news/nasdaq-s-p-500-end-higher-with-pause-in-tech-selling-decline-in-oil-ce7850d9d88bf627"
            ],
            [
              "美股午盘报道（The Library）",
              "https://thelibraryestate.com/united-states-markets-midday-update-indexes-rebound-as-chips-and-airlines-rally-and-energy-sinks-on-oils-slide-dec-11-2026/"
            ]
          ]
        },
        {
          "symbol": "TER",
          "name": "泰瑞达 Teradyne",
          "kind": "公司",
          "change": "+6.78%",
          "about": "做半导体测试设备和工业机器人。",
          "why": "没有查到公司自身的消息；跟随半导体板块反弹。",
          "sources": [
            [
              "路透社收盘报道（MarketScreener）",
              "https://www.marketscreener.com/news/nasdaq-s-p-500-end-higher-with-pause-in-tech-selling-decline-in-oil-ce7850d9d88bf627"
            ],
            [
              "Slickcharts 纳指 100 涨幅榜",
              "https://www.slickcharts.com/nasdaq100/gainers"
            ]
          ]
        },
        {
          "symbol": "MU",
          "name": "美光 Micron",
          "kind": "公司",
          "change": "+6.62%",
          "about": "美国最大的存储芯片公司，做 DRAM、HBM（AI 高带宽内存）和闪存。",
          "why": "瑞银发报告看好 DRAM 和 HBM 前景，公司又宣布首批车规级 LPDDR6 内存样品通过认证；12 月 17 日（美东）将公布财报。",
          "sources": [
            [
              "路透社收盘报道（MarketScreener）",
              "https://www.marketscreener.com/news/nasdaq-s-p-500-end-higher-with-pause-in-tech-selling-decline-in-oil-ce7850d9d88bf627"
            ],
            [
              "美股午盘报道（The Library）",
              "https://thelibraryestate.com/united-states-markets-midday-update-indexes-rebound-as-chips-and-airlines-rally-and-energy-sinks-on-oils-slide-dec-11-2026/"
            ]
          ]
        },
        {
          "symbol": "META",
          "name": "Meta Platforms",
          "kind": "公司",
          "change": "+5.74%",
          "about": "Facebook、Instagram、WhatsApp 的母公司，大举投资 AI 模型和数据中心。",
          "why": "摩根大通把它列为 2027 年互联网板块首选，认为 2027 年是 AI 投入「烧钱高峰」；它的 AI 助手 Muse 登上欧盟各国 iPhone 免费应用榜第一。",
          "sources": [
            [
              "Yahoo Finance",
              "https://finance.yahoo.com/markets/stocks/articles/meta-stock-jumps-jpmorgan-names-173050467.html"
            ],
            [
              "Slickcharts 纳指 100 涨幅榜",
              "https://www.slickcharts.com/nasdaq100/gainers"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "CRWV",
          "name": "CoreWeave",
          "kind": "公司",
          "change": "−6.59%",
          "about": "专门出租英伟达 GPU 算力的新云公司，大量借债建设 AI 数据中心。",
          "why": "美联储加息推高借贷成本；英伟达 10-Q 警告新云公司在融资、电力和工期上面临挑战，市场担心 AI 数据中心债务问题。",
          "sources": [
            [
              "Benzinga",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64082288/why-is-coreweave-stock-falling-friday-2"
            ],
            [
              "Slickcharts 纳指 100 跌幅榜",
              "https://www.slickcharts.com/nasdaq100/losers"
            ]
          ]
        },
        {
          "symbol": "NBIS",
          "name": "Nebius",
          "kind": "公司",
          "change": "−6.09%",
          "about": "总部在荷兰的 AI 云算力公司，在欧美建数据中心出租 GPU。",
          "why": "同行 Nscale 因融资未到位暂停西弗吉尼亚园区施工，英伟达 10-Q 披露对新云伙伴最高 95 亿美元信用担保，分析师点名 Nebius；周四已跌约 9.9%。",
          "sources": [
            [
              "Longbridge（Benzinga）",
              "https://longbridge.com/en/news/308503191"
            ],
            [
              "Slickcharts 纳指 100 跌幅榜",
              "https://www.slickcharts.com/nasdaq100/losers"
            ]
          ]
        },
        {
          "symbol": "FANG",
          "name": "Diamondback Energy",
          "kind": "公司",
          "change": "−5.78%",
          "about": "美国二叠纪盆地的大型石油开采公司。",
          "why": "当天油价暴跌约 6%，WTI 跌到 8 月初以来最低，石油开采股普遍下跌。",
          "sources": [
            [
              "美股午盘报道（The Library）",
              "https://thelibraryestate.com/united-states-markets-midday-update-indexes-rebound-as-chips-and-airlines-rally-and-energy-sinks-on-oils-slide-dec-11-2026/"
            ],
            [
              "Slickcharts 纳指 100 跌幅榜",
              "https://www.slickcharts.com/nasdaq100/losers"
            ]
          ]
        },
        {
          "symbol": "MSTR",
          "name": "Strategy",
          "kind": "公司",
          "change": "−5.47%",
          "about": "原名 MicroStrategy，以发债和增发股票大量买入比特币，股价跟比特币高度相关。",
          "why": "比特币续跌约 1.5% 到 4.7 万美元下方，没有跟随科技股反弹。",
          "sources": [
            [
              "Vista Partners 周度市场总结",
              "https://vistapglobal.com/weekly-market-summary-wall-street-ends-a-turbulent-week-as-the-feds-rate-hike-ai-funding-worries-and-an-oil-plunge-dominate-friday-december-11-2026-aglt-amzn-ant-eprx-gme-googl-meta/"
            ],
            [
              "Slickcharts 纳指 100 跌幅榜",
              "https://www.slickcharts.com/nasdaq100/losers"
            ]
          ]
        },
        {
          "symbol": "DDOG",
          "name": "Datadog",
          "kind": "公司",
          "change": "−4.82%",
          "about": "做云端监控和可观测性软件，按用量向企业收费。",
          "why": "报道提到投资者重新评估高估值软件股，以及可观测性市场竞争和利率预期不确定。",
          "sources": [
            [
              "JKN 美股报道",
              "https://news.jkn.co.kr/editions/english/post/1159568"
            ],
            [
              "Slickcharts 纳指 100 跌幅榜",
              "https://www.slickcharts.com/nasdaq100/losers"
            ]
          ]
        }
      ]
    }
  ]
};
// 有往日记录的美股交易日，最新的在前。内容在 market-history.js，点开往日时才读取。
export const historyDays = ["2026-12-11","2026-12-10","2026-12-09","2026-12-08","2026-12-07","2026-12-04"];
