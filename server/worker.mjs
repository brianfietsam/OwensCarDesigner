/**
 * The online garage: a Cloudflare Worker with a D1 database (binding DB) that keeps saved cars in step between devices.
 * There is one garage, shared by everyone who uses the app, and no accounts: anyone can add, change and remove cars.
 * It holds car settings only. Pictures are refused, so nobody can put one on someone else's screen.
 */
const DAY = 86_400_000, HOUR = 3_600_000, MAX_CARS = 1000, MAX_ROWS = 5000, MAX_CAR = 5000, MAX_PUSH = 10, MAX_BODY = 100_000, PAGE = 100, PUSHES_PER_HOUR = 300;
const HEADERS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type', 'access-control-allow-methods': 'POST', 'access-control-max-age': '86400', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' };

class Refusal extends Error { constructor(status, code) { super(code); this.status = status; } }
const refuse = (status, code) => { throw new Refusal(status, code); };

/** Counts one try and refuses when there were too many in the current window. */
async function limit(db, who, max, window) {
  const now = Date.now();
  const row = await db.prepare('INSERT INTO tries (who, n, until) VALUES (?1, 1, ?2) ON CONFLICT (who) DO UPDATE SET n = CASE WHEN until < ?3 THEN 1 ELSE n + 1 END, until = CASE WHEN until < ?3 THEN ?2 ELSE until END RETURNING n').bind(who, now + window, now).first();
  if (row.n > max) refuse(429, 'slow-down');
}
function check(c) {
  if (!c || typeof c.id !== 'string' || !/^[a-z0-9-]{8,40}$/.test(c.id) || !Number.isSafeInteger(c.updated) || c.updated < 0) refuse(400, 'bad-car');
  if (c.data === null) return;
  if (typeof c.data !== 'string' || c.data.length > MAX_CAR) refuse(400, 'bad-car');
  let d = null; try { d = JSON.parse(c.data); } catch { /* refused below */ }
  if (!d || typeof d.spec !== 'object' || !d.spec || Object.keys(d).some((k) => !['spec', 'at', 'ver'].includes(k))) refuse(400, 'bad-car');
}

/** Takes this device's changes and returns everything that changed since its last visit. The newest edit of a car wins. */
async function sync(db, body, ip) {
  const { since, changes } = body, now = Date.now();
  if (!Number.isSafeInteger(since) || since < 0 || !Array.isArray(changes) || changes.length > MAX_PUSH) refuse(400, 'bad-sync');
  changes.forEach(check);
  for (const c of changes) c.updated = Math.min(c.updated, now + DAY); // a device with a wrong clock must not win forever
  const ids = changes.map((c) => c.id), marks = ids.map(() => '?').join();
  if (changes.length) {
    await limit(db, ip, PUSHES_PER_HOUR, HOUR);
    const adds = changes.filter((c) => c.data !== null).length, have = await db.prepare(`SELECT COUNT(data) AS cars, COUNT(*) AS n FROM cars WHERE id NOT IN (${marks})`).bind(...ids).first();
    if ((adds && have.cars + adds > MAX_CARS) || have.n + changes.length > MAX_ROWS) refuse(409, 'full');
  }
  // One transaction, so a device can never skip a change that another one is still writing.
  const done = await db.batch([
    ...(changes.length ? [
      db.prepare('UPDATE counter SET seq = seq + ?').bind(changes.length),
      db.prepare('DELETE FROM cars WHERE data IS NULL AND updated < ?').bind(now - 90 * DAY), db.prepare('DELETE FROM tries WHERE until < ?').bind(now),
      ...changes.map((c, i) => db.prepare('INSERT INTO cars (id, updated, seq, data) VALUES (?, ?, (SELECT seq FROM counter) - ?, ?) ON CONFLICT (id) DO UPDATE SET updated = excluded.updated, seq = excluded.seq, data = excluded.data WHERE excluded.updated > cars.updated').bind(c.id, c.updated, i, c.data)),
    ] : []),
    db.prepare('SELECT seq FROM counter'),
    // A device can be ahead after the database was put back to an earlier moment. Then it gets everything again.
    db.prepare('SELECT id, updated, seq, data FROM cars WHERE seq > (SELECT CASE WHEN seq < ?1 THEN 0 ELSE ?1 END FROM counter) ORDER BY seq LIMIT ?2').bind(since, PAGE + 1),
    // A change that lost to a newer one must come back too, even if this device saw that newer one before.
    db.prepare(`SELECT id, updated, data FROM cars WHERE id IN (${marks})`).bind(...ids),
  ]);
  const [seq, news, mine] = done.slice(-3).map((r) => r.results), page = news.slice(0, PAGE), more = news.length > PAGE;
  const sent = new Map(changes.map((c) => [c.id, c.updated])), out = new Map();
  for (const r of [...mine, ...page]) if (sent.get(r.id) !== r.updated) out.set(r.id, { id: r.id, updated: r.updated, data: r.data });
  return { since: more ? page.at(-1).seq : seq[0].seq, more, changes: [...out.values()] };
}

export default {
  async fetch(request, env) {
    const reply = (status, body) => new Response(JSON.stringify(body), { status, headers: { ...HEADERS, 'content-type': 'application/json' } });
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: HEADERS });
    if (request.method !== 'POST' || new URL(request.url).pathname !== '/sync') return reply(404, { error: 'not-found' });
    try {
      const text = await request.text();
      if (text.length > MAX_BODY) refuse(413, 'too-big');
      let body = null; try { body = JSON.parse(text); } catch { /* refused below */ }
      if (!body || typeof body !== 'object') refuse(400, 'bad-body');
      return reply(200, await sync(env.DB, body, request.headers.get('cf-connecting-ip') ?? 'unknown'));
    } catch (e) {
      if (e instanceof Refusal) return reply(e.status, { error: e.message });
      console.error(e); return reply(500, { error: 'broken' });
    }
  },
};
