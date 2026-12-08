// Protected archive and editorial workflow. Opening any view uses only saved records.
const sections = {
  news: "澳洲与国际",
  policy: "政策与生活",
  tech: "AI 与科技",
  property: "房价与物业",
  business: "餐饮生意机会",
};
const names = { ...sections, archive: "周报与资料库", updates: "报告更新" };
const week = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
const states = {
  running: "运行中",
  success: "已完成",
  succeeded: "已完成",
  ok: "已完成",
  failed: "失败",
  error: "失败",
  partial: "部分成功",
  empty: "本次无新增可用内容",
  retained: "已保留上次报告",
  skipped: "已跳过",
};
const e = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (ch) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        ch
      ],
  );
const q = encodeURIComponent;
const dateFormat = new Intl.DateTimeFormat("zh-CN", {
  timeZone: "Australia/Brisbane",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
const kind = (k) => (k === "weekly" ? "周报" : "日报");
const date = (input) => {
  if (!input) return "未知";
  if (/^\d{4}-\d\d-\d\d$/.test(input)) return input;
  const t = new Date(input);
  return Number.isNaN(t.getTime())
    ? String(input)
    : dateFormat.format(t) + "（布里斯班）";
};
function external(url, title) {
  try {
    const link = new URL(url);
    if (
      !["https:", "http:"].includes(link.protocol) ||
      link.username ||
      link.password
    )
      return "";
  } catch {
    return "";
  }
  return (
    '<a href="' +
    e(url) +
    '" target="_blank" rel="noopener noreferrer">' +
    e(title) +
    " ↗</a>"
  );
}
const panel = (title, body) =>
  '<section class="panel"><div class="panel-heading"><h2>' +
  e(title) +
  "</h2></div>" +
  body +
  "</section>";
const header = (title, actions = "") =>
  '<div class="page-head"><div><h1>' +
  e(title) +
  "</h1></div>" +
  actions +
  "</div>";
const empty = (text) => '<p class="empty">' + e(text) + "</p>";
const option = (key, label, sel) =>
  '<option value="' +
  e(key) +
  '"' +
  (String(key) === String(sel) ? " selected" : "") +
  ">" +
  e(label) +
  "</option>";
const field = (title, control) =>
  '<label class="field">' + e(title) + control + "</label>";
const text = (key, value = "", attrs = "") =>
  '<input name="' + e(key) + '" value="' + e(value) + '" ' + attrs + ">";
const area = (key) =>
  '<textarea name="' + key + '" maxlength="1500" rows="2"></textarea>';
const itemLink = (id, entry) =>
  "#archive/" + q(id) + (entry ? "~" + q(entry) : "");
const reportTitle = (r) =>
  r.title ||
  r.date + " " + (sections[r.section] || r.section) + " " + (r.section === "news" && r.kind === "daily" && r.date >= "2026-11-23" ? "三日刊" : kind(r.kind));
function savedReportNote(r) {
  if (r.section === "policy") {
    if (!r.policyVerified) return "历史报告";
    if (r.issues?.length) {
      if (r.kind === "weekly") {
        const missedDays = r.issues.some(issue => issue.startsWith("滚动七日中有 "));
        const failedSources = r.issues.some(issue => /来源失败/.test(issue));
        return [missedDays && "核查不足七天", failedSources && "有来源核查失败"].filter(Boolean).join("，") || "核查范围不完整";
      }
      return "部分来源失败";
    }
    if ((r.count ?? r.items?.length) === 0) return "已核实无新变化";
  }
  if ((r.count ?? r.items?.length) === 0) return "本版无收录";
  return r.issues?.length ? "本版有来源或覆盖范围限制" : "";
}
function runNote(run, available) {
  if (!run) return "";
  if (run.section === "policy" && run.message && ["success","partial","failed"].includes(run.state))
    return run.message;
  const parts = [states[run.state] || "状态未知", run.message];
  if (run.retained) parts.push("继续显示先前保存的" + kind(run.kind) + "。");
  else if (run.state === "empty" && run.reportId) parts.push("已保存本次状态。");
  else if (["empty","failed"].includes(run.state) && !run.reportId && !available) parts.push("暂无可打开的" + kind(run.kind) + "。");
  if (run.lastSuccess) parts.push("最近有内容的报告保存于 " + date(run.lastSuccess));
  return parts.filter(Boolean).join(" · ");
}
function runCoverage(run) {
  if (!Array.isArray(run.coverage) || !run.coverage.length) return "";
  const labels = {ok:"已查到内容",empty:"已核查，无收录",failed:"核查失败",unconfigured:"尚未配置",saved:"已保存的手动记录"};
  const rows = run.coverage.map(c => {
    if (run.section === "policy") {
      const checked = c.checkedAt ? "核查于 " + date(c.checkedAt) : "";
      const status = c.status === "ok" ? "已核实" : c.status === "failed" ? "来源未核实" : labels[c.status];
      return "<li>" + e([c.source, status, c.note, c.reason, checked].filter(Boolean).join(" · ")) + "</li>";
    }
    const info = [c.source || "来源未知", labels[c.status] || "状态未知"];
    if (Number.isInteger(c.count) && ["ok","empty","saved"].includes(c.status)) info.push(c.count + " 条");
    if (c.checkedAt) info.push("核查于 " + date(c.checkedAt));
    if (c.reason) info.push(c.reason);
    return "<li>" + e(info.join(" · ")) + "</li>";
  });
  return '<details class="settings-doc"><summary>查看本次来源核查（' + rows.length + '）</summary><ul>' + rows.join("") + '</ul></details>';
}
const reportCard = (r) =>
  '<a class="feed-item" href="' +
  e(itemLink(r.id)) +
  '"><div class="feed-meta"><span class="tag">' +
  e(kind(r.kind)) +
  "</span>" +
  e(r.date) +
  " · " +
  e(sections[r.section]) +
  " · 第 " +
  e(r.version) +
  " 版</div><h3>" +
  e(reportTitle(r)) +
  "</h3><p>收录 " +
  e(r.count ?? r.items?.length ?? 0) +
  " 条" + (savedReportNote(r) ? " · " + e(savedReportNote(r)) : "") + " · 生成于 " +
  e(date(r.generatedAt)) +
  "</p></a>";
const locator = (k, v) =>
  "/api/reports/" + k + (v ? "?" + new URLSearchParams(v) : "");
const button = (action, title, primary = false) =>
  '<button type="button" data-action="' +
  action +
  '"' +
  (primary ? ' class="primary"' : "") +
  ">" +
  e(title) +
  "</button>";
const translateButton = items => items.some(i=>i.translationPending) ?
  '<button type="button" data-report-translate>补译中文</button>' : "";
const itemMeta = (i) =>
  '<div class="feed-meta"><span class="tag">' +
  e(i.region || "地区待核实") +
  "</span>" +
  e(i.source || "来源未知") +
  " · " +
  e(i.publishedAt ? "发布 " + date(i.publishedAt) : "发布日期未知") +
  (i.languageLabel ? " · " + e(i.languageLabel) : "") +
  (i.sourceStale ? " · 沿用上次资料" : "") +
  "</div>";
function reportMeta(r) {
  return (
    '<div class="feed-meta"><span class="tag">' +
    kind(r.kind) +
    "</span>" +
    e(r.date) +
    " · 第 " +
    e(r.version) +
    " 版 · " +
    e(r.count ?? r.items?.length ?? 0) +
    " 条" + (savedReportNote(r) ? " · " + e(savedReportNote(r)) : "") + "</div><p>生成于 " +
    e(date(r.generatedAt)) +
    "<br>资料截至 " +
    e(date(r.cutoff)) +
    "</p>" +
    (r.issues?.length
      ? '<p class="status-note">' + r.issues.map(e).join("<br>") + "</p>"
      : "")
  );
}
function history(rows) {
  if (!rows?.length) return empty("暂无更新记录。");
  return [...rows]
    .sort((a, b) => String(b.started).localeCompare(String(a.started)))
    .slice(0, 35)
    .map(
      (r) =>
        '<div class="chat-entry"><div class="feed-meta">' +
        e(date(r.started)) +
        " · " +
        e(sections[r.section] || r.section) +
        " · " +
        kind(r.kind) +
        "</div><b>" +
        e(runNote(r)) +
        "</b>" + runCoverage(r) +
        (r.ended ? "<small>结束于 " + e(date(r.ended)) + "</small>" : "") +
        "</div>",
    )
    .join("");
}
export function itemFields(i) {
  const base = i.section === "policy" ? [
    ["适用地区", i.region], ["适用对象", i.audience], ["政策阶段", i.status || "待核实"],
    ["发布日期", i.publishedAt ? date(i.publishedAt) : "未注明"],
    ["生效日期", i.effectiveDate ? date(i.effectiveDate) : "未注明"],
    ...(i.eventDate && i.eventDate !== i.effectiveDate && i.eventDate !== i.publishedAt ? [["事件日期", date(i.eventDate)]] : []),
    [i.sourceStale ? "上次核实" : "核查时间", date(i.checkedAt || i.retrievedAt)],
  ] : [
    ["事件日期", date(i.eventDate)],
    ["发布日期", date(i.publishedAt)],
    ["核查时间", date(i.checkedAt || i.retrievedAt)],
  ];
  if (i.referencePeriod) base.push(["统计期间", i.referencePeriod]);
  const statistic = i.section === "property" && !i.manual && !i.listingFeed && (i.referencePeriod || /统计|成交量/.test(i.type || ""));
  if (["property", "business"].includes(i.section)) {
    base.push(
      ["地区", i.region],
      ["类别", i.type],
      ["价格类型", i.priceType],
      ["价格及币种", i.price],
      ...(statistic ? [["数据口径", "区域统计，非个别物业挂牌"]] : [["挂牌状态", i.status || "待核实"]]),
    );
    if (i.section === "property" && !statistic)
      base.push(["用途与审批", i.approval || "须向主管机构核实"]);
    if (i.section === "business")
      base.push(["租约", i.lease], ["经营信息", i.operations]);
  }
  return (
    '<dl style="display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 14px;margin:12px 0">' +
    base
      .map(
        ([k, v]) =>
          "<dt>" +
          e(k) +
          '</dt><dd style="margin:0;overflow-wrap:anywhere">' +
          e(v || "未知") +
          "</dd>",
      )
      .join("") +
    "</dl>"
  );
}
function itemSources(i) {
  if (i.section !== "policy" || i.manual) return external(i.url, i.source || "打开原始来源");
  const files = Array.isArray(i.officialLinks) ? i.officialLinks : [];
  const sources = [...files, {url:i.url,name:i.source}];
  const seen = new Set();
  const links = [];
  for (const s of sources) {
    if (!s?.url || seen.has(s.url)) continue;
    const link = external(s.url, s.name || "官方原文");
    if (link) { links.push("<li>" + link + "</li>"); seen.add(s.url); }
  }
  return links.length ? '<ul aria-label="官方来源">' + links.join("") + "</ul>" : '<p class="pale">官方链接待核实。</p>';
}
function policyReference(i) {
  const stale = i.sourceStale || i.checkStatus === "failed";
  return '<details class="settings-doc chat-entry"><summary>' + e(i.title) + " · " +
    e(i.historicalOnly ? "历史资料" : stale ? "上次核实" : (i.status || "阶段待核实")) + "</summary>" +
    (stale ? '<p class="status-note">' + e(i.region || "该地区") + (i.historicalOnly ? "现行版本未核实，备用公告仅证实以下历史修订。</p>" : "本次来源未核实，以下为上次核实的指引。</p>") : "") +
    "<p>" + e(i.summary) + "</p>" + (i.impact ? "<p>" + e(i.impact) + "</p>" : "") +
    (i.background ? "<p>背景 · " + e(i.background) + "</p>" : "") +
    (i.uncertainty ? "<p>" + e(i.uncertainty) + "</p>" : "") +
    itemFields(i) + itemSources(i) + "</details>";
}
function policyChange(i,reportId) {
  return '<div class="feed-item"><h3><a href="' + itemLink(reportId,i.id) + '">' + e(i.title) +
    "</a></h3><p>" + e(i.summary) + "</p>" + itemFields(i) + itemSources(i) + "</div>";
}
export function readItem(i) {
  const paragraphs = [
    ["发生了什么", i.summary || "来源仅提供标题，可在原文核对详情。"],
    ["背景", i.background],
    ["影响", i.impact],
    ["不同观点", i.views],
    ["不确定性", i.uncertainty],
  ];
  const analysis = paragraphs
    .filter(([, v]) => v)
    .map(([k, v]) => "<section><h2>" + k + "</h2><p>" + e(v) + "</p></section>")
    .join("");
  return (
    '<article class="article">' +
    itemMeta(i) +
    "<h1>" +
    e(i.title) +
    "</h1>" +
    analysis +
    (i.briefIncomplete ? '<p class="status-note">仅供查阅：缺少可核实的完整摘要，未计入本区新闻目标。</p>' : "") +
    (i.summaryTruncated ? '<p class="status-note">此处为截短摘要，不是完整报道；请打开原文查看完整内容。</p>' : "") +
    (paragraphs.slice(1).some(([, v]) => !v)
      ? '<p class="pale">部分背景、影响或不同观点尚无可核实资料，详见原始来源。</p>'
      : "") +
    (i.originalTitle
      ? '<details class="settings-doc"><summary>查看来源原文</summary><p dir="auto">' +
        e(i.originalTitle) +
        '</p><p dir="auto">' +
        e(i.originalSummary || "") +
        "</p></details>"
      : "") +
    "<section><h2>来源与时间</h2>" +
    itemFields(i) +
    itemSources(i) +
    "</section></article>"
  );
}
function askItem(ctx, i) {
  // Only send published material from this page. The private portfolio is kept separate.
  ctx.ask(
    i.title,
    [
      i.summary,
      i.background,
      i.impact,
      i.views,
      i.uncertainty,
      "地区 " + (i.region || "未知"),
      "来源 " + (i.source || "未知"),
      i.url,
      "发布 " + date(i.publishedAt),
      "核查 " + date(i.checkedAt || i.retrievedAt),
    ]
      .filter(Boolean)
      .join("\n"),
  );
}
function entryForm(section) {
  const policy = section === "policy",
    property = section === "property";
  const record = policy ? "政策" : property ? "物业" : "餐饮生意";
  const pick = (key, choices) =>
    '<select name="' +
    key +
    '">' +
    choices.map((v, i) => option(v, v, i === 0 ? v : null)).join("") +
    "</select>";
  return (
    '<details class="settings-doc" data-entry-box><summary>录入或更新' +
    record +
    '记录</summary><p>相同来源链接会更新已有记录。保存后可在本页核对，新一期报告会保留当时版本。</p><form class="stack" data-form="entry">' +
    field("标题", text("title", "", 'required maxlength="220"')) +
    field(
      "原始链接",
      text("url", "", 'required type="url" placeholder="https://…"'),
    ) +
    field("来源名称", text("source", "", 'required maxlength="120"')) +
    field(
      "适用地区",
      text("region", "", 'required maxlength="120" placeholder="例如 Ipswich"'),
    ) +
    field(
      policy ? "政策阶段" : "挂牌状态",
      pick(
        "status",
        policy
          ? ["待核实", "提案", "已通过", "已生效", "未推进", "已废止"]
          : ["待核实", "挂牌中", "已撤下", "已成交"],
      ),
    ) +
    (policy
      ? field("适用对象", text("audience")) +
        field("生效日期", text("effectiveDate", "", 'type="date"'))
      : field(
          "挂牌类别",
          text(
            "type",
            "",
            'placeholder="' +
              (property
                ? "商业物业、duplex、rooming house、granny flat"
                : "餐馆、咖啡店、外卖店") +
              '"',
          ),
        ) +
        field(
          "价格类型",
          pick("priceType", ["未知", "挂牌要价", "成交价", "租金"]),
        ) +
        field(
          "金额与币种",
          text(
            "price",
            "",
            'maxlength="100" placeholder="例如 AUD 300,000；未披露可留空"',
          ),
        ) +
        (property
          ? field("批准用途与核验依据", area("approval"))
          : field("租约信息", area("lease")) +
            field("经营信息", area("operations")))) +
    field("事件日期", text("eventDate", "", 'type="date"')) +
    field("发布日期", text("publishedAt", "", 'type="date"')) +
    field("摘要", area("summary")) +
    (policy ? field("依据或尚未确定的事项", area("uncertainty")) : "") +
    '<div class="button-row"><button class="primary">保存核查记录</button></div><p role="status"></p></form></details>'
  );
}

export async function renderReports(root, ctx, section = "news", sub = "") {
  const { api } = ctx;
  function bindForm(form, handler) {
    if (!form) return;
    form.onsubmit = async (ev) => {
      ev.preventDefault();
      const submit = form.querySelector("button:not([type=button])"),
        note = form.querySelector("[role=status]");
      if (submit.disabled) return;
      const data = Object.fromEntries(new FormData(form));
      submit.disabled = true;
      if (note) note.textContent = "处理中…";
      try {
        await handler(data, form);
        if (note?.isConnected) note.textContent = "已保存。";
      } catch (error) {
        if (note) note.textContent = error.message || "操作未完成。";
        else ctx.toast(error.message);
      } finally {
        submit.disabled = false;
      }
    };
  }
  function bindTranslate(r,itemId) {
    const control=root.querySelector("[data-report-translate]");
    if(!control)return;
    control.onclick=async()=>{
      if(control.disabled)return;
      control.disabled=true;
      control.textContent="正在补译…";
      try {
        const res=await api("/api/reports/translate",{id:r.id,...(itemId ? {itemId} : {})});
        if(root.isConnected){
          await renderReports(root,ctx,section,sub);
          ctx.toast("本次补译 "+res.translated+" 条，本版还有 "+res.remaining+" 条待译。");
        }
      } catch(err) {
        control.disabled=false;
        control.textContent="补译中文";
        ctx.toast(err.message||"补译暂未完成。");
      }
    };
  }
  async function refresh(button, section, kind) {
    if (button.disabled) return;
    button.disabled = true;
    const before = button.textContent;
    button.textContent = "正在生成…";
    try {
      const result = await api("/api/reports/refresh", { section, kind });
      ctx.toast(result.message || states[result.state || result.status] || "已完成本次更新检查。");
      if (root.isConnected)
        ctx.go(
          result?.id
            ? "archive/" + result.id
            : location.hash.slice(1) || section,
        );
    } catch (err) {
      ctx.toast(err.message || "未能完成更新，请查看最近更新记录。");
      if (root.isConnected) {
        const msg = document.createElement("p");
        msg.className = "status-note";
        msg.textContent = err.message || "未能完成更新，请查看最近更新记录。";
        button.closest("section")?.append(msg);
      }
    } finally {
      button.disabled = false;
      button.textContent = before;
    }
  }
  function bindFavorite(b, id, current) {
    b?.setAttribute("aria-pressed", String(current));
    if (!b) return;
    b.onclick = async () => {
      if (b.disabled) return;
      b.disabled = true;
      try {
        await api("/api/reports/favorite", { id, enabled: !current });
        current = !current;
        b.textContent = current ? "已收藏此版" : "收藏此版";
        b.setAttribute("aria-pressed", String(current));
      } catch (error) {
        ctx.toast(error.message);
      } finally {
        b.disabled = false;
      }
    };
  }
  if (section === "archive" && sub) {
    const [id, itemId] = sub.split("~"),
      { report: r, favorite } = await api(locator("detail", { id }));
    if (!r) {
      root.innerHTML = empty("没有找到这份报告。");
      return;
    }
    const item = itemId
      ? (r.items || []).find((i) => String(i.id) === itemId)
      : null;
    if (itemId && !item) {
      root.innerHTML =
        empty("没有找到这一条资料。") +
        '<a href="' +
        itemLink(id) +
        '">返回这份报告</a>';
      return;
    }
    const entries = r.items || [];
    const oldPolicy = r.section === "policy" && !r.policyVerified;
    root.innerHTML =
      '<div class="stack"><div class="button-row"><a href="#archive">← 资料库</a>' +
      (item ? '<a href="' + itemLink(id) + '">整份报告</a>' : "") +
      "</div>" +
      (oldPolicy ? '<p class="status-note">历史报告，保留生成时的政策资料。<a href="#policy">查看现行指引</a></p>' : "") +
      (item
        ? panel(
            "报道详情",
            readItem({ ...item, section: item.section || r.section }) +
              '<div class="button-row">' + translateButton([item]) +
              button("ask", "问 AI", true) +
              "</div>",
          )
        : panel(
            reportTitle(r),
            reportMeta(r) +
              '<div class="button-row">' + translateButton(entries) +
              button("fav", favorite ? "已收藏此版" : "收藏此版") +
              button("ask", "问 AI", true) +
              "</div>" +
              (entries
                .map(
                  (i) =>
                    r.section === "policy" ? policyChange({...i,section:"policy"},r.id) :
                    '<a class="feed-item" href="' +
                    itemLink(r.id, i.id) +
                    '">' +
                    itemMeta(i) +
                    "<h3>" +
                    e(i.title) +
                    "</h3><p>" +
                    e(i.summary || "") +
                    "</p></a>",
                )
                .join("") || empty(r.section === "policy" && r.policyVerified
                  ? (r.issues?.length ? "本期未收录已核实的新变化。" : "本期已核实无新变化。")
                  : "此版本未收录资料。")),
          )) +
      "</div>";
    bindTranslate(r,item?.id);
    if (!item)
      bindFavorite(root.querySelector("[data-action=fav]"), r.id, favorite);
    root.querySelector("[data-action=ask]").onclick = () =>
      item
        ? askItem(ctx, item)
        : ctx.ask(
            reportTitle(r),
            [
              r.date,
              ...entries
                .slice(0, 12)
                .map((i) =>
                  [i.title, i.summary, i.source, i.url]
                    .filter(Boolean)
                    .join(" "),
                ),
            ].join("\n"),
          );
    return;
  }
  if (section === "archive") {
    root.innerHTML =
      header(names.archive, '<a class="section-link" href="#research">我的公司研究 →</a>') +
      '<section class="panel narrow"><form class="stack" data-filter>' +
      field(
        "检索报告与资料",
        text(
          "q",
          "",
          'type="search" maxlength="120" placeholder="输入事件、地区或关键词"',
        ),
      ) +
      '<div class="button-row">' +
      field(
        "板块",
        '<select name="section">' +
          option("", "全部板块", "") +
          Object.entries(sections)
            .map(([k, n]) => option(k, n, null))
            .join("") +
          "</select>",
      ) +
      field(
        "周期",
        '<select name="kind">' +
          option("", "全部周期", "") +
          option("daily", "日报", null) +
          option("weekly", "周报", null) +
          "</select>",
      ) +
      '<label><input name="favorites" type="checkbox" value="1"> 只看收藏</label><button class="primary">搜索</button></div></form><div data-archive aria-live="polite"></div></section>';
    const form = root.querySelector("[data-filter]"),
      box = root.querySelector("[data-archive]");
    let generation = 0,
      offset = 0,
      active = {};
    async function list(more = false) {
      const current = ++generation;
      if (!more) {
        offset = 0;
        active = Object.fromEntries(
          [...new FormData(form)].filter(([, v]) => v),
        );
        box.innerHTML = empty("正在读取历史版本…");
      }
      const mdl = await api(
        locator("archive", { ...active, offset: String(offset) }),
      );
      if (current !== generation) return;
      const chunk = mdl.reports || [];
      if (!more) box.replaceChildren();
      else box.querySelector("button")?.remove();
      box.insertAdjacentHTML(
        "beforeend",
        chunk.map(reportCard).join("") ||
          (!offset ? empty("没有符合条件的历史报告。") : ""),
      );
      offset += chunk.length;
      if (mdl.more && chunk.length) {
        box.insertAdjacentHTML("beforeend", button("more", "加载更多历史版本"));
        box.querySelector("button").onclick = async (ev) => {
          ev.target.disabled = true;
          try {
            await list(true);
          } catch (err) {
            ev.target.disabled = false;
            ctx.toast(err.message);
          }
        };
      }
    }
    const search = (ev) => {
      ev.preventDefault();
      list().catch((err) => {
        box.textContent = err.message;
      });
    };
    form.onsubmit = search;
    form.onchange = (ev) => {
      if (ev.target.name !== "q") search(ev);
    };
    await list();
    return;
  }

  if (section === "updates") {
    const { schedules, runs } = await api("/api/reports/settings");
    const weeklyDays = (n) => week.map((d, i) => option(i, d, n)).join("");
    const blocks = (schedules || []).map((s) => {
      const row =
        '<form class="stack" data-form="settings" data-section="' +
        e(s.section) +
        '"><div class="button-row">' +
        field(s.section === "news" ? "三日刊到期时间" : "日报到期时间", text("daily", s.daily, 'type="time" required')) +
        field("周报到期时间", text("weekly", s.weekly, 'type="time" required')) +
        field(
          "周报发布日",
          '<select name="weekday">' + weeklyDays(s.weekday) + "</select>",
        ) +
        '<label><input type="checkbox" name="enabled" ' +
        (Number(s.enabled) ? "checked" : "") +
        "> 开启本板块定时</label></div>" +
        '<div class="button-row"><button class="primary">保存时间</button></div><p role="status"></p></form>' +
        '<div class="button-row"><button type="button" data-refresh="daily" data-section="' +
        e(s.section) +
        '">' + (s.section === "news" ? "手动生成三日刊" : "手动生成日报") + '</button><button type="button" data-refresh="weekly" data-section="' +
        e(s.section) +
        '">手动生成周报</button></div>';
      return panel(sections[s.section] || s.section, row);
    });
    root.innerHTML =
      header(names.updates) +
      '<div class="stack narrow"><p class="pale">使用布里斯班时间。云任务每小时半点检查一次。默认日报 07:00 到期，约 07:30 生成。澳洲新闻自 11 月 23 日起每三天更新一次。实际执行时间见最近更新记录。</p>' +
      blocks.join("") +
      panel("最近更新记录", history(runs)) +
      "</div>";
    root.querySelectorAll("[data-form=settings]").forEach((f) =>
      bindForm(f, async (data) => {
        await api("/api/reports/settings", {
          section: f.dataset.section,
          daily: data.daily,
          weekly: data.weekly,
          weekday: Number(data.weekday),
          enabled: f.elements.enabled.checked,
        });
      }),
    );
    root
      .querySelectorAll("[data-refresh]")
      .forEach(
        (b) =>
          (b.onclick = () => refresh(b, b.dataset.section, b.dataset.refresh)),
      );
    return;
  }
  if (!Object.hasOwn(sections, section)) {
    root.innerHTML = empty("没有找到该板块。");
    return;
  }
  const data = await api(locator("section", { section }));
  const r = data.report,
    rows = data.entries || [],
    items = r?.items || [],
    runs = [...(data.runs || [])].sort((a, b) =>
      String(b.started).localeCompare(String(a.started)),
    );
  const writable = ["policy", "property", "business"].includes(section);
  const isPolicy = section === "policy";
  const policyReferences = isPolicy ? (data.policyReferences || []) : [];
  const types = {
    policy: "手动核查记录",
    property: "物业挂牌观察",
    business: "餐饮挂牌观察",
  };
  const editedMeaning = {
    policy: "用官方文件核对阶段、适用对象和生效日。",
    property:
      "关注 Ipswich 商业物业、duplex、rooming house 和附设 granny flat 的机会。批准用途应以主管机构文件核实。",
    business:
      "优先查看 Ipswich 及大布里斯班转让机会。租约、营收与权利转让条件需分别核查。",
  };
  const renderRows = (entries) =>
    entries.length
      ? entries
          .map((i) => {
            const index = rows.indexOf(i);
            return (
              '<details class="settings-doc chat-entry"><summary>' +
              e(i.title) +
              "</summary>" +
              itemMeta(i) +
              "<p>" +
              e(i.summary || "尚无补充摘要。") +
              "</p>" +
              itemFields({ ...i, section }) +
              (isPolicy ? itemSources({ ...i, section }) : external(i.url, i.source || "原始链接")) +
              '<div class="button-row"><button type="button" data-edit="' +
              index +
              '">更新核查记录</button><button type="button" data-ask-entry="' +
              index +
              '">问 AI</button></div></details>'
            );
          })
          .join("")
      : empty("目前没有符合条件的已核查记录。");
  const renderItems = (filtered) =>
    filtered
      .map(
        (i) =>
          isPolicy ? policyChange({...i,section},r.id) :
          '<a class="feed-item" href="' +
          itemLink(r.id, i.id) +
          '">' +
          itemMeta(i) +
          "<h3>" +
          e(i.title) +
          "</h3><p>" +
          e(i.summary || "") +
          "</p></a>",
      )
      .join("") || empty(isPolicy ? "没有匹配的政策变化。" : "目前没有匹配的已存报道。");
  const dailyRun = runs.find(x => x.kind === "daily");
  const policyCheckFailed = isPolicy && dailyRun?.state === "failed";
  const renderReferences = (entries) => entries.map(i => policyReference({...i,section})).join("") ||
    empty(policyReferences.length ? "没有匹配的指引。" : "尚无已核实的现行指引。");
  const filters =
    '<label class="field">筛选本页资料<input class="search-field" type="search" data-query placeholder="按标题、地区或来源查找"></label>';
  const quick = (
    section === "news"
      ? ["布里斯班", "澳洲", "中国", "美国", "欧洲"]
      : section === "property"
        ? ["Ipswich", "duplex", "rooming house", "granny flat"]
        : section === "business"
          ? ["Ipswich", "大布里斯班"]
          : []
  )
    .map(
      (v) =>
        '<button type="button" data-filter-term="' +
        e(v) +
        '">' +
        e(({Ipswich:"伊普斯维奇",duplex:"双拼住宅","rooming house":"分租住宅","granny flat":"附属住宅"})[v] || v) +
        "</button>",
    )
    .join("");
  root.innerHTML =
    header(
      names[section],
      '<a class="section-link" href="#updates">更新设置 →</a>',
    ) +
    '<div class="stack"><section class="panel"><div class="panel-heading"><h2>已保存的报告</h2><a class="section-link" href="#archive">历史版本 →</a></div>' +
    (r && (!isPolicy || r.policyVerified)
      ? '<h3><a href="' +
        itemLink(r.id) +
        '">' +
        e(reportTitle(r)) +
        "</a></h3>" +
        (policyCheckFailed ? '<p class="pale">此链接打开上次保存的报告。</p>' : reportMeta(r))
      : isPolicy ? "<p>尚无按现行指引核查的日报。</p>" : "<p>这个板块还没有生成报告。</p>") +
    (dailyRun
      ? '<p class="status-note">' + (section === 'news' ? '最近三日刊检查 · ' : '最近日报检查 · ') + e(date(dailyRun.ended || dailyRun.started)) +
        ' · ' + e(runNote(dailyRun, Boolean(r))) + '</p>' + runCoverage(dailyRun)
      : (section === 'news' ? '<p class="pale">尚无三日刊运行记录。</p>' : '<p class="pale">尚无日报运行记录。</p>')) +
    '<div class="button-row">' +
    translateButton(items) +
    button("daily", section === "news" ? "生成三日刊" : "生成日报", true) +
    button("weekly", "生成周报") +
    (r ? button("fav", data.favorite ? "已收藏此版" : "收藏此版") : "") +
    "</div></section>" +
    '<section class="panel">' +
    filters +
    (quick
      ? '<div class="button-row">' +
        quick +
        button("clear", "清除筛选") +
        "</div>"
      : "") +
    (isPolicy ? (r?.policyVerified && !policyCheckFailed && items.length
      ? '<h2>' + e(r.date) + ' 政策变化</h2><div data-items>' + renderItems(items) + "</div>" : "") +
      '<h2>现行指引</h2><div data-policy-references>' + renderReferences(policyReferences) + "</div>"
      : r ? "<div data-items>" + renderItems(items) + "</div>" : empty("报告生成后可在此筛选已保存的报道。")) +
    "</section>" +
    (writable
      ? panel(
          types[section],
          "<p>" +
            editedMeaning[section] +
            "</p>" +
            entryForm(section) +
            "<div data-entries>" +
            renderRows(rows) +
            "</div>",
        )
      : "") +
    panel(
      "来源与覆盖范围",
      (data.sources || [])
        .map(
          (s) =>
            '<div class="row-link">' +
            external(s.url, s.name || s.url) +
            " <small>" +
            e(s.region || "") +
            "</small></div>",
        )
        .join("") || empty("暂无已配置来源。"),
    ) +
    (runs.length
      ? '<details class="panel settings-doc"><summary>查看本板块更新记录</summary>' +
        history(runs) +
        "</details>"
      : "") +
    "</div>";
  if(r)bindTranslate(r);
  const filter = root.querySelector("[data-query]");
  const aliases = {
    布里斯班: ["brisbane"],
    澳洲: [
      "australia",
      "澳大利亚",
      "澳洲",
      "昆士兰",
      "queensland",
      "brisbane",
      "布里斯班",
    ],
    中国: ["china", "中国"],
    美国: ["united states", "美国"],
    欧洲: ["europe", "欧洲"],
    大布里斯班: ["brisbane", "布里斯班"],
  };
  function bindEntryRows() {
    root
      .querySelectorAll("[data-ask-entry]")
      .forEach(
        (b) =>
          (b.onclick = () => askItem(ctx, rows[Number(b.dataset.askEntry)])),
      );
    root.querySelectorAll("[data-edit]").forEach(
      (b) =>
        (b.onclick = () => {
          const box = root.querySelector("[data-entry-box]"),
            form = box.querySelector("form"),
            row = rows[Number(b.dataset.edit)];
          box.open = true;
          form.reset();
          form.dataset.editIndex = b.dataset.edit;
          for (const el of form.elements) {
            if (!el.name || row[el.name] == null) continue;
            const val = String(row[el.name]);
            el.value = el.type === "date" ? val.slice(0, 10) : val;
          }
          form.elements.title.focus();
          box.scrollIntoView({ block: "start" });
        }),
    );
  }
  function applyFilter() {
    const term = filter.value.trim().toLowerCase(),
      keys = [term, ...(aliases[term] || [])];
    const match = (i) =>
      keys.some((k) =>
        [
          i.title,
          i.originalTitle,
          i.summary,
          i.originalSummary,
          i.region,
          i.source,
          i.type,
          i.status,
          ...(isPolicy ? [i.audience, i.effectiveDate] : []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(k),
      );
    const articles = root.querySelector("[data-items]"),
      entries = root.querySelector("[data-entries]");
    if (articles) articles.innerHTML = renderItems(items.filter(match));
    const refs = isPolicy && root.querySelector("[data-policy-references]");
    if (refs) refs.innerHTML = renderReferences(policyReferences.filter(match));
    if (entries) {
      entries.innerHTML = renderRows(rows.filter(match));
      bindEntryRows();
    }
  }
  filter.oninput = applyFilter;
  root.querySelectorAll("[data-filter-term]").forEach(
    (b) =>
      (b.onclick = () => {
        filter.value = b.dataset.filterTerm;
        applyFilter();
      }),
  );
  const clear = root.querySelector("[data-action=clear]");
  if (clear)
    clear.onclick = () => {
      filter.value = "";
      applyFilter();
    };
  bindEntryRows();
  for (const k of ["daily", "weekly"]) {
    const b = root.querySelector("[data-action=" + k + "]");
    b.onclick = () => refresh(b, section, k);
  }
  if (r)
    bindFavorite(root.querySelector("[data-action=fav]"), r.id, data.favorite);
  bindForm(root.querySelector("[data-form=entry]"), async (value, form) => {
    const previous =
      form.dataset.editIndex !== undefined
        ? rows[Number(form.dataset.editIndex)]
        : null;
    await api("/api/reports/entry", { ...previous, section, ...value });
    ctx.toast("核查记录已保存。");
    if (root.isConnected) ctx.go(section);
  });
}
