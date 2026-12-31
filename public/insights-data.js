// 由 scripts/build-content.mjs 根据 content/ 生成，请勿直接修改。改 content/ 后运行 npm run content。
export const overview = {
  "asOf": "2026-12-30",
  "note": "每个美股交易日收盘后更新的快照，不是实时行情。数值来自公开报道，不同数据源可能有小差异；需要精确数字请点「核对」看原始来源。",
  "groups": [
    {
      "id": "equities",
      "title": "股市",
      "items": [
        {
          "name": "标普 500",
          "value": "7,331.44",
          "change": "-0.84%",
          "asOf": "2026-12-30",
          "why": "跌约 62 点，连跌三天，11 个板块全跌，只有 78 只成分股上涨。美联储会议纪要显示几乎所有官员认为还要加息，尾盘卖压加重。12 月转为小跌，可能连续第四个月下跌。",
          "source": "aktiencheck 标普 500 收盘分析",
          "url": "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-30-12-2026"
        },
        {
          "name": "纳斯达克综合指数",
          "value": "24,729.82",
          "change": "-0.83%",
          "asOf": "2026-12-30",
          "why": "跌约 207 点。英伟达跌 2.46%，Meta 跌 2.34%，Alphabet 再跌 1.23%，微软和特斯拉小涨。纳指 100 跌 0.72% 到 27,555.18。",
          "source": "钜亨网美股盘后",
          "url": "https://news.cnyes.com/news/id/6709348"
        },
        {
          "name": "道琼斯工业指数",
          "value": "49,962.51",
          "change": "-0.98%",
          "asOf": "2026-12-30",
          "why": "跌约 493 点，重新失守 50,000 点。鹰派的美联储会议纪要让利率更久维持高位的担心升温。",
          "source": "Yahoo Finance / 美联社",
          "url": "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-214225572.html"
        },
        {
          "name": "费城半导体指数 SOX",
          "value": "9,491.35",
          "change": "-1.49%",
          "asOf": "2026-12-30",
          "why": "跌约 143 点，早盘反弹没守住。英伟达跌 2.46%，应用材料跌 2.32%，美光跌 1.98%；对华芯片出口法案即将生效，设备股继续承压。",
          "source": "钜亨网美股盘后",
          "url": "https://news.cnyes.com/news/id/6709348"
        }
      ]
    },
    {
      "id": "rates",
      "title": "利率",
      "items": [
        {
          "name": "美国 10 年期国债收益率",
          "value": "约 5.06%",
          "change": "基本持平",
          "asOf": "2026-12-30",
          "why": "收在 5.06% 到 5.07%，结束连涨，但仍在 5% 上方。会议纪要偏鹰，市场估 1 月再加息的概率约 85%。2 年期约 4.85%，小跌约 2 个基点。",
          "source": "investingLive 美洲盘总结",
          "url": "https://investinglive.com/news/investinglive-americas-fx-news-wrap-30-dec-it-s-a-wrap-hawkish-fed-minutes-add-to-stock-market-woes/"
        }
      ]
    },
    {
      "id": "fx",
      "title": "汇率",
      "items": [
        {
          "name": "澳元兑美元 AUD/USD",
          "value": "约 0.647",
          "change": "约 -0.3% 至 -0.4%",
          "asOf": "2026-12-30",
          "why": "美元指数涨约 0.2% 到 107 附近，美联储偏向继续加息，美股又跌，澳元跟着走弱。",
          "source": "FinWire 外汇市场总结",
          "url": "https://finwire.io/news/forex-news/financial-forex-market-recap-dec-30-2026"
        }
      ]
    },
    {
      "id": "commodities",
      "title": "大宗商品",
      "items": [
        {
          "name": "布伦特原油",
          "value": "约 87.0 美元/桶",
          "change": "-2.6%",
          "asOf": "2026-12-30",
          "why": "2 月合约到期日结算 87.03 美元（前一天 89.37 美元）。WTI 2 月合约结算 76.36 美元，跌 3.3%，连跌五天。美国原油库存增加约 500 万桶，是 8 月初以来最大增幅，盖过了霍尔木兹附近的袭船消息。",
          "source": "Rigzone 原油结算",
          "url": "https://www.rigzone.com/news/wire/oil_slides_as_us_crude_stockpiles_surge-30-dec-2026-185440-article/"
        },
        {
          "name": "黄金",
          "value": "约 3,523 美元/盎司",
          "change": "约 -0.5% 至 -0.6%",
          "asOf": "2026-12-30",
          "why": "美元走强、美联储纪要偏鹰，压着没有利息的黄金。（尾盘现货价格）",
          "source": "investingLive 美洲盘总结",
          "url": "https://investinglive.com/news/investinglive-americas-fx-news-wrap-30-dec-it-s-a-wrap-hawkish-fed-minutes-add-to-stock-market-woes/"
        }
      ]
    },
    {
      "id": "crypto",
      "title": "加密货币",
      "items": [
        {
          "name": "比特币 BTC",
          "value": "约 4.82 万美元（美股收盘前后）",
          "change": "约 +0.2% 至 +0.4%",
          "asOf": "2026-12-30",
          "why": "盘中一度升破 4.9 万美元，会议纪要公布后回落到 4.82 万附近。它没有跟着科技股大跌，比特币 ETF 连续三个交易日有资金流入。",
          "source": "investingLive 美洲盘总结",
          "url": "https://investinglive.com/news/investinglive-americas-fx-news-wrap-30-dec-it-s-a-wrap-hawkish-fed-minutes-add-to-stock-market-woes/"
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
      "date": "2026-12-31",
      "brisbane": "晚上 11:30（美东上午 8:30）",
      "title": "美国每周初请失业金人数（年底）",
      "kind": "数据",
      "why": "预期约 19 万人，前一周 18.1 万。人数仍低说明就业偏紧，会支持 1 月再加息。",
      "source": "ZeroHedge 本周日程",
      "url": "https://www.zerohedge.com/markets/key-events-holiday-shortened-week-fed-minutes-china-pmis-and-183-billion-treasury-supply",
      "confirmed": true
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
      "date": "2027-01-07",
      "brisbane": "晚上 11:30（美东上午 8:30）",
      "title": "美国 11 月贸易逆差和每周初请失业金",
      "kind": "数据",
      "why": "逆差预测约 1,184 亿美元，前值 1,203 亿；AI 设备进口多会拉大逆差。",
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
      "session": "2026-12-30",
      "sessionLabel": "美东周三收盘，即布里斯班周四早上（澳股是周三澳交所收盘）",
      "threshold": 3.5,
      "summary": "AI 分析：这天 7 只涨超 3.5%、9 只跌超 3.5%。涨的一边主要是网络安全：谷歌 Gemini 代码被盗后，SentinelOne、Cloudflare、Okta 和 Zscaler 连涨第二天；IonQ 靠指数基金买盘再涨。跌的一边有三条线：美联储会议纪要偏向继续加息，靠借钱扩张的 Applied Digital、CoreWeave 和亏损的小型 AI 股被卖；对华芯片法案即将生效，芯片股续跌，三倍做多和做空基金把它放大；特朗普媒体则因法官质疑付费看总统发文而大跌。另外，比特币（+3.97%）、以太坊（+3.80%）收盘较晚，刚补进榜，原因稍后补上。",
      "source": "每日看盘收盘价（Yahoo Finance）；原因见每只股票的来源",
      "url": "https://unusualwhales.com/news/stock-market-close-fed-minutes-cybersecurity-rally-2026-12-30",
      "gainers": [
        {
          "symbol": "S",
          "name": "SentinelOne",
          "kind": "公司",
          "change": "+7.74%",
          "about": "美国网络安全公司，用 AI 帮企业和政府发现、拦截电脑和云端的攻击，收入几乎都来自订阅。",
          "why": "没有查到公司自身的消息，是网络安全股连涨第二天。谷歌披露两款 Gemini 模型的代码被黑客复制，市场预期企业会多花钱防黑客，Rubrik 同一天也涨约 10%。它盘中一度涨约 11.5%，收盘时涨幅收窄，两天合计涨约 13%。",
          "sources": [
            [
              "Chip Dispatch：SentinelOne 两天大涨",
              "https://chipdispatch.com/articles/sentinelone-jumps-17-in-two-days-on-google-gemini-code-theft"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-fed-minutes-cybersecurity-rally-2026-12-30"
            ]
          ]
        },
        {
          "symbol": "IONQ",
          "name": "IonQ",
          "kind": "公司",
          "change": "+5.83%",
          "about": "美国量子计算公司，用离子阱技术造量子计算机，通过亚马逊、微软等云平台出租算力，也直接卖给政府和企业。",
          "why": "延续周二的涨势：它 1 月 4 日开盘前纳入标普中型股 400，跟踪指数的基金要在生效前买进。当天成交超过 6,000 万股，比三个月平均多约 128%。同行 Rigetti 跌 0.85%、D-Wave 跌 2.00%，说明主要是指数买盘，不是整个量子板块上涨。",
          "sources": [
            [
              "Motley Fool：IonQ 12 月 30 日",
              "https://www.fool.com/coverage/stock-market-today/2026/12/30/stock-market-today-dec-30-ionq-rises-defying-the-broader-market-s-decline/"
            ],
            [
              "标普指数公司公告",
              "https://press.spglobal.com/2026-12-28-C-O-R-R-E-C-T-I-O-N-S-P-Dow-Jones-Indices"
            ]
          ]
        },
        {
          "symbol": "NET",
          "name": "Cloudflare",
          "kind": "公司",
          "change": "+4.90%",
          "about": "美国云网络与安全公司，帮网站加速、挡黑客攻击，也给开发者提供边缘计算和 AI 推理平台。",
          "why": "没有查到公司自身的重大消息，跟着网络安全股一起涨。起因是谷歌 Gemini 代码被盗，市场更担心 AI 黑客攻击。它一开盘就突破周二留下的 52 周高点 403.26 美元；有分析师把它列为 2027 年看好的股票，也可能有帮助。",
          "sources": [
            [
              "Benzinga：Cloudflare 上涨",
              "https://www.benzinga.com/markets/tech/26/12/64500128/why-is-cloudflare-stock-gaining-wednesday"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-fed-minutes-cybersecurity-rally-2026-12-30"
            ]
          ]
        },
        {
          "symbol": "OKTA",
          "name": "Okta",
          "kind": "公司",
          "change": "+4.76%",
          "about": "美国最大的独立身份管理公司，帮企业管理员工和客户的登录与权限。",
          "why": "谷歌披露两款 Gemini 模型的代码被黑客复制后，网络安全股连涨第二天。黑客用的是员工账号，正好对上它做的登录和身份管理，市场预期企业会多花钱。盘中一度涨近 9%，创 52 周新高，收盘时涨幅收窄。",
          "sources": [
            [
              "The Motley Fool",
              "https://www.fool.com/investing/2026/12/30/why-okta-stock-rallied-on-wednesday/"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-30-12-2026"
            ]
          ]
        },
        {
          "symbol": "SOXS",
          "name": "三倍做空半导体 ETF",
          "kind": "基金",
          "change": "+4.70%",
          "about": "Direxion 发行的三倍做空半导体 ETF：每天追求 ICE 半导体指数当日涨跌幅的负三倍，芯片股跌它就涨，只适合短线。",
          "why": "它是反向基金，涨是因为芯片股跌。当天费城半导体指数跌 1.49%，英伟达跌 2.46%，应用材料跌 2.32%，美光跌 1.98%。对华芯片出口法案即将生效，美联储会议纪要又偏向继续加息，早盘的反弹没守住。",
          "sources": [
            [
              "钜亨网美股盘后",
              "https://news.cnyes.com/news/id/6709348"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/SOXS/"
            ]
          ]
        },
        {
          "symbol": "BILI",
          "name": "哔哩哔哩",
          "kind": "公司",
          "change": "+4.04%",
          "about": "中国年轻人集中的视频社区（B 站），收入来自会员和直播、广告、手机游戏。",
          "why": "没有查到公司自身的消息，比较像超跌反弹：它周一跌约 8%、周二又跌约 5%，周三只收回一部分。中概股当天涨跌不一，拼多多跌约 2.4%，京东跌 0.54%，看不出板块一起回暖。",
          "sources": [
            [
              "MarketBeat：哔哩哔哩高开",
              "https://www.marketbeat.com/instant-alerts/price-bilibili-nasdaq-bili-shares-gap-up-whats-next-2026-12-30/"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/BILI/"
            ]
          ]
        },
        {
          "symbol": "BTC",
          "name": "比特币",
          "kind": "加密货币",
          "change": "+3.97%",
          "about": "比特币是 2009 年上线的第一种加密货币，由化名中本聪的人设计，没有发行公司或央行，靠全球矿工用工作量证明（挖矿）维护账本。",
          "why": "原因分析稍后补上：加密货币的日收盘价比美股晚几个小时，刚补进榜。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/BTC-USD/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "ETH",
          "name": "以太坊",
          "kind": "加密货币",
          "change": "+3.80%",
          "about": "以太坊是 2015 年上线的区块链平台，原生币叫以太币（ETH），市值仅次于比特币。",
          "why": "原因分析稍后补上：加密货币的日收盘价比美股晚几个小时，刚补进榜。",
          "sources": [
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/ETH-USD/"
            ]
          ],
          "pending": true
        },
        {
          "symbol": "ZS",
          "name": "Zscaler",
          "kind": "公司",
          "change": "+3.64%",
          "about": "美国云安全公司，让员工不用传统 VPN、通过云端安全地上网和使用公司内部系统，正被 CrowdStrike 收购。",
          "why": "主要跟着 CrowdStrike 走：收购是全股票方式，每股 Zscaler 换 1.135 股 CrowdStrike，后者当天涨 3.41%。背后是谷歌 Gemini 代码被盗带动的网络安全股上涨。没有查到它当天的新公告。",
          "sources": [
            [
              "GuruFocus：Zscaler 跟着 CrowdStrike 走",
              "https://www.gurufocus.com/news/9275780/why-zscaler-stock-now-moves-almost-in-step-with-crowdstrike"
            ],
            [
              "Kalkine：1.135 换股比例",
              "https://kalkine.com/news/technology/how-a-1135-share-exchange-ratio-ties-zscaler-nasdaqzs-to-crowdstrikes-swings-on-the-nasdaq-100"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-fed-minutes-cybersecurity-rally-2026-12-30"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "DJT",
          "name": "特朗普媒体",
          "kind": "公司",
          "change": "−11.20%",
          "about": "特朗普媒体科技集团，运营社交平台 Truth Social 和流媒体 Truth+，持有比特币等数字资产，12 月刚和核聚变公司 TAE 合并。",
          "why": "联邦法官 Oetken 认定，付费提早看到特朗普在 Truth Social 上的发文「很可能违宪」。这项收费每月 10 万美元，而公司过去 12 个月收入只有约 650 万美元，所以影响不小。法官还没有下令停止，要双方再交书面意见。",
          "sources": [
            [
              "GuruFocus：特朗普媒体下跌",
              "https://www.gurufocus.com/news/9275683/trump-media-djt-stock-is-down-77-today-judge-rules-against-paid-post-access"
            ],
            [
              "WHAV / 美联社 12 月 30 日摘要",
              "https://whav.net/2026/12/30/dec-30-national-world-news-summary/"
            ],
            [
              "24/7 Wall St.：特朗普媒体",
              "https://247wallst.com/investing/2026/12/30/trump-media-stock-is-sliding-8-today-and-has-lost-87-this-year-could-djt-become-a-sub-1-stock-in-2027/"
            ]
          ]
        },
        {
          "symbol": "BBAI",
          "name": "BigBear.ai",
          "kind": "公司",
          "change": "−7.06%",
          "about": "美国 AI 决策软件公司，为国防和国家安全、供应链物流、机场和边境安检提供 AI 分析。",
          "why": "没有查到当天的公司消息。它周二刚涨约 3%，之前有美国国务院约 4,808 万美元合作协议的利好，周三像是获利了结。公司还在烧钱、可能增发股票，美联储纪要偏鹰时，这类亏损小公司跌得更重，小型股 ETF（IWM）当天跌 1.5%。",
          "sources": [
            [
              "Tickeron：BigBear.ai 下跌",
              "https://tickeron.com/blogs/why-is-bigbear-ai-holdings-bbai-stock-down-5-29-today-82527/"
            ],
            [
              "The Inference：国务院协议",
              "https://theinference.org/article/state-department-obligates-48-1-million-to-bigbear-ai-for-chip-supply-chain-tracking"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-fed-minutes-cybersecurity-rally-2026-12-30"
            ]
          ]
        },
        {
          "symbol": "APLD",
          "name": "Applied Digital",
          "kind": "公司",
          "change": "−6.42%",
          "about": "美国 AI 数据中心开发商，在北达科他州等地建机房，长期租给 CoreWeave 等云计算公司。",
          "why": "没有查到当天的公司消息，是出租算力和机房的公司一起跌，CoreWeave 和 Nebius 也下跌。它靠大量借钱扩建，负债是股东权益的 3.9 倍；十年期收益率在 5% 以上，美联储又偏向继续加息，借钱成本更高。",
          "sources": [
            [
              "MarketBeat：Applied Digital 下跌",
              "https://www.marketbeat.com/instant-alerts/price-applied-digital-nasdaq-apld-stock-price-down-64-heres-what-happened-2026-12-30/"
            ],
            [
              "Tickeron：CoreWeave 与同行下跌",
              "https://tickeron.com/blogs/why-is-coreweave-crwv-stock-down-4-89-today-82576/"
            ]
          ]
        },
        {
          "symbol": "SERV",
          "name": "Serve 机器人",
          "kind": "公司",
          "change": "−5.24%",
          "about": "美国人行道配送机器人公司，用自动驾驶小车在洛杉矶、迈阿密等城市送外卖，还在亏损。",
          "why": "没有查到公司自身的消息，像是把周二约 3% 的反弹吐回去。它是股价不到 3 美元的小公司，成交少，波动本来就大；约 37% 的流通股被借来做空。美联储纪要偏鹰，小型股当天跌得比大盘多。",
          "sources": [
            [
              "Tickeron：Serve Robotics 下跌",
              "https://tickeron.com/blogs/why-is-serve-robotics-serv-stock-down-5-68-today-82481/"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-fed-minutes-cybersecurity-rally-2026-12-30"
            ]
          ]
        },
        {
          "symbol": "SOUN",
          "name": "SoundHound",
          "kind": "公司",
          "change": "−4.85%",
          "about": "美国语音 AI 公司，给汽车、餐厅点餐和客服中心提供语音助手和 AI 客服，收入增长快但还在亏损。",
          "why": "没有查到公司自身的消息。它把周二 5.10% 的反弹全部吐回，收盘价回到周一的 2.55 美元。美联储纪要偏鹰，还在亏损的小型 AI 股一起走弱，BigBear.ai 和 Serve 机器人也跌超 5%。",
          "sources": [
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-fed-minutes-cybersecurity-rally-2026-12-30"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/SOUN/"
            ]
          ]
        },
        {
          "symbol": "ASTS",
          "name": "AST 太空移动",
          "kind": "公司",
          "change": "−4.84%",
          "about": "正在建卫星手机网络：用大型低轨卫星直接连普通手机，和 AT&T、Verizon 等运营商合作，还在亏损。",
          "why": "没有查到当天的新利空，是合作利好继续消退。12 月 21 日它因三大运营商选它做卫星伙伴涨近 17%，但只是原则上同意，正式合同还没签，涨幅已经吐回。市场更担心 40.8 亿美元长期负债、增发股票，以及约 45 颗卫星要到 2027 年年中才能到位。",
          "sources": [
            [
              "Benzinga：AST 吐回涨幅",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64504439/ast-spacemobile-stock-erases-17-carrier-deal-rally-whats-going-on"
            ],
            [
              "24/7 Wall St.：AST 太空移动",
              "https://247wallst.com/investing/2026/12/30/ast-spacemobile-is-down-7-today-and-66-this-year-as-its-carrier-deal-rally-fades-what-will-it-take-to-get-asts-stock-back-to-30/"
            ]
          ]
        },
        {
          "symbol": "SOXL",
          "name": "三倍做多半导体 ETF",
          "kind": "基金",
          "change": "−4.78%",
          "about": "Direxion 发行的三倍做多半导体 ETF：每天追求 ICE 半导体指数当日涨跌幅的三倍，涨跌都会放大，只适合短线。",
          "why": "芯片股下跌被它放大约三倍。当天费城半导体指数跌 1.49%，英伟达跌 2.46%，应用材料跌 2.32%，美光跌 1.98%，原因和上面的三倍做空基金一样：对华芯片法案即将生效，美联储又偏向继续加息。",
          "sources": [
            [
              "钜亨网美股盘后",
              "https://news.cnyes.com/news/id/6709348"
            ],
            [
              "Yahoo Finance 行情",
              "https://finance.yahoo.com/quote/SOXL/"
            ]
          ]
        },
        {
          "symbol": "CRWV",
          "name": "CoreWeave",
          "kind": "公司",
          "change": "−4.68%",
          "about": "美国 AI 算力出租公司，大量买英伟达芯片、建机房，再按多年合同租给微软、OpenAI、Meta 等客户。",
          "why": "没有查到当天的公司消息，是租算力的公司一起被卖。它负债约 470 亿美元，利率越高压力越大；本周又有报道说大客户 OpenAI 没达到第四季度内部目标。年底为抵税卖出亏损股，也可能加重跌幅。",
          "sources": [
            [
              "Tickeron：CoreWeave 下跌",
              "https://tickeron.com/blogs/why-is-coreweave-crwv-stock-down-4-89-today-82576/"
            ],
            [
              "24/7 Wall St.：OpenAI 未达目标",
              "https://247wallst.com/investing/2026/12/28/nebius-and-coreweave-fall-4-as-openai-reportedly-misses-its-internal-fourth-quarter-target-and-burns-billions-in-cash/"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-fed-minutes-cybersecurity-rally-2026-12-30"
            ]
          ]
        },
        {
          "symbol": "PONY",
          "name": "小马智行",
          "kind": "公司",
          "change": "−3.94%",
          "about": "中国自动驾驶公司，在北京、上海、广州、深圳运营无人驾驶出租车，也做自动驾驶卡车和技术授权，还在亏损。",
          "why": "没有查到公司自身的坏消息，盘中创 52 周新低。当天反而有好消息：它的叫车应用注册用户突破 200 万，但没能止跌。它连跌三天，拼多多等中概股当天也偏弱，更像是资金继续离开还在亏损的小型中概股，这一点是推测。",
          "sources": [
            [
              "Investing.com：小马智行创 52 周新低",
              "https://www.investing.com/news/company-news/pony-ai-stock-hits-52week-low-at-266-usd-93CH-5107619"
            ],
            [
              "Benzinga：注册用户破 200 万",
              "https://www.benzinga.com/markets/tech/26/12/64499975/pony-ai-took-7-years-to-reach-1-million-registrations-then-9-months-to-double"
            ]
          ]
        }
      ],
      "pending": true
    },
    {
      "id": "us",
      "title": "美股 · 标普 500",
      "universe": "标普 500 成分股",
      "session": "2026-12-30",
      "sessionLabel": "美东周三下午 4 点收盘，即布里斯班周四早上 7 点",
      "index": "标普 500 当天 -0.84%（收 7,331.44）",
      "summary": "AI 分析：美联储会议纪要偏鹰，几乎所有官员认为还要加息，11 个板块全部下跌。跌得最多的几只多数怕高利率：建筑商 Lennar、房贷公司 Rocket 和负债沉重的 Skydance。半导体也弱，费城半导体指数跌 1.49%，英伟达跌 2.46%，AI 板块继续拖累大盘。只有网络安全股因谷歌代码被盗逆势上涨，雅培则是医保提价的单独行情。",
      "source": "aktiencheck 标普 500 收盘分析；TheStreet Pro 核对",
      "url": "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-30-12-2026",
      "gainers": [
        {
          "symbol": "OKTA",
          "name": "Okta",
          "kind": "公司",
          "change": "+4.76%",
          "about": "美国最大的独立身份管理公司，帮企业管理员工和客户的登录与权限。",
          "why": "谷歌披露两款 Gemini 模型的代码被黑客复制后，网络安全股连涨第二天。黑客用的是员工账号，正好对上它做的登录和身份管理，市场预期企业会多花钱。盘中一度涨近 9%，创 52 周新高，收盘时涨幅收窄。",
          "sources": [
            [
              "The Motley Fool",
              "https://www.fool.com/investing/2026/12/30/why-okta-stock-rallied-on-wednesday/"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-30-12-2026"
            ]
          ]
        },
        {
          "symbol": "GEN",
          "name": "Gen Digital",
          "kind": "公司",
          "change": "+4.59%",
          "about": "美国个人网络安全公司，旗下有 Norton、Avast 杀毒软件和 LifeLock 身份防盗服务。",
          "why": "没有查到公司自身的消息。它卖个人电脑安全软件，比较像是跟着网络安全股一起涨，这一点是推测。现价已比富国银行 12 月 18 日给的 30 美元目标价高约 16%。",
          "sources": [
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-30-12-2026"
            ],
            [
              "TheStreet Pro 收盘整理",
              "https://pro.thestreet.com/stock-market-today/2026-12-30"
            ]
          ]
        },
        {
          "symbol": "ABT",
          "name": "雅培 Abbott",
          "kind": "公司",
          "change": "+4.17%",
          "about": "美国医疗公司，做血糖监测仪、心脏器械、诊断试剂和婴儿奶粉，也有 Cologuard 肠癌筛查。",
          "why": "美国联邦医疗保险把它的 Cologuard Plus 肠癌筛查 2027 年付款从 592 美元提高到约 745 美元，涨约 26%；原先提议是砍 15%，结果远好于预期。",
          "sources": [
            [
              "Investing.com",
              "https://www.investing.com/news/stock-market-news/abbott-shares-rise-4-after-cms-hikes-cologuard-plus-reimbursement-by-26-5107683"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-30-12-2026"
            ]
          ]
        },
        {
          "symbol": "DDOG",
          "name": "Datadog",
          "kind": "公司",
          "change": "+3.79%",
          "about": "云端监控和可观测性软件公司，帮企业监控服务器、应用和 AI 模型的运行情况。",
          "why": "没有查到公司自身的消息。Benzinga 认为它跟着 Okta、SentinelOne 等网络安全股一起涨，因为它也有云端安全业务；软件股情绪也在回暖。",
          "sources": [
            [
              "Benzinga",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64516471/datadog-stock-climbs-whats-going-on"
            ],
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-datadog-nasdaq-ddog-shares-climb-49-heres-what-happened-2026-12-30/"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-30-12-2026"
            ]
          ]
        },
        {
          "symbol": "MRNA",
          "name": "莫德纳 Moderna",
          "kind": "公司",
          "change": "+3.54%",
          "about": "美国 mRNA 疫苗和药物公司，正在从新冠疫苗转向癌症和罕见病药物。",
          "why": "延续周二的涨势。联邦上诉法院判它不用再为卖给美国政府的新冠疫苗付最多 13 亿美元的专利费，少了一大笔可能的支出。当天没有查到新的公司消息。",
          "sources": [
            [
              "Yahoo Finance：莫德纳胜诉",
              "https://finance.yahoo.com/markets/stocks/articles/moderna-soars-7-appeals-court-165409950.html"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-30-12-2026"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "SKYD",
          "name": "Skydance",
          "kind": "公司",
          "change": "-6.34%",
          "about": "美国影视媒体集团，旗下有派拉蒙、CBS，并已合并华纳兄弟探索（HBO、CNN）。",
          "why": "没有查到重大的新利空。它正请法官限制 Nexstar 和 TEGNA 取得它与华纳兄弟探索合并的文件，有报道把下跌和这场官司联系起来。合并后约 870 亿美元的债务，在高利率下也一直压着股价。",
          "sources": [
            [
              "TipRanks",
              "https://www.tipranks.com/news/skydance-stock-nyseskyd-down-over-6-amid-calls-for-merger-documents"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-30-12-2026"
            ]
          ]
        },
        {
          "symbol": "LEN",
          "name": "莱纳房屋 Lennar",
          "kind": "公司",
          "change": "-4.20%",
          "about": "美国最大的住宅建筑商之一。",
          "why": "收在 2020 年 7 月以来最低，当天没有查到新的公司消息。12 月 16 日的财报很弱：每股收益 0.79 美元，低于预期的 1.41 美元，订单降约 20%。房贷利率约 7.2%，美联储又偏向继续加息，买房需求更难回暖。",
          "sources": [
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-lennar-nyse-len-hits-new-1-year-low-heres-what-happened-2026-12-30/"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-30-12-2026"
            ],
            [
              "TheStreet Pro 收盘整理",
              "https://pro.thestreet.com/stock-market-today/2026-12-30"
            ]
          ]
        },
        {
          "symbol": "RKT",
          "name": "Rocket Companies",
          "kind": "公司",
          "change": "-4.01%",
          "about": "美国大型线上房贷公司，靠发放和管理住房贷款赚钱，也做房产中介和找房平台。",
          "why": "没有查到公司自身的消息。30 年期房贷平均利率约 7.21%，会议纪要又显示美联储可能继续加息，贷款买房和转贷的生意更难做，它和建筑商 Lennar 一起跌。",
          "sources": [
            [
              "24/7 Wall St.",
              "https://247wallst.com/investing/2026/12/28/mortgage-rates-hit-7-21-and-rocket-companies-stock-is-down-19-in-2026/"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-30-12-2026"
            ]
          ]
        },
        {
          "symbol": "FICO",
          "name": "Fair Isaac（FICO）",
          "kind": "公司",
          "change": "-3.97%",
          "about": "美国信用评分公司，FICO 分数被多数银行用来决定要不要放贷、利率多少，也卖风控软件。",
          "why": "州检察长的调查在扩大：12 个州周二要求它在 1 月 25 日前交出信用评分涨价的内部文件，据报道马里兰州也加入了。信用评分约占收入 65%，市场担心它不能再随意提价。",
          "sources": [
            [
              "The Inference",
              "https://theinference.org/article/twelve-state-attorneys-general-put-fico-s-mortgage-score-pricing-on-notice"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-30-12-2026"
            ]
          ]
        },
        {
          "symbol": "FIS",
          "name": "富达国民信息服务 FIS",
          "kind": "公司",
          "change": "-3.97%",
          "about": "美国金融科技公司，给银行提供核心记账、支付处理和资本市场软件。",
          "why": "没有查到公司自身的消息。支付类股票当天普遍走弱，Fiserv 也跌 3.62%；可能的原因是利率高，银行和商家会少花钱升级支付系统。",
          "sources": [
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-30-12-2026"
            ]
          ]
        }
      ]
    },
    {
      "id": "ndx",
      "title": "美股 · 纳斯达克 100",
      "universe": "纳斯达克 100 成分股",
      "session": "2026-12-30",
      "sessionLabel": "美东周三下午 4 点收盘，即布里斯班周四早上 7 点",
      "index": "纳斯达克 100 当天 -0.72%（收 27,555.18）",
      "summary": "AI 分析：资金从 AI 硬件转向网络安全。CrowdStrike、飞塔和派拓各涨 3% 以上，因为谷歌 Gemini 代码被盗后，市场预期企业会多花钱防黑客。跌的一边多数和 AI 与芯片有关：算力公司 Nebius、设备商泛林、设计软件商楷登，以及给数据中心供电的星座能源；对华芯片法案即将生效是主要压力，费城半导体指数跌 1.49%。",
      "source": "finanzen.ch 纳指 100 收盘；钜亨网、aktiencheck 核对",
      "url": "https://www.finanzen.ch/nachrichten/aktien/schwache-performance-in-new-york-nasdaq-100-verliert-letztendlich-1036856906",
      "gainers": [
        {
          "symbol": "DDOG",
          "name": "Datadog",
          "kind": "公司",
          "change": "+3.79%",
          "about": "云端监控和可观测性软件公司，帮企业监控服务器、应用和 AI 模型的运行情况。",
          "why": "没有查到公司自身的消息。Benzinga 认为它跟着 Okta、SentinelOne 等网络安全股一起涨，因为它也有云端安全业务；软件股情绪也在回暖。",
          "sources": [
            [
              "Benzinga",
              "https://www.benzinga.com/trading-ideas/movers/26/12/64516471/datadog-stock-climbs-whats-going-on"
            ],
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-datadog-nasdaq-ddog-shares-climb-49-heres-what-happened-2026-12-30/"
            ],
            [
              "finanzen.ch 纳指 100 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/schwache-performance-in-new-york-nasdaq-100-verliert-letztendlich-1036856906"
            ]
          ]
        },
        {
          "symbol": "MRNA",
          "name": "莫德纳 Moderna",
          "kind": "公司",
          "change": "+3.54%",
          "about": "美国 mRNA 疫苗和药物公司，正在从新冠疫苗转向癌症和罕见病药物。",
          "why": "延续周二的涨势。联邦上诉法院判它不用再为卖给美国政府的新冠疫苗付最多 13 亿美元的专利费，少了一大笔可能的支出。当天没有查到新的公司消息。",
          "sources": [
            [
              "Yahoo Finance：莫德纳胜诉",
              "https://finance.yahoo.com/markets/stocks/articles/moderna-soars-7-appeals-court-165409950.html"
            ],
            [
              "finanzen.ch 纳指 100 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/schwache-performance-in-new-york-nasdaq-100-verliert-letztendlich-1036856906"
            ]
          ]
        },
        {
          "symbol": "CRWD",
          "name": "CrowdStrike",
          "kind": "公司",
          "change": "+3.41%",
          "about": "做终端安全和云安全的网络安全公司（Falcon 平台）。",
          "why": "谷歌披露两款 Gemini 模型的代码被黑客复制后，网络安全股连涨第二天。它是行业龙头之一，跟着受益。没有查到当天新的公司公告；它之前已同意用换股收购 Zscaler，后者当天盘中也涨约 3%。",
          "sources": [
            [
              "StockTitan 12 月 30 日盘面",
              "https://www.stocktitan.net/articles/stock-market-today-live-december-30-2026"
            ],
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-30-12-2026"
            ],
            [
              "finanzen.ch 纳指 100 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/schwache-performance-in-new-york-nasdaq-100-verliert-letztendlich-1036856906"
            ]
          ]
        },
        {
          "symbol": "FTNT",
          "name": "飞塔 Fortinet",
          "kind": "公司",
          "change": "+3.27%",
          "about": "美国网络安全公司，以防火墙起家，卖安全硬件和订阅服务。",
          "why": "谷歌披露两款 Gemini 模型的代码被黑客复制后，网络安全股连涨第二天。没有查到公司自身的消息，它周二也涨了 2.57%。",
          "sources": [
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-30-12-2026"
            ],
            [
              "finanzen.ch 纳指 100 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/schwache-performance-in-new-york-nasdaq-100-verliert-letztendlich-1036856906"
            ]
          ]
        },
        {
          "symbol": "PANW",
          "name": "派拓网络 Palo Alto",
          "kind": "公司",
          "change": "+3.00%",
          "about": "全球市值最大的网络安全公司之一，卖防火墙、云安全和安全运营平台。",
          "why": "谷歌披露两款 Gemini 模型的代码被黑客复制后，网络安全股连涨第二天。StoneX 下调了它的评级，但没挡住涨势。",
          "sources": [
            [
              "aktiencheck 标普 500 收盘分析",
              "https://aktiencheck.de/artikel/sp-500-analyse-des-tages-30-12-2026"
            ],
            [
              "finanzen.ch 纳指 100 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/schwache-performance-in-new-york-nasdaq-100-verliert-letztendlich-1036856906"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "NBIS",
          "name": "Nebius",
          "kind": "公司",
          "change": "-3.19%",
          "about": "总部在荷兰的 AI 云计算公司，自建数据中心、买英伟达 GPU，再把算力租给 AI 公司。",
          "why": "没有查到当天的新消息，是周二的延续。Cantor Fitzgerald 因为数据中心延误，把评级从增持降到中性；明年庞大的建设开支要靠融资，利率高时压力更大。",
          "sources": [
            [
              "MarketBeat：评级下调",
              "https://www.marketbeat.com/instant-alerts/price-nebius-group-nasdaq-nbis-stock-price-down-29-following-analyst-downgrade-2026-12-29/"
            ],
            [
              "Zacks",
              "https://www.zacks.com/stock/news/3052841/nebius-stock-fell-104-in-one-week-is-the-selloff-over-just-yet"
            ],
            [
              "finanzen.ch 纳指 100 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/schwache-performance-in-new-york-nasdaq-100-verliert-letztendlich-1036856906"
            ]
          ]
        },
        {
          "symbol": "LRCX",
          "name": "泛林集团 Lam Research",
          "kind": "公司",
          "change": "-2.97%",
          "about": "美国芯片设备公司，主要做刻蚀和薄膜沉积设备，存储芯片厂是大客户。",
          "why": "对华芯片出口法案即将生效，设备股继续承压，应用材料也跌 2.32%。泛林 9 月季度有 35% 的收入来自中国，还不清楚新限制会影响多少。当天没有查到公司自身的坏消息。",
          "sources": [
            [
              "24/7 Wall St.",
              "https://247wallst.com/investing/2026/12/30/tsmc-could-spend-85-billion-in-2027-and-chip-equipment-stocks-are-crashing-anyway/"
            ],
            [
              "钜亨网美股盘后",
              "https://news.cnyes.com/news/id/6709348"
            ],
            [
              "finanzen.ch 纳指 100 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/schwache-performance-in-new-york-nasdaq-100-verliert-letztendlich-1036856906"
            ]
          ]
        },
        {
          "symbol": "CEG",
          "name": "星座能源",
          "kind": "公司",
          "change": "-2.81%",
          "about": "美国最大的核电运营商，也是最大的无碳电力生产商，和微软等科技公司签长期供电合同。",
          "why": "没有查到公司自身的消息。公用事业是当天最弱的板块之一，跌约 1.3%；同样卖电给数据中心的 Vistra 盘中也跌约 3%。它周二刚涨 1.4%，涨幅全部吐回。",
          "sources": [
            [
              "TheStreet Pro 收盘整理",
              "https://pro.thestreet.com/stock-market-today/2026-12-30"
            ],
            [
              "Daily Political：Vistra 下跌",
              "https://www.dailypolitical.com/2026/12/30/vistra-nysevst-stock-falls-3-whats-next.html"
            ],
            [
              "finanzen.ch 纳指 100 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/schwache-performance-in-new-york-nasdaq-100-verliert-letztendlich-1036856906"
            ]
          ]
        },
        {
          "symbol": "KHC",
          "name": "卡夫亨氏 Kraft Heinz",
          "kind": "公司",
          "change": "-2.68%",
          "about": "美国大型食品公司，有亨氏番茄酱、卡夫奶酪和通心粉等品牌。",
          "why": "没有查到当天的公司消息。它近几周一直走弱，市场在怀疑它接近 7% 的高股息能不能维持；十年期国债收益率超过 5%，高股息股票也没那么吸引人。",
          "sources": [
            [
              "24/7 Wall St.",
              "https://247wallst.com/investing/2026/12/22/retirees-chasing-kraft-heinzs-6-9-yield-should-know-the-stock-has-lost-half-its-value-in-10-years/"
            ],
            [
              "finanzen.ch 纳指 100 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/schwache-performance-in-new-york-nasdaq-100-verliert-letztendlich-1036856906"
            ]
          ]
        },
        {
          "symbol": "CDNS",
          "name": "楷登电子 Cadence",
          "kind": "公司",
          "change": "-2.46%",
          "about": "美国芯片设计软件公司，芯片厂用它的工具设计和验证芯片，和新思科技是全球两强。",
          "why": "没有查到当天的新消息。对华芯片出口法案会限制芯片设计软件卖到中国，它 12 月 22 日曾因此大跌 13.9%，之后反弹很弱。英伟达当天同样跌 2.46%。",
          "sources": [
            [
              "The Inference",
              "https://theinference.org/article/cadence-s-worst-day-since-2008-priced-a-rule-commerce-has-not-written"
            ],
            [
              "钜亨网美股盘后",
              "https://news.cnyes.com/news/id/6709348"
            ],
            [
              "finanzen.ch 纳指 100 收盘",
              "https://www.finanzen.ch/nachrichten/aktien/schwache-performance-in-new-york-nasdaq-100-verliert-letztendlich-1036856906"
            ]
          ]
        }
      ]
    }
  ]
};
// 有往日记录的美股交易日，最新的在前。内容在 market-history.js，点开往日时才读取。
export const historyDays = ["2026-12-30","2026-12-29","2026-12-28","2026-12-24","2026-12-23","2026-12-22","2026-12-21","2026-12-18","2026-12-17","2026-12-16","2026-12-15","2026-12-14","2026-12-11","2026-12-10","2026-12-09","2026-12-08","2026-12-07","2026-12-04"];
