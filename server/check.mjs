/** Links two pretend devices in the live online garage, passes a car from one to the other, and cleans up. */
import assert from 'node:assert/strict';

const URL_ = process.argv[2] ?? 'https://owens-car-garage.brianfietsam9267.workers.dev';
const call = async (path, body, token = '') => {
  const r = await fetch(URL_ + path, { method: 'POST', body: JSON.stringify(body), headers: { origin: 'app://cars', 'content-type': 'application/json', authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(20_000) });
  return { status: r.status, cors: r.headers.get('access-control-allow-origin'), ...(await r.json()) };
};
const sync = (token, since = 0, changes = []) => call('/sync', { since, changes }, token);

const pre = await fetch(`${URL_}/sync`, { method: 'OPTIONS', headers: { origin: 'app://cars', 'access-control-request-method': 'POST', 'access-control-request-headers': 'authorization,content-type' } });
assert.equal(pre.status, 204); assert.match(pre.headers.get('access-control-allow-headers'), /authorization/);
const first = await call('/new', {}); assert.equal(first.status, 200, JSON.stringify(first)); assert.equal(first.cors, '*');
const phone = first.token; let pc = '';
try {
  const { code } = await call('/code', {}, phone), link = await call('/link', { code }); assert.equal(link.status, 200); pc = link.token;
  assert.equal((await call('/link', { code })).error, 'wrong-code');
  const cars = Array.from({ length: 10 }, (_, i) => ({ id: `check-car-${i}`, updated: 1000, data: JSON.stringify({ spec: { name: `Check ${i}` }, pic: 'x'.repeat(40_000) }) })); // as large as real cars get
  assert.equal((await sync(phone, 0, cars)).status, 200);
  const got = await sync(pc); assert.equal(got.devices, 2); assert.ok(cars.every((c) => got.changes.some((g) => g.id === c.id && g.data === c.data)), `${got.changes.length} cars came over`);
  await sync(pc, got.since, [{ id: 'check-car-0', updated: 2000, data: null }]); const back = await sync(phone, got.since); assert.deepEqual(back.changes, [{ id: 'check-car-0', updated: 2000, data: null }]);
  const lost = await sync(phone, back.since, [{ id: 'check-car-0', updated: 1500, data: '{}' }]); assert.equal(lost.changes[0].data, null);
} finally { for (const t of [phone, pc]) if (t) await call('/unlink', {}, t); }
assert.equal((await sync(pc)).error, 'unlinked');
console.log('The online garage works');
