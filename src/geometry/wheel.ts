import type { CarSpec } from '../model/spec';
import { add, lerp, Soup, type V3 } from './mesh';

/** Builds tyre, rim and brake at wheel centre c. side is +1 on the left of the car, -1 on the right. */
export function buildWheel(s: CarSpec, c: V3, R: number, w: number, side: 1 | -1, detail = 1): { tire: Soup; rim: Soup; brake: Soup } {
  const tire = new Soup(), rim = new Soup(), brake = new Soup();
  const seg = Math.round(56 * detail), rr = (s.rimSize * 0.0254) / 2, h = w / 2;
  const knob = s.tire === 'mud' ? 0.016 : s.tire === 'allterrain' ? 0.008 : 0;
  tire.lathe('tire', c, [
    [-h * 0.82, rr - 0.004], [-h * 0.97, lerp(rr, R, 0.3)], [-h, lerp(rr, R, 0.6)], [-h * 0.93, lerp(rr, R, 0.88)], [-h * 0.8, R - 0.004],
    [-h * 0.3, R], [h * 0.3, R], [h * 0.8, R - 0.004], [h * 0.93, lerp(rr, R, 0.88)], [h, lerp(rr, R, 0.6)], [h * 0.97, lerp(rr, R, 0.3)], [h * 0.82, rr - 0.004],
  ], seg, side, knob ? (i, x, r) => (r > R * 0.93 && (i + (x > 0 ? 1 : 0)) % 2 ? r - knob : r) : undefined);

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

  const dr = rr * 0.8, dx = -h * 0.1;
  brake.lathe('disc', c, [[dx - 0.014, 0.05], [dx - 0.014, dr], [dx + 0.014, dr], [dx + 0.014, 0.05]], 40, side);
  const cal: V3[] = [];
  for (let i = 0; i <= 6; i++) cal.push(pt(dx, dr * 0.86, Math.PI * (0.82 + 0.06 * i) - Math.PI));
  brake.tube('caliper', cal, 0.036, 8);
  return { tire, rim, brake };
}
