import { COLORS } from './options';
import { BODIES, PRESETS, presetById, TRAILERS, type BodyPreset, type Group } from './presets';
import { fromPreset, randomSpec, reconcile, type CarSpec } from './spec';

/** Ready-made versions of a body style. Each is only a set of changes, so everything stays editable afterwards. */
export interface Variant { id: string; label: string; /** the finished car's name */ name: (body: string) => string; livery?: boolean; make: (p: BodyPreset) => Partial<CarSpec> }

const UP: Record<string, string> = { i3: 'i4', i4: 'i4t', i4t: 'i6t', flat6: 'v8tt', rotary: 'i6t', i6t: 'v8tt', v6: 'v8tt', v8: 'v8sc', v8tt: 'v8sc', v8race: 'drag', v10: 'v12', v12: 'w16', i4d: 'i6d', i6d: 'd67', d67: 'v8sc', v8sc: 'drag', w16: 'drag', drag: 'drag', ev1: 'ev2', ev2: 'ev3' };
const DOWN: Record<string, string> = { i4: 'i3', i4t: 'i4', i6t: 'i4t', v6: 'i4t', v8: 'v6', v8tt: 'i6t', v8sc: 'v8', v10: 'v8', v12: 'v8tt', w16: 'v12', drag: 'v8', i6d: 'i4d', d67: 'i6d', flat6: 'i4', v8race: 'v8', ev1: 'i3' };
const gloss = (color: string) => ({ color, finish: 'gloss' }), metal = (color: string) => ({ color, finish: 'metallic' }), matte = (color: string) => ({ color, finish: 'matte' });
const rim = (p: BodyPreset, d: number) => Math.max(14, Math.min(24, p.rim + d)), before = (w: string) => (b: string) => `${w} ${b}`, after = (w: string) => (b: string) => `${b} ${w}`;
const fast = (p: BodyPreset) => UP[p.engine] ?? p.engine;
const shift = (p: BodyPreset) => (p.engine === 'd67' ? 'auto8' : 'seq7');

const V: Variant[] = [
  { id: 'standard', label: 'Standard', name: (b) => b, make: () => ({}) },
  { id: 'base', label: 'Budget', name: before('Budget'), make: (p) => ({ engine: DOWN[p.engine] ?? p.engine, rim: 'steel', rimSize: rim(p, -2), trimFinish: 'black', spoiler: 'none', skirts: false, rack: false, tint: 0.15, stripes: 'none', exhaust: 'single', tire: 'street' }) },
  { id: 'sport', label: 'Sport', name: after('Sport'), make: (p) => ({ engine: fast(p), tire: 'sport', ride: -0.02, stiffness: 1.35, brakes: 'sport', skirts: true, trimFinish: 'black', rim: 'split5', rimSize: rim(p, 1), exhaust: 'quad', spoiler: p.bed || p.box ? 'none' : 'duck', caliper: '#f7c600' }) },
  { id: 'track', label: 'Track', name: after('Track Pack'), make: (p) => ({ engine: fast(p), tune: 1.2, gearbox: shift(p), tire: 'slick', ride: -0.04, stiffness: 1.8, brakes: 'race', weight: 0.85, spoiler: 'wing', hood: 'vents', skirts: true, trimFinish: 'carbon', rim: 'ten', rimColor: '#b8862f', rack: false }) },
  { id: 'luxury', label: 'Luxury', name: before('Executive'), make: (p) => ({ paint: metal('#111c3d'), trimFinish: 'chrome', rim: 'multi', rimSize: rim(p, 1), tint: 0.75, stiffness: 0.75, gearbox: 'auto8', grille: 'full', stripes: 'none', spoiler: 'none', caliper: '#4a4f55', weight: 1.08 }) },
  { id: 'electric', label: 'Electric', name: before('Electric'), make: (p) => ({ engine: p.mass > 1900 || p.group === 'Sports' ? 'ev2' : 'ev1', tune: p.mass > 3000 ? 1.6 : 1.1, grille: 'none', tail: 'bar', lights: 'slim', rim: 'aero', accent: gloss('#4fb0e8'), hood: 'plain' }) },
  { id: 'plaid', label: 'Triple motor', name: before('Lightning'), make: () => ({ engine: 'ev3', drive: 'awd', grille: 'none', tail: 'bar', rim: 'turbine', tire: 'sport', brakes: 'race', paint: metal('#5b2a9d'), stiffness: 1.4 }) },
  { id: 'wide', label: 'Widebody', name: before('Widebody'), make: (p) => ({ width: 1.07, tireWidth: 1.28, flares: true, rim: 'dish', rimSize: rim(p, 1), ride: -0.05, spoiler: 'wing', skirts: true, tune: 1.3, stiffness: 1.5, tire: 'sport' }) },
  { id: 'drift', label: 'Drift', name: before('Drift'), make: (p) => ({ drive: 'rwd', engine: ['i3', 'i4', 'ev1'].includes(p.engine) ? 'i4t' : fast(p), tune: 1.4, gearbox: 'man6', tire: 'drift', rim: 'dish', rimColor: '#f2f3f2', ride: -0.045, stiffness: 1.6, spoiler: 'wing', hood: 'vents', finalDrive: 4.2, stripes: 'rocker', accent: gloss('#ec3a8b'), skirts: true }) },
  { id: 'drag', label: 'Drag', name: before('Drag'), make: () => ({ engine: 'drag', drive: 'rwd', gearbox: 'auto8', tire: 'slick', tireWidth: 1.3, hood: 'scoop', rim: 'dish', stripes: 'single', finalDrive: 3.6, weight: 0.85, spoiler: 'wing', exhaust: 'quad' }) },
  { id: 'rally', label: 'Rally', name: before('Rally'), make: (p) => ({ engine: p.mass > 1700 ? p.engine : 'i4t', tune: 1.3, drive: 'awd', gearbox: shift(p), tire: 'allterrain', tireSize: 1.05, ride: 0.05, lightbar: !p.cab.open, flares: true, rim: 'six', rimColor: '#f2f3f2', paint: gloss('#1146d6'), accent: gloss('#f7c600'), stripes: 'side', brakes: 'sport', abs: false }) },
  { id: 'trail', label: 'Trail', name: after('Trail'), make: () => ({ drive: 'awd', tire: 'allterrain', tireSize: 1.1, ride: 0.07, flares: true, rack: true, bullbar: true, trimFinish: 'black', rim: 'beadlock', rimColor: '#4a4f55', finalDrive: 4.2, skirts: false, spoiler: 'none' }) },
  { id: 'lifted', label: 'Lifted', name: before('Lifted'), make: () => ({ drive: 'awd', tire: 'mud', tireSize: 1.25, ride: 0.2, flares: true, bullbar: true, lightbar: true, rim: 'beadlock', rimColor: '#0c0d0e', finalDrive: 4.8, stiffness: 0.9, skirts: false }) },
  { id: 'safari', label: 'Safari', name: before('Safari'), make: () => ({ drive: 'awd', paint: matte('#a08a5f'), twoTone: true, roof: gloss('#f2f3f2'), tire: 'allterrain', tireSize: 1.08, ride: 0.09, rack: true, bullbar: true, lightbar: true, spare: true, flares: true, rim: 'steel', rimColor: '#f2f3f2', skirts: false }) },
  { id: 'lowrider', label: 'Lowrider', name: after('Lowrider'), make: () => ({ paint: metal('#5b2a9d'), twoTone: true, roof: metal('#b4b8bc'), trimFinish: 'gold', rim: 'multi', rimColor: '#d6a23c', rimSize: 14, ride: -0.08, stiffness: 0.5, tint: 0.3, spoiler: 'none', tireWidth: 0.85 }) },
  { id: 'police', label: 'Police', name: before('Police'), livery: true, make: () => ({ topper: 'police', paint: gloss('#0c0d0e'), accent: gloss('#f2f3f2'), stripes: 'doors', tune: 1.25, brakes: 'sport', bullbar: true, rim: 'steel', rimColor: '#4a4f55', trimFinish: 'black', twoTone: false, spoiler: 'none', rack: false, lightbar: false }) },
  { id: 'sheriff', label: 'Sheriff', name: before('Sheriff'), livery: true, make: () => ({ topper: 'police', paint: gloss('#f2f3f2'), accent: gloss('#8a5a33'), stripes: 'side', tune: 1.15, bullbar: true, rim: 'steel', rimColor: '#b8862f', trimFinish: 'black', twoTone: false, rack: false, lightbar: false }) },
  { id: 'fire', label: 'Fire chief', name: before('Fire'), livery: true, make: () => ({ topper: 'rescue', paint: gloss('#c8102e'), accent: gloss('#f7c600'), stripes: 'side', trimFinish: 'chrome', twoTone: true, roof: gloss('#f2f3f2'), rack: false, lightbar: false }) },
  { id: 'rescue', label: 'Ambulance', name: () => 'Ambulance', livery: true, make: () => ({ topper: 'rescue', paint: gloss('#f2f3f2'), accent: gloss('#1146d6'), stripes: 'side', tune: 1.3, twoTone: false, stiffness: 0.85, rack: false, lightbar: false }) },
  { id: 'taxi', label: 'Taxi', name: after('Taxi'), livery: true, make: () => ({ topper: 'taxi', paint: gloss('#f7c600'), accent: gloss('#0c0d0e'), stripes: 'checker', rim: 'steel', twoTone: false, spoiler: 'none', rack: false, lightbar: false, tint: 0.1 }) },
  { id: 'delivery', label: 'Delivery', name: before('Delivery'), livery: true, make: () => ({ paint: gloss('#6b4423'), accent: gloss('#f7c600'), stripes: 'side', rim: 'steel', rimColor: '#4a4f55', trimFinish: 'black' }) },
  { id: 'service', label: 'Service', name: before('Service'), livery: true, make: () => ({ paint: gloss('#f05a14'), accent: gloss('#f2f3f2'), stripes: 'checker', topper: 'rescue', rack: false, lightbar: false, rim: 'steel' }) },
  { id: 'school', label: 'School', name: (b) => (b === 'City bus' ? 'School bus' : `School ${b}`), livery: true, make: () => ({ paint: gloss('#f2a900'), accent: gloss('#0c0d0e'), stripes: 'side', rim: 'steel', rimColor: '#0c0d0e', trimFinish: 'black' }) },
  { id: 'party', label: 'Party', name: before('Party'), make: () => ({ paint: metal('#ec3a8b'), accent: metal('#5b2a9d'), stripes: 'side', rim: 'dish', rimColor: '#d6a23c', trimFinish: 'chrome', tint: 0.9, tune: 1.5 }) },
  { id: 'surf', label: 'Surf', name: before('Surf'), make: () => ({ paint: gloss('#0a8f8c'), twoTone: true, roof: gloss('#f2f3f2'), topper: 'board', rack: true, trimFinish: 'chrome', rim: 'steel', rimColor: '#f2f3f2', lightbar: false, spoiler: 'none' }) },
  { id: 'vintage', label: 'Concours', name: before('Concours'), make: () => ({ paint: gloss('#0f4a32'), trimFinish: 'chrome', rim: 'multi', rimColor: '#e8eaec', twoTone: true, roof: gloss('#e9e2cf'), stripes: 'none', spoiler: 'none', tint: 0.1 }) },
  { id: 'restomod', label: 'Restomod', name: after('Restomod'), make: (p) => ({ engine: fast(p), paint: metal('#4a4f55'), rim: 'split5', rimSize: rim(p, 3), tire: 'sport', tireWidth: 1.15, ride: -0.04, stiffness: 1.4, brakes: 'race', gearbox: 'man6', trimFinish: 'black' }) },
  { id: 'rat', label: 'Rat rod', name: before('Rusty'), make: (p) => ({ paint: matte('#6e4128'), accent: matte('#0c0d0e'), rim: 'steel', rimColor: '#7c1f14', trimFinish: 'black', ride: -0.06, engine: fast(p), exhaust: 'quad', tint: 0.1 }) },
  { id: 'stealth', label: 'Stealth', name: before('Stealth'), make: (p) => ({ paint: matte('#15171a'), accent: matte('#0c0d0e'), rimColor: '#0c0d0e', trimFinish: 'black', tint: 1, twoTone: false, engine: fast(p), caliper: '#c8102e' }) },
  { id: 'sleeper', label: 'Sleeper', name: after('Sleeper'), make: () => ({ paint: gloss('#a89f8c'), engine: 'v8sc', tune: 1.5, drive: 'awd', rim: 'steel', spoiler: 'none', stripes: 'none', skirts: false, hood: 'plain', exhaust: 'single', brakes: 'sport', tire: 'sport', tint: 0.1 }) },
  { id: 'chrome', label: 'Show car', name: after('Show Car'), make: (p) => ({ paint: { color: '#4fb0e8', finish: 'chrome' }, trimFinish: 'gold', rim: 'turbine', rimSize: rim(p, 2), rimColor: '#d6a23c', ride: -0.05, tint: 0.8 }) },
  { id: 'racer', label: 'Race livery', name: after('Racer'), make: () => ({ paint: gloss('#4fb0e8'), accent: gloss('#f05a14'), stripes: 'dual', tune: 1.2, tire: 'slick', rimColor: '#0c0d0e' }) },
  { id: 'checkers', label: 'Checkers', name: before('Checkered'), make: () => ({ paint: gloss('#c8102e'), accent: gloss('#f2f3f2'), stripes: 'checker', twoTone: true, roof: gloss('#f2f3f2'), rimColor: '#f2f3f2' }) },
  { id: 'army', label: 'Army', name: before('Army'), make: () => ({ paint: matte('#4b5135'), accent: matte('#2c3020'), trimFinish: 'black', rim: 'steel', rimColor: '#4b5135', tire: 'mud', bullbar: true, drive: 'awd', ride: 0.06, flares: true }) },
  { id: 'tow', label: 'Tow rig', name: after('Tow Rig'), make: () => ({ engine: 'd67', hitch: true, topper: 'rescue', paint: gloss('#f05a14'), accent: gloss('#0c0d0e'), stripes: 'doors', bullbar: true, lightbar: false, tire: 'allterrain', finalDrive: 4.4 }) },
  { id: 'baja', label: 'Baja', name: before('Baja'), make: (p) => ({ engine: fast(p), tire: 'mud', tireSize: 1.14, ride: 0.13, stiffness: 0.8, flares: true, lightbar: !p.cab.open, bullbar: true, stripes: 'side', paint: gloss('#f2f3f2'), accent: gloss('#c8102e'), rim: 'beadlock', drive: 'awd' }) },
  { id: 'flame', label: 'Hot hood', name: before('Blazing'), make: (p) => ({ paint: gloss('#0c0d0e'), accent: gloss('#f05a14'), stripes: 'hood', engine: fast(p), rimColor: '#f05a14', trimFinish: 'black' }) },
  { id: 'grave', label: 'Night crusher', name: () => 'Night Crusher', make: () => ({ paint: gloss('#111c3d'), accent: gloss('#8fd014'), stripes: 'side', rimColor: '#8fd014', twoTone: true, roof: gloss('#8fd014') }) },
];

const BY_GROUP: Record<Group, string[]> = {
  Sports: ['standard', 'base', 'sport', 'track', 'wide', 'drift', 'plaid', 'stealth', 'chrome', 'safari', 'racer'],
  Everyday: ['standard', 'base', 'sport', 'luxury', 'electric', 'police', 'taxi', 'rally', 'wide', 'drift', 'trail', 'sleeper', 'lowrider'],
  Classic: ['standard', 'vintage', 'restomod', 'lowrider', 'rat', 'drag', 'flame', 'racer', 'surf', 'electric'],
  Trucks: ['standard', 'base', 'sport', 'trail', 'lifted', 'baja', 'lowrider', 'tow', 'sheriff', 'fire', 'army', 'electric'],
  'Off-road': ['standard', 'trail', 'lifted', 'safari', 'baja', 'army', 'stealth', 'flame', 'electric', 'checkers'],
  Work: ['standard', 'delivery', 'service', 'electric', 'sleeper', 'lowrider', 'trail', 'chrome'],
  Trailers: ['standard', 'trail', 'lifted', 'army', 'vintage', 'chrome', 'stealth', 'checkers', 'racer', 'party', 'delivery', 'service'],
  Racing: ['standard', 'racer', 'checkers', 'flame', 'stealth', 'wide', 'drift', 'plaid'],
};
const EXTRA: Record<string, string[]> = {
  suv: ['safari', 'lifted', 'sheriff', 'fire'], expedition: ['police', 'fire', 'surf', 'luxury'], offroad: ['surf', 'sheriff'], open4x4: ['surf'], buggy: ['rat', 'racer'], monster: ['grave'], muscle: ['police', 'drift', 'track', 'stealth'],
  van: ['surf', 'police', 'rescue', 'taxi', 'party'], highvan: ['rescue', 'police', 'party'], minibus: ['school', 'party', 'police'], bus: ['school', 'party', 'police'], boxtruck: ['rescue', 'fire', 'army', 'party'], camper: ['safari', 'surf', 'party'], keivan: ['surf', 'taxi'],
  woody: ['police'], landyacht: ['police', 'taxi', 'luxury'], boxy80s: ['rally', 'drift', 'police', 'wide'], minicar: ['rally', 'checkers'], bubble: ['baja', 'rally'], hatch: ['track', 'checkers'], limo: ['party', 'stealth'], luxury: ['stealth'], wagon: ['surf', 'track'], micro: ['checkers'], convertible: ['lowrider', 'luxury'], gt: ['luxury'],
};
const SKIP: Record<string, string[]> = { monster: ['trail', 'lifted', 'baja', 'base', 'lowrider', 'tow'], crawler: ['lifted'], rallycar: ['plaid'], minivan: ['drift'], limo: ['rally', 'trail', 'drift'], kart: ['safari', 'plaid'], prototype: ['drift'], dragster: ['drift'] };

const byId = new Map(V.map((v) => [v.id, v]));
export function variantsOf(body: string): Variant[] {
  const p = presetById(body), skip = new Set(SKIP[p.id]);
  return [...new Set([...BY_GROUP[p.group], ...(EXTRA[p.id] ?? [])])].filter((id) => !skip.has(id)).map((id) => byId.get(id)!);
}
export const VARIANT_COUNT = BODIES.reduce((n, p) => n + variantsOf(p.id).length, 0);

export function makeVariant(body: string, id: string): CarSpec {
  const p = presetById(body), v = variantsOf(body).find((q) => q.id === id) ?? V[0];
  return reconcile({ ...fromPreset(p), ...v.make(p), variant: v.id, name: v.name(p.name) });
}

const AUTO = new Set(BODIES.flatMap((p) => V.map((v) => v.name(p.name))));
/** A name the person typed is theirs; one we made up follows the car. */
const nameFor = (s: CarSpec, made: string) => (AUTO.has(s.name.replace(/ V\d{1,3}$/, '')) ? made : s.name);

/** Swap the body but keep the paint, which is the part people are attached to. A livery stays with its variant. */
export function changeBody(s: CarSpec, id: string): CarSpec {
  const n = fromPreset(presetById(id)), old = byId.get(s.variant);
  n.hitch = s.hitch; // people browsing for a tow car keep their hitch
  if (old?.livery) return { ...n, name: nameFor(s, n.name), crazy: s.crazy };
  return { ...n, crazy: s.crazy, name: nameFor(s, n.name), paint: s.paint, roof: s.roof, accent: s.accent, twoTone: s.twoTone, rimColor: s.rimColor, caliper: s.caliper, tint: s.tint };
}
/** A variant sets its own paint only when that is the point of it; otherwise yours stays. */
export function changeVariant(s: CarSpec, id: string): CarSpec {
  const n = makeVariant(s.body, id), made = byId.get(id)?.make(presetById(s.body)) ?? {}, mine = byId.get(s.variant)?.make(presetById(s.body)) ?? {};
  return { ...n, crazy: s.crazy, hitch: n.hitch || (s.hitch && !mine.hitch), cargo: s.cargo, name: nameFor(s, n.name), paint: made.paint || mine.paint ? n.paint : s.paint };
}

/** A random trailer, for when the thing on screen is one. */
export function surpriseTrailer(rnd: () => number = Math.random): CarSpec {
  const any = <T>(a: readonly T[]): T => a[Math.floor(rnd() * a.length)], p = any(TRAILERS), v = any(variantsOf(p.id)), s = makeVariant(p.id, v.id), cargo = p.trailer?.cargo ? rnd() < 0.7 : false;
  return v.make(p).paint ? { ...s, cargo } : { ...s, cargo, paint: { ...s.paint, color: any(COLORS)[1] }, accent: { ...s.accent, color: any(COLORS)[1] } };
}

/** Half the time a complete ready-made car in a fresh color, half the time anything goes. */
export function surprise(rnd: () => number = Math.random): CarSpec {
  if (rnd() < 0.5) return { ...randomSpec(rnd), variant: 'custom' };
  const any = <T>(a: readonly T[]): T => a[Math.floor(rnd() * a.length)], p = any(PRESETS), v = any(variantsOf(p.id)), s = makeVariant(p.id, v.id);
  return v.make(p).paint ? s : { ...s, paint: { ...s.paint, color: any(COLORS)[1] } };
}
