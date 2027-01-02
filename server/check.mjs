/** Asks the live online garage for its cars, the way the apps do. It only reads: this is everyone's real garage. */
import assert from 'node:assert/strict';

const at = `${process.argv[2] ?? 'https://owens-car-garage.brianfietsam9267.workers.dev'}/sync`, origin = 'app://cars';
const ask = (body) => fetch(at, { method: 'POST', body: JSON.stringify(body), headers: { origin, 'content-type': 'application/json' }, signal: AbortSignal.timeout(20_000) });

const pre = await fetch(at, { method: 'OPTIONS', headers: { origin, 'access-control-request-method': 'POST', 'access-control-request-headers': 'content-type' } });
assert.equal(pre.status, 204); assert.match(pre.headers.get('access-control-allow-headers'), /content-type/);
const r = await ask({ since: 0, changes: [] }), d = await r.json();
assert.equal(r.status, 200, JSON.stringify(d)); assert.equal(r.headers.get('access-control-allow-origin'), '*');
assert.ok(Number.isSafeInteger(d.since) && Array.isArray(d.changes) && typeof d.more === 'boolean');
assert.equal((await ask({ since: 0, changes: [{ id: 'check-car', updated: 1, data: '{"spec":{},"pic":"data:x"}' }] })).status, 400);
console.log(`The online garage works, ${d.changes.length} cars on its first page`);
