import { strFromU8 } from 'fflate';
import { describe, expect, it } from 'vitest';
import { buildMod } from '../src/beamng/export';
import type { CarSpec } from '../src/model/spec';
import { Roller } from './rolling';

/** The exported car as JSON. `tweak` scales the wheel springs and damping, to see how much margin is left. */
export function exported(s: CarSpec, tweak = { spring: 1, damp: 1 }): Record<string, unknown> {
  const { slug, files } = buildMod(s), raw = strFromU8(files[`vehicles/${slug}/${slug}.jbeam`]);
  const text = raw.replace(/"((?:wheel|hub)\w+Beam(Damp|Spring)(?:Expansion)?)":\s*([\d.]+)/g, (_, n: string, k: string, v: string) => `"${n}": ${Number(v) * (k === 'Damp' ? tweak.damp : tweak.spring)}`);
  return (JSON.parse(text) as Record<string, Record<string, unknown>>)[slug];
}
/** Widest swing in degrees of a front and a rear wheel against the body. */
export function swing(sim: Roller, seconds: number): number {
  const lo: number[] = [], hi: number[] = [];
  sim.run(seconds, () => ['FL', 'FR', 'RL', 'RR'].forEach((w, i) => { const a = sim.heading(w) - sim.yaw; lo[i] = Math.min(lo[i] ?? a, a); hi[i] = Math.max(hi[i] ?? a, a); }));
  return Math.max(...hi.map((h, i) => h - lo[i]));
}
/** Wheels must stay true standing still and at speed, with room to spare, because the game's tire model is not exactly ours. */
export const checkRolling = (specs: CarSpec[]) => describe.each(specs.map((s, i) => [`${i} ${s.name}`, s] as const))('rolling: %s', (_n, s) => {
  it.each([['as exported', { spring: 1, damp: 1 }], ['stiffer and with double damping', { spring: 1.25, damp: 2 }]] as const)('wheels do not wobble %s', (_m, tweak) => {
    const sim = new Roller(exported(s, tweak));
    sim.run(0.5); expect(sim.ok).toBe(true);
    expect(swing(sim, 0.15)).toBeLessThan(0.3);
    sim.launch(30); sim.run(0.3); sim.steer = 0.06; sim.run(0.15); sim.steer = 0; sim.run(0.5); // a flick of the wheel at 108 km/h
    expect(sim.ok).toBe(true);
    expect(swing(sim, 0.25)).toBeLessThan(0.5);
    expect(sim.speed).toBeGreaterThan(27);
  }, 20000);
});
