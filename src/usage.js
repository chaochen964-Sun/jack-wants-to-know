import { json } from "./core.js";
const initialized = new WeakMap();
async function ready(db) {
  if (!initialized.has(db))
    initialized.set(
      db,
      Promise.resolve()
        .then(() =>
          db
            .prepare(
              "CREATE TABLE IF NOT EXISTS portable_api_usage (id INTEGER PRIMARY KEY AUTOINCREMENT,at TEXT NOT NULL,service TEXT NOT NULL,operation TEXT NOT NULL,model TEXT,status TEXT NOT NULL,input_tokens INTEGER,output_tokens INTEGER,total_tokens INTEGER)",
            )
            .run(),
        )
        .catch((e) => {
          initialized.delete(db);
          throw e;
        }),
    );
  await initialized.get(db);
}
const count = (value) =>
  Number.isSafeInteger(value) && value >= 0 ? value : null;
export async function recordUsage(env, event) {
  // Logging never replays a provider request, including when a response lacks metering.
  try {
    await ready(env.DB);
    await env.DB.prepare(
      "INSERT INTO portable_api_usage(at,service,operation,model,status,input_tokens,output_tokens,total_tokens) VALUES(?,?,?,?,?,?,?,?)",
    )
      .bind(
        new Date().toISOString(),
        event.service,
        event.operation,
        event.model || null,
        event.status,
        count(event.inputTokens),
        count(event.outputTokens),
        count(event.totalTokens),
      )
      .run();
  } catch {
    console.warn("API usage metadata could not be saved");
  }
}
export async function usageApi(req, env) {
  await ready(env.DB);
  const before = Math.max(
    0,
    Number(new URL(req.url).searchParams.get("before")) || 0,
  );
  const rows = await env.DB.prepare(
    "SELECT * FROM portable_api_usage WHERE ?=0 OR id<? ORDER BY id DESC LIMIT 51",
  )
    .bind(before, before)
    .all();
  const stats = await env.DB.prepare(
    "SELECT COUNT(*) AS calls,COALESCE(SUM(total_tokens),0) AS tokens FROM portable_api_usage WHERE at>=?",
  )
    .bind(new Date(Date.now() - 30 * 86400000).toISOString())
    .first();
  return json({
    items: rows.results.slice(0, 50),
    next: rows.results.length > 50 ? rows.results[49].id : null,
    stats,
  });
}
