/* 本站原创课程。教学算例与行情服务完全独立。 */
const investor = "https://www.investor.gov/introduction-investing/";
const bulletin =
  investor +
  "general-resources/news-alerts/alerts-bulletins/investor-bulletins";
const glossary = investor + "investing-basics/glossary/";
const ms = "https://moneysmart.gov.au/";
export const academySources = {
  shares: [
    "Investor.gov · 股票所有权",
    investor + "investing-basics/investment-products/stocks",
  ],
  etf: [
    "ASIC Moneysmart · ETF",
    ms + "managed-funds-and-etfs/exchange-traded-funds-etfs",
  ],
  cap: ["Investor.gov · 市值", glossary + "market-capitalization"],
  order: ["Investor.gov · 订单类型", bulletin + "-14"],
  asxHours: [
    "ASX · 悉尼交易时段",
    "https://www.asx.com.au/markets/market-resources/trading-hours-calendar/cash-market-trading-hours",
  ],
  nyHours: [
    "NYSE · 美股交易日与时段",
    "https://www.nyse.com/markets/hours-calendars",
  ],
  extended: ["Investor.gov · 延长时段交易", bulletin + "-42"],
  usSettle: [
    "Investor.gov · 美国 T+1",
    bulletin +
      "/new-t1-settlement-cycle-what-investors-need-know-investor-bulletin",
  ],
  auSettle: [
    "ASX · 澳洲交割周期",
    "https://www.asx.com.au/markets/clearing-and-settlement-services/t1-settlement-cycle",
  ],
  fees: [
    "ASIC Moneysmart · 交易费用",
    ms + "shares/how-to-buy-and-sell-shares",
  ],
  filings: [
    "Investor.gov · 如何阅读 10-K",
    investor + "getting-started/researching-investments/how-read-10-k",
  ],
  eps: ["Investor.gov · 每股收益", glossary + "earnings-share"],
  pe: ["Investor.gov · 市盈率", glossary + "price-earnings-pe-ratio"],
  expectations: [
    "ASX · 股价受哪些因素影响（PDF）",
    "https://game.asx.com.au/static/documents/20_smg_shareprices.pdf",
  ],
  diversify: [
    "ASIC Moneysmart · 投资分散",
    ms + "how-to-invest/investment-diversification",
  ],
  options: ["Investor.gov · 期权风险", bulletin + "-63"],
  leverage: [
    "ASIC Moneysmart · 借款投资",
    ms + "how-to-invest/borrowing-to-invest",
  ],  futures: [
    "CFTC · 期货市场基础",
    "https://www.cftc.gov/LearnAndProtect/EducationCenter/FuturesMarketBasics/index2.htm",
  ],
  complex: ["ASIC Moneysmart · 复杂投资产品", ms + "complex-investment-products"],
  crypto: ["ASIC Moneysmart · 加密资产", ms + "investment-warnings/crypto-assets"],
  levEtf: [
    "Investor.gov · 杠杆与反向 ETF 警示",
    "https://www.investor.gov/news-alerts/investor-alerts/sec-finra-investor-alert-leveraged-inverse-etfs",
  ],
  rbaTransmission: [
    "RBA · 货币政策如何传导",
    "https://www.rba.gov.au/education/resources/explainers/the-transmission-of-monetary-policy.html",
  ],
};
export const stages = ["认识市场", "理解一笔交易", "读懂公司", "管理风险", "期货、衍生品与宏观"];

export const lessons = [
  {
    id: "ownership",
    stage: 0,
    title: "买下一股，你拥有什么？",
    topic: "股票与 ETF",
    intro:
      "买下一股普通股，你就拥有这家公司的一小部分权益。买入 ETF 份额，则是和其他投资者一起持有一只基金。基金买了哪些资产，决定了你在承担什么风险。",
    steps: [
      "假设 Jack 花 100 澳元买某公司股票。公司股价跌 20%，股票价值降至 80 澳元。",
      "另一个方案是把 100 澳元放在持有多家公司的 ETF。假设这家公司占基金的 10%，其余资产价格保持原值。",
      "同一次跌价对这份 ETF 的直接影响是 100 × 10% × 20% = 2 澳元。这个简化计算忽略了费用和其他资产变化。",
    ],
    terms: [
      ["普通股", "Common stock", "代表公司的所有权份额。"],
      [
        "交易所交易基金",
        "Exchange-traded fund · ETF",
        "在交易所买卖份额的基金，具体资产和策略由产品文件说明。",
      ],
    ],
    lab: ["这家公司占 ETF 的比例", "%", 0, 100, 1, 10],
    calc: (w) => "基金价值减少 " + fmt(((100 * w) / 100) * 0.2) + " 澳元",
    formula: "投资 100 澳元 × 公司权重 × 公司跌幅 20%",
    quiz: [
      "两只名称里都含「科技」的 ETF，怎样判断它们的风险是否相近？",
      ["比较单位价格", "检查持仓、权重和策略", "只看过去一个月的涨幅"],
      1,
      "同一行业内，持仓集中度、使用衍生品的方式和币种都可能不同。",
    ],
    myth: "ETF 也可能只集中在一个行业。想知道一只基金能分散哪些风险，要读实际持仓和产品披露文件。",
    related: ["cap", "diversify"],
    refs: ["shares", "etf"],
  },
  {
    id: "cap",
    stage: 0,
    title: "一股更便宜，公司就更便宜吗？",
    topic: "股价、交易所与市值",
    intro:
      "交易所让买卖双方按规则交换证券。屏幕上的最新价记录的是最近一笔成交。比较整家公司的市场规模，还需要知道发行在外的股数。",
    steps: [
      "假设甲公司只有一种股票，最近成交价 10 美元，共有 1 亿股发行在外。",
      "整家公司的股票市值为 10 亿美元。乙公司股价 50 美元，只有 1000 万股，市值为 5 亿美元。",
      "若甲公司每股拆为两股，理论参考价变为 5 美元，股数变成 2 亿股。在其他条件相同时，总市值不变。",
    ],
    terms: [
      [
        "市值",
        "Market capitalization",
        "股票总市场价值；多类别股票需匹配各类别的价格与股数。",
      ],
      ["发行在外股份", "Shares outstanding", "公司已发行且由股东持有的股份。"],
    ],
    lab: ["甲公司每股成交价", "美元", 1, 50, 1, 10],
    calc: (p) => "股票市值 " + fmt(p) + " 亿美元",
    formula: "每股价格 × 1 亿股",
    quiz: [
      "假设股价和股数恰好按 1 拆 2 对应调整，原股东的持有价值如何变化？",
      ["翻倍", "减半", "理论上保持原值"],
      2,
      "原股东的股数翻倍，每股参考价减半。这两个变化相乘后抵消。",
    ],
    myth: "股价只有几美元，也可能对应庞大的市值。公司是否值得这个价格，还需要研究盈利、现金和风险。",
    related: ["ownership", "valuation"],
    refs: ["cap", "shares"],
  },
  {
    id: "orders",
    stage: 1,
    title: "点下买入，会按屏幕上的价格成交吗？",
    topic: "订单与盘口",
    intro:
      "盘口列的是仍在等待成交的买卖意愿。你看见的卖一，是当时最便宜的一档卖单。市价单优先争取成交，限价买单则规定愿付的最高价格。",
    steps: [
      "假设卖盘有 3 股报 50 美元，再有 10 股报 51 美元。Jack 想买 5 股。",
      "若报价保持不动且市价买单依次成交，前 3 股花 150 美元，余下 2 股花 102 美元。平均价为 50.40 美元。",
      "若改用 50 美元限价买单，最多只能立即买 3 股。剩余是否成交取决于后续报价、订单有效期及交易规则。",
    ],
    terms: [
      ["买卖价差", "Bid–ask spread", "最佳卖价与最佳买价之间的差。"],
      [
        "限价单",
        "Limit order",
        "买单只能按限价或更低成交，卖单只能按限价或更高成交。",
      ],
      [
        "市价单",
        "Market order",
        "按可得的市场价格争取成交，实际成交价格可能变化。",
      ],
    ],
    lab: ["按市价购买的数量", "股", 1, 13, 1, 5],
    calc: (n) =>
      "平均成交价 " +
      fmt((Math.min(n, 3) * 50 + Math.max(0, n - 3) * 51) / n) +
      " 美元",
    formula: "卖盘固定为 3 股 × 50 美元、10 股 × 51 美元，忽略费用",
    quiz: [
      "买入限价 50 美元，当前卖一 51 美元，这笔买单会怎样？",
      [
        "可能等待，甚至最终未成交",
        "系统保证按 50 美元成交",
        "系统必须按 51 美元成交",
      ],
      0,
      "卖方愿意接受的最低报价高于你的上限。限价控制价格，也带来等待的可能。",
    ],
    myth: "看到最新成交价后，即使马上按下买入，原先那笔卖单也可能已被其他人买走。",
    related: ["gap", "settlement"],
    refs: ["order"],
  },
  {
    id: "hours",
    stage: 1,
    title: "在布里斯班，几点看美股开盘？",
    topic: "澳美交易时间与夏令时",
    intro:
      "纽约、悉尼和布里斯班各用自己的时区。NYSE 普通整日核心时段为纽约 09:30 至 16:00。ASX 现货股市通常约悉尼 10:00 开盘，连续交易至 16:00，开盘还含随机时间窗口。",
    steps: [
      "先确定交易所当地的交易日。纽约周一的收盘常落在布里斯班周二；澳洲的本地日期不能直接当作美股交易日。",
      "在下方切换情景日期。纽约实行夏令时时，通常开盘折合布里斯班 23:30；纽约标准时间时，折合次日 00:30。",
      "悉尼实行夏令时时，悉尼约 10:00 对应布里斯班约 09:00。节假日、临时停市、提前收盘另查交易所日历。",
    ],
    terms: [
      [
        "美国东部时间",
        "Eastern Time · ET",
        "纽约当地时间，随日期采用 EST 或 EDT。",
      ],
      [
        "澳洲东部标准时间",
        "Australian Eastern Standard Time · AEST",
        "布里斯班全年采用 UTC+10。",
      ],
    ],
    lab: ["练习月份（2026 年）", "月", 1, 12, 1, 7],
    calc: (month) => openingExample(month),
    formula:
      "将指定月份 15 日纽约 09:30 换算为布里斯班时间；只做时区换算，日期可能为休市日",
    quiz: [
      "纽约新闻写着周五 16:00 ET 发布，在布里斯班应怎样记录？",
      [
        "全年固定加 14 小时",
        "先确定纽约日期，再按时区转换并保留两地日期",
        "只写澳洲周五 16:00",
      ],
      1,
      "纽约会切换夏令时，转换后日期也可能改变。",
    ],
    myth: "“美东时间”全年并非固定 UTC 偏移。尤其是跨午夜的新闻，要保留时区和日期。",
    related: ["gap", "settlement"],
    refs: ["nyHours", "asxHours"],
  },
  {
    id: "gap",
    stage: 1,
    title: "昨天收 100，为什么今天直接开在 108？",
    topic: "盘前盘后与跳空",
    intro:
      "两次价格记录之间可以有新的消息，也可以有新的买卖意愿。延长时段可能成交稀少、买卖价差较大。下一次常规开盘价可以和上次收盘价隔开一段距离。",
    steps: [
      "假设某股昨天常规收盘为 100 美元。晚间有少量交易成交在 110 美元。",
      "次日开盘时更多订单参与，开在 108 美元。相对前收盘的跳空为 (108 − 100) ÷ 100 = 8%。",
      "把「盘后成交」「次日开盘」「次日收盘」单独记录，再核对消息时间。仅凭这三笔价格无法确认涨跌原因。",
    ],
    terms: [
      [
        "盘后交易",
        "After-hours trading",
        "常规交易时段结束后的交易，覆盖与规则视场所和券商而定。",
      ],
      ["跳空", "Price gap", "本课以新开盘价与上一常规收盘价之间的差异来观察。"],
    ],
    lab: ["次日开盘价", "美元", 80, 120, 1, 108],
    calc: (x) => "相对前收盘 " + signed(x - 100) + "%",
    formula: "（新开盘价 − 前收盘 100）÷ 前收盘 100 × 100%",
    quiz: [
      "仅凭盘后最后一笔成交，能确定次日开盘价吗？",
      [
        "能，开盘必须沿用盘后价格",
        "能，只要成交量非零",
        "不能，开盘时可用的订单会变化",
      ],
      2,
      "晚间的一笔成交反映当时的条件。次日开盘时，信息、报价和参与者都可能变化。",
    ],
    myth: "跳空后并没有必须回到前收盘价的机制。",
    related: ["orders", "news"],
    refs: ["extended", "nyHours"],
  },
  {
    id: "settlement",
    stage: 1,
    title: "已经成交，钱和股票何时交割？",
    topic: "成交与交割",
    intro:
      "成交意味着交易条件已确定。交割是之后正式交换资金与证券的步骤。T 表示交易日，后面的数字以相关结算营业日计算。",
    steps: [
      "假设周五在纽约买入适用标准周期的美股，随后一周没有假日或特殊安排。",
      "按美国多数适用证券交易的 T+1，下一结算营业日周一交割。澳洲普通现货股票按 T+2，同样条件下到周二。",
      "若周一为相关市场的结算假日，计数顺延。券商可要求提前备款，可交易资金与可提现资金需分别看账户说明。",
    ],
    terms: [
      ["成交", "Execution", "买卖指令匹配，形成交易。"],
      ["交割", "Settlement", "证券与款项正式转移。"],
      [
        "结算营业日",
        "Settlement business day",
        "依相关市场结算日历确定的业务日。",
      ],
    ],
    lab: ["周五成交后的标准周期", "个结算营业日", 1, 2, 1, 1],
    calc: (n) => (n === 1 ? "下周一交割" : "下周二交割"),
    formula: "仅作无假日、无例外安排的周五算例",
    quiz: [
      "周五成交一笔标准 T+1 交易，若周一是结算假日、周二正常，何时交割？",
      ["周六", "周一", "周二"],
      2,
      "T+1 跳过周末和结算假日。假设中的第一个结算营业日是周二。",
    ],
    myth: "T+1 是市场交割周期。银行卡到账时间还受券商和银行处理影响。",
    related: ["orders", "fx"],
    refs: ["usSettle", "auSettle"],
  },
  {
    id: "fx",
    stage: 1,
    title: "澳元换美元，实际能买多少？",
    topic: "券商费用与换汇",
    intro:
      "比较跨境交易成本时，要同时记下汇率方向、币种、换汇费用和券商佣金。同样写着零佣金，最后到账的美元也可能不同。",
    steps: [
      "假设 Jack 有 1000 澳元，报价 1 AUD = 0.65 USD。交易前先按本金收取 1% 澳元换汇费。",
      "扣掉 10 澳元后，余下 990 × 0.65 = 643.50 美元。若另收 3 美元佣金，可用于买股的是 640.50 美元。",
      "若券商把费用计入报价，改用实际成交汇率重算；同一项费用只计一次。",
    ],
    terms: [
      ["换汇费", "FX fee", "将一种货币换成另一种货币的费用。"],
      [
        "佣金",
        "Brokerage",
        "券商为交易收取的费用，计价币种与收费方式须查价目表。",
      ],
    ],
    lab: ["换汇费用率", "%", 0, 3, 0.1, 1],
    calc: (r) => "可用于买股 " + fmt(1000 * (1 - r / 100) * 0.65 - 3) + " 美元",
    formula: "1000 澳元 ×（1 − 费率）× 0.65 美元/澳元 − 3 美元",
    quiz: [
      "报价写 1 AUD = 0.65 USD，忽略费用，100 AUD 可换多少 USD？",
      ["65 USD", "153.85 USD", "100 USD"],
      0,
      "每澳元可换 0.65 美元，100 × 0.65 = 65。若倒过来换，则要除以 0.65。",
    ],
    myth: "同一只美股的美元收益和澳元收益可能不同。汇率的变化可能抵消或放大资产价格变化。",
    related: ["orders", "diversify"],
    refs: ["fees", "diversify"],
  },
  {
    id: "statements",
    stage: 2,
    title: "利润有了，现金在哪里？",
    topic: "财报与常用指标",
    intro:
      "利润表记录一段时间内的经营结果，资产负债表记录某个日期的资产和负债，现金流量表解释资金的收支。三张报表放在一起，才能看清销售、收款与融资的差别。",
    steps: [
      "假设一家公司当季向客户交付 100 万美元货物，满足收入确认条件。客户在季末只付了 60 万。",
      "其余 40 万形成应收账款。用同一期间收入减成本和费用得到利润，既不能把 100 万全算利润，也不能把它全算现金。",
      "再看每股收益。若归属于普通股股东的净利润为 30 万美元、加权平均普通股数 10 万股，基本 EPS 为 3 美元。",
    ],
    terms: [
      ["应收账款", "Accounts receivable", "已形成的向客户收款权利。"],
      [
        "每股收益",
        "Earnings per share · EPS",
        "归属于普通股股东的盈利按相应股数分摊。基本与稀释口径可能不同。",
      ],
    ],
    lab: ["本季已收到的货款", "万美元", 0, 100, 5, 60],
    calc: (n) => "尚待收回 " + fmt(100 - n) + " 万美元",
    formula: "假设本季销售 100 万美元，无期初应收和其他变动",
    quiz: [
      "销售已经确认为收入，客户约定下季度付款，本季哪一项最可能增加？",
      ["当期银行存款一定等额增加", "应收账款", "融资现金流入"],
      1,
      "赊销形成对客户的收款权利；收款时间和收入确认时间可以不同。",
    ],
    myth: "读财报前先确认报告期间、币种、单位和是否为经调整指标。不同口径的每股收益不宜直接比较。",
    related: ["valuation", "news"],
    refs: ["filings", "eps"],
  },
  {
    id: "valuation",
    stage: 2,
    title: "市盈率 20 倍，究竟在比什么？",
    topic: "估值与市盈率",
    intro:
      "市盈率把每股价格和每股盈利放在同一把尺上。价格是某一时点的市场结果，盈利则来自某一期间，或来自对未来的预测。先核对口径，再比较倍数。",
    steps: [
      "假设一家虚构公司的股价为 60 美元，过去十二个月每股收益为 3 美元。",
      "60 ÷ 3 = 20 倍。若价格保持 60 美元、可比口径盈利降为 2 美元，市盈率会升到 30 倍。",
      "研究时把盈利变化拆开看。一次性资产出售可能抬高当期利润，低倍数也可能反映未来盈利下降的风险。",
    ],
    terms: [
      [
        "市盈率",
        "Price-to-earnings ratio · P/E",
        "每股价格除以同币种每股收益。",
      ],
      [
        "过去十二个月",
        "Trailing twelve months · TTM",
        "截至某日向前累计的十二个月。",
      ],
    ],
    lab: ["一年每股收益", "美元", -2, 8, 0.5, 3],
    calc: (e) =>
      e > 0
        ? "市盈率 " + fmt(60 / e) + " 倍"
        : e === 0
          ? "分母为零，无法计算"
          : "每股亏损，常规正盈利市盈率比较不适用",
    formula: "股价固定为 60 美元 ÷ 过去十二个月每股收益",
    quiz: [
      "两家公司均为 20 倍市盈率，能直接断定投资价值相同吗？",
      [
        "能，两者成长性相同",
        "能，两者现金流相同",
        "不能，还要看成长、负债、盈利质量和口径",
      ],
      2,
      "倍数只压缩了价格和盈利两项信息，无法单独解释经营风险和未来现金流。",
    ],
    myth: "20 倍市盈率不能当作「保证 20 年回本」。盈利会波动，其中只有部分可能分配给股东。",
    related: ["statements", "news"],
    refs: ["pe", "filings"],
  },
  {
    id: "news",
    stage: 2,
    title: "业绩增长，股价为何仍可能下跌？",
    topic: "新闻与市场预期",
    intro:
      "价格里可能已经包含部分预期。一篇报道会同时涉及已公布的数字、此前预期、管理层展望和记者的解读。把它们放在不同栏里，再研究你能验证的部分。",
    steps: [
      "假设去年同期收入为 100，本期为 110，数字同币种、同口径。同比增长 10% 是可以重算的事实。",
      "假设披露前有一份可追溯的预期记录为 115，实际相对该预期约低 4.35%。核对预期的来源和记录时间非常重要。",
      "即便价格随后下跌，也要核查指引、行业消息和同步市场变化。单个预期差不足以证明因果。",
    ],
    terms: [
      ["同比", "Year over year · YoY", "与上一年同一期间比较。"],
      [
        "业绩预期差",
        "Earnings surprise",
        "实际结果与事前预期的差异；比较时须统一指标与口径。",
      ],
    ],
    lab: ["公布前假设的收入预期", "单位", 90, 130, 1, 115],
    calc: (n) => "实际收入相对预期 " + signed((110 / n - 1) * 100) + "%",
    formula: "（实际收入 110 ÷ 事前预期 − 1）× 100%",
    quiz: [
      "公告发布后价格下跌，哪句话的证据要求最高？",
      [
        "股价下跌完全由这份公告造成",
        "公告的发布时间是纽约 16:05",
        "财报披露了本季收入",
      ],
      0,
      "排他性的因果判断需要排除其他因素；另外两项可以直接向披露文件或时间戳核对。",
    ],
    myth: "财报利好等于股价必涨，这个等式忽略了事先预期、指引和同步发生的变化。",
    related: ["statements", "gap"],
    refs: ["expectations", "filings"],
  },
  {
    id: "diversify",
    stage: 3,
    title: "有十个代码，就已经分散了吗？",
    topic: "分散与组合风险",
    intro:
      "分散首先看资金暴露在哪些公司、行业、国家和币种。两只基金可能有相同的大持仓，一家公司也可能用多个股票代码上市。",
    steps: [
      "假设 1000 澳元组合中，直接持有某公司 200 澳元，另有 800 澳元投在一只 ETF。",
      "假设该公司占 ETF 的 10%，间接持有约 80 澳元。合计暴露为 280 澳元，占组合 28%。",
      "若该公司下跌 20%，其他资产保持原值，组合约少 56 澳元。真实市场里，多项资产还可能一起下跌。",
    ],
    terms: [
      ["集中度", "Concentration", "组合暴露集中在少数风险来源的程度。"],
      [
        "相关性",
        "Correlation",
        "不同资产收益共同变动的程度，过去的相关性可能变化。",
      ],
    ],
    lab: ["这家公司在 ETF 的权重", "%", 0, 100, 1, 10],
    calc: (w) =>
      "组合内实际占比 " + fmt(((200 + (800 * w) / 100) / 1000) * 100) + "%",
    formula: "（直接持有 200 ＋ ETF 800 × 公司权重）÷ 总资产 1000",
    quiz: [
      "直接持有某公司，又买入重仓该公司的基金，应怎样看风险？",
      ["只计算直接持股", "把直接与间接暴露一起计算", "基金中的持股都算现金"],
      1,
      "同一家公司发生冲击时，两处持仓都可能受到影响。",
    ],
    myth: "名称不同的产品可能有高度重合的资产。分散能降低部分集中风险，广泛市场冲击仍然存在。",
    related: ["ownership", "leverage"],
    refs: ["diversify", "etf"],
  },
  {
    id: "options",
    stage: 3,
    title: "看对方向，为什么买期权仍可能亏？",
    topic: "期权的进阶风险",
    intro:
      "看涨期权让买方在合约约定条件下按行权价买入标的。买方先付权利金。到期损益取决于方向、幅度、成本和合约条款。",
    steps: [
      "假设行权价为 100 美元，每单位权利金 4 美元。只看持有到期的多头看涨期权，每单位单独计算。",
      "若到期标的价为 102 美元，内在价值为 2 美元。扣除 4 美元权利金，净亏 2 美元。",
      "若到期为 108 美元，则每单位净赚 4 美元。换算整份合约时，还需核对乘数、交割方式、费用及券商到期处理。",
    ],
    terms: [
      ["行权价", "Strike price", "期权行权时适用的合约价格。"],
      ["权利金", "Premium", "期权买方为取得权利支付的价格。"],
    ],
    lab: ["到期标的价格", "美元", 85, 120, 1, 102],
    calc: (s) => "每单位净损益 " + signed(Math.max(s - 100, 0) - 4) + " 美元",
    formula: "max（到期标的价 − 100，0）− 权利金 4；忽略费用和行权后风险",
    quiz: [
      "只看上述期权本身，若到期标的价为 100 美元，买方每单位损益是多少？",
      ["0 美元", "赚 4 美元", "亏 4 美元"],
      2,
      "到期内在价值为零，先前支付的 4 美元权利金全部损失。",
    ],
    myth: "买方可能损失全部权利金。卖出未备兑看涨期权的风险不同，理论损失无上限；到期行权还可能产生新的持仓或资金义务。",
    related: ["leverage", "valuation"],
    refs: ["options"],
  },
  {
    id: "leverage",
    stage: 3,
    title: "借一半本金，跌幅会放大多少？",
    topic: "杠杆与追加保证金",
    intro:
      "借款提高了资产规模，债务金额却不会随市场下跌而同步减少。先从资产中减去欠款，再计算相对于自有资金的损失。",
    steps: [
      "假设有自有资金 1000 澳元，再借入 1000 澳元，共持有 2000 澳元资产。",
      "资产下跌 20% 后剩 1600 澳元。扣除 1000 澳元债务，自有权益剩 600 澳元，跌幅为 40%。",
      "借款还需付息。若触发保证金要求，可能需要补钱或被动卖出；急跌时卖价也可能更低。",
    ],
    terms: [
      ["杠杆", "Leverage", "以借款或衍生品增加相对于自有资金的风险暴露。"],
      [
        "追缴保证金",
        "Margin call",
        "抵押水平不足时，平台可能要求补足资金或采取其他措施。",
      ],
    ],
    lab: ["资产价格跌幅", "%", 0, 100, 5, 20],
    calc: (d) => "还债后权益 " + fmt(2000 * (1 - d / 100) - 1000) + " 澳元",
    formula: "资产 2000 ×（1 − 跌幅）− 债务 1000；忽略利息及强平",
    quiz: [
      "在这个简化例子中，若资产跌去 60%，扣债后的权益为多少？",
      ["−200 澳元", "0 澳元", "400 澳元"],
      0,
      "资产剩 800 澳元，欠款仍为 1000 澳元，差额为 −200 澳元。真实账户可能更早触发强平。",
    ],
    myth: "止损价不能保证成交价。跳空、流动性和平台条款都可能改变实际损失。",
    related: ["options", "diversify"],
    refs: ["leverage", "order"],
  },
  {
    id: "futures",
    stage: 4,
    title: "期货只交一成钱，亏损按多少算？",
    topic: "期货与保证金",
    intro:
      "期货是约定将来某天按今天谈好的价格买卖某样东西的标准化合约。买卖时不用付全款，只交一部分保证金，但盈亏按整份合约的价值计算，而且每天结算。",
    steps: [
      "假设一手原油期货代表 1000 桶，成交价 80 美元/桶，整份合约价值 8 万美元。交易所要求先交 8000 美元保证金。",
      "若第二天油价跌到 76 美元，多头每桶亏 4 美元，一手亏 4000 美元。钱从保证金里直接扣，只剩 4000 美元，等于本金亏了一半。",
      "油价跌 5%，保证金却亏了 50%，这就是十倍杠杆。保证金低于维持水平时，经纪商会要求补钱，否则可能被强制平仓。",
    ],
    terms: [
      ["期货合约", "Futures contract", "在交易所交易、规格统一、约定未来交割的合约。"],
      ["初始保证金", "Initial margin", "开仓时必须存入的履约保证金，通常只占合约价值的一小部分。"],
      ["每日结算", "Mark-to-market", "按每天结算价计算盈亏，并在保证金账户中加减。"],
    ],
    lab: ["第二天结算价", "美元/桶", 70, 90, 1, 76],
    calc: (p) =>
      "一手多头盈亏 " + signed((p - 80) * 1000) + " 美元，相当于保证金的 " + signed((p - 80) * 1000 / 80) + "%",
    formula: "（结算价 − 80）× 1000 桶；保证金 8000 美元；忽略费用",
    quiz: [
      "同一个例子里，油价从 80 涨到 81 美元，一手多头赚多少？",
      ["1 美元", "1000 美元", "8000 美元"],
      1,
      "每桶涨 1 美元，一手 1000 桶，所以是 1000 美元，相当于保证金的 12.5%。",
    ],
    myth: "期货不是「只会亏掉保证金」。行情跳空或急跌时，亏损可能超过账户里的钱，仍要补足欠款。",
    related: ["liquidation", "leverage"],
    refs: ["futures", "complex"],
  },
  {
    id: "liquidation",
    stage: 4,
    title: "十倍杠杆，跌多少就会被强平？",
    topic: "保证金、强平与爆仓",
    intro:
      "加密货币新闻里的「爆仓」，就是保证金不够时被平台强制平仓。杠杆倍数越高，能承受的反向波动越小；大批仓位同时被强平，卖单还会把价格进一步往下砸。",
    steps: [
      "假设 Jack 用 1000 美元保证金开 10 倍多单，相当于持有 1 万美元的比特币。",
      "比特币每跌 1%，仓位亏 100 美元，即保证金的 10%。假设平台要求至少保留仓位价值 0.5%（50 美元）作为维持保证金。",
      "亏损达到 950 美元时，也就是价格跌约 9.5%，平台就会强平。真实平台的维持比例、手续费和强平价格计算各不相同。",
    ],
    terms: [
      ["强制平仓", "Liquidation", "保证金不足时，平台按规则替用户平掉仓位。"],
      ["维持保证金", "Maintenance margin", "仓位存续需要保留的最低保证金。"],
      ["连环爆仓", "Liquidation cascade", "强平卖单压低价格，又触发更多强平的连锁反应。"],
    ],
    lab: ["杠杆倍数", "倍", 1, 50, 1, 10],
    calc: (x) => "价格反向波动约 " + fmt(Math.max(0, (1 / x - 0.005) * 100)) + "% 就会触发强平",
    formula: "（1 ÷ 杠杆 − 维持保证金率 0.5%）；简化计算，忽略费用和资金费率",
    quiz: [
      "10 倍多单，价格跌了 10%，会怎样？",
      ["只亏 10%", "保证金基本亏光，很可能已被强平", "不受影响，等反弹就好"],
      1,
      "10 倍杠杆下跌 10% 等于亏掉 100% 保证金。按上面的假设，跌约 9.5% 时就已被强平，反弹与这个仓位无关了。",
    ],
    myth: "「看对长期方向」不等于不会爆仓。价格短时间的反向波动就足以让高杠杆仓位出局。",
    related: ["futures", "perpetuals"],
    refs: ["crypto", "leverage"],
  },
  {
    id: "perpetuals",
    stage: 4,
    title: "永续合约为什么每隔几小时扣一次钱？",
    topic: "永续合约与资金费率",
    intro:
      "加密货币交易所最常见的杠杆工具是永续合约：它像期货，但没有到期日。为了让合约价格贴近现货，多空双方定期互相支付「资金费率」。",
    steps: [
      "假设 Jack 持有 1 万美元的比特币永续多单，平台每 8 小时结算一次资金费率，当前费率 +0.01%。",
      "费率为正时，多头付给空头。每次付 1 美元，一天三次共 3 美元。看起来不多，但杠杆仓位是按整个仓位计费的。",
      "市场一边倒看涨时费率可能升到 0.1% 甚至更高，一天就要付 30 美元。费率高说明多头拥挤，一旦下跌，强平也更集中。",
    ],
    terms: [
      ["永续合约", "Perpetual swap", "没有到期日、可以一直持有的合约。"],
      ["资金费率", "Funding rate", "多空双方定期互付的费用，用来把合约价格拉向现货。"],
      ["未平仓合约", "Open interest", "市场上还没平掉的合约总量，常用来衡量杠杆有多拥挤。"],
    ],
    lab: ["每 8 小时资金费率", "%", 0, 0.3, 0.01, 0.01],
    calc: (r) => "1 万美元多单每天支付约 " + fmt(10000 * (r / 100) * 3) + " 美元",
    formula: "仓位 10000 美元 × 费率 × 每天 3 次；结算频率因平台而异",
    quiz: [
      "资金费率为正数时，通常是谁付钱给谁？",
      ["多头付给空头", "空头付给多头", "双方都付给交易所"],
      0,
      "正费率说明合约价格高于现货、多头多，所以由多头付钱，鼓励价格回落。",
    ],
    myth: "资金费率不是交易所的手续费，而是用户之间互付；但长期持有高杠杆仓位，这笔钱会持续侵蚀本金。",
    related: ["liquidation", "futures"],
    refs: ["crypto", "complex"],
  },
  {
    id: "leveraged-etf",
    stage: 4,
    title: "指数回到原点，反向 ETF 为什么还亏？",
    topic: "杠杆与反向 ETF 的损耗",
    intro:
      "SBIT 这类反向或杠杆 ETF 每天重新调整仓位，目标只是「当天」跑出指数涨跌幅的固定倍数。持有超过一天，结果会因复利偏离，来回震荡时尤其明显。",
    steps: [
      "假设指数从 100 先跌 10% 到 90，第二天涨 11.11% 回到 100。两天下来指数没变。",
      "−2 倍反向 ETF 从 100 开始：第一天涨 20% 到 120；第二天要跌 22.22%，变成约 93.33。",
      "指数原地不动，基金却亏了约 6.7%。波动越大、持有越久，这种「损耗」越明显。",
    ],
    terms: [
      ["反向 ETF", "Inverse ETF", "目标为每日指数回报相反方向的基金。"],
      ["每日重置", "Daily reset", "每天收盘后调整仓位，使下一天重新对准目标倍数。"],
      ["波动损耗", "Volatility decay", "因每日复利，震荡市中杠杆或反向产品长期跑输目标倍数的现象。"],
    ],
    lab: ["指数第一天跌幅（第二天涨回原点）", "%", 0, 20, 1, 10],
    calc: (d) => {
      const x = d / 100;
      return "两天后 −2 倍 ETF 约为 " + fmt(100 * (1 + 2 * x) * (1 - (2 * x) / (1 - x))) + "（起点 100）";
    },
    formula: "100 ×（1 + 2 × 跌幅）×（1 − 2 × 第二天涨幅）；第二天涨幅 = 跌幅 ÷（1 − 跌幅）；忽略费用",
    quiz: [
      "指数两天后回到原点，−2 倍反向 ETF 通常会在哪里？",
      ["正好回到原点", "低于原点", "高于原点"],
      1,
      "每日重置让两天的收益相乘而不是相加，震荡会让基金低于起点。",
    ],
    myth: "看空一个资产，不代表可以长期拿反向 ETF 当「保险」。美国监管机构提醒，这类产品主要为单日交易设计。",
    related: ["leverage", "liquidation"],
    refs: ["levEtf"],
  },
  {
    id: "rates-stocks",
    stage: 4,
    title: "利率上升，股价为什么会跌？",
    topic: "利率、收益率与估值",
    intro:
      "国债收益率可以看成几乎没有风险的回报。它越高，投资人对股票要求的回报也越高，于是愿意为同样的未来盈利付更低的价格。远期才赚钱的成长股受影响最大。",
    steps: [
      "假设一家公司每年稳定派 5 美元，一直派下去。投资人要求 5% 回报时，它值 5 ÷ 5% = 100 美元。",
      "若利率上升，要求回报变成 6%，同样的 5 美元只值 5 ÷ 6% ≈ 83.33 美元，股价跌约 17%，而公司本身没变。",
      "所以央行加息、CPI 超预期或国债收益率上升的当天，股市可能下跌。真实估值还要考虑增长、风险溢价和盈利变化。",
    ],
    terms: [
      ["国债收益率", "Treasury yield", "按当前价格买入国债并持有到期的年化回报率。"],
      ["折现率", "Discount rate", "把未来现金折算成今天价值时用的回报率。"],
      ["基点", "Basis point · bp", "0.01 个百分点，25 个基点即 0.25%。"],
    ],
    lab: ["投资人要求的年回报", "%", 2, 10, 0.5, 5],
    calc: (r) => "每年 5 美元的永续派息约值 " + fmt(5 / (r / 100)) + " 美元",
    formula: "每年 5 美元 ÷ 要求回报率；简化的永续年金模型",
    quiz: [
      "按上面的模型，要求回报从 4% 升到 5%，这只股票的价值变化？",
      ["从 125 跌到 100，跌 20%", "从 100 涨到 125", "不变"],
      0,
      "5 ÷ 4% = 125，5 ÷ 5% = 100，下降 20%。利率越低时，同样的变动影响越大。",
    ],
    myth: "加息不一定让股市立刻下跌。市场交易的是「预期」，如果加息早在意料之中，消息出来时价格可能已经反映过了。",
    related: ["valuation", "news"],
    refs: ["rbaTransmission", "pe"],
  },
  {
    id: "commodities-asx",
    stage: 4,
    title: "铁矿石涨 10%，矿企利润涨多少？",
    topic: "大宗商品与澳股",
    intro:
      "澳股里矿业和能源公司占比很大。它们的成本相对固定，售价却随大宗商品价格波动，所以利润的波动常常比商品价格本身更大。商品以美元计价，澳元汇率也会影响折回澳元的收入。",
    steps: [
      "假设某矿企一年卖 2.5 亿吨铁矿石，每吨成本 20 美元。售价 92 美元时，毛利 = 2.5 亿 ×（92 − 20）= 180 亿美元。",
      "铁矿石涨 10% 到 101.2 美元，毛利变成 202.9 亿美元，涨约 12.8%，比价格涨得更多。这叫经营杠杆。",
      "如果同时澳元走弱，同样的美元收入折成澳元更多。所以铁矿石、中国需求和澳元常常一起被提到。",
    ],
    terms: [
      ["大宗商品", "Commodity", "铁矿石、原油、黄金、铜等标准化原材料。"],
      ["经营杠杆", "Operating leverage", "固定成本占比高时，收入变化会放大成利润变化。"],
    ],
    lab: ["铁矿石价格", "美元/吨", 40, 140, 2, 92],
    calc: (p) => "毛利约 " + fmt(2.5 * (p - 20)) + " 亿美元",
    formula: "2.5 亿吨 ×（价格 − 成本 20 美元）；虚构公司，忽略税费、运费与汇率",
    quiz: [
      "成本固定时，商品价格涨 10%，毛利通常怎样？",
      ["涨幅大于 10%", "正好涨 10%", "涨幅小于 10%"],
      0,
      "成本不变，涨价部分全部变成利润，而利润的基数比收入小，所以百分比涨得更多。跌的时候同理放大。",
    ],
    myth: "商品价格涨，矿业股不一定涨。市场看的是未来几年的价格预期、产量、成本和分红政策，而不只是今天的报价。",
    related: ["rates-stocks", "fx"],
    refs: ["rbaTransmission", "diversify"],
  },
];

function fmt(value) {
  return new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 2 }).format(
    value,
  );
}
function signed(value) {
  return (value > 0 ? "+" : "") + fmt(value);
}
function openingExample(month) {
  const noon = new Date(Date.UTC(2026, month - 1, 15, 17));
  const nyHour = Number(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "America/New_York",
      hour: "numeric",
      hourCycle: "h23",
    }).format(noon),
  );
  const open = new Date(noon.getTime() + ((9 - nyHour) * 60 + 30) * 60_000);
  const local = new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Australia/Brisbane",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(open);
  return "布里斯班 " + local;
}

// 全文检索同时覆盖正文、算例、术语、测验与原始资料标题。
const searchDocuments = lessons.map((lesson) => {
  const { title, topic, intro, steps, terms, quiz, myth, formula, refs } =
    lesson;
  const headline = (
    title +
    " " +
    topic +
    " " +
    terms.map((t) => t.slice(0, 2).join(" ")).join(" ")
  ).toLowerCase();
  const full = [
    headline,
    intro,
    ...steps,
    ...terms.flat(),
    ...quiz.flat(),
    ...lesson.lab,
    myth,
    formula,
    ...refs.map((r) => academySources[r][0]),
  ]
    .join(" ")
    .toLowerCase();
  return { lesson, headline, full };
});
export function academySearch(query = "") {
  const words = String(query).trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return lessons.slice();
  return searchDocuments
    .filter((d) => words.every((word) => d.full.includes(word)))
    .sort(
      (a, b) =>
        words.filter((w) => b.headline.includes(w)).length -
        words.filter((w) => a.headline.includes(w)).length,
    )
    .map((d) => d.lesson);
}

const ids = new Set(lessons.map((l) => l.id));
const byId = new Map(lessons.map((l) => [l.id, l]));
const indexOfLesson = (id) =>
  String(lessons.findIndex((l) => l.id === id) + 1).padStart(2, "0");
const clean = (raw) => ({
  done: [
    ...new Set(
      Array.isArray(raw?.done) ? raw.done.filter((id) => ids.has(id)) : [],
    ),
  ],
  saved: [
    ...new Set(
      Array.isArray(raw?.saved) ? raw.saved.filter((id) => ids.has(id)) : [],
    ),
  ],
  wrong: Object.fromEntries(
    Object.entries(
      raw?.wrong && typeof raw.wrong === "object" ? raw.wrong : {},
    ).filter(
      ([id, i]) =>
        ids.has(id) &&
        Number.isInteger(i) &&
        i >= 0 &&
        i < 3 &&
        i !== byId.get(id).quiz[2],
    ),
  ),
});

export async function renderAcademy(root, ctx, id = "") {
  const offlineNote = ctx.publicMode
    ? "公开版可以阅读和试做，不保存学习记录。"
    : "学习记录未连接。可以阅读和试做，登录后可保存进度。";
  const section = document.createElement("section");
  section.className = "ac";
  root.replaceChildren(section);
  let state = clean(null),
    writable = false,
    checked = false,
    saving = false,
    message = "",
    tab = "courses",
    term = "",
    selected = null,
    submitted = false;
  const lesson = byId.get(id);
  const esc = ctx.esc;
  const link = (l) =>
    '<a href="#academy/' + l.id + '">' + esc(l.title) + "</a>";
  const item = (l) =>
    '<a class="ac-row" href="#academy/' +
    l.id +
    '"><span class="ac-num">' +
    indexOfLesson(l.id) +
    '</span><span class="ac-rowbody"><b>' +
    esc(l.title) +
    "</b><small>" +
    esc(l.topic) +
    '</small></span><span class="ac-flag">' +
    (state.done.includes(l.id) ? "已学" : "") +
    '</span><span aria-hidden="true" class="ac-arrow">›</span></a>';
  const viewStatus = () =>
    '<p class="ac-status" role="status">' +
    esc(
      message ||
        (!checked
          ? "读取学习记录中…"
          : !writable
            ? offlineNote
            : ""),
    ) +
    "</p>";
  function toolbar() {
    const tabs = [
      ["courses", "课程目录"],
      ["terms", "中英术语"],
      ["saved", "课程收藏"],
      ["wrong", "错题回顾"],
    ];
    return (
      '<div class="ac-tabs" aria-label="学院内容">' +
      tabs
        .map(
          ([key, text]) =>
            '<button type="button" data-tab="' +
            key +
            '" aria-pressed="' +
            (tab === key) +
            '">' +
            text +
            "</button>",
        )
        .join("") +
      '</div><label class="ac-search"><span>全文搜索</span><input type="search" data-search value="' +
      esc(term) +
      '" placeholder="输入问题关键词，例如：交割、限价、EPS"></label><div data-results></div>'
    );
  }
  function directory() {
    const next = lessons.find((l) => !state.done.includes(l.id));
    section.innerHTML =
      '<header class="ac-heading"><h1>股票学院</h1><p>从一股的所有权，学到如何读财报、算成本和辨认风险。</p></header><div class="ac-overview"><div><strong>' +
      state.done.length +
      " <small>/ " +
      lessons.length +
      ' 课已学</small></strong><progress max="' +
      lessons.length +
      '" value="' +
      state.done.length +
      '" aria-label="学习进度"></progress></div><a class="ac-primary" href="#academy/' +
      (next || lessons[0]).id +
      '">' +
      (next ? (state.done.length ? "继续学习" : "开始第一课") : "重温第一课") +
      ' <span aria-hidden="true">→</span></a></div>' +
      toolbar() +
      viewStatus();
    results();
  }
  function results() {
    const container = section.querySelector("[data-results]");
    if (!container) return;
    let found = academySearch(term);
    let html = "";
    if (tab === "terms") {
      const words = term.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const terms = lessons
        .flatMap((l) =>
          l.terms.map(([zh, en, meaning]) => ({ zh, en, meaning, l })),
        )
        .filter((t) =>
          words.every((w) =>
            (t.zh + " " + t.en + " " + t.meaning + " " + t.l.title)
              .toLowerCase()
              .includes(w),
          ),
        )
        .sort((a, b) => a.en.localeCompare(b.en, "en"));
      html = terms
        .map(
          (t) =>
            '<div class="ac-term"><div><b>' +
            esc(t.zh) +
            '</b><small lang="en">' +
            esc(t.en) +
            "</small></div><div>" +
            esc(t.meaning) +
            ' <a href="#academy/' +
            t.l.id +
            '">第 ' +
            indexOfLesson(t.l.id) +
            " 课</a></div></div>",
        )
        .join("");
    } else if (tab === "courses" && !term.trim()) {
      html = stages
        .map(
          (name, i) =>
            '<div class="ac-stage"><h2>' +
            name +
            "</h2>" +
            found
              .filter((l) => l.stage === i)
              .map(item)
              .join("") +
            "</div>",
        )
        .join("");
    } else {
      if (tab === "saved")
        found = found.filter((l) => state.saved.includes(l.id));
      if (tab === "wrong")
        found = found.filter((l) => Object.hasOwn(state.wrong, l.id));
      html = found
        .map((l) =>
          tab === "wrong"
            ? '<div class="ac-review"><a href="#academy/' +
              l.id +
              '">' +
              esc(l.quiz[0]) +
              "</a><p>上次选择 · " +
              esc(l.quiz[1][state.wrong[l.id]]) +
              "</p><small>" +
              esc(l.topic) +
              " · 回到本课重做，答对后移出错题。</small></div>"
            : item(l),
        )
        .join("");
    }
    const empty = term.trim()
      ? "没有找到匹配内容。试试「换汇」「期权」或英文缩写。"
      : tab === "saved"
        ? "还没有收藏。读课时可点「收藏本课」。"
        : tab === "wrong"
          ? "目前没有待复习的错题。"
          : "没有匹配条目。";
    container.innerHTML = html || '<p class="ac-empty">' + empty + "</p>";
  }
  function lessonView() {
    const l = lesson,
      i = lessons.indexOf(l),
      q = l.quiz,
      lab = l.lab;
    const saved = state.saved.includes(l.id);
    section.innerHTML =
      '<nav class="ac-crumb"><a href="#academy">股票学院</a><span aria-hidden="true">/</span><span>' +
      stages[l.stage] +
      "</span></nav>" +
      '<article class="ac-lesson"><header class="ac-heading"><div class="ac-meta">第 ' +
      indexOfLesson(l.id) +
      " 课 · " +
      esc(l.topic) +
      "</div><h1>" +
      esc(l.title) +
      "</h1><p>" +
      esc(l.intro) +
      '</p><div class="ac-actions"><button data-ask class="ac-primary" type="button">问 AI</button><button data-save type="button" ' +
      (!writable || saving ? "disabled" : "") +
      ' aria-pressed="' +
      saved +
      '">' +
      (saved ? "已收藏" : "收藏本课") +
      "</button></div></header>" +
      '<section><h2>分步算一遍</h2><div class="ac-sample">教学假设 · 算例中的金额与价格均为虚构数值</div><ol class="ac-steps">' +
      l.steps.map((t) => "<li>" + esc(t) + "</li>").join("") +
      "</ol></section>" +
      '<section class="ac-lab"><h2>动手试试</h2><label for="academy-range">' +
      esc(lab[0]) +
      " <b data-range-value>" +
      fmt(lab[5]) +
      " " +
      esc(lab[1]) +
      '</b></label><input id="academy-range" type="range" min="' +
      lab[2] +
      '" max="' +
      lab[3] +
      '" step="' +
      lab[4] +
      '" value="' +
      lab[5] +
      '"><div class="ac-range-ends"><span>' +
      fmt(lab[2]) +
      " " +
      esc(lab[1]) +
      "</span><span>" +
      fmt(lab[3]) +
      " " +
      esc(lab[1]) +
      '</span></div><output for="academy-range" data-calculation>' +
      esc(l.calc(lab[5])) +
      "</output><small>" +
      esc(l.formula) +
      "</small></section>" +
      '<section><h2>关键词</h2><dl class="ac-words">' +
      l.terms
        .map(
          ([zh, en, meaning]) =>
            "<div><dt>" +
            esc(zh) +
            ' <small lang="en">' +
            esc(en) +
            "</small></dt><dd>" +
            esc(meaning) +
            "</dd></div>",
        )
        .join("") +
      "</dl></section>" +
      "<section><h2>容易误解的地方</h2><p>" +
      esc(l.myth) +
      "</p></section>" +
      '<section class="ac-quiz"><h2>小测验</h2><fieldset><legend>' +
      esc(q[0]) +
      "</legend>" +
      q[1]
        .map(
          (option, k) =>
            '<label><input type="radio" name="ac-answer" value="' +
            k +
            '" ' +
            (selected === k ? "checked" : "") +
            "> <span>" +
            esc(option) +
            "</span></label>",
        )
        .join("") +
      '</fieldset><button data-submit class="ac-primary" type="button" ' +
      (selected === null || saving ? "disabled" : "") +
      '>检查答案</button><div data-feedback role="status"></div></section>' +
      '<section><h2>核对原始资料</h2><p class="ac-muted">资料查阅于 2026 年 11 月 18 日，链接为英文原文。</p><ul class="ac-sources">' +
      l.refs
        .map(
          (key) =>
            '<li><a href="' +
            academySources[key][1] +
            '" target="_blank" rel="noopener noreferrer">' +
            esc(academySources[key][0]) +
            " ↗</a></li>",
        )
        .join("") +
      "</ul></section>" +
      '<section><h2>相关主题</h2><ul class="ac-sources">' +
      l.related.map((id) => "<li>" + link(byId.get(id)) + "</li>").join("") +
      "</ul></section>" +
      '<nav class="ac-pager">' +
      (i
        ? '<a href="#academy/' + lessons[i - 1].id + '">← 上一课</a>'
        : '<a href="#academy">课程目录</a>') +
      (i < lessons.length - 1
        ? '<a href="#academy/' + lessons[i + 1].id + '">下一课 →</a>'
        : '<a href="#academy">回到学院 →</a>') +
      "</nav>" +
      viewStatus() +
      "</article>";
    updateFeedback();
  }
  function updateFeedback() {
    const el = section.querySelector("[data-feedback]");
    if (!el || !submitted) return;
    const passed = selected === lesson.quiz[2];
    el.innerHTML =
      '<p class="ac-result"><strong>' +
      (passed ? "答对了。" : "再想想。") +
      "</strong> " +
      esc(lesson.quiz[3]) +
      "</p>";
  }
  function messageUpdate() {
    const el = section.querySelector(".ac-status");
    if (el) el.textContent = message;
  }
  async function change(update) {
    if (!writable || saving) return;
    saving = true;
    section
      .querySelectorAll("[data-save],[data-submit]")
      .forEach((b) => (b.disabled = true));
    try {
      const latest = await ctx.api("/api/state/academy");
      const newState = clean(latest.value);
      update(newState);
      await ctx.api("/api/state/academy", { value: newState });
      state = newState;
      message = "学习记录已保存。";
    } catch {
      message = "未能保存学习记录。请检查连接与登录状态，再试一次。";
    } finally {
      saving = false;
    }
    if (!section.isConnected) return;
    const button = section.querySelector("[data-save]");
    if (button) {
      const isSaved = state.saved.includes(lesson.id);
      button.disabled = false;
      button.textContent = isSaved ? "已收藏" : "收藏本课";
      button.setAttribute("aria-pressed", String(isSaved));
    }
    const submit = section.querySelector("[data-submit]");
    if (submit) submit.disabled = selected === null;
    messageUpdate();
  }
  section.addEventListener("input", (e) => {
    if (e.target.matches("[data-search]")) {
      term = e.target.value;
      results();
    }
    if (e.target.id === "academy-range" && lesson) {
      const v = Number(e.target.value);
      section.querySelector("[data-range-value]").textContent =
        fmt(v) + " " + lesson.lab[1];
      section.querySelector("[data-calculation]").textContent = lesson.calc(v);
    }
  });
  section.addEventListener("change", (e) => {
    if (e.target.name !== "ac-answer") return;
    selected = Number(e.target.value);
    submitted = false;
    section.querySelector("[data-submit]").disabled = saving;
    section.querySelector("[data-feedback]").replaceChildren();
  });
  section.addEventListener("click", async (e) => {
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    if (b.dataset.tab) {
      tab = b.dataset.tab;
      term = "";
      directory();
      section.querySelector('[data-tab="' + tab + '"]').focus();
      return;
    }
    if (b.hasAttribute("data-ask") && lesson) {
      ctx.ask(
        lesson.title,
        [
          lesson.intro,
          ...lesson.steps,
          lesson.myth,
          ...lesson.refs.map((k) => academySources[k].join(" ")),
        ].join("\n"),
      );
      return;
    }
    if (b.hasAttribute("data-save")) {
      const wantSaved = !state.saved.includes(lesson.id);
      await change((s) => {
        s.saved = s.saved.filter((id) => id !== lesson.id);
        if (wantSaved) s.saved.push(lesson.id);
      });
      return;
    }
    if (b.hasAttribute("data-submit") && selected !== null) {
      const choice = selected;
      submitted = true;
      updateFeedback();
      if (writable)
        await change((s) => {
          if (choice === lesson.quiz[2]) {
            delete s.wrong[lesson.id];
            if (!s.done.includes(lesson.id)) s.done.push(lesson.id);
          } else s.wrong[lesson.id] = choice;
        });
    }
  });
  if (id && !lesson) {
    section.innerHTML =
      '<h1>找不到这节课</h1><a href="#academy">返回课程目录</a>';
    return;
  }
  if (lesson) lessonView();
  else directory();
  try {
    const response = await ctx.api("/api/state/academy");
    if (!response || !Object.hasOwn(response, "value")) throw new Error();
    state = clean(response.value);
    writable = true;
  } catch {
    writable = false;
  }
  checked = true;
  if (!section.isConnected) return;
  if (lesson) {
    const button = section.querySelector("[data-save]");
    const saved = state.saved.includes(lesson.id);
    button.disabled = !writable;
    button.textContent = saved ? "已收藏" : "收藏本课";
    button.setAttribute("aria-pressed", String(saved));
    message = writable
      ? ""
      : offlineNote;
    messageUpdate();
  } else {
    const searchWasFocused =
      section.querySelector("[data-search]") === document.activeElement;
    directory();
    if (searchWasFocused) section.querySelector("[data-search]").focus();
  }
}
