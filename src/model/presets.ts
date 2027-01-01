import { TRAILER_ROWS, type TrailerDef } from './trailers';

/** Body styles. Distances are metres; `f` values are fractions of overall length from the nose. */
export type Curve = [number, number][];

export type Group = 'Sports' | 'Everyday' | 'Classic' | 'Trucks' | 'Off-road' | 'Work' | 'Racing' | 'Trailers';
export const GROUPS: Group[] = ['Sports', 'Everyday', 'Classic', 'Trucks', 'Off-road', 'Work', 'Racing', 'Trailers'];

export interface BodyPreset {
  id: string;
  name: string;
  blurb: string;
  /** Which original body this one is built from. Door layout, bumpers and suspension tuning follow it. */
  kind: string;
  group: Group;
  doors: 2 | 4;
  L: number; W: number; H: number;
  wb: number; /** wheelbase */
  fo: number; /** front overhang */
  R: number; /** tyre radius */
  rim: number; /** inches */
  tw: number; /** tyre width, m */
  sill: number; /** underside height */
  top: Curve; /** centreline height of hood, belt and deck */
  shoulder: Curve; /** height where the flank turns into the top */
  cab: {
    fb: number; ft: number; rt: number; rb: number; /** windscreen base/top, rear glass top/base */
    zR?: number; /** roof height at the rear as a fraction of H */
    inset: number; /** how far the roof leans in from the belt */
    pillars: number[]; /** B/C pillar positions along the side glass */
    solidFrom?: number; /** side glass becomes sheet metal after this point */
    open?: boolean;
  };
  bed?: [number, number];
  /** Closed load box behind the cab: start, end (fractions of length) and roof height. */
  box?: { f0: number; f1: number; z: number; windows?: boolean };
  trailer?: TrailerDef; /** towed: no engine, no cabin, and its own geometry */
  cage?: boolean; /** tube frame over an open cabin */
  mid?: boolean; /** engine behind the seats */
  wide?: number; /** how far the wheels stand outside the bodywork, m */
  taperF: number; taperR: number; /** plan-view narrowing at the ends */
  sweepF: number; sweepR: number; /** how far the corners wrap back */
  lean: number; /** nose rake, + leans back at the top */
  noseR: number;
  flare: number;
  mass: number; cd: number; rows: number;
  looks: Partial<{
    grille: string; lights: string; tail: string; spoiler: string; trimFinish: string; rim: string; tire: string;
    flares: boolean; hood: string; stripes: string; rack: boolean; bullbar: boolean; lightbar: boolean; spare: boolean; skirts: boolean;
  }>;
  engine: string; drive: 'fwd' | 'rwd' | 'awd'; gearbox: string;
}

type Seed = Omit<BodyPreset, 'kind' | 'group' | 'doors'>;
const SEEDS: Seed[] = [
  {
    id: 'supercar', name: 'Supercar', blurb: 'Low, wide, mid-engined',
    L: 4.52, W: 2.0, H: 1.16, wb: 2.68, fo: 1.0, R: 0.345, rim: 20, tw: 0.29, sill: 0.13,
    top: [[0, 0.5], [0.08, 0.6], [0.2, 0.71], [0.28, 0.78], [0.45, 0.82], [0.62, 0.88], [0.8, 0.92], [0.93, 0.9], [1, 0.84]],
    shoulder: [[0, 0.47], [0.1, 0.62], [0.22, 0.75], [0.36, 0.7], [0.55, 0.74], [0.76, 0.86], [0.92, 0.84], [1, 0.8]],
    cab: { fb: 0.25, ft: 0.44, rt: 0.58, rb: 0.86, zR: 0.985, inset: 0.27, pillars: [], solidFrom: 0.72 },
    taperF: 0.1, taperR: 0.05, sweepF: 0.3, sweepR: 0.12, lean: 0.35, noseR: 0.09, flare: 0.035,
    mass: 1420, cd: 0.33, rows: 1,
    looks: { grille: 'none', lights: 'slim', tail: 'bar', spoiler: 'lip', trimFinish: 'black', rim: 'split5', tire: 'sport', skirts: true },
    engine: 'v10', drive: 'rwd', gearbox: 'seq7',
  },
  {
    id: 'coupe', name: 'Sports coupe', blurb: 'Long hood, fast roofline',
    L: 4.46, W: 1.87, H: 1.29, wb: 2.6, fo: 0.9, R: 0.33, rim: 19, tw: 0.26, sill: 0.15,
    top: [[0, 0.6], [0.06, 0.69], [0.18, 0.81], [0.34, 0.9], [0.55, 0.91], [0.8, 0.95], [0.94, 0.94], [1, 0.89]],
    shoulder: [[0, 0.56], [0.08, 0.68], [0.2, 0.81], [0.35, 0.83], [0.55, 0.84], [0.78, 0.92], [0.94, 0.89], [1, 0.84]],
    cab: { fb: 0.33, ft: 0.49, rt: 0.62, rb: 0.9, zR: 0.98, inset: 0.23, pillars: [0.62] },
    taperF: 0.1, taperR: 0.08, sweepF: 0.25, sweepR: 0.16, lean: 0.15, noseR: 0.1, flare: 0.03,
    mass: 1390, cd: 0.3, rows: 1,
    looks: { grille: 'wide', lights: 'angular', tail: 'slim', spoiler: 'duck', trimFinish: 'black', rim: 'ten', tire: 'sport', skirts: true },
    engine: 'i6t', drive: 'rwd', gearbox: 'man6',
  },
  {
    id: 'muscle', name: 'Muscle car', blurb: 'Big V8, square shoulders',
    L: 4.86, W: 1.95, H: 1.37, wb: 2.84, fo: 0.95, R: 0.35, rim: 18, tw: 0.28, sill: 0.19,
    top: [[0, 0.78], [0.05, 0.84], [0.18, 0.93], [0.36, 0.98], [0.55, 0.97], [0.8, 1.01], [0.95, 1.0], [1, 0.95]],
    shoulder: [[0, 0.76], [0.06, 0.83], [0.2, 0.9], [0.4, 0.88], [0.6, 0.9], [0.76, 0.96], [0.95, 0.95], [1, 0.91]],
    cab: { fb: 0.37, ft: 0.48, rt: 0.63, rb: 0.84, zR: 0.985, inset: 0.19, pillars: [0.64] },
    taperF: 0.05, taperR: 0.05, sweepF: 0.1, sweepR: 0.08, lean: -0.12, noseR: 0.07, flare: 0.025,
    mass: 1690, cd: 0.37, rows: 1,
    looks: { grille: 'full', lights: 'round', tail: 'block', spoiler: 'duck', trimFinish: 'chrome', rim: 'five', tire: 'street', hood: 'scoop', stripes: 'dual' },
    engine: 'v8', drive: 'rwd', gearbox: 'man6',
  },
  {
    id: 'sedan', name: 'Sedan', blurb: 'Four doors, real trunk',
    L: 4.72, W: 1.84, H: 1.44, wb: 2.84, fo: 0.87, R: 0.33, rim: 18, tw: 0.235, sill: 0.17,
    top: [[0, 0.68], [0.05, 0.77], [0.16, 0.88], [0.3, 0.98], [0.5, 0.97], [0.8, 1.03], [0.95, 1.04], [1, 0.98]],
    shoulder: [[0, 0.65], [0.07, 0.76], [0.2, 0.87], [0.35, 0.89], [0.6, 0.92], [0.8, 0.98], [0.95, 0.98], [1, 0.93]],
    cab: { fb: 0.28, ft: 0.43, rt: 0.68, rb: 0.87, zR: 0.985, inset: 0.19, pillars: [0.44, 0.82] },
    taperF: 0.09, taperR: 0.07, sweepF: 0.22, sweepR: 0.14, lean: 0.08, noseR: 0.09, flare: 0.012,
    mass: 1540, cd: 0.27, rows: 2,
    looks: { grille: 'bars', lights: 'angular', tail: 'slim', spoiler: 'none', trimFinish: 'chrome', rim: 'multi', tire: 'street' },
    engine: 'i4t', drive: 'awd', gearbox: 'auto8',
  },
  {
    id: 'hatch', name: 'Hot hatch', blurb: 'Small, light, cheeky',
    L: 4.12, W: 1.8, H: 1.45, wb: 2.56, fo: 0.8, R: 0.315, rim: 17, tw: 0.225, sill: 0.16,
    top: [[0, 0.7], [0.06, 0.8], [0.17, 0.92], [0.28, 0.99], [0.5, 0.97], [0.8, 1.0], [0.95, 1.0], [1, 0.97]],
    shoulder: [[0, 0.67], [0.08, 0.79], [0.2, 0.89], [0.35, 0.9], [0.6, 0.93], [0.85, 0.97], [1, 0.93]],
    cab: { fb: 0.25, ft: 0.42, rt: 0.84, rb: 0.965, zR: 0.965, inset: 0.17, pillars: [0.5, 0.86] },
    taperF: 0.09, taperR: 0.06, sweepF: 0.22, sweepR: 0.12, lean: 0.1, noseR: 0.09, flare: 0.02,
    mass: 1210, cd: 0.32, rows: 2,
    looks: { grille: 'wide', lights: 'block', tail: 'vertical', spoiler: 'roof', trimFinish: 'black', rim: 'ten', tire: 'sport', skirts: true },
    engine: 'i4t', drive: 'fwd', gearbox: 'man6',
  },
  {
    id: 'roadster', name: 'Roadster', blurb: 'No roof, no worries',
    L: 3.95, W: 1.74, H: 1.22, wb: 2.32, fo: 0.78, R: 0.305, rim: 17, tw: 0.215, sill: 0.14,
    top: [[0, 0.57], [0.06, 0.67], [0.18, 0.79], [0.35, 0.87], [0.6, 0.86], [0.8, 0.89], [0.94, 0.87], [1, 0.81]],
    shoulder: [[0, 0.54], [0.08, 0.66], [0.2, 0.79], [0.38, 0.8], [0.6, 0.81], [0.8, 0.86], [0.94, 0.82], [1, 0.77]],
    cab: { fb: 0.35, ft: 0.48, rt: 0.62, rb: 0.76, inset: 0.15, pillars: [], open: true },
    taperF: 0.13, taperR: 0.12, sweepF: 0.26, sweepR: 0.2, lean: 0.12, noseR: 0.11, flare: 0.022,
    mass: 1020, cd: 0.36, rows: 1,
    looks: { grille: 'wide', lights: 'slim', tail: 'round', spoiler: 'none', trimFinish: 'black', rim: 'multi', tire: 'sport' },
    engine: 'i4', drive: 'rwd', gearbox: 'man6',
  },
  {
    id: 'suv', name: 'SUV', blurb: 'Tall, roomy, all weather',
    L: 4.72, W: 1.94, H: 1.72, wb: 2.84, fo: 0.88, R: 0.375, rim: 20, tw: 0.255, sill: 0.25,
    top: [[0, 0.9], [0.05, 1.0], [0.15, 1.08], [0.27, 1.14], [0.5, 1.12], [0.85, 1.15], [1, 1.12]],
    shoulder: [[0, 0.87], [0.06, 0.97], [0.18, 1.03], [0.35, 1.04], [0.6, 1.06], [0.85, 1.1], [1, 1.07]],
    cab: { fb: 0.25, ft: 0.39, rt: 0.88, rb: 0.975, zR: 0.975, inset: 0.17, pillars: [0.4, 0.72] },
    taperF: 0.07, taperR: 0.05, sweepF: 0.17, sweepR: 0.1, lean: 0.03, noseR: 0.09, flare: 0.022,
    mass: 1880, cd: 0.34, rows: 2,
    looks: { grille: 'full', lights: 'slim', tail: 'bar', spoiler: 'roof', trimFinish: 'chrome', rim: 'split5', tire: 'street', rack: true },
    engine: 'v6', drive: 'awd', gearbox: 'auto8',
  },
  {
    id: 'pickup', name: 'Pickup', blurb: 'Crew cab, open bed',
    L: 5.72, W: 2.02, H: 1.88, wb: 3.62, fo: 0.95, R: 0.41, rim: 18, tw: 0.275, sill: 0.38,
    top: [[0, 1.08], [0.04, 1.17], [0.12, 1.23], [0.24, 1.27], [0.45, 1.24], [0.64, 1.25], [1, 1.25]],
    shoulder: [[0, 1.05], [0.05, 1.14], [0.15, 1.18], [0.3, 1.18], [0.6, 1.2], [1, 1.21]],
    cab: { fb: 0.225, ft: 0.32, rt: 0.585, rb: 0.62, zR: 0.985, inset: 0.16, pillars: [0.5] },
    bed: [0.655, 0.975],
    taperF: 0.05, taperR: 0.015, sweepF: 0.14, sweepR: 0.02, lean: 0, noseR: 0.08, flare: 0.03,
    mass: 2250, cd: 0.42, rows: 2,
    looks: { grille: 'full', lights: 'block', tail: 'vertical', spoiler: 'none', trimFinish: 'chrome', rim: 'six', tire: 'allterrain', flares: true },
    engine: 'v8', drive: 'awd', gearbox: 'auto8',
  },
  {
    id: 'offroad', name: 'Off-roader', blurb: 'Boxy, lifted, unstoppable',
    L: 4.28, W: 1.9, H: 1.88, wb: 2.6, fo: 0.72, R: 0.43, rim: 17, tw: 0.29, sill: 0.46,
    top: [[0, 1.14], [0.05, 1.2], [0.2, 1.24], [0.33, 1.26], [0.6, 1.24], [1, 1.24]],
    shoulder: [[0, 1.12], [0.06, 1.18], [0.2, 1.21], [0.5, 1.2], [1, 1.2]],
    cab: { fb: 0.33, ft: 0.385, rt: 0.955, rb: 0.985, zR: 0.99, inset: 0.09, pillars: [0.36, 0.68] },
    taperF: 0.03, taperR: 0.01, sweepF: 0.04, sweepR: 0.02, lean: 0, noseR: 0.05, flare: 0.045,
    mass: 1980, cd: 0.48, rows: 2,
    looks: { grille: 'slots', lights: 'round', tail: 'block', spoiler: 'none', trimFinish: 'black', rim: 'beadlock', tire: 'mud', flares: true, bullbar: true, lightbar: true, spare: true, rack: true },
    engine: 'i6d', drive: 'awd', gearbox: 'auto8',
  },
  {
    id: 'wagon', name: 'Wagon', blurb: 'Fast, with room for the dog',
    L: 4.8, W: 1.87, H: 1.45, wb: 2.88, fo: 0.88, R: 0.34, rim: 19, tw: 0.255, sill: 0.16,
    top: [[0, 0.68], [0.05, 0.77], [0.16, 0.88], [0.28, 0.97], [0.5, 0.96], [0.85, 1.0], [1, 0.97]],
    shoulder: [[0, 0.65], [0.07, 0.76], [0.2, 0.87], [0.35, 0.88], [0.6, 0.91], [0.85, 0.95], [1, 0.92]],
    cab: { fb: 0.27, ft: 0.42, rt: 0.87, rb: 0.975, zR: 0.96, inset: 0.19, pillars: [0.38, 0.7] },
    taperF: 0.09, taperR: 0.06, sweepF: 0.22, sweepR: 0.12, lean: 0.08, noseR: 0.09, flare: 0.022,
    mass: 1680, cd: 0.29, rows: 2,
    looks: { grille: 'wide', lights: 'angular', tail: 'bar', spoiler: 'roof', trimFinish: 'black', rim: 'split5', tire: 'sport', rack: true, skirts: true },
    engine: 'v8tt', drive: 'awd', gearbox: 'auto8',
  },
  {
    id: 'van', name: 'Van', blurb: 'One box, endless space',
    L: 5.0, W: 1.96, H: 1.98, wb: 3.1, fo: 0.9, R: 0.345, rim: 16, tw: 0.225, sill: 0.23,
    top: [[0, 0.86], [0.05, 0.98], [0.13, 1.1], [0.25, 1.15], [0.6, 1.14], [1, 1.14]],
    shoulder: [[0, 0.83], [0.06, 0.95], [0.15, 1.05], [0.3, 1.08], [0.6, 1.1], [1, 1.1]],
    cab: { fb: 0.12, ft: 0.29, rt: 0.955, rb: 0.99, zR: 1, inset: 0.12, pillars: [0.24, 0.6], solidFrom: 0.27 },
    taperF: 0.08, taperR: 0.01, sweepF: 0.2, sweepR: 0.03, lean: 0.05, noseR: 0.09, flare: 0.01,
    mass: 1950, cd: 0.36, rows: 1,
    looks: { grille: 'bars', lights: 'block', tail: 'vertical', spoiler: 'none', trimFinish: 'black', rim: 'steel', tire: 'street' },
    engine: 'i4d', drive: 'fwd', gearbox: 'man6',
  },
  {
    id: 'micro', name: 'City car', blurb: 'Parks anywhere',
    L: 3.3, W: 1.58, H: 1.52, wb: 2.2, fo: 0.56, R: 0.28, rim: 15, tw: 0.175, sill: 0.17,
    top: [[0, 0.72], [0.06, 0.84], [0.15, 0.95], [0.25, 1.0], [0.6, 0.98], [1, 0.96]],
    shoulder: [[0, 0.69], [0.08, 0.82], [0.2, 0.9], [0.5, 0.92], [1, 0.92]],
    cab: { fb: 0.19, ft: 0.38, rt: 0.9, rb: 0.975, zR: 0.985, inset: 0.15, pillars: [0.54] },
    taperF: 0.11, taperR: 0.07, sweepF: 0.17, sweepR: 0.1, lean: 0.06, noseR: 0.1, flare: 0.012,
    mass: 860, cd: 0.35, rows: 2,
    looks: { grille: 'none', lights: 'round', tail: 'round', spoiler: 'none', trimFinish: 'chrome', rim: 'five', tire: 'street' },
    engine: 'ev1', drive: 'fwd', gearbox: 'ev',
  },
];

const GROUP_OF: Record<string, Group> = {
  supercar: 'Sports', coupe: 'Sports', roadster: 'Sports', muscle: 'Classic', sedan: 'Everyday', hatch: 'Everyday', wagon: 'Everyday', micro: 'Everyday', suv: 'Everyday', pickup: 'Trucks', offroad: 'Off-road', van: 'Work',
};
const FOUR_DOOR = new Set(['sedan', 'suv', 'pickup', 'offroad', 'wagon']);
const ORIGINALS: BodyPreset[] = SEEDS.map((p) => ({ ...p, kind: p.id, group: GROUP_OF[p.id], doors: FOUR_DOOR.has(p.id) ? 4 : 2, mid: p.id === 'supercar' }));

type Change = Partial<Omit<BodyPreset, 'cab' | 'looks' | 'id' | 'name' | 'blurb' | 'group'>> & {
  cab?: Partial<BodyPreset['cab']>; looks?: BodyPreset['looks'];
  /** Stretches the lower body's height above the sill: 1.1 is a taller, heavier flank. */
  belt?: number;
};
/** A new body style, described as what differs from an existing one. */
function style(group: Group, id: string, name: string, blurb: string, from: string, c: Change): BodyPreset {
  const b = ORIGINALS.find((p) => p.id === from)!, { belt = 1, cab, looks, ...rest } = c, sill = c.sill ?? b.sill;
  const raise = (q: Curve): Curve => q.map(([f, z]) => [f, sill + (z - b.sill) * belt]);
  return { ...b, top: raise(b.top), shoulder: raise(b.shoulder), ...rest, id, name, blurb, group, sill, cab: { ...b.cab, ...cab }, looks: { ...b.looks, ...looks } };
}

const BOXY: Curve = [[0, 0.8], [0.04, 0.86], [0.2, 0.92], [0.36, 0.95], [0.6, 0.94], [0.85, 0.97], [1, 0.94]];
const BOXY_S: Curve = [[0, 0.78], [0.05, 0.84], [0.2, 0.88], [0.4, 0.89], [0.7, 0.9], [0.9, 0.92], [1, 0.9]];

const MORE: BodyPreset[] = [
  // ---- sports ----
  style('Sports', 'hypercar', 'Hypercar', 'Wild, wider, four-figure power', 'supercar', { L: 4.7, W: 2.07, H: 1.1, wb: 2.75, R: 0.345, rim: 21, tw: 0.32, sill: 0.11, belt: 1.02, cab: { fb: 0.24, ft: 0.43, rt: 0.55, rb: 0.9, inset: 0.3 }, sweepF: 0.38, sweepR: 0.18, lean: 0.5, flare: 0.05, mass: 1480, looks: { spoiler: 'wing', lights: 'slim', grille: 'wide', hood: 'vents', rim: 'turbine' }, engine: 'w16', drive: 'awd' }),
  style('Sports', 'gt', 'Grand tourer', 'Crosses countries before lunch', 'coupe', { L: 4.82, W: 1.96, H: 1.33, wb: 2.82, fo: 0.92, R: 0.35, rim: 20, belt: 1.04, cab: { fb: 0.37, ft: 0.51, rt: 0.64, rb: 0.91 }, mass: 1740, looks: { grille: 'full', lights: 'angular', trimFinish: 'chrome', spoiler: 'none', rim: 'multi', skirts: false }, engine: 'v12', gearbox: 'auto8' }),
  style('Sports', 'convertible', 'Convertible', 'Four seats, no lid', 'coupe', { L: 4.6, H: 1.34, wb: 2.68, rows: 2, cab: { fb: 0.33, ft: 0.46, rt: 0.68, rb: 0.82, inset: 0.15, pillars: [], open: true }, mass: 1590, looks: { spoiler: 'none', grille: 'bars', trimFinish: 'chrome', rim: 'split5' }, engine: 'i6t', gearbox: 'auto8' }),
  style('Sports', 'shooting', 'Shooting brake', 'Sports car with a boot', 'coupe', { L: 4.55, cab: { fb: 0.34, ft: 0.49, rt: 0.84, rb: 0.965, zR: 0.94, pillars: [0.5] }, mass: 1480, rows: 2, looks: { spoiler: 'roof', tail: 'bar' }, engine: 'v8tt' }),
  style('Sports', 'fastback', 'Four-door coupe', 'Sleek, with room in the back', 'sedan', { L: 4.95, W: 1.93, H: 1.4, wb: 2.95, R: 0.35, rim: 20, tw: 0.27, cab: { fb: 0.29, ft: 0.44, rt: 0.64, rb: 0.92, inset: 0.22, pillars: [0.4, 0.74] }, mass: 1820, looks: { spoiler: 'lip', trimFinish: 'black', tail: 'bar', grille: 'wide', rim: 'split5', tire: 'sport' }, engine: 'v8tt' }),
  style('Sports', 'kart', 'Track toy', 'Barely there, huge fun', 'roadster', { L: 3.6, W: 1.7, H: 1.08, wb: 2.3, fo: 0.66, sill: 0.11, belt: 0.9, cage: true, cab: { fb: 0.34, ft: 0.43, rt: 0.6, rb: 0.72 }, mass: 620, flare: 0.05, looks: { lights: 'round', spoiler: 'wing', grille: 'wide', tire: 'slick', rim: 'ten' }, engine: 'i4', gearbox: 'seq7' }),
  // ---- everyday ----
  style('Everyday', 'compact', 'Compact sedan', 'The sensible one', 'sedan', { L: 4.35, W: 1.76, H: 1.45, wb: 2.62, fo: 0.82, R: 0.31, rim: 16, tw: 0.2, mass: 1240, looks: { grille: 'wide', trimFinish: 'black', rim: 'five' }, engine: 'i4', drive: 'fwd' }),
  style('Everyday', 'luxury', 'Luxury sedan', 'Long, quiet, important', 'sedan', { L: 5.25, W: 1.94, H: 1.49, wb: 3.2, fo: 0.9, R: 0.36, rim: 20, tw: 0.255, belt: 1.05, cab: { fb: 0.29, ft: 0.42, rt: 0.69, rb: 0.865 }, mass: 2060, looks: { grille: 'full', lights: 'block', tail: 'bar', rim: 'multi' }, engine: 'v8tt' }),
  style('Everyday', 'limo', 'Limousine', 'Needs two parking spots', 'sedan', { L: 7.6, W: 1.92, H: 1.5, wb: 5.6, fo: 0.92, R: 0.35, rim: 18, belt: 1.04, rows: 5, cab: { fb: 0.18, ft: 0.27, rt: 0.81, rb: 0.915, pillars: [0.2, 0.4, 0.6, 0.8] }, mass: 2850, looks: { grille: 'full', lights: 'block' }, engine: 'v8', drive: 'rwd' }),
  style('Everyday', 'crossover', 'Crossover', 'Half hatch, half SUV', 'hatch', { L: 4.35, W: 1.84, H: 1.6, wb: 2.66, sill: 0.21, R: 0.345, rim: 18, belt: 1.06, doors: 4, cab: { pillars: [0.44, 0.8] }, mass: 1480, looks: { lights: 'slim', tail: 'slim', rack: true, skirts: false, tire: 'street', flares: true }, engine: 'i4t', drive: 'awd', gearbox: 'auto8' }),
  style('Everyday', 'minivan', 'Minivan', 'Seats everyone you know', 'van', { L: 5.1, W: 1.98, H: 1.76, wb: 3.06, fo: 0.95, sill: 0.17, belt: 0.95, rows: 3, doors: 4, cab: { fb: 0.17, ft: 0.34, rt: 0.9, rb: 0.975, zR: 0.97, inset: 0.15, pillars: [0.32, 0.66], solidFrom: undefined }, mass: 1960, looks: { lights: 'angular', tail: 'bar', trimFinish: 'chrome', rim: 'ten', rack: true }, engine: 'v6', gearbox: 'auto8' }),
  style('Everyday', 'coupesuv', 'Coupe SUV', 'Tall car, fast roof', 'suv', { L: 4.8, W: 1.99, H: 1.65, R: 0.385, rim: 21, cab: { fb: 0.25, ft: 0.39, rt: 0.66, rb: 0.965, zR: 0.97, pillars: [0.4, 0.74] }, mass: 2080, looks: { spoiler: 'lip', rack: false, trimFinish: 'black', tire: 'sport', skirts: true }, engine: 'v8tt' }),
  // ---- classics ----
  style('Classic', 'classicsport', 'Sixties sports', 'Small, curvy, very quick for its age', 'coupe', { L: 4.15, W: 1.64, H: 1.2, wb: 2.4, fo: 0.78, R: 0.31, rim: 15, tw: 0.18, sill: 0.16, belt: 0.95, cab: { fb: 0.42, ft: 0.52, rt: 0.63, rb: 0.9, inset: 0.19, pillars: [] }, taperF: 0.18, taperR: 0.18, sweepF: 0.3, sweepR: 0.25, noseR: 0.14, mass: 1080, looks: { lights: 'round', tail: 'round', grille: 'bars', trimFinish: 'chrome', rim: 'multi', spoiler: 'none', skirts: false, tire: 'street' }, engine: 'flat6', gearbox: 'man5' }),
  style('Classic', 'landyacht', 'Land yacht', 'Six metres of chrome', 'sedan', { L: 5.75, W: 2.05, H: 1.42, wb: 3.25, fo: 1.0, R: 0.35, rim: 15, tw: 0.22, sill: 0.2, top: BOXY, shoulder: BOXY_S, cab: { fb: 0.34, ft: 0.43, rt: 0.63, rb: 0.73, inset: 0.15, pillars: [0.5] }, taperF: 0.03, taperR: 0.03, sweepF: 0.06, sweepR: 0.05, lean: -0.1, noseR: 0.06, mass: 2240, looks: { grille: 'full', lights: 'round', tail: 'vertical', rim: 'steel' }, engine: 'v8', drive: 'rwd' }),
  style('Classic', 'cruiser', 'Fifties cruiser', 'Drop the top, find a diner', 'roadster', { L: 5.5, W: 2.0, H: 1.4, wb: 3.05, fo: 0.98, R: 0.35, rim: 15, tw: 0.2, sill: 0.2, top: BOXY, shoulder: BOXY_S, rows: 2, cab: { fb: 0.33, ft: 0.4, rt: 0.6, rb: 0.69, inset: 0.13 }, taperF: 0.06, taperR: 0.08, sweepF: 0.1, sweepR: 0.1, lean: -0.1, noseR: 0.1, mass: 1900, looks: { grille: 'full', lights: 'round', tail: 'round', trimFinish: 'chrome', rim: 'steel', tire: 'street', stripes: 'side' }, engine: 'v8', gearbox: 'auto8' }),
  style('Classic', 'hotrod', 'Hot rod', 'Chopped roof, giant motor', 'muscle', { L: 4.25, W: 1.72, H: 1.42, wb: 2.75, fo: 0.68, R: 0.37, rim: 16, tw: 0.3, sill: 0.17, top: [[0, 0.94], [0.05, 1.0], [0.2, 1.04], [0.42, 1.08], [0.6, 1.08], [0.8, 1.02], [0.95, 0.82], [1, 0.72]], shoulder: [[0, 0.88], [0.06, 0.94], [0.2, 0.97], [0.45, 1.0], [0.7, 0.99], [0.85, 0.9], [1, 0.66]], cab: { fb: 0.46, ft: 0.49, rt: 0.69, rb: 0.79, inset: 0.1, pillars: [] }, taperF: 0.34, taperR: 0.2, sweepF: 0.12, sweepR: 0.25, lean: 0.05, flare: 0.1, wide: 0.12, mass: 1150, looks: { grille: 'full', lights: 'round', tail: 'round', hood: 'scoop', stripes: 'none', spoiler: 'none', rim: 'dish', trimFinish: 'chrome' }, engine: 'v8sc', gearbox: 'auto8' }),
  style('Classic', 'bubble', 'Bubble classic', 'Everyone waves at it', 'micro', { L: 4.05, W: 1.56, H: 1.5, wb: 2.4, fo: 0.78, R: 0.325, rim: 15, tw: 0.165, sill: 0.2, top: [[0, 0.58], [0.06, 0.74], [0.16, 0.92], [0.3, 1.02], [0.6, 1.02], [0.82, 0.98], [0.93, 0.82], [1, 0.6]], shoulder: [[0, 0.52], [0.07, 0.66], [0.18, 0.84], [0.35, 0.92], [0.65, 0.93], [0.85, 0.84], [0.94, 0.7], [1, 0.54]], cab: { fb: 0.33, ft: 0.43, rt: 0.58, rb: 0.84, zR: 0.97, inset: 0.18, pillars: [0.55] }, taperF: 0.25, taperR: 0.25, sweepF: 0.3, sweepR: 0.3, noseR: 0.15, lean: 0.3, flare: 0.07, mid: true, mass: 840, looks: { grille: 'none', lights: 'round', tail: 'round', rim: 'steel', trimFinish: 'chrome' }, engine: 'i4', drive: 'rwd', gearbox: 'man5' }),
  style('Classic', 'boxy80s', 'Eighties coupe', 'Straight lines and big hair', 'coupe', { L: 4.35, W: 1.7, H: 1.35, wb: 2.56, fo: 0.8, R: 0.31, rim: 15, tw: 0.205, sill: 0.17, top: BOXY, shoulder: BOXY_S, belt: 1, cab: { fb: 0.33, ft: 0.44, rt: 0.68, rb: 0.81, inset: 0.15, pillars: [0.58] }, taperF: 0.03, taperR: 0.03, sweepF: 0.05, sweepR: 0.04, lean: -0.05, noseR: 0.05, mass: 1180, rows: 2, looks: { grille: 'bars', lights: 'block', tail: 'block', spoiler: 'lip', rim: 'multi', trimFinish: 'black', skirts: false }, engine: 'i4t', gearbox: 'man5' }),
  style('Classic', 'minicar', 'Sixties mini', 'Ten feet of grin', 'micro', { L: 3.05, W: 1.42, H: 1.35, wb: 2.04, fo: 0.5, R: 0.255, rim: 14, tw: 0.165, sill: 0.15, belt: 0.9, cab: { fb: 0.24, ft: 0.35, rt: 0.85, rb: 0.95, inset: 0.13, pillars: [0.45] }, taperF: 0.06, taperR: 0.05, mass: 660, looks: { grille: 'bars', lights: 'round', tail: 'vertical', stripes: 'dual', trimFinish: 'chrome' }, engine: 'i3', drive: 'fwd', gearbox: 'man5' }),
  style('Classic', 'woody', 'Classic wagon', 'Surfboards not included', 'wagon', { L: 5.35, W: 1.98, H: 1.52, wb: 3.02, fo: 0.95, R: 0.35, rim: 15, tw: 0.21, sill: 0.21, top: BOXY, shoulder: BOXY_S, cab: { fb: 0.32, ft: 0.41, rt: 0.9, rb: 0.965, inset: 0.15, pillars: [0.35, 0.66] }, taperF: 0.03, taperR: 0.03, sweepF: 0.06, sweepR: 0.04, lean: -0.1, mass: 1980, looks: { grille: 'full', lights: 'round', tail: 'vertical', rim: 'steel', trimFinish: 'chrome', tire: 'street', stripes: 'side', spoiler: 'none', skirts: false }, engine: 'v8', drive: 'rwd' }),
  // ---- trucks ----
  style('Trucks', 'singlecab', 'Work pickup', 'Two seats, eight-foot bed', 'pickup', { L: 5.6, wb: 3.5, H: 1.84, doors: 2, rows: 1, cab: { fb: 0.24, ft: 0.335, rt: 0.455, rb: 0.49, pillars: [] }, bed: [0.52, 0.975], mass: 2020, looks: { rim: 'steel', grille: 'bars', trimFinish: 'black', flares: false }, engine: 'v6', drive: 'rwd' }),
  style('Trucks', 'heavyduty', 'Heavy-duty pickup', 'Moves houses', 'pickup', { L: 6.3, W: 2.1, H: 2.04, wb: 4.0, fo: 1.0, R: 0.44, rim: 20, tw: 0.29, sill: 0.46, belt: 1.06, mass: 3250, looks: { grille: 'full', tire: 'allterrain', hood: 'bulge' }, engine: 'd67' }),
  style('Trucks', 'midtruck', 'Midsize pickup', 'Easier to park', 'pickup', { L: 5.3, W: 1.88, H: 1.79, wb: 3.22, fo: 0.9, R: 0.38, rim: 17, tw: 0.245, sill: 0.33, mass: 1900, looks: { grille: 'wide', lights: 'angular', trimFinish: 'black' }, engine: 'i4t' }),
  style('Trucks', 'ute', 'Ute', 'Sports sedan with a bed', 'sedan', { L: 4.95, W: 1.88, H: 1.45, wb: 2.95, R: 0.345, rim: 19, tw: 0.26, doors: 2, rows: 1, cab: { fb: 0.29, ft: 0.42, rt: 0.515, rb: 0.57, pillars: [] }, bed: [0.6, 0.97], mass: 1660, looks: { grille: 'wide', trimFinish: 'black', tire: 'sport', rim: 'split5' }, engine: 'v8', drive: 'rwd', gearbox: 'man6' }),
  style('Trucks', 'keitruck', 'Mini truck', 'Tiny, tough, adorable', 'van', { L: 3.4, W: 1.48, H: 1.8, wb: 1.95, fo: 0.62, R: 0.275, rim: 14, tw: 0.155, sill: 0.25, belt: 0.9, cab: { fb: 0.045, ft: 0.13, rt: 0.36, rb: 0.385, zR: 0.985, inset: 0.1, pillars: [], solidFrom: undefined }, bed: [0.43, 0.965], sweepF: 0.08, mass: 760, looks: { grille: 'none', lights: 'round', tail: 'block', rim: 'steel' }, engine: 'i3', drive: 'rwd', gearbox: 'man5' }),
  // ---- off-road ----
  style('Off-road', 'open4x4', 'Open 4x4', 'Doors are for other people', 'offroad', { L: 3.95, W: 1.84, H: 1.84, wb: 2.42, cage: true, rows: 2, cab: { fb: 0.34, ft: 0.385, rt: 0.9, rb: 0.93, inset: 0.08, pillars: [], open: true }, doors: 2, mass: 1620, looks: { rack: false, lightbar: false }, engine: 'v6', gearbox: 'man6' }),
  style('Off-road', 'buggy', 'Dune buggy', 'Sand in everything', 'roadster', { L: 3.5, W: 1.66, H: 1.5, wb: 2.3, fo: 0.62, R: 0.38, rim: 15, tw: 0.28, sill: 0.34, belt: 0.72, cage: true, cab: { fb: 0.3, ft: 0.37, rt: 0.66, rb: 0.72, inset: 0.13 }, flare: 0.06, wide: 0.26, mid: true, mass: 720, looks: { lights: 'round', grille: 'none', tail: 'round', rim: 'beadlock', tire: 'mud', lightbar: false }, engine: 'i4', gearbox: 'man5' }),
  style('Off-road', 'crawler', 'Rock crawler', 'Climbs walls, slowly', 'offroad', { L: 3.9, W: 1.8, H: 2.02, wb: 2.75, fo: 0.52, R: 0.5, rim: 17, tw: 0.33, sill: 0.64, belt: 0.86, wide: 0.2, doors: 2, cab: { fb: 0.33, ft: 0.38, rt: 0.8, rb: 0.84, pillars: [0.55] }, mass: 1850, looks: { rack: false, spare: false }, engine: 'v8' }),
  style('Off-road', 'expedition', 'Expedition 4x4', 'Next fuel: 400 miles', 'offroad', { L: 4.95, W: 1.96, H: 1.96, wb: 2.9, fo: 0.82, R: 0.42, rim: 18, cab: { fb: 0.29, ft: 0.35, rt: 0.955, rb: 0.985, pillars: [0.32, 0.62] }, rows: 3, mass: 2480, looks: { grille: 'bars', lights: 'block', tire: 'allterrain', rim: 'six', lightbar: false }, engine: 'i6d' }),
  style('Off-road', 'trophy', 'Desert racer', 'Eats sand dunes flat out', 'pickup', { L: 5.4, W: 1.95, H: 1.86, wb: 3.25, fo: 0.82, R: 0.48, rim: 17, tw: 0.32, sill: 0.52, belt: 0.86, wide: 0.3, doors: 2, rows: 1, cab: { fb: 0.3, ft: 0.385, rt: 0.55, rb: 0.6, pillars: [] }, bed: [0.66, 0.96], mass: 2050, flare: 0.08, looks: { tire: 'mud', rim: 'beadlock', grille: 'none', lights: 'slim', lightbar: true, trimFinish: 'black', spare: false, stripes: 'side', bullbar: true }, engine: 'v8sc', drive: 'rwd', gearbox: 'seq7' }),
  style('Off-road', 'monster', 'Monster truck', 'Parks on other cars', 'pickup', { L: 5.3, W: 2.05, H: 2.95, wb: 3.3, fo: 0.95, R: 0.84, rim: 24, tw: 0.6, sill: 1.42, belt: 0.98, wide: 0.95, doors: 2, rows: 1, cab: { fb: 0.26, ft: 0.35, rt: 0.5, rb: 0.545, pillars: [] }, bed: [0.6, 0.97], mass: 4600, flare: 0.05, looks: { tire: 'mud', rim: 'beadlock', hood: 'scoop', stripes: 'side', flares: false, lightbar: true }, engine: 'drag', gearbox: 'auto8' }),
  // ---- work ----
  style('Work', 'highvan', 'High-roof van', 'Stand up inside', 'van', { L: 5.95, W: 2.02, H: 2.55, wb: 3.7, fo: 0.98, R: 0.35, belt: 1.04, cab: { fb: 0.11, ft: 0.235, rt: 0.965, rb: 0.99, inset: 0.12, pillars: [0.18, 0.55], solidFrom: 0.2 }, mass: 2380, engine: 'i4d', drive: 'rwd' }),
  style('Work', 'minibus', 'Minibus', 'Team transport', 'van', { L: 5.95, W: 2.02, H: 2.45, wb: 3.7, fo: 0.98, R: 0.35, belt: 1.02, rows: 5, cab: { fb: 0.11, ft: 0.235, rt: 0.965, rb: 0.99, pillars: [0.18, 0.38, 0.58, 0.78], solidFrom: undefined }, mass: 2650, engine: 'i4d', drive: 'rwd' }),
  style('Work', 'keivan', 'Micro van', 'A shoebox with doors', 'van', { L: 3.4, W: 1.48, H: 1.88, wb: 2.4, fo: 0.5, R: 0.275, rim: 14, tw: 0.155, sill: 0.19, belt: 0.86, rows: 2, cab: { fb: 0.07, ft: 0.2, rt: 0.96, rb: 0.99, inset: 0.08, pillars: [0.33, 0.68], solidFrom: undefined }, sweepF: 0.1, mass: 890, looks: { lights: 'round', grille: 'none', tail: 'vertical' }, engine: 'i3', drive: 'fwd' }),
  style('Work', 'boxtruck', 'Box truck', 'Moving day, every day', 'van', { L: 6.9, W: 2.14, H: 2.28, wb: 4.0, fo: 1.05, R: 0.4, rim: 17, tw: 0.24, sill: 0.42, belt: 0.98, cab: { fb: 0.1, ft: 0.195, rt: 0.3, rb: 0.32, pillars: [], solidFrom: undefined }, box: { f0: 0.345, f1: 0.985, z: 3.05 }, mass: 3900, looks: { lights: 'block', rim: 'steel' }, engine: 'd67', drive: 'rwd', gearbox: 'auto8' }),
  style('Work', 'camper', 'Motorhome', 'Take the house with you', 'van', { L: 6.6, W: 2.16, H: 2.3, wb: 3.9, fo: 1.0, R: 0.37, rim: 16, tw: 0.235, sill: 0.34, cab: { fb: 0.1, ft: 0.21, rt: 0.315, rb: 0.335, pillars: [], solidFrom: undefined }, box: { f0: 0.35, f1: 0.985, z: 2.95, windows: true }, mass: 3500, looks: { stripes: 'side' }, engine: 'i6d', drive: 'rwd', gearbox: 'auto8' }),
  style('Work', 'bus', 'City bus', 'Next stop: a ramp', 'van', { L: 9.8, W: 2.4, H: 2.95, wb: 5.2, fo: 2.1, R: 0.47, rim: 22, tw: 0.3, sill: 0.3, belt: 1.02, rows: 8, cab: { fb: 0.022, ft: 0.04, rt: 0.98, rb: 0.992, inset: 0.06, pillars: [0.1, 0.22, 0.34, 0.46, 0.58, 0.7, 0.82], solidFrom: undefined }, taperF: 0.02, taperR: 0.01, sweepF: 0.1, mid: true, mass: 7400, looks: { lights: 'block', tail: 'vertical', rim: 'steel', grille: 'none' }, engine: 'd67', drive: 'rwd', gearbox: 'auto8' }),
  // ---- racing ----
  style('Racing', 'stockcar', 'Stock car', 'Turns left at 200 mph', 'muscle', { L: 4.95, W: 2.0, H: 1.28, wb: 2.79, fo: 1.02, R: 0.355, rim: 18, tw: 0.3, sill: 0.13, belt: 0.95, cab: { fb: 0.36, ft: 0.49, rt: 0.62, rb: 0.82, inset: 0.24, pillars: [] }, cd: 0.33, mass: 1500, sweepF: 0.25, looks: { grille: 'wide', lights: 'slim', tail: 'slim', hood: 'plain', spoiler: 'duck', tire: 'slick', trimFinish: 'body', stripes: 'side', rim: 'steel' }, engine: 'v8race', gearbox: 'seq7' }),
  style('Racing', 'rallycar', 'Rally car', 'Sideways through the trees', 'hatch', { L: 4.1, W: 1.88, H: 1.42, sill: 0.2, R: 0.325, rim: 16, tw: 0.24, rows: 1, flare: 0.05, mass: 1230, looks: { spoiler: 'wing', tire: 'allterrain', flares: true, lightbar: true, hood: 'vents', rim: 'six', stripes: 'offset' }, engine: 'i4t', drive: 'awd', gearbox: 'seq7' }),
  style('Racing', 'prototype', 'Endurance prototype', 'Built for 24 hours', 'supercar', { L: 4.75, W: 2.02, H: 1.06, wb: 2.9, fo: 1.0, R: 0.335, rim: 18, tw: 0.33, sill: 0.09, belt: 1.02, cab: { fb: 0.28, ft: 0.43, rt: 0.52, rb: 0.94, inset: 0.38 }, lean: 0.55, sweepF: 0.4, flare: 0.06, mass: 960, looks: { spoiler: 'wing', lights: 'slim', tail: 'slim', tire: 'slick', rim: 'aero', stripes: 'single', hood: 'vents' }, engine: 'v8tt', gearbox: 'seq7' }),
  style('Racing', 'touring', 'Touring car', 'Door handles optional', 'sedan', { L: 4.7, W: 1.96, H: 1.34, sill: 0.12, belt: 1.05, R: 0.325, rim: 18, tw: 0.29, rows: 1, flare: 0.045, mass: 1180, looks: { spoiler: 'wing', tire: 'slick', trimFinish: 'carbon', grille: 'wide', skirts: true, flares: true, stripes: 'offset', rim: 'ten' }, engine: 'i4t', drive: 'fwd', gearbox: 'seq7' }),
  style('Racing', 'dragster', 'Drag coupe', 'A quarter mile at a time', 'muscle', { L: 5.0, W: 1.84, H: 1.34, wb: 3.1, fo: 0.95, R: 0.39, rim: 16, tw: 0.38, sill: 0.15, cab: { fb: 0.42, ft: 0.52, rt: 0.66, rb: 0.84, pillars: [] }, mass: 1180, flare: 0.05, looks: { hood: 'scoop', spoiler: 'wing', tire: 'slick', rim: 'dish', stripes: 'single', trimFinish: 'black' }, engine: 'drag', gearbox: 'auto8' }),
];

export const PRESETS: BodyPreset[] = [...ORIGINALS, ...MORE].sort((a, b) => GROUPS.indexOf(a.group) - GROUPS.indexOf(b.group));

/** Trailers fill the car-only fields from the van; nothing reads those for a trailer. */
export const TRAILERS: BodyPreset[] = TRAILER_ROWS.map(({ def, rimStyle, tire, ...r }) => ({
  ...ORIGINALS.find((p) => p.id === 'van')!, ...r, group: 'Trailers', H: def.deck + def.wall, sill: def.deck - 0.16, trailer: def, looks: { rim: rimStyle ?? 'steel', tire: tire ?? 'street', trimFinish: 'black' },
}));
/** PRESETS drive, TRAILERS follow, and this is everything on the shelves. */
export const BODIES: BodyPreset[] = [...PRESETS, ...TRAILERS];

const BY_ID = new Map(BODIES.map((p) => [p.id, p]));
export const presetById = (id: string): BodyPreset => BY_ID.get(id) ?? PRESETS[0];
