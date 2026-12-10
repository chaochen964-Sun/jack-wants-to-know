// 由 scripts/build-content.mjs 根据 content/ 生成，请勿直接修改。改 content/ 后运行 npm run content。
export const sectors = [["ai","半导体与 AI"],["world","宏观与国际"],["power","电力与周边"],["crypto","加密与网安"],["finance","金融"],["uschina","美中股"],["growth","潜力股"],["general","综合"]];
export const news = [
  {
    "id": "us-close-cpi-ai-selloff-2026-12-10",
    "time": "2026-12-11T07:00:00+10:00",
    "sector": "ai",
    "lead": true,
    "tickers": [
      "NVDA",
      "AVGO",
      "AMAT",
      "SNDK",
      "NBIS",
      "CIEN",
      "CAT",
      "URI",
      "VRT"
    ],
    "title": "美股收盘：通胀加 AI 融资担忧，标普跌 2.91%、道指跌 1,587 点，费城半导体指数跌 4.69%",
    "summary": "11 月 CPI 同比 3.7%、核心通胀升到五个月高点，叠加前一天美联储加息并暗示明年再加两次，市场担心继续收紧。新云公司 Nscale 暂停为 Anthropic 服务的数据中心工地，又引发 AI 基建融资担忧：英伟达跌 5.5%，应用材料、闪迪跌超 8%，Nebius 跌近 10%，卡特彼勒跌 7.8%。博通凭超预期财报逆势涨约 2%，比特币跌破 4.8 万美元。",
    "sources": [
      [
        "美联社收盘数据（Yahoo Finance，经 Bigdata.com）",
        "https://app.bigdata.com/documents/ADAB8A3F51F93DA39E0535CE6B8DBC21"
      ],
      [
        "Barchart 收盘报道（经 Bigdata.com）",
        "https://app.bigdata.com/documents/48C96108F2839690326B676C1DFFDE70"
      ],
      [
        "中央社收盘报道（经 Bigdata.com）",
        "https://app.bigdata.com/documents/BD800EF7D476EE3470ACC17D23C7B589"
      ]
    ]
  },
  {
    "id": "us-open-chips-rebound-2026-12-09",
    "time": "2026-12-09T00:30:00+10:00",
    "sector": "ai",
    "tickers": [
      "NVDA",
      "META",
      "AVGO",
      "LRCX",
      "MRVL"
    ],
    "title": "美股开盘：芯片股领涨反弹，英伟达早盘涨约 1.6%，三大指数小幅走高",
    "summary": "周一大跌后，美东时间周二早盘 AI 和芯片股带头反弹：英伟达涨约 1.6%，Meta 涨约 2%，拉姆研究、迈威尔走强；早盘标普 500、道指、纳指各涨约 0.15%–0.2%，罗素 2000 小盘股反而跌约 1.7%。英伟达 10-Q 和博通财报都在周三，美联储同日公布利率决议，市场普遍预期加息 25 个基点。",
    "sources": [
      [
        "Charles Schwab：Tech Leads Rebound Effort Ahead of Likely Fed Hike",
        "https://www.schwab.com/learn/story/stock-market-update-open"
      ],
      [
        "Yahoo Finance 实时博客（12 月 8 日）",
        "https://finance.yahoo.com/markets/live/stock-market-today-tuesday-dec-8-dow-sp-500-nasdaq-091431911.html"
      ]
    ]
  },
  {
    "id": "us-trade-deficit-productivity-2026-12-09",
    "time": "2026-12-09T00:30:00+10:00",
    "sector": "world",
    "tickers": [],
    "title": "美国 10 月贸易逆差扩大到 1203 亿美元，三季度生产率上修至 4.9%",
    "summary": "周二公布的数据显示，美国 10 月贸易逆差跳升到 1203 亿美元；三季度非农生产率从 3.6% 上修到 4.9%，单位劳动力成本下降 2%。NFIB 小企业乐观指数跌到两年低点，亚特兰大联储 GDPNow 对本季度增速的估计约 3.1%。",
    "sources": [
      [
        "Charles Schwab：Tech Leads Rebound Effort Ahead of Likely Fed Hike",
        "https://www.schwab.com/learn/story/stock-market-update-open"
      ]
    ]
  },
  {
    "id": "strategy-bitcoin-underwater-2026-12-09",
    "time": "2026-12-08T21:00:00+10:00",
    "sector": "crypto",
    "tickers": [
      "MSTR"
    ],
    "title": "比特币跌破成本线：Strategy 持币账面浮亏超过 200 亿美元",
    "summary": "Strategy（原 MicroStrategy）持有比特币的平均成本约 7.5 万美元一枚，而比特币现在约 4.75 万美元，账面浮亏超过 200 亿美元。公司约有 45 亿美元现金，每年利息和优先股股息支出约 15 亿美元。",
    "sources": [
      [
        "Yahoo Finance 实时博客（12 月 8 日）",
        "https://finance.yahoo.com/markets/live/stock-market-today-tuesday-dec-8-dow-sp-500-nasdaq-091431911.html"
      ]
    ]
  },
  {
    "id": "chips-fade-trump-nvidia-2026-12-09",
    "time": "2026-12-09T01:42:00+10:00",
    "sector": "ai",
    "tickers": [
      "NVDA",
      "MU",
      "SOXX"
    ],
    "title": "芯片股反弹没撑住：英伟达转跌约 1%，特朗普发帖力挺英伟达",
    "summary": "美东时间周二上午芯片股早盘的反弹很快回吐：英伟达一度转跌约 1%，四个交易日累计跌约 16%；半导体 ETF SOXX 跌约 1.1%，美光跌约 2%。特朗普转发参议员克鲁兹的话支持黄仁勋，称英伟达「是（曾是！）世界上最重要的公司之一」，市场仍在等周三的英伟达 10-Q、博通财报和美联储决议。",
    "sources": [
      [
        "Yahoo Finance：Nvidia stock wavers after 4-day losing streak as Trump defends company",
        "https://finance.yahoo.com/markets/article/nvidia-stock-poised-to-snap-4-day-losing-streak-as-trump-defends-company-chip-sector-rises-133924753.html"
      ]
    ]
  },
  {
    "id": "bessent-iran-sanctions-baranskyi-2026-12-09",
    "time": "2026-12-09T02:36:00+10:00",
    "sector": "world",
    "tickers": [],
    "title": "美财长贝森特宣布新一轮对伊朗制裁，称未来 100 天将是「清算」",
    "summary": "贝森特周二在发布会上宣布制裁前乌克兰议员、现为俄罗斯籍的维克托·巴兰斯基及其网络，指其通过隐藏船东、改旗换名帮伊朗运输数亿美元石油；两艘分别悬挂香港和尼加拉瓜旗的油轮被列为冻结财产。自 8 月 24 日启动「经济弃儿行动」以来，美财政部已制裁 250 多个对象；更新的执法指引定于 12 月 15 日发布。",
    "sources": [
      [
        "Al-Monitor：Bessent vows 'reckoning' for Iran as sanctions push enters new phase",
        "https://www.al-monitor.com/originals/2026/12/bessent-vows-reckoning-iran-sanctions-push-enters-new-phase"
      ],
      [
        "IUX24：Bessent Says Iran Economy Collapsing Under Sanctions",
        "https://www.iux24.com/news/us-treasury-secretary-scott-bessent-says-iran-economy-is-collapsing-under-new-sanctions-20261208/"
      ]
    ]
  },
  {
    "id": "nvidia-teter-transcript-2026-12-09",
    "time": "2026-12-09T02:10:00+10:00",
    "sector": "ai",
    "tickers": [
      "NVDA"
    ],
    "title": "英伟达总法律顾问证词公布：称第一时间告知黄仁勋 Megaspeed 断供，与黄的说法矛盾",
    "summary": "众议院委员会公布英伟达总法律顾问 Tim Teter 的闭门证词笔录：他说 2025 年 10 月下令停止向新加坡客户 Megaspeed 供货后「马上」告诉了黄仁勋，而黄 12 月 1 日对议员说自己是「过了很久」才知道。Teter 还承认合规团队没有逐一核实每颗芯片，不能排除小规模转运。英伟达上周五、周一分别跌近 8% 和近 6%，黄仁勋 12 月 10 日还要出席众议院情报委员会闭门会议。",
    "sources": [
      [
        "The Boston Report",
        "https://thebostonreport.com/2026/12/08/nvidia-falls-teter-testimony-contradicts-huang-megaspeed"
      ],
      [
        "Bloomberg Law（12 月 3 日背景）",
        "https://news.bloomberglaw.com/federal-contracting/nvidias-top-lawyer-heads-into-lawmakers-grilling-on-compliance"
      ]
    ]
  },
  {
    "id": "us-midday-tesla-comcast-2026-12-09",
    "time": "2026-12-09T03:10:00+10:00",
    "sector": "general",
    "tickers": [
      "TSLA",
      "CMCSA",
      "CSCO",
      "COGT"
    ],
    "title": "美股午盘：三大指数小幅走低，特斯拉续跌约 3%，康卡斯特和思科涨约 7%",
    "summary": "截至美东上午 11:31，标普 500 跌 0.18% 至约 7210 点，道指跌 0.13%，纳指基本持平，10 年期美债收益率约 5.01%。特斯拉在与 SpaceX 合并告吹、周一大跌约 10% 后继续下跌约 3.3%，报约 356 美元；康卡斯特涨约 7%，思科涨约 6.8%，Cogent Biosciences 因 FDA 可能推迟审批跌约 29%。市场在等周三美联储议息结果。",
    "sources": [
      [
        "The Motley Fool",
        "https://www.fool.com/coverage/stock-market-today/2026/12/08/stock-market-midday-dec-8-tesla-extends-10-rout-as-nasdaq-struggles-ahead-of-fed-decision/"
      ]
    ]
  },
  {
    "id": "nvidia-form4-huang-trusts-correction-2026-12-09",
    "time": "2026-12-08T21:46:00+10:00",
    "sector": "ai",
    "tickers": [
      "NVDA"
    ],
    "title": "英伟达承认此前 SEC 文件有误：更正黄仁勋约 260 亿美元持股的信托安排",
    "summary": "据《财富》援引《纽约时报》报道，英伟达提交更正披露，承认原先的 Form 4 内部人持股文件有错，新文件写明黄仁勋通过此前未披露的信托和有限责任公司持有约 260 亿美元股票。公司发言人称原 Form 4 有错误、已更正。这发生在英伟达 10-Q 未按时提交、股价周一跌 5.72% 之后，文章未说两件事是否有关。",
    "sources": [
      [
        "Fortune",
        "https://fortune.com/2026/12/08/nvidia-sec-filings-jensen-huang-26-billion-tax-strategy/"
      ]
    ]
  },
  {
    "id": "anthropic-claude-cryptography-ban-2026-12-09",
    "time": "2026-12-09T04:24:00+10:00",
    "sector": "crypto",
    "tickers": [
      "COIN",
      "MSTR",
      "MARA"
    ],
    "title": "Anthropic 禁止用 Claude 研究破解主流加密算法，加密股跌幅收窄",
    "summary": "Anthropic 周二更新使用政策，禁止用 Claude 开发破解广泛使用的加密算法的新方法，或求解这些算法安全性所依赖的数学难题，理由是 AI 数学能力快速提升；新安全措施已在 Opus 5.5、Fable 5.2、Mythos 5.2 上生效，预计影响不到 0.006% 的会话。消息公布后 Coinbase、Strategy、MARA 跌幅收窄，比特币回升到约 4.76 万美元（上周六一度跌至约 4.1 万美元）。",
    "sources": [
      [
        "The Block",
        "https://www.theblock.co/news/markets/2026-12-08-anthropic-bans-claude-use-cryptography-451592"
      ],
      [
        "Yahoo Finance 直播",
        "https://finance.yahoo.com/markets/live/stock-market-today-tuesday-dec-8-dow-sp-500-nasdaq-091431911.html"
      ],
      [
        "Bloomberg",
        "https://www.bloomberg.com/news/articles/2026-12-08/anthropic-bans-its-claude-ai-from-attempts-to-break-cryptography"
      ]
    ]
  },
  {
    "id": "meta-muse-ember-1-1-price-cut-2026-12-09",
    "time": "2026-12-09T03:21:00+10:00",
    "sector": "ai",
    "tickers": [
      "META"
    ],
    "title": "Meta 发布更聪明更便宜的 Muse Ember 1.1，降价约三成挑战 OpenAI 和 Anthropic",
    "summary": "Meta 推出 Muse Ember 1.1，在 Artificial Analysis 智能指数上得 41 分（初版 36 分）。Meta 估计每个任务成本从约 0.14 美元降到 0.08 美元，并降价 30%：12 月 15 日前免费，之后每百万输入 token 0.07 美元、输出 0.35 美元，AI 模型价格战继续升温。",
    "sources": [
      [
        "Yahoo Finance 直播",
        "https://finance.yahoo.com/markets/live/stock-market-today-tuesday-dec-8-dow-sp-500-nasdaq-091431911.html"
      ]
    ]
  },
  {
    "id": "jpmorgan-dark-web-claim-banks-slide-2026-12-09",
    "time": "2026-12-09T04:20:00+10:00",
    "sector": "finance",
    "tickers": [
      "JPM"
    ],
    "title": "摩根大通跌至半年低点：网传暗网出售其数据库，银行称未发现证据",
    "summary": "网上有帖子称黑客论坛在出售摩根大通数据库访问权限，涉及超过 27 亿条记录，消息未经证实。摩根大通回应称「没有发现任何证据表明这是真的」。股价盘中最多跌约 3% 至 305.38 美元，创 6 月以来新低；KBW 银行指数盘中跌约 1.2%，连跌第四天。",
    "sources": [
      [
        "GuruFocus",
        "https://www.gurufocus.com/news/9245249/jpmorgan-jpm-shares-slip-on-unverified-report-of-possible-data-breach"
      ],
      [
        "GuruFocus",
        "https://www.gurufocus.com/news/9245381/jpm-stock-hits-intraday-low-as-major-us-banks-slide"
      ],
      [
        "Benzinga / Longbridge",
        "https://longbridge.com/en/news/308111971"
      ]
    ]
  },
  {
    "id": "bitcoin-46k-lags-altcoins-2026-12-09",
    "time": "2026-12-09T04:41:00+10:00",
    "sector": "crypto",
    "tickers": [
      "BTC",
      "COIN",
      "MSTR"
    ],
    "title": "比特币再跌回约 4.6 万美元，自 11 月底累计跌约 22%，跑输其他币",
    "summary": "雅虎财经午后报道，比特币在约 4.6 万美元附近，自 11 月底以来累计下跌约 22%，跌幅大于以太坊（约 15%）、XRP（约 17%）和 Solana（约 19%）。市场仍在消化加密行业为应对未来量子计算威胁而升级密码学的担忧。",
    "sources": [
      [
        "Yahoo Finance",
        "https://finance.yahoo.com/markets/live/stock-market-today-tuesday-dec-8-dow-sp-500-nasdaq-091431911.html"
      ]
    ]
  },
  {
    "id": "us-close-software-rally-fed-eve-2026-12-09",
    "time": "2026-12-09T07:19:00+10:00",
    "sector": "ai",
    "tickers": [
      "NVDA",
      "TSLA",
      "CRWD",
      "PLTR",
      "MSFT"
    ],
    "title": "美股收盘：软件股带动反弹，纳指涨 0.84%，但芯片指数三连跌、英伟达基本持平",
    "summary": "美联储议息会议首日，道指涨 318 点（+0.63%）至 50738.80，标普 500 涨 0.48%，纳指涨 0.84%，结束三连跌。CrowdStrike 涨约 7%、Palantir 涨约 4%、微软涨约 3%；费城半导体指数跌 0.65%，英伟达收盘基本持平（各家报道在跌 0.8% 到涨 0.4% 之间），特斯拉再跌约 1%–2%。市场等待周三利率决议，期货定价约 95% 概率加息 25 个基点。",
    "sources": [
      [
        "JBizNews",
        "https://jbiznews.com/dow-gains-318-points-as-fed-opens-two-day-meeting/"
      ],
      [
        "TipRanks",
        "https://www.tipranks.com/news/u-s-stocks-close-higher-and-snap-losing-streak"
      ]
    ]
  },
  {
    "id": "synopsys-q4-backlog-record-2026-12-09",
    "time": "2026-12-09T07:29:00+10:00",
    "sector": "ai",
    "tickers": [
      "SNPS"
    ],
    "title": "新思科技季报：订单积压一季增 30 多亿美元至创纪录约 140 亿，盘后涨约 6%",
    "summary": "芯片设计软件龙头新思科技第四财季营收 26.12 亿美元（去年同期 22.55 亿），非 GAAP 每股收益 4.42 美元。公司给出 2027 财年营收 111–112 亿美元、非 GAAP 每股收益 19.04–19.12 美元的指引。股价盘后涨约 6.4% 至约 447 美元，正常交易时段已涨 5.1%。",
    "sources": [
      [
        "Synopsys 新闻稿",
        "https://www.prnewswire.com/news-releases/synopsys-posts-financial-results-for-fourth-quarter-and-fiscal-year-2026-302960900.html"
      ],
      [
        "The Company Chronicle",
        "https://thecompanychronicle.com/story/synopsys-q4-backlog-14-billion-up-3-billion-design-ip-margin-33-percent-stock-jumps-december-8-2026"
      ]
    ]
  },
  {
    "id": "lululemon-q3-weak-guidance-footwear-exit-2026-12-09",
    "time": "2026-12-09T07:26:00+10:00",
    "sector": "general",
    "tickers": [
      "LULU"
    ],
    "title": "Lululemon 季报后盘后跌约 7%：第四季指引低于预期，明年上半年退出鞋类",
    "summary": "Lululemon 第三季营收 23.43 亿美元，同比降 9%，略高于预期的 23.1 亿；每股收益 1.74 美元，含 0.56 美元关税退款。第四季营收指引 30.3–31.3 亿美元，低于分析师平均预期 32.5 亿，公司还宣布 2027 年上半年停止卖鞋，第四季计提 3000–3500 万美元费用。股价盘后跌约 6.7% 至约 89.7 美元。",
    "sources": [
      [
        "AskTraders",
        "https://www.asktraders.com/analysis/lululemon-stock-falls-on-weak-guidance-and-footwear-exit/"
      ]
    ]
  },
  {
    "id": "us-close-movers-2026-12-09",
    "time": "2026-12-09T07:00:00+10:00",
    "sector": "ai",
    "tickers": [
      "NVDA",
      "MSFT",
      "CHTR",
      "APP",
      "SMCI"
    ],
    "lead": true,
    "title": "收盘快讯：软件股撑起大盘，标普 500 涨 0.48%，费城半导体指数跌 0.65%、英伟达连跌五天",
    "summary": "标普 500 收 7,257.08 点（+0.48%），纳指 +0.84%，道指 +0.63%。领涨的是软件和网络安全股：Charter 涨 11.5%、AppLovin 涨 11.4%、Fortinet 涨 9.6%；AutoZone 因国际同店销售不及预期跌 6.7% 领跌。费城半导体指数跌 0.65% 至 8,933.82，英伟达约 −0.6%，Super Micro 因英伟达律师证词跌 3.2%。周三美联储议息，市场几乎完全押注加息 25 个基点。",
    "sources": [
      [
        "美联社收盘数据（Yahoo Finance，经 Bigdata.com）",
        "https://app.bigdata.com/documents/BB65C9C0DF9E7032A975775A61A14C6B"
      ],
      [
        "Barchart 收盘报道（经 Bigdata.com）",
        "https://app.bigdata.com/documents/4A7C46CFBB90C7D81EBB7A17819D40BD"
      ],
      [
        "News1：费城半导体指数收盘（经 Bigdata.com）",
        "https://app.bigdata.com/documents/DEC8EA082A3B854909C2B493E2B3CC58"
      ]
    ]
  },
  {
    "id": "smci-megaspeed-indictment-2026-12-09",
    "time": "2026-12-09T07:34:00+10:00",
    "sector": "ai",
    "tickers": [
      "SMCI",
      "NVDA"
    ],
    "title": "美国扩大 AI 服务器走私中国案：起诉书新增 Megaspeed 相关人士，Super Micro 盘后反弹",
    "summary": "美国检方公布替代起诉书，指控一名替新加坡云公司 Megaspeed 办事的中国电子公司 CEO 与 Super Micro 联合创始人等人绕过合规，把约 25 亿美元的英伟达 AI 服务器运往中国。Super Micro 本身未被起诉，公司称早在 2025 年 2 月就拦下 Megaspeed、对方从来不是客户。股价白天跌约 5%，盘后回升约 4%–5%。",
    "sources": [
      [
        "Benzinga：Super Micro 回应起诉书（经 Bigdata.com）",
        "https://app.bigdata.com/documents/5946F160D43F6D83F8F945D77D078B61"
      ],
      [
        "ABBO News：起诉书细节（经 Bigdata.com）",
        "https://app.bigdata.com/documents/0FF3B98CDB3A76BCA0266DFCD5DB93EB"
      ]
    ]
  },
  {
    "id": "avav-q2-beat-2026-12-09",
    "time": "2026-12-09T07:12:00+10:00",
    "sector": "growth",
    "tickers": [
      "AVAV"
    ],
    "title": "无人机公司 AeroVironment 季报大超预期并上调全年指引，盘后涨 10%–13%",
    "summary": "AeroVironment 第二财季营收 5.495 亿美元（同比增 16%），调整后每股收益 0.89 美元，远高于预期的约 0.42 美元；订单 12 亿美元，在手资金订单创纪录 20 亿美元，同比增 80%。公司把 2027 财年营收指引上调到 21.75 亿–22.75 亿美元、每股收益 3.50–3.82 美元。股价今年以来跌约 57%，盘后涨约 10%–13%。",
    "sources": [
      [
        "The Fly：AeroVironment 季报（经 Bigdata.com）",
        "https://app.bigdata.com/documents/D58CCFD5FB6E3D4E90AD88EB60C81A15"
      ],
      [
        "MT Newswires：上调指引（经 Bigdata.com）",
        "https://app.bigdata.com/documents/536866D2B757B5CDDB625EAC241861FE"
      ],
      [
        "Yahoo Finance / Investing.com（经 Bigdata.com）",
        "https://app.bigdata.com/documents/54012D4BAF14F02753EB00409A863CBF"
      ]
    ]
  },
  {
    "id": "citi-consent-orders-2026-12-09",
    "time": "2026-12-09T05:31:00+10:00",
    "sector": "finance",
    "tickers": [
      "C"
    ],
    "title": "金融时报：监管机构年底前不解除花旗的整改令，花旗跌约 2%–3%",
    "summary": "据《金融时报》，美联储和货币监理署本月告诉花旗，进展还不够在年底前解除 2020 年起的整改令，要先修好监管数据报送问题。花旗称决定权在监管方，但公司已取得重大进展。整改令限制花旗做大型收购，消息出来后股价尾盘跌约 2%–3%。",
    "sources": [
      [
        "The Fly 转述金融时报（经 Bigdata.com）",
        "https://app.bigdata.com/documents/D73C326FD05BEE9EE625579D5CB239F5"
      ],
      [
        "路透（US News 转载，经 Bigdata.com）",
        "https://app.bigdata.com/documents/4507152332C474C0136E3E5280231BEE"
      ]
    ]
  },
  {
    "id": "broadcom-earnings-preview-2026-12-09",
    "time": "2026-12-09T07:34:00+10:00",
    "sector": "ai",
    "tickers": [
      "AVGO"
    ],
    "title": "博通周三盘后发财报：公司此前指引 AI 芯片收入约 217 亿美元，股价五天跌约 8.7%",
    "summary": "博通将在美东周三（布里斯班周四早上）收盘后公布财季报告。公司此前给出的指引是总收入约 348 亿美元、AI 半导体收入约 217 亿美元（同比增两倍多），毛利率约 73%，低于去年的约 78%。市场担心 AI 开支能否持续和利润率变薄，股价过去五个交易日跌约 8.7%，周二小涨约 0.6%。",
    "sources": [
      [
        "JournalArta",
        "https://journalarta.com/en/2026/12/09/broadcom-stock-steadies-near-312-a-day-before-its-21-7-billion-ai-revenue-test/"
      ],
      [
        "Morningstar",
        "https://www.morningstar.com/stocks/what-watch-broadcom-earnings-ai-jitters-pressure-shares"
      ]
    ]
  },
  {
    "id": "navan-q3-beat-2026-12-09",
    "time": "2026-12-09",
    "sector": "growth",
    "tickers": [
      "NAVN"
    ],
    "title": "差旅报销软件 Navan 季报超预期并给出明年指引，盘后涨约 12%",
    "summary": "Navan 第三财季收入 2.735 亿美元，同比增 40%，高于预期的约 2.544 亿；调整后每股亏 0.04 美元，好于预期的亏 0.06 美元。公司预计 2027 财年收入 9.63–9.65 亿美元（中值增约 37%），非 GAAP 营业利润 1.00–1.01 亿美元。股价周二收 28.75 美元（跌 1.57%），盘后涨约 11.8% 至 32.13 美元。",
    "sources": [
      [
        "Investing.com",
        "https://www.investing.com/news/transcripts/earnings-call-transcript-navan-tops-q3-2026-estimates-shares-jump-after-hours-93CH-5075009"
      ]
    ]
  },
  {
    "id": "asia-chips-open-lower-2026-12-09",
    "time": "2026-12-09T10:03:00+10:00",
    "sector": "ai",
    "tickers": [
      "NVDA",
      "MU",
      "SNDK"
    ],
    "title": "亚洲芯片股没跟美股反弹：韩国综指早盘跌约 1.6%，三星、SK 海力士跌逾 2%",
    "summary": "周三早盘韩国综指低开 1.63% 至 5241 点左右，日经 225 早盘跌约 1.4% 至约 59165 点。三星电子跌约 2.3%、SK 海力士跌约 2.1%、铠侠跌约 3.4%、软银跌约 2.4%。报道称隔夜美股主要靠软件股上涨，芯片股没有回升，加上市场等待美联储议息和英伟达延迟的季报，亚洲科技股承压。",
    "sources": [
      [
        "TradingKey",
        "https://www.tradingkey.com/analysis/stocks/more/262340597-japan-south-korea-stocks-kospi-nikkei-softbank-sk-hynix-samsung-kioxia-tradingkey"
      ],
      [
        "PiQ Markets",
        "https://piqmarkets.com/story/kospi-opens-1-63-lower-as-traders-await-nvidia-results-and-fed-decision"
      ]
    ]
  },
  {
    "id": "japan-chip-equipment-slump-2026-12-09",
    "time": "2026-12-09T12:04:00+10:00",
    "sector": "ai",
    "tickers": [
      "8035.T",
      "6525.T",
      "6857.T",
      "285A.T"
    ],
    "title": "日本芯片设备股午前重挫：东京电子跌近 8%，国际电气跌逾 9%，日经指数跌 1%",
    "summary": "美股前一晚反弹没能带动日本股市，周三上午日经 225 指数跌约 599 点（1.00%）至 59,413 点。芯片设备和存储股领跌：东京电子跌近 8%，国际电气（Kokusai Electric）跌逾 9%，铠侠跌近 6%，爱德万测试和 Screen 跌逾 4%，软银集团跌近 3%。路透称 MSCI 亚太（除日本）指数跌约 0.7%，市场在等英伟达 10-Q 和美联储利率决议。",
    "sources": [
      [
        "Panthere Group / RTTNews：Japanese Market Significantly Lower",
        "https://www.pantheregroup.com/2026/12/09/japanese-market-significantly-lower-113/"
      ],
      [
        "Business Recorder（路透）：Asian shares dip on tech losses as Nvidia, Fed jitters weigh",
        "https://www.brecorder.com/news/40452764/asian-shares-dip-on-tech-losses-as-nvidia-fed-jitters-weigh"
      ]
    ]
  },
  {
    "id": "ai-capex-forecast-cut-memory-targets-2026-12-09",
    "time": "2026-12-09T12:00:00+10:00",
    "sector": "ai",
    "tickers": [
      "005930.KS",
      "000660.KS",
      "ORCL"
    ],
    "title": "彭博行业研究把 2027–2030 年 AI 资本开支预测砍约四成，伯恩斯坦大降三星、SK 海力士目标价",
    "summary": "据首尔经济日报，彭博行业研究把 2027–2030 年 AI 资本开支预测从 1.27 万亿美元下调到约 7548 亿美元，降幅约 40%。伯恩斯坦把三星电子目标价从 44 万韩元砍到 23 万韩元，SK 海力士从 270 万韩元砍到 160 万韩元；过去一个月另有六家投行下调两家目标价。报道还提到甲骨文信用违约互换（CDS）溢价升到约 384.87 个基点的纪录高位。",
    "sources": [
      [
        "Seoul Economic Daily：Wall Street Cuts AI Capex Outlook 40%, Slashes Samsung, SK hynix Targets",
        "https://en.sedaily.com/economy/2026/12/09/wall-street-cuts-ai-capex-outlook-40-percent-slashes"
      ]
    ]
  },
  {
    "id": "rbnz-hikes-to-3pct-2026-12-09",
    "time": "2026-12-09T11:04:00+10:00",
    "sector": "world",
    "tickers": [],
    "title": "新西兰央行加息 25 个基点到 3.0%，并暗示还会再加",
    "summary": "新西兰联储周三一致决定把官方现金利率上调 25 个基点至 3.0%，符合多数经济学家预期，并把利率峰值预测从 3.2% 上调到 3.5%。央行预计通胀在第四季度见顶约 4.3%，主要受中东危机推高油价影响。新西兰元涨约 0.4% 至 0.5434 美元；美联储今晚也被普遍预期加息 25 个基点。",
    "sources": [
      [
        "Investing.com（路透）：New Zealand central bank raises cash rate 25 basis points to 3.0%, flags further hikes",
        "https://www.investing.com/news/economy-news/new-zealand-central-bank-raises-cash-rate-25-basis-points-to-30-flags-further-hikes-5075180"
      ]
    ]
  },
  {
    "id": "china-cpi-ppi-nov-20261209",
    "time": "2026-12-09T11:31:00+10:00",
    "sector": "world",
    "tickers": [],
    "title": "中国 11 月 CPI 同比涨 0.6% 符合预期，PPI 涨幅回落到 5.3%",
    "summary": "中国国家统计局公布，11 月 CPI 同比上涨 0.6%（10 月 0.7%），环比下降 0.2%，核心 CPI 持平在 0.8%。PPI 同比上涨 5.3%，比上月回落 0.4 个百分点，环比下降 0.3%，主要因为有色金属和原油价格回落。值得注意的是数据存储设备价格同比大涨 40.3%，电脑涨 22.9%，反映存储芯片涨价已传导到终端。",
    "sources": [
      [
        "长桥/华尔街见闻：中国 11 月 CPI 同比 0.6%，PPI 同比 5.3%",
        "https://longbridge.com/en/news/308140507"
      ],
      [
        "Finwire：China November CPI 0.6% y/y (expected 0.6%, prior 0.7%)",
        "https://finwire.io/news/stock-markets-news/china-november-cpi-06-yy-expected-06-prior-07"
      ]
    ]
  },
  {
    "id": "bitcoin-47k-gamestop-sells-20261209",
    "time": "2026-12-09T13:14:00+10:00",
    "sector": "crypto",
    "tickers": [
      "GME"
    ],
    "title": "比特币在美联储决议前企稳约 4.72 万美元，GameStop 披露已卖出全部比特币",
    "summary": "截至布里斯班时间中午前后，比特币小涨 0.8% 到约 47,199 美元，以太坊跌 1.8% 到约 1,413 美元，市场等待周三美联储议息结果。GameStop 披露上一季度卖出 3,858 枚比特币、回笼约 3.29 亿美元，另有约 864 枚用于交割看涨期权，已清空持币。",
    "sources": [
      [
        "Investing.com：Bitcoin steadies at $47k with Fed rate hike in focus; GameStop dumps all its coins",
        "https://www.investing.com/news/cryptocurrency-news/bitcoin-steadies-at-47k-with-fed-rate-hike-in-focus-gamestop-dumps-all-its-coins-5075286"
      ]
    ]
  },
  {
    "id": "us-futures-fall-trump-fed-20261209",
    "time": "2026-12-09T13:30:00+10:00",
    "sector": "world",
    "lead": true,
    "tickers": [
      "NVDA"
    ],
    "title": "美联储决议前美股期货走低：纳指 100 期货跌约 1.1%，特朗普发帖要求降息",
    "summary": "截至美东周二晚 10:30（布里斯班中午 13:30 前后），纳指 100 期货跌约 1.07%，标普 500 期货跌约 0.57%，道指期货跌约 0.35%。特朗普在 Truth Social 发帖要求美联储降息，称利率每高 1 个百分点，财政部就多付约 6,600 亿美元利息；但 CME FedWatch 显示周三加息 25 个基点的概率约 95%。10 年期美债收益率约 4.99%，接近 5%。",
    "sources": [
      [
        "GazeWire：U.S. Futures Fall Before Fed Rate Decision; Nvidia Woes Deepen",
        "https://gazewire.com/economy/macroeconomics/u-s-futures-decline-ahead-of-fed-rate-decision-as-trump-pressures-for-cuts"
      ],
      [
        "AP：Asian stocks fall despite a rebound in technology shares on Wall Street",
        "https://www.wsls.com/business/2026/12/09/asian-stocks-fall-despite-a-rebound-in-technology-shares-on-wall-street/"
      ]
    ]
  },
  {
    "id": "nvidia-10q-shelf-at-risk-20261209",
    "time": "2026-12-09",
    "sector": "ai",
    "tickers": [
      "NVDA"
    ],
    "title": "彭博：英伟达赶在周三期限前交季报，逾期可能失去快速发股发债的「储架注册」资格",
    "summary": "英伟达延迟的 10-Q 季报宽限期周三（美东）到期，公司表示不能再申请延期。如果逾期，可能失去 S-3 储架注册这一快速发股、发债的工具，改走 S-1 等更慢、更贵的流程。今年只有另外 3 家标普 500 公司错过季报期限，且都在宽限期内补交。英伟达未被指控违规，称正配合美国官方调查。",
    "sources": [
      [
        "Bloomberg：Nvidia Rushes to File 10-Q With Key Fundraising Tool at Risk",
        "https://www.bloomberg.com/news/articles/2026-12-09/nvidia-rushes-to-file-10-q-with-key-fundraising-tool-at-risk"
      ],
      [
        "KuCoin 快讯（转述彭博）",
        "https://www.kucoin.com/news/flash/nvidia-rushes-to-file-10-q-before-deadline-to-maintain-key-financing-tool"
      ]
    ]
  },
  {
    "id": "close-memory-chips-2026-12-08",
    "time": "2026-12-08T07:00:00+10:00",
    "sector": "ai",
    "tickers": [
      "SNDK",
      "MU",
      "NVDA",
      "GEV"
    ],
    "lead": true,
    "title": "收盘要点：费城半导体指数跌 3.96%，存储芯片股被「价格见顶」论砸低",
    "summary": "美东周一收盘，标普 500 跌 1.02%。伯恩斯坦下调美光评级、称内存价格 6 到 12 个月内见顶，闪迪跌 11.35% 居标普 500 跌幅首位，美光跌 6.73%；摩根大通称 AI 资本开支接近顶点，GE Vernova 跌 6.85%。11 个板块里只有通信服务上涨，Meta 涨近 4%。",
    "sources": [
      [
        "路透社收盘报道（MarketScreener）",
        "https://www.marketscreener.com/news/wall-street-drops-as-ai-growth-worries-mount-tesla-tumbles-ce7851d3dc8df422"
      ],
      [
        "NewsPim 全球市场报告（经 Bigdata.com）",
        "https://app.bigdata.com/documents/4E172845630B16DF2D045BFE8968D97B"
      ]
    ]
  },
  {
    "id": "chip-selloff-close-2026-12-08",
    "time": "2026-12-08T07:00:00+10:00",
    "sector": "ai",
    "tickers": [
      "NVDA",
      "MU",
      "AMD",
      "AVGO",
      "INTC"
    ],
    "title": "美股收盘：芯片股领跌，纳指跌 1.49%，英伟达跌 5.7%",
    "summary": "美东周一收盘，标普 500 跌 1.02%，纳斯达克跌 1.49%，道指跌 0.67%。英伟达因推迟提交季报、披露内控「重大缺陷」继续下跌，收跌 5.72%；美光盘中跌约 8%，AMD、英特尔盘中跌约 5%。市场还在等本周三的美联储议息结果。",
    "sources": [
      [
        "Yahoo Finance 收盘直播",
        "https://finance.yahoo.com/markets/live/stock-market-today-nasdaq-sp-500-and-dow-slide-as-chip-stocks-fall-bitcoin-stabilizes-163018137.html"
      ],
      [
        "美联社（CP24 转载）午盘报道",
        "https://www.cp24.com/news/money/2026/12/07/market-turmoil-hits-tech-again-as-nasdaq-slides-17-and-tesla-tumbles-10/"
      ]
    ],
    "lead": true
  },
  {
    "id": "fed-hike-week-ahead-2026-12-08",
    "time": "2026-12-08T01:41:00+10:00",
    "sector": "world",
    "tickers": [],
    "title": "本周美联储议息：期货定价 96% 概率再加息 25 个基点",
    "summary": "美联储周三（布里斯班周四清晨）公布利率决议，主席沃什会后召开记者会。据 Yahoo Finance 转载的 Proactive 报道，利率期货显示再加息 25 个基点的概率约 96%，市场更关心点阵图是否暗示 2027 年继续收紧。周四还有 11 月 CPI，预期整体通胀年率回落到 3.6%、核心升到 2.9%。",
    "sources": [
      [
        "Yahoo Finance（Proactive）：Week ahead",
        "https://finance.yahoo.com/economy/policy/articles/week-ahead-fed-decision-inflation-154100255.html"
      ]
    ]
  },
  {
    "id": "ai-week-broadcom-nvidia-2026-12-08",
    "time": "2026-12-08T01:41:00+10:00",
    "sector": "ai",
    "tickers": [
      "AVGO",
      "NVDA",
      "ADBE"
    ],
    "title": "芯片股本周看点：博通周三财报，英伟达 10-Q 同日到期",
    "summary": "博通和 Adobe 都在美东周三发财报。英伟达推迟的第三季度 10-Q 须在美东周三下午 5:30 前提交；黄仁勋周四还要出席众议院情报委员会的闭门听证。报道引用 XTB 分析师的话说，VIX 已在 21 以上，波动可能持续。",
    "sources": [
      [
        "Yahoo Finance（Proactive）：Week ahead",
        "https://finance.yahoo.com/economy/policy/articles/week-ahead-fed-decision-inflation-154100255.html"
      ]
    ]
  },
  {
    "id": "us-futures-nvda-rebound-2026-12-08",
    "time": "2026-12-08T19:01:00+10:00",
    "sector": "ai",
    "tickers": [
      "NVDA",
      "SOXX"
    ],
    "title": "美股期货回升：英伟达盘前涨约 1.9%，有望结束四连跌",
    "summary": "周二欧洲早盘，纳指 100 期货涨 0.7%、标普 500 期货涨 0.5%，芯片股 ETF 涨约 2%。英伟达隔夜交易涨约 1.9%，此前因黄仁勋风波和季报延迟连跌四天。美国 10 年期国债收益率升 2 个基点至 5.01%，市场等待周三美联储议息结果。",
    "sources": [
      [
        "Bloomberg via swissinfo.ch",
        "https://www.swissinfo.ch/eng/nasdaq-futures-rise-as-ai-trade-steadies,-oil-dips:-markets-wrap/92503536"
      ]
    ]
  },
  {
    "id": "munich-re-stanchart-cyberattacks-2026-12-08",
    "time": "2026-12-08T19:01:00+10:00",
    "sector": "crypto",
    "tickers": [],
    "title": "多家金融机构遭网络攻击：慕尼黑再保险关闭全部对外系统，渣打恢复网银",
    "summary": "慕尼黑再保险发现旗下多个业务实体遭网络攻击，作为预防措施在全球关闭所有面向互联网的系统。渣打银行在网络攻击导致长时间中断后正逐步恢复网上银行服务。大型金融机构接连出事，网络安全板块值得留意。",
    "sources": [
      [
        "Bloomberg via swissinfo.ch",
        "https://www.swissinfo.ch/eng/nasdaq-futures-rise-as-ai-trade-steadies,-oil-dips:-markets-wrap/92503536"
      ]
    ]
  },
  {
    "id": "asia-chips-rebound-2026-12-08",
    "time": "2026-12-08T17:23:00+10:00",
    "sector": "ai",
    "tickers": [
      "NVDA",
      "MU"
    ],
    "title": "亚洲芯片股反弹：东京电子涨 5.4%，软银涨 7.5%，韩国综指涨 2%",
    "summary": "隔夜美股芯片股大跌后，周二亚洲市场芯片设备和 AI 相关股回升：东京电子涨 5.4%、软银集团涨 7.5%、SK 海力士涨 2.9%、三星电子涨 0.8%，存储厂铠侠跌 2%。日经 225 涨 0.7% 至 60,012 点，韩国综指涨 2% 至 5,328 点，台股加权指数涨 0.2%。美股期货小幅走高，市场在等周三美联储议息。",
    "sources": [
      [
        "AP（KSAT 转载）：Asian stocks advance after Nvidia and other AI stocks drag Wall St lower",
        "https://www.ksat.com/business/2026/12/08/asian-stocks-advance-after-nvidia-and-other-ai-stocks-drag-wall-st-lower/"
      ]
    ]
  },
  {
    "id": "china-nov-exports-japan-gdp-2026-12-08",
    "time": "2026-12-08T15:10:00+10:00",
    "sector": "world",
    "tickers": [],
    "title": "中国 11 月出口同比增 30.2%，日本三季度 GDP 下修至年化 -0.8%",
    "summary": "美联社报道，中国 11 月出口同比增长 30.2%，今年贸易顺差接近 2025 年约 1.2 万亿美元的纪录。日本三季度 GDP 修正为年化萎缩 0.8%，初值为 -0.1%。美元兑日元在 160.4 附近，美国 10 年期国债收益率约 5.00%。",
    "sources": [
      [
        "AP（KSAT 转载）：Asian stocks advance after Nvidia and other AI stocks drag Wall St lower",
        "https://www.ksat.com/business/2026/12/08/asian-stocks-advance-after-nvidia-and-other-ai-stocks-drag-wall-st-lower/"
      ]
    ]
  },
  {
    "id": "nvda-board-10q-delay-2026-12-08",
    "time": "2026-12-08T17:48:00+10:00",
    "sector": "ai",
    "tickers": [
      "NVDA"
    ],
    "title": "英伟达部分董事想再推迟季报，周三提交期限前仍有变数",
    "summary": "据 Semafor 报道，英伟达部分董事希望先把财报和内控问题彻底查清，宁可错过美东周三（12 月 9 日）的 10-Q 提交期限；财务团队仍计划周三提交，但文件尚未定稿。可能的改动包括扩大风险和内控披露，甚至重新分类与新加坡客户 Megaspeed 相关的收入。若再逾期将违反 SEC 规则，可能限制融资和回购；英伟达周一收跌 5.7%，隔夜交易一度涨约 1.7%。",
    "sources": [
      [
        "StockAnalysis（转述 Semafor）",
        "https://stockanalysis.com/news/nvidia-directors-weigh-further-10-q-delay/"
      ],
      [
        "Investing.com",
        "https://ca.investing.com/news/economy-news/nvidia-filing-uncertainty-fed-decision-and-oil-prices--whats-moving-markets-5001006"
      ]
    ]
  },
  {
    "id": "hegseth-shutdown-ukraine-europe-2026-12-08",
    "time": "2026-12-08T12:09:00+10:00",
    "sector": "world",
    "tickers": [],
    "title": "华尔街日报：若政府停摆，五角大楼拟停止援乌并从欧洲撤出数千美军",
    "summary": "《华尔街日报》援引一份未签署的备忘录草案报道，如果国会在 12 月 11 日前没通过拨款，国防部长赫格塞斯可能暂停对乌克兰的全部支持（包括情报、后勤和弹药），并从欧洲撤出数千名美军。美军目前在欧洲约 7.8 万至 8 万人。两党僵持的焦点之一是对伊朗军事行动的拨款。",
    "sources": [
      [
        "Seoul Economic Daily",
        "https://en.sedaily.com/world/2026/12/08/hegseth-to-halt-all-ukraine-aid-if-budget-talks-fail"
      ],
      [
        "Yahoo News（转述 WSJ）",
        "https://www.yahoo.com/news/politics/articles/hegseth-plans-halt-ukraine-aid-001510756.html"
      ]
    ]
  },
  {
    "id": "us-stocks-23-hour-trading-2026-12-08",
    "time": "2026-12-08",
    "sector": "finance",
    "tickers": [
      "NDAQ",
      "ICE",
      "CBOE"
    ],
    "title": "美股进入每天 23 小时交易：纳斯达克和 NYSE Arca 本周开启夜盘",
    "summary": "纳斯达克从美东 12 月 6 日周日晚 9 点起开设夜盘（晚 9 点到次日凌晨 3:55），加上日盘后每周 5 天、每天交易约 23 小时；NYSE Arca 和 Cboe EDGX 也推出夜间交易，纽交所主板时间不变。所有交易所上市的股票和 ETF 都可在夜间交易，期权和期货时间不变。本周是第一个完整的夜盘交易周。",
    "sources": [
      [
        "StockTitan",
        "https://www.stocktitan.net/articles/nasdaq-23-hour-trading-night-session-december-2026"
      ],
      [
        "Investing.com",
        "https://ca.investing.com/news/economy-news/nvidia-filing-uncertainty-fed-decision-and-oil-prices--whats-moving-markets-5001006"
      ]
    ]
  },
  {
    "id": "treasury-yields-oil-2026-12-08",
    "time": "2026-12-08T20:25:00+10:00",
    "sector": "world",
    "tickers": [],
    "title": "美债收益率继续走高：10 年期约 5.02%，油价连跌四天",
    "summary": "美联储周三议息结束前，市场普遍预期再加息 25 个基点，美债收益率上行：2 年期约 4.82%，10 年期约 5.02%，30 年期约 5.38%。油价连续第四个交易日下跌，布伦特原油早盘跌约 0.6% 至约 89.3 美元，WTI 约 81 美元，霍尔木兹海峡航运担忧限制了跌幅。",
    "sources": [
      [
        "Eurasia Business News",
        "https://eurasiabusinessnews.com/2026/12/08/stock-market-today-december-8-2026-futures-rise-before-the-fed-meeting-after-two-tech-sell-offs/"
      ]
    ]
  },
  {
    "id": "bitcoin-rebound-48k-2026-12-08",
    "time": "2026-12-08T21:50:00+10:00",
    "sector": "crypto",
    "tickers": [
      "BTC",
      "ETH"
    ],
    "title": "比特币小幅反弹至约 4.8 万美元，但一周仍跌约两成",
    "summary": "据 CoinGecko 行情，比特币约 47,850 美元，24 小时涨约 1.1%，但 7 天前还在约 61,000 美元，一周跌约 20%。以太坊约 1,460 美元，24 小时跌约 1%。加密市场仍跟着科技股和加息预期走弱。",
    "sources": [
      [
        "CoinGecko",
        "https://www.coingecko.com/en/coins/bitcoin"
      ],
      [
        "Eurasia Business News",
        "https://eurasiabusinessnews.com/2026/12/08/stock-market-today-december-8-2026-futures-rise-before-the-fed-meeting-after-two-tech-sell-offs/"
      ]
    ]
  },
  {
    "id": "qatar-lng-tanker-iran-2026-12-08",
    "time": "2026-12-08T20:45:00+10:00",
    "sector": "world",
    "tickers": [],
    "title": "卡塔尔指伊朗袭击其 LNG 运输船「Umm Slal」，海湾航运风险再升温",
    "summary": "卡塔尔外交部周二指责伊朗袭击卡塔尔航运公司 Nakilat 旗下的液化天然气运输船 Umm Slal，称这是「危险的升级」；船只周一在海湾航行时被不明物体击中，英国海事机构称船上起火一度失控，船员无伤亡。卡塔尔是全球第二大 LNG 供应国，目前没有迹象显示出口会放缓；同日布伦特原油约 89 美元/桶，变化不大。",
    "sources": [
      [
        "The National",
        "https://www.thenationalnews.com/news/gulf/2026/12/08/qatar-accuses-iran-of-hitting-lng-tanker-in-gulf/"
      ],
      [
        "The Peninsula",
        "https://thepeninsulaqatar.com/article/08/12/2026/qatar-strongly-condemns-irans-targeting-of-qatari-gas-carrier-umm-slal"
      ],
      [
        "Eurasia Business News",
        "https://eurasiabusinessnews.com/2026/12/08/stock-market-today-december-8-2026-futures-rise-before-the-fed-meeting-after-two-tech-sell-offs/"
      ]
    ]
  },
  {
    "id": "iran-tankers-mines-bessent-2026-12-08",
    "time": "2026-12-08T12:13:00+10:00",
    "sector": "world",
    "tickers": [],
    "title": "伊朗称霍尔木兹海峡多艘油轮触雷起火，美财长今晚就对伊经济施压开发布会",
    "summary": "伊朗革命卫队称三艘走「未经授权航道」的油轮在霍尔木兹海峡触雷爆炸起火，伊朗海军另称一艘油轮触雷，路透暂无法核实。据 UKMTO 数据，本月已有至少 6 起商船遇袭，11 月约 30 起。美国财长贝森特定于美东时间周二 9:30（布里斯班周三 0:30）就「Operation Economic Outcast」对伊经济施压行动开发布会，他此前称伊朗月底前将失去全部石油收入；布伦特原油约 89–91 美元。",
    "sources": [
      [
        "AsiaOne / Reuters",
        "https://www.asiaone.com/asia/iran-says-four-oil-tankers-hit-mines-caught-fire-strait-hormuz"
      ],
      [
        "The Defense Post",
        "https://thedefensepost.com/2026/12/08/lng-tanker-ablaze-hormuz/"
      ],
      [
        "APA",
        "https://en.apa.az/america/bessent-to-hold-press-conference-on-us-economic-pressure-campaign-against-iran-540810"
      ],
      [
        "Newsquawk",
        "https://stocknow.ai/en/breaking-news/rkf31bll7c6pf15msxn8uoiu/newsquawk-daily-us-opening-news-8th-december-2026"
      ]
    ]
  },
  {
    "id": "uber-lyft-downgrade-comcast-upgrade-2026-12-08",
    "time": "2026-12-08T20:05:00+10:00",
    "sector": "general",
    "tickers": [
      "UBER",
      "LYFT",
      "CMCSA"
    ],
    "title": "盘前评级变动：Uber、Lyft 遭 MoffettNathanson 下调，康卡斯特获 Wolfe 上调",
    "summary": "MoffettNathanson 以增长放缓、盈利预期承压为由下调 Uber 和 Lyft 评级，两股盘前走低。Wolfe Research 看好 NBCUniversal 即将分拆，上调康卡斯特评级，股价盘前涨超 1%。",
    "sources": [
      [
        "MyAllies News",
        "https://news.apps.myallies.com/story/206416/pre-market-market-movers-tesla-cogent-biosciences-and-uber-face-declines-while"
      ]
    ]
  },
  {
    "id": "microsoft-ai-safety-law-2026-12-08",
    "time": "2026-12-08T22:00:00+10:00",
    "sector": "ai",
    "tickers": [
      "MSFT"
    ],
    "title": "微软呼吁国会 2027 年上半年通过 AI 安全法，允许政府叫停危险模型发布",
    "summary": "微软总裁布拉德·史密斯要求国会在 2027 年上半年两党合作通过「全面」的 AI 安全立法：最前沿模型发布前须接受政府测试，政府可叫停或推迟太危险的模型，并限制能破解加密等高危能力。微软还提议云服务商对申请前沿级算力的客户做类似银行的「了解你的客户」核查，成本主要落在数据中心运营商身上。",
    "sources": [
      [
        "GeekWire",
        "https://www.geekwire.com/2026/microsoft-calls-for-ai-safety-law-that-would-let-the-government-halt-dangerous-model-releases/"
      ],
      [
        "Yahoo Finance",
        "https://finance.yahoo.com/technology/article/microsoft-government-should-be-able-to-block-dangerous-ai-models-132417973.html"
      ]
    ]
  },
  {
    "id": "micron-stifel-target-cut-2026-12-08",
    "time": "2026-12-08T22:48:00+10:00",
    "sector": "ai",
    "tickers": [
      "MU"
    ],
    "title": "Stifel 把美光目标价从 1500 美元砍到 1000 美元，但维持买入",
    "summary": "Stifel 分析师 Brian Chin 将美光目标价下调约 33%，从 1500 美元降到 1000 美元，评级仍为买入。存储芯片股近期受「价格见顶」担忧打压，此前 BNP Paribas 等也已下调评级或目标价。",
    "sources": [
      [
        "Yahoo Finance 实时",
        "https://finance.yahoo.com/markets/live/stock-market-today-tuesday-dec-8-dow-sp-500-nasdaq-091431911.html"
      ]
    ]
  },
  {
    "id": "tesla-spacex-talks-end-2026-12-07",
    "time": "2026-12-07",
    "sector": "general",
    "tickers": [
      "TSLA",
      "SPCX"
    ],
    "title": "特斯拉与 SpaceX 终止合并谈判，双方谈不拢估值",
    "summary": "特斯拉和 SpaceX 在美东 12 月 7 日（周一）分别向监管机构提交文件，宣布结束合并谈判。特斯拉的文件说，双方的独立特别委员会「未能就条款达成一致，其中包括估值」。消息公布后特斯拉当天收跌约 10.4%，SpaceX 早盘一度跌约 2.9%。",
    "sources": [
      [
        "Yahoo Finance：SpaceX and Tesla end merger talks",
        "https://finance.yahoo.com/technology/articles/spacex-tesla-end-merger-talks-134330303.html"
      ],
      [
        "Forbes：Tesla and SpaceX terminate merger talks",
        "https://www.forbes.com/sites/siladityaray/2026/12/07/elon-musks-tesla-and-spacex-terminate-merger-talks-after-failing-to-agree-on-valuation/"
      ],
      [
        "CNBC：SpaceX and Tesla terminate merger talks",
        "https://www.cnbc.com/2026/12/07/spacex-and-tesla-terminate-merger-talks.html"
      ]
    ],
    "body": [
      [
        "发生了什么",
        "特斯拉在提交给美国证监会（SEC）的文件中说，双方特别委员会「未能就条款达成一致，其中包括估值」，并已解散特别委员会、结束顾问聘用。SpaceX 在自己的文件中说双方「无法就价格和其他条款达成一致」，之后会专注于独立发展。",
        [
          [
            "Forbes",
            "https://www.forbes.com/sites/siladityaray/2026/12/07/elon-musks-tesla-and-spacex-terminate-merger-talks-after-failing-to-agree-on-valuation/"
          ]
        ]
      ],
      [
        "谈判从什么时候开始",
        "据 Yahoo Finance 报道，马斯克在 10 月 20 日披露两家公司都成立了由独立董事组成的特别委员会来研究合并。这笔交易如果谈成，会是史上最大的企业合并之一。",
        [
          [
            "Yahoo Finance",
            "https://finance.yahoo.com/technology/articles/spacex-tesla-end-merger-talks-134330303.html"
          ]
        ]
      ],
      [
        "市场怎么看",
        "Wedbush 分析师 Dan Ives 称消息让人「震惊」，他认为特斯拉的估值需要高于每股 475 美元交易才谈得成，并说「交易将来某个时候仍可能发生，但现在显然搁置了」。分析师还提到 SpaceX 对美国政府的重要性、特斯拉在中国的工厂，以及争取特斯拉股东批准的难度。",
        [
          [
            "Yahoo Finance",
            "https://finance.yahoo.com/technology/articles/spacex-tesla-end-merger-talks-134330303.html"
          ]
        ]
      ],
      [
        "股价反应",
        "特斯拉 12 月 7 日收于 368.12 美元，跌 10.36%。不构成投资建议。",
        [
          [
            "Yahoo Finance 当日行情",
            "https://finance.yahoo.com/markets/live/stock-market-today-nasdaq-sp-500-and-dow-slide-as-chip-stocks-fall-bitcoin-stabilizes-163018137.html"
          ]
        ]
      ]
    ]
  }
];
