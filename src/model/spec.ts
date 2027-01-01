import { PRESETS, presetById, type BodyPreset } from './presets';
import { calm, crazyName, randomCrazy, sanitizeCrazy, type Crazy } from './crazy';
import * as O from './options';

export interface Paint { color: string; finish: string }
export interface CarSpec {
  v: 1;
  name: string;
  body: string;
  /** The ready-made version this car started from. */
  variant: string;
  /** Multipliers on the body style's own size. */
  length: number; width: number; height: number; wheelbase: number;
  paint: Paint; roof: Paint; accent: Paint;
  twoTone: boolean;
  stripes: string;
  trimFinish: string; grille: string; lights: string; tail: string; spoiler: string; hood: string; exhaust: string; topper: string;
  skirts: boolean; flares: boolean; rack: boolean; bullbar: boolean; lightbar: boolean; spare: boolean;
  /** A tow ball on a car. */ hitch: boolean;
  /** On a trailer, whether it comes with its load. */ cargo: boolean;
  tint: number;
  rim: string; rimColor: string; rimSize: number; tireSize: number; tireWidth: number; tire: string; caliper: string;
  engine: string; tune: number; drive: 'fwd' | 'rwd' | 'awd'; gearbox: string; finalDrive: number;
  ride: number; stiffness: number; brakes: string; abs: boolean; weight: number;
  crazy: Crazy;
}

export const LIMITS = {
  length: [0.85, 1.2], width: [0.9, 1.15], height: [0.85, 1.2], wheelbase: [0.9, 1.15],
  tint: [0, 1], rimSize: [14, 24], tireSize: [0.85, 1.35], tireWidth: [0.8, 1.35],
  tune: [0.5, 3], finalDrive: [2.4, 7], ride: [-0.08, 0.3], stiffness: [0.5, 2.2], weight: [0.7, 1.4],
} as const;

export function fromPreset(p: BodyPreset): CarSpec {
  const k = p.looks;
  return {
    v: 1, name: p.name, body: p.id, variant: 'standard',
    length: 1, width: 1, height: 1, wheelbase: 1,
    paint: { color: '#c8102e', finish: 'gloss' },
    roof: { color: '#0c0d0e', finish: 'gloss' },
    accent: { color: '#f2f3f2', finish: 'gloss' },
    twoTone: false,
    stripes: k.stripes ?? 'none',
    trimFinish: k.trimFinish ?? 'black', grille: k.grille ?? 'wide', lights: k.lights ?? 'angular', tail: k.tail ?? 'slim',
    spoiler: k.spoiler ?? 'none', hood: k.hood ?? 'plain', exhaust: 'dual', topper: 'none',
    skirts: !!k.skirts, flares: !!k.flares, rack: !!k.rack, bullbar: !!k.bullbar, lightbar: !!k.lightbar, spare: !!k.spare, hitch: false, cargo: !!p.trailer?.cargo?.on,
    tint: 0.45,
    rim: k.rim ?? 'five', rimColor: '#b4b8bc', rimSize: p.rim, tireSize: 1, tireWidth: 1, tire: k.tire ?? 'street', caliper: '#c8102e',
    engine: p.engine, tune: 1, drive: p.drive, gearbox: p.gearbox, finalDrive: +Math.min(6.6, Math.max(3.6, 3.6 * (p.R / 0.35) * (p.mass > 2800 ? 1.25 : 1))).toFixed(2),
    ride: 0, stiffness: 1, brakes: 'std', abs: true, weight: 1, crazy: calm(),
  };
}

/** Electric motors have one gear; combustion engines need several. */
export function reconcile(s: CarSpec): CarSpec {
  const ev = O.byId(O.ENGINES, s.engine).kind === 'electric';
  if (ev && s.gearbox !== 'ev') return { ...s, gearbox: 'ev' };
  if (!ev && s.gearbox === 'ev') return { ...s, gearbox: 'auto8' };
  return s;
}

const isHex = (c: unknown): c is string => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c);

/** Anything from a link or saved storage goes through here, so bad values can never reach the geometry or the mod. */
export function sanitize(raw: unknown): CarSpec {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const base = fromPreset(presetById(String(r.body)));
  const out = base as unknown as Record<string, unknown>;
  for (const [k, [lo, hi]] of Object.entries(LIMITS)) {
    const n = Number(r[k]);
    if (r[k] != null && Number.isFinite(n)) out[k] = Math.min(hi, Math.max(lo, n));
  }
  const pick = (k: string, list: O.Option[]) => { if (list.some((o) => o.id === r[k])) out[k] = r[k]; };
  pick('stripes', O.STRIPES); pick('trimFinish', O.TRIM_FINISHES); pick('grille', O.GRILLES); pick('lights', O.LIGHTS);
  pick('tail', O.TAILS); pick('spoiler', O.SPOILERS); pick('hood', O.HOODS); pick('exhaust', O.EXHAUSTS); pick('topper', O.TOPPERS);
  pick('rim', O.RIMS); pick('tire', O.TIRES); pick('engine', O.ENGINES); pick('drive', O.DRIVES); pick('gearbox', O.GEARBOXES); pick('brakes', O.BRAKES);
  for (const k of ['twoTone', 'skirts', 'flares', 'rack', 'bullbar', 'lightbar', 'spare', 'abs', 'hitch', 'cargo']) if (typeof r[k] === 'boolean') out[k] = r[k];
  for (const k of ['rimColor', 'caliper']) if (isHex(r[k])) out[k] = r[k];
  for (const k of ['paint', 'roof', 'accent']) {
    const p = r[k] as Paint | undefined;
    if (p && isHex(p.color) && O.FINISHES.some((f) => f.id === p.finish)) out[k] = { color: p.color, finish: p.finish };
  }
  if (typeof r.variant === 'string' && /^[a-z0-9]{1,16}$/.test(r.variant)) out.variant = r.variant;
  if (typeof r.name === 'string' && r.name.trim()) out.name = r.name.trim().slice(0, 32);
  base.crazy = sanitizeCrazy(r.crazy);
  return reconcile(base);
}

const ADJ = ['Turbo', 'Midnight', 'Thunder', 'Rocket', 'Shadow', 'Blaze', 'Nitro', 'Cosmic', 'Savage', 'Electric', 'Golden', 'Ghost'];
const NOUN = ['Falcon', 'Viking', 'Comet', 'Panther', 'Bandit', 'Hornet', 'Mammoth', 'Cobalt', 'Wolf', 'Raptor', 'Bolt', 'Badger'];

export function randomSpec(rnd: () => number = Math.random): CarSpec {
  const any = <T>(a: readonly T[]): T => a[Math.floor(rnd() * a.length)];
  const span = (lo: number, hi: number) => lo + rnd() * (hi - lo);
  const s = fromPreset(any(PRESETS));
  const color = () => any(O.COLORS)[1];
  s.name = `${any(ADJ)} ${any(NOUN)}`;
  s.paint = { color: color(), finish: any(['gloss', 'gloss', 'metallic', 'metallic', 'satin', 'matte', 'chrome']) };
  s.roof = { color: any(['#0c0d0e', '#f2f3f2', color()]), finish: 'gloss' };
  do s.accent = { color: color(), finish: 'gloss' }; while (s.accent.color === s.paint.color);
  s.twoTone = rnd() < 0.35;
  s.stripes = rnd() < 0.45 ? any(O.STRIPES).id : 'none';
  s.length = span(0.94, 1.08); s.width = span(0.97, 1.07); s.height = span(0.93, 1.07);
  s.trimFinish = any(O.TRIM_FINISHES).id; s.grille = any(O.GRILLES).id; s.lights = any(O.LIGHTS).id; s.tail = any(O.TAILS).id;
  s.spoiler = any(O.SPOILERS).id; s.hood = any(O.HOODS).id; s.exhaust = any(O.EXHAUSTS).id;
  s.rim = any(O.RIMS).id; s.rimColor = any(['#b4b8bc', '#0c0d0e', '#4a4f55', '#b8862f', '#f2f3f2', color()]); s.caliper = color();
  s.tireSize = span(0.97, 1.1); s.tint = rnd();
  s.engine = any(O.ENGINES).id; s.gearbox = any(O.GEARBOXES.slice(0, 4)).id; s.drive = any(['fwd', 'rwd', 'awd'] as const);
  s.tune = span(0.9, 1.7); s.stiffness = span(0.8, 1.6); s.ride = span(-0.04, 0.06);
  return reconcile(s);
}

/** Keep the car, change everything silly about it. */
export const goCrazy = (s: CarSpec, rnd: () => number = Math.random): CarSpec => ({ ...s, name: crazyName(rnd), crazy: randomCrazy(rnd) });

export const encode = (s: CarSpec): string => {
  const bytes = new TextEncoder().encode(JSON.stringify(s));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
export const decode = (t: string): CarSpec | null => {
  try {
    const bin = atob(t.replace(/-/g, '+').replace(/_/g, '/'));
    return sanitize(JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)))));
  } catch { return null; }
};
