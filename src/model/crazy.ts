import type { Option } from './options';

/** Everything crazy mode adds. It sits beside the sensible settings, so switching it off gives the normal car back. */
export interface Crazy {
  on: boolean;
  bend: string; bendAmt: number;
  /** Multipliers on the car's own size: cabin length between the wheels, width, height above the axles, and the cabin alone. */
  long: number; fat: number; tall: number; head: number;
  front: number; rear: number; /** wheel size per axle */
  wheel: string; skin: string;
  stuff: string[]; stuffSize: number;
  made: string; grip: string; steer: string; heft: string;
  bouncy: boolean; boost: boolean;
  power: number;
}

export const CRAZY_LIMITS = {
  bendAmt: [0.1, 1], long: [0.4, 3.5], fat: [0.65, 1.8], tall: [0.6, 2], head: [0.6, 2], front: [0.5, 2.6], rear: [0.5, 2.6], stuffSize: [0.5, 2], power: [1, 10],
} as const;

export const BENDS: Option[] = [
  { id: 'none', name: 'Straight' }, { id: 'banana', name: 'Banana' }, { id: 'camel', name: 'Camel' }, { id: 'snake', name: 'Snake' },
  { id: 'bumpy', name: 'Bumpy' }, { id: 'balloon', name: 'Balloon' }, { id: 'wedge', name: 'Doorstop' },
];
export const WHEELS: Option[] = [
  { id: 'normal', name: 'Normal' }, { id: 'donut', name: 'Donuts' }, { id: 'pizza', name: 'Pizzas' }, { id: 'melon', name: 'Watermelons' },
  { id: 'cookie', name: 'Cookies' }, { id: 'cheese', name: 'Cheese' }, { id: 'square', name: 'Square' },
];
export const SKINS: Option[] = [
  { id: 'none', name: 'Normal paint' }, { id: 'rainbow', name: 'Rainbow' }, { id: 'dots', name: 'Polka dots' }, { id: 'cow', name: 'Cow' }, { id: 'zebra', name: 'Zebra' },
  { id: 'tiger', name: 'Tiger' }, { id: 'lava', name: 'Lava' }, { id: 'candy', name: 'Candy cane' }, { id: 'galaxy', name: 'Galaxy' }, { id: 'camo', name: 'Pink camo' },
];
export const STUFF: Option[] = [
  { id: 'eyes', name: 'Googly eyes' }, { id: 'duck', name: 'Rubber duck' }, { id: 'stache', name: 'Mustache' }, { id: 'teeth', name: 'Monster teeth' },
  { id: 'horn', name: 'Unicorn horn' }, { id: 'ears', name: 'Bunny ears' }, { id: 'hat', name: 'Top hat' }, { id: 'prop', name: 'Propeller hat' },
  { id: 'fin', name: 'Shark fin' }, { id: 'wings', name: 'Angel wings' }, { id: 'rockets', name: 'Rockets' }, { id: 'key', name: 'Wind-up key' }, { id: 'pigtail', name: 'Pig tail' },
];
export const MADE: Option[] = [
  { id: 'metal', name: 'Metal' }, { id: 'jelly', name: 'Jelly' }, { id: 'tough', name: 'Unbreakable' }, { id: 'cookie', name: 'Cookie' },
];
export const GRIPS: (Option & { k: number })[] = [
  { id: 'normal', name: 'Normal', k: 1 }, { id: 'ice', name: 'Ice skates', k: 0.22 }, { id: 'glue', name: 'Super glue', k: 2.6 },
];
/** How far each axle turns for a right-hand turn of the wheel, as a share of normal front steering. */
export const STEERS: (Option & { f: number; r: number })[] = [
  { id: 'normal', name: 'Normal', f: 1, r: 0 }, { id: 'backwards', name: 'Backwards', f: -1, r: 0 }, { id: 'forklift', name: 'Forklift', f: 0, r: -0.8 },
  { id: 'crab', name: 'Crab', f: 1, r: 0.8 }, { id: 'spin', name: 'Extra twisty', f: 1, r: -0.8 },
];
export const HEFTS: (Option & { k: number })[] = [
  { id: 'normal', name: 'Normal', k: 1 }, { id: 'feather', name: 'Feather', k: 0.55 }, { id: 'elephant', name: 'Elephant', k: 3.5 },
];

export const CALM: Readonly<Crazy> = Object.freeze({
  on: false, bend: 'none', bendAmt: 0.6, long: 1, fat: 1, tall: 1, head: 1, front: 1, rear: 1, wheel: 'normal', skin: 'none', stuff: [] as string[], stuffSize: 1,
  made: 'metal', grip: 'normal', steer: 'normal', heft: 'normal', bouncy: false, boost: false, power: 1,
});
export const calm = (): Crazy => ({ ...CALM, stuff: [] });
/** What the car should actually use: all the normal values unless crazy mode is on. */
export const crazyOf = (s: { crazy: Crazy }): Readonly<Crazy> => (s.crazy.on ? s.crazy : CALM);

export function sanitizeCrazy(raw: unknown): Crazy {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>, out = calm(), o = out as unknown as Record<string, unknown>;
  for (const k of ['on', 'bouncy', 'boost']) if (typeof r[k] === 'boolean') o[k] = r[k];
  for (const [k, [lo, hi]] of Object.entries(CRAZY_LIMITS)) { const n = Number(r[k]); if (r[k] != null && Number.isFinite(n)) o[k] = Math.min(hi, Math.max(lo, n)); }
  for (const [k, list] of Object.entries({ bend: BENDS, wheel: WHEELS, skin: SKINS, made: MADE, grip: GRIPS, steer: STEERS, heft: HEFTS })) if (list.some((x) => x.id === r[k])) o[k] = r[k];
  if (Array.isArray(r.stuff)) out.stuff = STUFF.map((x) => x.id).filter((id) => (r.stuff as unknown[]).includes(id));
  return out;
}

/** A random pile of silliness. Each idea turns up often enough to be funny and rarely enough to keep the car readable. */
export function randomCrazy(rnd: () => number = Math.random): Crazy {
  const any = <T>(a: readonly T[]): T => a[Math.floor(rnd() * a.length)], maybe = (p: number) => rnd() < p, span = (lo: number, hi: number) => lo + rnd() * (hi - lo);
  const c = { ...calm(), on: true }, rest = (l: Option[]) => any(l.slice(1)).id;
  if (maybe(0.55)) { c.bend = rest(BENDS); c.bendAmt = span(0.4, 1); }
  if (maybe(0.4)) c.long = maybe(0.5) ? span(0.45, 0.7) : span(1.6, 2.8);
  if (maybe(0.3)) c.fat = maybe(0.3) ? span(0.7, 0.85) : span(1.2, 1.7);
  if (maybe(0.3)) c.tall = maybe(0.3) ? span(0.65, 0.8) : span(1.3, 1.9);
  if (maybe(0.35)) c.head = maybe(0.3) ? span(0.6, 0.75) : span(1.35, 1.9);
  if (maybe(0.6)) { c.front = span(0.6, 2); c.rear = maybe(0.3) ? c.front : span(0.6, 2.4); }
  if (maybe(0.6)) c.wheel = rest(WHEELS);
  if (maybe(0.7)) c.skin = rest(SKINS);
  const want = new Set(Array.from({ length: 1 + Math.floor(rnd() * 4) }, () => any(STUFF).id));
  c.stuff = STUFF.map((x) => x.id).filter((id) => want.has(id)); c.stuffSize = span(0.8, 1.6);
  if (maybe(0.4)) c.made = rest(MADE);
  if (maybe(0.25)) c.grip = rest(GRIPS);
  if (maybe(0.3)) c.steer = rest(STEERS);
  if (maybe(0.2)) c.heft = rest(HEFTS);
  c.bouncy = maybe(0.4); c.boost = true; if (maybe(0.5)) c.power = Math.round(span(1.5, 8) * 10) / 10;
  return c;
}
const ADJ = ['Wobbly', 'Soggy', 'Sneezy', 'Bonkers', 'Cheesy', 'Grumpy', 'Wiggly', 'Turbo', 'Stinky', 'Dizzy', 'Jiggly', 'Zonked'];
const NOUN = ['Pickle', 'Waffle', 'Noodle', 'Banana', 'Potato', 'Goblin', 'Burrito', 'Walrus', 'Muffin', 'Nugget', 'Yeti', 'Llama'];
export const crazyName = (rnd: () => number = Math.random): string => `${ADJ[Math.floor(rnd() * ADJ.length)]} ${NOUN[Math.floor(rnd() * NOUN.length)]}`;

/* ---------- crazy paint ---------- */
type RGB = [number, number, number];
const hash = (a: number, b: number) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
/** Value noise that wraps every n cells, so the pattern has no seams when it repeats. */
function noise(u: number, v: number, n: number): number {
  const x = u * n, y = v * n, i = Math.floor(x), j = Math.floor(y), f = (t: number) => t * t * (3 - 2 * t), a = f(x - i), b = f(y - j), h = (p: number, q: number) => hash((p + n) % n, (q + n) % n + n * 17);
  return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b;
}
const hsl = (h: number, s: number, l: number): RGB => { const f = (n: number) => { const k = (n + h * 12) % 12; return Math.round(255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); }; return [f(0), f(8), f(4)]; };
const mod = (x: number) => x - Math.floor(x);
const PATTERN: Record<string, (u: number, v: number) => RGB> = {
  rainbow: (u) => hsl(u, 0.95, 0.55),
  dots: (u, v) => { const r = Math.floor(v * 8), x = mod(u * 8 + (r % 2) / 2) - 0.5, y = mod(v * 8) - 0.5; return Math.hypot(x, y) < 0.3 ? hsl(hash(Math.floor(u * 8 + (r % 2) / 2) % 8, r), 0.9, 0.55) : [250, 248, 240]; },
  cow: (u, v) => (noise(u, v, 6) * 0.75 + noise(u, v, 14) * 0.25 > 0.55 ? [28, 24, 24] : [248, 245, 238]),
  zebra: (u, v) => (Math.sin(Math.PI * 2 * (u * 9 + noise(u, v, 4) * 1.6)) > 0 ? [22, 22, 24] : [246, 246, 244]),
  tiger: (u, v) => (Math.sin(Math.PI * 2 * (u * 8 + noise(u, v, 5) * 1.8)) + noise(u, v, 9) > 1.15 ? [26, 18, 14] : [244, 130, 20]),
  lava: (u, v) => { const k = Math.abs(noise(u, v, 7) * 0.7 + noise(u, v, 15) * 0.3 - 0.5) * 9; return k < 0.45 ? [255, 214, 60] : k < 1 ? [248, 84, 14] : [44, 20, 18]; },
  candy: (u, v) => (mod(u * 5 + v * 5) < 0.5 ? [222, 18, 42] : [252, 250, 248]),
  galaxy: (u, v) => { const n = noise(u, v, 4), m = noise(u, v, 10), star = hash(Math.floor(u * 128), Math.floor(v * 128)) > 0.992; return star ? [255, 255, 255] : [Math.round(24 + 150 * n * m), Math.round(14 + 40 * m), Math.round(60 + 150 * n)]; },
  camo: (u, v) => { const n = noise(u, v, 5) * 0.7 + noise(u, v, 12) * 0.3; return n > 0.6 ? [150, 20, 90] : n > 0.47 ? [255, 120, 190] : n > 0.36 ? [255, 190, 220] : [214, 50, 130]; },
};
export const SKIN_SIZE = 256;
/** RGBA pixels of a pattern that tiles in both directions. */
export function skinPixels(id: string): Uint8Array {
  const n = SKIN_SIZE, out = new Uint8Array(n * n * 4), f = PATTERN[id];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) out.set([...(f ? f(x / n, y / n) : [255, 255, 255]), 255], (y * n + x) * 4);
  return out;
}

/** Fixed colors for the toys: color, metallic, roughness, and glow where it has one. */
export const FUN = {
  fun_white: ['#fbfaf6', 0, 0.3], fun_black: ['#111114', 0, 0.2], fun_yellow: ['#ffd21e', 0, 0.3], fun_orange: ['#ff7a12', 0, 0.35], fun_pink: ['#ff8fc0', 0, 0.3], fun_red: ['#e0202c', 0, 0.3],
  fun_blue: ['#1f8bff', 0, 0.3], fun_green: ['#2f9e3c', 0, 0.45], fun_brown: ['#5a3216', 0, 0.6], fun_dough: ['#d9a05b', 0, 0.7], fun_gold: ['#f0b93a', 1, 0.2], fun_grey: ['#6f7f8c', 0, 0.45], fun_flame: ['#ff9a1f', 0, 0.5, 6000],
} as const satisfies Record<string, readonly [string, number, number, number?]>;
export type FunMat = keyof typeof FUN;
