import { sanitize, type CarSpec } from './spec';

/** One saved car. `spec` is kept as it came, so an older app never damages a car made with a newer one. */
export interface Saved {
  id: string; spec: unknown; pic: string;
  /** When it was first saved, and last changed. */ at: number; upd: number;
  /** Set when the name ends in a version we gave it, such as V2. */ ver?: number;
  /** Not in the online garage yet. */ dirty?: boolean;
  /** Removed here, kept until the online garage knows. */ gone?: boolean;
}
export interface Change { id: string; updated: number; data: string | null }
export interface Car { id: string; spec: CarSpec; pic: string }

const MAX = 32, ROOM = 27; // leaves space for " V999"
const PIC = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/;
const newId = () => crypto.randomUUID();
const nameOf = (c: Saved): string => sanitize(c.spec).name;
const live = (all: Saved[]) => all.filter((c) => !c.gone);
const keyOf = (base: string) => base.slice(0, ROOM).trim().toLowerCase();
const baseOf = (c: Saved): string => { const n = nameOf(c), tail = ` V${c.ver}`; return c.ver && n.endsWith(tail) ? n.slice(0, -tail.length) : n; };
const withVersion = (base: string, n: number) => { const tail = ` V${n}`; return base.slice(0, MAX - tail.length).trimEnd() + tail; };
const same = (a: unknown, b: unknown) => JSON.stringify({ ...sanitize(a), name: '' }) === JSON.stringify({ ...sanitize(b), name: '' });
const touch = (c: Saved, patch: Partial<Saved>, now: number): Saved => ({ ...c, ...patch, upd: Math.max(now, c.upd + 1), dirty: true });
const rename = (c: Saved, base: string, ver: number, now: number) => touch(c, { ver, spec: { ...(c.spec as object), name: withVersion(base, ver) } }, now);

/** Reads whatever is in storage, including garages from before 1.8.0, which were plain lists with the newest first. */
export function readGarage(raw: unknown, now = Date.now()): Saved[] {
  if (!Array.isArray(raw)) return [];
  return (raw as Partial<Saved>[]).filter((c) => c && typeof c === 'object').map((c, i) => ({
    id: typeof c.id === 'string' ? c.id : newId(), spec: c.spec, pic: typeof c.pic === 'string' && PIC.test(c.pic) ? c.pic : '',
    at: Number(c.at) || now - i, upd: Number(c.upd) || now - i, dirty: c.id ? !!c.dirty : true,
    ...(Number.isInteger(c.ver) && c.ver! > 0 ? { ver: c.ver } : {}), ...(c.gone ? { gone: true } : {}),
  }));
}
/** What the garage shows, newest first. */
export const carsIn = (all: Saved[]): Car[] => live(all).sort((a, b) => b.at - a.at || (a.id < b.id ? 1 : -1)).map((c) => ({ id: c.id, spec: sanitize(c.spec), pic: c.pic }));

/** "Coupe V2" belongs to the Coupes only if we numbered them. Someone's "Mustang V8" is just a name. */
function familyOf(all: Saved[], name: string): { base: string; n: number; cars: Saved[] } {
  const m = /^(.*\S) V([1-9]\d{0,2})$/.exec(name), cars = live(all);
  const of = (base: string) => cars.filter((c) => keyOf(baseOf(c)) === keyOf(base));
  if (m) { const kin = of(m[1]); if (kin.some((c) => c.ver)) return { base: m[1], n: Number(m[2]), cars: kin }; }
  return { base: name, n: 0, cars: of(name) };
}
const next = (cars: Saved[]) => Math.max(0, ...cars.map((c) => c.ver ?? 0)) + 1;

/** The name a car gets when it is saved now, and whether that exact car is in the garage already. */
export function plan(all: Saved[], spec: CarSpec): { name: string; already: boolean } {
  const { base, n, cars } = familyOf(all, spec.name), twin = cars.find((c) => same(c.spec, spec));
  if (twin) return { name: nameOf(twin), already: true };
  if (!cars.length) return { name: spec.name, already: false };
  const free = n > 0 && !cars.some((c) => c.ver === n);
  return { name: withVersion(base, free ? n : Math.max(2, next(cars))), already: false };
}
/** Saves as a new car. A second car with the same name makes them V1 and V2. */
export function saveNew(all: Saved[], spec: CarSpec, pic: string, now = Date.now()): { all: Saved[]; name: string } {
  const p = plan(all, spec); if (p.already) return { all, name: p.name };
  const { base, cars } = familyOf(all, spec.name), ver = cars.length ? Number(/\d+$/.exec(p.name)![0]) : undefined;
  let from = next(cars); const numbered = new Map<string, Saved>();
  for (const c of cars.filter((x) => !x.ver).sort(older)) { if (from === ver) from++; numbered.set(c.id, rename(c, base, from++, now)); }
  return { name: p.name, all: [...all.map((c) => numbered.get(c.id) ?? c), { id: newId(), spec: { ...spec, name: p.name }, pic, at: now, upd: now, dirty: true, ...(ver ? { ver } : {}) }] };
}
/** The saved car that the open one would update, if it was opened from the garage and then changed. */
export const twinOf = (all: Saved[], spec: CarSpec): Saved | null => live(all).find((c) => nameOf(c) === spec.name && !same(c.spec, spec)) ?? null;
export const update = (all: Saved[], id: string, spec: CarSpec, pic: string, now = Date.now()): Saved[] => all.map((c) => (c.id === id ? touch(c, { spec, pic }, now) : c));
export const remove = (all: Saved[], id: string, now = Date.now()): Saved[] => all.map((c) => (c.id === id ? touch(c, { gone: true }, now) : c));
export const restore = (all: Saved[], was: Saved, now = Date.now()): Saved[] => {
  const c = all.find((x) => x.id === was.id), back = touch({ ...was, upd: c?.upd ?? was.upd }, { gone: false }, now);
  return tidy(c ? all.map((x) => (x.id === was.id ? back : x)) : [...all, back], now);
};

const older = (a: Saved, b: Saved) => a.at - b.at || (a.id < b.id ? -1 : 1);
/** Cars with one name can meet when two devices sync. Every device settles them the same way: oldest first. */
export function tidy(all: Saved[], now = Date.now()): Saved[] {
  const out = new Map(all.map((c) => [c.id, c])), families = new Map<string, Saved[]>();
  for (const c of live(all).sort(older)) { const k = keyOf(baseOf(c)); families.set(k, [...(families.get(k) ?? []), c]); }
  for (const cars of families.values()) {
    const kept: Saved[] = [];
    for (const c of cars) { if (kept.some((k) => same(k.spec, c.spec))) out.set(c.id, touch(c, { gone: true }, now)); else kept.push(c); }
    if (kept.length < 2) continue;
    const taken = new Set<number>(); let free = next(kept);
    for (const c of kept) { if (c.ver && !taken.has(c.ver)) taken.add(c.ver); else { taken.add(free); out.set(c.id, rename(c, baseOf(c), free++, now)); } }
  }
  return [...out.values()];
}

/* ---------- the online garage ---------- */
const MAX_DATA = 60_000;
export function outgoing(all: Saved[], max: number): Change[] {
  return all.filter((c) => c.dirty).slice(0, max).map((c) => {
    const pack = (pic: string) => JSON.stringify({ spec: c.spec, pic, at: c.at, ...(c.ver ? { ver: c.ver } : {}) }), full = pack(c.pic);
    return { id: c.id, updated: c.upd, data: c.gone ? null : full.length > MAX_DATA ? pack('') : full };
  });
}
/** Brings the answer of the online garage into this one. `added` counts cars that were not here before. */
export function takeIn(all: Saved[], sent: Change[], got: Change[], now = Date.now()): { all: Saved[]; added: number } {
  const told = new Map(sent.map((c) => [c.id, c.updated])), out = new Map(all.map((c) => [c.id, c.dirty && told.get(c.id) === c.upd ? { ...c, dirty: false } : c]));
  let added = 0;
  for (const g of got) {
    const mine = out.get(g.id); if (mine && mine.upd > g.updated) continue;
    if (g.data === null) { out.delete(g.id); continue; }
    let d: unknown; try { d = JSON.parse(g.data); } catch { continue; }
    const [c] = readGarage([{ ...(d as object), id: g.id, upd: g.updated, dirty: false, gone: false }], now); if (!c) continue;
    if (!mine || mine.gone) added++;
    out.set(g.id, c);
  }
  return { all: tidy([...out.values()].filter((c) => !c.gone || c.dirty), now), added };
}
