// 由 scripts/build-content.mjs 根据 content/ 生成，请勿直接修改。改 content/ 后运行 npm run content。
export const overview = {
  "asOf": "2026-12-05",
  "note": "以下是每周整理的收盘快照，不是实时行情。数值来自公开报道，不同数据源可能有小差异；需要精确数字请点「核对」看原始来源。",
  "groups": [
    {
      "id": "equities",
      "title": "股市",
      "items": [
        {
          "name": "标普 500",
          "value": "7,297.07",
          "change": "−1.47%",
          "asOf": "2026-12-04",
          "why": "芯片和 AI 基建股领跌：英伟达披露 10-Q 延期，叠加「OpenAI 收入增长放缓」的报道。",
          "source": "Portfolio Terminal 收盘汇总",
          "url": "https://portfolio-terminal.com/markets/stock-market-close/december-4-2026",
          "articles": [
            "nvidia-10q-2026-12-05"
          ]
        },
        {
          "name": "纳斯达克综合指数",
          "value": "24,186.78",
          "change": "−2.37%",
          "asOf": "2026-12-04",
          "why": "科技股权重高，英伟达单日跌约 7.8%，博通、甲骨文、AMD 同跌。",
          "source": "CEO Economy 收盘报道",
          "url": "https://ceoeconomy.com/article/nyse-market-close-2026-12-04",
          "articles": [
            "nvidia-10q-2026-12-05"
          ]
        },
        {
          "name": "澳股 ASX 200",
          "value": "9,161.9",
          "change": "周涨 3.72%",
          "asOf": "2026-12-04",
          "why": "矿业和能源股带动连涨，与美股科技股的跌势分化。",
          "source": "Swingfolio 澳股周报",
          "url": "https://swingfolio.com/daily/2026-12-05/weekend"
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
          "asOf": "2026-12-04",
          "why": "收益率在 5% 以上，意味着「无风险」回报很高，会压低高估值成长股的吸引力。下周有美联储议息和 CPI。",
          "source": "据报道；美国财政部每日收益率表可核对",
          "url": "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve",
          "lessons": [
            "rates-stocks"
          ]
        },
        {
          "name": "澳洲央行现金利率目标",
          "value": "4.85%",
          "asOf": "2026-11-03",
          "why": "11 月从 4.60% 加息到 4.85%。12 月 8 日再开会。",
          "source": "澳洲储备银行公告",
          "url": "https://www.rba.gov.au/media-releases/2026/mr-26-30.html",
          "articles": [
            "rba"
          ],
          "lessons": [
            "rates-stocks"
          ]
        }
      ]
    },
    {
      "id": "fx",
      "title": "汇率",
      "items": [
        {
          "name": "澳元兑美元 AUD/USD",
          "value": "约 0.6586",
          "change": "周跌约 1%",
          "asOf": "2026-12-04",
          "why": "澳元走弱时，用澳元计算的美股持仓会「多赚」一点；反过来也成立。",
          "source": "据报道；澳洲储备银行汇率表可核对",
          "url": "https://www.rba.gov.au/statistics/frequency/exchange-rates.html",
          "lessons": [
            "fx"
          ]
        }
      ]
    },
    {
      "id": "commodities",
      "title": "大宗商品",
      "items": [
        {
          "name": "铁矿石",
          "value": "约 92.58 美元/吨",
          "change": "周涨约 2.1%",
          "asOf": "2026-12-04",
          "why": "铁矿石是 BHP 等澳洲矿企的主要收入来源，也影响澳元。",
          "source": "Market Index",
          "url": "https://www.marketindex.com.au/iron-ore",
          "lessons": [
            "commodities-asx"
          ]
        },
        {
          "name": "WTI 原油",
          "value": "约 82–84 美元/桶",
          "asOf": "2026-12-04",
          "why": "据报道已连续五周下跌，库存增加。各数据源的收盘时点不同，数字有差异。",
          "source": "Investing.com 历史数据",
          "url": "https://www.investing.com/commodities/crude-oil-historical-data",
          "lessons": [
            "futures"
          ]
        },
        {
          "name": "黄金",
          "value": "约 3,650–3,800 美元/盎司",
          "asOf": "2026-12-04",
          "why": "当天各家报道方向都不一致（有的跌 2%，有的涨 0.6%），说明快照时点很重要；以交易所结算价为准。",
          "source": "Trading Economics",
          "url": "https://tradingeconomics.com/commodity/gold",
          "lessons": [
            "futures"
          ]
        }
      ]
    },
    {
      "id": "crypto",
      "title": "加密货币",
      "items": [
        {
          "name": "比特币 BTC",
          "value": "约 42,500 美元",
          "change": "一度跌破 42,000",
          "asOf": "2026-12-05",
          "why": "量子安全担忧加上杠杆多头被强平，两天爆仓超过 70 亿美元，创 2024 年初以来新低。",
          "source": "CoinGecko（实时价格）",
          "url": "https://www.coingecko.com/en/coins/bitcoin",
          "articles": [
            "crypto-liquidation-2026-12-05",
            "sbit-2026-12-04"
          ],
          "lessons": [
            "liquidation",
            "perpetuals"
          ]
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
      "brisbane": "下午 1:30",
      "title": "澳洲央行议息结果",
      "kind": "利率",
      "why": "11 月刚加息到 4.85%。再加息会影响房贷、澳元和银行股。",
      "source": "澳洲储备银行会议日程",
      "url": "https://www.rba.gov.au/schedules-events/board-meeting-schedules.html",
      "confirmed": true,
      "articles": [
        "rba"
      ],
      "lessons": [
        "rates-stocks"
      ]
    },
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
      "date": "2026-12-09",
      "title": "英伟达补交第三季度 10-Q 的延期截止日（约）",
      "kind": "个股",
      "why": "看能否按期交、董事会调查有无新发现。逾期可能引来交易所和 SEC 的进一步要求。",
      "source": "据报道的 SEC 延期通知",
      "url": "https://stockanalysis.com/news/nvidia-delays-10-q-material-weaknesses/",
      "confirmed": false,
      "articles": [
        "nvidia-10q-2026-12-05"
      ],
      "tickers": [
        "NVDA"
      ]
    },
    {
      "date": "2026-12-10",
      "brisbane": "清晨 5:00",
      "title": "美联储议息结果与经济预测",
      "kind": "利率",
      "why": "纽约时间 12 月 9 日下午 2 点公布，附带官员对利率路径的预测（点阵图）。影响美元、美债收益率和全球股市。",
      "source": "美联储 FOMC 日程",
      "url": "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm",
      "confirmed": true,
      "lessons": [
        "rates-stocks"
      ]
    },
    {
      "date": "2026-12-10",
      "brisbane": "晚上 11:30",
      "title": "美国 11 月 CPI 通胀数据",
      "kind": "数据",
      "why": "通胀高于预期通常推高收益率、压低成长股；低于预期则相反。",
      "source": "美国劳工统计局发布日程",
      "url": "https://www.bls.gov/schedule/news_release/cpi.htm",
      "confirmed": true,
      "lessons": [
        "rates-stocks"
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
      ]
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
      "articles": [
        "rba"
      ],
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
      ]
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
      ]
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
      ]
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
      ]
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
      "session": "2026-12-04",
      "sessionLabel": "美东周五收盘，即布里斯班周六早上",
      "index": "标普 500 当天 −1.5%",
      "summary": "AI 分析：这一天的分化很清楚。《华尔街日报》报道 OpenAI 收入增长落后于自己的目标，市场担心 AI 数据中心的订单会放慢，芯片、光模块和甲骨文这类「AI 基建」股集体大跌；资金转去网络安全、消费和汽车等和 AI 订单关系不大的公司，有业绩或评级利好的个股逆市上涨。",
      "source": "Trefis 标普 500 每日涨跌榜",
      "url": "https://www.trefis.com/stock/spy/articles/631634/sp-500-movers-winners-ftnt-akam-ulta-losers-cohr-orcl-mpwr/2026-12-05",
      "gainers": [
        {
          "symbol": "FTNT",
          "name": "Fortinet 飞塔",
          "kind": "公司",
          "change": "+8.3%",
          "about": "美国网络安全公司，主要卖防火墙硬件和配套的安全订阅服务，客户是企业和政府。",
          "why": "网络安全板块整体走强，资金从 AI 芯片股转向安全软件。报道还提到政府和大型云厂商推动企业升级「抗量子加密」，可能带来一轮防火墙换代需求。这只股票过去一个月已经涨了约 38%。",
          "sources": [
            [
              "TradingKey：Fortinet 当日异动",
              "https://www.tradingkey.com/news/market-movers/262335702-market-movers-ftnt-20261204"
            ]
          ],
          "themes": [
            "post-quantum"
          ]
        },
        {
          "symbol": "AKAM",
          "name": "Akamai 阿卡迈",
          "kind": "公司",
          "change": "+7.3%",
          "about": "美国网络基础设施公司，做内容分发网络（让网站和视频加载更快）、网络安全和云计算服务。",
          "why": "没有查到公司自身的消息。报道把它归入当天的「轮动」：资金卖出芯片和数据中心股，买入安全和软件股。收盘约 108.82 美元。",
          "sources": [
            [
              "aktiencheck：Akamai 标普 500 当日赢家",
              "https://aktiencheck.de/artikel/akamai-aktie-sp-500-gewinner-des-tages-2026-12-04"
            ]
          ]
        },
        {
          "symbol": "ULTA",
          "name": "Ulta Beauty 美妆零售",
          "kind": "公司",
          "change": "+5.9%",
          "about": "美国最大的美妆连锁店之一，卖化妆品、护肤品和香水，也提供美发服务。",
          "why": "周四盘后公布第三季度业绩，好于预期并上调全年指引：销售额增长 7.8% 到 31 亿美元，同店销售增长 5.8%，每股收益 5.90 美元。说明假日季前的消费比市场担心的稳。",
          "sources": [
            [
              "Unusual Whales：Ulta 上调指引后大涨",
              "https://unusualwhales.com/news/ulta-beauty-stock-jumps-raised-guidance-third-quarter-2026-12-04"
            ]
          ]
        },
        {
          "symbol": "F",
          "name": "Ford 福特汽车",
          "kind": "公司",
          "change": "+5.8%",
          "about": "美国老牌汽车制造商，卖燃油车、皮卡、电动车，也在发展储能业务。",
          "why": "摩根士丹利上调了福特的评级，目标价 15 美元，理由是储能业务被低估、原材料变便宜、高利润车型占比提高。评级上调反映的是对未来利润的预期，不是已经赚到的钱。",
          "sources": [
            [
              "StocksToTrade：福特 12 月 4 日动态",
              "https://stockstotrade.com/news/ford-motor-company-f-news-2026-12-04/"
            ]
          ]
        },
        {
          "symbol": "COO",
          "name": "CooperCompanies 库博医疗",
          "kind": "公司",
          "change": "+5.7%",
          "about": "医疗器械公司，主要卖隐形眼镜（CooperVision），也做妇产和生育相关产品。",
          "why": "周四公布第四季度和全年业绩，并给出下一季度指引：季度收入 10.75 亿美元，有机增长 2%。来源没有直接解释股价为什么涨；AI 推测市场认为结果和指引好于担心的水平，加上它属于防御型医疗股，在科技股大跌时受青睐。",
          "sources": [
            [
              "Vision Monday：CooperCompanies 第四季度业绩",
              "https://www.visionmonday.com/business/icymi/article/coopercompanies-reports-q4-and-full-year-2026-financial-results-issues-firstquarter-2027-guidance-1-1/"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "COHR",
          "name": "Coherent 高意",
          "kind": "公司",
          "change": "−9.5%",
          "about": "美国光学和激光公司，做数据中心里的光模块（让服务器之间高速传数据），也做工业激光和材料。",
          "why": "《华尔街日报》报道 OpenAI 收入低于自己的季度目标，市场担心 AI 数据中心建设放慢、光模块订单减少。报道认为这次下跌更多是因为 OpenAI，而不是 Coherent 自身业绩；它的负债上升到约 40 亿美元也是风险。",
          "sources": [
            [
              "TIKR：OpenAI 收入报道拖累 AI 光模块股",
              "https://www.tikr.com/blog/coherent-sinks-7-astera-labs-down-7-as-openai-revenue-shortfall-report-hits-ai-optics"
            ]
          ],
          "themes": [
            "ai-infrastructure"
          ]
        },
        {
          "symbol": "ORCL",
          "name": "Oracle 甲骨文",
          "kind": "公司",
          "change": "−9.4%",
          "about": "美国数据库和企业软件公司，近年大举建设云计算数据中心，OpenAI 是它最大的云客户之一。",
          "why": "据报道 OpenAI 年化收入约 500 亿美元，比目标低近 20%。甲骨文未来的大笔合同约有一半来自 OpenAI，投资者担心对方付不起或推迟。甲骨文的自由现金流已经变成大幅负数，过去一个月股价跌了约 21%。",
          "sources": [
            [
              "TIKR：OpenAI 收入停滞拖累甲骨文",
              "https://www.tikr.com/blog/oracle-sinks-7-as-openais-revenue-stalls-at-50-billion-nearly-20-below-target"
            ]
          ],
          "themes": [
            "ai-infrastructure"
          ],
          "articles": [
            "nvidia-10q-2026-12-05"
          ]
        },
        {
          "symbol": "MPWR",
          "name": "Monolithic Power 芯源系统",
          "kind": "公司",
          "change": "−8.1%",
          "about": "美国芯片公司，做电源管理芯片，给 AI 服务器、汽车和消费电子供电。",
          "why": "没有查到公司自身的坏消息。AI 服务器是它近年增长最快的业务，所以在「AI 投资能不能回本」的担忧下，和英伟达等芯片股一起被卖出。",
          "sources": [
            [
              "美联社：英伟达等 AI 股拖累华尔街",
              "https://www.adn.com/business-economy/2026/12/04/nvidia-other-ai-stocks-drag-down-wall-street-even-as-most-stocks-rise/"
            ]
          ],
          "themes": [
            "ai-infrastructure"
          ]
        },
        {
          "symbol": "AMD",
          "name": "AMD 超威半导体",
          "kind": "公司",
          "change": "−8.0%",
          "about": "美国芯片公司，做电脑和服务器处理器，以及和英伟达竞争的 AI 加速芯片。",
          "why": "和整个 AI 芯片板块一起跌：OpenAI 收入不及目标的报道，让市场怀疑 AI 芯片和数据中心的大笔投资能否回本。英伟达当天也跌约 7.8%。",
          "sources": [
            [
              "美联社：英伟达等 AI 股拖累华尔街",
              "https://www.adn.com/business-economy/2026/12/04/nvidia-other-ai-stocks-drag-down-wall-street-even-as-most-stocks-rise/"
            ]
          ],
          "themes": [
            "ai-infrastructure"
          ],
          "articles": [
            "nvidia-10q-2026-12-05"
          ]
        },
        {
          "symbol": "AVGO",
          "name": "Broadcom 博通",
          "kind": "公司",
          "change": "−7.8%",
          "about": "美国芯片和软件公司，给谷歌等大客户定制 AI 芯片，也做网络交换芯片和企业软件。",
          "why": "同样是 AI 基建股的集体下跌。博通的定制 AI 芯片客户包括大型 AI 公司，如果 AI 公司收入增长放慢，订单前景就会被重新评估。",
          "sources": [
            [
              "美联社：英伟达等 AI 股拖累华尔街",
              "https://www.adn.com/business-economy/2026/12/04/nvidia-other-ai-stocks-drag-down-wall-street-even-as-most-stocks-rise/"
            ]
          ],
          "themes": [
            "ai-infrastructure"
          ],
          "articles": [
            "nvidia-10q-2026-12-05"
          ]
        }
      ]
    }
  ]
};
