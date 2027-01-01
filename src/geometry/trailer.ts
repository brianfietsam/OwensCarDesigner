import type { CarSpec } from '../model/spec';
import { cargoOf } from '../model/perf';
import { HITCH_Z } from '../model/trailers';
import { Detailer } from './detailer';
import { clamp, lerp, Projector, Soup, type Mat, type V3 } from './mesh';
import type { Shape } from './shape';
import type { TrailerShape } from './trailerShape';

/* Drawn with y running back from the coupler and z up from the ground, then moved into BeamNG's frame at the end. */

/** Box from its corners. */
const slab = (g: Soup, m: Mat, x: [number, number], y: [number, number], z: [number, number], mirror = false) => g.box(m, [(x[0] + x[1]) / 2, (y[0] + y[1]) / 2, (z[0] + z[1]) / 2], [x[1] - x[0], y[1] - y[0], z[1] - z[0]], { mirror });
/** Skin over closed rings that run from front to back, each listed from +x up and over. */
function loft(g: Soup, mat: Mat | ((ring: number, k: number) => Mat), rings: V3[][], caps = true): void {
  const n = rings[0].length, m = typeof mat === 'function' ? mat : () => mat;
  for (let i = 0; i + 1 < rings.length; i++) for (let k = 0; k < n; k++) { const q = (k + 1) % n; g.quad(m(i, k), rings[i][k], rings[i + 1][k], rings[i + 1][q], rings[i][q]); }
  if (!caps) return;
  const a = rings[0], b = rings[rings.length - 1], mid = (r: V3[]): V3 => [0, 1, 2].map((q) => r.reduce((t, v) => t + v[q], 0) / n) as V3, ca = mid(a), cb = mid(b);
  for (let k = 0; k < n; k++) { const q = (k + 1) % n; g.tri(m(0, k), ca, a[k], a[q]); g.tri(m(rings.length - 2, k), cb, b[q], b[k]); }
}
const round = (x: number, y: number, z: number, r: number, n = 24, sz = 1): V3[] => Array.from({ length: n }, (_, k): V3 => { const a = (k / n) * Math.PI * 2; return [x + Math.cos(a) * r, y, z + Math.sin(a) * r * sz]; });
/** Log, tank or tube body along the trailer: [y, radius] pairs. */
const barrel = (g: Soup, mat: Mat | ((ring: number, k: number) => Mat), x: number, z: number, prof: [number, number][], n = 24, sz = 1) => loft(g, mat, prof.map(([y, r]) => round(x, y, z, Math.max(r, 0.002), n, sz)));

/* ---------- shared parts ---------- */

function frame(s: CarSpec, t: TrailerShape, g: Soup): void {
  const { T, L, hb } = t, rx = Math.min(hb * 0.72, 0.62), flat = t.def.ramp ? L - t.def.ramp.len : L - 0.03, z = (y: number) => t.deck(y) - 0.1;
  slab(g, 'black', [rx - 0.04, rx + 0.04], [T, flat], [z(T) - 0.06, z(T) + 0.05], true);
  for (let y = T + 0.05; y < flat; y += 0.75) slab(g, 'black', [-hb * 0.94, hb * 0.94], [y, y + 0.05], [z(T) - 0.02, z(T) + 0.05]);
  // A-frame, coupler head and its latch
  g.tube('black', [[rx, T + 0.5, z(T)], [rx * 0.96, T - 0.02, lerp(z(T), HITCH_Z, 0.15)], [0.055, 0.24, HITCH_Z]], 0.045, 8, true);
  slab(g, 'black', [-0.07, 0.07], [0.1, 0.34], [HITCH_Z - 0.035, HITCH_Z + 0.04]);
  g.box('load_steel', [0, 0.01, HITCH_Z + 0.018], [0.1, 0.24, 0.06], { taper: 0.75 }); slab(g, 'black', [-0.015, 0.015], [-0.02, 0.1], [HITCH_Z + 0.045, HITCH_Z + 0.075]);
  const yj = jackAt(t);
  slab(g, 'black', [-lerp(rx, 0.05, 1 - (yj - 0.24) / (T - 0.24)) - 0.03, lerp(rx, 0.05, 1 - (yj - 0.24) / (T - 0.24)) + 0.03], [yj - 0.05, yj + 0.05], [HITCH_Z - 0.03, HITCH_Z + 0.03]);
  g.tube('load_steel', [[0, yj, HITCH_Z - 0.14], [0, yj, HITCH_Z + 0.34]], 0.034, 12); g.tube('black', [[0, yj, HITCH_Z + 0.3], [0.13, yj, HITCH_Z + 0.3], [0.13, yj, HITCH_Z + 0.4]], 0.012, 8);
  for (const y of t.axles) g.tube('black', [[-t.track / 2 + 0.05, y, t.R], [t.track / 2 - 0.05, y, t.R]], 0.04, 10);
  if (t.def.out) fenders(s, t, g);
}
export const jackAt = (t: TrailerShape): number => 0.24 + (t.T - 0.24) * 0.5;

/** One long fender over all the wheels on a side. */
function fenders(s: CarSpec, t: TrailerShape, g: Soup): void {
  const r = t.R + 0.065, a = t.axles[0], b = t.axles[t.axles.length - 1], path: [number, number][] = [], x0 = t.hb - 0.02, x1 = t.hb + t.tw + 0.1;
  for (let i = 0; i <= 10; i++) { const q = lerp(-0.15, Math.PI / 2, i / 10); path.push([a - Math.cos(q) * r, t.R + Math.sin(q) * r]); }
  for (let i = 0; i <= 10; i++) { const q = lerp(Math.PI / 2, -0.15, i / 10); path.push([b + Math.cos(q) * r, t.R + Math.sin(q) * r]); }
  const m: Mat = s.trimFinish === 'body' || t.id === 'boat' ? 'paint' : s.trimFinish === 'black' && t.def.roofed ? 'black' : t.def.roofed ? 'trim' : 'paint';
  const P = (x: number, [y, z]: [number, number], d = 0): V3 => { const c = clamp(y, a, b), l = Math.hypot(y - c, z - t.R) || 1; return [x, y - ((y - c) / l) * d, z - ((z - t.R) / l) * d]; };
  for (let i = 0; i + 1 < path.length; i++) {
    const p = path[i], q = path[i + 1];
    g.quad(m, P(x0, p), P(x1, p), P(x1, q), P(x0, q), true); g.quad('under', P(x0, q, 0.014), P(x1, q, 0.014), P(x1, p, 0.014), P(x0, p, 0.014), true);
    g.quad(m, P(x1, p), P(x1, p, 0.045), P(x1, q, 0.045), P(x1, q), true);
  }
}
/** Tail lamps, plate and side markers, for trailers whose back is open frame. */
function lamps(t: TrailerShape, g: Soup): void {
  const y = t.L, z = Math.max(0.24, t.deck(y) - 0.07), x = t.hb - 0.13;
  slab(g, 'black', [-t.hb * 0.98, t.hb * 0.98], [y - 0.05, y], [z - 0.055, z + 0.055]);
  slab(g, 'taillight', [x - 0.1, x + 0.1], [y, y + 0.022], [z - 0.045, z + 0.045], true);
  slab(g, 'plate', [-0.15, 0.15], [y, y + 0.012], [z - 0.05, z + 0.05]);
  slab(g, 'signal', [t.hb, t.hb + 0.012], [t.T + 0.12, t.T + 0.22], [t.deck(t.T) - 0.06, t.deck(t.T) - 0.02], true);
}
function planks(t: TrailerShape, g: Soup, y0: number, y1: number, mat: Mat = 'load_wood'): void {
  const n = Math.max(6, Math.round((t.hb * 2) / 0.19)), w = (t.hb * 2 - 0.06) / n, z = t.deck(y0);
  slab(g, 'black', [-t.hb + 0.02, t.hb - 0.02], [y0, y1], [z - 0.05, z - 0.02]);
  for (let i = 0; i < n; i++) slab(g, mat, [-t.hb + 0.03 + i * w + 0.004, -t.hb + 0.03 + (i + 1) * w - 0.004], [y0, y1], [z - 0.045, z]);
}
/** Painted edge around a flat deck. */
function rim(t: TrailerShape, g: Soup, y1 = t.L, m: Mat = 'paint'): void {
  const z = t.deck(t.T);
  slab(g, m, [t.hb - 0.03, t.hb + 0.005], [t.T, y1], [z - 0.13, z + 0.012], true); slab(g, m, [-t.hb, t.hb], [t.T - 0.01, t.T + 0.03], [z - 0.13, z + 0.012]);
}

/* ---------- closed bodies ---------- */

interface Skin { side?: Mat; roof?: Mat; r?: number; crown?: number; corrugated?: boolean }
function shell(t: TrailerShape, g: Soup, o: Skin = {}): void {
  const { T, L, axles, R } = t, { side = 'paint', roof = 'paint', r = 0.1, crown = 0.03, corrugated = false } = o, z0 = t.deck(T) - 0.1, a = axles[0], b = axles[axles.length - 1], ra = R + 0.055, arched = !t.def.out && z0 < 2 * R;
  const ys = new Set<number>(), N = corrugated ? 2 * Math.round((L - T) / 0.14) : 48;
  for (let i = 0; i <= N; i++) ys.add(T + ((L - T) * i) / N);
  if (arched) for (let i = 0; i <= 16; i++) { const c = Math.cos((i / 16) * (Math.PI / 2)) * ra; ys.add(a - c); ys.add(b + c); }
  const cut = (y: number) => { const d = y < a ? a - y : y > b ? y - b : 0; return arched && d < ra ? Math.max(z0, R + Math.sqrt(ra * ra - d * d)) : z0; };
  const NS = 8, NC = 5, NT = 5, inner = t.track / 2 - t.tw / 2 - 0.07;
  const ring = (y: number, i: number): { p: V3[]; low: number } => {
    const zt = Math.max(t.top(y), z0 + 0.2), dent = corrugated && i % 2 ? 0.035 : 0, x = t.hw(y) - dent, low = Math.min(cut(y), zt - r - 0.05), q = Math.min(r, x * 0.6), p: V3[] = [];
    for (let k = 0; k < NS; k++) p.push([x, y, lerp(low, zt - q, k / (NS - 1))]);
    for (let k = 1; k <= NC; k++) { const w = (k / NC) * (Math.PI / 2); p.push([x - q + Math.cos(w) * q, y, zt - q + Math.sin(w) * q]); }
    for (let k = 1; k <= NT; k++) { const e = 1 - k / NT; p.push([(x - q) * e, y, zt + crown * (1 - e * e)]); }
    return { p, low };
  };
  const list = [...ys].sort((p, q) => p - q).filter((y, i, l) => i === 0 || y - l[i - 1] > 1e-4), rings = list.map(ring);
  const bands = (k: number): Mat => (k < NS + 1 ? side : roof);
  for (let i = 0; i + 1 < rings.length; i++) {
    const p = rings[i].p, q = rings[i + 1].p, y0 = list[i], y1 = list[i + 1];
    for (let k = 0; k + 1 < p.length; k++) g.quad(bands(k), p[k], q[k], q[k + 1], p[k + 1], true);
    const xi = Math.min(inner, p[0][0] - 0.02, q[0][0] - 0.02); // wheel wells and floor
    g.quad('under', [xi, y0, p[0][2]], [xi, y1, q[0][2]], q[0], p[0], true);
    if (p[0][2] > z0 + 1e-4 || q[0][2] > z0 + 1e-4) g.quad('under', [xi, y0, z0], [xi, y1, z0], [xi, y1, q[0][2]], [xi, y0, p[0][2]], true);
    g.quad('under', [0, y0, z0], [0, y1, z0], [xi, y1, z0], [xi, y0, z0], true);
  }
  for (const [e, sign] of [[rings[0].p, -1], [rings[rings.length - 1].p, 1]] as const) for (let k = 0; k + 1 < e.length; k++) for (let j = 0; j < 8; j++) {
    const at = (v: V3, w: number): V3 => [v[0] * (1 - w), v[1], v[2]], m = bands(k), A = at(e[k], j / 8), B = at(e[k], (j + 1) / 8), C = at(e[k + 1], (j + 1) / 8), D = at(e[k + 1], j / 8);
    if (sign < 0) g.quad(m, B, A, D, C, true); else g.quad(m, A, B, C, D, true);
  }
}

type Rect = [number, number, number, number]; // from y0, z0 to y1, z1 on a side, or x and z on an end
class Trim {
  readonly d: Detailer;
  constructor(private t: TrailerShape, g: Soup, sh: Shape) { this.d = new Detailer(g, new Projector(g), sh); }
  private q = ([a, b, c, e]: Rect) => this.d.quadMap([[a, b], [c, b], [c, e], [a, e]]);
  side(m: Mat, r: Rect, off = 0.004, mirror = true) { this.d.patch('side', m, this.q(r), Math.max(4, Math.ceil((r[2] - r[0]) / 0.12)), 6, off, { mirror, jump: 0.4 }); }
  rear(m: Mat, r: Rect, off = 0.004, mirror = true) { this.d.patch('rear', m, this.q(r), 8, 6, off, { mirror, jump: 0.4 }); }
  front(m: Mat, r: Rect, off = 0.004, mirror = true) { this.d.patch('front', m, this.q(r), 8, 6, off, { mirror, jump: 0.5 }); }
  window(r: Rect, mirror = true) { this.side('black', [r[0] - 0.03, r[1] - 0.03, r[2] + 0.03, r[3] + 0.03], 0.006, mirror); this.side('glass', r, 0.012, mirror); this.side('interior', r, 0.008, mirror); }
  box(r: Rect, dir: 'side' | 'rear' = 'side') { this.d.seam(dir, [[r[0], r[1]], [r[2], r[1]], [r[2], r[3]], [r[0], r[3]], [r[0], r[1]]], 0.012) }
  handle(y: number, z: number) { this.side('exhaust', [y, z, y + 0.14, z + 0.03], 0.03); }
  lights(stacked = false) {
    const { t } = this, z = t.deck(t.L), x = t.hb;
    if (stacked) { this.rear('black', [x - 0.19, z + 0.05, x - 0.06, z + 0.52]); this.rear('taillight', [x - 0.175, z + 0.07, x - 0.075, z + 0.38], 0.014); this.rear('signal', [x - 0.175, z + 0.4, x - 0.075, z + 0.5], 0.014); }
    else { this.rear('black', [x - 0.36, z + 0.02, x - 0.08, z + 0.17]); this.rear('taillight', [x - 0.345, z + 0.035, x - 0.17, z + 0.155], 0.014); this.rear('signal', [x - 0.16, z + 0.035, x - 0.095, z + 0.155], 0.014); }
    this.rear('plate', [0, z + 0.03, 0.15, z + 0.13], 0.008);
    for (const y of [t.T + 0.95, t.L - 0.15]) this.side('signal', [y, z + 0.02, y + 0.09, z + 0.06], 0.012);
  }
  stripes(s: CarSpec) {
    const { t } = this, z = t.deck(t.T), h = Math.max(...Array.from({ length: 9 }, (_, i) => t.top(lerp(t.T, t.L, i / 8)))) - z, a = t.T + 0.06, b = t.L - 0.06;
    const k = s.stripes;
    if (k === 'side' || k === 'dual' || k === 'single') { this.side('accent', [a, z + h * 0.32, b, z + h * 0.42], 0.003); if (k === 'dual') this.side('accent', [a, z + h * 0.45, b, z + h * 0.47], 0.003); }
    if (k === 'rocker') this.side('accent', [a, z - 0.02, b, z + 0.14], 0.003);
    if (k === 'checker') { const c = 0.13, n = Math.floor((b - a) / c); for (let i = 0; i < n; i++) for (const r of [0, 1]) if ((i + r) % 2) this.side('accent', [a + i * c, z + h * 0.3 + r * c, a + (i + 1) * c, z + h * 0.3 + (r + 1) * c], 0.003); }
    if (k === 'offset' || k === 'hood' || k === 'doors') for (const [p, w] of [[0.55, 0.32], [0.75, 0.1]]) this.d.patch('side', 'accent', (u, v) => [lerp(a, b, p) + u * w + (v - 0.5) * 0.9, lerp(z - 0.05, z + h * 0.94, v)], 4, 24, 0.003, { jump: 0.4 });
  }
}

/* ---------- the trailers ---------- */

type Draw = (s: CarSpec, t: TrailerShape, g: Soup, sh: Shape) => void;
const roofOf = (s: CarSpec): Mat => (s.twoTone ? 'roof' : 'paint');

const STYLES: Record<string, Draw> = {
  utility(s, t, g) {
    const { T, L, hb } = t, z = t.deck(T), h = t.def.wall * s.height, n = Math.round((L - T) / 0.6);
    planks(t, g, T + 0.02, L - 0.02); rim(t, g); lamps(t, g);
    for (let i = 0; i <= n; i++) slab(g, 'paint', [hb - 0.04, hb], [lerp(T, L - 0.04, i / n), lerp(T, L - 0.04, i / n) + 0.04], [z, z + h], true);
    for (const k of [0.5, 1]) { slab(g, 'paint', [hb - 0.042, hb + 0.002], [T, L], [z + h * k - 0.045, z + h * k], true); slab(g, 'paint', [-hb, hb], [T, T + 0.04], [z + h * k - 0.045, z + h * k]); }
    // ramp gate, folded up
    const top = z + 0.95; for (const x of [-hb * 0.9, -hb * 0.3, hb * 0.3, hb * 0.9]) slab(g, 'paint', [x - 0.02, x + 0.02], [L - 0.02, L + 0.02], [z, top]);
    for (let i = 0; i <= 9; i++) slab(g, i === 9 ? 'paint' : 'black', [-hb * 0.9, hb * 0.9], [L - 0.008, L + 0.008], [lerp(z + 0.03, top - 0.03, i / 9) - 0.012, lerp(z + 0.03, top - 0.03, i / 9) + 0.012]);
    if (cargoOf(s)) for (const [x, y, w, d, q, b] of [[-0.35, 0.4, 0.55, 0.6, 0.5, 0], [0.32, 0.36, 0.6, 0.5, 0.42, 0], [-0.28, 1.15, 0.7, 0.55, 0.38, 0], [0.38, 1.1, 0.5, 0.7, 0.55, 0], [0.05, 1.95, 0.9, 0.6, 0.46, 0], [-0.3, 0.42, 0.42, 0.42, 0.3, 0.5], [0.3, 0.4, 0.5, 0.4, 0.3, 0.42]]) {
      const y0 = T + y * Math.min(1, (L - T) / 3); g.box('load_card', [x, y0, z + b + q / 2], [w, d, q]); g.box('plate', [x, y0, z + b + q / 2], [0.06, d + 0.006, q + 0.006]);
    }
  },
  flatbed(s, t, g) {
    const { T, L, hb } = t, z = t.deck(T);
    planks(t, g, T + 0.02, L - 0.02); rim(t, g); lamps(t, g);
    for (let y = T + 0.35; y < L - 0.2; y += 0.6) slab(g, 'black', [hb, hb + 0.03], [y, y + 0.08], [z - 0.11, z - 0.01], true);
    for (const x of [-1, -0.5, 0, 0.5, 1]) slab(g, 'paint', [x * (hb - 0.03) - 0.025, x * (hb - 0.03) + 0.025], [T, T + 0.05], [z, z + 0.55]);
    for (const k of [0.3, 0.55]) slab(g, 'paint', [-hb, hb], [T, T + 0.05], [z + k - 0.05, z + k]);
    if (cargoOf(s)) { const n = Math.floor((L - T - 0.5) / 1.0); for (let l = 0; l < 2; l++) for (let i = 0; i < n - l; i++) for (const x of [-0.56, 0.56]) { const y = T + 0.7 + i * 1.0 + l * 0.5; g.box('load_hay', [x, y, z + 0.27 + l * 0.54], [1.05, 0.95, 0.52], { taper: 0.97 }); for (const q of [-0.25, 0.25]) g.box('accent', [x, y + q, z + 0.27 + l * 0.54], [1.056, 0.02, 0.526], { taper: 0.97 }); } }
  },
  carhauler(_s, t, g) {
    const { T, L, hb } = t, flat = L - t.def.ramp!.len, z = t.deck(T), ze = t.deck(L);
    planks(t, g, T + 0.02, flat); rim(t, g, flat); lamps(t, g);
    // the beavertail a car drives up
    const n = 12; for (let i = 0; i < n; i++) { const y0 = lerp(flat, L, i / n), y1 = lerp(flat, L, (i + 1) / n), a = t.deck(y0), b = t.deck(y1); for (const [x0, x1, m] of [[-hb, -hb * 0.35, 'load_steel'], [-hb * 0.35, hb * 0.35, 'black'], [hb * 0.35, hb, 'load_steel']] as [number, number, Mat][]) { g.quad(m, [x0, y0, a], [x1, y0, a], [x1, y1, b], [x0, y1, b]); g.quad('under', [x0, y1, b - 0.05], [x1, y1, b - 0.05], [x1, y0, a - 0.05], [x0, y0, a - 0.05]); } if (i) slab(g, 'black', [hb * 0.38, hb * 0.97], [y0 - 0.012, y0 + 0.012], [a - 0.01, a + 0.012], true); }
    for (const x of [-hb, hb]) { const o = Math.sign(x) * 0.005; for (const [q, w] of [[x + o, 1], [x - o * 6, -1]]) { const v: V3[] = [[q, flat, z - 0.13], [q, L, ze - 0.05], [q, L, ze + 0.02], [q, flat, z + 0.012]]; if (Math.sign(x) * w > 0) g.quad('paint', v[0], v[1], v[2], v[3]); else g.quad('paint', v[3], v[2], v[1], v[0]); } }
    g.tube('paint', [[-hb * 0.95, T + 0.05, z], [-hb * 0.95, T + 0.05, z + 0.32], [hb * 0.95, T + 0.05, z + 0.32], [hb * 0.95, T + 0.05, z]], 0.03, 8);
    g.box('black', [0, T - 0.28, z + 0.06], [0.75, 0.36, 0.3]); // tool box on the tongue
    for (const x of [-hb * 0.5, hb * 0.5]) slab(g, 'black', [x - 0.22, x + 0.22], [T + 0.28, T + 0.36], [z, z + 0.09]);
  },
  enclosed(s, t, g, sh) {
    shell(t, g, { roof: roofOf(s), r: 0.06 }); const c = new Trim(t, g, sh), z = t.deck(t.T), zt = t.top(t.T), y = t.T + 1.05;
    c.stripes(s); c.lights();
    c.side('trim', [t.T + 0.9, zt - 0.11, t.L - 0.03, zt - 0.07], 0.008); c.side('trim', [t.T + 0.9, z - 0.08, t.L - 0.03, z - 0.02], 0.008);
    c.box([y, z + 0.05, y + 0.8, zt - 0.2]); c.handle(y + 0.62, z + 0.95);
    c.rear('black', [0, z + 0.2, 0.006, zt - 0.1]); c.box([0.0, z + 0.2, t.hb - 0.05, zt - 0.09], 'rear'); for (const k of [0.25, 0.55, 0.85]) c.rear('exhaust', [t.hb - 0.14, lerp(z + 0.2, zt, k), t.hb - 0.05, lerp(z + 0.2, zt, k) + 0.05], 0.02); c.rear('exhaust', [0.07, z + 0.25, 0.1, zt - 0.15], 0.028);
    c.front('exhaust', [0, z, t.hb * 0.9, z + 0.55], 0.006); // stone guard
    g.box('black', [0, (t.T + t.L) / 2, zt + 0.07], [0.42, 0.42, 0.1], { taper: 0.9 });
  },
  dumper(s, t, g) {
    const { T, L, hb } = t, z = t.deck(T), h = t.def.wall * s.height, n = Math.round((L - T) / 0.55), c = 0.045;
    slab(g, 'black', [-hb, hb], [T, L], [z - 0.05, z]); lamps(t, g);
    slab(g, 'paint', [hb - c, hb], [T, L], [z - 0.05, z + h], true); slab(g, 'paint', [-hb, hb], [T, T + c], [z - 0.05, z + h]); slab(g, 'paint', [-hb, hb], [L - c, L], [z + 0.02, z + h - 0.05]);
    slab(g, 'paint', [hb - 0.06, hb + 0.05], [T - 0.02, L + 0.02], [z + h - 0.03, z + h + 0.05], true); slab(g, 'paint', [-hb, hb], [T - 0.04, T + 0.06], [z + h - 0.03, z + h + 0.05]);
    for (let i = 0; i <= n; i++) { const y = lerp(T + 0.02, L - 0.06, i / n); slab(g, i % 2 && s.stripes !== 'none' ? 'accent' : 'paint', [hb, hb + 0.045], [y, y + 0.06], [z - 0.05, z + h], true); }
    for (const x of [-0.6, 0, 0.6]) slab(g, 'black', [x - 0.04, x + 0.04], [L, L + 0.03], [z + 0.05, z + h - 0.08]);
    g.tube('exhaust', [[0, T + 0.25, z - 0.2], [0, T + 1.3, z - 0.1]], 0.06, 12); g.box('black', [0, T - 0.3, z + 0.1], [0.55, 0.4, 0.38]);
    if (cargoOf(s)) { const N = 14, M = 20, at = (i: number, j: number): V3 => { const u = i / N, v = j / M, e = Math.sin(Math.PI * u) ** 0.7 * Math.sin(Math.PI * v) ** 0.6; return [lerp(-hb + c, hb - c, u), lerp(T + c, L - c, v), z + h * 0.45 + e * (0.5 + 0.06 * Math.sin(i * 2.3 + j * 1.7) + 0.04 * Math.sin(i * 5.1 - j * 3.3))]; }; for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) g.quad('load_dirt', at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)); }
  },
  caravan(s, t, g, sh) {
    shell(t, g, { roof: roofOf(s), r: 0.14, crown: 0.04 }); const c = new Trim(t, g, sh), { T, L } = t, z = t.deck(T), D = L - T, zt = t.top((T + L) / 2), Y = (k: number) => T + D * k;
    c.stripes(s); c.lights(true);
    c.box([Y(0.66), z, Y(0.66) + 0.68, z + 1.9]); c.handle(Y(0.66) + 0.5, z + 0.95); c.window([Y(0.66) + 0.16, z + 1.15, Y(0.66) + 0.52, z + 1.65]);
    c.window([Y(0.2), z + 1.05, Y(0.2) + 1.15, z + 1.65]); c.window([Y(0.46), z + 1.25, Y(0.46) + 0.6, z + 1.65]); c.window([Y(0.86), z + 1.1, Y(0.86) + 0.5, z + 1.6]);
    c.front('black', [0, z + 0.9, t.hb * 0.72, z + 1.4], 0.006); c.front('glass', [0, z + 0.94, t.hb * 0.69, z + 1.36], 0.012); c.rear('black', [0, z + 1.1, 0.62, z + 1.62], 0.006); c.rear('glass', [0, z + 1.13, 0.59, z + 1.59], 0.012);
    c.side('trim', [T + 0.1, z - 0.07, L - 0.05, z - 0.02], 0.008);
    g.box('load_white', [0, Y(0.45), zt + 0.14], [0.66, 0.95, 0.22], { taper: 0.85 }); g.box('load_white', [0.45, Y(0.75), zt + 0.06], [0.4, 0.4, 0.1], { taper: 0.9 });
    g.tube('accent', [[-t.hb - 0.05, Y(0.3), zt - 0.2], [-t.hb - 0.05, Y(0.85), zt - 0.2]], 0.055, 12); // rolled-up awning
    for (const q of [-0.17, 0.17]) g.tube('load_white', [[q, T - 0.2, z - 0.02], [q, T - 0.2, z + 0.4]], 0.14, 16);
  },
  teardrop(s, t, g, sh) {
    shell(t, g, { roof: roofOf(s), r: 0.05, crown: 0.02 }); const c = new Trim(t, g, sh), { T, L } = t, z = t.deck(T), D = L - T, Y = (k: number) => T + D * k;
    c.stripes(s); c.lights();
    c.box([Y(0.27), z + 0.06, Y(0.27) + 0.72, z + 1.0]); c.handle(Y(0.27) + 0.56, z + 0.5);
    c.d.patch('side', 'trim', c.d.disc(Y(0.27) + 0.35, z + 0.72, 0.17, 0.21), 28, 2, 0.01); c.d.patch('side', 'interior', c.d.disc(Y(0.27) + 0.35, z + 0.72, 0.0005, 0.175), 28, 3, 0.008); c.d.patch('side', 'glass', c.d.disc(Y(0.27) + 0.35, z + 0.72, 0.0005, 0.175), 28, 3, 0.013);
    c.side('trim', [T + 0.05, z - 0.06, L - 0.05, z], 0.008);
    for (const k of [0.4, 0.62]) g.tube('black', [[-t.hb * 0.8, Y(k), t.top(Y(k)) + 0.06], [t.hb * 0.8, Y(k), t.top(Y(k)) + 0.06]], 0.018, 8);
    g.box('black', [0, T - 0.25, z + 0.14], [0.8, 0.34, 0.36]);
  },
  tinyhouse(s, t, g, sh) {
    const { T, L, hb } = t, z = t.deck(T), zt = t.top(T), eave = z + (zt - z) * 0.72, D = L - T, Y = (k: number) => T + D * k, porch = 0.9;
    const house: TrailerShape = { ...t, L: L - porch, top: () => eave, def: { ...t.def, out: true } }; shell(house, g, { r: 0.01, crown: 0 });
    const c = new Trim(house, g, sh), y1 = L - porch; c.stripes(s);
    for (let q = z + 0.12; q < eave - 0.05; q += 0.16) c.side('black', [T + 0.01, q, y1 - 0.01, q + 0.008], 0.002); // clapboards
    c.window([Y(0.12), z + 0.75, Y(0.12) + 0.75, z + 1.45]); c.window([Y(0.45), z + 0.75, Y(0.45) + 0.75, z + 1.45]);
    for (const k of [0.12, 0.45]) { c.side('load_white', [Y(k) - 0.02, z + 1.08, Y(k) + 0.77, z + 1.11], 0.02); c.side('accent', [Y(k) - 0.24, z + 0.7, Y(k) - 0.05, z + 1.5], 0.018); c.side('accent', [Y(k) + 0.8, z + 0.7, Y(k) + 0.99, z + 1.5], 0.018); slab(g, 'load_wood', [hb, hb + 0.16], [Y(k), Y(k) + 0.75], [z + 0.55, z + 0.68], true); }
    c.rear('load_white', [0, z, 0.46, z + 1.75], 0.005); c.rear('accent', [0, z + 0.02, 0.41, z + 1.7], 0.015); c.rear('glass', [0, z + 1.1, 0.27, z + 1.55], 0.022);
    // gable roof with an overhang
    const rm: Mat = s.twoTone ? 'roof' : 'black', x = hb + 0.06, ya = T - 0.1, yb = L, e = 0.06;
    for (const q of [1, -1]) { const a: V3 = [q * x, ya, eave - 0.03], b: V3 = [q * x, yb, eave - 0.03], d: V3 = [0, yb, zt], f: V3 = [0, ya, zt], up = (v: V3): V3 => [v[0], v[1], v[2] + e]; if (q > 0) { g.quad(rm, up(a), up(b), up(d), up(f)); g.quad('load_wood', f, d, b, a); g.quad('load_white', a, b, up(b), up(a)); } else { g.quad(rm, up(f), up(d), up(b), up(a)); g.quad('load_wood', a, b, d, f); g.quad('load_white', up(a), up(b), b, a); } for (const [y, w] of [[ya, -1], [yb, 1]]) { const p: V3[] = [[q * x, y, eave - 0.03], [0, y, zt], [0, y, zt + e], [q * x, y, eave - 0.03 + e]]; if (q * w < 0) g.quad('load_white', p[0], p[1], p[2], p[3]); else g.quad('load_white', p[3], p[2], p[1], p[0]); } }
    for (const [y, w] of [[T, -1], [y1, 1]]) { const A: V3 = [-hb, y, eave - 0.01], B: V3 = [hb, y, eave - 0.01], C: V3 = [0, y, zt - 0.01]; if (w < 0) g.tri('paint', A, B, C); else g.tri('paint', B, A, C); }
    slab(g, 'load_wood', [-hb, hb], [y1, L], [z - 0.1, z]); slab(g, 'load_white', [hb - 0.1, hb - 0.02], [L - 0.1, L - 0.02], [z, eave], true); for (const k of [0.4, 0.75]) slab(g, 'load_white', [hb - 0.08, hb - 0.04], [y1, L - 0.05], [z + k - 0.04, z + k], true);
    slab(g, 'load_steel', [0.45, 0.63], [Y(0.25), Y(0.25) + 0.18], [eave, zt + 0.32]); slab(g, 'black', [0.42, 0.66], [Y(0.25) - 0.03, Y(0.25) + 0.21], [zt + 0.32, zt + 0.37]);
    lamps(t, g);
  },
  foodtrailer(s, t, g, sh) {
    shell(t, g, { roof: roofOf(s), r: 0.12 }); const c = new Trim(t, g, sh), { T, L, hb } = t, z = t.deck(T), D = L - T, Y = (k: number) => T + D * k, zt = t.top(T), y0 = Y(0.18), y1 = Y(0.76);
    c.stripes(s); c.lights();
    c.side('trim', [y0 - 0.05, z + 0.87, y1 + 0.05, z + 1.75], 0.006); c.side('interior', [y0, z + 0.92, y1, z + 1.7], 0.01); // serving hatch
    slab(g, 'load_steel', [hb - 0.01, hb + 0.32], [y0 - 0.05, y1 + 0.05], [z + 0.84, z + 0.88], true);
    const n = 12; for (let i = 0; i < n; i++) { const a = lerp(y0 - 0.08, y1 + 0.08, i / n), b = lerp(y0 - 0.08, y1 + 0.08, (i + 1) / n), m: Mat = i % 2 ? 'load_white' : 'paint', p: V3[] = [[hb, a, z + 1.8], [hb + 0.7, a, z + 1.58], [hb + 0.7, b, z + 1.58], [hb, b, z + 1.8]], d = p.map((v): V3 => [v[0], v[1], v[2] - 0.015]); g.quad(m, p[0], p[1], p[2], p[3], true); g.quad(m, d[3], d[2], d[1], d[0], true); g.quad(m, p[1], [hb + 0.7, a, z + 1.44], [hb + 0.7, b, z + 1.44], p[2], true); g.quad(m, p[2], [hb + 0.7, b, z + 1.44], [hb + 0.7, a, z + 1.44], p[1], true); }
    c.side('plate', [y0 + 0.1, z + 0.25, y0 + 0.75, z + 0.75], 0.02); for (let i = 0; i < 4; i++) c.side('black', [y0 + 0.17, z + 0.34 + i * 0.09, y0 + 0.68 - (i % 2) * 0.12, z + 0.365 + i * 0.09], 0.026);
    c.box([-0.36, z + 0.2, 0.36, z + 1.8], 'rear'); c.rear('glass', [0, z + 1.15, 0.24, z + 1.6], 0.01);
    taco(g, Y(0.45), zt + 0.06); g.tube('load_steel', [[-0.5, Y(0.8), zt], [-0.5, Y(0.8), zt + 0.35]], 0.09, 14); g.box('load_white', [0.45, Y(0.82), zt + 0.1], [0.55, 0.6, 0.2], { taper: 0.9 });
    g.box('black', [0, T - 0.25, z + 0.12], [0.7, 0.34, 0.4]);
  },
  horsebox(s, t, g, sh) {
    shell(t, g, { roof: roofOf(s), r: 0.16, crown: 0.05 }); const c = new Trim(t, g, sh), { T, L } = t, z = t.deck(T), D = L - T, Y = (k: number) => T + D * k;
    c.stripes(s); c.lights(true);
    for (const k of [0.42, 0.7]) { const r: Rect = [Y(k), z + 1.15, Y(k) + 0.8, z + 1.62]; c.window(r); for (let i = 1; i < 6; i++) c.side('exhaust', [lerp(r[0], r[2], i / 6) - 0.01, r[1], lerp(r[0], r[2], i / 6) + 0.01, r[3]], 0.024); }
    c.box([Y(0.17), z + 0.03, Y(0.17) + 0.62, z + 1.45]); c.handle(Y(0.17) + 0.44, z + 0.75);
    c.side('trim', [T + 0.5, z + 0.72, L - 0.04, z + 0.76], 0.01); c.front('exhaust', [0, z - 0.02, t.hb * 0.9, z + 0.42], 0.006);
    c.box([0.0, z + 0.18, t.hb - 0.22, z + 1.25], 'rear'); c.rear('black', [0, z + 1.32, t.hb - 0.26, z + 1.78], 0.006); c.rear('exhaust', [0, z + 1.5, t.hb - 0.26, z + 1.53], 0.02); c.rear('exhaust', [0.02, z + 0.3, 0.05, z + 1.2], 0.02);
  },
  boat(s, t, g) {
    const { T, L, hb } = t, z = t.deck(T);
    slab(g, 'paint', [hb - 0.07, hb], [T, L], [z - 0.11, z], true); slab(g, 'paint', [-hb, hb], [T, T + 0.07], [z - 0.11, z]); for (const q of [-0.4, 0.4]) { slab(g, 'black', [q - 0.05, q + 0.05], [T + 0.9, L - 0.1], [z - 0.02, z + 0.1]); }
    lamps(t, g); g.tube('paint', [[0, T * 0.62, HITCH_Z], [0, T * 0.62, z + 0.65]], 0.035, 10); g.tube('black', [[-0.09, T * 0.62 + 0.05, z + 0.62], [0.09, T * 0.62 + 0.05, z + 0.62]], 0.05, 12);
    if (cargoOf(s)) speedboat(g, t.T - 0.35, L + 0.05, z + 0.06, Math.min(1.12, hb + 0.18), 'load_white', 'accent');
  },
  jetski(s, t, g) {
    const { T, L, hb } = t, z = t.deck(T);
    slab(g, 'paint', [hb - 0.06, hb], [T, L], [z - 0.09, z], true); for (const y of [T, (T + L) / 2, L - 0.06]) slab(g, 'paint', [-hb, hb], [y, y + 0.06], [z - 0.09, z]);
    for (const c of [-1, 1]) for (const q of [-0.16, 0.16]) slab(g, 'black', [c * hb * 0.5 + q - 0.045, c * hb * 0.5 + q + 0.045], [T + 0.2, L - 0.05], [z, z + 0.09]);
    lamps(t, g); if (cargoOf(s)) { jetski(g, -hb * 0.5, T + 0.12, L + 0.02, z + 0.06, 'accent'); jetski(g, hb * 0.5, T + 0.12, L + 0.02, z + 0.06, 'paint'); }
  },
  tanker(s, t, g) {
    const { T, L, hb } = t, z = t.deck(T), h = t.def.wall * s.height - 0.14, r = Math.min(hb * 0.97, 1.3), sz = (h / 2) / r, zc = z + 0.06 + h / 2, a = T + 0.06, b = L - 0.06, front = Array.from({ length: 7 }, (_, i): [number, number] => { const q = Math.max(0.03, i / 6) * (Math.PI / 2); return [a + 0.28 * (1 - Math.cos(q)), r * Math.sin(q)]; });
    const back = front.map(([y, q]): [number, number] => [a + b - y, q]).reverse(), mid: [number, number][] = Array.from({ length: 21 }, (_, i) => [lerp(a + 0.28, b - 0.28, i / 20), r]), all = [...front, ...mid.slice(1, -1), ...back];
    const band = s.stripes === 'none' ? () => 'paint' as Mat : (_i: number, k: number) => ((k % 20 < 1 || k % 20 === 19) ? 'accent' : 'paint') as Mat;
    barrel(g, band, 0, zc, all, 40, sz);
    for (const k of [0.04, 0.34, 0.66, 0.96]) { const y = lerp(a + 0.28, b - 0.28, k); barrel(g, 'exhaust', 0, zc, [[y - 0.03, r - 0.01], [y - 0.025, r + 0.012], [y + 0.025, r + 0.012], [y + 0.03, r - 0.01]], 40, sz); slab(g, 'black', [r * 0.3, r * 0.62], [y - 0.06, y + 0.06], [z - 0.05, z + 0.3], true); }
    const top = zc + h / 2; slab(g, 'load_steel', [-0.28, 0.28], [T + 0.6, L - 0.6], [top - 0.01, top + 0.03]); for (const k of [0.3, 0.7]) g.tube('exhaust', [[0, lerp(T, L, k), top], [0, lerp(T, L, k), top + 0.14]], 0.2, 20);
    for (const x of [-0.16, 0.16]) g.tube('exhaust', [[x, L - 0.02, z - 0.05], [x, L + 0.02, zc], [x, L - 0.18, top]], 0.018, 8); for (let i = 0; i < 6; i++) { const k = i / 6, q = lerp(z, zc + h * 0.38, k), y = q < zc ? L : L - 0.18 * ((q - zc) / (h / 2)); g.tube('exhaust', [[-0.16, y, q], [0.16, y, q]], 0.012, 6); }
    rim(t, g, L, 'black'); lamps(t, g); g.box('plate', [0, T + 0.045, zc + 0.1], [0.42, 0.03, 0.3]); g.box('taillight', [0, T + 0.035, zc + 0.1], [0.3, 0.03, 0.2]);
  },
  logger(s, t, g) {
    const { T, L, hb } = t, z = t.deck(T), n = 4, on = cargoOf(s);
    slab(g, 'paint', [0.34, 0.46], [T, L], [z - 0.14, z], true); rim(t, g, T + 0.06); lamps(t, g);
    for (let i = 0; i < n; i++) { const y = lerp(T + 0.35, L - 0.35, i / (n - 1)); slab(g, 'paint', [-hb, hb], [y - 0.07, y + 0.07], [z - 0.06, z + 0.06]); slab(g, 'paint', [hb - 0.09, hb], [y - 0.05, y + 0.05], [z, z + t.def.wall * s.height], true); }
    slab(g, 'black', [-hb, hb], [T + 0.02, T + 0.07], [z, z + 0.7]);
    if (!on) return;
    const r = 0.2, w = hb - 0.09 - r, per = Math.floor((2 * w) / (2 * r)) + 1; let q = z + 0.06 + r, k = 0;
    for (let row = 0; row < 3; row++, q += r * 1.72) { const m = per - (row % 2); for (let i = 0; i < m; i++, k++) { const x = (i - (m - 1) / 2) * 2 * r * 0.99, rr = r * (0.9 + 0.1 * Math.sin(k * 2.1)), y0 = T + 0.12 + 0.07 * Math.sin(k * 3.7) + 0.07, y1 = L + 0.02 + 0.1 * Math.sin(k * 5.3); barrel(g, 'load_bark', x, q, [[y0, rr], [(y0 + y1) / 2, rr * 0.97], [y1, rr * 0.93]], 12); for (const [y, e] of [[y0 - 0.004, rr], [y1 + 0.004, rr * 0.93]]) barrel(g, 'load_wood', x, q, [[y - 0.003, e * 0.9], [y + 0.003, e * 0.9]], 12); } }
    for (const f of [0.3, 0.7]) { const y = lerp(T, L, f); g.tube('accent', [[-hb + 0.02, y, z + 1.1], [-hb * 0.5, y, q - r * 0.6], [hb * 0.5, y, q - r * 0.6], [hb - 0.02, y, z + 1.1]], 0.02, 6); }
  },
  container(s, t, g, sh) {
    const box: TrailerShape = { ...t, T: t.T + 0.05, deck: (y) => t.deck(y) + 0.12, def: { ...t.def, out: true } }; shell(box, g, { r: 0.015, crown: 0, corrugated: true });
    const { T, L, hb } = t, z = t.deck(T), zt = t.top(T), c = new Trim(box, g, sh);
    slab(g, 'black', [-hb * 0.95, hb * 0.95], [T, L], [z - 0.1, z + 0.015]); lamps(t, g);
    for (const y of [T + 0.02, L - 0.12]) { slab(g, 'paint', [hb - 0.1, hb + 0.01], [y, y + 0.12], [z + 0.02, zt + 0.005], true); slab(g, 'paint', [-hb, hb], [y, y + 0.12], [zt - 0.1, zt + 0.005]); }
    for (const q of [z + 0.02, zt - 0.1]) slab(g, 'paint', [hb - 0.1, hb + 0.01], [T + 0.02, L], [q, q + 0.105], true);
    for (const x of [0.22, 0.85]) { c.rear('exhaust', [x, z + 0.15, x + 0.035, zt - 0.12], 0.035); c.rear('exhaust', [x - 0.1, z + 1.0, x + 0.06, z + 1.04], 0.045); } c.rear('black', [0, z + 0.14, 0.008, zt - 0.1], 0.012);
    if (s.stripes !== 'none') slab(g, 'accent', [hb - 0.02, hb + 0.004], [T + 0.9, L - 0.9], [z + 1.5, z + 1.9], true);
  },
  longbox(s, t, g, sh) {
    shell(t, g, { roof: roofOf(s), r: 0.03, crown: 0.01 }); const c = new Trim(t, g, sh), { T, L, hb } = t, z = t.deck(T), zt = t.top(T);
    c.stripes(s); c.side('trim', [T + 0.03, z - 0.09, L - 0.03, z + 0.02], 0.01); c.side('trim', [T + 0.03, zt - 0.1, L - 0.03, zt - 0.03], 0.01);
    for (let y = T + 1.2; y < L - 0.4; y += 1.2) c.side('black', [y, z + 0.02, y + 0.008, zt - 0.1], 0.002);
    c.lights(); c.box([0, z + 0.2, hb - 0.06, zt - 0.08], 'rear'); for (const x of [0.16, 0.62]) c.rear('exhaust', [x, z + 0.22, x + 0.035, zt - 0.1], 0.03);
    for (const k of [-0.6, 0, 0.6]) slab(g, 'signal', [k - 0.06, k + 0.06], [L, L + 0.015], [zt - 0.06, zt - 0.03]);
    const y = Math.max(T + 1.1, t.axles[0] - t.R - 0.5); slab(g, 'black', [hb - 0.05, hb - 0.02], [T + 1.0, y], [z - 0.55, z - 0.12], true); // side skirts
    slab(g, 'black', [-hb * 0.9, hb * 0.9], [L - 0.14, L - 0.06], [0.48, 0.6]); slab(g, 'black', [0.5, 0.58], [L - 0.14, L - 0.06], [0.55, z - 0.08], true); // rear guard
  },
  rocket(s, t, g) {
    const { T, L } = t, z = t.deck(T);
    planks(t, g, T + 0.02, L - 0.02, 'load_steel'); rim(t, g); lamps(t, g);
    for (const k of [0.28, 0.72]) { const y = lerp(T, L, k); slab(g, 'black', [-0.6, 0.6], [y - 0.1, y + 0.1], [z, z + 0.3]); slab(g, 'paint', [0.5, 0.62], [y - 0.1, y + 0.1], [z, z + 0.62], true); }
    if (!cargoOf(s)) return;
    const r = 0.52, zc = z + 0.3 + r, a = T - 0.1, b = L - 0.15, D = b - a, nose = D * 0.3, prof: [number, number][] = [];
    for (let i = 0; i <= 12; i++) prof.push([a + (nose * i) / 12, r * Math.sin(Math.max(0.03, i / 12) * (Math.PI / 2)) ** 0.85]);
    for (const k of [0.34, 0.42, 0.5, 0.66, 0.74, 0.82, 0.92]) prof.push([a + D * k, r]);
    prof.push([b, r * 0.82]);
    barrel(g, (i) => (i < 9 ? 'paint' : i === 13 || i === 16 ? 'paint' : 'load_white'), 0, zc, prof, 32);
    barrel(g, 'load_steel', 0, zc, [[b, r * 0.35], [b + 0.12, r * 0.45], [b + 0.3, r * 0.72]], 24); barrel(g, 'black', 0, zc, [[b + 0.3, r * 0.68], [b + 0.305, r * 0.68]], 24);
    for (let k = 0; k < 4; k++) { const q = (k / 4) * Math.PI * 2 + Math.PI / 4, co = Math.cos(q), si = Math.sin(q), P = (rr: number, y: number, o: number): V3 => [co * rr - si * o, y, zc + si * rr + co * o], f = [[r * 0.9, b - 1.3], [r * 1.5, b - 0.35], [r * 1.5, b + 0.12], [r * 0.85, b - 0.02]]; const A = f.map(([rr, y]) => P(rr, y, 0.025)), B = f.map(([rr, y]) => P(rr, y, -0.025)); g.quad('paint', A[0], A[1], A[2], A[3]); g.quad('paint', B[3], B[2], B[1], B[0]); for (let i = 0; i < 4; i++) { const n = (i + 1) % 4; g.quad('paint', B[i], B[n], A[n], A[i]); } }
    for (const q of [-1, 1]) { const y = a + D * 0.39; g.lathe('trim', [q * (r - 0.02), y, zc], [[0, 0.19], [0.05, 0.18], [0.05, 0.14]], 20, q as 1 | -1); g.lathe('glass', [q * (r - 0.02), y, zc], [[0.04, 0.145], [0.055, 0.0005]], 20, q as 1 | -1); }
  },
};

/* ---------- loads ---------- */

function speedboat(g: Soup, y0: number, y1: number, z: number, w: number, hull: Mat, deck: Mat): void {
  const N = 26, H = 0.78, at = (i: number) => { const u = i / N, b = w * Math.sin(Math.min(1, u / 0.55 + 0.03) * (Math.PI / 2)) ** 0.8, rise = 0.5 * (1 - u) ** 3; return { y: lerp(y0, y1, u), b, keel: z + rise, chine: z + 0.22 + rise * 0.75, top: z + H + 0.2 * (1 - u) ** 2, u }; };
  const half = (q: ReturnType<typeof at>, i: number): V3[] => { const open = q.u > 0.42 && i < N, in1 = Math.max(0.01, q.b - 0.14), zf = open ? z + 0.34 : q.top + 0.05; return [[0.001, q.y, q.keel], [q.b * 0.82, q.y, q.chine], [q.b * 0.95, q.y, lerp(q.chine, q.top, 0.6)], [q.b, q.y, q.top], [in1, q.y, q.top + 0.03], [in1 * 0.96, q.y, zf], [0.0005, q.y, zf + (open ? 0 : 0.04)]]; };
  const rings: V3[][] = []; for (let i = 0; i <= N; i++) { const q = at(i); rings.push(half(q, i)); if (i < N && q.u <= 0.42 && at(i + 1).u > 0.42) rings.push(half({ ...q, u: 0.43 }, i)); if (i === N - 2) rings.push(half({ ...q, u: 0.4 }, i)); }
  for (let i = 0; i + 1 < rings.length; i++) for (let k = 0; k < 6; k++) { const m: Mat = k < 2 ? hull : k === 2 ? 'paint' : k === 3 ? hull : rings[i][k][2] < z + 0.5 ? 'seat' : deck === 'accent' && k === 5 ? 'load_white' : hull; g.quad(m, rings[i][k], rings[i + 1][k], rings[i + 1][k + 1], rings[i][k + 1], true); }
  for (const [r, s] of [[rings[0], -1], [rings[rings.length - 1], 1]] as const) for (let k = 0; k < 6; k++) { const a: V3 = [0, r[0][1], r[k][2]], b: V3 = [0, r[0][1], r[k + 1][2]]; if (s > 0) g.quad(hull, r[k], a, b, r[k + 1], true); else g.quad(hull, a, r[k], r[k + 1], b, true); }
  const ys = lerp(y0, y1, 0.42), D = y1 - y0, zs = z + H + 0.1; // windscreen, seats, motor
  for (const q of [1, -1] as const) g.quad('glass', ...((q > 0 ? [[0, ys - 0.3, zs], [w * 0.8, ys + 0.1, zs], [w * 0.68, ys + 0.3, zs + 0.38], [0, ys, zs + 0.42]] : [[0, ys, zs + 0.42], [w * 0.68, ys + 0.3, zs + 0.38], [w * 0.8, ys + 0.1, zs], [0, ys - 0.3, zs]]) as [V3, V3, V3, V3]), true);
  for (const k of [0.56, 0.78]) { g.box('load_white', [w * 0.4, y0 + D * k, z + 0.52], [0.5, 0.5, 0.18], { mirror: true, taper: 0.95 }); g.box('load_white', [w * 0.4, y0 + D * k + 0.25, z + 0.75], [0.5, 0.12, 0.5], { mirror: true, taper: 0.9 }); }
  g.box('black', [0, y1 + 0.1, z + H + 0.2], [0.36, 0.5, 0.46], { taper: 0.8 }); g.box('black', [0, y1 + 0.12, z + 0.45], [0.14, 0.24, 0.7]); g.box('paint', [0, y1 + 0.1, z + H + 0.16], [0.37, 0.505, 0.06]);
}
function jetski(g: Soup, x: number, y0: number, y1: number, z: number, m: Mat): void {
  const N = 18, rings = Array.from({ length: N + 1 }, (_, i): V3[] => { const u = i / N, w = 0.5 * Math.sin(Math.min(1, u / 0.5 + 0.04) * (Math.PI / 2)) ** 0.8, k = 0.3 * (1 - u) ** 3, y = lerp(y0, y1, u), d = z + 0.42 + k * 0.5 + 0.16 * Math.sin(Math.PI * clamp(u / 0.6, 0, 1)), q: [number, number][] = [[w * 0.8, z + 0.16 + k], [w, z + 0.32 + k * 0.6], [w * 0.9, z + 0.42 + k * 0.5], [w * 0.45, d]]; return [...q.map(([a, b]): V3 => [x + a, y, b]), ...[...q].reverse().map(([a, b]): V3 => [x - a, y, b]), [x, y, z + k]]; });
  loft(g, (_i, k) => (k === 2 || k === 4 ? m : k === 3 ? m : k === 1 || k === 5 ? 'load_white' : 'black'), rings);
  const D = y1 - y0, zs = z + 0.56; g.box('seat', [x, y0 + D * 0.66, zs + 0.06], [0.34, D * 0.5, 0.26], { taper: 0.8 }); g.box(m, [x, y0 + D * 0.34, zs + 0.14], [0.36, 0.5, 0.32], { taper: 0.6 });
  g.tube('black', [[x - 0.34, y0 + D * 0.4, zs + 0.34], [x, y0 + D * 0.36, zs + 0.32], [x + 0.34, y0 + D * 0.4, zs + 0.34]], 0.02, 8);
}
function taco(g: Soup, y: number, z: number): void {
  const N = 16, R = 0.55, arc = (i: number, r: number, x: number, lift: number): V3 => { const a = (i / N) * Math.PI; return [x, y - Math.cos(a) * r, z + lift + Math.sin(a) * r]; };
  for (let i = 0; i < N; i++) for (const q of [1, -1]) { const o = arc(i, R, q * 0.24, 0), p = arc(i + 1, R, q * 0.24, 0), b0: V3 = [q * 0.05, o[1] * 0.6 + y * 0.4, z], b1: V3 = [q * 0.05, p[1] * 0.6 + y * 0.4, z]; for (const [u, w] of [[0, 1], [0.03, -1]]) { const s = (v: V3): V3 => [v[0] - q * u, v[1], v[2]], c: [V3, V3, V3, V3] = [s(b0), s(b1), s(p), s(o)]; if (q * w > 0) g.quad('load_hay', c[0], c[1], c[2], c[3]); else g.quad('load_hay', c[3], c[2], c[1], c[0]); } }
  for (let i = 1; i < 10; i++) { const a = (i / 10) * Math.PI, m: Mat = i % 3 === 0 ? 'taillight' : i % 3 === 1 ? 'load_dirt' : 'signal'; g.box(m, [0, y - Math.cos(a) * 0.46, z + Math.sin(a) * 0.46], [0.24, 0.16, 0.16], { rotX: a }); }
}

/** The trailer without its wheels, in BeamNG's frame. The jack's foot is separate because it folds up when the trailer is hitched. */
export function buildTrailer(s: CarSpec, sh: Shape, t: TrailerShape): { body: Soup; jack: Soup } {
  const body = new Soup(), jack = new Soup(), yj = jackAt(t);
  STYLES[t.id](s, t, body, sh);
  frame(s, t, body);
  jack.tube('load_steel', [[0, yj, 0.05], [0, yj, HITCH_Z - 0.05]], 0.026, 12); jack.tube('black', [[0, yj, 0.005], [0, yj, 0.035]], 0.11, 16);
  for (const g of [body, jack]) for (const q of g.tris.values()) for (let i = 0; i < q.length; i += 3) { const p = t.place([q[i], q[i + 1], q[i + 2]]); q[i] = p[0]; q[i + 1] = p[1]; q[i + 2] = p[2]; }
  return { body, jack };
}
