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
interface Garage { sql: { exec(q: string): void }; fetch(url: string, init: RequestInit): Promise<Response> }
let server: Garage;
const call = async (body: unknown, ip = '1.1.1.1') => { const r = await server.fetch('https://g.test/sync', { method: 'POST', body: JSON.stringify(body), headers: { 'cf-connecting-ip': ip } }); return { status: r.status, body: (await r.json()) as { error: string; since: number; more: boolean; changes: Change[] } }; };
const PIC = 'data:image/jpeg;base64,AAAA';
let devices = 0;
class Device {
  all: Saved[] = []; since = 0; ip = `10.0.0.${devices++}`;
  async sync(): Promise<number> {
    let added = 0;
    for (let i = 0; i < 99; i++) { const sent = outgoing(this.all, 10), r = await call({ since: this.since, changes: sent }, this.ip); expect(r.status).toBe(200); const n = takeIn(this.all, sent, r.body.changes); this.all = n.all; this.since = r.body.since; added += n.added; if (!r.body.more && !this.all.some((c) => c.dirty)) return added; }
    throw new Error('never settles');
  }
  save(c: CarSpec) { this.all = saveNew(this.all, c, PIC).all; }
}
const specs = (d: Device) => carsIn(d.all).map((c) => c.spec);
beforeEach(() => { server = (local as { localGarage(): Garage }).localGarage(); });

describe('the online garage', () => {
  it('brings cars from the phone to the PC, edits and removals too, without any setup', async () => {
    const phone = new Device(), pc = new Device(); phone.save(car('Falcon')); phone.save(car('Falcon', 1.3)); await phone.sync();
    expect(await pc.sync()).toBe(2); expect(names(pc.all)).toEqual(['Falcon V1', 'Falcon V2']); expect(specs(pc)).toEqual(specs(phone)); expect(await pc.sync()).toBe(0);
    pc.all = remove(pc.all, carsIn(pc.all).find((c) => c.spec.name === 'Falcon V2')!.id); await pc.sync(); await phone.sync(); expect(names(phone.all)).toEqual(['Falcon V1']); expect(phone.all).toHaveLength(1);
  });
  it('sends no pictures, and keeps our own when only the name changes', async () => {
    const a = new Device(), b = new Device(); a.save(car('Falcon')); await a.sync(); expect(JSON.stringify((await call({ since: 0, changes: [] })).body)).not.toContain('data:image');
    await b.sync(); expect(carsIn(b.all)[0].pic).toBe(''); b.save(car('Falcon', 1.4)); await b.sync(); await a.sync();
    expect(Object.fromEntries(carsIn(a.all).map((c) => [c.spec.name, c.pic]))).toEqual({ 'Falcon V1': PIC, 'Falcon V2': '' });
  });
  it('settles the same name made on two devices, and drops exact copies', async () => {
    const a = new Device(), b = new Device();
    a.save(car('Falcon')); a.save(car('Comet')); b.save(car('Falcon', 1.4)); b.save(car('Comet')); await a.sync();
    for (let i = 0; i < 3; i++) { await b.sync(); await a.sync(); }
    expect(names(a.all)).toEqual(['Comet', 'Falcon V1', 'Falcon V2']); expect(specs(b)).toEqual(specs(a)); expect(tidy(a.all)).toEqual(a.all);
  });
  it('lets the newest edit win, whichever arrives first', async () => {
    const a = new Device(), b = new Device(); a.save(car('Falcon')); await a.sync(); await b.sync(); const { id } = a.all[0], now = Date.now();
    b.all = update(b.all, id, car('Falcon', 2), '', now + 9000); a.all = update(a.all, id, car('Falcon', 1.5), '', now + 5000); await b.sync(); await a.sync(); await b.sync();
    for (const d of [a, b]) expect(specs(d)[0].tune).toBe(2);
  });
  it('sends large garages in parts', async () => {
    const a = new Device(), b = new Device(); for (let i = 0; i < 230; i++) a.save(car(`Car ${i}`, 1 + i / 1000));
    await a.sync(); expect(await b.sync()).toBe(230); expect(names(b.all)).toEqual(names(a.all));
  });
  it('sends everything again after the database was put back', async () => {
    const a = new Device(), b = new Device(); a.save(car('Falcon')); await a.sync(); await b.sync(); const rows = (await call({ since: 0, changes: [] })).body.changes;
    a.all = remove(a.all, a.all[0].id); a.save(car('Comet')); await a.sync(); await b.sync(); expect(names(b.all)).toEqual(['Comet']);
    server.sql.exec('DELETE FROM cars; UPDATE counter SET seq = 0'); await call({ since: 0, changes: rows });
    await b.sync(); expect(names(b.all)).toContain('Falcon');
  });
  it('refuses pictures, damage and a full garage', async () => {
    const c = (id: string, data: unknown = '{"spec":{}}', updated: unknown = 1) => ({ id, updated, data }); let n = 0;
    const put = (...changes: unknown[]) => call({ since: 0, changes }, `ip ${n++}`);
    for (const bad of [c('x'), c('abcdefgh', 5), c('abcdefgh', 'nonsense'), c('abcdefgh', '{}'), c('abcdefgh', `{"spec":{},"pic":"${PIC}"}`), c('abcdefgh', `{"spec":{"a":"${'x'.repeat(5000)}"}}`), c('abcdefgh', undefined, '1'), null]) expect((await put(bad)).status).toBe(400);
    expect((await put(...Array.from({ length: 11 }, (_, i) => c(`car-000${i}`)))).status).toBe(400); expect((await call(7)).status).toBe(400);
    for (let k = 0; k < 100; k++) expect((await put(...Array.from({ length: 10 }, (_, i) => c(`car-${1000 + k * 10 + i}`)))).status).toBe(200);
    const now = Date.now(); expect((await put(c('one-too-many'))).body.error).toBe('full'); expect((await put(c('car-1000', undefined, 2))).status).toBe(200); expect((await put(c('car-1000', null, now))).status).toBe(200); expect((await put(c('fits-again'))).status).toBe(200);
  });
  it('does not let a wrong clock win forever', async () => {
    await call({ since: 0, changes: [{ id: 'same-car-1', updated: 9e13, data: null }] }); expect((await call({ since: 0, changes: [] })).body.changes[0].updated).toBeLessThan(Date.now() + 2 * 86_400_000);
  });
  it('slows down floods from one address, for an hour', async () => {
    const put = (i: number, ip?: string) => call({ since: 0, changes: [{ id: 'same-car-1', updated: i, data: null }] }, ip);
    for (let i = 0; i < 300; i++) await put(i); expect((await put(301)).status).toBe(429); expect((await put(302, '2.2.2.2')).status).toBe(200); expect((await call({ since: 0, changes: [] })).status).toBe(200);
    vi.useFakeTimers({ now: Date.now() + 61 * 60_000 }); expect((await put(303)).status).toBe(200); vi.useRealTimers();
  });
});
