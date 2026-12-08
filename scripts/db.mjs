import { DatabaseSync } from "node:sqlite";
export function openDB(filename) {
  const sqlite = new DatabaseSync(filename);
  sqlite.exec(
    "PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000",
  );
  function prepare(sql, values = []) {
    // D1 prepares entire batches lazily. Earlier statements may create a table used later.
    const perform = () => {
      const stmt = sqlite.prepare(sql);
      if (stmt.columns().length)
        return {
          results: stmt.all(...values),
          success: true,
          meta: { changes: 0 },
        };
      const r = stmt.run(...values);
      return {
        results: [],
        success: true,
        meta: { changes: r.changes, last_row_id: Number(r.lastInsertRowid) },
      };
    };
    return {
      bind(...v) {
        return prepare(sql, v);
      },
      first(column) {
        const row = sqlite.prepare(sql).get(...values);
        return column ? (row?.[column] ?? null) : (row ?? null);
      },
      all: perform,
      run: perform,
      raw() {
        return sqlite
          .prepare(sql)
          .all(...values)
          .map((row) => Object.values(row));
      },
    };
  }
  return {
    prepare,
    exec(sql) {
      return sqlite.exec(sql);
    },
    async batch(stmts) {
      sqlite.exec("BEGIN IMMEDIATE");
      try {
        const out = stmts.map((s) => s.run());
        sqlite.exec("COMMIT");
        return out;
      } catch (e) {
        sqlite.exec("ROLLBACK");
        throw e;
      }
    },
    close() {
      sqlite.close();
    },
  };
}
