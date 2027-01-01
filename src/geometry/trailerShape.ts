import { presetById } from '../model/presets';
import { cargoOf, tireRadius } from '../model/perf';
import type { CarSpec } from '../model/spec';
import type { TrailerDef } from '../model/trailers';
import { clamp, curve, smooth, type V3 } from './mesh';

/** The analytic shape of a trailer, shared by its mesh and its physics. y runs back from the coupler, z up from the ground. */
export interface TrailerShape {
  id: string; def: TrailerDef;
  L: number; W: number; /** start of the deck */ T: number;
  R: number; tw: number; track: number;
  /** axle positions */ axles: number[];
  /** half the width of the deck */ hb: number;
  deck: (y: number) => number;
  /** half width and height of whatever stands on the deck */ hw: (y: number) => number; top: (y: number) => number;
  /** whether anything stands on it at all */ tall: boolean;
  /** closed on top, by a roof or by its load */ roofed: boolean;
  place: (v: V3) => V3;
}

/** Share of the weight that should rest on the ball. Much less and a trailer starts to sway at speed. */
const TONGUE = 0.11;

export function trailerShape(s: CarSpec): TrailerShape {
  const p = presetById(s.body), def = p.trailer!, id = p.id, T = def.tongue, L = T + (p.L - T) * s.length, W = p.W * s.width, R = tireRadius(s), tw = p.tw * s.tireWidth;
  // A deck over the wheels has to rise by the whole tire, unless the walls are cut out around them.
  const over = !def.out && def.deck > 2 * p.R, lift = s.ride + (R - p.R) * (over ? 2 : 1), hb = def.out ? W / 2 - tw - 0.08 : W / 2, load = cargoOf(s);
  // Low floors stay off the ground however small the wheels are.
  const z0 = Math.max(over ? 2 * R + 0.12 : 0.3, def.deck + lift), ramp = def.ramp, deck = (y: number) => (ramp && y > L - ramp.len ? z0 + (ramp.z - z0) * ((y - L + ramp.len) / ramp.len) : z0);
  const gap = 2 * R + 0.1, span = gap * (def.axles - 1), flat = ramp ? ramp.len * 0.45 : 0, middle = (T + L - flat) / 2;
  const mid = clamp(middle / (1 - TONGUE), T + R + span / 2 + 0.1, L - R - span / 2 - 0.1), axles = Array.from({ length: def.axles }, (_, i) => mid - span / 2 + gap * i);
  const wall = Math.max(load?.h ?? 0, def.wall * s.height), zt = z0 + wall, u = (y: number) => clamp((y - T) / (L - T), 0, 1);
  const tear = curve([[0, 0.3], [0.06, 0.62], [0.16, 0.88], [0.32, 1], [0.5, 0.96], [0.75, 0.72], [0.92, 0.42], [1, 0.26]]);
  const top = (y: number) => id === 'teardrop' ? z0 + wall * tear(u(y)) : id === 'caravan' ? zt - 0.75 * (1 - smooth(-0.35, 0.8, y - T)) - 0.3 * smooth(-0.6, 0.25, y - L) : id === 'horsebox' ? zt - 0.8 * (1 - smooth(-0.3, 0.9, y - T)) : zt;
  const nose = id === 'enclosed' ? 0.85 : id === 'horsebox' ? 0.6 : id === 'boat' && load ? 2.6 : 0;
  const hw = (y: number) => (nose && y < T + nose ? hb * (id === 'boat' ? 0.15 + 0.85 * Math.sin(((y - T) / nose) * (Math.PI / 2)) : 0.3 + 0.7 * Math.min(1, ((y - T) / nose) ** 0.8)) : hb);
  return { id, def, L, W, T, R, tw, track: W - tw - (def.out ? 0.02 : 0.05), axles, hb, deck, hw, top, tall: wall > 0.25, roofed: !!def.roofed || (!!load && load.h > 0.5), place: ([x, y, z]) => [x, y - L / 2, z] };
}
