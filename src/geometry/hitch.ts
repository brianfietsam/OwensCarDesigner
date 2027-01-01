import { HITCH_Z } from '../model/trailers';
import { Soup, type V3 } from './mesh';
import type { Shape } from './shape';

/** Where a tow hitch bolts on and where its ball ends up, in the finished car's frame. The ball is always at the same height, however tall the car. */
export function hitchPoints(sh: Shape): { ball: V3; frame: V3 } {
  const z = sh.zb(sh.L), at = [0, 0.3, 0.6, 1].map((t) => sh.place(sh.warp([0, sh.L, z + (sh.zs(sh.L) - z) * t])));
  const back = Math.max(...at.map((p) => p[1]));
  return { frame: [at[0][0], back, at[0][2]], ball: [at[0][0], back + 0.2, HITCH_Z] };
}

export function hitch(sh: Shape): { soup: Soup; ball: V3 } {
  const g = new Soup(), { ball, frame: [x, y, z] } = hitchPoints(sh), shank = HITCH_Z - 0.055, zf = z - 0.005, plate = y + 0.06;
  g.box('black', [x, y - 0.14, zf], [0.075, 0.42, 0.07]); // receiver tube under the floor
  g.box('black', [x, y - 0.3, zf], [0.8, 0.07, 0.06]);
  const top = Math.max(zf, shank) + 0.045, low = Math.min(zf, shank) - 0.045;
  g.box('black', [x, plate, (top + low) / 2], [0.07, 0.05, top - low]); // drop or rise, to reach the ball's height
  if (top - low > 0.6) for (const q of [-1, 1]) g.tube('black', [[x + q * 0.35, y - 0.3, zf], [x, plate, shank]], 0.026, 8);
  g.box('black', [x, (plate + ball[1]) / 2 + 0.02, shank], [0.06, ball[1] - plate + 0.06, 0.03]);
  g.tube('exhaust', [[x, ball[1], shank], [x, ball[1], HITCH_Z - 0.01]], 0.012, 10);
  const N = 8, ring = (i: number): V3[] => { const a = -Math.PI / 2 + (i / N) * Math.PI; return Array.from({ length: 16 }, (_, k): V3 => { const b = (k / 16) * Math.PI * 2, r = 0.027 * Math.cos(a); return [x + Math.cos(b) * r, ball[1] + Math.sin(b) * r, HITCH_Z + 0.027 * Math.sin(a)]; }); };
  for (let i = 0; i < N; i++) { const a = ring(i), b = ring(i + 1); for (let k = 0; k < 16; k++) { const n = (k + 1) % 16; g.quad('exhaust', a[k], a[n], b[n], b[k]); } }
  return { soup: g, ball };
}
