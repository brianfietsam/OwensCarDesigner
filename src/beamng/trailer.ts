import type { CarModel } from '../geometry/car';
import { lerp } from '../geometry/mesh';
import { jackAt } from '../geometry/trailer';
import { crazyOf, GRIPS } from '../model/crazy';
import { BRAKES, byId } from '../model/options';
import { cargoOf, massOf } from '../model/perf';
import type { CarSpec } from '../model/spec';
import { HITCH_Z } from '../model/trailers';
import { addCorner, Kit, spring, type Beam } from './kit';
import { beamTable, nodeTable, RAYS, wheelTable, wheelWeights, type Row } from './tables';

/** Share of the weight on the ball. Too little and a trailer sways; too many kilos and it pushes the back of the car around in corners. */
const onBall = (mass: number) => Math.max(0.06, Math.min(0.11, 150 / mass));
/** How much the jack's legs shorten when the trailer is hitched. */
const FOLD = -0.45;
const SECTIONS = 6;

/** A trailer is a main part of its own, like a car. In the game it hooks its coupler onto any ball tagged "tow_hitch". */
export function buildTrailerJbeam(s: CarSpec, car: CarModel, slug: string, meshes: { name: string; part: string }[]): Record<string, unknown> {
  const t = car.trailer!, mass = massOf(s), wheels = t.axles.length * 2, cargo = cargoOf(s), c0 = crazyOf(s);
  // M sizes the frame, m one wheel's corner, both against a 1400 kg car.
  const M = Math.max(0.6, mass / 1400), m = Math.max(0.25, (mass / wheels) * 4 / 1400);
  const kit = new Kit((v) => t.place(v)), { nodes, beams, at, node, beam } = kit, K = 2.4e6 * M, deform = (t.tall ? 60000 : 95000) * M;

  // ---- frame, deck and walls: cross-sections from the front of the deck to the tail ----
  const S = SECTIONS, flat = t.L - (t.def.ramp?.len ?? 0);
  const ys = Array.from({ length: S }, (_, i) => (t.def.ramp ? (i === S - 1 ? t.L - 0.04 : lerp(t.T, flat, i / (S - 2))) : lerp(t.T + 0.02, t.L - 0.04, i / (S - 1))));
  const sec = ys.map((y, i) => {
    const zd = t.deck(y) - 0.02, zb = Math.max(0.1, zd - 0.22), x = t.hw(y) * 0.96, xb = Math.min(x, t.hb - (t.def.out ? 0 : t.tw + 0.16)), xw = Math.max(x, 0.2);
    const ids = ([['l', 1], ['c', 0], ['r', -1]] as const).flatMap(([q, k]) => [node(`b${q}${i}`, [k * xb, y, zb], 1.2, 'body'), node(`d${q}${i}`, [k * xw, y, zd], 1, 'body')]);
    if (t.tall) for (const [q, k] of [['l', 1], ['r', -1]] as const) ids.push(node(`w${q}${i}`, [k * xw, y, t.top(y) - 0.03], cargo ? 1.1 : 0.7, 'body'));
    return ids;
  });
  for (let i = 0; i < S; i++) { kit.all(sec[i], sec[i], K, deform); if (i + 1 < S) kit.all(sec[i], sec[i + 1], K, deform); }

  // ---- tongue, coupler and the jack that holds them up when nothing else does ----
  const yj = jackAt(t), heavy = 4 * Math.sqrt(M), front = [...sec[0], ...sec[1]];
  const tongue = [node('tg', [0, 0, HITCH_Z], heavy * 2, 'tongue')];
  at.get('tg')!.extra = { tag: 'tow_hitch', couplerStrength: 801000, importElectrics: ['lowhighbeam', 'reverse', 'signal_L', 'signal_R'], importInputs: ['brake', 'parkingbrake'] };
  const legs = [0, 1, 2].map((i) => { const a = (i / 3) * Math.PI * 2 + Math.PI / 2; return node(`j${i}`, [Math.cos(a) * 0.12, yj + Math.sin(a) * 0.12, HITCH_Z], heavy, 'jack'); });
  tongue.push(...legs);
  kit.all(tongue, tongue, 2.4e6 * M, 140000 * M); kit.all(tongue, front, 1.8e6 * M, 110000 * M);
  const foot = node('jf', [0, yj, 0.01], 1.2 * heavy, 'jack');
  at.get(foot)!.extra = { frictionCoef: 0.8 };
  for (const q of legs) beam(foot, q, { k: 1.2e6 * M, deform: 60000 * M, kind: 'steer', factor: FOLD });

  // ---- wheels: the same double-wishbone corner as a car's, without steering ----
  const weights = wheelWeights(s, m, t), up = (24 * Math.max(Math.sqrt(m), m)) / 5, reach = Math.min(0.17, ((s.rimSize * 0.0254) / 2) * 0.72);
  const corners: { c: string; outer: string; inner: string; arm: string; spring: Beam }[] = [];
  t.axles.forEach((y, a) => {
    for (const [side, sx] of [['R', -1], ['L', 1]] as const) {
      const c = `T${side}${a + 1}`, { hl, hu, wi, wo, mounts } = addCorner(kit, { q: c.toLowerCase(), hub: `hub_${c}`, sx, x: 0, y, R: t.R, xw: t.track / 2, reach, caster: 0, strut: 0.06, up, m, K, turn: 0 });
      const near = ys.map((v, i) => [Math.abs(v - y), i]).sort((p, q) => p[0] - q[0]).slice(0, 3).map((v) => v[1]);
      for (const p of mounts) for (const i of near) for (const q of ['bc', 'dc', sx > 0 ? 'bl' : 'br', sx > 0 ? 'dl' : 'dr']) beam(p, `${q}${i}`, { k: 1.5e6 * m, deform: 70000 * Math.max(m, M * 0.7) });
      beam(hl, mounts[5], { k: 1, deform: 60000 * m, strength: 250000 * m, kind: 'shock' });
      corners.push({ c, outer: wo, inner: wi, arm: hu, spring: beams[beams.length - 1] });
    }
  });

  // ---- share out the mass, packed so the right amount rests on the ball ----
  const sum = (g: (n: (typeof nodes)[number]) => boolean, f = (n: (typeof nodes)[number]) => n.w) => nodes.filter(g).reduce((a, n) => a + f(n), 0), shell = nodes.filter((n) => n.group === 'body');
  for (const n of nodes) if (n.group === 'mount') n.w *= Math.min(4.5 * m, (mass * 0.12) / (wheels * 6));
  const y0 = (n: (typeof nodes)[number]) => kit.raw.get(n.id)![1], axle = t.axles.reduce((a, b) => a + b, 0) / t.axles.length, rolling = wheels * 2 * RAYS * (weights.hub + weights.tire);
  const other = sum((n) => n.group !== 'body'), spare = mass - other - rolling;
  for (const n of shell) { const i = Number(n.id.slice(2)); n.w *= (ys[Math.min(S - 1, i + 1)] - ys[Math.max(0, i - 1)]) / 2; }
  const level = spare / shell.reduce((a, n) => a + n.w, 0);
  for (const n of shell) n.w *= level;
  const want = onBall(mass) * mass * axle - sum((n) => n.group !== 'body', (n) => n.w * (axle - y0(n))), mid = shell.reduce((a, n) => a + n.w * y0(n), 0) / spare;
  const tilt = (spare * (axle - mid) - want) / shell.reduce((a, n) => a + n.w * (y0(n) - mid) ** 2, 0), most = 0.75 / Math.max(mid - t.T, t.L - mid), lean = Math.max(-most, Math.min(most, tilt));
  for (const n of shell) n.w *= 1 + lean * (y0(n) - mid);
  if (c0.made === 'tough') for (const b of beams) if (b.kind === 'body') { b.deform = 1e9; b.strength = 1e9; }
  kit.budget();

  // ---- springs sized for what each wheel carries ----
  const sprung = nodes.filter((n) => !n.group.startsWith('hub_')), W = sprung.reduce((a, n) => a + n.w, 0), per = (sprung.reduce((a, n) => a + n.w * y0(n), 0) / axle) / wheels;
  for (const q of corners) spring(kit, q.spring, Math.min(per, W / wheels), 1.9 * Math.sqrt(s.stiffness));

  // ---- collision skin ----
  const { quad } = kit.skin([0, (t.T + t.L) / 2, t.deck(t.T)]), closed = t.roofed, ends = t.tall && (closed || t.id !== 'logger');
  for (let i = 0; i + 1 < S; i++) {
    const j = i + 1;
    for (const q of ['l', 'r']) { quad(`d${q}${i}`, `d${q}${j}`, `dc${j}`, `dc${i}`); quad(`b${q}${i}`, `b${q}${j}`, `d${q}${j}`, `d${q}${i}`); quad(`b${q}${i}`, `b${q}${j}`, `bc${j}`, `bc${i}`); if (t.tall) quad(`d${q}${i}`, `d${q}${j}`, `w${q}${j}`, `w${q}${i}`); }
    if (t.tall && closed) quad(`wl${i}`, `wr${i}`, `wr${j}`, `wl${j}`);
  }
  for (const i of [0, S - 1]) { for (const q of ['l', 'r']) quad(`b${q}${i}`, `d${q}${i}`, `dc${i}`, `bc${i}`); if (ends) quad(`dl${i}`, `dr${i}`, `wr${i}`, `wl${i}`); }
  kit.round();

  const hydros: Row[] = [['id1:', 'id2:']];
  for (const b of beams) if (b.kind === 'steer') hydros.push([b.a, b.b, { beamSpring: b.k, beamDamp: b.c, beamDeform: Math.round(b.deform), beamStrength: Math.round(b.strength), inputSource: 'feet', factor: b.factor, inRate: 0.8, outRate: 0.8, autoCenterRate: 0.8 }]);

  const { table: pressureWheels } = wheelTable(s, { mass: m * 1400, m, rays: RAYS, hubNodeWeight: weights.hub, tireNodeWeight: weights.tire, axle: { R: t.R, tw: t.tw, k: 1 }, grip: byId(GRIPS, c0.grip).k, abs: false });
  const brake = Math.round(0.65 * 9.81 * (mass / wheels) * t.R * byId(BRAKES, s.brakes).k);
  for (const q of corners) pressureWheels.push([q.c, `${slug}_wheel_${q.c}`, `${slug}_tire_${q.c}`, q.outer, q.inner, 9999, q.arm, q.c[1] === 'R' ? 1 : -1, { brakeTorque: brake, parkingTorque: brake }]);

  const flexbodies: Row[] = [['mesh', '[group]:', 'nonFlexMaterials']];
  for (const { name, part } of meshes) {
    const [kind, c] = part.split('_');
    flexbodies.push([name, kind === 'body' ? [`${slug}_body`, `${slug}_tongue`] : [kind === 'jack' ? `${slug}_jack` : kind === 'tire' ? `${slug}_tire_${c}` : kind === 'rim' ? `${slug}_wheel_${c}` : `${slug}_hub_${c}`]]);
  }
  const size = Math.max(4.2, t.L);
  return {
    [slug]: {
      information: { authors: "Owen's Car Designer", name: s.name },
      slotType: 'main',
      refNodes: [['ref:', 'back:', 'left:', 'up:'], ['bc2', 'bc3', 'bl2', 'dc2']],
      cameraExternal: { distance: +(size * 1.15).toFixed(2), distanceMin: +(size * 0.6).toFixed(2), offset: { x: 0, y: 0, z: 0.5 }, fov: 65 },
      cameraChase: { distance: +(size * 1.15).toFixed(2), distanceMin: +(size * 0.6).toFixed(2), defaultRotation: { x: 0, y: -12, z: 0 }, offset: { x: 0, y: 0, z: 0.7 }, fov: 65 },
      controller: [['fileName'], ['vehicleController', {}], ['trailerFeet', {}]],
      glowMap: { [`${slug}_taillight`]: { simpleFunction: { lowhighbeam: 0.4, brake: 1 }, off: `${slug}_taillight`, on: `${slug}_taillight_on` } },
      flexbodies, nodes: nodeTable(slug, nodes, [], ['mount']), beams: beamTable(beams, m, 0.08), hydros,
      triangles: [['id1:', 'id2:', 'id3:'], { group: `${slug}_body` }, { dragCoef: closed ? 14 : 8 }, ...kit.tris, { group: '' }], pressureWheels,
    },
  };
}
