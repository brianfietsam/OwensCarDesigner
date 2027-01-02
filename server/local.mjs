/** The online garage on this computer, for tests: the real worker on Node's own SQLite instead of D1. */
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import worker from './worker.mjs';

export function localGarage() {
  const sql = new DatabaseSync(':memory:'); sql.exec(readFileSync(join(import.meta.dirname, 'schema.sql'), 'utf8'));
  const statement = (text, args = []) => ({
    bind: (...a) => statement(text, a), run: async () => { sql.prepare(text).run(...args); },
    first: async () => sql.prepare(text).get(...args) ?? null, all: () => ({ results: sql.prepare(text).all(...args) }),
  });
  const DB = {
    prepare: (text) => statement(text),
    batch: async (list) => { sql.exec('BEGIN'); try { const r = list.map((s) => s.all()); sql.exec('COMMIT'); return r; } catch (e) { sql.exec('ROLLBACK'); throw e; } },
  };
  return { sql, fetch: (url, init) => worker.fetch(new Request(url, init), { DB }) };
}

// node server/local.mjs [port], then VITE_GARAGE_URL=http://localhost:8787 npm run dev
if (process.argv[1] === import.meta.filename) {
  const garage = localGarage(), port = Number(process.argv[2] ?? 8787);
  createServer(async (q, r) => {
    const chunks = []; for await (const c of q) chunks.push(c);
    const a = await garage.fetch(`http://localhost${q.url}`, { method: q.method, headers: q.headers, ...(chunks.length ? { body: Buffer.concat(chunks) } : {}) });
    r.writeHead(a.status, Object.fromEntries(a.headers)).end(Buffer.from(await a.arrayBuffer()));
  }).listen(port, () => console.log(`Online garage on http://localhost:${port}`));
}
