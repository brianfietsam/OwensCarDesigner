import type { CarSpec } from '../model/spec';
import { add, lerp, Soup, type V3 } from './mesh';

/** Builds tyre, rim and brake at wheel centre c. side is +1 on the left of the car, -1 on the right. */
export function buildWheel(s: CarSpec, c: V3, R: number, w: number, side: 1 | -1, detail = 1): { tire: Soup; rim: Soup; brake: Soup } {
  const tire = new Soup(), rim = new Soup(), brake = new Soup();
  const seg = Math.round(72 * detail), rr = (s.rimSize * 0.0254) / 2, h = w / 2;
  const knob = s.tire === 'mud' ? 0.016 : s.tire === 'allterrain' ? 0.008 : 0;
  const side_ = (t: number) => lerp(rr, R, t), groove = (x: number): [number, number][] => (knob || s.tire === 'slick' ? [] : [[x - 0.0055, R], [x - 0.004, R - 0.006], [x + 0.004, R - 0.006], [x + 0.0055, R]]);
  // sidewall from the inside: bead, rim guard, bulge, a ridge where the lettering sits, shoulder; then the tread with its rain grooves
  const wall: [number, number][] = [[h * 0.82, rr - 0.004], [h * 0.95, rr + 0.004], [h * 0.965, side_(0.12)], [h * 0.95, side_(0.16)], [h * 0.985, side_(0.35)], [h, side_(0.52)], [h * 0.985, side_(0.66)], [h * 0.992, side_(0.68)], [h * 0.965, side_(0.8)], [h * 0.91, side_(0.92)], [h * 0.82, R - 0.003]];
  const flat = [-0.52, -0.18, 0.18, 0.52].flatMap((k) => groove(k * h));
  tire.lathe('tire', c, [...wall.map(([x, r]): [number, number] => [-x, r]), [-h * 0.7, R], ...(flat.length ? flat : [[-h * 0.3, R], [h * 0.3, R]] as [number, number][]), [h * 0.7, R], ...[...wall].reverse()], seg, side,
    knob ? (i, x, r) => (r > R * 0.93 && (i + (x > 0 ? 1 : 0)) % 2 ? r - knob : r) : s.tire === 'slick' ? undefined : (i, x, r) => (Math.abs(x) > h * 0.68 && r > side_(0.9) && i % 3 === 0 ? r - 0.0035 : r));

  const style = s.rim, lipX = h * 0.86, dish = style === 'dish' ? 0.09 : style === 'steel' || style === 'beadlock' ? 0.05 : 0.018;
  rim.lathe('rim', c, [[lipX - 0.004, rr + 0.006], [lipX + 0.004, rr], [lipX, rr - 0.012], [lipX - 0.02, rr - 0.02], [-h * 0.8, rr - 0.03]], seg, side);
  rim.lathe('rim', c, [[-h * 0.82, rr - 0.034], [-h * 0.82, rr + 0.004]], seg, side);
  const face = lipX - dish, hubX = face - (style === 'dish' ? 0 : 0.02), rt = rr - 0.016;
  const pt = (x: number, r: number, a: number): V3 => add(c, [x * side, Math.cos(a) * r, Math.sin(a) * r]);
  const spoke = (a: number, r0: number, r1: number, w0: number, w1: number, twist = 0, x0 = hubX, x1 = face - 0.004, mat: 'rim' | 'accent' = 'rim') => {
    const N = 4, rows: V3[][] = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N, r = lerp(r0, r1, t), hwid = lerp(w0, w1, t) / 2 / r, aa = a + twist * t, x = lerp(x0, x1, t) + 0.01 * Math.sin(Math.PI * t), d = 0.03;
      rows.push([pt(x - d, r, aa - hwid), pt(x - 0.005, r, aa - hwid), pt(x, r, aa - hwid * 0.6), pt(x, r, aa + hwid * 0.6), pt(x - 0.005, r, aa + hwid), pt(x - d, r, aa + hwid)]);
    }
    for (let i = 0; i < N; i++) for (let j = 0; j < 5; j++) {
      const [p, q, u, v] = [rows[i][j], rows[i + 1][j], rows[i + 1][j + 1], rows[i][j + 1]];
      if (side > 0) rim.quad(mat, p, q, u, v); else rim.quad(mat, p, v, u, q);
    }
  };
  const ring = (n: number, f: (a: number) => void) => { for (let i = 0; i < n; i++) f((i / n) * Math.PI * 2 + Math.PI / 2); };
  const hubR = 0.062;
  switch (style) {
    case 'split5': ring(5, (a) => { spoke(a - 0.13, hubR * 0.8, rt, 0.03, 0.026, -0.05); spoke(a + 0.13, hubR * 0.8, rt, 0.03, 0.026, 0.05); }); break;
    case 'six': ring(6, (a) => spoke(a, hubR * 0.8, rt, 0.055, 0.075)); break;
    case 'ten': ring(10, (a) => spoke(a, hubR * 0.8, rt, 0.026, 0.024)); break;
    case 'multi': ring(12, (a) => { spoke(a, hubR * 0.9, rt, 0.014, 0.012, 0.26); spoke(a, hubR * 0.9, rt, 0.014, 0.012, -0.26); }); break;
    case 'turbine': ring(16, (a) => spoke(a, hubR * 0.9, rt, 0.018, 0.034, 0.42)); break;
    case 'dish': ring(5, (a) => spoke(a, hubR * 0.8, rt, 0.06, 0.085)); break;
    case 'beadlock':
      ring(8, (a) => spoke(a, hubR * 0.8, rt, 0.04, 0.055));
      rim.lathe('black', c, [[lipX, rr + 0.02], [lipX + 0.016, rr + 0.016], [lipX + 0.016, rr - 0.018], [lipX, rr - 0.022]], seg, side);
      ring(16, (a) => rim.lathe('rim', pt(lipX + 0.016, rr, a), [[0, 0.007], [0.007, 0.006], [0.007, 0.0001]], 6, side));
      break;
    case 'steel':
      rim.lathe('rim', c, [[face, rt], [face - 0.02, rt * 0.86], [face + 0.005, rt * 0.62], [face - 0.012, rt * 0.4], [face - 0.012, 0.03]], seg, side);
      ring(8, (a) => rim.lathe('black', pt(face - 0.006, rt * 0.75, a), [[0, 0.022], [0.001, 0.0001]], 10, side));
      break;
    case 'aero':
      rim.lathe('rim', c, [[face, rt], [face + 0.006, rt * 0.8], [face + 0.004, rt * 0.45], [face, 0.03]], seg, side);
      ring(5, (a) => spoke(a, rt * 0.5, rt * 0.95, 0.02, 0.05, 0.12, face + 0.01, face + 0.008, 'accent'));
      break;
    default: ring(5, (a) => spoke(a, hubR * 0.8, rt, 0.062, 0.05)); break;
  }
  rim.lathe('rim', c, [[hubX - 0.06, hubR], [hubX + 0.002, hubR], [hubX + 0.008, hubR * 0.9], [hubX + 0.006, 0.034]], 28, side);
  rim.lathe('black', c, [[hubX + 0.004, 0.034], [hubX + 0.016, 0.03], [hubX + 0.018, 0.0001]], 20, side);
  ring(5, (a) => rim.lathe('disc', pt(hubX + 0.006, 0.047, a + 0.3), [[0, 0.008], [0.01, 0.007], [0.01, 0.0001]], 6, side));

  // vented, drilled disc on its hub, with the caliper clamped over the front edge
  const dr = rr * 0.8, dx = -h * 0.1, face2 = dx + 0.014;
  brake.lathe('disc', c, [[dx - 0.014, dr * 0.5], [dx - 0.014, dr], [dx - 0.005, dr], [dx - 0.005, dr - 0.006], [dx + 0.005, dr - 0.006], [dx + 0.005, dr], [face2, dr], [face2, dr * 0.52], [face2 + 0.02, dr * 0.48], [face2 + 0.02, 0.03]], 48, side);
  const holes = Math.round(30 * detail);
  for (let i = 0; i < holes; i++) { const a = (i / holes) * Math.PI * 2; brake.lathe('black', pt(face2 + 0.0006, dr * (0.66 + 0.1 * (i % 3)), a), [[0, 0.0042], [0.0002, 0.0001]], 6, side); }
  const r0 = dr * 0.66, r1 = dr * 1.045, rows: V3[][] = [], N = 10;
  for (let i = 0; i <= N; i++) {
    const a = Math.PI * (0.34 - 0.4 * (i / N)), e = i === 0 || i === N ? 0.8 : 1, q = (x: number, r: number) => pt(dx + x * e, lerp((r0 + r1) / 2, r, e), a);
    rows.push([q(-0.03, r0), q(-0.03, r1), q(0.03, r1), q(0.042, r1 - 0.014), q(0.044, lerp(r0, r1, 0.45)), q(0.036, r0)]);
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < 6; j++) { const k = (j + 1) % 6; if (side < 0) brake.quad('caliper', rows[i][j], rows[i + 1][j], rows[i + 1][k], rows[i][k]); else brake.quad('caliper', rows[i][j], rows[i][k], rows[i + 1][k], rows[i + 1][j]); }
  for (const [r, s2] of [[rows[0], -side], [rows[N], side]] as const) for (let j = 1; j < 5; j++) if (s2 > 0) brake.tri('caliper', r[0], r[j], r[j + 1]); else brake.tri('caliper', r[0], r[j + 1], r[j]);
  return { tire, rim, brake };
}
