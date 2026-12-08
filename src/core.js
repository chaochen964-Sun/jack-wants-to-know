export function json(value, status = 200) {
  return Response.json(value, {
    status,
    headers: {
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
export async function initCore(db) {
  await db.batch([db.prepare("CREATE TABLE IF NOT EXISTS portable_app_state (owner TEXT, name TEXT, value TEXT NOT NULL, PRIMARY KEY(owner,name))")]);
}
export async function getState(db, owner, name) {
  const row = await db
    .prepare("SELECT value FROM portable_app_state WHERE owner=? AND name=?")
    .bind(owner, name)
    .first();
  return row ? JSON.parse(row.value) : null;
}
export async function setState(db, owner, name, value) {
  await db
    .prepare(
      "INSERT INTO portable_app_state VALUES(?,?,?) ON CONFLICT(owner,name) DO UPDATE SET value=excluded.value",
    )
    .bind(owner, name, JSON.stringify(value))
    .run();
}
