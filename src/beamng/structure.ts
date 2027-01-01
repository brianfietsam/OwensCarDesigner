import type { CarModel } from '../geometry/car';
import { hitchPoints } from '../geometry/hitch';
import { lerp, type V3 } from '../geometry/mesh';
import { crazyOf, STEERS } from '../model/crazy';
import { byId, ENGINES } from '../model/options';
import { massOf } from '../model/perf';
import type { CarSpec } from '../model/spec';
import { addCorner, Kit, spring, type Beam, type Node } from './kit';
import { RAYS, wheelWeights } from './tables';

export type Corner = 'FL' | 'FR' | 'RL' | 'RR';
export interface Structure {
  nodes: Node[]; beams: Beam[]; tris: [string, string, string][];
  ref: [string, string, string, string];
  engine: string[];
  corners: Record<Corner, { outer: string; inner: string; arm: string; group: string }>;
  hubNodeWeight: number; /** front, rear */ tireNodeWeight: [number, number]; rays: number;
  driver: V3; cameraNodes: string[];
  mass: number;
}

export function buildStructure(s: CarSpec, car: CarModel): Structure {
  const sh = car.shape, mass = massOf(s), m = mass / 1400, e = byId(ENGINES, s.engine);
  const kit = new Kit((v, group) => (group === 'body' || group === 'engine' ? sh.place(v) : v)), { nodes, beams, tris, at, node, beam } = kit, c0 = crazyOf(s);
  // ---- bodyshell: seven cross-sections from nose to tail ----
  const ys = [0.06, sh.yF, sh.yF + sh.archR + 0.12, 0, sh.yR - sh.archR - 0.1, sh.yR, sh.L - 0.06];
  ys[3] = (ys[2] + ys[4]) / 2;
  const zFloor = sh.sill + 0.03, S = ys.length;
  const NAMES = ['fl', 'fc', 'fr', 'sl', 'sr', 'tc'];
  ys.forEach((y, i) => {
    const axle = i === 1 || i === 5, xf = axle ? Math.max(0.28, sh.track / 2 - sh.tw / 2 - 0.16) : sh.hw(y) * 0.88;
    const xs = sh.hw(y) * 0.92, zs = sh.zs(y) - 0.02, zt = Math.max(zs + 0.02, sh.zt(y) - 0.02);
    node(`fl${i}`, [xf, y, zFloor], 1, 'body'); node(`fc${i}`, [0, y, zFloor], 1, 'body'); node(`fr${i}`, [-xf, y, zFloor], 1, 'body');
    node(`sl${i}`, [xs, y, zs], 0.6, 'body'); node(`sr${i}`, [-xs, y, zs], 0.6, 'body'); node(`tc${i}`, [0, y, zt], 0.5, 'body');
  });
  const K = 2.4e6 * m;
  // crumple zones at both ends, a stiff cell in the middle
  const deformAt = [11000, 24000, 46000, 46000, 26000, 13000].map((d) => d * m);
  const all = (a: string[], b: string[], deform: number) => kit.all(a, b, K, deform);
  const sec = (i: number) => NAMES.map((n) => `${n}${i}`);
  for (let i = 0; i < S; i++) {
    all(sec(i), sec(i), Math.max(deformAt[i - 1] ?? 0, deformAt[i] ?? 0) * 0.8);
    if (i + 1 < S) all(sec(i), sec(i + 1), deformAt[i]);
  }
  // ---- roof ----
  const roof = !sh.p.cab.open, rw = (y: number) => sh.hw(y) * 0.94 - 0.055 - sh.p.cab.inset;
  const nearest = (y: number, n: number) => ys.map((v, i) => [Math.abs(v - y), i]).sort((a, b) => a[0] - b[0]).slice(0, n).map((v) => v[1]);
  const ry = [sh.cab.ft + 0.03, (sh.cab.ft + sh.cab.rt) / 2, sh.cab.rt - 0.03];
  if (roof) {
    ry.forEach((y, i) => { for (const [n, x] of [['rl', 1], ['rr', -1]] as const) node(`${n}${i}`, [x * rw(y), y, lerp(sh.cab.zF, sh.cab.zR, (i / 2) ** 2) - 0.05], 0.45, 'body'); });
    const pillars = (i: number) => nearest([sh.cab.fb + 0.1, ry[1], sh.cab.rb - 0.1][i], 3);
    const all6 = [0, 1, 2].flatMap((i) => [`rl${i}`, `rr${i}`]);
    all(all6, all6, 22000 * m);
    for (let i = 0; i < 3; i++) for (const q of pillars(i)) all([`rl${i}`, `rr${i}`], [`sl${q}`, `sr${q}`, `tc${q}`], 20000 * m);
  }
  // ---- load box or roll cage: four posts braced to the nearest sections ----
  const frame: [number, number, number][] = [];
  const bx = sh.p.box;
  if (bx) for (const f of [bx.f0, (bx.f0 + bx.f1) / 2, bx.f1]) frame.push([sh.fy(f), sh.W / 2 * 0.9, bx.z - 0.05]);
  else if (sh.p.cage) for (const y of [sh.cab.ft, sh.cab.rt - 0.05]) frame.push([y, rw(y), sh.H + 0.08]);
  if (frame.length) {
    frame.forEach(([y, x, z], i) => { node(`xl${i}`, [x, y, z], 0.4, 'body'); node(`xr${i}`, [-x, y, z], 0.4, 'body'); });
    const ids = frame.flatMap((_, i) => [`xl${i}`, `xr${i}`]);
    all(ids, ids, 20000 * m);
    frame.forEach(([y], i) => { for (const q of nearest(y, 3)) all([`xl${i}`, `xr${i}`], [`sl${q}`, `sr${q}`, `tc${q}`], 20000 * m); });
  }

  // ---- engine or motor ----
  const mid = !!sh.p.mid, yE = e.kind === 'electric' ? (s.drive === 'fwd' ? sh.yF : sh.yR) : mid ? sh.yR - 0.42 : sh.yF + 0.08;
  const engW = Math.max(9, e.mass / 5), ez = zFloor + 0.1;
  const eng = [node('e1l', [0.2, yE - 0.2, ez], engW, 'engine'), node('e1r', [-0.2, yE - 0.2, ez], engW, 'engine'), node('e2l', [0.2, yE + 0.2, ez], engW, 'engine'), node('e2r', [-0.2, yE + 0.2, ez], engW, 'engine'), node('e3', [0, yE, ez + 0.3], engW, 'engine')];
  all(eng, eng, 90000 * m);
  const eb = nearest(yE, 2);
  for (const q of eb) for (const n of eng) for (const f of ['fl', 'fc', 'fr', 'sl', 'sr']) beam(n, `${f}${q}`, { k: 5e5 * m, deform: 45000 * m });

  // ---- suspension: double wishbones all round ----
  const corners = {} as Structure['corners'];
  const unsprung = 24 * Math.max(Math.sqrt(m), m), up = unsprung / 5, steer = byId(STEERS, c0.steer);
  const springs: { corner: Corner; beam: Beam }[] = [];
  for (const [c, sx, front] of [['FL', 1, true], ['FR', -1, true], ['RL', 1, false], ['RR', -1, false]] as const) {
    const ax = sh.axles[front ? 'F' : 'R'], R = ax.R, rimR = ((s.rimSize * 0.0254) / 2) * ax.k, reach = Math.min(0.17, rimR * 0.72), turn = front ? steer.f : steer.r;
    const q = c.toLowerCase(), xw = ax.track / 2, y = ax.y;
    const { hl, hu, wi, wo, mounts: hp } = addCorner(kit, { q, hub: `hub_${c}`, sx, x: ax.x, y, R, xw, reach, caster: front ? 0.018 : 0, strut: 0.3, up, m, K, turn });
    corners[c] = { outer: wo, inner: wi, arm: hu, group: `hub_${c}` };
    const i = front ? 1 : 5;
    for (const a of hp) for (const j of [i - 1, i, i + 1]) for (const f of ['fl', 'fr', 'fc', 'sl', 'sr', 'tc']) {
      if ((f === 'fl' || f === 'sl') && sx < 0) continue;
      if ((f === 'fr' || f === 'sr') && sx > 0) continue;
      beam(a, `${f}${j}`, { k: 1.5e6 * m, deform: 50000 * m });
    }
    beam(hl, hp[5], { k: 1, deform: 60000 * m, strength: 250000 * m, kind: 'shock' });
    springs.push({ corner: c, beam: beams[beams.length - 1] });
  }

  // ---- tow hitch: a small frame bolted under the tail, holding the ball ----
  if (car.ball) {
    const { ball, frame: [x, y, z] } = hitchPoints(sh), zf = Math.max(0.1, z), w = 3.5 * Math.max(0.8, Math.sqrt(m));
    const h = [node('h1l', [x + 0.32, y - 0.28, zf], w, 'hitch'), node('h1r', [x - 0.32, y - 0.28, zf], w, 'hitch'), node('h2', [x, y - 0.05, Math.max(zf, ball[2]) + 0.18], w, 'hitch'), node('tw', ball, w * 2, 'hitch')];
    at.get('tw')!.extra = { couplerTag: 'tow_hitch', couplerStrength: 2001000, couplerRadius: 1 };
    for (const a of h) for (const b of h) beam(a, b, { k: 2.4e6 * Math.max(0.7, m), deform: 120000 * Math.max(1, m), strength: 400000 * Math.max(1, m) });
    for (const a of h) for (const f of [5, 6]) for (const q of ['fl', 'fc', 'fr', 'sl', 'sr']) beam(a, `${q}${f}`, { k: 9e5 * Math.max(0.7, m), deform: 60000 * Math.max(1, m), strength: 240000 * Math.max(1, m) });
  }

  // ---- share out the mass ----
  const rays = RAYS, hubNodeWeight = wheelWeights(s, m, sh.axles.F).hub, tireNodeWeight = [sh.axles.F, sh.axles.R].map((a) => wheelWeights(s, m, a).tire) as [number, number];
  const wheelMass = 4 * 2 * rays * (hubNodeWeight + (tireNodeWeight[0] + tireNodeWeight[1]) / 2);
  const fixed = nodes.filter((n) => n.group === 'engine' || n.group === 'hitch' || n.group.startsWith('hub_')).reduce((a, n) => a + n.w, 0);
  const mount = 4.5 * m, mounts = nodes.filter((n) => n.group === 'mount');
  for (const n of mounts) n.w *= mount;
  const shell = nodes.filter((n) => n.group === 'body');
  const fuel = e.kind === 'electric' ? 0 : 38;
  for (const n of shell) {
    const i = Number(n.id.slice(2));
    if (n.id[0] === 'f' && e.kind === 'electric' && i >= 2 && i <= 4) n.w *= 2; // battery in the floor
    if (n.id[0] !== 'r' && n.id[0] !== 'x' && (i === 0 || i === 6)) n.w *= 0.55;
  }
  const spare = mass - fixed - wheelMass - fuel - mounts.reduce((a, n) => a + n.w, 0), tot = shell.reduce((a, n) => a + n.w, 0);
  for (const n of shell) n.w *= spare / tot;
  for (const id of ['fl5', 'fr5']) if (fuel) at.get(id)!.fuel = true;

  // ---- what the body is made of ----
  const isShell = (id: string) => at.get(id)!.group === 'body';
  for (const b of beams) if (b.kind === 'body') {
    if (c0.made === 'jelly' && isShell(b.a) && isShell(b.b)) b.k *= 0.04;
    if (c0.made === 'jelly' || c0.made === 'tough') { b.deform = 1e9; b.strength = 1e9; }
    if (c0.made === 'cookie') { b.deform *= 0.6; b.strength = b.deform * 1.2; }
  }

  // ---- keep every node inside its stiffness budget ----
  kit.budget();

  // ---- springs and dampers, sized from the weight on each axle ----
  const sprung = nodes.filter((n) => !n.group.startsWith('hub_')), yFr = sh.axles.F.y, yRr = sh.axles.R.y;
  let wT = 0, wy = 0;
  for (const n of sprung) { const w = n.w + (n.fuel ? fuel / 2 : 0); wT += w; wy += w * n.p[1]; }
  const rearShare = (wy / wT - yFr) / (yRr - yFr);
  const soft = sh.p.kind === 'offroad' || sh.p.kind === 'pickup' ? 1.45 : sh.p.kind === 'supercar' ? 2.1 : 1.75;
  for (const { corner, beam: b } of springs) {
    const load1 = (wT * (corner[0] === 'F' ? 1 - rearShare : rearShare)) / 2;
    const { k, crit, cos } = spring(kit, b, load1, soft * Math.sqrt(s.stiffness) * (corner[0] === 'F' ? 1 : 1.08));
    if (c0.bouncy) { b.k = Math.round(k * 0.7); b.c = Math.round(crit * 0.05); b.cRebound = Math.round(crit * 0.07); }
    if (c0.bouncy) b.pre = +((load1 * 9.81) / cos / b.k).toFixed(4);
  }

  if (c0.on) { // the game reads the car's axes from these four, so they stay square however bent the body is
    const [o, b, l, u] = ['fc3', 'fc4', 'fl3', 'tc3'].map((id) => at.get(id)!);
    b.p = [o.p[0], b.p[1], o.p[2]]; l.p = [l.p[0], o.p[1], o.p[2]]; u.p = [o.p[0], o.p[1], u.p[2]];
  }

  // ---- collision skin ----
  const { tri, quad } = kit.skin([0, sh.y0, (sh.sill + sh.zs(sh.L / 2)) / 2]);
  for (let i = 0; i + 1 < S; i++) {
    const j = i + 1;
    for (const q of ['l', 'r']) { quad(`f${q}${i}`, `f${q}${j}`, `s${q}${j}`, `s${q}${i}`); quad(`s${q}${i}`, `s${q}${j}`, `tc${j}`, `tc${i}`); quad(`f${q}${i}`, `f${q}${j}`, `fc${j}`, `fc${i}`); }
  }
  for (const i of [0, S - 1]) for (const q of ['l', 'r']) quad(`f${q}${i}`, `s${q}${i}`, `tc${i}`, `fc${i}`);
  if (roof) {
    const a = nearest(sh.cab.fb + 0.1, 1)[0], z = Math.max(nearest(sh.cab.rb - 0.1, 1)[0], a + 1), c = Math.min(Math.max(a, 3), z);
    quad('rl0', 'rr0', 'rr1', 'rl1'); quad('rl1', 'rr1', 'rr2', 'rl2');
    quad(`sl${a}`, `sr${a}`, 'rr0', 'rl0'); quad(`sl${z}`, `sr${z}`, 'rr2', 'rl2');
    for (const q of ['l', 'r']) { tri(`s${q}${a}`, `r${q}0`, `r${q}1`); if (c !== a) tri(`s${q}${a}`, `s${q}${c}`, `r${q}1`); if (c !== z) tri(`s${q}${c}`, `s${q}${z}`, `r${q}1`); tri(`s${q}${z}`, `r${q}1`, `r${q}2`); }
  }

  if (bx) {
    const a = nearest(sh.fy(bx.f0), 1)[0], e = S - 1;
    for (const i of [0, 1]) { quad(`xl${i}`, `xr${i}`, `xr${i + 1}`, `xl${i + 1}`); for (const q of ['l', 'r']) tri(`x${q}${i}`, `x${q}${i + 1}`, `s${q}${i ? e : a}`); }
    for (const q of ['l', 'r']) tri(`s${q}${a}`, `s${q}${e}`, `x${q}1`);
    quad('xl2', 'xr2', `sr${e}`, `sl${e}`); quad('xl0', 'xr0', `sr${a}`, `sl${a}`);
  }

  kit.round();
  const eye = Math.min(sh.cab.zF - 0.16, sh.zs(sh.tub.y0) + 0.26), eyes = sh.place([Math.min(0.4, sh.hw(sh.tub.y0) * 0.42), sh.tub.y0 + 0.82, eye]);
  return {
    nodes, beams, tris, ref: ['fc3', 'fc4', 'fl3', 'tc3'], engine: eng, corners, hubNodeWeight, tireNodeWeight, rays, mass,
    driver: [eyes[0], +eyes[1].toFixed(3), +eyes[2].toFixed(3)],
    cameraNodes: ['sl2', 'sr2', 'sl3', 'sr3', 'fl3', 'fr3'],
  };
}
