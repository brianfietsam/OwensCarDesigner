import { crazyOf } from '../model/crazy';
import type { CarSpec } from '../model/spec';
import { clamp, lerp, smooth, type V3 } from './mesh';
import type { Shape } from './shape';

/** One axle in the finished car's frame. */
export interface Axle { R: number; tw: number; track: number; x: number; y: number; /** wheel scale against the sensible car */ k: number; kw: number }
export const wheelRadius = (base: number, k: number): number => (k === 1 ? base : clamp(base * k, 0.17, 1.15));

/**
 * Where every point of the drawn car ends up. The mesh and the physics skeleton both go through here, which is why a bent car also drives bent.
 * Input is the drawing frame (y from the nose, z from the ground of the sensible car); output is BeamNG's frame.
 */
export function crazyPlace(s: CarSpec, sh: Omit<Shape, 'place' | 'axles'>): Pick<Shape, 'place' | 'axles'> {
  const c = crazyOf(s), { p, L, W, yF, yR, y0, cab, archR } = sh;
  if (!c.on) {
    const a = (y: number): Axle => ({ R: sh.R, tw: sh.tw, track: sh.track, x: 0, y: y - y0, k: 1, kw: 1 });
    return { place: ([x, y, z]) => [x, y - y0, z + sh.lift], axles: { F: a(yF), R: a(yR) } };
  }
  // Only the middle stretches, so the wheel arches stay round.
  const m0 = yF + archR + 0.05, m1 = Math.max(m0 + 0.2, yR - archR - 0.05), span = m1 - m0, long = Math.min(c.long, Math.max(1, 1 + (11 - L) / span));
  const sy = (y: number) => (y <= m0 ? y : y >= m1 ? y + span * (long - 1) : m0 + (y - m0) * long);
  const len = L + span * (long - 1), yf = sy(yF), yr = sy(yR), mid = (yf + yr) / 2, U = (y: number) => (y - len / 2) / (len / 2);
  const A = c.bend === 'none' ? 0 : c.bendAmt, is = (b: string) => c.bend === b;
  const puff = (y: number) => (is('balloon') ? A * Math.sqrt(Math.max(0, 1 - Math.min(1, Math.abs(U(y))) ** 2)) : 0);
  const shiftX = (y: number) => (is('snake') ? A * Math.min(0.9, len * 0.12) * Math.sin(U(y) * Math.PI * 1.5) : 0);
  const wide = (y: number) => c.fat * (1 + 0.45 * puff(y));
  const rise = (y: number) => {
    const u = U(y), k = A * Math.min(1, len / 5);
    return is('banana') ? k * 0.85 * u * u : is('camel') ? k * 0.75 * (1 - u * u) : is('bumpy') ? k * 0.14 * Math.sin(u * Math.PI * 4) : 0;
  };
  // The body keeps its height over each axle, so the suspension always lines up with its mounts.
  const RF = wheelRadius(sh.R, c.front), RR = wheelRadius(sh.R, c.rear), tilt = (y: number) => (y - yf) / (yr - yf);
  const ground = (y: number) => s.ride + lerp(RF, RR, tilt(y)) - p.R + rise(y) - lerp(rise(yf), rise(yr), tilt(y));
  const pivot = Math.max(p.R, sh.sill), belt = sh.zs((cab.fb + cab.rb) / 2), cy = (cab.fb + cab.rb) / 2, half = (cab.rb - cab.fb) / 2;
  let low = 9;
  for (let i = 0; i <= 40; i++) low = Math.min(low, sh.sill + ground((i / 40) * len));
  const up = clamp(Math.min(0.1, sh.sill) - low, 0, 0.5);

  const place = ([x, y, z]: V3): V3 => {
    if (c.head !== 1) {
      const w = smooth(0, 0.22, z - belt) * (1 - smooth(half * 0.95, half * 1.25, Math.abs(y - cy))), k = c.head - 1;
      if (z > belt) z = belt + (z - belt) * (1 + k * w);
      x *= 1 + k * 0.85 * w; y = cy + (y - cy) * (1 + k * 0.4 * w);
    }
    const Y = sy(y), q = puff(Y);
    let h = z > pivot ? pivot + (z - pivot) * c.tall * (1 + 0.55 * q) : z;
    if (is('wedge') && z > pivot) h = pivot + (h - pivot) * lerp(1 - 0.6 * A, 1 + 0.9 * A, clamp(Y / len, 0, 1));
    return [x * wide(Y) + shiftX(Y), Y - mid, Math.max(0.05, h + ground(Y) + up)];
  };
  const axle = (y: number, mult: number): Axle => {
    const R = wheelRadius(sh.R, mult), k = R / sh.R, kw = clamp(Math.sqrt(k), 0.75, 1.5), tw = sh.tw * kw, base = sh.track * wide(y) + (sh.tw - tw);
    // Wheels too big for the arches stand outside the bodywork, monster-truck style.
    const out = W * wide(y) + tw + 0.05;
    return { R, tw, k, kw, x: shiftX(y), y: y - mid, track: Math.max(base, lerp(base, out, clamp((R - archR) / 0.12, 0, 1))) };
  };
  return { place, axles: { F: axle(yf, c.front), R: axle(yr, c.rear) } };
}
