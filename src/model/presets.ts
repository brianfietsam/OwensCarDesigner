/** Body styles. Distances are metres; `f` values are fractions of overall length from the nose. */
export type Curve = [number, number][];

export interface BodyPreset {
  id: string;
  name: string;
  blurb: string;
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

export const PRESETS: BodyPreset[] = [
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

export const presetById = (id: string): BodyPreset => PRESETS.find((p) => p.id === id) ?? PRESETS[0];
