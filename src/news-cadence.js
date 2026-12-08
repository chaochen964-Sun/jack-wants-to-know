export const NEWS_START_DAY = "2026-11-23";
export const NEWS_INTERVAL_DAYS = 3;
const DAY = 86_400_000;
export const NEWS_LOOKBACK_MS = NEWS_INTERVAL_DAYS * DAY;

// today is the Brisbane calendar date (the caller computes it in AEST).
export function isNewsCycleDay(today) {
  const elapsed = Date.parse(today + "T00:00:00Z") - Date.parse(NEWS_START_DAY + "T00:00:00Z");
  return elapsed >= 0 && elapsed % NEWS_LOOKBACK_MS === 0;
}
