/** Keeps this device's garage in step with the online one that everyone shares (server/worker.mjs). */
import { outgoing, readGarage, takeIn, type Change, type Saved } from '../model/garage';

const GARAGE_URL: string = import.meta.env.VITE_GARAGE_URL ?? 'https://owens-car-garage.brianfietsam9267.workers.dev';
export interface Store { get<T>(k: string, d: T): T; set(k: string, v: unknown): boolean }
export type State = 'off' | 'busy' | 'ok' | 'offline' | 'full' | 'no-room';
export interface Hooks { /** The garage or the state changed. */ changed(): void; /** Cars arrived from another device. */ arrived(n: number): void }

const EVERY = 60_000, PUSH = 10;
let store: Store, hooks: Hooks | null = null;
let state: State = 'off', running: Promise<void> | null = null, again = false, wait = 0;

export const syncState = (): State => state;
export const garage = (): Saved[] => {
  const raw = store.get<unknown>('garage', []), all = readGarage(raw);
  if (Array.isArray(raw) && raw.some((c: Partial<Saved> | null) => !c?.id)) store.set('garage', all); // ids must not change between reads
  return all;
};
/** Saves the garage here right away and sends it on soon. */
export function setGarage(all: Saved[]): boolean {
  if (!store.set('garage', hooks ? all : all.filter((c) => !c.gone))) return false;
  clearTimeout(wait); wait = window.setTimeout(() => void sync(), 800); return true;
}

export function sync(): Promise<void> {
  if (running) { again = true; return running; }
  if (!hooks) return Promise.resolve();
  running = (async () => { do { again = false; await once(); } while (again && state === 'ok'); })().finally(() => { running = null; hooks!.changed(); });
  return running;
}
async function once(): Promise<void> {
  let added = 0;
  try {
    for (let i = 0; i < 400; i++) {
      const sent = outgoing(garage(), PUSH), body = JSON.stringify({ since: store.get('since', 0), changes: sent });
      const r = await fetch(`${GARAGE_URL}/sync`, { method: 'POST', headers: { 'content-type': 'application/json' }, body, signal: AbortSignal.timeout(30_000) });
      const d = (await r.json()) as { since: number; more: boolean; changes: Change[]; error?: string };
      if (!r.ok) { console.warn('The online garage refused the cars', r.status, d.error); state = d.error === 'full' ? 'full' : 'offline'; return; }
      const now = takeIn(garage(), sent, d.changes); // read again: the player may have saved a car while we waited
      if (!store.set('garage', now.all)) { state = 'no-room'; return; }
      store.set('since', d.since); added += now.added; state = 'ok';
      if (!d.more && !now.all.some((c) => c.dirty)) break;
    }
  } catch { state = 'offline'; } // normal without internet
  finally { if (added) hooks!.arrived(added); }
}

/** Without hooks the garage stays on this device. */
export function startSync(s: Store, h: Hooks | null): void {
  store = s; if (!h) return;
  hooks = h; state = 'busy';
  const look = () => { if (!document.hidden) void sync(); };
  for (const e of ['focus', 'online']) addEventListener(e, look);
  document.addEventListener('visibilitychange', () => void sync()); // also on the way out, so a car saved just before closing gets sent
  setInterval(look, EVERY); look();
}
