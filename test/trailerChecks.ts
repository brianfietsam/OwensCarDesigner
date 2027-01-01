import { describe, expect, it } from 'vitest';
import { massOf } from '../src/model/perf';
import { presetById, TRAILERS } from '../src/model/presets';
import { fromPreset, type CarSpec } from '../src/model/spec';
import { checkFile, load } from './checks';
import { exported, swing } from './checkRolling';
import { Roller } from './rolling';
import { DT, rows, Sim } from './softbody';

/** Trailers on their own: the file, the coupler, and standing on wheels and jack. */
export const checkTrailers = (specs: CarSpec[]) => describe.each(specs.map((s, i) => [`${i} ${s.name}`, s] as const))('trailer: %s', (_n, s) => {
  checkFile(s);

  it('couples to a tow hitch and tells the game it is a trailer', () => {
    const { part, text } = load(s), coupler = rows(part.nodes).filter((r) => r.props.tag);
    expect(coupler.map((r) => r.props.tag)).toEqual(['tow_hitch']);
    expect(coupler[0].cells[3]).toBeCloseTo(0.46);
    expect(JSON.parse(text('info.json'))).toMatchObject({ Type: 'Trailer' });
    expect(part.powertrain).toBeUndefined();
    expect(JSON.stringify(part)).not.toMatch(/null|NaN/);
  });

  it('stands level on its wheels and jack, and survives a drop', () => {
    const { part } = load(s), sim = new Sim(part), target = massOf(s), z = (n: string) => sim.x[sim.id(n) * 3 + 2], level = ['tg', 'bc0', 'bc5', 'dl2', 'dr2'], z0 = level.map(z);
    sim.feet = [sim.id('jf')];
    expect(Math.abs(sim.mass - target) / target).toBeLessThan(0.02);
    expect(Math.min(...sim.m)).toBeGreaterThan(1);
    expect(sim.maxFreq() * DT).toBeLessThan(1.8);
    // Weight on the ball, seen from the axles.
    const w = sim.wheels, axle = w.reduce((a, q) => a + sim.x[q.o * 3 + 1], 0) / w.length, com = sim.m.reduce((a, m, i) => a + m * sim.x[i * 3 + 1], 0) / sim.mass, ball = (axle - com) / (axle - sim.x[sim.id('tg') * 3 + 1]);
    expect(ball).toBeGreaterThan(0.045); expect(ball).toBeLessThan(0.15);
    sim.run(1.2);
    expect(sim.x.every(Number.isFinite)).toBe(true);
    level.forEach((n, i) => expect(Math.abs(z(n) - z0[i]), n).toBeLessThan(0.06));
    expect(sim.peak).toBeLessThan(0.3);
    for (let i = 2; i < sim.x.length; i += 3) sim.x[i] += 0.15;
    sim.peak = 0; sim.run(1.6);
    expect(sim.x.every(Number.isFinite)).toBe(true);
    expect(sim.peak).toBeLessThan(0.8);
    level.forEach((n, i) => expect(Math.abs(z(n) - z0[i]), n).toBeLessThan(0.07));
  }, 30000);
});

/** Hook a trailer to a car, drive off at 97 km/h and flick the wheel. */
export const checkTowing = (pairs: [CarSpec, CarSpec][]) => it.each(pairs.map(([c, t]) => [c.name, t.name, c, t] as const))('%s tows %s without wobble or sway', (_a, _b, c, t) => {
  const sim = new Roller(exported({ ...c, hitch: true }), exported(t)), angle = () => sim.trailerYaw - sim.yaw, at = (n: string, e: number) => sim.x[sim.ids.get(n)! * 3 + e];
  sim.run(1.3);
  expect(at('t:jf', 2)).toBeGreaterThan(0.1); // the jack has folded up
  sim.launch(27); sim.run(0.3); sim.steer = 0.06; sim.run(0.15); sim.steer = 0;
  let most = 0; sim.run(2, () => { most = Math.max(most, Math.abs(angle())); });
  expect(sim.ok).toBe(true); expect(most).toBeLessThan(5);
  const mine = sim.wheels.map((w) => w.name).filter((w) => w.startsWith('t:')), lo = mine.map(() => 99), hi = mine.map(() => -99);
  sim.run(0.25, () => mine.forEach((w, i) => { const a = sim.heading(w) - sim.trailerYaw; lo[i] = Math.min(lo[i], a); hi[i] = Math.max(hi[i], a); }));
  expect(Math.max(...hi.map((h, i) => h - lo[i]))).toBeLessThan(0.5);
  expect(swing(sim, 0.25)).toBeLessThan(0.5);
  expect(Math.hypot(...[0, 1, 2].map((e) => at('tw', e) - at('t:tg', e)))).toBeLessThan(0.01);
  expect(sim.speed).toBeGreaterThan(23);
}, 30000);

const body = (id: string) => fromPreset(presetById(id));
/** Each trailer behind something likely, then some bad ideas. */
export const PAIRS: [CarSpec, CarSpec][] = [
  ...TRAILERS.map((t, i): [CarSpec, CarSpec] => [body(t.mass > 2500 ? 'pickup' : ['sedan', 'suv', 'pickup', 'wagon'][i % 4]), fromPreset(t)]),
  [body('micro'), body('teardrop')], [body('kart'), body('jetski')], [body('suv'), body('tinyhouse')], [body('bus'), body('logger')], [body('monster'), body('boat')], [body('supercar'), body('caravan')],
];
