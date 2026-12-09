// 由 scripts/build-content.mjs 根据 content/ 生成，请勿直接修改。改 content/ 后运行 npm run content。
export const overview = {
  "asOf": "2026-12-08",
  "note": "每个美股交易日收盘后更新的快照，不是实时行情。数值来自公开报道，不同数据源可能有小差异；需要精确数字请点「核对」看原始来源。",
  "groups": [
    {
      "id": "equities",
      "title": "股市",
      "items": [
        {
          "name": "标普 500",
          "value": "7,257.08",
          "change": "+0.48%",
          "asOf": "2026-12-08",
          "why": "软件和网络安全股带动反弹，微软涨约 4%；但芯片股继续走弱，英伟达连跌第五天。市场在等周三美联储议息结果。",
          "source": "美联社收盘数据（Yahoo Finance，经 Bigdata.com）",
          "url": "https://app.bigdata.com/documents/BB65C9C0DF9E7032A975775A61A14C6B"
        },
        {
          "name": "纳斯达克综合指数",
          "value": "24,026.10",
          "change": "+0.84%",
          "asOf": "2026-12-08",
          "why": "结束连跌。Datadog、Fortinet、AppLovin 等软件和安全股大涨，抵消了 AMD、美光等芯片股的下跌。",
          "source": "美联社收盘数据（Yahoo Finance，经 Bigdata.com）",
          "url": "https://app.bigdata.com/documents/BB65C9C0DF9E7032A975775A61A14C6B"
        },
        {
          "name": "道琼斯工业指数",
          "value": "50,738.80",
          "change": "+0.63%",
          "asOf": "2026-12-08",
          "why": "涨 318 点，结束三连跌；IBM 涨超 6%、微软涨约 4% 领涨成分股。",
          "source": "美联社收盘数据（Yahoo Finance，经 Bigdata.com）",
          "url": "https://app.bigdata.com/documents/BB65C9C0DF9E7032A975775A61A14C6B"
        },
        {
          "name": "费城半导体指数 SOX",
          "value": "8,933.82",
          "change": "−0.65%",
          "asOf": "2026-12-08",
          "why": "大盘反弹时芯片股没跟上：英伟达跌约 0.6%、连跌五天，AMD 跌 2.35%、美光跌约 2%，只有博通和 SK 海力士 ADR 上涨。市场仍担心 AI 投资回报和出口管制收紧。",
          "source": "News1 收盘报道（经 Bigdata.com）",
          "url": "https://app.bigdata.com/documents/DEC8EA082A3B854909C2B493E2B3CC58"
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
          "asOf": "2026-12-08",
          "why": "股市走强、油价上涨让债券小幅下跌；但 3 季度生产率上修、10 年期国债拍卖需求强，限制了收益率上行。市场几乎 100% 押注周三加息 25 个基点。",
          "source": "Barchart 收盘报道（经 Bigdata.com）",
          "url": "https://app.bigdata.com/documents/4A7C46CFBB90C7D81EBB7A17819D40BD",
          "change": "约 +1 个基点"
        }
      ]
    },
    {
      "id": "fx",
      "title": "汇率",
      "items": [
        {
          "name": "澳元兑美元 AUD/USD",
          "value": "约 0.6576",
          "change": "−0.08%",
          "asOf": "2026-12-08",
          "why": "澳洲储备银行周二按兵不动后，澳元一度跌到 0.6550 附近的一年低点，之后基本横盘；美元整体偏强。",
          "source": "Stooq 日线数据",
          "url": "https://stooq.com/q/d/?s=audusd"
        }
      ]
    },
    {
      "id": "commodities",
      "title": "大宗商品",
      "items": [
        {
          "name": "布伦特原油",
          "value": "90.75 美元/桶",
          "change": "+0.96%",
          "asOf": "2026-12-08",
          "why": "2 月合约结算价，结束三连跌。也门胡塞武装无人机袭击沙特天然气设施、美国再制裁伊朗运油网络，中东供应担忧又起。",
          "source": "道琼斯数据（Morningstar，经 Bigdata.com）",
          "url": "https://app.bigdata.com/documents/10F7A53DAE040E40CDC366D63245E27E"
        },
        {
          "name": "黄金",
          "value": "3,797.10 美元/盎司",
          "asOf": "2026-12-08",
          "why": "2 月 COMEX 期货涨 12.3 美元。现货报价各家略有不同（约 3,780 美元），市场在等美联储决议。",
          "source": "加拿大通讯社收盘报道（Yahoo News，经 Bigdata.com）",
          "url": "https://app.bigdata.com/documents/9AD746E12577C30E2687B5B717DBCDBE",
          "change": "+0.32%"
        }
      ]
    },
    {
      "id": "crypto",
      "title": "加密货币",
      "items": [
        {
          "name": "比特币 BTC",
          "value": "约 47,400 美元",
          "change": "约 −0.1% 至 −0.6%",
          "asOf": "2026-12-08",
          "why": "盘中一度跌 2%，美股收盘前企稳。自 11 月底以来累计跌约两成，仍在低位徘徊。比特币 24 小时交易，各家快照时点不同。",
          "source": "Barchart 收盘报道（经 Bigdata.com）",
          "url": "https://app.bigdata.com/documents/4A7C46CFBB90C7D81EBB7A17819D40BD"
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
      "brisbane": "早上 8:30"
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
      "session": "2026-12-08",
      "sessionLabel": "美东周二收盘，即布里斯班周三早上",
      "index": "标普 500 当天 +0.48%",
      "summary": "AI 分析：大盘靠软件和网络安全股反弹，芯片股却没跟上。微软、Datadog、Fortinet 等涨幅居前，说明资金从「AI 硬件」转向「用 AI 的软件和安全公司」；费城半导体指数跌 0.65%，英伟达在内控和出口管制风波中连跌五天，Super Micro 也因英伟达律师证词再跌。周三美联储议息、周四凌晨英伟达补交季报截止，加上博通财报，是半导体板块接下来的关键。（跌幅榜第 3 到 5 名是对照多家收盘报道逐只核实的，暂未找到完整的公开收盘榜单，可能有遗漏。）",
      "source": "Barchart 收盘报道（经 Bigdata.com）；涨跌幅为 Alpha Vantage 收盘报价",
      "url": "https://app.bigdata.com/documents/4A7C46CFBB90C7D81EBB7A17819D40BD",
      "gainers": [
        {
          "symbol": "CHTR",
          "name": "Charter 特许通讯",
          "kind": "公司",
          "change": "+11.48%",
          "about": "美国第二大有线电视和宽带公司，品牌叫 Spectrum，今年完成收购 Cox。",
          "why": "AT&T CEO 在瑞银媒体大会上说第四季度「通常不是宽带好季度」，前一天又说光纤用户平均收入会继续下滑，花旗认为 AT&T 宽带走弱对 Charter 和康卡斯特有利；Charter CEO 同场表示整合 Cox「进展很好」。",
          "sources": [
            [
              "Kiplinger 收盘报道（经 Bigdata.com）",
              "https://app.bigdata.com/documents/450BEFF60617D59759774B69AC4D4F2A"
            ],
            [
              "Barchart 收盘报道（经 Bigdata.com）",
              "https://app.bigdata.com/documents/4A7C46CFBB90C7D81EBB7A17819D40BD"
            ]
          ]
        },
        {
          "symbol": "APP",
          "name": "AppLovin",
          "kind": "公司",
          "change": "+11.40%",
          "about": "美国移动广告技术公司，用 AI 推荐引擎帮游戏和电商 App 投放广告。",
          "why": "Stifel 首次覆盖给出「买入」并列为首选股，目标价 550 美元，带动股价领涨纳斯达克 100。",
          "sources": [
            [
              "Barchart 收盘报道（经 Bigdata.com）",
              "https://app.bigdata.com/documents/4A7C46CFBB90C7D81EBB7A17819D40BD"
            ]
          ]
        },
        {
          "symbol": "FTNT",
          "name": "Fortinet 飞塔",
          "kind": "公司",
          "change": "+9.60%",
          "about": "美国网络安全公司，主要卖防火墙硬件和安全订阅服务。",
          "why": "公司当天没有新公告。瑞银预计全球网络安全支出将从 2026 年的 2,400 亿美元增到 2029 年的 3,230 亿美元，AI 攻击和后量子加密迁移推高需求，网络安全股集体上涨；它 12 月 2 日在瑞银大会上讲的订阅收入前景也在继续发酵。",
          "sources": [
            [
              "IBTimes：Fortinet 随网络安全股上涨（经 Bigdata.com）",
              "https://app.bigdata.com/documents/C97CD3FC1D9B6E9DC050E5C726EE2690"
            ],
            [
              "格隆汇：AI 安全升级推高支出预期（经 Bigdata.com）",
              "https://app.bigdata.com/documents/77B18214F10BB7E156D79BE8D72FA65F"
            ]
          ],
          "themes": [
            "post-quantum"
          ]
        },
        {
          "symbol": "CMCSA",
          "name": "Comcast 康卡斯特",
          "kind": "公司",
          "change": "+8.55%",
          "about": "美国最大的有线电视和宽带公司之一，也拥有 NBC 环球和环球影城。",
          "why": "Wolfe Research 把评级从「同步大市」升到「跑赢大市」，目标价 34 美元，看好明年中分拆 NBC 环球；加上 AT&T 宽带业务走弱的消息，有线宽带股一起上涨。",
          "sources": [
            [
              "Kiplinger 收盘报道（经 Bigdata.com）",
              "https://app.bigdata.com/documents/450BEFF60617D59759774B69AC4D4F2A"
            ],
            [
              "Barchart 收盘报道（经 Bigdata.com）",
              "https://app.bigdata.com/documents/4A7C46CFBB90C7D81EBB7A17819D40BD"
            ]
          ]
        },
        {
          "symbol": "DDOG",
          "name": "Datadog",
          "kind": "公司",
          "change": "+8.15%",
          "about": "美国云监控软件公司，帮企业监控服务器、应用和 AI 模型的运行情况，按用量收费。",
          "why": "没有查到公司自身的消息。周一科技股大跌后，周二软件股集体反弹，Snowflake、Okta、SailPoint 等同样大涨；AI 推测是资金从芯片股转向软件股。",
          "sources": [
            [
              "IBTimes：Datadog 随软件股反弹（经 Bigdata.com）",
              "https://app.bigdata.com/documents/9307353A627FB18E039B353608B409C5"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "AZO",
          "name": "AutoZone 汽车地带",
          "kind": "公司",
          "change": "−6.74%",
          "about": "美国最大的汽车零配件零售连锁之一，也在墨西哥和巴西开店。",
          "why": "发布第一财季业绩，国际业务同店销售增长 7.8%，低于市场预期的 8.66%，领跌标普 500；同行 O'Reilly 也跟着跌约 2.4%。",
          "sources": [
            [
              "Barchart 收盘报道（经 Bigdata.com）",
              "https://app.bigdata.com/documents/4A7C46CFBB90C7D81EBB7A17819D40BD"
            ]
          ]
        },
        {
          "symbol": "JKHY",
          "name": "Jack Henry 杰克亨利",
          "kind": "公司",
          "change": "−6.47%",
          "about": "美国银行软件公司，给中小银行和信用社提供核心系统和支付处理。",
          "why": "CEO 表示如果需要更快应对量子计算对加密的威胁，相关成本可能提前到 2027、2028 年，不在现有业绩指引里，市场担心利润受压。",
          "sources": [
            [
              "Barchart 收盘报道（经 Bigdata.com）",
              "https://app.bigdata.com/documents/4A7C46CFBB90C7D81EBB7A17819D40BD"
            ]
          ],
          "themes": [
            "post-quantum"
          ]
        },
        {
          "symbol": "PHM",
          "name": "PulteGroup 普尔特房屋",
          "kind": "公司",
          "change": "−3.97%",
          "about": "美国大型住宅建筑商，在多个州盖房出售。",
          "why": "同行 Toll Brothers 预计 2027 年交房 8,500 到 9,500 套，远低于市场预期的 10,535 套，跌超 5%，拖累整个建房板块。高利率（10 年期国债约 5%）也压着房贷需求。",
          "sources": [
            [
              "Barchart 收盘报道（经 Bigdata.com）",
              "https://app.bigdata.com/documents/4A7C46CFBB90C7D81EBB7A17819D40BD"
            ]
          ]
        },
        {
          "symbol": "SMCI",
          "name": "Super Micro 超微电脑",
          "kind": "公司",
          "change": "−3.21%",
          "about": "美国服务器制造商，大部分收入来自装英伟达 GPU 的 AI 服务器。",
          "why": "英伟达总法律顾问在国会证词中说，英伟达曾因担心芯片流向中国「阻止过几笔 Super Micro 的交易」；Super Micro 本身也在做出口管制相关的独立调查。主要供应商的态度让市场担心它拿货受影响。",
          "sources": [
            [
              "Edaily：英伟达律师证词后 Super Micro 跌 3%（经 Bigdata.com）",
              "https://app.bigdata.com/documents/49502534EBC1FAFE29F400CFDFE8D273"
            ],
            [
              "Yahoo Finance：英伟达律师称阻止过 Super Micro 交易（经 Bigdata.com）",
              "https://app.bigdata.com/documents/8C6CF9D07D5678F37D4032966E95DAF5"
            ]
          ],
          "themes": [
            "ai-infrastructure"
          ]
        },
        {
          "symbol": "LEN",
          "name": "Lennar 莱纳房屋",
          "kind": "公司",
          "change": "−2.86%",
          "about": "美国最大的住宅建筑商之一，盖房出售，也做房贷业务。",
          "why": "没有查到公司自身的消息。和普尔特一样，受同行 Toll Brothers 下调 2027 年交房预期拖累，建房股普遍下跌。",
          "sources": [
            [
              "Barchart 收盘报道（经 Bigdata.com）",
              "https://app.bigdata.com/documents/4A7C46CFBB90C7D81EBB7A17819D40BD"
            ]
          ]
        }
      ]
    }
  ]
};
// 有往日记录的美股交易日，最新的在前。内容在 market-history.js，点开往日时才读取。
export const historyDays = ["2026-12-08","2026-12-07","2026-12-04"];
