// 由 scripts/build-content.mjs 根据 content/ 生成，请勿直接修改。改 content/ 后运行 npm run content。
export const overview = {
  "asOf": "2026-12-07",
  "note": "每个美股交易日收盘后更新的快照，不是实时行情。数值来自公开报道，不同数据源可能有小差异；需要精确数字请点「核对」看原始来源。",
  "groups": [
    {
      "id": "equities",
      "title": "股市",
      "items": [
        {
          "name": "标普 500",
          "value": "7,222.54",
          "change": "−1.02%",
          "asOf": "2026-12-07",
          "why": "芯片股领跌：英伟达推迟季报、披露内控问题，特斯拉与 SpaceX 合并谈判破裂单日跌超一成。",
          "source": "Yahoo Finance 收盘直播",
          "url": "https://finance.yahoo.com/markets/live/stock-market-today-nasdaq-sp-500-and-dow-slide-as-chip-stocks-fall-bitcoin-stabilizes-163018137.html",
          "articles": [
            "nvidia-10q-2026-12-05"
          ]
        },
        {
          "name": "纳斯达克综合指数",
          "value": "23,826.04",
          "change": "−1.49%",
          "asOf": "2026-12-07",
          "why": "科技权重高。Yahoo Finance 追踪的 62 只芯片股里 60 只下跌，英伟达跌 5.72%。",
          "source": "Yahoo Finance 收盘直播",
          "url": "https://finance.yahoo.com/markets/live/stock-market-today-nasdaq-sp-500-and-dow-slide-as-chip-stocks-fall-bitcoin-stabilizes-163018137.html",
          "articles": [
            "nvidia-10q-2026-12-05"
          ]
        },
        {
          "name": "道琼斯工业指数",
          "value": "50,420.61",
          "change": "−0.67%",
          "asOf": "2026-12-07",
          "why": "跌幅小于纳指，传统行业受科技股抛售的影响较轻。",
          "source": "Yahoo Finance 收盘直播",
          "url": "https://finance.yahoo.com/markets/live/stock-market-today-nasdaq-sp-500-and-dow-slide-as-chip-stocks-fall-bitcoin-stabilizes-163018137.html"
        },
        {
          "name": "费城半导体指数 SOX",
          "value": "未查到收盘点位",
          "change": "−3.96%",
          "asOf": "2026-12-07",
          "why": "芯片股全面下跌：伯恩斯坦下调美光评级、称存储芯片价格接近见顶，加上英伟达推迟季报，存储和 AI 芯片一起被卖。",
          "source": "NewsPim 全球市场报告（经 Bigdata.com）",
          "url": "https://app.bigdata.com/documents/4E172845630B16DF2D045BFE8968D97B"
        }
      ]
    },
    {
      "id": "rates",
      "title": "利率",
      "items": [
        {
          "name": "美国 10 年期国债收益率",
          "value": "约 5.00%",
          "asOf": "2026-12-07",
          "why": "基本没动，仍在 5% 附近。市场已几乎完全押注美联储本周三加息 25 个基点，高利率继续压着高估值科技股。",
          "source": "InfoQuanta 隔夜市场报告（经 Bigdata.com）",
          "url": "https://app.bigdata.com/documents/1844C611D459C70A4C304D7A034CED23",
          "change": "约 −1 个基点"
        }
      ]
    },
    {
      "id": "fx",
      "title": "汇率",
      "items": [
        {
          "name": "澳元兑美元 AUD/USD",
          "value": "约 0.6580",
          "change": "+0.12%",
          "asOf": "2026-12-07",
          "why": "美元走软，澳元小涨，但仍在一年低点附近。澳洲储备银行周二按兵不动，澳元随后又走弱。",
          "source": "FXStreet（经 Bigdata.com）",
          "url": "https://app.bigdata.com/documents/75B6B3E0FE36FB11EE7D0ACF8BA08E54"
        }
      ]
    },
    {
      "id": "commodities",
      "title": "大宗商品",
      "items": [
        {
          "name": "布伦特原油",
          "value": "89.89 美元/桶",
          "change": "−1.90%",
          "asOf": "2026-12-07",
          "why": "2 月布伦特合约结算价。市场担心全球原油供应过剩，油价连续走低。",
          "source": "TradingKey 收盘回顾（经 Bigdata.com）",
          "url": "https://app.bigdata.com/documents/7D53775D5735BC74A76EB392FB03BA1D"
        },
        {
          "name": "黄金",
          "value": "约 3,780–3,806 美元/盎司",
          "asOf": "2026-12-07",
          "why": "COMEX 期货涨约 0.6% 到 3,805.7 美元；现货报约 3,780 美元。从近期低点继续回升，市场在等美联储决议。",
          "source": "InfoQuanta 隔夜市场报告（经 Bigdata.com）",
          "url": "https://app.bigdata.com/documents/1844C611D459C70A4C304D7A034CED23",
          "change": "期货约 +0.6%"
        }
      ]
    },
    {
      "id": "crypto",
      "title": "加密货币",
      "items": [
        {
          "name": "比特币 BTC",
          "value": "约 47,200–48,000 美元",
          "change": "约 +3.6%",
          "asOf": "2026-12-07",
          "why": "周末一度跌破 4.2 万美元后反弹，带动 Coinbase 等加密股上涨。比特币 24 小时交易，各家快照时点不同。",
          "source": "BabyPips 市场回顾（经 Bigdata.com）",
          "url": "https://app.bigdata.com/documents/BDAA864DBD31B84FB47C51803946B670"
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
      "why": "美东周三下午 5:30 截止。看能否按期交、董事会调查有无新发现；逾期可能引来交易所和 SEC 的进一步要求。",
      "source": "Yahoo Finance（Proactive）本周看点",
      "url": "https://finance.yahoo.com/economy/policy/articles/week-ahead-fed-decision-inflation-154100255.html",
      "confirmed": true,
      "articles": [
        "nvidia-10q-2026-12-05"
      ],
      "tickers": [
        "NVDA"
      ],
      "brisbane": "早上 7:30"
    },
    {
      "date": "2026-12-10",
      "brisbane": "清晨 5:00",
      "title": "美联储议息结果与经济预测",
      "kind": "利率",
      "why": "纽约时间 12 月 9 日下午 2 点公布，附带官员对利率路径的预测（点阵图）。影响美元、美债收益率和全球股市。",
      "source": "美联储 FOMC 日程",
      "url": "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm",
      "confirmed": true
    },
    {
      "date": "2026-12-10",
      "brisbane": "晚上 11:30",
      "title": "美国 11 月 CPI 通胀数据",
      "kind": "数据",
      "why": "通胀高于预期通常推高收益率、压低成长股；低于预期则相反。",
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
      "why": "英伟达近期的内控问题和出口管制争议还在发酵，听证后的消息可能影响英伟达和整个芯片板块。",
      "source": "NewsMax（路透社）收盘报道",
      "url": "https://app.bigdata.com/documents/E076463C0137BFCCABE4F12000F08737",
      "confirmed": false,
      "tickers": [
        "NVDA"
      ]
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
  "note": "每个交易日收盘后整理一次：指数成分股里涨得最多和跌得最多的各 5 只。涨跌幅来自公开收盘汇总；「为什么」是 AI 根据当天公开报道做的分析，不一定是唯一原因，点来源可以核对。",
  "boards": [
    {
      "id": "us",
      "title": "美股 · 标普 500",
      "universe": "标普 500 成分股",
      "session": "2026-12-07",
      "sessionLabel": "美东周一收盘，即布里斯班周二早上",
      "index": "标普 500 当天 −1.02%",
      "summary": "AI 分析：半导体和 AI 板块是当天的重灾区。伯恩斯坦下调美光评级、认为存储芯片价格 6 到 12 个月内见顶，闪迪大跌 11%、美光跌 6.7%，费城半导体指数跌 3.96%；英伟达推迟季报连跌第四天，摩根大通又说 AI 资本开支接近顶点、下调 GE Vernova。上涨的多是和 AI 订单关系不大的公司：有分拆或经营利好的个股，以及随比特币反弹的 Coinbase。",
      "source": "路透社收盘报道（MarketScreener 页面涨跌榜）",
      "url": "https://www.marketscreener.com/news/wall-street-drops-as-ai-growth-worries-mount-tesla-tumbles-ce7851d3dc8df422",
      "gainers": [
        {
          "symbol": "IP",
          "name": "International Paper 国际纸业",
          "kind": "公司",
          "change": "+9.49%",
          "about": "美国最大的纸包装公司之一，主要做瓦楞纸箱和包装纸板。",
          "why": "当天完成了把欧洲包装业务 DS Smith 分拆、在伦敦单独上市。分拆当天股价的涨跌幅计算受除权方式影响，不同数据源差别很大（有的盘中显示下跌），这个数字最好对照公司公告理解，不代表股东真的多赚了这么多。",
          "sources": [
            [
              "Packaging Insights：DS Smith 12 月 7 日分拆上市",
              "https://www.packaginginsights.com/news/ds-smith-london-stock-exchange-spinoff.html"
            ],
            [
              "彭博 Stock Movers 收盘播报（经 Bigdata.com）",
              "https://app.bigdata.com/documents/9763F906A7F750A778D1444606FBDAE1"
            ]
          ]
        },
        {
          "symbol": "COIN",
          "name": "Coinbase",
          "kind": "公司",
          "change": "+7.92%",
          "about": "美国最大的加密货币交易平台，收入主要来自交易手续费、托管和稳定币利息。",
          "why": "比特币周末跌破 4.2 万美元后反弹，周一涨了 3% 到 4%，加密相关股票一起回升。Coinbase 的收入和加密交易活跃度直接挂钩，所以涨得比币价多。",
          "sources": [
            [
              "Benzinga：加密市场回升带动 Coinbase（经 Bigdata.com）",
              "https://app.bigdata.com/documents/234409C084F720F35A67F506DBB80484"
            ]
          ],
          "themes": [
            "crypto-deleveraging"
          ]
        },
        {
          "symbol": "CHTR",
          "name": "Charter 特许通讯",
          "kind": "公司",
          "change": "+6.47%",
          "about": "美国第二大有线电视和宽带公司，品牌叫 Spectrum，今年 8 月完成收购 Cox。",
          "why": "CEO 在瑞银媒体通讯大会上说暂时没看到 SpaceX 星链带来「实质影响」，并强调收购 Cox 后约 30 亿美元的协同和降本，2027 年起资本开支下降、自由现金流会明显增加。",
          "sources": [
            [
              "Yahoo Finance：Charter 收盘涨超 6%（经 Bigdata.com）",
              "https://app.bigdata.com/documents/3BD2C0C81657B2A91A2ED1E52691AF65"
            ]
          ]
        },
        {
          "symbol": "DASH",
          "name": "DoorDash",
          "kind": "公司",
          "change": "+5.37%",
          "about": "美国最大的外卖和即时配送平台，也做商超和零售配送。",
          "why": "宣布扩大和谷歌母公司 Alphabet 旗下无人机配送公司 Wing 的合作，把无人机送餐、送杂货扩展到休斯敦、底特律、凤凰城、费城等更多城市。它和 AI 芯片订单无关，也吸引了从科技股流出的资金。",
          "sources": [
            [
              "彭博 Stock Movers 收盘播报（经 Bigdata.com）",
              "https://app.bigdata.com/documents/9763F906A7F750A778D1444606FBDAE1"
            ]
          ]
        },
        {
          "symbol": "DXCM",
          "name": "DexCom 德康医疗",
          "kind": "公司",
          "change": "+5.12%",
          "about": "美国医疗器械公司，做连续血糖监测仪（贴在皮肤上的小传感器），主要给糖尿病患者用。",
          "why": "没有查到公司自身的消息。12 月 3 日美国联邦医保（Medicare）的覆盖草案比预期严格，它当天大跌约 15%；AI 推测周一的上涨主要是跌多之后的反弹，加上医疗股在科技股大跌时偏防御。",
          "sources": [
            [
              "Medical Daily：Medicare 血糖仪草案与 12 月 3 日股价下跌（经 Bigdata.com）",
              "https://app.bigdata.com/documents/11C27796EC26D57D9B2C5E8F8E45414E"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "SNDK",
          "name": "Sandisk 闪迪",
          "kind": "公司",
          "change": "−11.35%",
          "about": "美国闪存公司（NAND），做固态硬盘和存储卡，AI 数据中心是它近期最大的增长来源。",
          "why": "伯恩斯坦把同行美光降级，认为 NAND 闪存价格约 6 个月后见顶、DRAM 约 12 个月后见顶。闪迪是纯闪存公司，过去一年的增长主要靠涨价，所以对「价格见顶」最敏感；高盛也把它的目标价从 250 美元降到 180 美元。",
          "sources": [
            [
              "ABCMoney：闪迪因美光降级大跌（经 Bigdata.com）",
              "https://app.bigdata.com/documents/6E254917D156117E74CEE5970B83BBB9"
            ],
            [
              "TIKR：伯恩斯坦为何放弃美光（经 Bigdata.com）",
              "https://app.bigdata.com/documents/E48A2E44756AD2E52A83099E1EBFD277"
            ]
          ],
          "themes": [
            "ai-infrastructure"
          ]
        },
        {
          "symbol": "TSLA",
          "name": "Tesla 特斯拉",
          "kind": "公司",
          "change": "−10.36%",
          "about": "美国电动车公司，也做储能电池、自动驾驶和人形机器人。",
          "why": "特斯拉在提交给美国证监会的文件里说，和 SpaceX 的合并谈判因估值等条件谈不拢而终止，双方的特别委员会都已解散。市场原本期待两家马斯克公司合并，期望落空后大跌；SpaceX 也跌了 2.9%。",
          "sources": [
            [
              "MT Newswires 收盘报道（经 Bigdata.com）",
              "https://app.bigdata.com/documents/71780FF22241CC0D0FD0B8084918579C"
            ],
            [
              "Yahoo Finance 收盘直播",
              "https://finance.yahoo.com/markets/live/stock-market-today-nasdaq-sp-500-and-dow-slide-as-chip-stocks-fall-bitcoin-stabilizes-163018137.html"
            ]
          ]
        },
        {
          "symbol": "CRWD",
          "name": "CrowdStrike 众击",
          "kind": "公司",
          "change": "−8.17%",
          "about": "美国网络安全公司，主要卖保护电脑和服务器的终端安全软件，按订阅收费。",
          "why": "上周网络安全股因「AI 和量子计算威胁现有加密」的警告大涨，周一集体回吐，投资者怀疑这些担忧能否很快变成企业订单。CrowdStrike 近期宣布全股票收购 Zscaler，股本摊薄的顾虑也还在。当天分析师其实上调了它的目标价。",
          "sources": [
            [
              "Benzinga：CrowdStrike 周一为何下跌（经 Bigdata.com）",
              "https://app.bigdata.com/documents/4C56BBF8F975CD0D41C27AC142593141"
            ]
          ],
          "themes": [
            "post-quantum"
          ]
        },
        {
          "symbol": "GEV",
          "name": "GE Vernova",
          "kind": "公司",
          "change": "−6.85%",
          "about": "美国发电设备公司，做燃气轮机、风电和电网设备，是 AI 数据中心用电的主要供应商之一。",
          "why": "摩根大通把评级从「增持」降到「中性」，目标价从 1,000 美元降到 950 美元，理由是前十大 AI 资本开支公司里有三家暗示两年内开支见顶，发电设备订单可能已在高点、之后几年下降。",
          "sources": [
            [
              "Nasdaq（Motley Fool）：GE Vernova 周一为何大跌（经 Bigdata.com）",
              "https://app.bigdata.com/documents/E26F9BA0921BD91976C2D98772298BE2"
            ]
          ],
          "themes": [
            "ai-power"
          ]
        },
        {
          "symbol": "MU",
          "name": "Micron 美光",
          "kind": "公司",
          "change": "−6.73%",
          "about": "美国最大的存储芯片公司，做 DRAM 内存、HBM 高带宽内存（AI 芯片要用）和闪存。",
          "why": "伯恩斯坦分析师把美光从「跑赢大盘」降到「与大盘持平」，目标价从 1,300 美元降到 760 美元，认为内存价格将在 6 到 12 个月内见顶、2028 年回落到正常水平。美光今年涨幅很大，评级下调后获利了结明显。它 12 月 17 日（美东）发财报。",
          "sources": [
            [
              "TIKR：伯恩斯坦为何放弃美光（经 Bigdata.com）",
              "https://app.bigdata.com/documents/E48A2E44756AD2E52A83099E1EBFD277"
            ],
            [
              "智通财经：存储周期见顶论（经 Bigdata.com）",
              "https://app.bigdata.com/documents/4F42AEA9B0A1DF84EA91E2CDCA9E3A8A"
            ]
          ],
          "themes": [
            "ai-infrastructure"
          ]
        }
      ]
    }
  ]
};
