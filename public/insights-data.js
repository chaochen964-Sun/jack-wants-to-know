// 由 scripts/build-content.mjs 根据 content/ 生成，请勿直接修改。改 content/ 后运行 npm run content。
export const overview = {
  "asOf": "2026-12-15",
  "note": "每个美股交易日收盘后更新的快照，不是实时行情。数值来自公开报道，不同数据源可能有小差异；需要精确数字请点「核对」看原始来源。",
  "groups": [
    {
      "id": "equities",
      "title": "股市",
      "items": [
        {
          "name": "标普 500",
          "value": "6,893.46",
          "change": "−1.30%",
          "asOf": "2026-12-15",
          "why": "跌 91.12 点，11 个板块全线下跌：能源（约 −2.3%）、原材料、工业和金融领跌，科技只跌约 0.8%。11 月 PPI 总体环比 −0.1% 符合预期，但核心 PPI 环比 +0.4%、是预期的两倍，加上纽约联储主席威廉姆斯说明年可能还要加息，压住了股市；甲骨文财报大涨约 9.9% 是少数亮点。",
          "source": "Unusual Whales 收盘报道；investingLive 收盘外汇汇总",
          "url": "https://unusualwhales.com/news/stock-market-close-oracle-cloudflare-nvidia-low-2026-12-15"
        },
        {
          "name": "纳斯达克综合指数",
          "value": "23,106.43",
          "change": "−0.87%",
          "asOf": "2026-12-15",
          "why": "跌 202.32 点，今年以来转为下跌（约 −0.6%）。英伟达再跌约 3.6% 到 52 周新低（路透社报道它暂停向中国客户发运几款合规 AI 芯片）；甲骨文、Cloudflare、Datadog 和网络安全股大涨，抵消了一部分。纳指 100 跟踪基金 QQQ 跌 0.83%。",
          "source": "Vista Partners 每日收盘总结；Unusual Whales 收盘报道",
          "url": "https://vistapglobal.com/stock-market-today-december-15-2026-bearish-sp-500-falls-1-30-dow-sheds-786-points-as-hot-core-ppi-views-fuel-fed-hike-fears-ant-azn-eprx-kod-modd-net-orcl-ser-spcx-tsla/"
        },
        {
          "name": "道琼斯工业指数",
          "value": "47,713.51",
          "change": "−1.62%",
          "asOf": "2026-12-15",
          "why": "跌 786.04 点，连跌五天，今年以来也转为下跌（约 −0.7%）。能源、工业和金融股拖累最大，银行股继续创 52 周新低，美国运通跌约 3.5%。",
          "source": "The Company Chronicle 收盘报道",
          "url": "https://thecompanychronicle.com/story/stocks-close-dow-nasdaq-negative-for-2026-december-15-2026"
        },
        {
          "name": "费城半导体指数 SOX",
          "value": "约 8,886",
          "change": "约 −3.1%",
          "asOf": "2026-12-14",
          "why": "两党参议员要求商务部长卢特尼克撤销或暂停英伟达芯片卖给中国和东南亚中间商的出口许可，英伟达市值跌破 3 万亿美元；AMD、台积电、美光跌 2%–3%，德州仪器、Monolithic Power、微芯等模拟芯片股跌 4%–5%。",
          "source": "首尔经济日报（Seoul Economic Daily）",
          "url": "https://en.sedaily.com/world/2026/12/15/chip-index-tumbles-3-percent-as-nvidia-market-cap-slips"
        }
      ]
    },
    {
      "id": "rates",
      "title": "利率",
      "items": [
        {
          "name": "美国 10 年期国债收益率",
          "value": "约 4.84%",
          "change": "约 −2 个基点",
          "asOf": "2026-12-15",
          "why": "股市下跌带来避险买盘，收益率小幅回落；但核心 PPI 偏热、威廉姆斯说 2027 年可能需要进一步加息，市场押注 1 月再加息的概率仍约 85%。",
          "source": "investingLive 收盘外汇汇总；Vista Partners",
          "url": "https://investinglive.com/news/investinglive-americas-fx-news-wrap-15-dec-dow-and-nasdaq-erase-their-2026-gains/"
        }
      ]
    },
    {
      "id": "fx",
      "title": "汇率",
      "items": [
        {
          "name": "澳元兑美元 AUD/USD",
          "value": "约 0.6435",
          "change": "约 −0.3%",
          "asOf": "2026-12-15",
          "why": "澳洲 12 月综合 PMI 初值从 46.3 掉到 42.4，加上美元仍在 21 个月高点附近、美联储偏鹰，澳元继续在 13 个月低点附近徘徊。",
          "source": "investingLive 收盘外汇汇总",
          "url": "https://investinglive.com/news/investinglive-americas-fx-news-wrap-15-dec-dow-and-nasdaq-erase-their-2026-gains/"
        }
      ]
    },
    {
      "id": "commodities",
      "title": "大宗商品",
      "items": [
        {
          "name": "布伦特原油",
          "value": "约 83.2 美元/桶",
          "change": "约 −1.9%",
          "asOf": "2026-12-15",
          "why": "跌 1.61 美元收在 83.17 美元，市场对和平谈判的期待和需求担忧压过了航运风险。美国 WTI 原油收 76.08 美元，跌约 1.9%；能源股是当天跌得最多的板块。",
          "source": "GlobalEye24 油价收盘报道",
          "url": "https://globaleye24.com/news/oil-settles-lower-as-brent-drops-to-83-17-5565"
        },
        {
          "name": "黄金",
          "value": "约 3,706–3,726 美元/盎司",
          "change": "约 +1%",
          "asOf": "2026-12-15",
          "why": "股市下跌、避险需求回升，长端美债收益率回落，金价反弹约 1%；白银涨约 2%。",
          "source": "investingLive 收盘外汇汇总；Vista Partners",
          "url": "https://investinglive.com/news/investinglive-americas-fx-news-wrap-15-dec-dow-and-nasdaq-erase-their-2026-gains/"
        }
      ]
    },
    {
      "id": "crypto",
      "title": "加密货币",
      "items": [
        {
          "name": "比特币 BTC",
          "value": "约 45,300 美元",
          "change": "约 −1% 至 −2%",
          "asOf": "2026-12-15",
          "why": "一度跌到约 4.4 万美元、九天来最低，之后小幅回升。美联储偏鹰、年底税务亏损卖出，以及美国现货比特币 ETF 连续三天净流出（周一约 2.89 亿美元）是主要原因。",
          "source": "The Block 加密市场报道；investingLive",
          "url": "https://www.theblock.co/news/markets/2026-12-15-bitcoin-slides-44000-etf-outflows-455411"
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
      "why": "已公布：第二财季营收 221 亿美元、调整后每股收益 2.04 美元，都高于预期；云收入增 80% 到 143 亿美元，本季指引也高于预期，盘后股价涨约 3%–4%。",
      "source": "Unusual Whales 收盘报道",
      "url": "https://unusualwhales.com/news/stock-market-close-tech-slides-oracle-after-hours-2026-12-14",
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
      "why": "已公布：11 月 PPI 环比 −0.1%（汽油大跌 15.6%），符合预期，同比 5.7%；但核心 PPI 环比 +0.4%，是预期的两倍，加深明年继续加息的担心，当天标普 500 跌 1.30%。",
      "source": "investingLive 收盘外汇汇总",
      "url": "https://investinglive.com/news/investinglive-americas-fx-news-wrap-15-dec-dow-and-nasdaq-erase-their-2026-gains/",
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
      "why": "欧洲央行首席经济学家已为加息 25 个基点铺路，市场定价约 98%。欧美同时加息会推高全球债券收益率，压估值高的科技股。",
      "source": "MT Newswires 外汇早报（经 Bigdata.com）",
      "url": "https://app.bigdata.com/documents/0409746C909394C7A03B07716208F66C",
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
      "why": "就业市场和制造业的最新读数，影响对美联储明年加息次数的判断。",
      "source": "ZeroHedge 本周要事",
      "url": "https://www.zerohedge.com/markets/key-events-busy-week-ppi-retail-sales-pmis-oracle-and-central-banks-galore",
      "confirmed": true
    },
    {
      "date": "2026-12-17",
      "brisbane": "晚上（时间未公布）",
      "title": "英国央行议息",
      "kind": "利率",
      "why": "和欧洲央行同一天议息，全球主要央行同时偏紧会推高债券收益率。",
      "source": "Yardeni 本周经济日程",
      "url": "https://www.yardeniquicktakes.com/economic-week-ahead-december-14-18/",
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
      "date": "2026-12-18",
      "brisbane": "时间未公布（美东 12 月 17 日）",
      "title": "商务部长卢特尼克出席参议院银行委员会听证",
      "kind": "政策",
      "why": "两党参议员要求撤销或暂停英伟达芯片卖给中国和东南亚中间商的出口许可；路透社 12 月 15 日又报道英伟达暂停对华发运几款合规芯片，听证可能谈到芯片出口管制，影响英伟达和整个半导体板块。",
      "source": "首尔经济日报",
      "url": "https://en.sedaily.com/world/2026/12/15/chip-index-tumbles-3-percent-as-nvidia-market-cap-slips",
      "confirmed": true,
      "tickers": [
        "NVDA"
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
      "why": "美国中小企业薪资服务商，财报可以看出小企业招聘和用工情况。",
      "source": "Earnings Whispers 财报日程",
      "url": "https://www.earningswhispers.com/calweek/20261221",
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
      "why": "看加息和股市下跌后消费者信心有没有转弱，影响假日季和明年消费预期。",
      "source": "纽约联储经济数据日程",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html",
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
      "session": "2026-12-15",
      "sessionLabel": "美东周二收盘，即布里斯班周三早上（澳股是周二澳交所收盘）",
      "threshold": 3.5,
      "summary": "AI 分析：自选名单里这天有 11 只涨超 3.5%、16 只跌超 3.5%，主要是四条线。一是甲骨文财报带动 AI 云和软件：甲骨文大涨近 10%，Cloudflare 签下 86 亿美元 AI 大单涨 10%，CoreWeave、Equinix 也走强。二是网络安全股反弹（Okta、SentinelOne）。三是半导体和存储走弱：英伟达暂停对华发运部分芯片再创新低，SK 海力士、闪迪在美光财报前回落。四是比特币跌到约 4.5 万美元，两倍做多比特币 ETF 大跌、做空 ETF 大涨。另外 Anthropic 获华尔街密集首次覆盖「买入」创新高，而多只小盘成长股（Serve、小马智行、SoundHound 等）在加息预期下继续下跌。",
      "source": "每日看盘收盘价（Yahoo Finance）；原因见每只股票的来源",
      "url": "https://unusualwhales.com/news/stock-market-close-oracle-cloudflare-nvidia-low-2026-12-15",
      "gainers": [
        {
          "symbol": "NET",
          "name": "Cloudflare",
          "kind": "公司",
          "change": "+10.27%",
          "about": "网络安全和内容分发（CDN）公司，也在做边缘计算和 AI 推理服务。",
          "why": "宣布和一家没有透露名字的美国 AI 公司签下七年、超过 86 亿美元的合同，是公司史上最大单，平均每年合同额超过 12 亿美元，并上调第四季度和全年指引；多家券商上调目标价，但也有人提醒客户集中和前期资本开支约 23 亿美元。",
          "sources": [
            [
              "Invezz",
              "https://invezz.com/news/2026/12/15/cloudflare-stock-jumps-6-as-8-6b-ai-deal-wins-wall-street-support/"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-oracle-cloudflare-nvidia-low-2026-12-15"
            ]
          ]
        },
        {
          "symbol": "ORCL",
          "name": "甲骨文",
          "kind": "公司",
          "change": "+9.86%",
          "about": "美国企业软件和数据库巨头，近年大举建设 AI 云数据中心（OCI）。",
          "why": "第二财季营收增 38% 到 220.9 亿美元、调整后每股收益 2.04 美元，都高于预期，云基础设施收入大增 146%；但自由现金流约 −244 亿美元、负债约 1,350 亿美元，AI 融资压力仍在。",
          "sources": [
            [
              "Vista Partners 每日收盘总结",
              "https://vistapglobal.com/stock-market-today-december-15-2026-bearish-sp-500-falls-1-30-dow-sheds-786-points-as-hot-core-ppi-views-fuel-fed-hike-fears-ant-azn-eprx-kod-modd-net-orcl-ser-spcx-tsla/"
            ]
          ]
        },
        {
          "symbol": "OKTA",
          "name": "Okta",
          "kind": "公司",
          "change": "+5.20%",
          "about": "身份认证和访问管理软件公司，帮企业管理登录和权限。",
          "why": "没有查到公司自身的消息。网络安全股整体走强，Zscaler、Rubrik、Tenable 一起上涨。",
          "sources": [
            [
              "Seeking Alpha",
              "https://seekingalpha.com/news/4682870-okta-climbs-6-percent-as-cybersecurity-peers-trade-higher"
            ]
          ]
        },
        {
          "symbol": "S",
          "name": "SentinelOne",
          "kind": "公司",
          "change": "+4.95%",
          "about": "用 AI 做终端安全防护的网络安全公司，和 CrowdStrike 竞争。",
          "why": "没有查到公司自身的消息，跟着当天网络安全板块一起上涨。",
          "sources": [
            [
              "Seeking Alpha（网络安全股走强）",
              "https://seekingalpha.com/news/4682870-okta-climbs-6-percent-as-cybersecurity-peers-trade-higher"
            ],
            [
              "Yahoo Finance 收盘价",
              "https://finance.yahoo.com/quote/S/"
            ]
          ]
        },
        {
          "symbol": "ANT",
          "name": "Anthropic",
          "kind": "公司",
          "change": "+4.88%",
          "about": "开发 Claude 大模型的 AI 公司，今年在美股上市。",
          "why": "上市后静默期结束，约 20 家投行首次覆盖，多数给「买入」，摩根士丹利列为首选、目标价 175 美元，股价创新高；同一天约 3.03 亿股解禁可以卖出，但买盘压过了抛压。报道提醒 20 家里 17 家是承销商。",
          "sources": [
            [
              "24/7 Wall St.",
              "https://247wallst.com/investing/2026/12/15/anthropic-has-got-stock-thats-for-sale-out-the-wazoo-says-jim-cramer-anthropic-just-rose-5-as-303-million-shares-unlock/"
            ]
          ]
        },
        {
          "symbol": "IONQ",
          "name": "IonQ",
          "kind": "公司",
          "change": "+4.79%",
          "about": "离子阱量子计算机公司，也做量子网络。",
          "why": "没有查到公司自身的消息。量子计算股整体反弹，Rigetti、D-Wave 一起上涨。",
          "sources": [
            [
              "24/7 Wall St.",
              "https://247wallst.com/investing/2026/12/15/ionq-gains-6-alongside-rigetti-but-is-still-down-33-this-year-what-will-it-take-to-get-ionq-stock-back-to-45/"
            ]
          ]
        },
        {
          "symbol": "GMG",
          "name": "古德曼",
          "kind": "公司",
          "change": "+4.73%",
          "about": "澳洲最大的工业地产集团，开发和管理物流仓库，正在大举转型建设数据中心。",
          "why": "没有查到公司自身的消息。可能跟随数据中心题材和澳股地产板块回升（这是 AI 推断）。",
          "sources": [
            [
              "澳交所 GMG 页面",
              "https://www.asx.com.au/markets/company/GMG"
            ]
          ]
        },
        {
          "symbol": "SBIT",
          "name": "两倍做空比特币 ETF",
          "kind": "基金",
          "change": "+4.61%",
          "about": "ProShares 的两倍做空比特币 ETF，比特币每天跌 1%，它大约涨 2%。",
          "why": "比特币一度跌到约 4.4 万美元、九天来最低，做空 ETF 上涨。",
          "sources": [
            [
              "The Block",
              "https://www.theblock.co/news/markets/2026-12-15-bitcoin-slides-44000-etf-outflows-455411"
            ]
          ]
        },
        {
          "symbol": "CRWV",
          "name": "CoreWeave",
          "kind": "公司",
          "change": "+4.27%",
          "about": "出租英伟达 GPU 算力的「新云」公司。",
          "why": "New Street 首次覆盖给「买入」、目标价 75 美元，公司新签 43 亿美元延迟提款贷款缓解融资担心；甲骨文财报也提振了 AI 云板块。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9257706/coreweave-stocks-rise-48-after-new-street-starts-coverage-with-buy-75-target"
            ],
            [
              "GuruFocus（贷款）",
              "https://www.gurufocus.com/news/9257856/coreweave-crwv-rebounds-6-on-43b-delayed-draw-term-loan-facility"
            ]
          ]
        },
        {
          "symbol": "EQIX",
          "name": "Equinix",
          "kind": "公司",
          "change": "+4.27%",
          "about": "全球最大的数据中心房地产信托之一，出租机房、电力和网络互联。",
          "why": "巴克莱上调评级到「增持」、目标价 1,164 美元，加上甲骨文财报提振数据中心需求预期。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9257851/why-equinix-eqix-stock-is-up-today-barclays-upgrade-to-overweight"
            ]
          ]
        },
        {
          "symbol": "ETHD",
          "name": "两倍做空以太坊 ETF",
          "kind": "基金",
          "change": "+3.89%",
          "about": "ProShares 的两倍做空以太坊 ETF，以太坊每天跌 1%，它大约涨 2%。",
          "why": "以太坊跟着比特币下跌，一度跌到约 1,370 美元，做空 ETF 上涨。",
          "sources": [
            [
              "The Block",
              "https://www.theblock.co/news/markets/2026-12-15-bitcoin-slides-44000-etf-outflows-455411"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "SERV",
          "name": "Serve 机器人",
          "kind": "公司",
          "change": "−9.62%",
          "about": "做人行道送餐机器人的公司，和 Uber Eats 合作。",
          "why": "没有查到公司自身的消息。小盘成长股在加息预期下继续承压，罗素 2000 小盘股指数跌约 1.3%。",
          "sources": [
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-oracle-cloudflare-nvidia-low-2026-12-15"
            ],
            [
              "Yahoo Finance 收盘价",
              "https://finance.yahoo.com/quote/SERV/"
            ]
          ]
        },
        {
          "symbol": "PONY",
          "name": "小马智行",
          "kind": "公司",
          "change": "−7.67%",
          "about": "中国自动驾驶公司，在中国一线城市运营无人驾驶出租车，在美股上市。",
          "why": "没有查到公司自身的消息。股价跌到约 2.8 美元、52 周新低，此前巴克莱把目标价从 10 美元降到 4 美元。",
          "sources": [
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-pony-ai-nasdaq-pony-shares-down-58-time-to-sell-2026-12-15/"
            ]
          ]
        },
        {
          "symbol": "SKHY",
          "name": "SK 海力士",
          "kind": "公司",
          "change": "−5.38%",
          "about": "韩国第二大存储芯片公司，英伟达 AI 芯片用的高带宽内存（HBM）主要供应商。",
          "why": "在韩国股市跌超 5%：市场担心 AI 融资放缓，甲骨文财报没能打消；公司 20 万亿韩元的回购结束，少了主要买盘，外资连续七天卖出韩股。美光周四公布财报。",
          "sources": [
            [
              "Invezz",
              "https://invezz.com/en-ae/news/2026/12/15/samsung-falls-3percent-sk-hynix-sinks-6percent-is-the-ai-stock-rout-getting-worse/"
            ]
          ]
        },
        {
          "symbol": "BITX",
          "name": "两倍做多比特币 ETF",
          "kind": "基金",
          "change": "−5.05%",
          "about": "Volatility Shares 的两倍做多比特币 ETF，比特币每天涨跌 1%，它大约涨跌 2%。",
          "why": "比特币一度跌到约 4.4 万美元，美联储偏鹰、年底税务卖出、现货比特币 ETF 连续三天净流出。",
          "sources": [
            [
              "The Block",
              "https://www.theblock.co/news/markets/2026-12-15-bitcoin-slides-44000-etf-outflows-455411"
            ]
          ]
        },
        {
          "symbol": "UUUU",
          "name": "Energy Fuels",
          "kind": "公司",
          "change": "−4.95%",
          "about": "美国铀矿和稀土生产商。",
          "why": "没有查到公司自身的消息。小盘资源股和成长股在大盘下跌、能源和原材料领跌的一天一起走弱。",
          "sources": [
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-oracle-cloudflare-nvidia-low-2026-12-15"
            ],
            [
              "Yahoo Finance 收盘价",
              "https://finance.yahoo.com/quote/UUUU/"
            ]
          ]
        },
        {
          "symbol": "SNDK",
          "name": "闪迪",
          "kind": "公司",
          "change": "−4.58%",
          "about": "美国闪存和固态硬盘公司。",
          "why": "没有查到公司自身的消息。存储板块在美光周四财报前回落，SK 海力士跌约 5%。",
          "sources": [
            [
              "Invezz（存储股）",
              "https://invezz.com/en-ae/news/2026/12/15/samsung-falls-3percent-sk-hynix-sinks-6percent-is-the-ai-stock-rout-getting-worse/"
            ]
          ]
        },
        {
          "symbol": "BITU",
          "name": "两倍做多比特币 ETF（ProShares）",
          "kind": "基金",
          "change": "−4.46%",
          "about": "ProShares 的两倍做多比特币 ETF。",
          "why": "比特币下跌，原因同上：美联储偏鹰、年底税务卖出、现货 ETF 资金流出。",
          "sources": [
            [
              "The Block",
              "https://www.theblock.co/news/markets/2026-12-15-bitcoin-slides-44000-etf-outflows-455411"
            ]
          ]
        },
        {
          "symbol": "UBER",
          "name": "优步",
          "kind": "公司",
          "change": "−4.35%",
          "about": "全球最大的网约车和外卖平台。",
          "why": "跌到 52 周新低：有报道称特斯拉 Cybercab 无人出租车在奥斯汀高峰时段比优步便宜近七成，市场担心无人驾驶冲击它的生意。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9257737/why-uber-uber-stock-is-down-today-tesla-cybercab-pricing-concerns"
            ]
          ]
        },
        {
          "symbol": "TOST",
          "name": "Toast",
          "kind": "公司",
          "change": "−4.28%",
          "about": "给餐厅提供收银、支付和管理系统的软件公司。",
          "why": "美联储加息、明年可能再加两次，对成长股压力大；董事 Mark Hawkins 申报卖出约 140 万美元股票，过去一年内部人只卖不买。",
          "sources": [
            [
              "Investing.com",
              "https://www.investing.com/news/stock-market-news/why-is-toast-stock-sliding-today-93CH-5087860"
            ]
          ]
        },
        {
          "symbol": "INDI",
          "name": "indie 半导体",
          "kind": "公司",
          "change": "−4.11%",
          "about": "做汽车芯片（雷达、摄像头和驾驶辅助）的半导体公司。",
          "why": "没有查到公司自身的消息。小盘芯片股跟着当天半导体板块和小盘股走弱。",
          "sources": [
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-oracle-cloudflare-nvidia-low-2026-12-15"
            ],
            [
              "Yahoo Finance 收盘价",
              "https://finance.yahoo.com/quote/INDI/"
            ]
          ]
        },
        {
          "symbol": "SOUN",
          "name": "SoundHound",
          "kind": "公司",
          "change": "−4.07%",
          "about": "语音 AI 公司，给汽车、餐厅点餐和客服提供语音助手。",
          "why": "没有查到公司自身的消息，盘中跌到 52 周新低，此前多家分析师下调目标价。",
          "sources": [
            [
              "MarketBeat",
              "https://www.marketbeat.com/instant-alerts/price-soundhound-ai-nasdaq-soun-reaches-new-12-month-low-whats-next-2026-12-15/"
            ]
          ]
        },
        {
          "symbol": "LUNR",
          "name": "Intuitive Machines",
          "kind": "公司",
          "change": "−3.97%",
          "about": "美国商业航天公司，做月球着陆器和太空数据服务。",
          "why": "没有查到公司自身的消息。小盘成长股和航天股在大盘下跌时一起走弱。",
          "sources": [
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-oracle-cloudflare-nvidia-low-2026-12-15"
            ],
            [
              "Yahoo Finance 收盘价",
              "https://finance.yahoo.com/quote/LUNR/"
            ]
          ]
        },
        {
          "symbol": "DJT",
          "name": "特朗普媒体",
          "kind": "公司",
          "change": "−3.93%",
          "about": "特朗普媒体科技集团，运营 Truth Social，也持有大量比特币。",
          "why": "没有查到公司自身的消息。它和加密股走势接近，比特币下跌时一起走弱（周一也跟着加密股跌约 4%）。",
          "sources": [
            [
              "TechFlow 美股收盘回顾",
              "https://www.techflowpost.com/en-US/article/36181/us-stocks-dec-15-indexes-fall-over-1pct-nvidia-18-month-low-oracle-beats"
            ],
            [
              "The Block",
              "https://www.theblock.co/news/markets/2026-12-15-bitcoin-slides-44000-etf-outflows-455411"
            ]
          ]
        },
        {
          "symbol": "IBKR",
          "name": "盈透证券",
          "kind": "公司",
          "change": "−3.63%",
          "about": "美国大型网上券商，服务全球主动交易的个人和机构客户。",
          "why": "没有查到公司自身的消息。金融股继续下跌，银行和信用卡股创 52 周新低，2 年和 10 年期美债利差收窄。",
          "sources": [
            [
              "Unusual Whales（金融股）",
              "https://unusualwhales.com/news/financials-lead-52-week-closing-lows-wells-fargo-citigroup-american-express-2026-12-15"
            ]
          ]
        },
        {
          "symbol": "NVDA",
          "name": "英伟达",
          "kind": "公司",
          "change": "−3.56%",
          "about": "全球最大的 AI 芯片公司，GPU 是 AI 数据中心的核心。",
          "why": "路透社报道它暂停向中国客户发运几款合规 AI 芯片（L20、RTX Pro 6000D 等）；另有报道说它给亚马逊最长一年、Meta 90 天的付款期，加深市场对 AI 融资的担心，股价跌到 119 美元左右、52 周新低。",
          "sources": [
            [
              "TradingView（GuruFocus）",
              "https://www.tradingview.com/news/gurufocus:e6037e508094b:0-nvidia-stocks-fall-2-69-after-reuters-reports-halt-to-china-compliant-ai-chip-shipments/"
            ],
            [
              "FinancialMarkets.com",
              "https://www.financialmarkets.com/article/nvidia-hit-a-52-week-low-on-a-day-chip-stocks-rose"
            ]
          ]
        },
        {
          "symbol": "AXP",
          "name": "美国运通",
          "kind": "公司",
          "change": "−3.51%",
          "about": "美国信用卡和支付公司，以高端信用卡和商户网络为主。",
          "why": "没有查到公司自身的消息。金融股继续下跌，美国运通、花旗、第一资本等创 52 周新低；市场担心收益率曲线变平和加息影响消费信贷。",
          "sources": [
            [
              "Unusual Whales（金融股）",
              "https://unusualwhales.com/news/financials-lead-52-week-closing-lows-wells-fargo-citigroup-american-express-2026-12-15"
            ]
          ]
        }
      ]
    },
    {
      "id": "us",
      "title": "美股 · 标普 500",
      "universe": "标普 500 成分股",
      "session": "2026-12-15",
      "sessionLabel": "美东周二收盘，即布里斯班周三早上",
      "index": "标普 500 当天 −1.30%",
      "summary": "AI 分析：标普 500 跌 1.30%，11 个板块全线下跌，能源、原材料、工业和金融领跌，核心 PPI 偏热和美联储明年继续加息的说法压住了大盘。半导体与 AI 板块明显分化：英伟达因暂停对华发运几款合规芯片、给大客户放长账期等消息再创 52 周新低，存储股（闪迪、SK 海力士）在美光周四财报前继续回落；但甲骨文云基础设施收入增 146%、大涨约 9.9%，带动数据中心（Equinix、Digital Realty）、软件（Datadog）和网络安全股走强，说明资金在 AI 链条里从芯片转向云和软件。跌幅榜多是公司或行业消息：汽配股受美印贸易协定和需求数据拖累，辉瑞 2027 年指引低于预期。（涨跌幅为收盘数据，用 Alpha Vantage 逐只核对；当天没有拿到完整的成分股收盘排名，名次可能与其他数据源略有不同。）",
      "source": "Unusual Whales 收盘报道；Alpha Vantage 收盘行情核对",
      "url": "https://unusualwhales.com/news/stock-market-close-oracle-cloudflare-nvidia-low-2026-12-15",
      "gainers": [
        {
          "symbol": "ORCL",
          "name": "甲骨文",
          "kind": "公司",
          "change": "+9.86%",
          "about": "美国企业软件和数据库巨头，近年大举建设 AI 云数据中心（OCI），给 OpenAI 等客户出租算力。",
          "why": "周一盘后公布第二财季：营收增 38% 到 220.9 亿美元，调整后每股收益 2.04 美元（预期 1.89），云基础设施收入大增 146%，股价大涨领涨标普 500。但资本开支 308 亿美元、自由现金流约 −244 亿美元、负债约 1,350 亿美元，AI 融资压力仍是市场担心的地方。",
          "sources": [
            [
              "Vista Partners 每日收盘总结",
              "https://vistapglobal.com/stock-market-today-december-15-2026-bearish-sp-500-falls-1-30-dow-sheds-786-points-as-hot-core-ppi-views-fuel-fed-hike-fears-ant-azn-eprx-kod-modd-net-orcl-ser-spcx-tsla/"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-oracle-cloudflare-nvidia-low-2026-12-15"
            ]
          ]
        },
        {
          "symbol": "DDOG",
          "name": "Datadog",
          "kind": "公司",
          "change": "+6.27%",
          "about": "云端监控和可观测性软件公司，帮企业监控服务器、应用和 AI 模型的运行情况。",
          "why": "没有查到公司自身的消息（当天只有两位高管提交了计划卖股的通知）。软件和云基础设施股连续第二天反弹，加上网络安全股走强，Datadog 跟着大涨。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9257701/datadog-stocks-jump-595-as-software-rebound-extends-into-a-second-day"
            ],
            [
              "Alpha Vantage 收盘行情",
              "https://www.alphavantage.co/"
            ]
          ]
        },
        {
          "symbol": "OKTA",
          "name": "Okta",
          "kind": "公司",
          "change": "+5.20%",
          "about": "身份认证和访问管理软件公司，帮企业管理员工和客户的登录与权限。",
          "why": "没有查到公司自身的消息。网络安全股整体走强，Zscaler、Rubrik、Tenable 等同行一起上涨；近期多起企业被黑事件让市场看好安全支出。",
          "sources": [
            [
              "Seeking Alpha",
              "https://seekingalpha.com/news/4682870-okta-climbs-6-percent-as-cybersecurity-peers-trade-higher"
            ],
            [
              "Alpha Vantage 收盘行情",
              "https://www.alphavantage.co/"
            ]
          ]
        },
        {
          "symbol": "FLEX",
          "name": "伟创力",
          "kind": "公司",
          "change": "+4.39%",
          "about": "大型电子代工和供应链制造公司，也为 AI 数据中心生产电源、液冷和机架设备。",
          "why": "没有查到公司自身的消息。当天甲骨文云收入大增，市场重新看好 AI 数据中心硬件供应链，伟创力这类数据中心设备供应商跟着走强（这是 AI 根据板块走势的推断）。",
          "sources": [
            [
              "Alpha Vantage 收盘行情",
              "https://www.alphavantage.co/"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-oracle-cloudflare-nvidia-low-2026-12-15"
            ]
          ]
        },
        {
          "symbol": "EQIX",
          "name": "Equinix",
          "kind": "公司",
          "change": "+4.27%",
          "about": "全球最大的数据中心房地产信托（REIT）之一，向云厂商和企业出租机房、电力和网络互联。",
          "why": "巴克莱把评级从「持平」上调到「增持」、目标价调到 1,164 美元，同时上调同行 Digital Realty；加上甲骨文财报提振 AI 数据中心需求预期。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9257851/why-equinix-eqix-stock-is-up-today-barclays-upgrade-to-overweight"
            ],
            [
              "Alpha Vantage 收盘行情",
              "https://www.alphavantage.co/"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "AZO",
          "name": "AutoZone",
          "kind": "公司",
          "change": "−5.70%",
          "about": "美国最大的汽车零配件零售连锁店，卖给自己修车的车主和修车厂。",
          "why": "汽配零售股集体下跌：美国和印度的临时贸易协定给印度汽配零件优惠关税配额，可能加剧竞争；加拿大 10 月汽配批发销售跌 4.7%。AutoZone 本月初财报对专业修车厂业务利润率的担忧也还在。",
          "sources": [
            [
              "Finexus",
              "https://api.finexus.net/api/news/earnings/138291/html"
            ],
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9257837/standard-motor-products-smp-stock-falls-44-today-along-with-auto-parts-peers"
            ],
            [
              "Alpha Vantage 收盘行情",
              "https://www.alphavantage.co/"
            ]
          ]
        },
        {
          "symbol": "JKHY",
          "name": "Jack Henry",
          "kind": "公司",
          "change": "−5.36%",
          "about": "给美国社区银行和信用合作社提供核心银行系统和支付软件的公司。",
          "why": "巴克莱把评级从「增持」下调到「持平」，目标价从 190 美元降到 155 美元，理由是小型金融机构面临的网络安全风险上升、风险回报不再吸引；公司基本面没有变差。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9257608/jack-henry-stocks-fall-404-after-barclays-downgrade-on-community-bank-cyber-risks"
            ],
            [
              "Alpha Vantage 收盘行情",
              "https://www.alphavantage.co/"
            ]
          ]
        },
        {
          "symbol": "ULTA",
          "name": "Ulta Beauty",
          "kind": "公司",
          "change": "−5.12%",
          "about": "美国最大的美妆零售连锁店，卖化妆品、护肤品和提供美发服务。",
          "why": "没有查到明确的公司坏消息。报道提到前期涨幅后的获利了结、内部人卖股申报和偏弱的大盘；专业零售股连续第二天走弱。",
          "sources": [
            [
              "Quiver Quant",
              "https://www.quiverquant.com/news/Ulta+Beauty+slips+as+investors+digest+recent+gains,+insider+sale+filing,+and+a+weaker+market+backdrop"
            ],
            [
              "Alpha Vantage 收盘行情",
              "https://www.alphavantage.co/"
            ]
          ]
        },
        {
          "symbol": "EXPE",
          "name": "Expedia",
          "kind": "公司",
          "change": "−4.93%",
          "about": "美国大型在线旅游平台，旗下有 Expedia、Hotels.com、Vrbo 等。",
          "why": "杰富瑞（Jefferies）把评级下调到「持有」，报道还提到假日季预订增长放慢，卖压延续到第二天。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9257713/expedia-stocks-fall-451-as-selling-extends-after-jefferies-downgrade-to-hold"
            ],
            [
              "Alpha Vantage 收盘行情",
              "https://www.alphavantage.co/"
            ]
          ]
        },
        {
          "symbol": "PFE",
          "name": "辉瑞",
          "kind": "公司",
          "change": "−4.90%",
          "about": "美国大型制药公司，产品包括抗癌药、疫苗和心血管药物。",
          "why": "公布的 2027 年营收和利润指引低于华尔街预期，主要因为多款重磅药专利到期，预计带来约 50 亿美元的收入损失。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9257358/why-is-pfizer-pfe-stock-down-today-2027-outlook-below-estimates"
            ],
            [
              "Alpha Vantage 收盘行情",
              "https://www.alphavantage.co/"
            ]
          ]
        }
      ]
    },
    {
      "id": "ndx",
      "title": "美股 · 纳斯达克 100",
      "universe": "纳斯达克 100 成分股",
      "session": "2026-12-15",
      "sessionLabel": "美东周二收盘，即布里斯班周三早上",
      "index": "纳斯达克 100 当天约 −0.8%（QQQ 收跌 0.83%）",
      "summary": "AI 分析：纳指 100 约跌 0.8%，比标普和道指抗跌，因为甲骨文财报把资金带回 AI 云和软件：Datadog、CoreWeave、Arm 和 Shopify 上涨，核电股 Constellation 也因 AI 用电需求获上调目标价。半导体内部分化：英伟达再跌约 3.6% 到 52 周新低（暂停对华发运部分芯片、给大客户放长账期），闪迪等存储股在美光周四财报前回落，而 AMD、Arm 小涨。跌幅榜还有汽配（O'Reilly）、受 AI 冲击担忧的软件和资讯股（汤森路透、Autodesk），以及跟着比特币下跌的 Strategy。（涨跌幅为收盘数据，用 Yahoo Finance 和 Alpha Vantage 收盘行情逐只核对；Slickcharts 名单只作候选参考。）",
      "source": "Slickcharts 纳指 100 涨跌榜（候选）；Alpha Vantage 与 Yahoo Finance 收盘行情核对",
      "url": "https://www.slickcharts.com/nasdaq100/gainers",
      "gainers": [
        {
          "symbol": "DDOG",
          "name": "Datadog",
          "kind": "公司",
          "change": "+6.27%",
          "about": "云端监控和可观测性软件公司，帮企业监控服务器、应用和 AI 模型的运行情况。",
          "why": "没有查到公司自身的消息。软件和云基础设施股连续第二天反弹，网络安全股也走强，Datadog 是纳指 100 涨得最多的。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9257701/datadog-stocks-jump-595-as-software-rebound-extends-into-a-second-day"
            ],
            [
              "Alpha Vantage 收盘行情",
              "https://www.alphavantage.co/"
            ]
          ]
        },
        {
          "symbol": "CRWV",
          "name": "CoreWeave",
          "kind": "公司",
          "change": "+4.27%",
          "about": "专门出租英伟达 GPU 算力的「新云」公司，客户包括微软、OpenAI 等。",
          "why": "研究机构 New Street 首次覆盖给「买入」、目标价 75 美元；公司还新签了 43 亿美元的延迟提款定期贷款，缓解市场对它融资的担心；甲骨文财报也提振了 AI 云板块。",
          "sources": [
            [
              "GuruFocus（New Street 首次覆盖）",
              "https://www.gurufocus.com/news/9257706/coreweave-stocks-rise-48-after-new-street-starts-coverage-with-buy-75-target"
            ],
            [
              "GuruFocus（贷款）",
              "https://www.gurufocus.com/news/9257856/coreweave-crwv-rebounds-6-on-43b-delayed-draw-term-loan-facility"
            ]
          ]
        },
        {
          "symbol": "ARM",
          "name": "Arm",
          "kind": "公司",
          "change": "+2.99%",
          "about": "英国芯片架构设计公司，手机和越来越多数据中心 CPU 都用它的架构，按授权和版税收费。",
          "why": "甲骨文云基础设施收入大增 146%，甲骨文是 Arm 架构服务器芯片的客户，市场把它看成 Arm 数据中心业务的利好；William Blair 也重申「跑赢大盘」评级。盘中一度涨约 7%，收盘涨幅收窄。",
          "sources": [
            [
              "MyAllies News",
              "https://news.apps.myallies.com/article/656053/arm-holdings-shares-rise-following-oracle-cloud-growth-and-william-blair"
            ],
            [
              "Yahoo Finance 收盘价（每日看盘）",
              "https://finance.yahoo.com/quote/ARM/"
            ]
          ]
        },
        {
          "symbol": "CEG",
          "name": "Constellation Energy",
          "kind": "公司",
          "change": "+2.79%",
          "about": "美国最大的核电运营商，向科技公司长期供电给 AI 数据中心。",
          "why": "摩根士丹利维持「增持」，把目标价从 393 美元上调到 400 美元，其他发电股也上涨；盘中一度涨约 5%。",
          "sources": [
            [
              "GuruFocus",
              "https://www.gurufocus.com/news/9257771/why-is-constellation-energy-ceg-stock-up-today-morgan-stanley-raises-target-to-400"
            ],
            [
              "Yahoo Finance 收盘价（每日看盘）",
              "https://finance.yahoo.com/quote/CEG/"
            ]
          ]
        },
        {
          "symbol": "SHOP",
          "name": "Shopify",
          "kind": "公司",
          "change": "+2.61%",
          "about": "加拿大电商平台公司，帮商家开网店、收款和管理库存。",
          "why": "没有查到公司自身的消息，跟着当天软件股的反弹上涨。",
          "sources": [
            [
              "Alpha Vantage 收盘行情",
              "https://www.alphavantage.co/"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-oracle-cloudflare-nvidia-low-2026-12-15"
            ]
          ]
        }
      ],
      "losers": [
        {
          "symbol": "ORLY",
          "name": "O'Reilly 汽配",
          "kind": "公司",
          "change": "−4.60%",
          "about": "美国第二大汽车零配件零售连锁店，顾客是车主和修车厂。",
          "why": "美国和印度的临时贸易协定给印度汽配零件优惠关税配额，可能加剧竞争、压缩利润；加拿大 10 月汽配批发销售跌 4.7%、Stellantis 宣布减产，汽配股集体下跌。",
          "sources": [
            [
              "Finexus",
              "https://api.finexus.net/api/news/earnings/138291/html"
            ],
            [
              "Alpha Vantage 收盘行情",
              "https://www.alphavantage.co/"
            ]
          ]
        },
        {
          "symbol": "SNDK",
          "name": "闪迪",
          "kind": "公司",
          "change": "−4.58%",
          "about": "美国闪存和固态硬盘（NAND）公司，从西部数据分拆上市。",
          "why": "没有查到公司自身的消息。存储板块在美光周四公布财报前回落，SK 海力士跌约 5%，市场担心 AI 融资放缓会影响内存需求。",
          "sources": [
            [
              "Invezz（存储股）",
              "https://invezz.com/en-ae/news/2026/12/15/samsung-falls-3percent-sk-hynix-sinks-6percent-is-the-ai-stock-rout-getting-worse/"
            ],
            [
              "Alpha Vantage 收盘行情",
              "https://www.alphavantage.co/"
            ]
          ]
        },
        {
          "symbol": "TRI",
          "name": "汤森路透",
          "kind": "公司",
          "change": "−4.28%",
          "about": "加拿大资讯公司，提供法律、税务、会计专业数据库和路透社新闻。",
          "why": "没有查到公司自身的消息。近期市场担心 AI 工具冲击专业资讯和软件公司的生意，这类股票当天走弱。",
          "sources": [
            [
              "Alpha Vantage 收盘行情",
              "https://www.alphavantage.co/"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-oracle-cloudflare-nvidia-low-2026-12-15"
            ]
          ]
        },
        {
          "symbol": "ADSK",
          "name": "Autodesk",
          "kind": "公司",
          "change": "−3.95%",
          "about": "设计软件公司，产品有 AutoCAD、Revit 等，用于建筑、工程和制造设计。",
          "why": "没有查到公司自身的消息。和汤森路透一样属于担心被 AI 冲击的软件股，当天回落。",
          "sources": [
            [
              "Alpha Vantage 收盘行情",
              "https://www.alphavantage.co/"
            ],
            [
              "Unusual Whales 收盘报道",
              "https://unusualwhales.com/news/stock-market-close-oracle-cloudflare-nvidia-low-2026-12-15"
            ]
          ]
        },
        {
          "symbol": "MSTR",
          "name": "Strategy",
          "kind": "公司",
          "change": "−3.88%",
          "about": "原名 MicroStrategy，用发债和发股买比特币的公司，持有约 85 万枚比特币，股价跟比特币高度相关。",
          "why": "比特币一度跌到约 4.4 万美元、九天来最低，美国现货比特币 ETF 连续三天净流出，Strategy 跟着下跌。",
          "sources": [
            [
              "The Block",
              "https://www.theblock.co/news/markets/2026-12-15-bitcoin-slides-44000-etf-outflows-455411"
            ],
            [
              "Alpha Vantage 收盘行情",
              "https://www.alphavantage.co/"
            ]
          ]
        }
      ]
    }
  ]
};
// 有往日记录的美股交易日，最新的在前。内容在 market-history.js，点开往日时才读取。
export const historyDays = ["2026-12-15","2026-12-14","2026-12-11","2026-12-10","2026-12-09","2026-12-08","2026-12-07","2026-12-04"];
