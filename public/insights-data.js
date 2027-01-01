// 由 scripts/build-content.mjs 根据 content/ 生成，请勿直接修改。改 content/ 后运行 npm run content。
export const overview = {
  "asOf": "2026-12-31",
  "note": "每个美股交易日收盘后更新的快照，不是实时行情。数值来自公开报道，不同数据源可能有小差异；需要精确数字请点「核对」看原始来源。",
  "groups": [
    {
      "id": "equities",
      "title": "股市",
      "items": [
        {
          "name": "标普 500",
          "value": "7,265.61",
          "change": "-0.90%",
          "asOf": "2026-12-31",
          "why": "跌约 66 点，连跌四天，也是连续第四个月下跌。《纽约时报》报道特朗普在认真考虑再次大规模打击伊朗，油价和国债收益率一起跳升。盘中一度跌约 1.5%，11 个板块只有能源小涨。2026 年全年仍涨 6.1%。",
          "source": "aktiencheck 标普 500 收盘分析",
          "url": "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-31-12-2026"
        },
        {
          "name": "纳斯达克综合指数",
          "value": "24,493.17",
          "change": "-0.96%",
          "asOf": "2026-12-31",
          "why": "跌约 237 点，2026 年全年涨 5.4%。英伟达跌 1.33%，博通跌 1.74%，Anthropic 跌 5.65%。纳指 100 跌 1.06% 到 27,264.36。",
          "source": "Yahoo Finance / 美联社",
          "url": "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-220624000.html"
        },
        {
          "name": "道琼斯工业指数",
          "value": "49,520.78",
          "change": "-0.88%",
          "asOf": "2026-12-31",
          "why": "跌约 442 点，全年只涨 3.0%。油价大涨打击航空和工业股，工业是当天最弱的板块，跌约 1.5%。",
          "source": "Yahoo Finance / 美联社",
          "url": "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-220624000.html"
        },
        {
          "name": "费城半导体指数 SOX",
          "value": "9,339.92",
          "change": "-1.60%",
          "asOf": "2026-12-31",
          "why": "跌约 151 点。美光跌 2.61%，连跌九天；英伟达跌 1.33%，AMD 跌 1.41%。对华芯片出口法案 1 月 1 日生效，收益率又大涨。第四季度跌约 26%，但全年仍涨约 32%。",
          "source": "钜亨网美股盘后",
          "url": "https://news.cnyes.com/news/id/6710487"
        }
      ]
    },
    {
      "id": "rates",
      "title": "利率",
      "items": [
        {
          "name": "美国 10 年期国债收益率",
          "value": "约 5.20%",
          "change": "上升约 12 至 15 个基点",
          "asOf": "2026-12-31",
          "why": "各家收盘数字在 5.20% 到 5.21% 之间，是 1999 年以来最高的年底水平。油价大涨让市场更担心通胀和 1 月再加息；2 年期升到约 4.98%。债市当天提前收盘。",
          "source": "TheStreet Pro 收盘整理",
          "url": "https://pro.thestreet.com/stock-market-today/2026-12-31"
        }
      ]
    },
    {
      "id": "fx",
      "title": "汇率",
      "items": [
        {
          "name": "澳元兑美元 AUD/USD",
          "value": "约 0.648",
          "change": "基本持平",
          "asOf": "2026-12-31",
          "why": "美元指数涨约 0.5% 到 107.5 附近，是 2025 年 2 月以来最高，但澳元当天只在 0.65 下方小幅波动。全年约跌 3%。",
          "source": "Trading Economics",
          "url": "https://tradingeconomics.com/australia/currency"
        }
      ]
    },
    {
      "id": "commodities",
      "title": "大宗商品",
      "items": [
        {
          "name": "布伦特原油",
          "value": "90.33 美元/桶",
          "change": "+7.13%",
          "asOf": "2026-12-31",
          "why": "3 月合约结算价。报道说特朗普在考虑再次大规模打击伊朗，但还没有最后决定；霍尔木兹海峡又有油轮遇袭的消息。WTI 2 月合约结算 80.87 美元，涨 5.91%，止住五连跌。布伦特全年涨约 48%。",
          "source": "StockTitan 12 月 31 日盘面",
          "url": "https://www.stocktitan.net/articles/stock-market-today-live-december-31-2026"
        },
        {
          "name": "黄金",
          "value": "约 3,585 美元/盎司",
          "change": "约 +1.4%",
          "asOf": "2026-12-31",
          "why": "中东风险升温，避险买盘让金价反弹，但美元和收益率也在涨。全年约跌 18.6%，是 2013 年以来最差的一年。（美东下午 4 点左右价格）",
          "source": "TheStreet Pro 收盘整理",
          "url": "https://pro.thestreet.com/stock-market-today/2026-12-31"
        }
      ]
    },
    {
      "id": "crypto",
      "title": "加密货币",
      "items": [
        {
          "name": "比特币 BTC",
          "value": "约 4.94 万美元（美股收盘前后，期货）",
          "change": "约 +1.9%",
          "asOf": "2026-12-31",
          "why": "早上一度升破 5.1 万美元，后来跟着股市回落，涨幅收窄。全年跌四成多。",
          "source": "TheStreet Pro 收盘整理",
          "url": "https://pro.thestreet.com/stock-market-today/2026-12-31"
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
      "why": "已公布：几乎所有官员认为之后可能还要加息，多数人说通胀降到 2% 的进展停住了，少数人还提过一次加 50 个基点。没有承诺 1 月就加，市场估概率约 85%。标普 500 当天跌 0.84%。",
      "source": "investingLive 美洲盘总结",
      "url": "https://investinglive.com/news/investinglive-americas-fx-news-wrap-30-dec-it-s-a-wrap-hawkish-fed-minutes-add-to-stock-market-woes/",
      "confirmed": true
    },
    {
      "date": "2026-12-31",
      "brisbane": "凌晨 0:45（美东 12 月 30 日上午 9:45）",
      "title": "美国 12 月芝加哥采购经理人指数",
      "kind": "数据",
      "why": "已公布：53.9，低于约 56 的预期，也低于 11 月的 57.4。仍在 50 以上，表示还在扩张，但明显放慢。",
      "source": "Advisor Perspectives",
      "url": "https://www.advisorperspectives.com/dshort/updates/2026/12/30/chicago-pmi-december-2026",
      "confirmed": true
    },
    {
      "date": "2026-12-31",
      "brisbane": "晚上 11:30（美东上午 8:30）",
      "title": "美国每周初请失业金人数",
      "kind": "数据",
      "why": "已公布：18.8 万人，比前一周修正后的 18.2 万多，和预期的 18.5 万至 19 万差不多。就业仍偏紧，支持 1 月底再加息的预期。",
      "source": "StockTitan 12 月 31 日盘面",
      "url": "https://www.stocktitan.net/articles/stock-market-today-live-december-31-2026",
      "confirmed": true
    },
    {
      "date": "2027-01-01",
      "brisbane": "美东 1 月 1 日前后，具体时刻未定",
      "title": "对华芯片出口法案自动成为法律（特朗普不签）",
      "kind": "政策",
      "why": "报道说 1 月 1 日生效。每次违规罚款从约 37.4 万提高到 120 万美元，英伟达 Blackwell 芯片不能卖到中国。中国外交部说会采取坚决反制，路透报道中方在考虑限制稀土出口。",
      "source": "Chip Dispatch",
      "url": "https://chipdispatch.com/articles/penalties-jump-to-1-2-million-as-ai-chip-export-law-takes-effect-without-trump-s",
      "confirmed": false,
      "tickers": [
        "NVDA",
        "AMD",
        "SNPS",
        "ASML"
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
      "date": "2027-01-01",
      "brisbane": "美东 1 月 1 日起",
      "title": "美国对进口精炼铜征收 15% 关税",
      "kind": "政策",
      "why": "特朗普 12 月 30 日签署，2028 年升到 30%。纽约铜价 12 月 31 日涨约 10%，自由港涨 12.5%；用铜多的空调、电气设备公司成本可能上升。",
      "source": "Benzinga",
      "url": "https://www.benzinga.com/markets/commodities/26/12/64527088/freeport-copper-miners-trump-tariff-winners-losers",
      "confirmed": true,
      "tickers": [
        "FCX",
        "SCCO"
      ]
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
      "brisbane": "时间待定",
      "title": "伊朗在德黑兰招待五国外长，谈降低紧张局势",
      "kind": "政策",
      "why": "卡塔尔、土耳其、沙特、埃及和巴基斯坦外长预计出席。特朗普正在考虑是否再打伊朗，会议结果会影响布里斯班周一早上 9 点重开的油市。",
      "source": "Global Oil Shock",
      "url": "https://globaloilshock.com/en/news/brent-crude-price-uk-withdraws-iran-staff-1-january-2027/",
      "confirmed": false,
      "tickers": [
        "XOM",
        "CVX"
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
      "date": "2027-01-09",
      "brisbane": "凌晨 1:00（美东 1 月 8 日上午 10 点）",
      "title": "美国 1 月密歇根大学消费者信心",
      "kind": "数据",
      "why": "预测 55.8，前值 55.7，看高物价和高利率下消费者的信心和通胀预期。",
      "source": "Admiral Markets 1 月 4–8 日一周前瞻",
      "url": "https://admiralmarkets.com/analytics/traders-blog/week-ahead-4-january-2027",
      "confirmed": true
    },
    {
      "date": "2027-01-12",
      "brisbane": "1 月 12 日至 15 日（美国时间 1 月 11 日至 14 日）",
      "title": "摩根大通医疗健康大会",
      "kind": "个股",
      "why": "医药行业年初最重要的会议，礼来、强生、艾伯维这类大药厂常在这时更新业绩展望、新药进度或宣布收购。",
      "source": "Admiral Markets 1 月 11–15 日一周前瞻",
      "url": "https://admiralmarkets.com/analytics/traders-blog/week-ahead-11-15-january-2027-us-cpi-banks-tsmc",
      "confirmed": true,
      "tickers": [
        "LLY",
        "JNJ",
        "ABBV"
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
      "session": "2026-12-31",
      "sessionLabel": "美东周四收盘，即布里斯班周五早上（澳股是周四澳交所收盘）",
      "threshold": 3.5,
      "summary": "AI 分析：这天 7 只涨超 3.5%、8 只跌超 3.5%，有四条线。一是比特币在周三美股收盘后大涨，两倍做多基金周四补涨，做空基金下跌。二是美国突然对精炼铜征 15% 关税，南方铜业跟着铜价涨。三是报道说特朗普考虑再打伊朗，油价和收益率大涨，联合航空和靠借钱扩张的 CoreWeave 下跌。四是芯片和 AI 继续弱，三倍做多和做空基金把它放大，Anthropic 还有安全投入和解禁的压力。indie 半导体、小马智行和特朗普媒体没有查到新利好，更像跌深后的反弹。",
      "source": "每日看盘收盘价（Yahoo Finance）；原因见每只股票的来源",
      "url": "https://unusualwhales.com/news/stock-market-close-final-day-of-2026-oil-iran-copper-2026-12-31",
      "gainers": [
        {
          "symbol": "INDI",
          "name": "indie 半导体",
          "kind": "公司",
          "change": "+10.19%",
          "about": "美国汽车芯片公司，做辅助驾驶用的雷达、摄像头和超声波传感器芯片，客户主要是汽车零部件商和车企，目前还在亏损。",
          "why": "没有查到公司自身的消息，而且当天芯片股整体在跌（费城半导体指数跌 1.60%），它是逆势涨。它周三刚跌 3.09%，股价只有 1.7 美元左右，几分钱的变动就是很大的百分比；比较像年底低价小盘股的反弹，这一点是推测。",
          "sources": [
            [
              "钜亨网美股盘后",
              "https://news.cnyes.com/news/id/6710487"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/INDI/"
            ]
          ]
        },
        {
          "symbol": "PONY",
          "name": "小马智行",
          "kind": "公司",
          "change": "+5.97%",
          "about": "中国自动驾驶公司，在北京、上海、广州、深圳运营无人驾驶出租车，也做自动驾驶卡车和技术授权。",
          "why": "没有查到当天的新消息。它周三跌 3.94%，盘中创 52 周新低，周四更像跌深后的反弹，MarketBeat 说盘中成交量比平时少。中概股当天也多数上涨，哔哩哔哩涨 2.89%，理想涨 2.39%。",
          "sources": [
            [
              "MarketBeat：小马智行上涨",
              "https://www.marketbeat.com/instant-alerts/price-pony-ai-nasdaq-pony-shares-up-47-whats-next-2026-12-31/"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-final-day-of-2026-oil-iran-copper-2026-12-31"
            ]
          ]
        },
        {
          "symbol": "DJT",
          "name": "特朗普媒体",
          "kind": "公司",
          "change": "+5.85%",
          "about": "特朗普媒体科技集团，运营社交平台 Truth Social 和流媒体 Truth+，持有比特币等数字资产，12 月 16 日刚和核聚变公司 TAE 合并。",
          "why": "没有查到新的利好，更像大跌后的反弹：周三因为法官质疑「付费抢先看总统发文」跌了 11.20%，创历史新低。就算涨了这一天，全年仍跌约 87%。",
          "sources": [
            [
              "24/7 Wall St.：DJT 反弹",
              "https://247wallst.com/investing/2026/12/31/trump-media-is-up-4-today-but-still-down-87-in-2026-after-the-nuclear-fusion-pivot-what-will-it-take-to-get-djt-stock-back-to-2/"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/DJT/"
            ]
          ]
        },
        {
          "symbol": "SOXS",
          "name": "三倍做空半导体 ETF",
          "kind": "基金",
          "change": "+5.02%",
          "about": "Direxion 发行的三倍做空半导体 ETF，跟踪 ICE 半导体指数：芯片股一天跌 1%，它大约涨 3%。每天重新平衡，长期持有会有损耗。",
          "why": "芯片股继续跌，它就反着涨。费城半导体指数跌 1.60%，美光连跌九天，英伟达跌 1.33%；对华芯片出口法案 1 月 1 日生效，十年期收益率又升到约 5.2%。",
          "sources": [
            [
              "钜亨网美股盘后",
              "https://news.cnyes.com/news/id/6710487"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-final-day-of-2026-oil-iran-copper-2026-12-31"
            ]
          ]
        },
        {
          "symbol": "SCCO",
          "name": "南方铜业",
          "kind": "公司",
          "change": "+4.53%",
          "about": "全球最大的铜矿公司之一，在墨西哥和秘鲁开矿、冶炼。",
          "why": "特朗普签令，1 月 1 日起对进口精炼铜征 15% 关税，2028 年升到 30%，纽约铜价当天涨约 10%。它的矿主要在墨西哥和秘鲁，不像自由港（涨 12.53%）那样在美国本土大量产铜，所以跟涨但涨得少。",
          "sources": [
            [
              "Benzinga：铜关税谁受益谁受损",
              "https://www.benzinga.com/markets/commodities/26/12/64527088/freeport-copper-miners-trump-tariff-winners-losers"
            ],
            [
              "Invezz：铜关税与矿业股",
              "https://invezz.com/news/2026/12/31/trumps-surprise-copper-tariffs-send-mining-stocks-soaring/"
            ],
            [
              "StockTitan 12 月 31 日盘面",
              "https://www.stocktitan.net/articles/stock-market-today-live-december-31-2026"
            ]
          ]
        },
        {
          "symbol": "BITX",
          "name": "两倍做多比特币 ETF",
          "kind": "基金",
          "change": "+4.26%",
          "about": "Volatility Shares 发行的两倍做多比特币 ETF，主要持有比特币期货：比特币一天涨 1%，它大约涨 2%。每天重新平衡，长期持有会有损耗。",
          "why": "主要是补涨。比特币在周三美股收盘后才从约 4.82 万美元冲到 5.16 万，基金要到周四开盘才能反映。起因是开发者对「防量子」升级更接近共识，加上做空仓位被强平。周四油价和收益率大涨，比特币回到约 4.92 万美元，涨幅缩小了。",
          "sources": [
            [
              "The Company Chronicle：比特币重上 5.1 万美元",
              "https://thecompanychronicle.com/story/bitcoin-reclaims-51000-late-rally-no-clear-trigger-december-30-2026"
            ],
            [
              "Benzinga：加密货币 12 月 30 日晚",
              "https://www.benzinga.com/crypto/cryptocurrency/26/12/64522248/bitcoin-ethereum-xrp-dogecoin-crypto-market-16"
            ],
            [
              "Motley Fool：加密货币 12 月 31 日",
              "https://www.fool.com/coverage/stock-market-today/2026/12/31/crypto-market-today-dec-31-bitcoin-s-rally-fizzles-as-prices-slip-below-usd50-000-can-crypto-rebound-in-2027/"
            ]
          ]
        },
        {
          "symbol": "BITU",
          "name": "两倍做多比特币 ETF（ProShares）",
          "kind": "基金",
          "change": "+4.00%",
          "about": "ProShares 发行的两倍做多比特币 ETF，跟踪彭博比特币指数：比特币一天涨 1%，它大约涨 2%。",
          "why": "原因和 BITX 一样：补上比特币周三美股收盘后的那波大涨，周四又因油价和收益率上升回吐了一部分。",
          "sources": [
            [
              "The Company Chronicle：比特币重上 5.1 万美元",
              "https://thecompanychronicle.com/story/bitcoin-reclaims-51000-late-rally-no-clear-trigger-december-30-2026"
            ],
            [
              "Motley Fool：加密货币 12 月 31 日",
              "https://www.fool.com/coverage/stock-market-today/2026/12/31/crypto-market-today-dec-31-bitcoin-s-rally-fizzles-as-prices-slip-below-usd50-000-can-crypto-rebound-in-2027/"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "CRNC",
          "name": "Cerence",
          "kind": "公司",
          "change": "−6.05%",
          "about": "车载语音 AI 公司，给车企提供语音助手和语音识别，按车收授权费。",
          "why": "当天公司向美国证交会披露：法律总顾问兼首席行政官 Jennifer Salinas 年底离职；同时给营收主管和产品技术主管各最多 500 万美元留任奖金，要达到业绩等条件才拿得到。没有报道直接说股价因此下跌，但这是当天能查到的唯一公司消息；大盘走弱也有影响。",
          "sources": [
            [
              "Investing.com：高管离职与留任协议",
              "https://www.investing.com/news/sec-filings/cerence-announces-executive-resignation-and-new-retention-agreements-93CH-5108752"
            ],
            [
              "The Inference：留任奖金",
              "https://theinference.org/article/cerence-commits-up-to-5-million-each-to-keep-its-product-and-revenue-chiefs"
            ]
          ]
        },
        {
          "symbol": "ANT",
          "name": "Anthropic",
          "kind": "公司",
          "change": "−5.65%",
          "about": "美国 AI 公司，做 Claude 系列模型，2026 年 11 月 19 日在纳斯达克上市，收入主要来自企业客户和开发者。",
          "why": "有几个原因叠在一起。CEO Amodei 说 1 月会把更多研究人员调去做安全，哪怕拖慢模型开发；有用户指控 Claude 桌面版把聊天标题传给防欺诈公司 Sift，另一位开发者的检查没有发现标题外传，截至报道时公司没有公开回应；另外 1 月 5 日最多 3.03 亿股解禁。",
          "sources": [
            [
              "Yahoo Finance",
              "https://finance.yahoo.com/technology/article/anthropic-stock-sinks-as-ceo-prioritizes-security-and-musk-releases-grok-5-beta-155117857.html"
            ],
            [
              "StockAnalysis",
              "https://stockanalysis.com/news/anthropic-claude-desktop-sift-chat-titles/"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/nasdaq-100-handel-aktuell-nasdaq-100-verbucht-schlussendlich-verluste-16140032"
            ]
          ]
        },
        {
          "symbol": "SOXL",
          "name": "三倍做多半导体 ETF",
          "kind": "基金",
          "change": "−4.86%",
          "about": "Direxion 发行的三倍做多半导体 ETF，跟踪 ICE 半导体指数：芯片股一天涨 1%，它大约涨 3%，跌也放大三倍。",
          "why": "和 SOXS 相反：费城半导体指数跌 1.60%，它把跌幅放大到约三倍。美光连跌九天，对华芯片出口法案 1 月 1 日生效，高收益率也压着芯片股。",
          "sources": [
            [
              "钜亨网美股盘后",
              "https://news.cnyes.com/news/id/6710487"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-final-day-of-2026-oil-iran-copper-2026-12-31"
            ]
          ]
        },
        {
          "symbol": "IONQ",
          "name": "IonQ",
          "kind": "公司",
          "change": "−4.22%",
          "about": "美国量子计算公司，用离子阱技术造量子计算机，通过云平台和直接销售提供算力。",
          "why": "没有查到公司自身的利空。它前两天因为要加入标普中型股 400 指数而大涨，1 月 4 日开盘前生效，周四是生效前最后一个交易日。指数基金的买盘差不多到头，加上大盘走弱，比较像提前买的人获利了结，这一点是推测。",
          "sources": [
            [
              "MarketBeat：IonQ 下跌",
              "https://www.marketbeat.com/instant-alerts/price-ionq-nyse-ionq-stock-falls-42-heres-what-happened-2026-12-31/"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-final-day-of-2026-oil-iran-copper-2026-12-31"
            ],
            [
              "标普指数公司公告（TradingView）",
              "https://www.tradingview.com/news/prnewswire:6a35c83f2f16d:0-flex-set-to-join-s-p-500-ionq-to-join-s-p-midcap-400-others-to-join-s-p-smallcap-600/"
            ]
          ]
        },
        {
          "symbol": "UAL",
          "name": "联合航空",
          "kind": "公司",
          "change": "−4.21%",
          "about": "美国三大航空公司之一，国际长途航线多。",
          "why": "油价大涨会推高航空燃油费。德意志银行估算，燃油价格每变动 10%，会影响它 2027 年每股收益约 3.50 美元。它周三才因油价下跌上涨，这次全部吐回。",
          "sources": [
            [
              "Benzinga：油价与航空、邮轮股",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64539225/energy-stocks-climb-cruise-lines-and-airlines-sink-as-oil-spikes-on-iran-report"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-31-12-2026"
            ]
          ]
        },
        {
          "symbol": "CRWV",
          "name": "CoreWeave",
          "kind": "公司",
          "change": "−4.18%",
          "about": "美国 AI 算力公司，买英伟达 GPU、建数据中心，再租给 AI 公司。",
          "why": "没有查到当天的新利空。市场担心它借太多钱：9 月底总负债约 875 亿美元，股东权益只有约 40 亿，投资人 Steve Eisman 12 月 18 日还说它最终可能破产。周四收益率大涨，借钱扩张的公司更吃亏，同行 Nebius 也跌 2.56%。",
          "sources": [
            [
              "MarketBeat：CoreWeave 下跌",
              "https://www.marketbeat.com/instant-alerts/price-coreweave-nasdaq-crwv-stock-price-down-42-heres-why-2026-12-31/"
            ],
            [
              "24/7 Wall St.",
              "https://247wallst.com/investing/2026/12/31/big-short-investor-steve-eisman-warned-coreweave-could-go-bankrupt-today-the-stock-is-sliding-4-deepening-its-28-loss-for-2026/"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-final-day-of-2026-oil-iran-copper-2026-12-31"
            ]
          ]
        },
        {
          "symbol": "SBIT",
          "name": "两倍做空比特币 ETF",
          "kind": "基金",
          "change": "−3.80%",
          "about": "ProShares 发行的两倍做空比特币 ETF：比特币一天涨 1%，它大约跌 2%。每天重新平衡，长期持有会有损耗。",
          "why": "和 BITX 相反：比特币在周三美股收盘后大涨，周四虽然回落，仍比周三美股收盘时高，所以做空基金下跌。",
          "sources": [
            [
              "The Company Chronicle：比特币重上 5.1 万美元",
              "https://thecompanychronicle.com/story/bitcoin-reclaims-51000-late-rally-no-clear-trigger-december-30-2026"
            ],
            [
              "Motley Fool：加密货币 12 月 31 日",
              "https://www.fool.com/coverage/stock-market-today/2026/12/31/crypto-market-today-dec-31-bitcoin-s-rally-fizzles-as-prices-slip-below-usd50-000-can-crypto-rebound-in-2027/"
            ]
          ]
        },
        {
          "symbol": "ETHD",
          "name": "两倍做空以太坊 ETF",
          "kind": "基金",
          "change": "−3.51%",
          "about": "ProShares 发行的两倍做空以太坊 ETF，用以太坊期货实现：以太坊一天涨 1%，它大约跌 2%。",
          "why": "以太坊周三晚上跟着比特币冲到约 1,650 美元，近四周新高，周四回落到约 1,587 美元，但仍高于周三美股收盘时的水平，所以做空基金下跌。FXStreet 认为这波上涨主要是空头平仓，不是新买盘。",
          "sources": [
            [
              "Benzinga：加密货币 12 月 30 日晚",
              "https://www.benzinga.com/crypto/cryptocurrency/26/12/64522248/bitcoin-ethereum-xrp-dogecoin-crypto-market-16"
            ],
            [
              "FXStreet：以太坊",
              "https://www.fxstreet.com/cryptocurrencies/news/ethereum-price-forecast-on-chain-activity-stabilizes-as-traders-book-profits-202612311808"
            ],
            [
              "Motley Fool：加密货币 12 月 31 日",
              "https://www.fool.com/coverage/stock-market-today/2026/12/31/crypto-market-today-dec-31-bitcoin-s-rally-fizzles-as-prices-slip-below-usd50-000-can-crypto-rebound-in-2027/"
            ]
          ]
        }
      ]
    },
    {
      "id": "us",
      "title": "美股 · 标普 500",
      "universe": "标普 500 成分股",
      "session": "2026-12-31",
      "sessionLabel": "美东周四下午 4 点收盘，即布里斯班周五早上 7 点",
      "index": "标普 500 当天 -0.90%（收 7,265.61）",
      "summary": "AI 分析：当天有两条主线。一是油价大涨近 6% 到 7%，因为报道说特朗普考虑再次打击伊朗，航空和邮轮股怕燃油变贵，占了下跌榜五只里的四只。二是美国对精炼铜加征 15% 关税，自由港大涨 12.53%。半导体与 AI 板块继续弱，费城半导体指数跌 1.60%，美光连跌九天；十年期收益率升到约 5.2%，也压着高估值科技股。",
      "source": "aktiencheck 标普 500 收盘分析；邦吉由 Unusual Whales 和 Alpha Vantage 收盘价补充核对",
      "url": "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-31-12-2026",
      "gainers": [
        {
          "symbol": "FCX",
          "name": "自由港 Freeport-McMoRan",
          "kind": "公司",
          "change": "+12.53%",
          "about": "美国最大的铜矿公司，在美国、印尼和南美开矿，也产黄金和钼。",
          "why": "特朗普 12 月 30 日签署公告，1 月 1 日起对进口精炼铜征 15% 关税，2028 年升到 30%。纽约铜价当天涨约 10%。它供应美国约 70% 的精炼铜，不用交这笔税，却能按更高的美国铜价卖货，所以受益最直接。",
          "sources": [
            [
              "Benzinga",
              "https://www.benzinga.com/markets/commodities/26/12/64527088/freeport-copper-miners-trump-tariff-winners-losers"
            ],
            [
              "The Inference",
              "https://theinference.org/article/trump-signs-15-refined-copper-tariff-freeport-jumps-14-overnight"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-31-12-2026"
            ]
          ]
        },
        {
          "symbol": "BG",
          "name": "邦吉 Bunge",
          "kind": "公司",
          "change": "+3.73%",
          "about": "全球大型农产品公司，收购、运输和压榨大豆等作物，卖食用油和饲料。",
          "why": "Freedom Broker 首次覆盖，给出买入评级和 129 美元目标价，比现价高约四成。同行 ADM 当天也涨 1.34%。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9276852/why-bunge-bg-stock-is-up-today-freedom-broker-starts-coverage-at-buy"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-final-day-of-2026-oil-iran-copper-2026-12-31"
            ]
          ]
        },
        {
          "symbol": "CHRW",
          "name": "罗宾逊物流 C.H. Robinson",
          "kind": "公司",
          "change": "+3.31%",
          "about": "美国大型货运中介，帮货主找卡车、海运和空运，自己基本不养车队。",
          "why": "公司续签了 2027 年的责任保险，只多花约 1,500 万美元，不到收入的 0.25%，保费暴涨的担心缓解。",
          "sources": [
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-31-12-2026"
            ]
          ]
        },
        {
          "symbol": "ALB",
          "name": "雅保 Albemarle",
          "kind": "公司",
          "change": "+1.96%",
          "about": "全球最大的锂生产商之一，锂主要用来做电动车和储能电池。",
          "why": "没有查到公司自身的消息。当天铜矿等原材料股走强，它可能跟着受益，这一点是推测。瑞穗 12 月把目标价从 130 美元降到 115 美元，但仍看好。",
          "sources": [
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-31-12-2026"
            ]
          ]
        },
        {
          "symbol": "HAS",
          "name": "孩之宝 Hasbro",
          "kind": "公司",
          "change": "+1.62%",
          "about": "美国玩具和游戏公司，有变形金刚、大富翁和万智牌。",
          "why": "没有查到公司自身的消息。它 12 月 21 日曾跌约 6.5%，当天比较像是小幅反弹。",
          "sources": [
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-31-12-2026"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "NCLH",
          "name": "挪威邮轮 Norwegian Cruise Line",
          "kind": "公司",
          "change": "-5.06%",
          "about": "全球第三大邮轮公司，旗下有挪威邮轮、大洋邮轮和丽晶七海。",
          "why": "油价大涨，船用燃油会变贵。它有约 151 亿美元债务，利润缓冲比同行薄，所以在邮轮股里跌得最多。",
          "sources": [
            [
              "Benzinga：油价与航空、邮轮股",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64539225/energy-stocks-climb-cruise-lines-and-airlines-sink-as-oil-spikes-on-iran-report"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-31-12-2026"
            ]
          ]
        },
        {
          "symbol": "UAL",
          "name": "美国联合航空",
          "kind": "公司",
          "change": "-4.21%",
          "about": "美国三大航空公司之一，国际长途航线多。",
          "why": "油价大涨会推高航空燃油费。德意志银行估算，燃油价格每变动 10%，会影响它 2027 年每股收益约 3.50 美元。它周三才因油价下跌上涨，这次全部吐回。",
          "sources": [
            [
              "Benzinga：油价与航空、邮轮股",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64539225/energy-stocks-climb-cruise-lines-and-airlines-sink-as-oil-spikes-on-iran-report"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-31-12-2026"
            ]
          ]
        },
        {
          "symbol": "CARR",
          "name": "开利 Carrier Global",
          "kind": "公司",
          "change": "-4.03%",
          "about": "美国空调和制冷设备公司，也给数据中心做冷却系统。",
          "why": "没有查到公司当天的消息，盘中创 52 周新低。空调要用很多铜，铜关税可能抬高成本，这是分析文章的推测；美国银行 12 月也建议卖出，目标价 50 美元。",
          "sources": [
            [
              "Investing.com：创 52 周新低",
              "https://www.investing.com/news/company-news/carrier-global-stock-hits-52week-low-at-4726-93CH-5108981"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-31-12-2026"
            ]
          ]
        },
        {
          "symbol": "CCL",
          "name": "嘉年华邮轮 Carnival",
          "kind": "公司",
          "change": "-4.00%",
          "about": "全球最大的邮轮公司，旗下有嘉年华、公主邮轮等品牌。",
          "why": "油价大涨。公司自己说过，2027 年燃油成本每高 10%，利润会少约 2.06 亿美元。",
          "sources": [
            [
              "Benzinga：油价与航空、邮轮股",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64539225/energy-stocks-climb-cruise-lines-and-airlines-sink-as-oil-spikes-on-iran-report"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-31-12-2026"
            ]
          ]
        },
        {
          "symbol": "LUV",
          "name": "西南航空 Southwest",
          "kind": "公司",
          "change": "-3.82%",
          "about": "美国大型低成本航空公司，以国内航线为主。",
          "why": "没有查到公司自身的消息，跟着航空股一起跌：油价大涨会推高燃油费，捷蓝跌约 13%，美联航跌 4.21%。",
          "sources": [
            [
              "StockTitan 12 月 31 日盘面",
              "https://www.stocktitan.net/articles/stock-market-today-live-december-31-2026"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-31-12-2026"
            ]
          ]
        }
      ]
    },
    {
      "id": "ndx",
      "title": "美股 · 纳斯达克 100",
      "universe": "纳斯达克 100 成分股",
      "session": "2026-12-31",
      "sessionLabel": "美东周四下午 4 点收盘，即布里斯班周五早上 7 点",
      "index": "纳斯达克 100 当天 -1.06%（收 27,264.36）",
      "summary": "AI 分析：AI 和芯片股又是压力中心。Anthropic 跌 5.65%，原因包括 CEO 说会把更多研究人员调去做安全、用户隐私质疑，以及 1 月 5 日的大批解禁。美光连跌九天，算力公司 Nebius 也跌；对华芯片出口法案 1 月 1 日生效，十年期收益率又跳到约 5.2%。上涨的股票很少，而且多数涨不到 1.1%，只有跟着比特币反弹的 Strategy 涨得明显。",
      "source": "finanzen.net 纳指 100 收盘；部分个股用 Alpha Vantage 收盘价核对",
      "url": "https://www.finanzen.net/nachricht/aktien/nasdaq-100-handel-aktuell-nasdaq-100-verbucht-schlussendlich-verluste-16140032",
      "gainers": [
        {
          "symbol": "MSTR",
          "name": "Strategy（原 MicroStrategy）",
          "kind": "公司",
          "change": "+2.69%",
          "about": "全球持有比特币最多的上市公司，靠发股和发债买币，股价跟着比特币放大波动。",
          "why": "比特币早上一度升破 5.1 万美元，它盘中涨约 6% 到 7%，之后跟着比特币回落。公司最近暂停买币，改为花约 2.43 亿美元回购自己的优先股。",
          "sources": [
            [
              "24/7 Wall St.",
              "https://247wallst.com/investing/2026/12/31/michael-saylors-strategy-paused-its-bitcoin-buying-to-repurchase-preferred-stock-today-mstr-is-climbing-6-as-bitcoin-rebounds/"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/nasdaq-100-handel-aktuell-nasdaq-100-verbucht-schlussendlich-verluste-16140032"
            ]
          ]
        },
        {
          "symbol": "ADSK",
          "name": "欧特克 Autodesk",
          "kind": "公司",
          "change": "+1.05%",
          "about": "美国设计软件公司，AutoCAD 等软件用于建筑、工程和制造。",
          "why": "没有查到公司当天的重大消息。Zacks 12 月 30 日把它的评级升到买入，理由是盈利预测在上调。",
          "sources": [
            [
              "Zacks",
              "https://www.zacks.com/stock/news/3053015/all-you-need-to-know-about-autodesk-adsk-rating-upgrade-to-buy"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/nasdaq-100-handel-aktuell-nasdaq-100-verbucht-schlussendlich-verluste-16140032"
            ]
          ]
        },
        {
          "symbol": "MELI",
          "name": "美客多 MercadoLibre",
          "kind": "公司",
          "change": "+0.94%",
          "about": "拉丁美洲最大的电商和支付公司，也做贷款和信用卡。",
          "why": "没有查到公司自身的消息。它周三跌约 1.9%，当天比较像是小幅反弹。",
          "sources": [
            [
              "MarketBeat",
              "https://www.marketbeat.com/stocks/NASDAQ/MELI/"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/nasdaq-100-handel-aktuell-nasdaq-100-verbucht-schlussendlich-verluste-16140032"
            ]
          ]
        },
        {
          "symbol": "SPCX",
          "name": "SpaceX",
          "kind": "公司",
          "change": "+0.89%",
          "about": "马斯克的火箭和卫星公司，有星链卫星上网，也做 Grok 人工智能。",
          "why": "公司向部分用户开放 Grok 5 测试版，马斯克说它在一些内部测试里超过对手，但没有公布分数。它还申请建 605 颗卫星的月球通信网。周三跌约 2.3% 后小幅回升。",
          "sources": [
            [
              "Yahoo Finance",
              "https://finance.yahoo.com/technology/article/anthropic-stock-sinks-as-ceo-prioritizes-security-and-musk-releases-grok-5-beta-155117857.html"
            ],
            [
              "JKN：月球通信网申请",
              "https://news.jkn.co.kr/editions/english/post/1217402"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/nasdaq-100-handel-aktuell-nasdaq-100-verbucht-schlussendlich-verluste-16140032"
            ]
          ]
        },
        {
          "symbol": "CPRT",
          "name": "科帕特 Copart",
          "kind": "公司",
          "change": "+0.80%",
          "about": "美国线上汽车拍卖公司，主要替保险公司卖事故车。",
          "why": "没有查到公司当天的消息。Zacks 提到它自上次财报以来已涨约 13.5%，走势一直比大盘强。",
          "sources": [
            [
              "Zacks",
              "https://www.zacks.com/stock/news/3053587/copart-cprt-up-135-since-last-earnings-report-can-it-continue"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/nasdaq-100-handel-aktuell-nasdaq-100-verbucht-schlussendlich-verluste-16140032"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "ANT",
          "name": "Anthropic",
          "kind": "公司",
          "change": "-5.65%",
          "about": "美国 AI 公司，做 Claude 系列模型，主要收入来自企业客户和开发者。",
          "why": "有几个原因叠在一起。CEO Amodei 说 1 月会把更多研究人员调去做安全，哪怕拖慢模型开发；有用户指控 Claude 桌面版把聊天标题传给防欺诈公司 Sift，另一位开发者的检查没有发现标题外传，截至报道时公司没有公开回应；另外 1 月 5 日最多 3.03 亿股解禁。",
          "sources": [
            [
              "Yahoo Finance",
              "https://finance.yahoo.com/technology/article/anthropic-stock-sinks-as-ceo-prioritizes-security-and-musk-releases-grok-5-beta-155117857.html"
            ],
            [
              "StockAnalysis",
              "https://stockanalysis.com/news/anthropic-claude-desktop-sift-chat-titles/"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/nasdaq-100-handel-aktuell-nasdaq-100-verbucht-schlussendlich-verluste-16140032"
            ]
          ]
        },
        {
          "symbol": "MDLN",
          "name": "Medline",
          "kind": "公司",
          "change": "-3.23%",
          "about": "美国最大的医疗耗材公司之一，卖手套、手术包等用品给医院。",
          "why": "美国药监局最近公开了今年给它的第三封警告信，指伊利诺伊州药品检测实验室的流程和软件有问题，之后可能暂缓批准用这家实验室检测的新药申请。当天没有查到更新的公司消息。",
          "sources": [
            [
              "StockAnalysis",
              "https://stockanalysis.com/news/medline-fda-warning-letter-mundelein-lab/"
            ],
            [
              "Tickeron",
              "https://tickeron.com/blogs/why-is-medline-mdln-stock-down-4-16-today-83991/"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/nasdaq-100-handel-aktuell-nasdaq-100-verbucht-schlussendlich-verluste-16140032"
            ]
          ]
        },
        {
          "symbol": "RKLB",
          "name": "Rocket Lab",
          "kind": "公司",
          "change": "-2.82%",
          "about": "美国火箭和卫星公司，用 Electron 小火箭发射，正在开发更大的 Neutron。",
          "why": "没有查到公司当天的新消息。收益率大涨，离盈利较远的太空股一起跌；它的 Neutron 首飞也已推迟到 2027 年或更晚。",
          "sources": [
            [
              "24/7 Wall St.",
              "https://247wallst.com/investing/2026/12/31/cathie-wood-holds-rocket-lab-in-three-ark-funds-today-its-dropping-4-as-space-stocks-retreat-leaving-it-down-26-for-2026/"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/nasdaq-100-handel-aktuell-nasdaq-100-verbucht-schlussendlich-verluste-16140032"
            ]
          ]
        },
        {
          "symbol": "MU",
          "name": "美光 Micron",
          "kind": "公司",
          "change": "-2.61%",
          "about": "美国最大的存储芯片公司，做内存、闪存和 AI 用的高带宽内存。",
          "why": "连跌九天，是 2015 年 11 月以来最长的一次，从 12 月 17 日起跌约 22%。没有查到当天新的公司利空，市场在担心内存涨价周期还能撑多久；对华芯片法案生效和高利率也压着芯片股。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9277046/micron-mu-stock-extends-slide-to-ninth-straight-decline"
            ],
            [
              "钜亨网美股盘后",
              "https://news.cnyes.com/news/id/6710487"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/nasdaq-100-handel-aktuell-nasdaq-100-verbucht-schlussendlich-verluste-16140032"
            ]
          ]
        },
        {
          "symbol": "NBIS",
          "name": "Nebius",
          "kind": "公司",
          "change": "-2.56%",
          "about": "总部在荷兰的 AI 云计算公司，自建数据中心、买英伟达 GPU，再把算力租给 AI 公司。",
          "why": "没有查到当天的重大消息，跌势延续。Cantor Fitzgerald 本周因数据中心延误和融资风险降级到中性；同行 CoreWeave 当天也跌约 4.2%，收益率大涨让靠借钱扩建的公司压力更大。",
          "sources": [
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-nebius-group-nasdaq-nbis-stock-price-down-26-time-to-sell-2026-12-31/"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-final-day-of-2026-oil-iran-copper-2026-12-31"
            ],
            [
              "finanzen.net 纳指 100 收盘",
              "https://www.finanzen.net/nachricht/aktien/nasdaq-100-handel-aktuell-nasdaq-100-verbucht-schlussendlich-verluste-16140032"
            ]
          ]
        }
      ]
    }
  ]
};
// 有往日记录的美股交易日，最新的在前。内容在 market-history.js，点开往日时才读取。
export const historyDays = ["2026-12-31","2026-12-30","2026-12-29","2026-12-28","2026-12-24","2026-12-23","2026-12-22","2026-12-21","2026-12-18","2026-12-17","2026-12-16","2026-12-15","2026-12-14","2026-12-11","2026-12-10","2026-12-09","2026-12-08","2026-12-07","2026-12-04"];
