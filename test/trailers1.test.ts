import { expect, it } from 'vitest';
import { buildCar } from '../src/geometry/car';
import { LIMITS, fromPreset, sanitize, type CarSpec } from '../src/model/spec';
import { SHOWS } from '../src/model/trailers';
import { TRAILERS } from '../src/model/presets';
import { changeVariant, makeVariant, surpriseTrailer, variantsOf } from '../src/model/variants';
import { checkTrailers } from './trailerChecks';
import { extreme } from './share';

checkTrailers([...TRAILERS.map(fromPreset), ...TRAILERS.map((t) => { const s = fromPreset(t); return { ...s, cargo: !s.cargo, name: `${s.name} other load` }; })]);

it.each([...TRAILERS.map(fromPreset), ...TRAILERS.flatMap((t) => [extreme(0, t.id), extreme(1, t.id)])].map((s) => [s.name, s] as const))('%s is drawn whole and on the ground', (_n, s) => {
  const car = buildCar(s); let low = 9, tris = 0;
  for (const p of car.parts) for (const m of p.meshes) { expect(m.position.every(Number.isFinite) && m.normal.every(Number.isFinite)).toBe(true); tris += m.index.length / 3; for (let i = 2; i < m.position.length; i += 3) low = Math.min(low, m.position[i]); }
  expect(Math.abs(low)).toBeLessThan(0.02); expect(tris).toBeGreaterThan(3000); expect(tris).toBeLessThan(90000);
});

it('gives every trailer unique, working variants', () => {
  for (const t of TRAILERS) {
    const list = variantsOf(t.id).map((v) => makeVariant(t.id, v.id));
    expect(list.length, t.id).toBeGreaterThan(3);
    expect(new Set(list.map((v) => JSON.stringify({ ...v, variant: '', name: '' }))).size, t.id).toBe(list.length);
    for (const s of list) { expect(sanitize(JSON.parse(JSON.stringify(s)))).toEqual(s); expect(changeVariant(s, 'standard').body).toBe(t.id); }
  }
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 40; i++) { const s = surpriseTrailer(rnd); expect(TRAILERS.some((t) => t.id === s.body)).toBe(true); expect(sanitize(JSON.parse(JSON.stringify(s)))).toEqual(s); }
  expect(LIMITS.length[0]).toBeLessThan(1);
});

it('only offers looks that change something', () => {
  for (const t of TRAILERS) {
    const s = { ...fromPreset(t), cargo: !!t.trailer!.cargo, stripes: 'none' }, look = (o: Partial<CarSpec>) => buildCar({ ...s, ...o }, 0.3).parts[0].meshes.map((m) => m.mat + m.index.length).join(), plain = look({});
    expect(plain.includes('glass'), t.id).toBe(SHOWS.glass(t.id)); expect(plain.includes('trim'), t.id).toBe(SHOWS.trim(t.id));
    expect(look({ twoTone: !s.twoTone }) !== plain, t.id).toBe(SHOWS.roof(t.id));
    expect(look({ stripes: 'side' }) !== plain, t.id).toBe(SHOWS.stripes(t.id) || SHOWS.band(t.id));
  }
});
