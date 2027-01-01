import { unzipSync } from 'fflate';
import { describe, expect, it } from 'vitest';
import { exportZip, slugOf } from '../src/beamng/export';
import { ENGINES } from '../src/model/options';
import { PRESETS, presetById } from '../src/model/presets';
import { changeBody, changeVariant, makeVariant, surprise, variantsOf } from '../src/model/variants';
import { fromPreset, LIMITS, randomSpec, reconcile, sanitize, type CarSpec } from '../src/model/spec';
import { checkMods } from './checks';

const rng = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const specs: CarSpec[] = [
  ...Array.from({ length: 6 }, (_, i) => randomSpec(rng(i + 3))),
  ...ENGINES.map((e) => reconcile({ ...fromPreset(presetById('sedan')), engine: e.id, name: `Engine ${e.id}` })),
];
checkMods(specs);

describe('zip', () => {
  it('puts everything under vehicles/<name>/ and survives a round trip', () => {
    const s = { ...fromPreset(PRESETS[0]), name: "Owen's Über Car!! " }, z = exportZip(s, new Uint8Array([1, 2, 3])), un = unzipSync(z.data);
    expect(z.filename).toBe('cardesigner_owen_s_u_ber_car.zip');
    expect(Object.keys(un).every((k) => k.startsWith(`vehicles/${slugOf(s)}/`))).toBe(true);
    for (const f of ['info.json', 'info_base.json', 'base.pc', 'default.jpg', 'main.materials.json']) expect(un[`vehicles/${slugOf(s)}/${f}`]).toBeDefined();
  });
});

describe('spec', () => {
  it('rejects junk from links', () => {
    const s = sanitize({ body: 'nope', length: 99, tune: 'x', paint: { color: 'url(evil)', finish: 'gloss' }, engine: 'ev2', gearbox: 'man6', name: '   ' });
    expect(s.length).toBe(LIMITS.length[1]); expect(s.tune).toBe(1); expect(s.paint.color).toBe('#c8102e'); expect(s.gearbox).toBe('ev');
  });
  it('keeps your paint when you change body', () => {
    const a = { ...fromPreset(PRESETS[0]), paint: { color: '#123456', finish: 'matte' } };
    expect(changeBody(a, 'van').paint).toEqual(a.paint);
  });
  it('opens cars saved before variants existed', () => {
    const old = { ...fromPreset(presetById('van')), name: 'Old van' } as Partial<CarSpec>;
    delete old.variant; delete old.topper;
    const s = sanitize(old);
    expect(s).toMatchObject({ body: 'van', name: 'Old van', variant: 'standard', topper: 'none' });
  });
  it('gives every body unique, working variants', () => {
    expect(new Set(PRESETS.map((p) => p.id)).size).toBe(PRESETS.length);
    for (const p of PRESETS) {
      const list = variantsOf(p.id);
      expect(list.length, p.id).toBeGreaterThan(5);
      expect(new Set(list.map((v) => JSON.stringify({ ...makeVariant(p.id, v.id), variant: '', name: '' }))).size, p.id).toBe(list.length);
      for (const v of list) { const s = makeVariant(p.id, v.id); expect(sanitize(JSON.parse(JSON.stringify(s))), `${p.id} ${v.id}`).toEqual(s); }
    }
  });
  it('surprises with a valid car every time', () => {
    for (let i = 1; i < 60; i++) { const s = surprise(rng(i * 99)); expect(sanitize(JSON.parse(JSON.stringify(s)))).toEqual(s); }
  });
  it('follows made-up names but never a typed one, and drops a livery with its variant', () => {
    const police = changeVariant(fromPreset(presetById('sedan')), 'police');
    expect(police.name).toBe('Police Sedan'); expect(police.topper).toBe('police');
    const van = changeBody(police, 'van');
    expect(van.topper).toBe('none'); expect(van.name).toBe(presetById('van').name); expect(van.paint).toEqual(fromPreset(presetById('van')).paint);
    expect(changeVariant({ ...police, name: 'Bluey' }, 'taxi').name).toBe('Bluey');
  });
});
