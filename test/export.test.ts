import { strFromU8, unzipSync } from 'fflate';
import { describe, expect, it } from 'vitest';
import { buildMod, exportZip, slugOf } from '../src/beamng/export';
import { ENGINES } from '../src/model/options';
import { PRESETS } from '../src/model/presets';
import { massOf } from '../src/model/perf';
import { changeBody, fromPreset, LIMITS, randomSpec, reconcile, sanitize, type CarSpec } from '../src/model/spec';
import { DT, rows, Sim } from './softbody';

const rng = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const extreme = (end: 0 | 1, body: string): CarSpec => sanitize({ ...fromPreset(PRESETS.find((p) => p.id === body)!), ...Object.fromEntries(Object.entries(LIMITS).map(([k, v]) => [k, v[end]])), name: `Extreme ${end} ${body}` });
const specs: CarSpec[] = [
  ...PRESETS.map(fromPreset), ...Array.from({ length: 6 }, (_, i) => randomSpec(rng(i + 3))),
  extreme(0, 'micro'), extreme(1, 'micro'), extreme(0, 'supercar'), extreme(1, 'pickup'),
  ...ENGINES.map((e) => reconcile({ ...fromPreset(PRESETS[3]), engine: e.id, name: `Engine ${e.id}` })),
];
const load = (s: CarSpec) => {
  const { slug, files } = buildMod(s), text = (f: string) => strFromU8(files[`vehicles/${slug}/${f}`]);
  return { slug, files, text, part: (JSON.parse(text(`${slug}.jbeam`)) as Record<string, Record<string, unknown>>)[slug] };
};
const str = (o: unknown) => String(o);

describe.each(specs.map((s, i) => [`${i} ${s.name}`, s] as const))('mod: %s', (_n, s) => {
  const { slug, text, part } = load(s);

  it('has no dangling references', () => {
    const nodes = rows(part.nodes), ids = nodes.map((r) => str(r.cells[0]));
    expect(new Set(ids).size).toBe(ids.length);
    const known = new Set(ids), need = (...a: unknown[]) => a.forEach((n) => expect(known.has(str(n)), str(n)).toBe(true));
    const pairs = [...rows(part.beams), ...rows(part.hydros)].map((r) => { need(r.cells[0], r.cells[1]); return [str(r.cells[0]), str(r.cells[1])].sort().join('|'); });
    expect(new Set(pairs).size).toBe(pairs.length);
    for (const r of rows(part.triangles)) need(...r.cells);
    for (const r of rows(part.pressureWheels)) need(r.cells[3], r.cells[4], r.cells[6]);
    for (const r of rows(part.camerasInternal)) need(...r.cells.slice(5));
    need(...(part.refNodes as string[][])[1]);

    const groups = new Set([...nodes.map((r) => str(r.props.group)), ...rows(part.pressureWheels).flatMap((r) => [str(r.cells[1]), str(r.cells[2])])]);
    const dae = text(`${slug}.dae`), mats = JSON.parse(text('main.materials.json')) as Record<string, unknown>;
    for (const r of rows(part.flexbodies)) { expect(dae).toContain(`<node id="${str(r.cells[0])}"`); for (const g of r.cells[1] as unknown as string[]) expect(groups.has(g), g).toBe(true); }
    for (const [, m] of dae.matchAll(/<material id="[^"]+" name="([^"]+)"/g)) expect(mats[m], m).toBeDefined();
    for (const g of Object.values(part.glowMap as Record<string, { on: string; off: string }>)) { expect(mats[g.on]).toBeDefined(); expect(mats[g.off]).toBeDefined(); }
  });

  it('aligns its reference nodes with the car axes', () => {
    const at = new Map(rows(part.nodes).map((r) => [str(r.cells[0]), r.cells.slice(1, 4) as number[]])), [r, b, l, u] = (part.refNodes as string[][])[1].map((n) => at.get(n)!);
    expect(b[1]).toBeGreaterThan(r[1]); expect(b[0]).toBe(r[0]); expect(b[2]).toBe(r[2]);
    expect(l[0]).toBeGreaterThan(r[0]); expect(l[1]).toBe(r[1]); expect(l[2]).toBe(r[2]);
    expect(u[2]).toBeGreaterThan(r[2]); expect(u[0]).toBe(r[0]); expect(u[1]).toBe(r[1]);
  });

  it('connects every wheel it should to a power source', () => {
    const pt = rows(part.powertrain), names = new Map(pt.map((r) => [str(r.cells[1]), r]));
    const driven = pt.filter((r) => r.props.connectedWheel);
    expect(driven.length).toBe(s.drive === 'awd' ? 4 : 2);
    for (const d of driven) {
      let c = d, hops = 0;
      while (str(c.cells[2]) !== 'dummy') { const up = names.get(str(c.cells[2])); expect(up, str(c.cells[2])).toBeDefined(); c = up!; expect(++hops).toBeLessThan(9); }
      expect(['combustionEngine', 'electricMotor']).toContain(c.cells[0]);
      expect(part[str(c.cells[1])]).toBeDefined();
    }
  });

  it('stands level, steers the right way and survives a drop', () => {
    const sim = new Sim(part), target = massOf(s);
    expect(Math.abs(sim.mass - target) / target).toBeLessThan(0.02);
    expect(Math.min(...sim.m)).toBeGreaterThan(1);
    expect(sim.maxFreq() * DT).toBeLessThan(1.8);
    const ref = sim.id('fc3') * 3, z0 = sim.x[ref + 2];
    sim.run(1.5);
    expect(sim.x.every(Number.isFinite)).toBe(true);
    expect(Math.abs(sim.x[ref + 2] - z0)).toBeLessThan(0.06);
    expect(Math.abs(sim.x[sim.id('fl3') * 3 + 2] - sim.x[sim.id('fr3') * 3 + 2])).toBeLessThan(0.01);
    expect(Math.abs(sim.x[sim.id('fc1') * 3 + 2] - sim.x[sim.id('fc5') * 3 + 2])).toBeLessThan(0.06);
    expect(Math.abs(sim.heading('FL'))).toBeLessThan(1.5); expect(Math.abs(sim.heading('RL'))).toBeLessThan(1.5);
    expect(sim.peak).toBeLessThan(0.6);
    sim.steer = 1; sim.run(0.8);
    for (const w of ['FL', 'FR']) { expect(sim.heading(w)).toBeGreaterThan(24); expect(sim.heading(w)).toBeLessThan(46); }
    sim.steer = 0; sim.run(0.5);
    for (let i = 2; i < sim.x.length; i += 3) sim.x[i] += 0.25; // a quarter-metre jump
    sim.peak = 0; sim.run(1.2);
    expect(sim.x.every(Number.isFinite)).toBe(true);
    expect(sim.peak).toBeLessThan(1);
    expect(Math.abs(sim.x[ref + 2] - z0)).toBeLessThan(0.07);
  }, 30000);
});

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
});
