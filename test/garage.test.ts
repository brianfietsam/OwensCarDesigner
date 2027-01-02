import { beforeEach, describe, expect, it, vi } from 'vitest';
import { carsIn, outgoing, plan, readGarage, remove, restore, saveNew, takeIn, tidy, twinOf, update, type Change, type Saved } from '../src/model/garage';
import { presetById } from '../src/model/presets';
import { fromPreset, type CarSpec } from '../src/model/spec';
import { changeBody } from '../src/model/variants';
// @ts-expect-error plain JavaScript, shared with the Windows app test
import * as local from '../server/local.mjs';

const car = (name: string, tune = 1): CarSpec => ({ ...fromPreset(presetById('sedan')), name, tune });
const names = (all: Saved[]) => carsIn(all).map((c) => c.spec.name).sort();
const fill = (...cars: CarSpec[]) => cars.reduce<Saved[]>((all, c, i) => saveNew(all, c, '', 1000 + i).all, []);

describe('versions of one car', () => {
  it('numbers them from the second one on', () => {
    expect(names(fill(car('Falcon')))).toEqual(['Falcon']);
    expect(names(fill(car('Falcon'), car('Falcon', 1.2)))).toEqual(['Falcon V1', 'Falcon V2']);
    // After saving, the open car is called V2. Changing and saving that makes V3.
    expect(names(fill(car('Falcon'), car('Falcon', 1.2), car('Falcon V2', 1.3), car('falcon', 1.4)))).toEqual(['Falcon V1', 'Falcon V2', 'Falcon V3', 'falcon V4']);
  });
  it('does not save the same car twice', () => {
    const all = fill(car('Falcon'), car('Falcon', 1.2)); expect(plan(all, car('Falcon', 1.2))).toEqual({ name: 'Falcon V2', already: true });
    expect(saveNew(all, car('Falcon'), '').all).toBe(all);
  });
  it('leaves names alone that only look like a version', () => {
    expect(names(fill(car('Mustang V8'), car('Comet')))).toEqual(['Comet', 'Mustang V8']);
    expect(names(fill(car('Mustang V8'), car('Mustang V8', 1.2)))).toEqual(['Mustang V8 V1', 'Mustang V8 V2']);
  });
  it('fits long names and keeps them apart', () => {
    const all = fill(...Array.from({ length: 12 }, (_, i) => car('x'.repeat(32), 1 + i / 20))), n = names(all);
    expect(new Set(n).size).toBe(12); expect(n.every((x) => x.length <= 32)).toBe(true);
  });
  it('updates, removes and brings back', () => {
    let all = fill(car('Falcon'), car('Falcon', 1.2)); expect(twinOf(all, car('Falcon V1'))).toBeNull();
    const twin = twinOf(all, car('Falcon V1', 1.5))!; all = update(all, twin.id, car('Falcon V1', 1.5), '');
    expect(names(all)).toEqual(['Falcon V1', 'Falcon V2']); expect(carsIn(all).find((c) => c.id === twin.id)!.spec.tune).toBe(1.5);
    const gone = remove(all, twin.id); expect(names(gone)).toEqual(['Falcon V2']); expect(names(restore(gone, twin))).toEqual(['Falcon V1', 'Falcon V2']);
    expect(plan(gone, car('Falcon', 1.9)).name).toBe('Falcon V3');
  });
  it('still follows the body style when the name is ours', () => {
    const made = fromPreset(presetById('sedan')), next = changeBody({ ...made, name: `${made.name} V2` }, 'pickup'); expect(next.name).toBe(fromPreset(presetById('pickup')).name);
  });
  it('reads garages from older versions and ignores damage', () => {
    const all = readGarage([{ spec: car('New'), pic: 'data:image/jpeg;base64,AAAA' }, { spec: car('Old'), pic: 'javascript:x' }, null, 7]);
    expect(carsIn(all).map((c) => [c.spec.name, c.pic])).toEqual([['New', 'data:image/jpeg;base64,AAAA'], ['Old', '']]); expect(readGarage('x')).toEqual([]);
  });
});

/* ---------- the real worker, on SQLite ---------- */
interface Garage { sql: { prepare(q: string): { all(): Record<string, unknown>[] } }; fetch(url: string, init: RequestInit): Promise<Response> }
let server: Garage;
const OTHER = 'b'.repeat(64);
const call = async (path: string, body: unknown, token = '', ip = '1.1.1.1') => { const r = await server.fetch(`https://g.test${path}`, { method: 'POST', body: JSON.stringify(body), headers: { 'cf-connecting-ip': ip, authorization: `Bearer ${token}` } }); return { status: r.status, body: (await r.json()) as { token: string; code: string; error: string; since: number; more: boolean; changes: Change[] } }; };
const open = async () => (await call('/new', {})).body.token;
const codeOf = async (token: string) => (await call('/code', {}, token)).body.code;
const invite = async (token: string) => (await call('/link', { code: await codeOf(token) })).body.token;
class Device {
  all: Saved[] = []; since = 0;
  constructor(public token: string) {}
  async sync(): Promise<number> {
    let added = 0;
    for (let i = 0; i < 99; i++) { const sent = outgoing(this.all, 10), r = await call('/sync', { since: this.since, changes: sent }, this.token); expect(r.status).toBe(200); const n = takeIn(this.all, sent, r.body.changes); this.all = n.all; this.since = r.body.since; added += n.added; if (!r.body.more && !this.all.some((c) => c.dirty)) return added; }
    throw new Error('never settles');
  }
  save(c: CarSpec) { this.all = saveNew(this.all, c, 'data:image/jpeg;base64,AAAA').all; }
}
beforeEach(() => { server = (local as { localGarage(): Garage }).localGarage(); });

describe('the online garage', () => {
  it('brings cars from the phone to the PC, edits and removals too', async () => {
    const token = await open(), phone = new Device(token), pc = new Device(await invite(token));
    phone.save(car('Falcon')); phone.save(car('Falcon', 1.3)); await phone.sync();
    expect(await pc.sync()).toBe(2); expect(names(pc.all)).toEqual(['Falcon V1', 'Falcon V2']); expect(carsIn(pc.all)).toEqual(carsIn(phone.all)); expect(await pc.sync()).toBe(0);
    pc.all = remove(pc.all, carsIn(pc.all).find((c) => c.spec.name === 'Falcon V2')!.id); await pc.sync(); await phone.sync(); expect(names(phone.all)).toEqual(['Falcon V1']); expect(phone.all).toHaveLength(1);
  });
  it('settles the same name made on two devices, and drops exact copies', async () => {
    const token = await open(), a = new Device(token), b = new Device(token);
    a.save(car('Falcon')); a.save(car('Comet')); b.save(car('Falcon', 1.4)); b.save(car('Comet')); await a.sync();
    for (let i = 0; i < 3; i++) { await b.sync(); await a.sync(); }
    expect(names(a.all)).toEqual(['Comet', 'Falcon V1', 'Falcon V2']); expect(carsIn(b.all)).toEqual(carsIn(a.all));
    expect(tidy(a.all)).toEqual(a.all);
  });
  it('lets the newest edit win, whichever arrives first', async () => {
    const token = await open(), a = new Device(token), b = new Device(token); a.save(car('Falcon')); await a.sync(); await b.sync(); const { id } = a.all[0], now = Date.now();
    b.all = update(b.all, id, car('Falcon', 2), '', now + 9000); a.all = update(a.all, id, car('Falcon', 1.5), '', now + 5000); await b.sync(); await a.sync(); await b.sync();
    for (const d of [a, b]) expect(carsIn(d.all)[0].spec.tune).toBe(2);
  });
  it('sends large garages in parts', async () => {
    const token = await open(), a = new Device(token), b = new Device(token); for (let i = 0; i < 47; i++) a.save(car(`Car ${i}`, 1 + i / 100));
    await a.sync(); expect(await b.sync()).toBe(47); expect(names(b.all)).toEqual(names(a.all));
  });
  it('keeps garages apart', async () => {
    const a = new Device(await open()), b = new Device(await open()); a.save(car('Falcon')); await a.sync(); expect(await b.sync()).toBe(0);
    const { id } = a.all[0]; expect((await call('/sync', { since: 0, changes: [{ id, updated: 9e13, data: null }] }, b.token)).status).toBe(200); await a.sync(); expect(names(a.all)).toEqual(['Falcon']);
  });
  it('links with a code that works once, and only for a while', async () => {
    const token = await open(), code = await codeOf(token); expect(code).toMatch(/^[A-HJKMNP-Z2-9]{8}$/);
    expect((await call('/link', { code })).status).toBe(200); expect((await call('/link', { code })).body.error).toBe('wrong-code');
    const first = await codeOf(token), second = await codeOf(token); expect((await call('/link', { code: first })).status).toBe(403); expect((await call('/link', { code: second })).status).toBe(200);
    const late = await codeOf(token); vi.useFakeTimers({ now: Date.now() + 11 * 60_000 }); expect((await call('/link', { code: late })).status).toBe(403); vi.useRealTimers();
    for (const bad of [null, 5, 'x'.repeat(21)]) expect((await call('/link', { code: bad })).status).toBe(400);
    for (const t of ['', OTHER]) for (const path of ['/sync', '/code', '/unlink']) expect((await call(path, { since: 0, changes: [] }, t)).status).toBe(401);
  });
  it('stores neither codes nor tokens as they are', async () => {
    const token = await open(), code = await codeOf(token), all = JSON.stringify(['garages', 'devices', 'codes', 'tries'].map((t) => server.sql.prepare(`SELECT * FROM ${t}`).all())); expect(all).not.toContain(code); expect(all).not.toContain(token);
  });
  it('slows down guessing, and lets go later', async () => {
    const code = await codeOf(await open()); for (let i = 0; i < 20; i++) expect((await call('/link', { code: 'AAAAAAAA' })).status).toBe(403);
    expect((await call('/link', { code })).status).toBe(429); expect((await call('/link', { code }, '', '2.2.2.2')).status).toBe(200);
    vi.useFakeTimers({ now: Date.now() + 16 * 60_000 }); expect((await call('/link', { code })).status).toBe(403); vi.useRealTimers();
  });
  it('refuses bad or oversized cars and a full garage', async () => {
    const token = await open(), c = (id: string, data: unknown = '{}', updated: unknown = 1) => ({ id, updated, data }), put = (...changes: unknown[]) => call('/sync', { since: 0, changes }, token);
    for (const bad of [c('x'), c('abcdefgh', 5), c('abcdefgh', 'x'.repeat(64_001)), c('abcdefgh', '{}', '1'), null]) expect((await put(bad)).status).toBe(400);
    expect((await put(...Array.from({ length: 11 }, (_, i) => c(`car-0000${i}`)))).status).toBe(400); expect((await call('/sync', 7, token)).status).toBe(400); expect((await call('/toString', {})).status).toBe(404);
    for (let k = 0; k < 30; k++) expect((await put(...Array.from({ length: 10 }, (_, i) => c(`car-${1000 + k * 10 + i}`)))).status).toBe(200);
    expect((await put(c('one-too-many'))).body.error).toBe('full'); expect((await put(c('car-1000', '{"a":1}', 2))).status).toBe(200);
  });
  it('keeps the garage until the last device leaves', async () => {
    const a = new Device(await open()); a.save(car('Falcon')); await a.sync(); const b = new Device(await invite(a.token)); await codeOf(a.token);
    await call('/unlink', {}, a.token); expect((await call('/sync', { since: 0, changes: [] }, a.token)).status).toBe(401); expect(await b.sync()).toBe(1);
    await call('/unlink', {}, b.token); for (const t of ['garages', 'devices', 'codes', 'cars']) expect(server.sql.prepare(`SELECT * FROM ${t}`).all()).toEqual([]);
  });
});
