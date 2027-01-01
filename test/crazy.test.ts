import { strFromU8 } from 'fflate';
import { describe, expect, it } from 'vitest';
import { buildCar, bounds } from '../src/geometry/car';
import { BENDS, calm, CRAZY_LIMITS, SKINS, skinPixels, SKIN_SIZE, STUFF, WHEELS } from '../src/model/crazy';
import { PRESETS } from '../src/model/presets';
import { changeBody, changeVariant } from '../src/model/variants';
import { decode, encode, fromPreset, goCrazy, sanitize } from '../src/model/spec';
import { load } from './checks';
import { make, rng } from './crazycars';

const all = STUFF.map((x) => x.id);

describe('crazy geometry', () => {
  it.each(PRESETS.map((p, i) => [p.id, p, i] as const))('draws every toy and its share of wheels, paints and bends on %s', (_n, p, i) => {
    const s = make(p.id, { stuff: all, stuffSize: 1 + (i % 2), wheel: WHEELS[i % WHEELS.length].id, skin: SKINS[i % SKINS.length].id, bend: BENDS[i % BENDS.length].id, long: 1 + (i % 3) }), car = buildCar(s), { lo, hi } = bounds(car);
    for (const q of car.parts) { expect(q.meshes.length).toBeGreaterThan(0); for (const m of q.meshes) expect(m.position.every(Number.isFinite) && m.normal.every(Number.isFinite), p.id).toBe(true); }
    expect(Math.max(...lo.map(Math.abs), ...hi), p.id).toBeLessThan(9);
    expect(car.parts.reduce((a, q) => a + q.meshes.reduce((b, m) => b + m.index.length / 3, 0), 0), p.id).toBeLessThan(130000);
  });
  it('paints patterns that repeat without a seam', () => {
    const n = SKIN_SIZE;
    for (const k of SKINS.slice(1)) { const px = skinPixels(k.id); expect(new Set(px).size, k.id).toBeGreaterThan(3); if (['cow', 'zebra', 'tiger', 'camo'].includes(k.id)) { let jump = 0; for (let y = 0; y < n; y++) jump += Number(Math.abs(px[y * n * 4] - px[(y * n + n - 1) * 4]) > 60); expect(jump / n, k.id).toBeLessThan(0.25); } }
  });
});

describe('crazy settings', () => {
  it('changes nothing while it is switched off', () => {
    const plain = fromPreset(PRESETS[0]), hidden = { ...plain, crazy: { ...goCrazy(plain, rng(5)).crazy, on: false } };
    const a = load(plain), b = load(hidden);
    expect(Object.keys(b.files)).toEqual(Object.keys(a.files));
    for (const f of Object.keys(a.files)) expect(strFromU8(b.files[f]) === strFromU8(a.files[f]), f).toBe(true);
  });
  it('survives links, junk and a change of body', () => {
    for (let i = 1; i < 40; i++) { const s = goCrazy(fromPreset(PRESETS[i]), rng(i * 31)); expect(decode(encode(s))).toEqual(s); }
    const s = sanitize({ body: 'van', crazy: { on: true, long: 999, bend: 'pretzel', stuff: ['duck', 'duck', 'bomb', 3], power: 'lots' } });
    expect(s.crazy).toEqual({ ...calm(), on: true, long: CRAZY_LIMITS.long[1], stuff: ['duck'] });
    expect(sanitize({ body: 'van' }).crazy).toEqual(calm());
    const c = goCrazy(fromPreset(PRESETS[0]), rng(3));
    expect(changeBody(c, 'bus').crazy).toEqual(c.crazy); expect(changeVariant(c, 'sport').crazy).toEqual(c.crazy);
  });
  it('adds the boost keys only when asked', () => {
    const on = load(make('sedan', { boost: true }, 'zoom')), off = load(make('sedan', {}, 'zoom')), dir = `vehicles/${on.slug}`;
    const act = JSON.parse(on.text('input_actions_crazy.json')) as Record<string, unknown>, keys = (JSON.parse(on.text('inputmaps/keyboard_crazy.json')) as { bindings: { action: string }[] }).bindings;
    for (const k of keys) expect(act[k.action]).toBeDefined();
    expect(off.files[`${dir}/input_actions_crazy.json`]).toBeUndefined();
  });
});
