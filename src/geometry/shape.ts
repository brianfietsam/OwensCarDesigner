import { presetById, type BodyPreset, type Curve } from '../model/presets';
import { tireRadius } from '../model/perf';
import type { CarSpec } from '../model/spec';
import { crazyPlace, type Axle } from './crazy';
import { clamp, curve, lerp, smooth, type V3 } from './mesh';

/** The analytic shape of a car: the preview mesh and the physics skeleton are both sampled from this. */
export interface Shape {
  p: BodyPreset;
  L: number; W: number; H: number; wb: number;
  yF: number; yR: number; /** axle positions from the nose */
  y0: number; /** shift that puts mid-wheelbase at y = 0 */
  lift: number; /** how far the body sits above its drawn height */
  R: number; tw: number; track: number; archR: number; archZ: number;
  sill: number;
  fy: (f: number) => number;
  hw: (y: number) => number;
  zs: (y: number) => number;
  zt: (y: number) => number;
  zb: (y: number) => number;
  topZ: (x: number, y: number) => number;
  sideX: (y: number, z: number) => number;
  warp: (v: V3) => V3;
  cab: { fb: number; ft: number; rt: number; rb: number; zF: number; zR: number };
  tub: { y0: number; y1: number; z: number; wall: number };
  /** Drawing frame to BeamNG frame, including any crazy-mode bending. */
  place: (v: V3) => V3;
  axles: Record<'F' | 'R', Axle>;
}

export function shapeOf(s: CarSpec): Shape {
  const p = presetById(s.body);
  const W = p.W * s.width, wb = p.wb * s.wheelbase * s.length;
  const fo = p.fo * s.length, ro = (p.L - p.wb - p.fo) * s.length, L = fo + wb + ro;
  const yF = fo, yR = fo + wb;
  const fy = (f: number) => {
    const y = f * p.L;
    if (y <= p.fo) return (y / p.fo) * fo;
    if (y <= p.fo + p.wb) return fo + ((y - p.fo) / p.wb) * wb;
    return yR + ((y - p.fo - p.wb) / (p.L - p.fo - p.wb)) * ro;
  };
  const sill = p.sill, hz = (z: number) => sill + (z - sill) * s.height;
  const remap = (c: Curve) => curve(c.map(([f, z]) => [fy(f), hz(z)]));
  const zt0 = remap(p.top), zs0 = remap(p.shoulder);
  const H = hz(p.H);
  const hw = (y: number) => {
    const end = Math.min(fy(0.2), 1), a = 1 - smooth(0, end, y), b = smooth(L - end, L, y);
    return (W / 2) * (1 - p.taperF * a * a - p.taperR * b * b);
  };
  const zb = (y: number) => sill + 0.05 * (1 - smooth(0, 0.35, y)) + 0.09 * smooth(L - 0.5, L, y);
  const R = tireRadius(s), tw = p.tw * s.tireWidth;
  const archZ = p.R, archR = Math.max(p.R + 0.045, R + 0.035) + (s.flares ? 0.02 : 0);
  const sideX = (y: number, z: number) => {
    const h = clamp((z - sill) / (zs0(y) - sill), 0, 1);
    const k = h < 0.5 ? lerp(0.945, 1, Math.sin((h / 0.5) * (Math.PI / 2))) : h < 0.74 ? lerp(1, 0.988, (h - 0.5) / 0.24) : lerp(0.988, 0.94, (h - 0.74) / 0.26);
    return hw(y) * k;
  };
  const topZ = (x: number, y: number) => {
    const xs = hw(y) * 0.94, zs = zs0(y), zt = zt0(y), xe = xs - 0.07, ze = Math.min(zs + 0.03, Math.max(zt, zs + 0.012));
    const ax = Math.abs(x);
    if (ax >= xs) return zs;
    if (ax >= xe) { const t = (xs - ax) / 0.07; return zs + (ze - zs) * Math.sqrt(1 - (1 - t) ** 2); }
    return ze + (zt - ze) * (1 - (ax / xe) ** 2.4);
  };
  const fall = Math.max(0.3, yF - archR - 0.02), fallR = Math.max(0.3, L - yR - archR - 0.02);
  const zmid = (sill + zs0(0)) / 2;
  const warp = ([x, y, z]: V3): V3 => {
    const a = 1 - smooth(0, fall, y), b = smooth(L - fallR, L, y), q = (Math.abs(x) / (W / 2)) ** 2.4;
    const sf = Math.min(p.sweepF, fall * 0.55), sr = Math.min(p.sweepR, fallR * 0.55);
    return [x, y + a * (sf * q + p.lean * (z - zmid) * 0.5) - b * (sr * q + 0.06 * (z - zmid)), z];
  };
  const c = p.cab;
  const cab = { fb: fy(c.fb), ft: fy(c.ft), rt: fy(c.rt), rb: fy(c.rb), zF: H, zR: sill + (H - sill) * (c.zR ?? 1) };
  const tub = { y0: cab.fb + 0.3, y1: Math.max(cab.rb - (c.open ? 0.02 : 0.24), cab.fb + 0.9), z: sill + 0.14, wall: 0.13 };
  const shape = {
    p, L, W, H, wb, yF, yR, y0: (yF + yR) / 2, lift: s.ride + (R - p.R), R, tw, track: W - tw - 0.05 + (s.flares ? 0.05 : 0) + (p.wide ?? 0), archR, archZ, sill,
    fy, hw, zs: zs0, zt: zt0, zb, topZ, sideX, warp, cab, tub,
  };
  return { ...shape, ...crazyPlace(s, shape) };
}
