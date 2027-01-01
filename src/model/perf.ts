import { wheelRadius } from '../geometry/crazy';
import { crazyOf, GRIPS, HEFTS } from './crazy';
import { presetById } from './presets';
import { BRAKES, byId, ENGINES, GEARBOXES, TIRES, type Engine } from './options';
import type { CarSpec } from './spec';
import type { TrailerDef } from './trailers';

const AIR = 1.2, G = 9.81;

/** Torque in Nm at each rpm point, after the power tune. */
export function torqueCurve(e: Engine, tune: number): [number, number][] {
  return e.curve.map(([r, t]) => [Math.round(r * e.redline), +(t * e.torque * tune).toFixed(1)]);
}
function torqueAt(curve: [number, number][], rpm: number): number {
  for (let i = 1; i < curve.length; i++) {
    if (rpm <= curve[i][0]) {
      const [r0, t0] = curve[i - 1], [r1, t1] = curve[i];
      return t0 + ((t1 - t0) * (rpm - r0)) / (r1 - r0);
    }
  }
  return 0;
}

export interface Perf { hp: number; nm: number; mass: number; zero60: number; top: number; quarter: number; limited: 'power' | 'gearing' }

/** A trailer weighs its frame and whatever it carries. */
export const cargoOf = (s: CarSpec): NonNullable<TrailerDef['cargo']> | null => (s.cargo && presetById(s.body).trailer?.cargo) || null;

export function massOf(s: CarSpec): number {
  if (presetById(s.body).trailer) return Math.round(Math.max(260, presetById(s.body).mass * s.length * s.width * (0.5 + 0.5 * s.height) * s.weight) + (cargoOf(s)?.mass ?? 0));
  const p = presetById(s.body), e = byId(ENGINES, s.engine);
  const size = s.length * s.width * (0.5 + 0.5 * s.height);
  const battery = e.kind === 'electric' ? 320 : 0;
  const shell = (p.mass - byId(ENGINES, p.engine).mass - (byId(ENGINES, p.engine).kind === 'electric' ? 220 : 0)) * size * s.weight * byId(HEFTS, crazyOf(s).heft).k;
  // Below this the soft body has too little mass per node to stay stable in the game.
  return Math.round(Math.max(420, crazyOf(s).on ? Math.min(shell, 16000) : shell) + e.mass + battery + (s.drive === 'awd' ? 60 : 0));
}

export const tireRadius = (s: CarSpec): number => {
  const p = presetById(s.body);
  return Math.max(p.R * s.tireSize, (s.rimSize * 0.0254) / 2 + 0.05);
};

/** Radius of the wheels that drive the car. */
export const drivenRadius = (s: CarSpec): number => wheelRadius(tireRadius(s), s.drive === 'fwd' ? crazyOf(s).front : crazyOf(s).rear);
/** Torque multiplier. Crazy power stops at 12,000 Nm, about what a real dragster makes. */
export const tuneOf = (s: CarSpec): number => { const t = s.tune * crazyOf(s).power; return crazyOf(s).on ? Math.max(s.tune, Math.min(t, 12000 / byId(ENGINES, s.engine).torque)) : t; };

/** EVs spin far faster, so the same slider maps to a taller reduction. */
export const axleRatio = (s: CarSpec): number => s.finalDrive * (byId(ENGINES, s.engine).kind === 'electric' ? 2.5 : 1);

export function performance(s: CarSpec): Perf {
  if (presetById(s.body).trailer) return { hp: 0, nm: 0, mass: massOf(s), zero60: NaN, top: 0, quarter: NaN, limited: 'power' };
  const p = presetById(s.body), e = byId(ENGINES, s.engine), g = byId(GEARBOXES, s.gearbox), tire = byId(TIRES, s.tire);
  const mass = massOf(s), R = drivenRadius(s), curve = torqueCurve(e, tuneOf(s)), fd = axleRatio(s);
  let hp = 0;
  for (let r = 0; r <= e.redline; r += 100) hp = Math.max(hp, (torqueAt(curve, r) * r) / 7121);
  const area = p.W * s.width * p.H * s.height * 0.84;
  const drag = 0.5 * AIR * p.cd * area;
  const driven = s.drive === 'awd' ? 1 : s.drive === 'rwd' ? 0.6 : 0.5;
  const grip = tire.mu * byId(GRIPS, crazyOf(s).grip).k * driven * mass * G;
  let v = 0, t = 0, x = 0, gear = 0, hold = 0, zero60 = NaN, quarter = NaN;
  const dt = 0.01, toRpm = 60 / (2 * Math.PI * R);
  while (t < 90) {
    let rpm = v * toRpm * g.ratios[gear] * fd;
    if (rpm > e.redline * 0.97 && gear < g.ratios.length - 1) { gear++; hold = g.shift; rpm = v * toRpm * g.ratios[gear] * fd; }
    const launch = e.kind === 'electric' ? rpm : Math.max(rpm, e.redline * 0.35);
    const drive = hold > 0 || rpm >= e.redline ? 0 : Math.min(grip, (torqueAt(curve, launch) * g.ratios[gear] * fd * 0.87) / R);
    hold -= dt;
    const a = (drive - drag * v * v - 0.013 * mass * G) / mass;
    v = Math.max(0, v + a * dt); x += v * dt; t += dt;
    if (Number.isNaN(zero60) && v >= 26.82) zero60 = t;
    if (Number.isNaN(quarter) && x >= 402.3) quarter = t;
    if (t > 8 && a > 0 && a < 0.004 && hold <= 0) break;
  }
  const geared = (e.redline / (toRpm * g.ratios[g.ratios.length - 1] * fd));
  return { hp: Math.round(hp), nm: Math.round(e.torque * tuneOf(s)), mass, zero60, top: v * 2.23694, quarter, limited: v > geared * 0.97 ? 'gearing' : 'power' };
}

export const brakeTorque = (s: CarSpec): { f: number; r: number } => {
  const need = 1.25 * massOf(s) * G * tireRadius(s) * byId(BRAKES, s.brakes).k, base = tireRadius(s), c = crazyOf(s);
  return { f: Math.round((need * 0.62) / 2 * 1.35 * (wheelRadius(base, c.front) / base)), r: Math.round((need * 0.38) / 2 * 1.2 * (wheelRadius(base, c.rear) / base)) };
};
