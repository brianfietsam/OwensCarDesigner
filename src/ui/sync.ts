/** Linking devices, and keeping this device's garage in step with the online one (server/worker.mjs). */
import { outgoing, readGarage, takeIn, type Change, type Saved } from '../model/garage';

export const GARAGE_URL: string = import.meta.env.VITE_GARAGE_URL ?? 'https://owens-car-garage.brianfietsam9267.workers.dev';
/** `devices` counts this one too. */
interface Link { token: string; since: number; devices: number }
export interface Store { get<T>(k: string, d: T): T; set(k: string, v: unknown): boolean }
export type State = 'out' | 'busy' | 'ok' | 'offline' | 'full' | 'no-room';
export interface Hooks { /** The garage or the state changed. */ changed(): void; /** Cars arrived from another device. */ arrived(n: number): void }
export class Refused extends Error {}

const EVERY = 60_000, PUSH = 10;
let store: Store, hooks: Hooks = { changed: () => undefined, arrived: () => undefined };
let state: State = 'out', running: Promise<void> | null = null, again = false, wait = 0;

const link = (): Link | null => store.get<Link | null>('link', null);
export const garage = (): Saved[] => {
  const raw = store.get<unknown>('garage', []), all = readGarage(raw);
  if (Array.isArray(raw) && raw.some((c: Partial<Saved> | null) => !c?.id)) store.set('garage', all); // ids must not change between reads
  return all;
};
/** Saves the garage here right away and sends it on soon. */
export function setGarage(all: Saved[]): boolean {
  if (!store.set('garage', link() ? all : all.filter((c) => !c.gone))) return false;
  clearTimeout(wait); wait = window.setTimeout(() => void sync(), 800); return true;
}
export const linked = (): { state: State; devices: number } => { const l = link(); return { state: l ? state : 'out', devices: l?.devices ?? 0 }; };

async function ask<T>(path: string, body: unknown, token = ''): Promise<T> {
  const r = await fetch(GARAGE_URL + path, { method: 'POST', headers: { 'content-type': 'application/json', ...(token ? { authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(body), signal: AbortSignal.timeout(30_000) });
  const d = (await r.json().catch(() => ({}))) as T & { error?: string };
  if (!r.ok) { if (r.status < 500 && d.error) throw new Refused(d.error); throw new Error(`Online garage answered ${r.status}`); }
  return d;
}

/** Moves this device into a garage. Every car on it comes along, and nothing here is lost. */
async function enter(token: string): Promise<void> {
  await running; // a sync with the old garage must not finish into the new one
  const old = link(); store.set('garage', garage().filter((c) => !c.gone).map((c) => ({ ...c, dirty: true })));
  if (!store.set('link', { token, since: 0, devices: 1 } satisfies Link)) throw new Error('No storage space');
  state = 'busy'; hooks.changed(); if (old) await ask('/unlink', {}, old.token).catch(() => undefined);
  await sync();
}
/** A code for the other device. The first one also opens the online garage. */
export async function getCode(): Promise<string> {
  const code = async () => (await ask<{ code: string }>('/code', {}, link()!.token)).code;
  if (link()) try { return await code(); } catch (e) { if (!(e instanceof Refused && e.message === 'unlinked')) throw e; store.set('link', null); }
  await enter((await ask<{ token: string }>('/new', {})).token); return code();
}
export const cleanCode = (v: string): string => v.toUpperCase().replace(/[^A-Z0-9]/g, '');
export async function useCode(typed: string): Promise<void> { await enter((await ask<{ token: string }>('/link', { code: cleanCode(typed) })).token); }
/** The cars stay on this device and on the others. They just stop following each other. */
export async function unlink(): Promise<void> {
  await sync(); const l = link();
  if (l) await ask('/unlink', {}, l.token).catch((e: unknown) => { if (!(e instanceof Refused)) throw e; });
  drop();
}
function drop(): void { store.set('link', null); store.set('garage', garage().filter((c) => !c.gone)); state = 'out'; hooks.changed(); }

export function sync(): Promise<void> {
  if (running) { again = true; return running; }
  if (!link()) return Promise.resolve();
  running = (async () => { do { again = false; await once(); } while (again && state === 'ok'); })().finally(() => { running = null; hooks.changed(); });
  return running;
}
async function once(): Promise<void> {
  let added = 0;
  try {
    for (let i = 0; i < 400; i++) {
      const a = link(); if (!a) return;
      const sent = outgoing(garage(), PUSH), r = await ask<{ since: number; more: boolean; devices: number; changes: Change[] }>('/sync', { since: a.since, changes: sent }, a.token);
      if (link()?.token !== a.token) return; // another window changed the link meanwhile
      const now = takeIn(garage(), sent, r.changes); // read again: the player may have saved a car while we waited
      if (!store.set('garage', now.all)) { state = 'no-room'; return; }
      store.set('link', { ...a, since: r.since, devices: r.devices } satisfies Link); added += now.added; state = 'ok';
      if (!r.more && !now.all.some((c) => c.dirty)) break;
    }
  } catch (e) {
    if (!(e instanceof Refused)) state = 'offline'; // normal without internet
    else if (e.message === 'unlinked') drop();
    else { state = e.message === 'full' ? 'full' : 'offline'; console.warn('Online garage refused the cars', e.message); }
  } finally { if (added) hooks.arrived(added); }
}

export function startSync(s: Store, h: Hooks): void {
  store = s; hooks = h;
  const look = () => { if (!document.hidden) void sync(); };
  for (const e of ['focus', 'online']) addEventListener(e, look);
  document.addEventListener('visibilitychange', () => void sync()); // also on the way out, so a car saved just before closing gets sent
  setInterval(look, EVERY); look();
}
