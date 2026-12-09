// 页眉最上面的双时钟：布里斯班时间 + 美东时间，并标出美股现在处于哪个时段。
const NY = "America/New_York";
const BNE = "Australia/Brisbane";
// 纽交所全天休市日（美东日期）。每年底补下一年。
const HOLIDAYS = new Set([
  "2026-12-25",
  "2027-01-01", "2027-01-18", "2027-02-15", "2027-03-26", "2027-05-31",
  "2027-06-18", "2027-07-05", "2027-09-06", "2027-11-25", "2027-12-24",
]);
// 提前到 13:00 收盘的日子。
const HALF_DAYS = new Set(["2026-12-24", "2027-11-26"]);
const WEEK = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];

function parts(date, timeZone) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone, year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", weekday: "short", hourCycle: "h23",
    }).formatToParts(date).map((x) => [x.type, x.value]),
  );
  const wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
  return { ymd: `${p.year}-${p.month}-${p.day}`, h: +p.hour, m: +p.minute, wd, hm: `${p.hour}:${p.minute}` };
}

const dur = (mins) => {
  const h = Math.floor(mins / 60), m = mins % 60;
  return h ? `${h}小时${m ? m + "分" : ""}` : `${m}分钟`;
};

// 返回 { label, tone, note }。tone: open / pre / post / closed
export function usSession(date = new Date()) {
  const ny = parts(date, NY);
  const t = ny.h * 60 + ny.m;
  const tradingDay = ny.wd >= 1 && ny.wd <= 5 && !HOLIDAYS.has(ny.ymd);
  const close = HALF_DAYS.has(ny.ymd) ? 13 * 60 : 16 * 60;
  if (!tradingDay) return { label: HOLIDAYS.has(ny.ymd) ? "假日休市" : "周末休市", tone: "closed", note: "" };
  if (t >= 9 * 60 + 30 && t < close) return { label: "交易中", tone: "open", note: `${dur(close - t)}后收盘` };
  if (t >= 4 * 60 && t < 9 * 60 + 30) return { label: "盘前", tone: "pre", note: `${dur(9 * 60 + 30 - t)}后开盘` };
  if (t >= close && t < 20 * 60) return { label: "盘后", tone: "post", note: "" };
  if (t < 4 * 60) return { label: "休市", tone: "closed", note: `${dur(9 * 60 + 30 - t)}后开盘` };
  return { label: "已收盘", tone: "closed", note: "" };
}

export function clockText(date = new Date()) {
  const b = parts(date, BNE), n = parts(date, NY);
  return { bne: `${b.hm} ${WEEK[b.wd]}`, ny: `${n.hm} ${WEEK[n.wd]}`, session: usSession(date) };
}

export function mountClocks(el) {
  if (!el) return;
  const tick = () => {
    const c = clockText();
    el.innerHTML =
      `<span class="clk"><small>布里斯班</small><b>${c.bne}</b></span>` +
      `<span class="clk"><small>美东</small><b>${c.ny}</b></span>` +
      `<span class="mkt ${c.session.tone}"><i></i>美股${c.session.label}` +
      (c.session.note ? `<small>${c.session.note}</small>` : "") + `</span>`;
  };
  tick();
  setInterval(tick, 20000);
  document.addEventListener("visibilitychange", () => !document.hidden && tick());
}
