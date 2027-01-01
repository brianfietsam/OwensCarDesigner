/** Every choice the designer offers, with the numbers that drive both the preview and the exported physics. */
export interface Option { id: string; name: string; note?: string }

export interface Engine extends Option {
  kind: 'gas' | 'diesel' | 'electric';
  cyl: number; litres: number;
  torque: number; /** peak Nm */
  curve: [number, number][]; /** [fraction of redline, fraction of peak torque] */
  idle: number; redline: number;
  mass: number; inertia: number;
  /** Stock BeamNG sound sets. Engines without an exact match borrow the closest one. */
  sound?: [string, string];
}

const NA: [number, number][] = [[0, 0], [0.08, 0.5], [0.2, 0.75], [0.4, 0.92], [0.65, 1], [0.85, 0.93], [1, 0.78]];
const TURBO: [number, number][] = [[0, 0], [0.08, 0.38], [0.2, 0.68], [0.32, 1], [0.65, 1], [0.85, 0.86], [1, 0.66]];
const BLOWN: [number, number][] = [[0, 0], [0.08, 0.6], [0.2, 0.88], [0.4, 0.98], [0.65, 1], [0.85, 0.95], [1, 0.83]];
const EV: [number, number][] = [[0, 1], [0.1, 1], [0.35, 1], [0.5, 0.7], [0.7, 0.5], [0.85, 0.41], [1, 0.33]];
const I4_SND: [string, string] = ['I4_2_engine', 'I4_2_exhaust'];
const V8_SND: [string, string] = ['V8_cross_engine', 'V8_cross_exhaust'];

export const ENGINES: Engine[] = [
  { id: 'i3', name: '1.0 three-cylinder', note: 'Tiny and thrifty', kind: 'gas', cyl: 3, litres: 1, torque: 95, curve: NA, idle: 900, redline: 6500, mass: 85, inertia: 0.06, sound: I4_SND },
  { id: 'i4', name: '2.0 four-cylinder', note: 'Revvy all-rounder', kind: 'gas', cyl: 4, litres: 2, torque: 205, curve: NA, idle: 850, redline: 7400, mass: 120, inertia: 0.09, sound: I4_SND },
  { id: 'i4t', name: '2.0 turbo four', note: 'Punchy midrange', kind: 'gas', cyl: 4, litres: 2, torque: 400, curve: TURBO, idle: 850, redline: 6900, mass: 140, inertia: 0.1, sound: I4_SND },
  { id: 'i4d', name: '2.2 diesel four', note: 'Torque down low', kind: 'diesel', cyl: 4, litres: 2.2, torque: 400, curve: TURBO, idle: 800, redline: 4600, mass: 175, inertia: 0.16, sound: I4_SND },
  { id: 'i6t', name: '3.0 turbo straight-six', note: 'Silky and quick', kind: 'gas', cyl: 6, litres: 3, torque: 550, curve: TURBO, idle: 750, redline: 7000, mass: 190, inertia: 0.14, sound: I4_SND },
  { id: 'v6', name: '3.5 V6', note: 'Smooth power', kind: 'gas', cyl: 6, litres: 3.5, torque: 370, curve: NA, idle: 750, redline: 6800, mass: 175, inertia: 0.13, sound: V8_SND },
  { id: 'i6d', name: '3.0 turbo-diesel six', note: 'Tow a house', kind: 'diesel', cyl: 6, litres: 3, torque: 680, curve: TURBO, idle: 700, redline: 4800, mass: 235, inertia: 0.22, sound: V8_SND },
  { id: 'v8', name: '5.0 V8', note: 'The classic rumble', kind: 'gas', cyl: 8, litres: 5, torque: 560, curve: NA, idle: 750, redline: 7200, mass: 215, inertia: 0.17, sound: V8_SND },
  { id: 'v8tt', name: '4.0 twin-turbo V8', note: 'Autobahn missile', kind: 'gas', cyl: 8, litres: 4, torque: 830, curve: TURBO, idle: 750, redline: 7000, mass: 225, inertia: 0.17, sound: V8_SND },
  { id: 'v8sc', name: '6.2 supercharged V8', note: 'Tire smoke included', kind: 'gas', cyl: 8, litres: 6.2, torque: 890, curve: BLOWN, idle: 800, redline: 6500, mass: 255, inertia: 0.21, sound: V8_SND },
  { id: 'v10', name: '5.2 V10', note: 'Screams to 8,700', kind: 'gas', cyl: 10, litres: 5.2, torque: 575, curve: NA, idle: 900, redline: 8700, mass: 230, inertia: 0.14, sound: V8_SND },
  { id: 'v12', name: '6.5 V12', note: 'An orchestra', kind: 'gas', cyl: 12, litres: 6.5, torque: 730, curve: NA, idle: 900, redline: 9000, mass: 265, inertia: 0.18, sound: V8_SND },
  { id: 'rotary', name: '1.3 twin rotary', note: 'Spins like a blender', kind: 'gas', cyl: 4, litres: 1.3, torque: 270, curve: TURBO, idle: 950, redline: 8800, mass: 120, inertia: 0.07, sound: I4_SND },
  { id: 'flat6', name: '4.0 flat-six', note: 'Howls behind you', kind: 'gas', cyl: 6, litres: 4, torque: 460, curve: NA, idle: 850, redline: 9000, mass: 185, inertia: 0.11, sound: V8_SND },
  { id: 'v8race', name: '5.9 race V8', note: 'Flat out all day', kind: 'gas', cyl: 8, litres: 5.9, torque: 690, curve: NA, idle: 1000, redline: 9000, mass: 220, inertia: 0.13, sound: V8_SND },
  { id: 'w16', name: '8.0 quad-turbo W16', note: 'Four turbos, no manners', kind: 'gas', cyl: 16, litres: 8, torque: 1600, curve: TURBO, idle: 800, redline: 6900, mass: 400, inertia: 0.3, sound: V8_SND },
  { id: 'drag', name: '8.9 blown drag V8', note: 'Please wear earplugs', kind: 'gas', cyl: 8, litres: 8.9, torque: 1900, curve: BLOWN, idle: 1100, redline: 7200, mass: 300, inertia: 0.24, sound: V8_SND },
  { id: 'd67', name: '6.7 turbo-diesel', note: 'Pulls anything', kind: 'diesel', cyl: 6, litres: 6.7, torque: 1250, curve: TURBO, idle: 650, redline: 3400, mass: 480, inertia: 0.5, sound: V8_SND },
  { id: 'ev1', name: 'Single electric motor', note: 'Silent and instant', kind: 'electric', cyl: 0, litres: 0, torque: 190, curve: EV, idle: 0, redline: 15000, mass: 75, inertia: 0.03 },
  { id: 'ev2', name: 'Performance electric', note: 'Warp speed', kind: 'electric', cyl: 0, litres: 0, torque: 840, curve: EV, idle: 0, redline: 17000, mass: 150, inertia: 0.05 },
  { id: 'ev3', name: 'Triple electric', note: 'Bends time slightly', kind: 'electric', cyl: 0, litres: 0, torque: 1400, curve: EV, idle: 0, redline: 18000, mass: 220, inertia: 0.07 },
];

export interface Gearbox extends Option { type: 'manual' | 'auto' | 'seq' | 'ev'; ratios: number[]; shift: number }
export const GEARBOXES: Gearbox[] = [
  { id: 'man5', name: '5-speed manual', type: 'manual', ratios: [3.45, 1.95, 1.33, 1.0, 0.78], shift: 0.35 },
  { id: 'man6', name: '6-speed manual', type: 'manual', ratios: [3.5, 2.1, 1.45, 1.12, 0.9, 0.74], shift: 0.35 },
  { id: 'auto8', name: '8-speed automatic', type: 'auto', ratios: [4.7, 3.13, 2.1, 1.67, 1.29, 1.0, 0.84, 0.67], shift: 0.15 },
  { id: 'seq7', name: '7-speed race sequential', type: 'seq', ratios: [3.2, 2.25, 1.7, 1.35, 1.1, 0.92, 0.78], shift: 0.06 },
  { id: 'ev', name: 'Single speed', note: 'Electric only', type: 'ev', ratios: [1], shift: 0 },
];

export const DRIVES: Option[] = [
  { id: 'fwd', name: 'Front' }, { id: 'rwd', name: 'Rear' }, { id: 'awd', name: 'All four' },
];

export interface Tire extends Option { mu: number; slide: number; tread: number; soft: number; sidewall: number }
export const TIRES: Tire[] = [
  { id: 'street', name: 'Street', mu: 1.0, slide: 0.95, tread: 0.5, soft: 0.6, sidewall: 1 },
  { id: 'sport', name: 'Sport', mu: 1.12, slide: 1.03, tread: 0.35, soft: 0.7, sidewall: 1 },
  { id: 'slick', name: 'Slick', mu: 1.3, slide: 1.15, tread: 0.05, soft: 0.85, sidewall: 1 },
  { id: 'drift', name: 'Drift', mu: 0.92, slide: 0.86, tread: 0.4, soft: 0.45, sidewall: 1 },
  { id: 'allterrain', name: 'All-terrain', mu: 0.95, slide: 0.92, tread: 0.75, soft: 0.6, sidewall: 1 },
  { id: 'mud', name: 'Mud', mu: 0.9, slide: 0.9, tread: 0.95, soft: 0.65, sidewall: 1 },
];

export const RIMS: Option[] = [
  { id: 'five', name: 'Five spoke' }, { id: 'split5', name: 'Split five' }, { id: 'six', name: 'Six spoke' },
  { id: 'ten', name: 'Ten spoke' }, { id: 'multi', name: 'Mesh' }, { id: 'turbine', name: 'Turbine' },
  { id: 'dish', name: 'Deep dish' }, { id: 'beadlock', name: 'Beadlock' }, { id: 'steel', name: 'Steelie' }, { id: 'aero', name: 'Aero disc' },
];

export interface Finish extends Option { metallic: number; roughness: number; clearcoat: number; ccRough: number }
export const FINISHES: Finish[] = [
  { id: 'gloss', name: 'Gloss', metallic: 0, roughness: 0.42, clearcoat: 1, ccRough: 0.03 },
  { id: 'metallic', name: 'Metallic', metallic: 0.72, roughness: 0.38, clearcoat: 1, ccRough: 0.03 },
  { id: 'satin', name: 'Satin', metallic: 0.45, roughness: 0.46, clearcoat: 0.25, ccRough: 0.4 },
  { id: 'matte', name: 'Matte', metallic: 0, roughness: 0.78, clearcoat: 0, ccRough: 0.8 },
  { id: 'chrome', name: 'Chrome', metallic: 1, roughness: 0.06, clearcoat: 1, ccRough: 0.02 },
];

export const COLORS: [string, string][] = [
  ['Race red', '#c8102e'], ['Tangerine', '#f05a14'], ['Taxi yellow', '#f7c600'], ['Lime', '#8fd014'],
  ['British green', '#0f4a32'], ['Teal', '#0a8f8c'], ['Sky', '#4fb0e8'], ['Electric blue', '#1146d6'],
  ['Midnight', '#111c3d'], ['Violet', '#5b2a9d'], ['Hot pink', '#ec3a8b'], ['Bronze', '#8a5a33'],
  ['Arctic white', '#f2f3f2'], ['Silver', '#b4b8bc'], ['Gunmetal', '#4a4f55'], ['Jet black', '#0c0d0e'],
];

export const TRIM_FINISHES: Option[] = [
  { id: 'chrome', name: 'Chrome' }, { id: 'black', name: 'Blackout' }, { id: 'body', name: 'Body color' },
  { id: 'gold', name: 'Gold' }, { id: 'carbon', name: 'Carbon' },
];
export const STRIPES: Option[] = [
  { id: 'none', name: 'None' }, { id: 'dual', name: 'Dual racing' }, { id: 'single', name: 'Single wide' },
  { id: 'offset', name: 'Offset' }, { id: 'side', name: 'Side stripe' }, { id: 'rocker', name: 'Rocker' },
  { id: 'doors', name: 'Color doors' }, { id: 'hood', name: 'Color hood' }, { id: 'checker', name: 'Checkers' },
];
export const GRILLES: Option[] = [
  { id: 'wide', name: 'Wide mouth' }, { id: 'bars', name: 'Classic bars' }, { id: 'full', name: 'Full width' },
  { id: 'slots', name: 'Seven slots' }, { id: 'none', name: 'Smooth' },
];
export const LIGHTS: Option[] = [
  { id: 'angular', name: 'Angular' }, { id: 'slim', name: 'Slim' }, { id: 'round', name: 'Round' }, { id: 'block', name: 'Block' },
];
export const TAILS: Option[] = [
  { id: 'bar', name: 'Light bar' }, { id: 'slim', name: 'Slim' }, { id: 'round', name: 'Round' },
  { id: 'block', name: 'Block' }, { id: 'vertical', name: 'Vertical' },
];
export const SPOILERS: Option[] = [
  { id: 'none', name: 'None' }, { id: 'lip', name: 'Lip' }, { id: 'duck', name: 'Ducktail' },
  { id: 'wing', name: 'Big wing' }, { id: 'roof', name: 'Roof' },
];
export const TOPPERS: Option[] = [
  { id: 'none', name: 'None' }, { id: 'police', name: 'Police lights' }, { id: 'rescue', name: 'Rescue lights' }, { id: 'taxi', name: 'Taxi sign' }, { id: 'board', name: 'Surfboard' },
];
export const HOODS: Option[] = [
  { id: 'plain', name: 'Plain' }, { id: 'scoop', name: 'Scoop' }, { id: 'vents', name: 'Vents' }, { id: 'bulge', name: 'Power bulge' },
];
export const EXHAUSTS: Option[] = [
  { id: 'dual', name: 'Dual' }, { id: 'quad', name: 'Quad' }, { id: 'center', name: 'Center' }, { id: 'single', name: 'Single' },
];
export const BRAKES: (Option & { k: number })[] = [
  { id: 'std', name: 'Standard', k: 1 }, { id: 'sport', name: 'Sport', k: 1.3 }, { id: 'race', name: 'Race', k: 1.6 },
];

export const byId = <T extends Option>(list: T[], id: string): T => list.find((o) => o.id === id) ?? list[0];
