/** Installing the app on a device, and keeping it up to date. */
interface InstallEvent extends Event { prompt(): Promise<{ outcome: 'accepted' | 'dismissed' }> }
export interface Hooks {
  /** The Install button should appear or disappear. */
  changed(): void;
  /** A new version is on the device and will be used on the next start. */
  ready(): void;
  /** Called just before the page restarts, to save work. */
  save(): void;
}
type Check = 'ready' | 'current' | 'offline';

const AWAY = 5 * 60_000, HOUR = 60 * 60_000;
const standalone = () => matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true;
// iPads report themselves as Macs, but Macs have no touch screen.
const apple = /iPhone|iPad/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

let hooks: Hooks | null = null, offer: InstallEvent | null = null, reg: ServiceWorkerRegistration | null = null;
let stale = false, touched = false, hiddenAt = 0;

/** Always the newest Windows installer. */
export const INSTALLER = 'https://github.com/brianfietsam/OwensCarDesigner/releases/latest/download/Owens-Car-Designer-Setup.exe';
const windows = /Windows NT/.test(navigator.userAgent);
/** How this device installs the app: the Windows installer, its own prompt, by hand from the share menu, or not at all. */
export const installWay = (): 'windows' | 'prompt' | 'share' | null => (!hooks || window.desktop ? null : windows ? 'windows' : standalone() ? null : offer ? 'prompt' : apple ? 'share' : null);
export async function install(): Promise<void> {
  const o = offer; offer = null; // a prompt works only once
  await o?.prompt(); hooks?.changed();
}
export const updatable = (): boolean => !!reg || !!window.desktop;
export function restart(): void { hooks?.save(); if (window.desktop) void window.desktop.installUpdate(); else location.reload(); }

/** Resolves once any new version has been fully downloaded. */
export async function checkForUpdate(): Promise<Check> {
  if (window.desktop) return window.desktop.checkForUpdate();
  if (stale) return 'ready';
  try {
    await reg!.update();
    const w = reg!.installing;
    if (!w) return stale ? 'ready' : 'current';
    return await new Promise<Check>((done) => { w.addEventListener('statechange', () => { if (w.state === 'activated') done('ready'); else if (w.state === 'redundant') done('offline'); }); });
  } catch { return 'offline'; }
}

export function startPwa(h: Hooks): void {
  if (window.desktop) { hooks = h; window.desktop.onUpdateReady(h.ready); return; }
  if (import.meta.env.MODE !== 'production' || window.claude || !('serviceWorker' in navigator)) return;
  hooks = h; h.changed();
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); offer = e as InstallEvent; h.changed(); });
  addEventListener('appinstalled', () => { offer = null; h.changed(); });
  for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => { touched = true; }, { capture: true, once: true });

  const sw = navigator.serviceWorker, own = new URL('sw.js', document.baseURI).href;
  // Only a change from our own worker to a newer one is an update. The first install is not.
  let before = sw.controller?.scriptURL === own;
  sw.addEventListener('controllerchange', () => {
    const update = before; before = sw.controller?.scriptURL === own;
    if (!update) return;
    stale = true;
    if (touched) h.ready(); else restart();
  });
  const check = () => { if (reg && !stale) reg.update().catch(() => undefined); }; // offline is normal
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    if (stale && Date.now() - hiddenAt > AWAY && !document.querySelector('dialog[open]')) restart(); else check();
  });
  setInterval(check, HOUR);
  // Registering an address that is already known does not look for a new version, so ask for that too.
  sw.register('./sw.js', { updateViaCache: 'none' }).then((r) => { reg = r; check(); }, (e: unknown) => console.warn('Offline use and updates are off', e));
  if (standalone()) void navigator.storage?.persist?.(); // keep the garage when the device runs low on space
}
