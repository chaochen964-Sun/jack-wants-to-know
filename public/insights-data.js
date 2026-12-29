// 由 scripts/build-content.mjs 根据 content/ 生成，请勿直接修改。改 content/ 后运行 npm run content。
export const overview = {
  "asOf": "2026-12-29",
  "note": "每个美股交易日收盘后更新的快照，不是实时行情。数值来自公开报道，不同数据源可能有小差异；需要精确数字请点「核对」看原始来源。",
  "groups": [
    {
      "id": "equities",
      "title": "股市",
      "items": [
        {
          "name": "标普 500",
          "value": "7,393.40",
          "change": "-0.34%",
          "asOf": "2026-12-29",
          "why": "跌约 26 点，连跌两天，约六成成分股下跌。十年期收益率站上 5%，大型科技股又回落；50 日均线跌破 200 日均线（俗称「死亡交叉」），是 2025 年 4 月以来第一次。能源最强，通信服务最弱。",
          "source": "aktiencheck 标普 500 收盘分析",
          "url": "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-29-12-2026"
        },
        {
          "name": "纳斯达克综合指数",
          "value": "24,936.33",
          "change": "-0.61%",
          "asOf": "2026-12-29",
          "why": "跌约 154 点，失守 25,000 点。Alphabet 披露两款 Gemini 模型的代码被黑客复制，跌 1.59%；Meta 跌 0.97%，英伟达跌 1.23%。纳指 100 跌 0.60% 到 27,755.77。",
          "source": "钜亨网美股盘后",
          "url": "https://news.cnyes.com/news/id/6708224"
        },
        {
          "name": "道琼斯工业指数",
          "value": "50,455.94",
          "change": "-0.05%",
          "asOf": "2026-12-29",
          "why": "跌约 26 点，几乎持平。思科涨约 2%、创 52 周新高，抵消了英伟达等科技股的下跌。",
          "source": "Yahoo Finance / 美联社",
          "url": "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-213323473.html"
        },
        {
          "name": "费城半导体指数 SOX",
          "value": "9,634.80",
          "change": "-1.94%",
          "asOf": "2026-12-29",
          "why": "跌约 190 点，把周一的涨幅全吐回去。美光跌 4.54% 最重，应用材料跌 1.96%，台积电 ADR 跌 1.56%，博通跌 1.52%。对华芯片出口法案 1 月 1 日前后生效，存储芯片涨价也在放慢。",
          "source": "钜亨网美股盘后",
          "url": "https://news.cnyes.com/news/id/6708224"
        }
      ]
    },
    {
      "id": "rates",
      "title": "利率",
      "items": [
        {
          "name": "美国 10 年期国债收益率",
          "value": "约 5.07%",
          "change": "约 +3 个基点",
          "asOf": "2026-12-29",
          "why": "盘中到过 5.105%，是 12 月 4 日以来最高。440 亿美元 7 年期国债拍卖需求偏弱，前一天的 2 年期和 5 年期拍卖也偏弱。2 年期约 4.87%。",
          "source": "investingLive 美洲盘总结",
          "url": "https://investinglive.com/news/investinglive-americas-fx-news-wrap-29-dec-it-s-a-wrap-us-stocks-slip-as-the-10-year-yield-extends-above-5-gold-and-bitcoin-tumble/"
        }
      ]
    },
    {
      "id": "fx",
      "title": "汇率",
      "items": [
        {
          "name": "澳元兑美元 AUD/USD",
          "value": "约 0.6495",
          "change": "约 -0.25%",
          "asOf": "2026-12-29",
          "why": "又回到 0.65 下方。美元指数涨约 0.36% 到 106.8，市场押美联储继续加息；中美贸易争端和霍尔木兹油轮遇袭也压着澳元。",
          "source": "investingLive 美洲盘总结",
          "url": "https://investinglive.com/news/investinglive-americas-fx-news-wrap-29-dec-it-s-a-wrap-us-stocks-slip-as-the-10-year-yield-extends-above-5-gold-and-bitcoin-tumble/"
        }
      ]
    },
    {
      "id": "commodities",
      "title": "大宗商品",
      "items": [
        {
          "name": "布伦特原油",
          "value": "约 87.2 美元/桶",
          "change": "约 -0.9%",
          "asOf": "2026-12-29",
          "why": "3 月合约收 87.18 美元；2 月合约结算 89.37 美元，跌 0.9%。WTI 2 月合约结算 78.93 美元，跌 1.2%，连跌四天。霍尔木兹仍有船只遇袭，但中东原油照常运出，年底成交又清淡。",
          "source": "Rigzone 原油结算",
          "url": "https://www.rigzone.com/news/oil_falls_as_middle_east_crude_flows_hold-29-dec-2026-185427-article"
        },
        {
          "name": "黄金",
          "value": "约 3,542 美元/盎司",
          "change": "约 -1.4%",
          "asOf": "2026-12-29",
          "why": "收益率站上 5%、美元走强，持有黄金的成本变高，盖过了避险需求。（尾盘现货价格）",
          "source": "investingLive 美洲盘总结",
          "url": "https://investinglive.com/news/investinglive-americas-fx-news-wrap-29-dec-it-s-a-wrap-us-stocks-slip-as-the-10-year-yield-extends-above-5-gold-and-bitcoin-tumble/"
        }
      ]
    },
    {
      "id": "crypto",
      "title": "加密货币",
      "items": [
        {
          "name": "比特币 BTC",
          "value": "约 4.8 万美元（美股收盘前后）",
          "change": "约 -1% 至 -2%",
          "asOf": "2026-12-29",
          "why": "跟着科技股走弱，收益率上升也压着没有利息的资产。investingLive 尾盘报 47,890 美元，CoinGecko 收盘后约 48,217 美元。",
          "source": "CoinGecko；investingLive",
          "url": "https://investinglive.com/news/investinglive-americas-fx-news-wrap-29-dec-it-s-a-wrap-us-stocks-slip-as-the-10-year-yield-extends-above-5-gold-and-bitcoin-tumble/"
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
      "date": "2026-12-23",
      "brisbane": "晚上 11:30",
      "title": "美国 11 月 PCE 物价、个人收支、第三季度 GDP 终值和耐用品订单",
      "kind": "数据",
      "why": "已公布：11 月 PCE 同比 3.8%（预期 3.7%），核心 3.4%，是三年来最高；第三季度 GDP 增长 4.3%，耐用品订单降 1.6%。期货市场估计 1 月再加息的概率约 83%。",
      "source": "aktiencheck 道指收盘分析",
      "url": "https://aktiencheck.de/artikel/dow-jones-check-handelsschluss-23-12-2026-nvidia-disney-caterpillar-salesforce",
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
      "date": "2026-12-23",
      "brisbane": "晚上 11:30（美东 12 月 23 日上午 8:30，因圣诞提前一天）",
      "title": "美国每周初请失业金人数",
      "kind": "数据",
      "why": "已公布：18.1 万人，低于预期的 19 万，和前一周持平，就业市场仍然偏紧，支持 1 月再加息的预期。",
      "source": "aktiencheck 道指收盘分析",
      "url": "https://aktiencheck.de/artikel/dow-jones-check-handelsschluss-24-12-2026-salesforce-cisco-ibm-home-depot-amazon",
      "confirmed": true,
      "tickers": []
    },
    {
      "date": "2026-12-24",
      "brisbane": "凌晨 1:00（美东 12 月 23 日上午 10 点）",
      "title": "美国 11 月新屋销售",
      "kind": "数据",
      "why": "已公布：年化 56.2 万套，比上月降 11.1%，远低于约 65 万套的预期，是 2022 年 9 月以来最低，高房贷利率明显压住了买房需求。",
      "source": "Unusual Whales 收盘报道",
      "url": "https://unusualwhales.com/news/stock-market-close-anthropic-tech-rally-2026-12-23",
      "confirmed": true
    },
    {
      "date": "2026-12-24",
      "brisbane": "早上（美东 12 月 23 日）",
      "title": "中美贸易休战延长六个月，到 2027 年 7 月 10 日",
      "kind": "政策",
      "why": "已公布：财政部长贝森特和贸易代表格里尔宣布延期，原定 1 月 10 日到期。关税和稀土出口管制暂时不会升级，稀土股 MP Materials 从盘中涨超 10% 转为收跌约 1.9%。芯片出口法案仍可能引来中方反制。",
      "source": "Yahoo Finance",
      "url": "https://finance.yahoo.com/economy/policy/article/us-china-agree-to-extend-trade-truce-for-another-6-months-treasury-sec-bessent-says-215039753.html",
      "confirmed": true
    },
    {
      "date": "2026-12-25",
      "brisbane": "清晨 4:00（美东 12 月 24 日下午 1 点）",
      "title": "美股平安夜提前收盘，圣诞节休市一天",
      "kind": "休市",
      "why": "12 月 24 日已提前收盘：标普 500 涨 0.71%，费城半导体指数跌 0.90%。25 日圣诞节全天休市，周一（12 月 28 日）恢复交易。",
      "source": "The Company Chronicle 收盘报道",
      "url": "https://thecompanychronicle.com/story/stocks-close-early-trade-truce-december-24-2026",
      "confirmed": true
    },
    {
      "date": "2026-12-25",
      "brisbane": "晚上 6:00（美东凌晨 3 点）",
      "title": "约 100 亿美元比特币期权到期",
      "kind": "市场",
      "why": "Deribit 年底大额到期。到期前空头回补推动比特币一度突破 5 万美元，到期后波动可能变大，影响 Strategy、Coinbase 等股票。",
      "source": "Global View（引用 QCP Capital）",
      "url": "https://global-view.com/market-desk/christmas-eve-market-wrap-santa-rally/",
      "confirmed": true,
      "tickers": [
        "MSTR",
        "COIN"
      ]
    },
    {
      "date": "2026-12-28",
      "brisbane": "晚上 11:30（美东上午 8:30）",
      "title": "美国 11 月商品贸易和库存初值",
      "kind": "数据",
      "why": "已公布：11 月商品贸易逆差扩大到 1,627 亿美元，创纪录，远高于约 1,456 亿的预期，AI 相关设备进口是主要推手。逆差扩大会拖低第四季度 GDP 估算。",
      "source": "TheStreet Pro 收盘整理",
      "url": "https://pro.thestreet.com/stock-market-today/2026-12-28",
      "confirmed": true
    },
    {
      "date": "2026-12-28",
      "title": "新加坡法院起诉英伟达前客户 Megaspeed",
      "kind": "个股",
      "why": "已起诉：Megaspeed 被控两项罪名，涉及 576 台装有英伟达芯片的服务器，价值约 1.62 亿美元。公司否认，案件延到 2 月 22 日。指控没有针对英伟达，英伟达周一收盘基本持平。",
      "source": "StockAnalysis",
      "url": "https://stockanalysis.com/news/singapore-charges-megaspeed-nvidia-servers/",
      "confirmed": true,
      "tickers": [
        "NVDA"
      ],
      "brisbane": "下午（新加坡时间周一）"
    },
    {
      "date": "2026-12-31",
      "brisbane": "清晨 5:00",
      "title": "美联储 12 月会议纪要",
      "kind": "利率",
      "why": "纽约时间 12 月 30 日下午 2 点发布。十年期收益率已站上 5%，市场估 1 月再加息的概率约八到九成，要看官员对继续加息有多大共识。",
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
      "date": "2027-01-01",
      "brisbane": "美东 1 月 1 日前后，具体时刻未定",
      "title": "对华芯片出口法案预计自动成为法律（特朗普不签）",
      "kind": "政策",
      "why": "特朗普 12 月 27 日改口：不签，但会让法案生效。多数报道说是 1 月 1 日，也有说 1 月 2 日。生效后美国要用 90 天列出受限设备和工厂，再和荷兰、日本等盟友谈约 150 天。要看中国是否同时公布反制，例如稀土管制。",
      "source": "Investing.com",
      "url": "https://www.investing.com/news/stock-market-news/trump-says-he-wont-sign-china-chip-bill-but-will-let-it-become-law-5104214",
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
      "date": "2027-01-07",
      "brisbane": "早上（美东 1 月 6 日收盘后）",
      "title": "星座品牌（Corona 啤酒）发布季度财报",
      "kind": "财报",
      "why": "看美国消费者在高物价和高利率下还愿不愿意花钱买啤酒。电话会在布里斯班时间 1 月 7 日晚上 11 点。",
      "source": "星座品牌公告",
      "url": "https://ir.cbrands.com/news-events/press-releases/detail/349/constellation-brands-to-report-third-quarter-fiscal-2027-financial-results-on-january-6-2027-after-market-close-and-host-conference-call-on-january-7-2027-at-8-00-am-et",
      "confirmed": true,
      "tickers": [
        "STZ"
      ]
    },
    {
      "date": "2027-01-08",
      "brisbane": "晚上 11:30（美东上午 8:30）",
      "title": "美国 12 月非农就业报告",
      "kind": "数据",
      "why": "1 月底美联储议息前最重要的就业数据。早期预测是新增约 7 万人、失业率 4.1%；就业太强会推高再加息的预期。",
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
      "date": "2027-01-08",
      "brisbane": "下午 3:30（美东凌晨 0:30）",
      "title": "台积电公布 12 月营收",
      "kind": "个股",
      "why": "可以算出第四季度总营收，是 AI 芯片需求最早的硬数据之一。正式季报说明会在 1 月 14 日。",
      "source": "CM Elite Group 整理的台积电日程",
      "url": "https://www.cmelitegroup.com/knowledge-hub/tsmc-earnings-date/",
      "confirmed": true,
      "tickers": [
        "TSM"
      ]
    },
    {
      "date": "2027-01-13",
      "brisbane": "凌晨 1:00 电话会（美东 1 月 12 日上午 10 点）",
      "title": "达美航空公布第四季度和全年业绩",
      "kind": "财报",
      "why": "通常是财报季最早的航空公司，看假期出行需求和油价波动对利润的影响。",
      "source": "达美航空公告",
      "url": "https://news.delta.com/delta-air-lines-announces-webcast-december-quarter-and-full-year-2026-financial-results",
      "confirmed": true,
      "tickers": [
        "DAL"
      ]
    },
    {
      "date": "2027-01-13",
      "brisbane": "晚上 11:30（美东上午 8:30）",
      "title": "美国 12 月 CPI 通胀",
      "kind": "数据",
      "why": "1 月底美联储议息前最后一份 CPI。11 月核心 PCE 同比已到 3.4%，再偏高会巩固加息预期，压力主要在高估值科技股。",
      "source": "Kagels Trading 经济日历",
      "url": "https://kagels-trading.com/blog/economic-calendar/",
      "confirmed": true
    },
    {
      "date": "2027-01-09",
      "brisbane": "凌晨（美东 1 月 8 日）",
      "title": "美国最高法院讨论是否受理预测市场案",
      "kind": "政策",
      "why": "三份上诉请求涉及 Kalshi、Robinhood 和 Crypto.com，核心是体育预测合约归联邦还是归各州管。这天只是闭门讨论，是否受理会在之后公布，具体时间未定。",
      "source": "Yahoo Finance / Cryptonews：最高法院将审议三份请求",
      "url": "https://finance.yahoo.com/markets/options/articles/supreme-court-weigh-kalshi-robinhood-161253368.html",
      "confirmed": true,
      "tickers": [
        "HOOD",
        "IBKR",
        "CME"
      ]
    },
    {
      "date": "2027-01-15",
      "brisbane": "期限在英国时间 1 月 15 日，具体时刻未查到",
      "title": "奥驰亚和日本烟草收购帝国烟草：正式出价期限",
      "kind": "个股",
      "why": "报价每股 40 英镑、约 385 亿美元。两家要在这天之前正式出价或宣布退出，之前也可能提前公布或申请延期。",
      "source": "Yahoo Finance",
      "url": "https://finance.yahoo.com/markets/stocks/articles/japan-tobacco-shares-rise-imperial-060858499.html",
      "confirmed": true,
      "tickers": [
        "MO"
      ]
    },
    {
      "date": "2027-01-01",
      "brisbane": "美东 1 月 1 日，具体时刻未定",
      "title": "美国对加拿大汽车、零件和钢铁的 50% 关税期限",
      "kind": "政策",
      "why": "特朗普 8 月宣布从 1 月 1 日起提高到 50%，但到 12 月 26 日还没有正式命令，双方仍可能在最后达成协议。通用、福特等在加拿大生产或采购的车企成本会受影响。",
      "source": "Daijiworld",
      "url": "https://daijiworld.com/news/newsDisplay?newsID=1340030",
      "confirmed": false,
      "tickers": [
        "GM",
        "F"
      ]
    },
    {
      "date": "2026-12-31",
      "brisbane": "凌晨 0:45（美东 12 月 30 日上午 9:45）",
      "title": "美国 12 月芝加哥采购经理人指数",
      "kind": "数据",
      "why": "市场预期约 56，11 月是 57.4。看工厂订单有没有被加息和贸易争端拖慢。",
      "source": "aktiencheck 道指收盘分析",
      "url": "https://aktiencheck.de/artikel/dow-jones-analyse-des-tages-2026-12-28",
      "confirmed": true
    },
    {
      "date": "2026-12-31",
      "brisbane": "晚上 11:30（美东上午 8:30）",
      "title": "美国每周初请失业金人数",
      "kind": "数据",
      "why": "上周 18.1 万人，低于预期。就业一直偏紧，会支持 1 月底再加息的预期。",
      "source": "Vanderbilt Report 一周日程",
      "url": "https://vanderbiltreport.com/week-ahead-december-28-2026-january-3-2027/",
      "confirmed": true
    },
    {
      "date": "2027-01-14",
      "brisbane": "晚上 10:00 起（美东上午 7 点起）",
      "title": "摩根大通、富国银行、摩根士丹利、花旗公布第四季度财报",
      "kind": "财报",
      "why": "财报季正式开始。看高利率对贷款和坏账的影响，以及 AI 公司发债给投行带来的收入。",
      "source": "Admiral Markets 财报季日程",
      "url": "https://admiralmarkets.com/analytics/traders-blog/earnings-season-january-2027",
      "confirmed": true,
      "tickers": [
        "JPM",
        "WFC",
        "MS",
        "C"
      ]
    },
    {
      "date": "2027-01-15",
      "brisbane": "晚上 9:45 起（美东上午 6:45 起）",
      "title": "美国银行、联合健康公布第四季度业绩",
      "kind": "财报",
      "why": "美国银行看消费者存款和信用卡还款情况；联合健康看医疗成本有没有回落，电话会在布里斯班晚上 11 点。",
      "source": "Admiral Markets 财报季日程",
      "url": "https://admiralmarkets.com/analytics/traders-blog/earnings-season-january-2027",
      "confirmed": true,
      "tickers": [
        "BAC",
        "UNH"
      ]
    },
    {
      "date": "2027-01-01",
      "brisbane": "早上 7:00（美东 12 月 31 日周四收盘）",
      "title": "IonQ 纳入标普中型股 400：指数基金预计买入",
      "kind": "个股",
      "why": "标普指数公司美东 12 月 28 日公布，1 月 4 日开盘前生效，IonQ 取代 Equitable。1 月 1 日美股休市，所以跟踪基金多半在 12 月 31 日收盘前后买入；这个买入日是按一般做法推算的。",
      "source": "Investing.com：标普指数成分调整",
      "url": "https://www.investing.com/news/stock-market-news/axiom-solutions-to-join-sp-500-as-ionq-enters-midcap-400-in-index-reshuffle-5105351",
      "confirmed": false,
      "tickers": [
        "IONQ"
      ]
    },
    {
      "date": "2027-01-04",
      "brisbane": "晚上（美东 1 月 4 日开盘前生效）",
      "title": "Flex 分拆的 Axiom 加入标普 500，取代 Aptiv",
      "kind": "个股",
      "why": "标普指数公司 12 月 28 日公布。跟踪标普 500 的基金要买入 Axiom、卖出 Aptiv，多半在 12 月 31 日收盘前后完成。同一天 IonQ 进入标普中型股 400。",
      "source": "Investing.com：标普指数成分调整",
      "url": "https://www.investing.com/news/stock-market-news/axiom-solutions-to-join-sp-500-as-ionq-enters-midcap-400-in-index-reshuffle-5105351",
      "confirmed": true,
      "tickers": [
        "IONQ"
      ]
    },
    {
      "date": "2027-01-06",
      "brisbane": "晚上 11:15（美东上午 8:15）",
      "title": "美国 12 月 ADP 私营就业",
      "kind": "数据",
      "why": "早期预测是新增约 4 万人，是周五非农就业报告前的参考。",
      "source": "Admiral Markets 1 月 4–8 日一周前瞻",
      "url": "https://admiralmarkets.com/analytics/traders-blog/week-ahead-4-january-2027",
      "confirmed": true
    },
    {
      "date": "2027-01-07",
      "brisbane": "晚上 11:30（美东上午 8:30）",
      "title": "美国 11 月贸易收支和每周初请失业金人数",
      "kind": "数据",
      "why": "贸易逆差早期预测约 1,184 亿美元。11 月商品逆差已创纪录，AI 设备进口是主要推手，逆差扩大会拖低第四季度 GDP。",
      "source": "Admiral Markets 1 月 4–8 日一周前瞻",
      "url": "https://admiralmarkets.com/analytics/traders-blog/week-ahead-4-january-2027",
      "confirmed": true
    },
    {
      "date": "2027-01-14",
      "brisbane": "下午 4:00（台湾时间下午 2 点）",
      "title": "台积电第四季度业绩说明会",
      "kind": "财报",
      "why": "公司指引是营收 523 亿至 543 亿美元、毛利率 65% 至 67%。最要看 2027 年资本开支和 AI 芯片需求，会影响英伟达、博通和设备股。",
      "source": "Admiral Markets 1 月 11–15 日一周前瞻",
      "url": "https://admiralmarkets.com/analytics/traders-blog/week-ahead-11-15-january-2027-us-cpi-banks-tsmc",
      "confirmed": true,
      "tickers": [
        "TSM",
        "NVDA",
        "AVGO",
        "ASML"
      ]
    },
    {
      "date": "2027-01-14",
      "brisbane": "晚上 11:30（美东上午 8:30）",
      "title": "美国 12 月 PPI 批发物价",
      "kind": "数据",
      "why": "比 CPI 晚一天。11 月环比降 0.1%、同比涨 5.7%，看企业成本压力有没有回落。",
      "source": "Admiral Markets 1 月 11–15 日一周前瞻",
      "url": "https://admiralmarkets.com/analytics/traders-blog/week-ahead-11-15-january-2027-us-cpi-banks-tsmc",
      "confirmed": true
    },
    {
      "date": "2027-01-15",
      "brisbane": "晚上 11:30（美东上午 8:30）",
      "title": "美国 12 月零售销售",
      "kind": "数据",
      "why": "11 月环比零增长。这份数据能看出圣诞季消费有没有被高利率和高物价压住。",
      "source": "Admiral Markets 1 月 11–15 日一周前瞻",
      "url": "https://admiralmarkets.com/analytics/traders-blog/week-ahead-11-15-january-2027-us-cpi-banks-tsmc",
      "confirmed": true
    },
    {
      "date": "2027-02-10",
      "brisbane": "凌晨（美东 2 月 9 日，具体时间未公布）",
      "title": "五家 AI 公司 CEO 到美国众议院作证",
      "kind": "政策",
      "why": "马斯克、奥特曼（OpenAI）、扎克伯格（Meta）、皮查伊（谷歌）和 Amodei（Anthropic）一起出席。民主党想推动模型上线前审查和数据中心用电披露。",
      "source": "Unite.AI：五位 AI 公司 CEO 出席听证",
      "url": "https://www.unite.ai/pallone-schedules-house-hearing-with-five-frontier-ai-ceos/",
      "confirmed": true,
      "tickers": [
        "GOOGL",
        "META",
        "ANT",
        "SPCX"
      ]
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
      "session": "2026-12-29",
      "sessionLabel": "美东周二收盘，即布里斯班周三早上（澳股是周二澳交所收盘）",
      "threshold": 3.5,
      "summary": "AI 分析：这天 5 只涨超 3.5%、7 只跌超 3.5%。跌的一边以芯片为主：对华芯片法案即将生效、内存涨价放慢、十年期收益率站上 5%，美光、Astera Labs、Credo 和 Arm 一起跌，三倍做多和做空的芯片基金把这个方向放大。涨的一边有两条线：谷歌 Gemini 代码被盗和怀俄明州遭黑客攻击，带动 SentinelOne 和 Okta；IonQ 则因为要进标普中型股 400 而上涨。哔哩哔哩跟着中概股连跌两天，Energy Fuels 吐回周一的稀土涨幅。",
      "source": "每日看盘收盘价（Yahoo Finance）；原因见每只股票的来源",
      "url": "https://news.cnyes.com/news/id/6708224",
      "gainers": [
        {
          "symbol": "IONQ",
          "name": "IonQ",
          "kind": "公司",
          "change": "+8.39%",
          "about": "美国量子计算公司，用离子阱技术造量子计算机，通过亚马逊、微软等云平台出租算力，也直接卖给政府和企业。",
          "why": "标普公司周一收盘后宣布，它 1 月 4 日开盘前纳入标普中型股 400（不是标普 500），跟踪指数的基金必须买入，盘中一度涨约 16%，收盘时涨幅收窄。前一天它刚因对华芯片法案跌 4.67%，也有反弹成分。Rigetti、D-Wave 等量子股盘中也跟着涨。",
          "sources": [
            [
              "The Motley Fool",
              "https://www.fool.com/investing/2026/12/29/why-ionq-stock-jumped-today/"
            ],
            [
              "FX Leaders：量子股上涨",
              "https://www.fxleaders.com/news/2026/12/29/new-contracts-and-sp-midcap-400-send-ionq-qbts-and-rgti-stock-rallying/"
            ]
          ]
        },
        {
          "symbol": "SOXS",
          "name": "三倍做空半导体 ETF",
          "kind": "基金",
          "change": "+5.28%",
          "about": "Direxion 发行的三倍做空半导体 ETF：每天追求 ICE 半导体指数当日涨跌幅的负三倍，芯片股跌它就涨，只适合短线。",
          "why": "它是反向基金，涨是因为芯片股跌。当天费城半导体指数跌 1.94%，美光跌 4.54%，英伟达跌 1.23%。对华芯片出口法案 1 月 1 日前后生效，存储芯片涨价放慢，十年期收益率又站上 5%，把周一芯片股的反弹压了回去。",
          "sources": [
            [
              "钜亨网美股盘后",
              "https://news.cnyes.com/news/id/6708224"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/SOXS/"
            ]
          ]
        },
        {
          "symbol": "SOUN",
          "name": "SoundHound",
          "kind": "公司",
          "change": "+5.10%",
          "about": "美国语音 AI 公司，给汽车、餐厅点餐和客服中心提供语音助手和 AI 客服，收入增长快但还在亏损。",
          "why": "没有查到公司自身的消息，比较像超跌反弹：它今年已跌七成多，前一天又跌 3.77%，当天 BigBear.ai、Serve 机器人等小型 AI 股也各涨约 3%。截至 11 月 30 日，约 35% 的流通股被借来做空，空头买回股票可能放大了涨幅，这一点是推测。",
          "sources": [
            [
              "Kalkine：SoundHound 做空比例",
              "https://kalkine.com/news/artificial-intelligence/why-is-35-of-soundhound-ai-nasdaqsoun-float-sold-short-while-revenue-grows-485"
            ],
            [
              "Foreign Policy Journal：SoundHound 分析",
              "https://www.foreignpolicyjournal.com/2026/12/29/wall-street-stands-firmly-behind-soundhound-ai-nasdaq-soun-despite-ai-analyst-warning-and-73-plunge/"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/SOUN/"
            ]
          ]
        },
        {
          "symbol": "S",
          "name": "SentinelOne",
          "kind": "公司",
          "change": "+5.02%",
          "about": "美国网络安全公司，用 AI 帮企业和政府发现、拦截电脑和云端的攻击，收入几乎都来自订阅。",
          "why": "没有查到公司自身的消息，是网络安全股一起涨，它创下 52 周新高。谷歌披露两款 Gemini 模型的代码被黑客复制，怀俄明州又因连续网络攻击宣布紧急状态，市场预期企业和政府会多花钱防黑客。瑞穗证券看好这个行业 2027 年的表现，也可能有帮助。",
          "sources": [
            [
              "Benzinga：SentinelOne 创 52 周新高",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64487393/sentinelone-stock-hits-52-week-high-whats-going-on"
            ],
            [
              "The Next Web：怀俄明州网络紧急状态",
              "https://thenextweb.com/news/wyoming-cyberattacks-state-of-emergency-national-guard"
            ]
          ]
        },
        {
          "symbol": "OKTA",
          "name": "Okta",
          "kind": "公司",
          "change": "+4.99%",
          "about": "美国最大的独立身份管理公司，帮企业管理员工和客户的登录与权限。",
          "why": "没有查到公司自身的消息，是网络安全股一起涨。怀俄明州因持续数周的 AI 黑客攻击宣布紧急状态，谷歌又披露 Gemini 代码被盗，而且黑客用的是员工账号，正好对上它做的登录和身份管理。",
          "sources": [
            [
              "The Motley Fool",
              "https://www.fool.com/investing/2026/12/29/why-okta-stock-rallied-on-tuesday/"
            ],
            [
              "Unusual Whales：Alphabet 8-K",
              "https://unusualwhales.com/news/alphabet-8-k-material-cybersecurity-incident-gemini-testing-environment-2026-12-29"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-29-12-2026"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "UUUU",
          "name": "Energy Fuels",
          "kind": "公司",
          "change": "−6.30%",
          "about": "美国主要的铀生产商之一，在犹他州经营铀加工厂，同时加工稀土和钒。",
          "why": "没有查到公司自身的坏消息，更像短线资金获利了结。市场押中国会限制稀土出口，它 12 月 23 日涨 7.6%、周一又涨 5.8%，周二把周一的涨幅全部吐回。稀土股当天走势分化，Critical Metals 涨约 19%、USA Rare Earth 涨 5%，说明题材还在，只是资金换了股票。",
          "sources": [
            [
              "Motley Fool：Critical Metals 大涨",
              "https://www.fool.com/investing/2026/12/29/why-critical-metals-stock-popped-on-tuesday/"
            ],
            [
              "StockTitan 12 月 29 日盘面",
              "https://www.stocktitan.net/articles/stock-market-today-live-december-29-2026"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/UUUU/"
            ]
          ]
        },
        {
          "symbol": "SOXL",
          "name": "三倍做多半导体 ETF",
          "kind": "基金",
          "change": "−6.16%",
          "about": "Direxion 发行的三倍做多半导体 ETF：每天追求 ICE 半导体指数当日涨跌幅的三倍，涨跌都会放大，只适合短线。",
          "why": "芯片股下跌被它放大约三倍。当天费城半导体指数跌 1.94%，美光、Astera Labs、Arm 跌得最重。对华芯片出口法案 1 月 1 日前后生效，TrendForce 预计内存涨价放慢，十年期收益率又站上 5%，周一的反弹没能延续。",
          "sources": [
            [
              "钜亨网美股盘后",
              "https://news.cnyes.com/news/id/6708224"
            ],
            [
              "GuruFocus / Yahoo Finance：内存价格预测",
              "https://finance.yahoo.com/markets/stocks/articles/trendforce-sees-memory-price-gains-203942757.html"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/SOXL/"
            ]
          ]
        },
        {
          "symbol": "BILI",
          "name": "哔哩哔哩",
          "kind": "公司",
          "change": "−5.37%",
          "about": "中国年轻人常用的视频网站（B 站），靠广告、会员、直播打赏和手机游戏赚钱。",
          "why": "没有查到公司当天的新消息，是周一跌 8.14% 之后继续下跌。对华芯片法案即将生效，市场担心中国科技公司更难买到 AI 芯片，也担心中国反制；当天百度跌 2.48%、京东跌 2.68%、阿里跌 1.90%。另外，CEO 陈睿 12 月 17 日卖出 250 万股，也可能影响信心。",
          "sources": [
            [
              "GuruFocus：哔哩哔哩跌 5.4%",
              "https://www.gurufocus.com/news/9274685/bilibili-bili-falls-54-gf-score-66100"
            ],
            [
              "Kalkine：芯片法案冲击中概股",
              "https://kalkine.com/news/technology/inside-the-bilibili-nasdaqbili-selloff-new-us-chip-export-law-hits-china-tech-adrs"
            ],
            [
              "MarketBeat：CEO 卖股记录",
              "https://www.marketbeat.com/instant-alerts/price-bilibili-nasdaq-bili-shares-down-34-time-to-sell-2026-12-29/"
            ]
          ]
        },
        {
          "symbol": "ALAB",
          "name": "Astera Labs",
          "kind": "公司",
          "change": "−5.31%",
          "about": "美国芯片设计公司，专做 AI 服务器里让 GPU、CPU 和内存高速传数据的连接芯片。",
          "why": "没有查到公司自身的坏消息。对华芯片出口法案 1 月 1 日前后生效，做 AI 连接芯片的公司跌得最重，SiTime、MACOM 也大跌。它波动本来就大，现价比 6 月高点低约六成。",
          "sources": [
            [
              "Benzinga",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64491607/astera-labs-stock-slides-ahead-of-new-us-chip-export-curbs-whats-going-on"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/schwache-performance-in-new-york-nasdaq-100-notiert-zum-ende-des-dienstagshandels-im-minus-16137145"
            ]
          ]
        },
        {
          "symbol": "MU",
          "name": "美光",
          "kind": "公司",
          "change": "−4.54%",
          "about": "美国最大的存储芯片公司，做 DRAM、NAND 闪存和 AI 用的高带宽内存（HBM）。",
          "why": "连跌七天。TrendForce 预计第一季度传统 DRAM 合约价只涨 3% 到 8%，涨价明显放慢；五角大楼又把中国对手长鑫存储移出军方企业名单，市场担心竞争加剧。公司本季营收指引仍是约 680 亿美元。",
          "sources": [
            [
              "GuruFocus / Yahoo Finance",
              "https://finance.yahoo.com/markets/stocks/articles/trendforce-sees-memory-price-gains-203942757.html"
            ],
            [
              "GlobalEye24：连跌七天",
              "https://globaleye24.com/news/micron-falls-for-seventh-straight-day-after-cxmt-delisting-7557"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-29-12-2026"
            ]
          ]
        },
        {
          "symbol": "CRDO",
          "name": "Credo",
          "kind": "公司",
          "change": "−4.08%",
          "about": "做高速连接芯片和线缆的公司，产品用来连接 AI 数据中心里的服务器和交换机，客户集中在少数大型云厂商。",
          "why": "没有查到明确的公司利空，主要是跟着 AI 连接芯片股一起跌，同类的 Astera Labs 跌 5.31%。市场还担心 Marvell 12 月 8 日推出同类有源电缆来抢生意。技术总监 12 月 17 日和 23 日各卖出 2.75 万股，但属于事先定好的卖股计划。",
          "sources": [
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-credo-technology-group-nasdaq-crdo-shares-down-41-on-insider-selling-2026-12-29/"
            ],
            [
              "Kalkine",
              "https://kalkine.com/news/technology/what-explains-a-396-drop-at-credo-technology-nasdaqcrdo-as-revenue-doubles"
            ]
          ]
        },
        {
          "symbol": "ARM",
          "name": "Arm",
          "kind": "公司",
          "change": "−3.92%",
          "about": "英国芯片架构公司，把处理器设计授权给手机和服务器芯片厂收取版税，也开始自己做 AI 处理器。",
          "why": "没有查到公司自身的新坏消息，主要是跟着芯片股下跌。它的估值很高，市盈率约 207 倍，市场担心 AI 花费和出口管制时更容易被卖；成交量比平时低约六成。",
          "sources": [
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-arm-nasdaq-arm-stock-price-down-39-whats-next-2026-12-29/"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/schwache-performance-in-new-york-nasdaq-100-notiert-zum-ende-des-dienstagshandels-im-minus-16137145"
            ]
          ]
        }
      ]
    },
    {
      "id": "us",
      "title": "美股 · 标普 500",
      "universe": "标普 500 成分股",
      "session": "2026-12-29",
      "sessionLabel": "美东周二下午 4 点收盘，即布里斯班周三早上 7 点",
      "index": "标普 500 当天 -0.34%（收 7,393.40）",
      "summary": "AI 分析：十年期收益率站上 5%，大型科技股拖着指数小跌。半导体最弱，费城半导体指数跌 1.94%，美光连跌七天，原因是存储芯片涨价放慢、中国对手被松绑、对华芯片法案即将生效。资金转向两处：谷歌 Gemini 代码被盗和怀俄明州因黑客攻击进入紧急状态，带动网络安全股；原油下跌时炼油股反而上涨。莫德纳则是打赢官司的单独行情。",
      "source": "aktiencheck 标普 500 收盘分析；TheStreet Pro、钜亨网核对",
      "url": "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-29-12-2026",
      "gainers": [
        {
          "symbol": "MRNA",
          "name": "莫德纳 Moderna",
          "kind": "公司",
          "change": "+6.89%",
          "about": "美国 mRNA 疫苗和药物公司，正在从新冠疫苗转向癌症和罕见病药物。",
          "why": "联邦上诉法院判它赢：卖给美国政府的新冠疫苗受政府承包商法律保护，不用再付给 Arbutus 和 Genevant 最多 13 亿美元，约等于公司现金和短期投资的四分之一。周一刚跌 6%，也有反弹成分。",
          "sources": [
            [
              "Yahoo Finance",
              "https://finance.yahoo.com/markets/stocks/articles/moderna-soars-7-appeals-court-165409950.html"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-29-12-2026"
            ]
          ]
        },
        {
          "symbol": "OKTA",
          "name": "Okta",
          "kind": "公司",
          "change": "+5.00%",
          "about": "美国最大的独立身份管理公司，帮企业管理员工和客户的登录与权限。",
          "why": "没有查到公司自身的消息，是网络安全股一起涨。怀俄明州因持续数周的 AI 黑客攻击宣布紧急状态，谷歌又披露 Gemini 代码被盗，而且黑客用的是员工账号，正好对上它做的登录和身份管理。",
          "sources": [
            [
              "The Motley Fool",
              "https://www.fool.com/investing/2026/12/29/why-okta-stock-rallied-on-tuesday/"
            ],
            [
              "Unusual Whales：Alphabet 8-K",
              "https://unusualwhales.com/news/alphabet-8-k-material-cybersecurity-incident-gemini-testing-environment-2026-12-29"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-29-12-2026"
            ]
          ]
        },
        {
          "symbol": "AKAM",
          "name": "Akamai 阿卡迈",
          "kind": "公司",
          "change": "+4.02%",
          "about": "美国网络基础设施公司，做内容分发网络（让网站和视频加载更快）、网络安全和云计算服务。",
          "why": "没有查到公司自身的消息。它有不少收入来自网络安全，当天谷歌披露 Gemini 代码被盗，网络安全股普遍上涨，它跟着受益。",
          "sources": [
            [
              "TheStreet Pro 收盘整理",
              "https://pro.thestreet.com/stock-market-today/2026-12-29"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-29-12-2026"
            ]
          ]
        },
        {
          "symbol": "VLO",
          "name": "瓦莱罗能源 Valero",
          "kind": "公司",
          "change": "+3.18%",
          "about": "美国最大的独立炼油公司之一，把原油加工成汽油、柴油和航空燃油。",
          "why": "没有查到公司自身的消息，三大炼油股一起涨约 3%。可能的解释是原油连跌四天、成品油还贵，炼油的差价变大。能源也是当天标普最强的板块，涨约 1.3%。",
          "sources": [
            [
              "TheStreet Pro 收盘整理",
              "https://pro.thestreet.com/stock-market-today/2026-12-29"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-29-12-2026"
            ]
          ]
        },
        {
          "symbol": "PSX",
          "name": "菲利普斯 66 Phillips 66",
          "kind": "公司",
          "change": "+3.11%",
          "about": "美国炼油公司，也做油气管道、化工和加油站油品批发。",
          "why": "没有查到公司自身的消息，三大炼油股一起涨约 3%。可能的解释是原油连跌四天、成品油还贵，炼油的差价变大。能源也是当天标普最强的板块，涨约 1.3%。它第三季度每桶炼油利润创下 38 美元纪录。",
          "sources": [
            [
              "24/7 Wall St.",
              "https://247wallst.com/investing/2026/12/29/elliott-wanted-to-break-up-phillips-66-the-stock-has-more-than-doubled-since/"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-29-12-2026"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "MU",
          "name": "美光",
          "kind": "公司",
          "change": "-4.54%",
          "about": "美国最大的存储芯片公司，做 DRAM、NAND 闪存和 AI 用的高带宽内存（HBM）。",
          "why": "连跌七天。TrendForce 预计第一季度传统 DRAM 合约价只涨 3% 到 8%，涨价明显放慢；五角大楼又把中国对手长鑫存储移出军方企业名单，市场担心竞争加剧。公司本季营收指引仍是约 680 亿美元。",
          "sources": [
            [
              "GuruFocus / Yahoo Finance",
              "https://finance.yahoo.com/markets/stocks/articles/trendforce-sees-memory-price-gains-203942757.html"
            ],
            [
              "GlobalEye24：连跌七天",
              "https://globaleye24.com/news/micron-falls-for-seventh-straight-day-after-cxmt-delisting-7557"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-29-12-2026"
            ]
          ]
        },
        {
          "symbol": "RDDT",
          "name": "Reddit",
          "kind": "公司",
          "change": "-3.93%",
          "about": "美国大型论坛社区网站，靠广告和数据授权（卖给 AI 公司训练）赚钱。",
          "why": "没有明显的新坏消息。当天社交媒体和广告股一起走弱；CEO 按预定计划卖出约 196 万美元股票的文件刚公开，Truist 把目标价从 210 降到 174 美元（仍是买入），和谷歌的内容授权续约也还没谈定。",
          "sources": [
            [
              "Benzinga",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64481031/reddit-stock-moves-lower-whats-going-on"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-29-12-2026"
            ]
          ]
        },
        {
          "symbol": "TER",
          "name": "泰瑞达 Teradyne",
          "kind": "公司",
          "change": "-3.40%",
          "about": "做半导体测试设备和工业机器人的公司，AI 芯片和存储芯片测试是重点业务。",
          "why": "没有查到公司自身的消息。周一刚跟着芯片设备股反弹，周二费城半导体指数跌 1.94%，涨幅又吐了回去。",
          "sources": [
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-29-12-2026"
            ],
            [
              "钜亨网美股盘后",
              "https://news.cnyes.com/news/id/6708224"
            ]
          ]
        },
        {
          "symbol": "UBER",
          "name": "优步 Uber",
          "kind": "公司",
          "change": "-3.29%",
          "about": "全球最大的网约车和外卖平台之一，靠每笔订单抽成赚钱。",
          "why": "沙特王国控股披露，11 月 18 日到 12 月 28 日卖出 12 家公司的部分股份，共约 20.7 亿美元，其中有 Uber。市场本来就担心 Waymo 和特斯拉的无人出租车抢生意，节日成交少又放大了跌幅。",
          "sources": [
            [
              "The National",
              "https://www.thenationalnews.com/business/markets/2026/12/29/kingdom-holding-sells-2-billion-in-global-stocks-including-citi-meta-and-uber/"
            ],
            [
              "PrimeXBT",
              "https://primexbt.com/news/uber-shares-fall-as-kingdom-holding-discloses-partial-stake-sale/"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-29-12-2026"
            ]
          ]
        },
        {
          "symbol": "PODD",
          "name": "英速乐 Insulet",
          "kind": "公司",
          "change": "-3.10%",
          "about": "美国医疗器械公司，做 Omnipod 无管胰岛素泵，给糖尿病患者用。",
          "why": "没有查到明确的坏消息。当天只有和恩智浦延长芯片供应合同的公告，看不出是利空。它是标普 500 今年表现最差的股票之一，可能有年底卖出的压力。",
          "sources": [
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-29-12-2026"
            ],
            [
              "Kalkine",
              "https://kalkine.com/news/healthcare/why-insulet-nasdaqpodd-is-among-the-sp-500s-toughest-performers-of-2026"
            ]
          ]
        }
      ]
    },
    {
      "id": "ndx",
      "title": "美股 · 纳斯达克 100",
      "universe": "纳斯达克 100 成分股",
      "session": "2026-12-29",
      "sessionLabel": "美东周二下午 4 点收盘，即布里斯班周三早上 7 点",
      "index": "纳斯达克 100 当天 -0.60%（收 27,755.77）",
      "summary": "AI 分析：跌得最多的五只全在 AI 硬件和算力这条线上：Astera Labs、美光、Arm、泰瑞达和 Nebius。对华芯片法案即将生效，存储涨价放慢，加上 OpenAI 没达到收入目标的报道还在发酵，投资者继续减少 AI 押注。涨的一边以网络安全为主：谷歌 Gemini 代码被盗后，飞塔、派拓和卖安全产品的思科一起涨，派拓盘中创新高。",
      "source": "finanzen.net 纳指 100 收盘；钜亨网、aktiencheck 核对",
      "url": "https://www.finanzen.net/nachricht/aktien/schwache-performance-in-new-york-nasdaq-100-notiert-zum-ende-des-dienstagshandels-im-minus-16137145",
      "gainers": [
        {
          "symbol": "MRNA",
          "name": "莫德纳 Moderna",
          "kind": "公司",
          "change": "+6.89%",
          "about": "美国 mRNA 疫苗和药物公司，正在从新冠疫苗转向癌症和罕见病药物。",
          "why": "联邦上诉法院判它赢：卖给美国政府的新冠疫苗受政府承包商法律保护，不用再付给 Arbutus 和 Genevant 最多 13 亿美元，约等于公司现金和短期投资的四分之一。周一刚跌 6%，也有反弹成分。",
          "sources": [
            [
              "Yahoo Finance",
              "https://finance.yahoo.com/markets/stocks/articles/moderna-soars-7-appeals-court-165409950.html"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/schwache-performance-in-new-york-nasdaq-100-notiert-zum-ende-des-dienstagshandels-im-minus-16137145"
            ]
          ]
        },
        {
          "symbol": "FTNT",
          "name": "飞塔 Fortinet",
          "kind": "公司",
          "change": "+2.57%",
          "about": "美国网络安全公司，以防火墙起家，卖安全硬件和订阅服务。",
          "why": "没有查到公司自身的消息，跟着网络安全股一起涨，收盘价创历史新高。起因是谷歌披露 Gemini 代码被盗，以及怀俄明州因黑客攻击宣布紧急状态。",
          "sources": [
            [
              "Benzinga 当日市场报道",
              "https://www.benzinga.com/markets/equities/26/12/64485821/stock-market-today-alphabet-gemini-hack-cybersecurity-up"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-29-12-2026"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/schwache-performance-in-new-york-nasdaq-100-notiert-zum-ende-des-dienstagshandels-im-minus-16137145"
            ]
          ]
        },
        {
          "symbol": "CSCO",
          "name": "思科",
          "kind": "公司",
          "change": "+2.08%",
          "about": "全球最大的网络设备公司，卖交换机、路由器和网络安全产品。",
          "why": "没有当天的公司公告。它也卖网络安全产品，跟着板块上涨并创 52 周新高。AI 数据中心的网络订单今年推着股价走，年内已涨约 76%，涨幅居道指第一。",
          "sources": [
            [
              "Benzinga",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64487303/cisco-stock-hits-new-52-week-high-whats-going-on"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/schwache-performance-in-new-york-nasdaq-100-notiert-zum-ende-des-dienstagshandels-im-minus-16137145"
            ]
          ]
        },
        {
          "symbol": "PANW",
          "name": "派拓网络 Palo Alto",
          "kind": "公司",
          "change": "+1.52%",
          "about": "全球市值最大的网络安全公司之一，卖防火墙、云安全和安全运营平台。",
          "why": "盘中创历史新高，主要是网络安全股整体上涨。公司收购 Terra Security，补上用 AI 模拟攻击的能力；Citizens 上周把目标价从 415 上调到 525 美元。",
          "sources": [
            [
              "Benzinga",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64485861/palo-alto-networks-stock-hits-record-high-whats-driving-the-rally"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/schwache-performance-in-new-york-nasdaq-100-notiert-zum-ende-des-dienstagshandels-im-minus-16137145"
            ]
          ]
        },
        {
          "symbol": "ADSK",
          "name": "Autodesk",
          "kind": "公司",
          "change": "+1.52%",
          "about": "设计软件公司，产品有 AutoCAD、Revit 等，用于建筑、工程和制造设计。",
          "why": "没有查到公司自身的消息。当天芯片股普跌，它只是小幅走强；涨幅不大也能排进前列，说明纳指 100 里上涨的力度有限。",
          "sources": [
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/schwache-performance-in-new-york-nasdaq-100-notiert-zum-ende-des-dienstagshandels-im-minus-16137145"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "ALAB",
          "name": "Astera Labs",
          "kind": "公司",
          "change": "-5.31%",
          "about": "美国芯片设计公司，专做 AI 服务器里让 GPU、CPU 和内存高速传数据的连接芯片。",
          "why": "没有查到公司自身的坏消息。对华芯片出口法案 1 月 1 日前后生效，做 AI 连接芯片的公司跌得最重，SiTime、MACOM 也大跌。它波动本来就大，现价比 6 月高点低约六成。",
          "sources": [
            [
              "Benzinga",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64491607/astera-labs-stock-slides-ahead-of-new-us-chip-export-curbs-whats-going-on"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/schwache-performance-in-new-york-nasdaq-100-notiert-zum-ende-des-dienstagshandels-im-minus-16137145"
            ]
          ]
        },
        {
          "symbol": "MU",
          "name": "美光",
          "kind": "公司",
          "change": "-4.54%",
          "about": "美国最大的存储芯片公司，做 DRAM、NAND 闪存和 AI 用的高带宽内存（HBM）。",
          "why": "连跌七天。TrendForce 预计第一季度传统 DRAM 合约价只涨 3% 到 8%，涨价明显放慢；五角大楼又把中国对手长鑫存储移出军方企业名单，市场担心竞争加剧。公司本季营收指引仍是约 680 亿美元。",
          "sources": [
            [
              "GuruFocus / Yahoo Finance",
              "https://finance.yahoo.com/markets/stocks/articles/trendforce-sees-memory-price-gains-203942757.html"
            ],
            [
              "GlobalEye24：连跌七天",
              "https://globaleye24.com/news/micron-falls-for-seventh-straight-day-after-cxmt-delisting-7557"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/schwache-performance-in-new-york-nasdaq-100-notiert-zum-ende-des-dienstagshandels-im-minus-16137145"
            ]
          ]
        },
        {
          "symbol": "ARM",
          "name": "Arm",
          "kind": "公司",
          "change": "-3.92%",
          "about": "英国芯片架构公司，把处理器设计授权给手机和服务器芯片厂收取版税，也开始自己做 AI 处理器。",
          "why": "没有查到公司自身的新坏消息，主要是跟着芯片股下跌。它的估值很高，市盈率约 207 倍，市场担心 AI 花费和出口管制时更容易被卖；成交量比平时低约六成。",
          "sources": [
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-arm-nasdaq-arm-stock-price-down-39-whats-next-2026-12-29/"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/schwache-performance-in-new-york-nasdaq-100-notiert-zum-ende-des-dienstagshandels-im-minus-16137145"
            ]
          ]
        },
        {
          "symbol": "TER",
          "name": "泰瑞达 Teradyne",
          "kind": "公司",
          "change": "-3.40%",
          "about": "做半导体测试设备和工业机器人的公司，AI 芯片和存储芯片测试是重点业务。",
          "why": "没有查到公司自身的消息。周一刚跟着芯片设备股反弹，周二费城半导体指数跌 1.94%，涨幅又吐了回去。",
          "sources": [
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-29-12-2026"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/schwache-performance-in-new-york-nasdaq-100-notiert-zum-ende-des-dienstagshandels-im-minus-16137145"
            ]
          ]
        },
        {
          "symbol": "NBIS",
          "name": "Nebius",
          "kind": "公司",
          "change": "-2.93%",
          "about": "总部在荷兰的 AI 云计算公司，自建数据中心、买英伟达 GPU，再把算力租给 AI 公司。",
          "why": "Cantor Fitzgerald 把评级从增持降到中性，因为新泽西和宾州的数据中心延误，怀疑它能不能做到 2027 年 120 亿至 130 亿美元的营收指引。明年 400 亿美元以上的建设开支也要靠融资；OpenAI 没达到收入目标，也让人担心租算力的需求。",
          "sources": [
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-nebius-group-nasdaq-nbis-stock-price-down-29-following-analyst-downgrade-2026-12-29/"
            ],
            [
              "Journalarta",
              "https://journalarta.com/en/2026/12/29/nebius-stock-sheds-11-6-in-five-sessions-as-data-center-delays-hang-over-ai-growth/"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/schwache-performance-in-new-york-nasdaq-100-notiert-zum-ende-des-dienstagshandels-im-minus-16137145"
            ]
          ]
        }
      ]
    }
  ]
};
// 有往日记录的美股交易日，最新的在前。内容在 market-history.js，点开往日时才读取。
export const historyDays = ["2026-12-29","2026-12-28","2026-12-24","2026-12-23","2026-12-22","2026-12-21","2026-12-18","2026-12-17","2026-12-16","2026-12-15","2026-12-14","2026-12-11","2026-12-10","2026-12-09","2026-12-08","2026-12-07","2026-12-04"];
