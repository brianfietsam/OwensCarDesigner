import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { workerSource } from '../pwa/plugin';

const SITE = 'https://example.test/app/';
/** Runs the real worker against a fake browser. */
function worker(scope: string, existing: string[] = [], status = 200) {
  const on: Record<string, (e: unknown) => void> = {}, stores = new Map<string, Map<string, string>>(existing.map((k) => [k, new Map()]));
  const caches = {
    open: async (k: string) => { const m = stores.get(k) ?? new Map<string, string>(); stores.set(k, m); return { put: async (u: string) => { m.set(u, u); }, match: async (u: string) => m.get(u) }; },
    keys: async () => [...stores.keys()], delete: async (k: string) => stores.delete(k),
  };
  const self = { registration: { scope }, addEventListener: (t: string, f: (e: unknown) => void) => { on[t] = f; }, skipWaiting: vi.fn(async () => undefined), clients: { claim: async () => undefined } };
  const fetch = vi.fn(async () => ({ ok: status === 200, status }));
  new Function('self', 'caches', 'fetch', workerSource([['index.html', 'sha256-a'], ['assets/app.js', 'sha256-b']]))(self, caches, fetch);
  const run = async (type: string) => { let p: unknown; on[type]({ waitUntil: (x: unknown) => { p = x; } }); await p; };
  const get = async (url: string, method = 'GET') => { let p: unknown = null; on.fetch({ request: { url, method }, respondWith: (x: unknown) => { p = x; } }); return await p; };
  return { run, get, fetch, self, stores };
}

describe('offline copy', () => {
  it('stores every file, checked against its hash, and serves the page for the app address', async () => {
    const w = worker(SITE); await w.run('install');
    expect(w.fetch).toHaveBeenCalledWith(`${SITE}index.html`, { cache: 'reload', integrity: 'sha256-a' });
    expect(await w.get(SITE)).toBe(`${SITE}index.html`);
    expect(await w.get(`${SITE}?x=1`)).toBe(`${SITE}index.html`);
    expect(await w.get(`${SITE}assets/app.js`)).toBe(`${SITE}assets/app.js`);
  });
  it('does not take over when a file is missing', async () => {
    const w = worker(SITE, [], 404);
    await expect(w.run('install')).rejects.toThrow('404'); expect(w.self.skipWaiting).not.toHaveBeenCalled();
  });
  it('leaves Dev, other sites and unknown files to the network', async () => {
    const w = worker(SITE); await w.run('install');
    for (const u of [`${SITE}dev/`, `${SITE}dev/index.html`, `${SITE}version.txt`, 'https://other.test/app/index.html']) expect(await w.get(u)).toBeNull();
    expect(await w.get(SITE, 'POST')).toBeNull();
  });
  it('removes its own old copies and nothing else', async () => {
    const dev = `car-designer|${SITE}dev/|old`, w = worker(SITE, [`car-designer|${SITE}|old`, dev, 'other-app']);
    await w.run('install'); await w.run('activate');
    const keys = [...w.stores.keys()];
    expect(keys).toHaveLength(3); expect(keys).toContain(dev); expect(keys).toContain('other-app'); expect(keys).not.toContain(`car-designer|${SITE}|old`);
  });
  it('changes whenever a file changes', () => { expect(workerSource([['a.js', 'sha256-1']])).not.toBe(workerSource([['a.js', 'sha256-2']])); });
});

it('lists icons that exist at the size they claim', () => {
  const m = JSON.parse(readFileSync('public/manifest.webmanifest', 'utf8')) as { icons: { src: string; sizes: string }[] };
  for (const i of m.icons) { const png = readFileSync(`public/${i.src}`); expect(`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`).toBe(i.sizes); }
});
