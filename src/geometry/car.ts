import { crazyOf } from '../model/crazy';
import { presetById } from '../model/presets';
import type { CarSpec } from '../model/spec';
import { Detailer, type Off } from './detailer';
import { hitch } from './hitch';
import { clamp, lerp, Projector, smooth, Soup, type Mat, type Mesh, type V3 } from './mesh';
import { plateText, write } from './lettering';
import { shapeOf, type Shape } from './shape';
import { toys, toyWheel } from './toys';
import { buildTrailer } from './trailer';
import { trailerShape, type TrailerShape } from './trailerShape';
import { buildWheel } from './wheel';

/** Wheels are named FL, FR, RL, RR on a car and TL1, TR1, TL2... on a trailer. */
export type PartId = 'body' | 'hitch' | 'jack' | `${'tire' | 'rim' | 'brake'}_${string}`;
export interface CarModel { shape: Shape; /** set when this is a trailer */ trailer?: TrailerShape; /** where the tow ball is, if there is one */ ball?: V3; parts: { id: PartId; meshes: Mesh[] }[]; wheels: Record<string, V3> }

/* ---------- lower body ---------- */

const NS = 16, NU = 8, NR = 5, NT = 10; // points up the flank, over the shoulder, across the top

function lowerBody(s: CarSpec, sh: Shape, g: Soup): void {
  const { L, yF, yR, archR, archZ, p } = sh;
  const bed = p.bed ? ([sh.fy(p.bed[0]), sh.fy(p.bed[1])] as const) : null;
  const tubs = [{ y0: sh.tub.y0, y1: sh.tub.y1, z: sh.tub.z, wall: sh.tub.wall, mat: 'interior' as Mat }];
  if (bed) tubs.push({ y0: bed[0], y1: bed[1], z: sh.sill + 0.34, wall: 0.07, mat: 'black' });

  interface St { y: number; arch: number | null; tub: number | null; shrink: number }
  const st: St[] = [];
  const nr = Math.max(p.noseR, 0.07), bend = [78, 64, 49, 33, 16, 0].map((a) => (a * Math.PI) / 180);
  for (const a of bend) st.push({ y: nr * (1 - Math.sin(a) / Math.sin(bend[0])), arch: null, tub: null, shrink: 1 - Math.cos(a) });
  const ends = st.map((q) => ({ ...q, y: L - q.y * 0.8 }));
  const ys = new Set<number>();
  for (let i = 1; i < 72; i++) ys.add(nr + ((L - nr * 1.8) * i) / 72);
  const inArch = (y: number, c: number) => Math.abs(y - c) < archR - 1e-6;
  const plain = [...ys].filter((y) => !inArch(y, yF) && !inArch(y, yR) && y > nr + 0.02 && y < L - nr * 0.8 - 0.02);
  for (const y of plain) st.push({ y, arch: null, tub: null, shrink: 0 });
  for (const c of [yF, yR]) {
    st.push({ y: c - archR, arch: null, tub: null, shrink: 0 }, { y: c + archR, arch: null, tub: null, shrink: 0 });
    for (let i = 0; i <= 30; i++) st.push({ y: c - archR * Math.cos((i / 30) * Math.PI), arch: c, tub: null, shrink: 0 });
  }
  st.push(...ends);
  // Tub walls need a pair of stations at the same place: one on the surface, one in the well.
  for (const t of tubs) for (const y of [t.y0, t.y1]) {
    const arch = inArch(y, yF) ? yF : inArch(y, yR) ? yR : null;
    st.push({ y, arch, tub: null, shrink: 0 });
  }
  const order = (q: St) => (q.arch !== null && Math.abs(q.y - (q.arch - archR)) < 1e-6 ? 1 : q.arch !== null && Math.abs(q.y - (q.arch + archR)) < 1e-6 ? -1 : 0);
  st.sort((a, b) => (Math.abs(a.y - b.y) < 1e-6 ? order(a) - order(b) : a.y - b.y));
  const full: St[] = [];
  for (const q of st) {
    const last = full[full.length - 1];
    if (last && Math.abs(last.y - q.y) < 1e-6 && last.arch === q.arch) continue;
    const ti = tubs.findIndex((t) => q.y > t.y0 + 1e-6 && q.y < t.y1 - 1e-6);
    const start = tubs.findIndex((t) => Math.abs(q.y - t.y0) < 1e-6), end = tubs.findIndex((t) => Math.abs(q.y - t.y1) < 1e-6);
    if (start >= 0) full.push(q, { ...q, tub: start });
    else if (end >= 0) full.push({ ...q, tub: end }, q);
    else full.push({ ...q, tub: ti >= 0 ? ti : null });
  }

  const flareAmt = p.flare + (s.flares ? 0.05 : 0);
  const ring = (q: St): { pts: V3[]; edge: V3; inner: V3; floorIn: V3; floorC: V3 } => {
    const { y } = q;
    const bz = sh.zb(y);
    const archTop = q.arch === null ? bz : Math.max(bz, archZ + Math.sqrt(Math.max(0, archR * archR - (y - q.arch) ** 2)));
    const zs = sh.zs(y), lo = Math.min(archTop, zs - 0.05);
    const ys2 = y < L / 2 ? yF : yR;
    const flare = (z: number) => { const d = Math.hypot(y - ys2, Math.max(z, archZ) - archZ) - archR; return flareAmt * (1 - smooth(-0.01, s.flares ? 0.1 : 0.17, Math.max(0, d))) * (Math.abs(d) < 0.3 ? 1 : 0) * smooth(sh.sill - 0.02, sh.sill + 0.12, z); };
    const pts: V3[] = [];
    // The top rows keep their height along the whole car, so the crease runs straight over the wheels.
    const zu = Math.max(lerp(sh.sill, zs, 0.68), lerp(lo, zs, 0.35));
    for (let i = 0; i < NS; i++) { const z = i < NS - NU ? lerp(lo, zu, i / (NS - NU)) : lerp(zu, zs, (i - NS + NU) / (NU - 1)); pts.push([sh.sideX(y, z) + flare(z), y, z]); }
    const xs = pts[NS - 1][0], x0 = sh.hw(y) * 0.94;
    for (let i = 1; i <= NR; i++) { const x = x0 - 0.07 * (1 - Math.cos((i / NR) * (Math.PI / 2))); pts.push([x + (xs - x0) * (1 - i / NR), y, sh.topZ(x, y)]); }
    const xe = x0 - 0.07;
    if (q.tub === null) for (let i = 1; i <= NT; i++) { const x = xe * (1 - i / NT); pts.push([x, y, sh.topZ(x, y)]); }
    else {
      const t = tubs[q.tub], xt = x0 - Math.max(t.wall, 0.072);
      pts.push([xt, y, sh.topZ(xt, y)], [xt - 0.01, y, t.z]);
      for (let i = 1; i <= NT - 2; i++) pts.push([(xt - 0.01) * (1 - i / (NT - 2)), y, t.z]);
    }
    if (q.shrink > 0) {
      const mid = (bz + sh.zt(y)) / 2, k = q.shrink;
      for (const v of pts) { v[0] *= 1 - 0.085 * k; v[2] = mid + (v[2] - mid) * (1 - 0.17 * k); }
    }
    const e = pts[0], xin = Math.max(0.3, sh.track / 2 - sh.tw / 2 - 0.1), ex: V3 = [e[0], y, e[2]];
    return { pts, edge: ex, inner: [Math.min(xin, e[0] - 0.05), y, e[2]], floorIn: [Math.min(xin, e[0] - 0.05), y, bz], floorC: [0, y, bz] };
  };
  const rings = full.map(ring);
  const W = sh.warp;
  for (const r of rings) { r.pts = r.pts.map(W); r.edge = W(r.edge); r.inner = W(r.inner); r.floorIn = W(r.floorIn); r.floorC = W(r.floorC); }

  for (let i = 0; i + 1 < rings.length; i++) {
    const a = rings[i], b = rings[i + 1], tub = full[i].tub !== null && full[i + 1].tub !== null ? tubs[full[i].tub!].mat : null;
    const wall = (full[i].tub === null) !== (full[i + 1].tub === null) ? tubs[(full[i].tub ?? full[i + 1].tub)!].mat : null;
    for (let j = 0; j + 1 < a.pts.length; j++) {
      let m: Mat = 'paint';
      if (j >= NS + NR) m = tub ?? wall ?? 'paint'; else if (j >= NS + NR - 1 && (tub || wall)) m = 'paint';
      if (j < 2 && full[i].y > yF && full[i].y < yR && full[i].arch === null && full[i + 1].arch === null && s.trimFinish !== 'body') m = 'black'; // sill
      g.quad(m, a.pts[j], b.pts[j], b.pts[j + 1], a.pts[j + 1], true);
    }
    g.quad('under', a.inner, b.inner, b.edge, a.edge, true);
    g.quad('under', a.floorIn, b.floorIn, b.inner, a.inner, true);
    g.quad('under', a.floorC, b.floorC, b.floorIn, a.floorIn, true);
  }
  // Close the nose and tail with horizontal strips.
  for (const [r, sign] of [[rings[0], -1], [rings[rings.length - 1], 1]] as const) {
    const N = 10;
    for (let j = 0; j + 1 < r.pts.length; j++) for (let k = 0; k < N; k++) {
      const at = (v: V3, t: number): V3 => {
        const x = v[0] * (1 - t), yy = sign < 0 ? 0 : L;
        return sh.warp([x, yy, v[2]]);
      };
      const a = at(r.pts[j], k / N), b = at(r.pts[j], (k + 1) / N), c = at(r.pts[j + 1], (k + 1) / N), d = at(r.pts[j + 1], k / N);
      if (sign < 0) g.quad('paint', b, a, d, c, true); else g.quad('paint', a, b, c, d, true);
    }
  }
}

/* ---------- cabin ---------- */

type Col = 'front' | 'A' | 'side' | 'B' | 'C' | 'solid' | 'rear';
function cabin(s: CarSpec, sh: Shape, g: Soup): void {
  const { cab, p } = sh, roofMat: Mat = s.twoTone ? 'roof' : 'paint';
  const cols: Col[] = [], side: number[] = [0];
  const wP = 0.018, marks = [...p.cab.pillars].sort((a, b) => a - b);
  const brk: { f: number; c: Col }[] = [{ f: 0.02, c: 'A' }];
  for (const m of marks) brk.push({ f: m - wP, c: 'side' }, { f: m + wP, c: 'B' });
  brk.push({ f: 0.965, c: 'side' }, { f: 1, c: 'C' });
  const sideCols: Col[] = [];
  let prev = 0;
  for (const b of brk) {
    const n = Math.max(1, Math.round((b.f - prev) / 0.1));
    for (let i = 1; i <= n; i++) {
      const f = lerp(prev, b.f, i / n); side.push(f);
      sideCols.push(b.c === 'side' && p.cab.solidFrom && f > p.cab.solidFrom ? 'solid' : b.c);
    }
    prev = b.f;
  }
  const NF = 7, NC = 4;
  for (let i = 0; i < NF; i++) cols.push(i === NF - 1 ? 'A' : 'front');
  for (let i = 0; i < NC; i++) cols.push('A');
  cols.push(...sideCols);
  for (let i = 0; i < NC; i++) cols.push('C');
  for (let i = 0; i < NF; i++) cols.push(i === 0 ? 'C' : 'rear');

  const outline = (yA: number, yD: number, wA: (y: number) => number, bowF: number, bowR: number, rc: number): [number, number][] => {
    const out: [number, number][] = [], wf = wA(yA + bowF), wr = wA(yD - bowR);
    const xf = wf - rc, xr = wr - rc;
    const yf = (x: number) => yA + bowF * (x / wf) ** 2, yr = (x: number) => yD - bowR * (x / wr) ** 2;
    for (let i = 0; i <= NF; i++) { const x = (i === NF ? 1 : (i / (NF - 1)) * 0.94) * xf; out.push([x, yf(x)]); }
    const cy = rc * 1.1, y1 = yf(xf) + cy, y2 = yr(xr) - cy;
    for (let i = 1; i <= NC; i++) { const a = ((i / NC) * Math.PI) / 2; out.push([xf + (wA(y1) - xf) * Math.sin(a), y1 - cy * Math.cos(a)]); }
    for (let i = 1; i < side.length; i++) { const y = lerp(y1, y2, side[i]); out.push([wA(y), y]); }
    for (let i = 1; i <= NC; i++) { const a = ((i / NC) * Math.PI) / 2; out.push([xr + (wA(y2) - xr) * Math.cos(a), y2 + cy * Math.sin(a)]); }
    for (let i = 1; i <= NF; i++) { const x = (i === 1 ? 0.94 : 1 - (i - 1) / (NF - 1) * 1) * xr * (i === 1 ? 1 : 0.94); out.push([i === NF ? 0 : x, yr(x)]); }
    return out;
  };
  const wBase = (y: number) => sh.hw(y) * 0.94 - 0.055;
  const wTop = (y: number) => Math.min(wBase(y), sh.W / 2 * 0.94 - 0.055) - p.cab.inset * lerp(1, 1.12, smooth(cab.ft, cab.rt, y));
  const base = outline(cab.fb, cab.rb, wBase, 0.2, 0.1, 0.075), top = outline(cab.ft, cab.rt, wTop, 0.09, 0.06, 0.075);
  const roofZ = (y: number) => { const t = clamp((y - cab.ft) / (cab.rt - cab.ft), 0, 1); return lerp(cab.zF, cab.zR, t * t) - 0.045; };
  const levels = [0, 0.04, 0.2, 0.36, 0.52, 0.68, 0.82, 0.91, 0.94, 0.965, 0.985, 1], GLASS = 7; // above the glass the sheet metal rolls over into the roof
  const ring = (t: number): V3[] => base.map(([bx, by], i) => {
    const [tx, ty] = top[i], bow = Math.sin(Math.PI * t);
    const z0 = sh.topZ(Math.min(bx, sh.hw(by) * 0.94), by) - 0.02;
    const k = i <= NF ? 1 - i / NF : i >= base.length - NF - 1 ? (i - (base.length - NF - 1)) / NF : 0;
    const dir = i <= NF ? -1 : 1, q = clamp((t - 0.91) / 0.09, 0, 1), roll = 0.045 * (1 - Math.sqrt(1 - q * q * 0.96));
    return sh.warp([lerp(bx, tx, t) + 0.028 * bow * (bx / (sh.W / 2)) - roll * (1 - k), lerp(by, ty, t) + dir * k * (0.018 * bow - roll), lerp(z0, roofZ(ty), t)]);
  });
  const rings = levels.map(ring);
  const open = !!p.cab.open, blackPillar = s.trimFinish === 'black' || s.trimFinish === 'carbon';
  for (let l = 0; l + 1 < rings.length; l++) for (let i = 0; i < cols.length; i++) {
    const c = cols[i], band = l === 0 || l >= GLASS;
    if (open && !(c === 'front' || (c === 'A' && i <= NF + NC))) continue;
    let m: Mat = 'glass';
    if (c === 'A') m = blackPillar ? 'black' : roofMat;
    if (c === 'B') m = p.cab.solidFrom && side[i - NF - NC] > p.cab.solidFrom ? roofMat : 'black';
    if (c === 'C' || c === 'solid') m = roofMat;
    if (band) m = l === 0 ? (c === 'solid' ? roofMat : 'trim') : open ? 'trim' : roofMat;
    if (c === 'front' || c === 'rear') m = band ? (l === 0 ? 'black' : open ? 'black' : roofMat) : 'glass';
    if (!band && !open && (i === NF - 1 || i === cols.length - NF)) m = 'rubber'; // seal around the glass
    const a = rings[l][i], b = rings[l][i + 1], d = rings[l + 1][i], e = rings[l + 1][i + 1];
    g.quad(m, a, b, e, d, true);
    if (open) g.quad(m === 'glass' ? 'glass' : 'black', a, d, e, b, true);
  }
  if (open) return;
  const last = rings[rings.length - 1], N = 7;
  for (let i = 0; i < cols.length; i++) for (let k = 0; k < N; k++) {
    const at = (v: V3, t: number): V3 => {
      const w = Math.max(0.05, wTop(clamp(v[1], cab.ft, cab.rt))), x = v[0] * (1 - t);
      const q = (x / w) ** 2, edge = clamp(Math.min(v[1] - cab.ft - 0.09 * q - 0.037, cab.rt - v[1] - 0.06 * q - 0.037) / 0.3, 0, 1);
      if (t === 0) return v;
      const e2 = edge * (2 - edge), side2 = 1 - Math.min(1, x / w) ** 3;
      return [x, v[1], v[2] + 0.045 * Math.max(0, side2) * e2];
    };
    g.quad(roofMat, at(last[i], k / N), at(last[i + 1], k / N), at(last[i + 1], (k + 1) / N), at(last[i], (k + 1) / N), true);
  }
}

/* ---------- things laid onto the finished surface ---------- */
/** One lamp: chrome bowl around a bright lens. */
function lampUnit(d: Detailer, x: number, z: number, r: number): void {
  d.patch('front', 'chrome', d.disc(x, z, r * 0.72, r), 24, 3, (_u, v) => 0.004 + 0.008 * v, { jump: 0.3 });
  d.patch('front', 'headlight', d.disc(x, z, 0.0005, r * 0.72), 24, 4, (_u, v) => 0.004 + 0.007 * Math.sqrt(1 - v * v * 0.99), { jump: 0.3 });
}
function front(s: CarSpec, d: Detailer): void {
  const sh = d.shape, w = sh.hw(0) * 0.94, z0 = sh.zb(0), z1 = sh.zs(0), h = z1 - z0, Z = (t: number) => z0 + h * t;
  const lz = sh.p.kind === 'offroad' ? 0.72 : 0.77;
  // headlights: dark housing, lamps and a light strip inside, clear cover over the top
  if (s.lights === 'round') {
    const r = Math.min(0.105, h * 0.2), cx = w - r - 0.07;
    d.patch('front', 'chrome', d.disc(cx, Z(lz), r * 0.98, r * 1.17), 36, 4, (_u, v) => 0.006 + 0.016 * Math.sin(Math.PI * v), { jump: 0.3 });
    d.patch('front', 'lamp', d.disc(cx, Z(lz), 0.0005, r), 36, 2, 0.003, { jump: 0.3 });
    lampUnit(d, cx, Z(lz), r * 0.56);
    d.patch('front', 'headlight', d.disc(cx, Z(lz), r * 0.8, r * 0.92), 36, 1, 0.008, { jump: 0.3 });
    d.patch('front', 'lens', d.disc(cx, Z(lz), 0.0005, r), 36, 6, (_u, v) => 0.008 + 0.022 * (1 - v * v), { jump: 0.3 });
  } else {
    const q: [number, number][] = s.lights === 'slim'
      ? [[w * 0.56, Z(0.72)], [w * 0.985, Z(0.79)], [w * 0.985, Z(0.9)], [w * 0.52, Z(0.81)]]
      : s.lights === 'block' ? [[w * 0.68, Z(0.58)], [w * 0.975, Z(0.58)], [w * 0.975, Z(0.88)], [w * 0.68, Z(0.88)]]
        : [[w * 0.6, Z(0.65)], [w * 0.985, Z(0.73)], [w * 0.985, Z(0.92)], [w * 0.52, Z(0.8)]];
    const grow = (k: number) => { const cx = q.reduce((a, b) => a + b[0], 0) / 4, cy = q.reduce((a, b) => a + b[1], 0) / 4; return q.map(([x, y]): [number, number] => [x + Math.sign(x - cx) * k, y + Math.sign(y - cy) * k]); };
    const map = d.quadMap(q), at = (u0: number, u1: number, v0: number, v1: number) => (u: number, v: number) => map(lerp(u0, u1, u), lerp(v0, v1, v)), tallAt = (u: number) => map(u, 1)[1] - map(u, 0)[1];
    d.patch('front', 'rubber', d.quadMap(grow(0.006)), 16, 4, 0.0015, { jump: 0.4 });
    d.patch('front', 'lamp', map, 16, 4, 0.003, { jump: 0.4 });
    for (const u of s.lights === 'slim' ? [0.34, 0.52, 0.7] : s.lights === 'block' ? [0.28, 0.72] : [0.42, 0.7]) { const [x, y] = map(u, 0.5); lampUnit(d, x, y, Math.min(tallAt(u) * 0.34, s.lights === 'block' ? (q[1][0] - q[0][0]) * 0.2 : 0.05)); }
    const thin = Math.min(0.2, 0.012 / tallAt(0.5));
    if (s.lights === 'block') { for (const v of [0.07, 0.93]) d.patch('front', 'headlight', at(0.05, 0.95, v - thin / 2, v + thin / 2), 12, 1, 0.006, { jump: 0.4 }); } // light strips, top and bottom
    else { d.patch('front', 'headlight', at(0.03, 0.97, 0.08, 0.08 + thin), 20, 1, 0.006, { jump: 0.4 }); d.patch('front', 'headlight', at(0.955, 0.975, 0.08, 0.85), 1, 8, 0.006, { jump: 0.4 }); }
    d.patch('front', 'lens', map, 18, 8, (u, v) => 0.006 + 0.016 * (Math.sin(Math.PI * clamp(u, 0.001, 0.999)) * Math.sin(Math.PI * clamp(v, 0.001, 0.999))) ** 0.4, { jump: 0.4 });
  }
  // grille
  const band = (x: number, a: number, b: number, mat: Mat, off: Off = 0.004, xt = x) => d.patch('front', mat, d.quadMap([[0, Z(a)], [x, Z(a)], [xt, Z(b)], [0, Z(b)]]), 10, 4, off, { jump: 0.4 });
  const bars = (x: number, a: number, b: number, n: number, mat: Mat, xt = x) => { for (let i = 0; i < n; i++) { const t = lerp(a, b, (i + 0.5) / n), xx = lerp(x, xt, (i + 0.5) / n) - 0.01; band(xx, t - 0.01, t + 0.01, mat, (_u, v) => 0.01 + 0.012 * Math.sin(Math.PI * clamp(v, 0.02, 0.98)) ** 0.6); } };
  const inner = s.lights === 'round' ? w - 0.36 : s.lights === 'block' ? w * 0.64 : w * 0.48;
  if (s.grille === 'bars') { band(inner * 0.84, 0.5, 0.88, 'trim', 0.004, inner * 0.95); band(inner * 0.84 - 0.015, 0.515, 0.865, 'mesh', 0.007, inner * 0.95 - 0.015); bars(inner * 0.82, 0.52, 0.86, 7, 'trim', inner * 0.92); }
  if (s.grille === 'full') {
    const x = Math.max(inner, 0.4); band(x, 0.5, 0.92, 'trim'); band(x - 0.018, 0.525, 0.895, 'mesh', 0.007); bars(x - 0.02, 0.53, 0.89, 4, 'trim');
    d.patch('front', 'trim', d.disc(0, Z(0.71), 0.0005, 0.055), 24, 2, 0.022, { mirror: false });
  }
  if (s.grille === 'wide') { band(w * 0.5 + 0.012, 0.185, 0.675, 'black', 0.003, w * 0.42 + 0.012); band(w * 0.5, 0.2, 0.66, 'mesh', 0.005, w * 0.42); bars(w * 0.49, 0.24, 0.62, 3, 'black', w * 0.42); d.patch('front', 'chrome', d.disc(0, Z(0.78), 0.0005, 0.032), 24, 4, (_u, v) => 0.004 + 0.006 * Math.sqrt(1 - v * v * 0.98), { mirror: false }); }
  if (s.grille === 'slots') for (const k of [0, 1, 2, 3]) {
    const gap = (inner * 2) / 7.4, c = k * gap;
    d.patch('front', 'black', d.quadMap([[c - gap * 0.3, Z(0.52)], [c + gap * 0.3, Z(0.52)], [c + gap * 0.3, Z(0.9)], [c - gap * 0.3, Z(0.9)]]), 2, 4, 0.004, { mirror: k > 0 });
  }
  if (s.grille === 'none') d.patch('front', 'chrome', d.disc(0, Z(0.8), 0.0005, 0.034), 24, 4, (_u, v) => 0.004 + 0.006 * Math.sqrt(1 - v * v * 0.98), { mirror: false });
  // lower intake and corner vents
  if (s.grille !== 'wide') { band(w * 0.52 + 0.01, 0.07, 0.31, 'black', 0.003, w * 0.48 + 0.01); band(w * 0.52, 0.08, 0.3, 'mesh', 0.005, w * 0.48); bars(w * 0.5, 0.1, 0.28, 2, 'black'); }
  d.patch('front', 'black', d.quadMap([[w * 0.66, Z(0.12)], [w * 0.93, Z(0.14)], [w * 0.93, Z(0.4)], [w * 0.74, Z(0.34)]]), 6, 3, 0.004, { jump: 0.4 });
  d.patch('front', 'signal', d.quadMap([[w * 0.78, Z(0.43)], [w * 0.95, Z(0.45)], [w * 0.95, Z(0.49)], [w * 0.78, Z(0.46)]]), 5, 1, 0.005, { jump: 0.4 });
  // splitter lip, or a proper bumper on trucks
  const tall = ['pickup', 'offroad', 'van'].includes(sh.p.kind) || sh.p.group === 'Classic';
  if (tall) d.patch('front', s.trimFinish === 'body' ? 'paint' : 'trim', (u, v) => [u * w * 0.985, Z(lerp(0.3, 0.47, v))], 16, 6, (_u, v) => 0.012 + 0.05 * Math.sin(Math.PI * clamp(v, 0.02, 0.98)) ** 0.5, { jump: 0.4, straight: true });
  else d.patch('front', s.trimFinish === 'body' ? 'paint' : 'black', (u, v) => [u * w * 0.96, Z(lerp(0.015, 0.07, v))], 16, 3, (_u, v) => 0.005 + 0.045 * (1 - v), { jump: 0.4, straight: true });
}

function rear(s: CarSpec, d: Detailer): void {
  const sh = d.shape, L = sh.L, w = sh.hw(L) * 0.94, z0 = sh.zb(L), z1 = sh.zs(L), h = z1 - z0, Z = (t: number) => z0 + h * t;
  const lit = (q: [number, number][], mat: Mat = 'taillight') => {
    const cx = q.reduce((a, b) => a + b[0], 0) / 4, cy = q.reduce((a, b) => a + b[1], 0) / 4;
    d.patch('rear', 'black', d.quadMap(q.map(([x, y]): [number, number] => [Math.max(0, x + Math.sign(x - cx) * 0.01), y + Math.sign(y - cy) * 0.01])), 10, 4, 0.003, { jump: 0.4 });
    const map = d.quadMap(q), high = map(0.5, 1)[1] - map(0.5, 0)[1], t = Math.min(0.3, 0.02 / high), strip = (u0: number, u1: number, v0: number, v1: number) => d.patch('rear', mat, (u, v) => map(lerp(u0, u1, u), lerp(v0, v1, v)), 14, 2, 0.008, { jump: 0.4 });
    d.patch('rear', 'redlens', map, 14, 5, 0.004, { jump: 0.4 });
    // the part that lights up is a strip behind the red cover
    if (high < 0.06) strip(0, 0.97, 0.3, 0.7); else { strip(0.05, 0.95, 0.1, 0.1 + t); strip(0.05, 0.95, 0.9 - t, 0.9); if (high > 0.14) strip(0.05, 0.95, 0.5 - t / 2, 0.5 + t / 2); }
    d.patch('rear', 'lens', map, 14, 6, (u, v) => 0.008 + 0.01 * (Math.sin(Math.PI * clamp(u, 0.001, 0.999)) * Math.sin(Math.PI * clamp(v, 0.001, 0.999))) ** 0.4, { jump: 0.4 });
  };
  const box = (x0: number, x1: number, a: number, b: number): [number, number][] => [[x0, Z(a)], [x1, Z(a)], [x1, Z(b)], [x0, Z(b)]];
  switch (s.tail) {
    case 'bar': lit(box(0, w * 0.965, 0.8, 0.87)); break;
    case 'slim': lit([[w * 0.52, Z(0.76)], [w * 0.965, Z(0.72)], [w * 0.965, Z(0.88)], [w * 0.48, Z(0.84)]]); break;
    case 'block': lit(box(w * 0.58, w * 0.7, 0.62, 0.86)); lit(box(w * 0.73, w * 0.95, 0.62, 0.86)); break;
    case 'vertical': lit(box(w * 0.83, w * 0.965, 0.5, 0.93)); break;
    default: {
      const r = Math.min(0.065, h * 0.15);
      for (const cx of [w - r - 0.05, w - r * 3.5 - 0.05]) {
        d.patch('rear', 'chrome', d.disc(cx, Z(0.75), r * 0.95, r * 1.18), 24, 2, 0.008, { jump: 0.4 });
        d.patch('rear', 'taillight', d.disc(cx, Z(0.75), 0.0005, r), 24, 3, (_u, v) => 0.007 + 0.012 * (1 - v * v), { jump: 0.4 });
      }
    }
  }
  d.patch('rear', 'black', d.quadMap([[0, Z(0.02)], [w * 0.8, Z(0.02)], [w * 0.72, Z(0.25)], [0, Z(0.25)]]), 12, 3, 0.004, { jump: 0.4 });
  d.patch('rear', 'black', d.quadMap([[0, Z(0.38)], [0.3, Z(0.38)], [0.3, Z(0.62)], [0, Z(0.62)]]), 4, 2, 0.003);
  write(d, 'rear', plateText(s.name), Z(0.5), 0.066, 0.46, 0.0095);
  d.patch('rear', 'plate', d.quadMap([[0, Z(0.5) - 0.055], [0.26, Z(0.5) - 0.055], [0.26, Z(0.5) + 0.055], [0, Z(0.5) + 0.055]]), 4, 1, 0.008);
}

function flanks(s: CarSpec, d: Detailer, g: Soup): void {
  const sh = d.shape, { cab, yF, yR, archR, p } = sh;
  const zTop = (y: number) => sh.zs(y) - 0.012, zLow = sh.sill + 0.085;
  const f0 = Math.max(yF + archR + 0.06, cab.fb + 0.16), rEnd = yR - archR - 0.04;
  const sideY = (f: number) => lerp(cab.fb + 0.33, cab.rb - 0.23, f);
  const doors: [number, number][] = [];
  const pil = p.cab.pillars;
  const cabEnd = cab.rb - 0.05;
  if (p.id === 'bus') doors.push([0.5, Math.min(1.45, yF - archR - 0.05)], [yF + archR + 1.1, yF + archR + 2.4]);
  else if (p.doors === 4 && pil.length) {
    const m = p.bed ? lerp(f0, cabEnd, 0.5) : sideY(pil[0]);
    doors.push([f0, m]);
    if (p.id === 'limo') doors.push([rEnd - 1.0, rEnd - 0.02]);
    else doors.push([m + 0.008, p.bed ? cabEnd - 0.01 : Math.max(m + 0.7, Math.min(rEnd + 0.28, cab.rb - 0.1))]);
  } else doors.push([f0, Math.min(p.kind === 'van' ? f0 + 1.0 : rEnd, f0 + 1.35, p.cab.open ? sh.tub.y1 : cabEnd)]);
  if (p.kind === 'van' && p.doors === 2 && !p.box && !p.bed && p.id !== 'bus' && doors[0][1] + 1.05 < rEnd) doors.push([doors[0][1] + 0.02, doors[0][1] + 1.05]);
  if (s.stripes === 'doors') for (const [a, b] of doors) d.patch('side', 'accent', (u, v) => { const y = lerp(a + 0.006, b - 0.006, u); const lo = Math.abs(y - yR) < archR + 0.06 ? sh.archZ + archR + 0.07 : zLow; return [y, lerp(lo, zTop(y) - 0.01, v)]; }, 24, 20, 0.0025);
  if (s.stripes === 'checker') {
    const c = 0.085, y0 = yF + archR + 0.06, n = Math.floor((sh.L - y0 - 0.3) / c);
    for (let i = 0; i < n; i++) for (const r of [0, 1]) if ((i + r) % 2) d.patch('side', 'accent', (u, v) => { const y = y0 + (i + u) * c; return [y, zTop(y) - 0.24 + (r + v) * c]; }, 1, 1, 0.003);
  }
  for (const [a, b] of doors) {
    const end = b > yR - archR && a < yR - archR; // the rear door edge has to step around the wheel
    const low: [number, number] = end ? [yR - archR - 0.05, zLow] : [b, zLow];
    const step: [number, number][] = end ? [low, [yR - archR - 0.04, sh.archZ + 0.02], [b - 0.02, Math.min(zTop(b) - 0.08, sh.archZ + archR + 0.04)]] : [low];
    d.seam('side', [[a, zTop(a)], [a + 0.01, zLow], ...step, [b, zTop(b)]]);
    if (b - a < 0.3) continue;
    const hy = b - 0.2, hz = zTop(hy) - 0.1;
    d.patch('side', s.trimFinish === 'body' ? 'paint' : 'trim', d.quadMap([[hy - 0.1, hz], [hy + 0.09, hz], [hy + 0.09, hz + 0.022], [hy - 0.1, hz + 0.022]]), 6, 4, (u, v) => 0.004 + 0.028 * Math.sin(Math.PI * u) ** 0.4 * Math.sin(Math.PI * v) ** 0.5);
  }
  if (s.skirts) d.patch('side', s.trimFinish === 'body' ? 'paint' : 'black', d.quadMap([[yF + archR + 0.02, sh.sill + 0.005], [rEnd + 0.02, sh.sill + 0.005], [rEnd + 0.02, sh.sill + 0.08], [yF + archR + 0.02, sh.sill + 0.08]]), 20, 4, (_u, v) => 0.004 + 0.05 * (1 - v) ** 0.7);
  if (s.flares) for (const c of [yF, yR]) {
    d.patch('side', s.trimFinish === 'body' ? 'paint' : 'black', (u, v) => { const a = Math.PI * lerp(0.0, 1, u), r = archR + lerp(0.006, 0.085, v); return [c - Math.cos(a) * r, sh.archZ + Math.sin(a) * r]; }, 30, 4, (_u, v) => 0.006 + 0.032 * Math.sin(Math.PI * clamp(v, 0.02, 0.98)) ** 0.5, { jump: 0.3, straight: true });
  }
  if (s.stripes === 'side') d.patch('side', 'accent', (u, v) => { const y = lerp(0.3, sh.L - 0.25, u); return [y, zTop(y) - lerp(0.2, 0.13, v)]; }, 70, 2, 0.003);
  if (s.stripes === 'rocker') for (const [a, b] of [[0.09, 0.15], [0.17, 0.185]]) d.patch('side', 'accent', (u, v) => [lerp(yF + archR + 0.03, rEnd + 0.01, u), sh.sill + lerp(a, b, v)], 40, 1, 0.003);
  // fuel flap
  d.seam('side', Array.from({ length: 13 }, (_, i) => [yR + 0.16 + 0.062 * Math.cos((i / 12) * Math.PI * 2), zTop(yR) - 0.13 + 0.062 * Math.sin((i / 12) * Math.PI * 2)] as [number, number]), 0.005);
  // mirrors
  const my = cab.fb + 0.42, mz = sh.zs(my) + 0.1, mx = sh.hw(my) * 0.94 + 0.07, big = sh.H > 1.6 ? 1.3 : 1;
  const C: V3 = [mx + 0.02, my, mz], rings: V3[][] = [];
  for (let i = 0; i <= 6; i++) { const t = i / 6, r = Math.sqrt(1 - (1 - t * 0.999) ** 2.4); rings.push(Array.from({ length: 16 }, (_, k): V3 => { const a = (k / 16) * Math.PI * 2; const sq = (v: number) => Math.sign(v) * Math.abs(v) ** 0.62; return [C[0] + sq(Math.cos(a)) * 0.095 * big * r, C[1] - 0.08 + 0.13 * t + 0.03 * Math.cos(a), C[2] + sq(Math.sin(a)) * 0.06 * big * r * (1 - 0.18 * Math.cos(a))]; })); }
  for (let i = 0; i < 6; i++) for (let k = 0; k < 16; k++) { const n = (k + 1) % 16; g.quad(s.twoTone ? 'roof' : 'paint', rings[i][k], rings[i + 1][k], rings[i + 1][n], rings[i][n], true); }
  for (let k = 1; k < 15; k++) g.tri('chrome', rings[6][0], rings[6][k + 1], rings[6][k], true), g.tri('black', rings[0][0], rings[0][k], rings[0][k + 1], true);
  g.tube('black', [[mx - 0.03, my - 0.01, mz - 0.03], [mx - 0.17, my + 0.02, mz - 0.11]], 0.016, 8, true);
}

function deck(s: CarSpec, d: Detailer, g: Soup): void {
  const sh = d.shape, { cab, L, p } = sh, hoodEnd = cab.fb - 0.02;
  // hood and trunk shut lines
  const hx = (y: number) => sh.hw(y) * 0.94 - 0.1, y0 = Math.min(0.13, hoodEnd * 0.2);
  if (hoodEnd > 0.7) d.seam('top', [[0.001, y0], [hx(y0) * 0.6, y0 + 0.012], [hx(y0) * 0.86, y0 + 0.04], [hx(y0 + 0.12), y0 + 0.12], ...[0.35, 0.5, 0.65, 0.8, 1].map((t): [number, number] => [hx(hoodEnd * t) + 0.012, hoodEnd * t + (t === 1 ? 0.14 : 0)])]);
  if (!p.cab.open) for (const [x0, x1] of [[0.5, -0.08], [-0.1, -0.62]]) { // wipers, parked at the bottom of the windscreen
    const w = sh.hw(cab.fb) * 0.94 - 0.055, at = (x: number, t: number, up: number): V3 => { const q = (x / w) ** 2, y = lerp(cab.fb + 0.2 * q, cab.ft + 0.09 * q, t) - 0.018 * Math.sin(Math.PI * t) * (1 - Math.abs(x) / w), z = lerp(sh.topZ(Math.min(Math.abs(x), w), cab.fb + 0.2 * q) - 0.02, cab.zF - 0.045, t); return sh.warp([x, y - up * 0.8, z + up * 0.5]); };
    g.tube('rubber', Array.from({ length: 9 }, (_, i) => at(w * lerp(x0, x1, i / 8), 0.075 + 0.05 * (i / 8), 0.016)), 0.006, 6);
  }
  if (!p.cab.open && !p.box && s.topper === 'none' && cab.rt - cab.ft > 0.5) { // shark-fin aerial
    const y = cab.rt - 0.2, z = lerp(cab.zF, cab.zR, 0.9) - 0.004;
    for (const q of [1, -1]) for (const [a, b] of [[0, 1], [1, 2], [2, 3]]) { const P: V3[] = [[0, y - 0.11, z], [0, y + 0.01, z + 0.045], [0, y + 0.05, z + 0.052], [0, y + 0.06, z]], base: V3 = [q * 0.026, y + 0.03, z]; if (q > 0) g.tri('black', P[a], base, P[b]); else g.tri('black', P[a], P[b], base); }
  }
  if (!p.bed && !p.box && L - cab.rb > 0.28) d.seam('top', [[hx(cab.rb) - 0.03, cab.rb - 0.1], [hx(L - 0.25) - 0.03, L - 0.2]]);
  const strip = (x0: number, x1: number, mirror: boolean) => d.patch('top', 'accent', (u, v) => [lerp(x0, x1, v), lerp(0.02, L - 0.02, u)], 120, 2, 0.003, { mirror, skipGlass: true, jump: 0.1 });
  if (s.stripes === 'dual') strip(0.06, 0.25, true);
  if (s.stripes === 'single') strip(-0.24, 0.24, false);
  if (s.stripes === 'offset') { strip(0.18, 0.42, false); strip(0.45, 0.475, false); }
  // stripes carry down the nose and tail
  for (const dir of ['front', 'rear'] as const) {
    const y = dir === 'front' ? 0 : L, a = sh.zs(y) - 0.02, b = sh.zt(y) + 0.02;
    const fl = (x0: number, x1: number, mirror: boolean) => d.patch(dir, 'accent', (u, v) => [lerp(x0, x1, u), lerp(a - 0.06, b, v)], 3, 6, 0.0025, { mirror, jump: 0.3 });
    if (s.stripes === 'dual') fl(0.06, 0.25, true); else if (s.stripes === 'single') fl(-0.24, 0.24, false); else if (s.stripes === 'offset') fl(0.18, 0.42, false);
  }
  const roomy = hoodEnd > 0.75;
  if (s.stripes === 'hood' && roomy) d.patch('top', 'accent', (u, v) => { const y = lerp(y0 + 0.02, hoodEnd + 0.16, v); return [u * (hx(y) - 0.03 - 0.1 * (1 - smooth(0, 0.25, v))), y]; }, 14, 24, 0.0012, { skipGlass: true });
  const hm = hoodEnd * 0.62, hl = Math.min(0.62, hoodEnd * 0.5), hoodMat: Mat = s.stripes === 'single' || s.stripes === 'dual' ? 'accent' : 'paint';
  if (s.hood === 'scoop' && roomy) {
    const sw = 0.25, sy = hm - hl / 2, H = 0.085;
    d.patch('top', hoodMat === 'accent' ? 'paint' : hoodMat, (u, v) => [u * sw, sy + v * hl], 8, 12, (u, v) => 0.002 + H * (1 - u ** 6) * (1 - v) ** 0.8);
    for (let i = 0; i < 8; i++) {
      const x = (k: number) => (k / 8) * sw, a = d.hit('top', x(i), sy), b = d.hit('top', x(i + 1), sy);
      if (a && b) { const t = (k: number) => 0.002 + H * (1 - (k / 8) ** 6); g.quad('black', [b.p[0], sy, b.p[2]], [a.p[0], sy, a.p[2]], [a.p[0], sy, a.p[2] + t(i)], [b.p[0], sy, b.p[2] + t(i + 1)], true); }
    }
  }
  if (s.hood === 'bulge' && roomy) d.patch('top', 'paint', (u, v) => [u * 0.34, lerp(y0 + 0.08, hoodEnd + 0.05, v)], 10, 14, (u, v) => 0.001 + 0.045 * (1 - smooth(0.5, 1, u)) * smooth(0, 0.3, v));
  if (s.hood === 'vents' && roomy) for (let i = 0; i < 4; i++) { const y = hm - 0.05 + i * 0.065; d.patch('top', 'black', d.quadMap([[0.3, y], [0.5, y + 0.03], [0.5, y + 0.065], [0.3, y + 0.035]]), 5, 2, (_u, v) => 0.003 + 0.008 * v); }

  const spoilMat: Mat = s.trimFinish === 'carbon' || s.trimFinish === 'black' ? 'black' : 'paint';
  const tailW = sh.hw(L - 0.1) * 0.94;
  const wagonBack = !p.cab.open && L - cab.rt < 0.75;
  const spoiler = p.box || (p.bed && s.spoiler !== 'wing') ? 'none' : s.spoiler === 'roof' && !wagonBack ? 'duck' : (s.spoiler === 'duck' || s.spoiler === 'lip') && wagonBack ? 'roof' : s.spoiler;
  if (spoiler === 'lip' || spoiler === 'duck') {
    const H = spoiler === 'lip' ? 0.03 : 0.085, D = spoiler === 'lip' ? 0.12 : 0.24;
    d.patch('top', 'paint', (u, v) => [u * (tailW - 0.05), L - 0.09 - p.sweepR * u ** 2.4 * 0.9 - D * (1 - v)], 14, 8, (u, v) => 0.002 + H * v ** 1.6 * (1 - u ** 8), { jump: 0.3, straight: true });
    for (let i = 0; i < 14; i++) {
      const at = (k: number, up: boolean): V3 | null => { const u = k / 14, y = L - 0.09 - p.sweepR * u ** 2.4 * 0.9, h = d.hit('top', u * (tailW - 0.05), y); return h && [h.p[0], y, h.p[2] + (up ? 0.002 + H * (1 - u ** 8) : -0.01)]; };
      const a = at(i, false), b = at(i + 1, false), c = at(i + 1, true), e = at(i, true);
      if (a && b && c && e) g.quad('black', b, a, e, c, true);
    }
  }
  if (spoiler === 'roof') {
    const y = cab.rt, z = cab.zR - 0.005, w = tailW - p.cab.inset - 0.12;
    g.box(spoilMat === 'black' && s.twoTone ? 'roof' : spoilMat, [0, y + 0.035, z - 0.03], [w * 2, 0.23, 0.03], { rotX: -0.08, taper: 0.97 });
  }
  if (spoiler === 'wing') {
    const back = p.bed ? L - 0.25 : L - 0.14, z0 = wagonBack ? cab.zR : sh.zt(back), y = wagonBack ? cab.rt - 0.02 : back, z = z0 + (wagonBack ? 0.14 : 0.27), w = sh.W * (wagonBack ? 0.68 : 0.86);
    const foil: [number, number][] = [[-0.13, 0], [-0.1, 0.016], [-0.02, 0.022], [0.13, 0.045], [0.14, 0.04], [0.02, 0.004], [-0.1, -0.01]];
    for (let i = 0; i < foil.length; i++) { const a = foil[i], b = foil[(i + 1) % foil.length]; g.quad(spoilMat, [-w / 2, y + a[0], z + a[1]], [w / 2, y + a[0], z + a[1]], [w / 2, y + b[0], z + b[1]], [-w / 2, y + b[0], z + b[1]]); }
    g.box(spoilMat === 'black' ? 'accent' : 'black', [w / 2, y + 0.01, z + 0.005], [0.012, 0.32, 0.13], { mirror: true });
    g.box('black', [w * 0.3, y, (z0 + z) / 2 - 0.02], [0.016, 0.13, z - z0 + 0.05], { mirror: true, taper: 0.7 });
  }
  if (s.rack && !p.cab.open) {
    const a = cab.ft + 0.22, b = cab.rt - 0.16, x = sh.hw((a + b) / 2) * 0.94 - 0.055 - p.cab.inset - 0.07, z = (t: number) => lerp(cab.zF, cab.zR, t * t) + 0.045;
    const mid = (a + b) / 2;
    g.tube('trim', [[x, a, z(0) - 0.05], [x, a + 0.07, z(0.05)], [x, mid, z(0.5)], [x, b - 0.07, z(0.95)], [x, b, z(1) - 0.05]], 0.014, 8, true);
    for (const t of b - a > 0.6 ? [0.2, 0.8] : [0.5]) g.tube('black', [[-x, lerp(a, b, t), z(t) + 0.008], [x, lerp(a, b, t), z(t) + 0.008]], 0.013, 8);
  }
  if (s.lightbar && !p.cab.open) {
    const y = cab.ft + 0.13, z = cab.zF + 0.035;
    g.box('black', [0, y + 0.02, z], [1.04, 0.05, 0.062]);
    for (let i = 0; i < 6; i++) g.box('headlight', [-0.425 + i * 0.17, y - 0.008, z], [0.14, 0.012, 0.042]);
    g.box('black', [0.44, y + 0.02, z - 0.035], [0.03, 0.03, 0.05], { mirror: true });
  }
}

/** Load box, built before the detailing pass so stripes and windows can be laid on it. */
function loadBox(s: CarSpec, sh: Shape, g: Soup): void {
  const b = sh.p.box;
  if (!b) return;
  const y0 = sh.fy(b.f0), y1 = sh.fy(b.f1), z0 = sh.zs((y0 + y1) / 2) - 0.03, w = (sh.W / 2) * 0.97, c = 0.06, m: Mat = s.twoTone ? 'roof' : 'paint';
  const ring = (y: number, k: number): V3[] => [[w - k, y, z0], [w - k, y, b.z - c - k], [w - c - k, y, b.z - k], [0, y, b.z - k]];
  const R = [ring(y0, 0.04), ring(y0 + 0.05, 0), ring(y1 - 0.05, 0), ring(y1, 0.04)];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) g.quad(m, R[i][j], R[i + 1][j], R[i + 1][j + 1], R[i][j + 1], true);
  for (const [r, back] of [[R[0], false], [R[3], true]] as const) for (let j = 0; j < 2; j++) { const a: V3 = [0, r[j][1], r[j][2]], e: V3 = [0, r[j + 1][1], r[j + 1][2]]; if (back) g.quad(m, r[j], a, e, r[j + 1], true); else g.quad(m, a, r[j], r[j + 1], e, true); }
}
function boxDetails(s: CarSpec, d: Detailer): void {
  const sh = d.shape, b = sh.p.box;
  if (!b) return;
  const y0 = sh.fy(b.f0), y1 = sh.fy(b.f1), z0 = sh.zs((y0 + y1) / 2), mid = (z0 + b.z) / 2, w = (sh.W / 2) * 0.97;
  d.seam('rear', [[0.002, z0 + 0.08], [0.002, b.z - 0.12]], 0.01); d.seam('rear', [[0.002, z0 + 0.08], [w - 0.12, z0 + 0.08], [w - 0.12, b.z - 0.12], [0.002, b.z - 0.12]], 0.01);
  if (b.windows) for (const [a, e] of [[0.16, 0.42], [0.66, 0.9]]) {
    const q = (k: number): [number, number][] => [[lerp(y0, y1, a) - k, mid - 0.1 - k], [lerp(y0, y1, e) + k, mid - 0.1 - k], [lerp(y0, y1, e) + k, mid + 0.42 + k], [lerp(y0, y1, a) - k, mid + 0.42 + k]];
    d.patch('side', 'black', d.quadMap(q(0.03)), 4, 3, 0.004); d.patch('side', 'glass', d.quadMap(q(0)), 4, 3, 0.009);
  }
  if (b.windows) d.seam('side', [[lerp(y0, y1, 0.46), z0 + 0.03], [lerp(y0, y1, 0.46), b.z - 0.22], [lerp(y0, y1, 0.6), b.z - 0.22], [lerp(y0, y1, 0.6), z0 + 0.03]], 0.01);
  if (s.stripes === 'side' || s.stripes === 'checker') d.patch('side', 'accent', (u, v) => [lerp(y0 + 0.06, y1 - 0.06, u), z0 + lerp(0.12, 0.24, v)], 20, 1, 0.003);
  if (s.topper === 'rescue' && !b.windows && !s.twoTone) { // rescue cross
    const c = (y0 + y1) / 2, k = 0.14, a = 0.42;
    d.patch('side', 'accent', (u, v) => [c + lerp(-a, a, u), mid + 0.1 + lerp(-k, k, v)], 4, 1, 0.004); d.patch('side', 'accent', (u, v) => [c + lerp(-k, k, u), mid + 0.1 + lerp(-a, a, v)], 1, 4, 0.0045);
  }
}

function topper(s: CarSpec, sh: Shape, g: Soup): void {
  const { cab, p } = sh;
  if (p.cab.open && !p.cage) return;
  const y = p.cage ? cab.ft + 0.05 : lerp(cab.ft, cab.rt, p.rows > 2 ? 0.12 : 0.4), z = cab.zF + (p.cage ? 0.11 : 0.008), w = Math.min(0.56, sh.hw(y) * 0.94 - 0.055 - p.cab.inset);
  if (s.topper === 'police' || s.topper === 'rescue') {
    g.box('black', [0, y, z + 0.012], [w * 2, 0.24, 0.026]);
    for (const [side, m] of [[1, s.topper === 'police' ? 'beacon' : 'taillight'], [-1, 'taillight']] as [number, Mat][]) g.box(m, [side * w * 0.56, y, z + 0.06], [w * 0.84, 0.2, 0.07], { taper: 0.9 });
    g.box('headlight', [0, y, z + 0.055], [w * 0.24, 0.19, 0.06], { taper: 0.9 });
  }
  if (s.topper === 'taxi') { g.box('black', [0, y, z + 0.012], [0.46, 0.17, 0.024]); g.box('headlight', [0, y, z + 0.085], [0.42, 0.13, 0.125], { taper: 0.9 }); g.box('black', [0, y, z + 0.08], [0.27, 0.145, 0.045]); }
  if (s.topper === 'board') {
    const L = 2.1, yc = lerp(cab.ft, cab.rt, 0.5), zb = Math.max(cab.zF, cab.zR) + 0.1, N = 20, prof = (t: number) => 0.27 * Math.sin(Math.PI * clamp(t, 0.001, 0.999)) ** 0.55, at = (t: number, k: number): V3 => [0.2 + prof(t) * k, yc + (t - 0.5) * L, zb + 0.1 * (1 - t) ** 4];
    for (let i = 0; i < N; i++) for (const [a, e] of [[-1, -0.12], [-0.12, 0.12], [0.12, 1]]) {
      const q = [at(i / N, a), at(i / N, e), at((i + 1) / N, e), at((i + 1) / N, a)], up = (v: V3): V3 => [v[0], v[1], v[2] + 0.045], m: Mat = Math.abs(a) < 0.2 && e < 0.2 ? 'accent' : 'plate';
      g.quad(m, up(q[0]), up(q[1]), up(q[2]), up(q[3])); g.quad('plate', q[3], q[2], q[1], q[0]);
      if (a === -1) g.quad('plate', q[3], q[0], up(q[0]), up(q[3])); if (e === 1) g.quad('plate', q[1], q[2], up(q[2]), up(q[1]));
    }
    for (const t of [-0.45, 0.45]) g.box('black', [0.2, yc + t, zb - 0.045], [0.5, 0.04, 0.09]);
  }
}

function extras(s: CarSpec, d: Detailer, g: Soup): void {
  const sh = d.shape, { L, p } = sh;
  if (p.cage) {
    const { cab, tub } = sh, x = (y: number) => sh.hw(y) * 0.94 - 0.1, zt = cab.zF + 0.08, yb = cab.rt - 0.05, xi = (y: number) => x(y) - p.cab.inset * 0.8, z = (y: number) => sh.zs(y) - 0.05, r = 0.026;
    g.tube('black', [[x(tub.y0), tub.y0, z(tub.y0)], [xi(cab.ft), cab.ft + 0.1, zt], [xi(yb), yb, zt], [x(yb), yb + 0.06, z(yb)]], r, 8, true);
    g.tube('black', [[xi(yb), yb, zt], [x(cab.rb + 0.1) - 0.02, Math.min(cab.rb + 0.28, L - 0.15), z(cab.rb)]], r * 0.85, 8, true);
    for (const y of [cab.ft + 0.1, yb]) g.tube('black', [[-xi(y), y, zt], [xi(y), y, zt]], r, 8);
    g.tube('black', [[-xi(yb), yb, zt], [x(yb), yb + 0.06, z(yb)]], r * 0.75, 8);
  }
  if (s.bullbar) {
    const z = (t: number) => lerp(sh.zb(0), sh.zs(0), t), y = Math.min(0, sh.warp([0, 0, sh.zb(0)])[1]) - 0.085, x = 0.42;
    g.tube('black', [[-x, y + 0.1, z(0.2)], [-x, y, z(0.34)], [-x * 0.9, y, z(0.98)], [x * 0.9, y, z(0.98)], [x, y, z(0.34)], [x, y + 0.1, z(0.2)]], 0.026, 10);
    for (const t of [0.45, 0.7]) g.tube('black', [[-x * 0.97, y, z(t)], [x * 0.97, y, z(t)]], 0.018, 8);
  }
  if (s.spare && !p.bed && !p.box && L - sh.cab.rb < 0.5) {
    const c: V3 = [0, 0, 0], w = buildWheel(s, c, sh.R * 0.96, sh.tw * 0.85, 1, 0.6);
    const zc = lerp(sh.sill, sh.zs(L), 0.86), yc = L + sh.tw * 0.45;
    for (const soup of [w.tire, w.rim]) for (const [m, t] of soup.tris) for (let i = 0; i < t.length; i += 9) {
      const P = (k: number): V3 => [-t[i + k + 1], yc + t[i + k], zc + t[i + k + 2]]; // turn the axle to point backwards
      g.tri(m, P(0), P(3), P(6));
    }
    g.box('black', [0, L + 0.02, zc], [0.2, 0.1, 0.2]);
  }
  // exhaust
  if (!s.engine.startsWith('ev')) {
    const z = sh.zb(L) + 0.05, w = sh.hw(L) * 0.94, r = 0.045;
    const at = s.exhaust === 'quad' ? [w * 0.55, w * 0.55 + 0.1] : s.exhaust === 'center' ? [0.055] : s.exhaust === 'single' ? [-w * 0.55] : [w * 0.58];
    for (const x of at) {
      const y = sh.warp([x, L, z])[1] + 0.025, mirror = s.exhaust !== 'single', seg = 18;
      const ring = (yy: number, rr: number) => Array.from({ length: seg }, (_, k): V3 => { const a = (k / seg) * Math.PI * 2; return [x + Math.cos(a) * rr, yy, z + Math.sin(a) * rr]; });
      const R = [ring(y - 0.16, r), ring(y, r), ring(y + 0.003, r - 0.005), ring(y - 0.07, r - 0.008)];
      for (let i = 0; i < 3; i++) for (let k = 0; k < seg; k++) { const n = (k + 1) % seg; g.quad(i === 2 ? 'black' : 'exhaust', R[i][n], R[i][k], R[i + 1][k], R[i + 1][n], mirror); }
      for (let k = 1; k + 1 < seg; k++) g.tri('black', R[3][0], R[3][k + 1], R[3][k], mirror);
    }
  }
}

function cockpit(sh: Shape, g: Soup): void {
  const { tub, cab, p } = sh, w = sh.hw(tub.y0) * 0.94 - tub.wall - 0.02, belt = Math.min(sh.zs(tub.y0), sh.zs(tub.y1));
  g.box('interior', [0, tub.y0 + 0.16, (tub.z + belt) / 2 + 0.03], [w * 2, 0.34, belt - tub.z - 0.02], { taper: 0.94 });
  g.box('black', [w * 0.45, tub.y0 + 0.24, belt + 0.03], [0.34, 0.14, 0.07], { taper: 0.8 });
  const sx = clamp(w * 0.5, 0.28, 0.42), seatZ = Math.min(tub.z + 0.17, belt - 0.42), roofAt = (y: number) => (y < cab.rt ? cab.zR : lerp(cab.zR, belt, clamp((y - cab.rt) / (cab.rb - cab.rt), 0, 1)));
  const roomy = tub.y1 - tub.y0;
  const rows = p.rows === 2 && roomy > 1.75 ? [0.95, roomy - 0.34] : p.rows > 2 ? Array.from({ length: p.rows }, (_, i) => lerp(0.95, roomy - 0.34, i / (p.rows - 1))) : [Math.min(0.95, roomy - 0.25)];
  rows.forEach((o, r) => {
    const y = tub.y0 + o, headZ = Math.min((p.cab.open ? belt + 0.3 : roofAt(y + 0.25)) - 0.2, seatZ + 0.62);
    const seat = (x: number, wd: number, mirror: boolean) => {
      g.box('seat', [x, y - 0.22, seatZ], [wd, 0.5, 0.15], { mirror, taper: 0.92, rotX: -0.08 });
      g.box('seat', [x, y + 0.08, (seatZ + headZ) / 2], [wd, 0.13, headZ - seatZ], { mirror, taper: 0.85, rotX: -0.2 });
      g.box('seat', [x, y + 0.15, headZ + 0.05], [0.24, 0.08, 0.14], { mirror, taper: 0.8, rotX: -0.12 });
    };
    if (r === 0) seat(sx, 0.46, true); else seat(sx, 0.52, true);
  });
  g.box('interior', [0, tub.y0 + 0.7, tub.z + 0.12], [0.2, 0.9, 0.24], { taper: 0.9 });
  // steering wheel
  const c: V3 = [sx, tub.y0 + 0.46, belt - 0.02], pts: V3[] = [];
  for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI * 2; pts.push([c[0] + Math.cos(a) * 0.17, c[1] + Math.sin(a) * 0.17 * 0.36, c[2] + Math.sin(a) * 0.17 * 0.93]); }
  g.tube('black', pts, 0.015, 8);
  g.tube('black', [[c[0] - 0.16, c[1], c[2]], [c[0] + 0.16, c[1], c[2]]], 0.014, 6);
  g.tube('black', [c, [c[0], c[1] - 0.25, c[2] - 0.08]], 0.028, 8);
}

/** Wheels only change with a few settings, so dragging a body slider can reuse the last pair. */
const wheelCache = new Map<1 | -1, { key: string; w: Record<'tire' | 'rim' | 'brake', Mesh[]> }>();
function wheelMeshes(s: CarSpec, R: number, tw: number, side: 1 | -1, detail: number): Record<'tire' | 'rim' | 'brake', Mesh[]> {
  const kind = crazyOf(s).wheel, key = [kind, s.rim, s.rimSize, s.tire, R, tw, detail].join(), hit = wheelCache.get(side);
  if (hit?.key === key) return hit.w;
  const n = buildWheel(s, [0, 0, 0], R, tw, side, detail), b = kind === 'normal' ? n : { ...n, ...toyWheel(kind, R, tw, side, (s.rimSize * 0.0254) / 2, n) }, w = { tire: b.tire.build(50), rim: b.rim.build(32), brake: b.brake.build(40) };
  wheelCache.set(side, { key, w });
  return w;
}
function moved(m: Mesh, c: V3, a: { k: number; kw: number }): Mesh {
  const position = new Float32Array(m.position.length);
  for (let i = 0; i < position.length; i++) position[i] = m.position[i] * (i % 3 ? a.k : a.kw) + c[i % 3];
  return { ...m, position };
}

function towed(s: CarSpec, detail: number): CarModel {
  const sh = shapeOf(s), t = trailerShape(s), { body, jack } = buildTrailer(s, sh, t), parts: CarModel['parts'] = [{ id: 'body', meshes: body.build() }, { id: 'jack', meshes: jack.build() }], wheels: CarModel['wheels'] = {};
  t.axles.forEach((y, i) => {
    for (const side of [1, -1] as const) {
      const k = `T${side > 0 ? 'L' : 'R'}${i + 1}`, w = wheelMeshes(s, t.R, t.tw, side, detail); wheels[k] = [(side * t.track) / 2, y - t.L / 2, t.R];
      for (const q of ['tire', 'rim', 'brake'] as const) parts.push({ id: `${q}_${k}`, meshes: w[q].map((m) => moved(m, wheels[k], { k: 1, kw: 1 })) });
    }
  });
  return { shape: sh, trailer: t, parts, wheels };
}

export function buildCar(s: CarSpec, detail = 1): CarModel {
  if (presetById(s.body).trailer) return towed(s, detail);
  const sh = shapeOf(s), body = new Soup();
  lowerBody(s, sh, body);
  cabin(s, sh, body);
  loadBox(s, sh, body);
  const d = new Detailer(body, new Projector(body), sh);
  front(s, d); rear(s, d); flanks(s, d, body); deck(s, d, body); extras(s, d, body); boxDetails(s, d); topper(s, sh, body); cockpit(sh, body);
  for (const t of body.tris.values()) for (let i = 0; i < t.length; i += 3) { const p = sh.place([t[i], t[i + 1], t[i + 2]]); t[i] = p[0]; t[i + 1] = p[1]; t[i + 2] = p[2]; }
  toys(s, sh, body);
  const at = (e: 'F' | 'R', q: 1 | -1): V3 => { const a = sh.axles[e]; return [a.x + (q * a.track) / 2, a.y, a.R]; };
  const wheels = {
    FL: at('F', 1), FR: at('F', -1), RL: at('R', 1), RR: at('R', -1),
  };
  const parts: CarModel['parts'] = [{ id: 'body', meshes: body.build() }];
  for (const k of ['FL', 'FR', 'RL', 'RR'] as const) {
    const w = wheelMeshes(s, sh.R, sh.tw, k[1] === 'L' ? 1 : -1, detail);
    for (const q of ['tire', 'rim', 'brake'] as const) parts.push({ id: `${q}_${k}`, meshes: w[q].map((m) => moved(m, wheels[k], sh.axles[k[0] as 'F' | 'R'])) });
  }
  if (!s.hitch) return { shape: sh, parts, wheels };
  const h = hitch(sh); parts.push({ id: 'hitch', meshes: h.soup.build() });
  return { shape: sh, parts, wheels, ball: h.ball };
}

/** Longest side of the finished body, for framing it. */
export function bounds(car: CarModel): { lo: V3; hi: V3 } {
  const lo: V3 = [9, 9, 9], hi: V3 = [-9, -9, -9];
  for (const part of car.parts) for (const m of part.meshes) for (let i = 0; i < m.position.length; i++) { const k = i % 3, v = m.position[i]; if (v < lo[k]) lo[k] = v; if (v > hi[k]) hi[k] = v; }
  return { lo, hi };
}
export const extent = (car: CarModel): number => { const { lo, hi } = bounds(car); return Math.max(hi[0] - lo[0], hi[1] - lo[1], (hi[2] - lo[2]) * 1.5); };
