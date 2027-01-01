import { describe, expect, it } from 'vitest';
import { BENDS, calm, CRAZY_LIMITS, GRIPS, HEFTS, MADE, STEERS, type Crazy } from '../src/model/crazy';
import { massOf } from '../src/model/perf';
import { PRESETS, presetById } from '../src/model/presets';
import { fromPreset, goCrazy, type CarSpec } from '../src/model/spec';
import { load } from './checks';
import { DT, rows, Sim } from './softbody';

export const rng = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
export const make = (body: string, c: Partial<Crazy>, name = JSON.stringify(c).slice(0, 60)): CarSpec => ({ ...fromPreset(presetById(body)), name, crazy: { ...calm(), on: true, ...c } });
const end = (i: 0 | 1): Partial<Crazy> => Object.fromEntries(Object.entries(CRAZY_LIMITS).map(([k, v]) => [k, v[i]]));

const bodies = ['supercar', 'kart', 'monster', 'bus'];
const specs: CarSpec[] = [
  ...bodies.flatMap((b) => BENDS.slice(1).map((x) => make(b, { bend: x.id, bendAmt: 1 }, `${b} ${x.id}`))),
  ...bodies.flatMap((b) => [0, 1].map((i) => make(b, end(i as 0 | 1), `${b} every slider ${i}`))),
  ...bodies.flatMap((b) => [make(b, { front: 2.6, rear: 0.5 }, `${b} big front`), make(b, { front: 0.5, rear: 2.6 }, `${b} big rear`)]),
  ...bodies.flatMap((b) => MADE.slice(1).map((x) => make(b, { made: x.id, heft: 'elephant' }, `${b} ${x.id}`))),
  ...STEERS.map((x) => make('sedan', { steer: x.id }, `steer ${x.id}`)), ...HEFTS.map((x) => make('hatch', { heft: x.id }, `heft ${x.id}`)), ...GRIPS.map((x) => make('hatch', { grip: x.id, bouncy: true }, `grip ${x.id}`)),
  ...Array.from({ length: 40 }, (_, i) => goCrazy(fromPreset(PRESETS[(i * 7) % PRESETS.length]), rng(i + 11))),
];

/** Simulates every other crazy car, so two files can share the work. */
export const checkCrazy = (half: 0 | 1) => describe.each(specs.filter((_, i) => i % 2 === half).map((s, i) => [`${i} ${s.body} ${s.name}`, s] as const))('crazy: %s', (_n, s) => {
  it('builds, stands up, steers as promised and survives a drop', () => {
    const { part } = load(s), sim = new Sim(part), c = s.crazy, steer = STEERS.find((x) => x.id === c.steer)!, target = massOf(s);
    expect(Math.abs(sim.mass - target) / target).toBeLessThan(0.02);
    expect(Math.min(...sim.m)).toBeGreaterThan(0.9);
    expect(sim.maxFreq() * DT).toBeLessThan(1.8);
    const at = new Map(rows(part.nodes).map((r) => [String(r.cells[0]), r.cells.slice(1, 4) as number[]])), [r, b, l, u] = (part.refNodes as string[][])[1].map((n) => at.get(n)!);
    expect([b[0], b[2], l[1], l[2], u[0], u[1]]).toEqual([r[0], r[2], r[1], r[2], r[0], r[1]]);
    expect(Math.min(b[1] - r[1], l[0] - r[0], u[2] - r[2])).toBeGreaterThan(0.05);
    const id = sim.id('fc3') * 3, z0 = sim.x[id + 2], soft = c.made === 'jelly' ? 0.3 : c.bouncy ? 0.16 : 0.09;
    sim.run(1.2);
    expect(Math.abs(sim.x[id + 2] - z0)).toBeLessThan(soft);
    if (c.made !== 'jelly') expect(sim.peak).toBeLessThan(1);
    for (const w of ['FL', 'FR', 'RL', 'RR']) expect(Math.abs(sim.heading(w)), w).toBeLessThan(3);
    sim.steer = 1; sim.run(0.8);
    for (const w of ['FL', 'FR', 'RL', 'RR']) { const want = w[0] === 'F' ? steer.f : steer.r, h = sim.heading(w); if (want) expect(h * Math.sign(want), w).toBeGreaterThan(15); else expect(Math.abs(h), w).toBeLessThan(5); expect(Math.abs(h)).toBeLessThan(50); }
    sim.steer = 0; sim.run(0.4);
    for (let i = 2; i < sim.x.length; i += 3) sim.x[i] += 0.25;
    sim.run(1);
    expect(sim.x.every(Number.isFinite)).toBe(true);
    expect(Math.abs(sim.x[id + 2] - z0)).toBeLessThan(soft + 0.3);
  }, 30000);
});
