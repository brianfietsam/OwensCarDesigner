import { describe, expect, it } from 'vitest';
import { buildCar } from '../src/geometry/car';
import { shapeOf } from '../src/geometry/shape';
import { PRESETS } from '../src/model/presets';
import { makeVariant, variantsOf } from '../src/model/variants';
import { fromPreset, randomSpec } from '../src/model/spec';

const rng = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const specs = [...PRESETS.map(fromPreset), ...PRESETS.map((p) => makeVariant(p.id, variantsOf(p.id).at(-1)!.id)), ...Array.from({ length: 12 }, (_, i) => randomSpec(rng(i + 7)))];

describe('car geometry', () => {
  it.each(specs.map((s, i) => [`${i} ${s.body}`, s] as const))('%s is finite, sized right and sits on its wheels', (_n, s) => {
    const car = buildCar(s);
    let minZ = 9, maxZ = -9, minY = 9, maxY = -9, tris = 0;
    for (const p of car.parts) for (const m of p.meshes) {
      expect(m.position.every(Number.isFinite) && m.normal.every(Number.isFinite)).toBe(true);
      tris += m.index.length / 3;
      for (let i = 0; i < m.position.length; i += 3) {
        minZ = Math.min(minZ, m.position[i + 2]); maxZ = Math.max(maxZ, m.position[i + 2]);
        minY = Math.min(minY, m.position[i + 1]); maxY = Math.max(maxY, m.position[i + 1]);
      }
    }
    expect(Math.abs(minZ)).toBeLessThan(0.01);
    expect(maxZ).toBeLessThan(4);
    expect(maxY - minY).toBeGreaterThan(car.shape.L * 0.97);
    expect(maxY - minY).toBeLessThan(car.shape.L + 0.7);
    expect(tris).toBeGreaterThan(8000);
    expect(tris).toBeLessThan(90000);
  });

  it('wheels stay under the bodywork and inside the arches', () => {
    for (const s of specs) {
      const sh = shapeOf(s);
      expect(sh.track / 2 + sh.tw / 2).toBeLessThan(sh.W / 2 + 0.06 + (sh.p.wide ?? 0));
      expect(sh.archR).toBeGreaterThan(sh.R);
    }
  });
});
