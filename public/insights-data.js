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
