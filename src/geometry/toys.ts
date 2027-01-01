import { crazyOf } from '../model/crazy';
import type { CarSpec } from '../model/spec';
import { add, cross, lerp, norm, Projector, Soup, sub, type Dir, type Mat, type V3 } from './mesh';
import type { Shape } from './shape';

/* ---------- building blocks ---------- */
/** Stretched ball. tip leans it back (radians about the x axis). */
function ball(g: Soup, m: Mat, c: V3, r: V3, tip = 0, n = 18): void {
  const h = Math.max(6, Math.round(n * 0.6)), co = Math.cos(tip), si = Math.sin(tip);
  const at = (i: number, j: number): V3 => {
    const a = (i / n) * Math.PI * 2, b = (j / h) * Math.PI, x = Math.sin(b) * Math.cos(a) * r[0], y = Math.sin(b) * Math.sin(a) * r[1], z = Math.cos(b) * r[2];
    return [c[0] + x, c[1] + y * co + z * si, c[2] + z * co - y * si];
  };
  for (let i = 0; i < n; i++) for (let j = 0; j < h; j++) g.quad(m, at(i, j), at(i, j + 1), at(i + 1, j + 1), at(i + 1, j));
}
/** Tube whose thickness changes along the way. */
function horn(g: Soup, m: Mat | ((i: number) => Mat), pts: V3[], r: number[], seg = 14): void {
  const rings = pts.map((p, i) => {
    const d = norm(sub(pts[Math.min(i + 1, pts.length - 1)], pts[Math.max(i - 1, 0)])), u = norm(cross(d, Math.abs(d[0]) > 0.8 ? [0, 0, 1] : [1, 0, 0])), v = cross(d, u);
    return Array.from({ length: seg }, (_, k): V3 => { const a = (k / seg) * Math.PI * 2; return add(add(p, u, Math.cos(a) * r[i]), v, Math.sin(a) * r[i]); });
  });
  const mat = (i: number) => (typeof m === 'function' ? m(i) : m);
  for (let i = 0; i + 1 < rings.length; i++) for (let k = 0; k < seg; k++) { const n = (k + 1) % seg; g.quad(mat(i), rings[i][k], rings[i][n], rings[i + 1][n], rings[i + 1][k]); }
  const a = rings[0], b = rings[rings.length - 1];
  for (let k = 1; k + 1 < seg; k++) { g.tri(mat(0), a[0], a[k + 1], a[k]); g.tri(mat(rings.length - 2), b[0], b[k], b[k + 1]); }
}
const path = (n: number, f: (t: number) => V3): V3[] => Array.from({ length: n + 1 }, (_, i) => f(i / n));
/** Flat plate cut from a profile in the y-z plane, with thickness across the car. */
function plate(g: Soup, m: Mat, x: number, w: number, pts: [number, number][], mid: [number, number]): void {
  const L = (p: [number, number], s: number): V3 => [x + (s * w) / 2, p[0], p[1]];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    g.tri(m, [x + w, ...mid], L(a, 1), L(b, 1)); g.tri(m, [x - w, ...mid], L(b, -1), L(a, -1)); g.quad(m, L(a, 1), L(a, -1), L(b, -1), L(b, 1));
  }
}

/* ---------- silly things, stuck onto the finished (already bent) body ---------- */
export function toys(s: CarSpec, sh: Shape, body: Soup): void {
  const c = crazyOf(s);
  if (!c.stuff.length) return;
  const has = (id: string) => c.stuff.includes(id), g = new Soup(), pr = new Projector(body), { cab, L } = sh, K = c.stuffSize;
  /** Where the surface is, near a point given in the drawing frame. */
  const on = (dir: Dir, v: V3): V3 => { const p = sh.place(v), h = dir === 'top' ? pr.cast(dir, p[0], p[1]) : dir === 'side' ? pr.cast(dir, p[1], p[2]) : pr.cast(dir, p[0], p[2]); return h ? h.p : p; };
  const half = (y: number) => sh.hw(y) * 0.94;

  // Things on the roof share it out from front to back. Open cars carry them side by side on the tail.
  const line = ['prop', 'hat', 'duck', 'fin'].filter(has), open = !!sh.p.cab.open;
  line.forEach((id, i) => {
    const t = line.length === 1 ? 0.5 : (i + 0.5) / line.length, y = open ? Math.min(cab.rb + 0.2, L - 0.15) : lerp(cab.ft + 0.05, cab.rt - 0.05, t), p = on('top', [open && line.length > 1 ? lerp(-0.85, 0.85, t) * half(y) : 0, y, sh.H]), k = K * (line.length > 2 ? 0.7 : 1);
    const at = (x: number, yy: number, z: number): V3 => [p[0] + x * k, p[1] + yy * k, p[2] + z * k], r = (a: number, b: number, d: number): V3 => [a * k, b * k, d * k];
    if (id === 'duck') {
      ball(g, 'fun_yellow', at(0, 0.02, 0.2), r(0.27, 0.36, 0.23)); ball(g, 'fun_yellow', at(0, -0.2, 0.54), r(0.19, 0.19, 0.18));
      horn(g, 'fun_yellow', [at(0, 0.22, 0.26), at(0, 0.42, 0.4), at(0, 0.48, 0.5)], [0.17 * k, 0.09 * k, 0.01 * k]);
      ball(g, 'fun_orange', at(0, -0.4, 0.5), r(0.1, 0.12, 0.035));
      for (const q of [-1, 1]) { ball(g, 'fun_black', at(q * 0.09, -0.35, 0.61), r(0.03, 0.03, 0.035), 0, 10); ball(g, 'fun_yellow', at(q * 0.26, 0.05, 0.24), r(0.06, 0.2, 0.12), 0.35); }
    }
    if (id === 'hat') {
      horn(g, 'fun_black', [at(0, 0, -0.05), at(0, 0, 0.035)], [0.4 * k, 0.4 * k], 28); horn(g, (j) => (j === 0 ? 'fun_red' : 'fun_black'), [at(0, 0, 0.03), at(0, 0, 0.13), at(0, 0, 0.5)], [0.245 * k, 0.25 * k, 0.28 * k], 28);
    }
    if (id === 'prop') {
      const cols: Mat[] = ['fun_red', 'fun_yellow', 'fun_blue', 'fun_green'];
      for (let a = 0; a < 16; a++) for (let j = 0; j < 6; j++) { const q = (aa: number, b: number) => { const A = (aa / 16) * Math.PI * 2, B = (b / 6) * (Math.PI / 2); return at(Math.sin(B) * Math.cos(A) * 0.28, Math.sin(B) * Math.sin(A) * 0.28, Math.cos(B) * 0.22 - 0.02); }; g.quad(cols[Math.floor(a / 4)], q(a, j), q(a, j + 1), q(a + 1, j + 1), q(a + 1, j)); }
      horn(g, 'fun_black', [at(0, 0, 0.18), at(0, 0, 0.36)], [0.018 * k, 0.018 * k], 8);
      ball(g, 'fun_red', at(0.19, 0.05, 0.36), r(0.19, 0.055, 0.016), 0.3); ball(g, 'fun_blue', at(-0.19, -0.05, 0.36), r(0.19, 0.055, 0.016), -0.3); ball(g, 'fun_yellow', at(0, 0, 0.37), r(0.035, 0.035, 0.035), 0, 10);
    }
    if (id === 'fin') plate(g, 'fun_grey', p[0], 0.05 * k, [[-0.38, -0.06], [-0.2, 0.2], [0.02, 0.42], [0.22, 0.52], [0.17, 0.34], [0.18, 0.16], [0.26, -0.06]].map(([a, b]): [number, number] => [p[1] + a * k, p[2] + b * k]), [p[1] + 0.02 * k, p[2] + 0.12 * k]);
  });

  if (has('eyes')) for (const q of [-1, 1]) {
    const y = cab.fb - 0.02, p = on('top', [q * half(y) * 0.42, y, sh.zt(y)]), R = 0.2 * K, o: V3 = [p[0], p[1], p[2] + R * 0.75];
    ball(g, 'fun_white', o, [R, R, R], 0, 24);
    const d = norm([-q * 0.28, -1, q * 0.22]); ball(g, 'fun_black', add(o, d, R * 0.66), [R * 0.46, R * 0.42, R * 0.46]); ball(g, 'fun_white', add(add(o, d, R * 1.04), [0.3, 0, 0.5], R * 0.3), [R * 0.1, R * 0.06, R * 0.1], 0, 8);
  }
  if (has('ears')) for (const q of [-1, 1]) {
    const y = open ? cab.ft : lerp(cab.ft, cab.rt, 0.12), p = on('top', [q * 0.3, y, sh.H]), h = 0.36 * K, o: V3 = [p[0] + q * 0.05 * K, p[1] + 0.06 * K, p[2] + h * 0.85];
    ball(g, 'fun_white', o, [0.12 * K, 0.055 * K, h], 0.2); ball(g, 'fun_pink', [o[0], o[1] - 0.032 * K, o[2]], [0.07 * K, 0.04 * K, h * 0.8], 0.2);
  }
  if (has('horn')) {
    const y = Math.min(cab.fb * 0.45, 0.6), p = on('top', [0, y, sh.zt(y)]), d = norm([0, -0.62, 0.78]), H = 0.75 * K, n = 18;
    horn(g, 'fun_gold', path(n, (t) => add([p[0], p[1], p[2] - 0.04], d, H * t)), Array.from({ length: n + 1 }, (_, i) => K * 0.085 * (1 - i / n) * (i % 3 === 0 ? 0.82 : 1) + 0.003));
  }
  const nose = (x: number, t: number) => on('front', [x, 0, lerp(sh.zb(0), sh.zs(0), t)]);
  if (has('stache')) {
    const p = nose(0, 0.58), y = p[1] - 0.05 * K, n = 14, w = 0.62 * K;
    for (const q of [-1, 1]) horn(g, 'fun_brown', path(n, (t) => [p[0] + q * w * (t * 0.95 + 0.015), y + 0.05 * t, p[2] + K * (-0.1 * Math.sin(t * Math.PI * 0.9) + 0.2 * t ** 3)]), Array.from({ length: n + 1 }, (_, i) => K * (0.012 + 0.085 * Math.sin(Math.PI * Math.min(1, 0.22 + (i / n) * 0.8)) ** 1.2)));
  }
  if (has('teeth')) {
    const w = half(0) * 0.74, n = 7;
    for (const [t, dz] of [[0.56, -1], [0.1, 1]] as const) for (let i = 0; i < (dz < 0 ? n : n - 1); i++) { // the lower row sits in the gaps of the upper one
      const p = nose(lerp(-w, w, (i + (dz < 0 ? 0.5 : 1)) / n), t), z = (sh.zs(0) - sh.zb(0)) * 0.22 * Math.min(1.5, K), q = (w / n) * 0.97, y = p[1];
      const a: V3 = [p[0] - q, y - 0.03, p[2]], b: V3 = [p[0] + q, y - 0.03, p[2]], f: V3 = [p[0], y - 0.09, p[2]], r: V3 = [p[0], y + 0.05, p[2]], tip: V3 = [p[0], y - 0.05, p[2] + dz * z];
      for (const [u, v] of [[a, f], [f, b], [b, r], [r, a]]) if (dz < 0) g.tri('fun_white', u, tip, v); else g.tri('fun_white', u, v, tip);
      if (dz < 0) g.quad('fun_white', a, f, b, r); else g.quad('fun_white', r, b, f, a);
    }
  }
  const back = (t: number) => on('rear', [0, L, lerp(sh.zb(L), sh.zs(L), t)]);
  if (has('pigtail')) { const p = back(0.8), n = 46; horn(g, 'fun_pink', path(n, (t) => [p[0] + Math.sin(t * 15) * 0.11 * K * Math.min(1, t * 4), p[1] - 0.03 + t * 0.42 * K, p[2] + (0.1 * t + (1 - Math.cos(t * 15)) * 0.1 * Math.min(1, t * 4)) * K]), Array.from({ length: n + 1 }, (_, i) => K * 0.04 * (1.1 - i / n)), 10); }
  if (has('key')) {
    const p = back(0.62), y = p[1] + 0.34 * K;
    horn(g, 'fun_gold', [[p[0], p[1] - 0.05, p[2]], [p[0], y, p[2]]], [0.04 * K, 0.04 * K]);
    for (const q of [-1, 1]) g.tube('fun_gold', path(24, (t) => [p[0] + q * K * (0.18 - 0.16 * Math.cos(t * Math.PI * 2)), y + 0.02 * K, p[2] + Math.sin(t * Math.PI * 2) * 0.13 * K]), 0.036 * K, 10);
  }
  const flank = (y: number, q: 1 | -1, t: number): V3 => { const z = lerp(sh.sill, sh.zs(y), t), p = sh.place([q * sh.hw(y), y, z]), l = on('side', [sh.hw(y), y, z]), mid = sh.place([0, y, z])[0]; return [q > 0 ? l[0] : 2 * mid - l[0], p[1], p[2]]; };
  if (has('rockets')) for (const q of [1, -1] as const) {
    const p = flank(lerp(cab.fb, cab.rb, 0.55), q, 0.9), R = 0.13 * K, H = 0.55 * K, x = p[0] + q * R * 1.15, z = p[2] + 0.02, at = (y: number): V3 => [x, p[1] + y, z];
    horn(g, (i) => (i < 4 ? 'fun_red' : i === 5 ? 'fun_red' : 'fun_white'), [at(-H - 0.3 * K), at(-H - 0.2 * K), at(-H - 0.1 * K), at(-H - 0.03 * K), at(-H), at(H * 0.5), at(H * 0.65), at(H)], [0.004, R * 0.5, R * 0.8, R * 0.96, R, R, R, R * 0.95], 20);
    horn(g, 'fun_grey', [at(H), at(H + 0.1 * K)], [R * 0.55, R * 0.9], 20);
    horn(g, 'fun_flame', path(8, (t) => at(H + 0.08 * K + t * 0.5 * K)), Array.from({ length: 9 }, (_, i) => R * 0.75 * (1 - (i / 8) ** 1.5) + 0.004), 14);
    g.box('black', [x - q * R * 1.1, p[1], z], [R * 1.1, H, 0.05]);
  }
  if (has('wings')) for (const q of [1, -1] as const) {
    const p = flank(lerp(cab.fb, cab.rb, 0.72), q, 0.97);
    for (let i = 0; i < 6; i++) { // long feathers fan from swept-back to nearly upright
      const a = lerp(0.12, 1.15, i / 5), l = (0.95 - Math.abs(i - 3) * 0.1) * K, e: V3 = [p[0] + q * Math.cos(a) * l, p[1] + 0.34 * K * (1 - i / 6), p[2] + Math.sin(a) * l];
      horn(g, 'fun_white', path(8, (t) => { const v = add(p, sub(e, p), t); return [v[0], v[1], v[2] + 0.12 * K * Math.sin(t * Math.PI)]; }), [0.03, 0.07, 0.09, 0.1, 0.1, 0.095, 0.08, 0.055, 0.008].map((r) => r * K), 8);
    }
  }
  for (const [m, t] of g.tris) { const to = body.tris.get(m); if (to) for (const v of t) to.push(v); else body.tris.set(m, t); }
}

/* ---------- wheels made of things that should not be wheels ---------- */
export function toyWheel(kind: string, R: number, w: number, side: 1 | -1, rimR: number, normal: { tire: Soup; rim: Soup }): { tire: Soup; rim: Soup } {
  const O: V3 = [0, 0, 0], tire = new Soup(), rim = new Soup(), h = w / 2, seg = 48;
  const pt = (x: number, r: number, a: number): V3 => [x * side, Math.cos(a) * r, Math.sin(a) * r];
  const dot = (m: Mat, x: number, r: number, a: number, size: number, d = 0.012) => tire.lathe(m, pt(x, r, a), [[0, size], [d * 0.7, size * 0.85], [d, 0.0005]], 12, side);
  const slab = (m: Mat, edge: number, face: Mat, rf = 0.86) => {
    tire.lathe(m, O, [[-h, 0.01], [-h, R * 0.94], [-h * 0.75, R], [h * 0.75, R], [h * (1 - edge), R * 0.97], [h, R * (rf + 0.05)], [h * 0.97, R * rf]], seg, side);
    tire.lathe(face, O, [[h * 0.97, R * rf], [h * 0.97, R * 0.5], [h * 0.97, 0.001]], seg, side);
  };
  const spin = (i: number) => i * 2.39996; // golden angle: evenly scattered, never in rows
  rim.lathe('rim', O, [[h * 0.9, R * 0.09], [h + 0.02, R * 0.085], [h + 0.03, R * 0.05], [h + 0.03, 0.001]], 20, side);
  if (kind === 'square') { // only the outer tire is squared off; the rim stays round
    for (const [src, dst] of [[normal.tire, tire]] as const) for (const [m, t] of src.tris) for (let i = 0; i < t.length; i += 9) {
      const P = (k: number): V3 => { const [x, y, z] = [t[i + k], t[i + k + 1], t[i + k + 2]], r = Math.hypot(y, z) || 1, a = Math.max(Math.abs(y), Math.abs(z)) / r, f = lerp(1, Math.min(1.22, 0.87 / a), Math.max(0, Math.min(1, (r - rimR) / (R - rimR)))); return [x, y * f, z * f]; };
      dst.tri(m, P(0), P(3), P(6));
    }
    return { tire, rim: normal.rim };
  }
  if (kind === 'donut') {
    const rc = R * 0.655, q = R * 0.345, prof = (a: number, b: number, k: number, n: number): [number, number][] => Array.from({ length: n + 1 }, (_, i) => { const t = lerp(a, b, i / n); return [-h * k * Math.cos(t), rc + q * (k > 1 ? 1.03 : 1) * Math.sin(t)]; });
    tire.lathe('fun_dough', O, prof(0, Math.PI * 2, 1, 22), seg, side); tire.lathe('fun_pink', O, prof(Math.PI * 0.62, Math.PI * 1.3, 1.06, 12), seg, side);
    const cols: Mat[] = ['fun_white', 'fun_yellow', 'fun_blue', 'fun_green', 'fun_red'];
    for (let i = 0; i < 44; i++) { const t = Math.PI * lerp(0.76, 1.2, (i * 0.618) % 1), a = spin(i), x = -h * 1.09 * Math.cos(t), r = rc + q * 1.05 * Math.sin(t), b = i * 1.7, l = R * 0.045, c = pt(x, r, a); tire.tube(cols[i % 5], [add(c, [0, Math.cos(b), Math.sin(b)], -l), add(c, [0, Math.cos(b), Math.sin(b)], l)], R * 0.014, 6); }
    const spare = new Soup(); spare.lathe('rim', O, [[-h * 0.1, R * 0.33], [h * 0.1, R * 0.33], [h * 0.14, R * 0.08], [h * 0.14, 0.001]], 24, side);
    return { tire, rim: spare };
  }
  if (kind === 'pizza') {
    slab('fun_dough', 0.1, 'fun_yellow', 0.84);
    for (let i = 0; i < 11; i++) dot('fun_red', h * 0.97, R * (0.2 + 0.56 * Math.sqrt((i + 0.4) / 11)), spin(i), R * 0.105);
    for (let i = 0; i < 12; i++) dot('fun_green', h * 0.97, R * (0.15 + 0.6 * Math.sqrt((i + 0.5) / 12)), spin(i) + 1.1, R * 0.035, 0.018);
  }
  if (kind === 'melon') {
    slab('fun_green', 0.1, 'fun_white', 0.9); tire.lathe('fun_red', O, [[h * 0.97, R * 0.82], [h * 0.99, R * 0.81], [h * 0.99, 0.001]], seg, side);
    for (let i = 0; i < 22; i++) dot('fun_black', h * 0.99, R * (0.2 + 0.52 * Math.sqrt((i + 0.5) / 22)), spin(i), R * 0.03, 0.01);
  }
  if (kind === 'cookie') { slab('fun_dough', 0.2, 'fun_dough', 0.88); for (let i = 0; i < 20; i++) dot('fun_brown', h * 0.97, R * (0.14 + 0.68 * Math.sqrt((i + 0.5) / 20)), spin(i), R * (0.05 + 0.03 * ((i * 7) % 3)), 0.022); }
  if (kind === 'cheese') { slab('fun_yellow', 0.04, 'fun_yellow', 0.94); for (let i = 0; i < 15; i++) dot('fun_orange', h * 0.965, R * (0.18 + 0.65 * Math.sqrt((i + 0.5) / 15)), spin(i), R * (0.045 + 0.04 * ((i * 5) % 3)), 0.006); }
  return { tire, rim };
}
