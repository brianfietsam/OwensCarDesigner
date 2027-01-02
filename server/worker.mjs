/**
 * The online garage: a Cloudflare Worker with a D1 database (binding DB) that keeps saved cars in step between devices.
 * There are no accounts. A device gets a secret token for its garage, and lets another device in with a one-time code.
 * Only hashes of tokens and codes are stored.
 */
const DAY = 86_400_000, CODE_LIFE = 10 * 60_000, LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', MAX_CARS = 300, MAX_ROWS = 3000, MAX_CAR = 64_000, MAX_PUSH = 10, MAX_BODY = 800_000, PAGE = 20;
const HEADERS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'POST', 'access-control-max-age': '86400', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' };

class Refusal extends Error { constructor(status, code) { super(code); this.status = status; } }
const refuse = (status, code) => { throw new Refusal(status, code); };
const hex = (bytes) => [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
const random = () => hex(crypto.getRandomValues(new Uint8Array(32)));
const sha = async (text) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
/** 8 letters, without the ones that look alike. Bytes past the last full round are skipped, so every letter is equally likely. */
function newCode() {
  let code = ''; const top = 256 - (256 % LETTERS.length);
  while (code.length < 8) for (const b of crypto.getRandomValues(new Uint8Array(16))) if (b < top && code.length < 8) code += LETTERS[b % LETTERS.length];
  return code;
}
const ip = (request) => request.headers.get('cf-connecting-ip');

/** Counts one try and refuses when there were too many in the current window. */
async function limit(db, who, max, window) {
  const now = Date.now();
  const row = await db.prepare('INSERT INTO tries (who, n, until) VALUES (?1, 1, ?2) ON CONFLICT (who) DO UPDATE SET n = CASE WHEN until < ?3 THEN 1 ELSE n + 1 END, until = CASE WHEN until < ?3 THEN ?2 ELSE until END RETURNING n').bind(who, now + window, now).first();
  if (row.n > max) refuse(429, 'slow-down');
}
async function addDevice(db, garage) {
  const token = random(), now = Date.now();
  await db.batch([
    db.prepare('INSERT INTO devices (token, garage, seen) VALUES (?, ?, ?)').bind(await sha(token), garage, now),
    db.prepare('DELETE FROM tries WHERE until < ?').bind(now), db.prepare('DELETE FROM codes WHERE until < ?').bind(now),
  ]);
  return { token };
}
async function whoIs(db, request) {
  const sent = /^Bearer ([0-9a-f]{64})$/.exec(request.headers.get('authorization') ?? '')?.[1];
  if (!sent) refuse(401, 'unlinked');
  const token = await sha(sent), now = Date.now(), row = await db.prepare('SELECT garage, seen FROM devices WHERE token = ?').bind(token).first();
  if (!row) refuse(401, 'unlinked');
  if (row.seen < now - DAY) await db.prepare('UPDATE devices SET seen = ? WHERE token = ?').bind(now, token).run();
  return { garage: row.garage, token };
}

const ROUTES = {
  /** A new, empty garage with this device in it. */
  async '/new'(db, _body, request) {
    await limit(db, `new ${ip(request)}`, 20, DAY);
    const id = random(); await db.prepare('INSERT INTO garages (id, created) VALUES (?, ?)').bind(id, Date.now()).run();
    return addDevice(db, id);
  },
  /** A code that lets one more device in. A new code replaces the last one. */
  async '/code'(db, _body, request) {
    const { garage } = await whoIs(db, request), code = newCode(), until = Date.now() + CODE_LIFE;
    await db.prepare('INSERT INTO codes (garage, code, until) VALUES (?, ?, ?) ON CONFLICT (garage) DO UPDATE SET code = excluded.code, until = excluded.until').bind(garage, await sha(code), until).run();
    return { code, minutes: CODE_LIFE / 60_000 };
  },
  async '/link'(db, body, request) {
    await limit(db, `link ${ip(request)}`, 20, DAY / 96);
    if (typeof body.code !== 'string' || body.code.length > 20) refuse(400, 'bad-code');
    const row = await db.prepare('DELETE FROM codes WHERE code = ? AND until > ? RETURNING garage').bind(await sha(body.code), Date.now()).first();
    if (!row) refuse(403, 'wrong-code');
    return addDevice(db, row.garage);
  },
  /** When the last device leaves, nobody can reach the garage any more, so it goes too. */
  async '/unlink'(db, _body, request) {
    const { garage, token } = await whoIs(db, request), empty = 'NOT EXISTS (SELECT 1 FROM devices WHERE garage = ?1)';
    await db.batch([
      db.prepare('DELETE FROM devices WHERE token = ?').bind(token),
      ...['cars', 'codes'].map((t) => db.prepare(`DELETE FROM ${t} WHERE garage = ?1 AND ${empty}`).bind(garage)),
      db.prepare(`DELETE FROM garages WHERE id = ?1 AND ${empty}`).bind(garage),
    ]);
    return {};
  },
  /** Takes this device's changes and returns everything that changed since its last visit. The newest edit of a car wins. */
  async '/sync'(db, body, request) {
    const { garage } = await whoIs(db, request), { since, changes } = body;
    if (!Number.isSafeInteger(since) || since < 0 || !Array.isArray(changes) || changes.length > MAX_PUSH) refuse(400, 'bad-sync');
    for (const c of changes) {
      if (!c || typeof c.id !== 'string' || !/^[a-z0-9-]{8,40}$/.test(c.id) || !Number.isSafeInteger(c.updated) || c.updated < 0 || c.updated > 1e14) refuse(400, 'bad-car');
      if (c.data !== null && (typeof c.data !== 'string' || c.data.length > MAX_CAR)) refuse(400, 'bad-car');
    }
    const adds = changes.filter((c) => c.data !== null).map((c) => c.id);
    if (changes.length) {
      const have = await db.prepare(`SELECT COUNT(data) AS cars, COUNT(*) AS n FROM cars WHERE garage = ? AND id NOT IN (${adds.map(() => '?').join()})`).bind(garage, ...adds).first();
      if (adds.length && have.cars + adds.length > MAX_CARS) refuse(409, 'full');
      if (have.n + changes.length > MAX_ROWS) refuse(409, 'full');
    }
    // One transaction, so a device can never skip a change that another one is still writing.
    const done = await db.batch([
      db.prepare('UPDATE garages SET seq = seq + ? WHERE id = ?').bind(changes.length, garage),
      ...changes.map((c, i) => db.prepare('INSERT INTO cars (garage, id, updated, seq, data) VALUES (?1, ?2, ?3, (SELECT seq FROM garages WHERE id = ?1) - ?4, ?5) ON CONFLICT (garage, id) DO UPDATE SET updated = excluded.updated, seq = excluded.seq, data = excluded.data WHERE excluded.updated > cars.updated').bind(garage, c.id, c.updated, i, c.data)),
      db.prepare('SELECT seq FROM garages WHERE id = ?').bind(garage),
      db.prepare('SELECT id, updated, seq, data FROM cars WHERE garage = ? AND seq > ? ORDER BY seq LIMIT ?').bind(garage, since, PAGE + 1),
      // A change that lost to a newer one must come back too, even if this device saw that newer one before.
      db.prepare(`SELECT id, updated, data FROM cars WHERE garage = ? AND id IN (${changes.map(() => '?').join()})`).bind(garage, ...changes.map((c) => c.id)),
      db.prepare('SELECT COUNT(*) AS n FROM devices WHERE garage = ?').bind(garage),
    ]);
    const [seq, news, mine, devices] = done.slice(-4).map((r) => r.results), page = news.slice(0, PAGE), more = news.length > PAGE;
    const sent = new Map(changes.map((c) => [c.id, c.updated])), out = new Map();
    for (const r of [...mine, ...page]) if (sent.get(r.id) !== r.updated) out.set(r.id, { id: r.id, updated: r.updated, data: r.data });
    return { since: more ? page.at(-1).seq : seq[0].seq, more, devices: devices[0].n, changes: [...out.values()] };
  },
};

export default {
  async fetch(request, env) {
    const reply = (status, body) => new Response(JSON.stringify(body), { status, headers: { ...HEADERS, 'content-type': 'application/json' } });
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: HEADERS });
    const path = new URL(request.url).pathname;
    if (request.method === 'GET' && path === '/') return reply(200, { ok: true });
    const route = Object.hasOwn(ROUTES, path) ? ROUTES[path] : null;
    if (!route || request.method !== 'POST') return reply(404, { error: 'not-found' });
    try {
      const text = await request.text();
      if (text.length > MAX_BODY) refuse(413, 'too-big');
      let body = null; try { body = JSON.parse(text); } catch { /* refused below */ }
      if (!body || typeof body !== 'object') refuse(400, 'bad-body');
      return reply(200, await route(env.DB, body, request));
    } catch (e) {
      if (e instanceof Refusal) return reply(e.status, { error: e.message });
      console.error(path, e); return reply(500, { error: 'broken' });
    }
  },
};
