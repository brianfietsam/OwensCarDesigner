import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { arch, cpus, freemem, release, totalmem } from 'node:os';
import { readFile } from 'node:fs/promises';
import { extname, join, sep } from 'node:path';
import { app, BrowserWindow, crashReporter, dialog, ipcMain, Menu, protocol, session, shell } from 'electron';
import updater from 'electron-updater';
import { findUserFolder, putMod, STEAM_GAME, userFolderOf } from './beamng.mjs';
import { buildReport, openLog } from './report.mjs';

const { autoUpdater } = updater;
const ORIGIN = 'app://cars', WEB = join(import.meta.dirname, 'web'), HOUR = 60 * 60_000, MAX_MOD = 200 * 1024 * 1024;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png' };
const CSP = "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' data: blob: https://owens-car-garage.brianfietsam9267.workers.dev; object-src 'none'; base-uri 'none'; form-action 'none'";

protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);
crashReporter.start({ uploadToServer: false }); // keeps crash files on this PC only
let report = { log: () => undefined, closed: () => undefined, diedLastTime: false, dir: '' };
if (!app.requestSingleInstanceLock()) app.quit(); else { report = openLog(join(app.getPath('userData'), 'logs')); watchTrouble(); start().catch((e) => report.log('start-failed', e)); }

/* ---------- trouble ---------- */
function watchTrouble() {
  const { log } = report, mb = (n) => Math.round(n / 1048576);
  log('start', { version: app.getVersion(), electron: process.versions.electron, windows: release(), memoryMb: mb(totalmem()), freeMb: mb(freemem()), diedLastTime: report.diedLastTime });
  process.on('uncaughtException', (e) => log('main-error', e)); // a failed background task must not take the window down
  process.on('unhandledRejection', (e) => log('main-rejection', e instanceof Error ? e : String(e)));
  app.on('child-process-gone', (_e, d) => log('process-gone', d));
  app.on('will-quit', () => { log('quit'); report.closed(); });
}
let reloads = [];
function watchPage(w) {
  const { log } = report, page = w.webContents;
  page.on('render-process-gone', (_e, d) => {
    log('page-gone', d);
    if (d.reason === 'clean-exit' || w.isDestroyed()) return;
    const now = Date.now(); reloads = [...reloads.filter((t) => now - t < 60_000), now];
    if (reloads.length <= 3) { setTimeout(() => { if (!w.isDestroyed()) page.reload(); }, 300); return; } // the page saves the car as you go
    void dialog.showMessageBox(w, { type: 'error', title: "Owen's Car Designer", message: 'The app keeps crashing', detail: 'Save a problem report and send it along, so this can be fixed.', buttons: ['Save problem report', 'Try again', 'Close'], cancelId: 2, noLink: true })
      .then(async ({ response }) => { if (response === 0) await saveReport(); if (response === 2) { app.quit(); return; } reloads = []; if (!w.isDestroyed()) page.reload(); });
  });
  page.on('unresponsive', () => log('page-frozen')); page.on('responsive', () => log('page-responsive'));
  page.on('console-message', (e) => { if (e.level === 'error' || (e.level === 'warning' && /context|memory/i.test(e.message))) log(`page-${e.level}`, `${e.message} (${e.sourceId}:${e.lineNumber})`); });
  w.on('session-end', () => report.closed()); // Windows is shutting down
}
async function saveReport() {
  const name = `car-designer-report-${new Date().toISOString().slice(0, 16).replace(/[T:]/g, '-')}.zip`;
  const r = await dialog.showSaveDialog(win, { title: 'Save problem report', defaultPath: join(app.getPath('desktop'), name), filters: [{ name: 'Zip', extensions: ['zip'] }] });
  if (r.canceled || !r.filePath) return 'cancelled';
  try {
    const gpu = await Promise.race([app.getGPUInfo('basic').catch((e) => e.message), new Promise((done) => setTimeout(done, 5000, 'timed out'))]);
    const system = { version: app.getVersion(), versions: process.versions, windows: release(), arch: arch(), cpu: cpus()[0]?.model, memoryMb: Math.round(totalmem() / 1048576), gpu, gpuFeatures: app.getGPUFeatureStatus(), processes: app.getAppMetrics().map((m) => ({ type: m.type, memoryKb: m.memory.workingSetSize })) };
    writeFileSync(r.filePath, await buildReport(report.dir, app.getPath('crashDumps'), system));
    shell.showItemInFolder(r.filePath); return 'saved';
  } catch (e) { report.log('report-failed', e); return 'failed'; }
}

/* ---------- settings ---------- */
const settingsFile = () => join(app.getPath('userData'), 'settings.json');
function chosenFolder() { try { return JSON.parse(readFileSync(settingsFile(), 'utf8')).beamng ?? null; } catch { return null; } }
function remember(beamng) { mkdirSync(app.getPath('userData'), { recursive: true }); writeFileSync(settingsFile(), JSON.stringify({ beamng })); }
const gameFolder = () => findUserFolder(process.env.LOCALAPPDATA, chosenFolder());

/* ---------- window ---------- */
let win = null, updateReady = false;
async function serve(request) {
  const url = new URL(request.url), file = join(WEB, decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname));
  if (url.origin !== ORIGIN && `${url.protocol}//${url.host}` !== ORIGIN) return new Response(null, { status: 404 });
  if (!file.startsWith(WEB + sep)) return new Response(null, { status: 404 });
  try { return new Response(await readFile(file), { headers: { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream', 'content-security-policy': CSP } }); } catch { return new Response(null, { status: 404 }); }
}
function open() {
  win = new BrowserWindow({
    width: 1440, height: 900, minWidth: 420, minHeight: 600, backgroundColor: '#77756e', title: "Owen's Car Designer",
    webPreferences: { preload: join(import.meta.dirname, 'preload.cjs'), contextIsolation: true, sandbox: true, nodeIntegration: false },
  });
  // The window only ever shows the app itself. Web links go to the normal browser.
  win.webContents.setWindowOpenHandler(({ url }) => { if (url.startsWith('https://')) void shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith(`${ORIGIN}/`)) e.preventDefault(); });
  watchPage(win);
  win.on('closed', () => { win = null; });
  void win.loadURL(`${ORIGIN}/`);
}

/* ---------- what the page may ask for ---------- */
function answer(channel, fn) {
  ipcMain.handle(channel, (event, ...args) => {
    if (!event.senderFrame?.url.startsWith(`${ORIGIN}/`)) throw new Error('Not allowed');
    return fn(...args);
  });
}
answer('send-mod', (filename, data) => {
  if (typeof filename !== 'string' || !(data instanceof Uint8Array) || data.length > MAX_MOD) throw new Error('Unexpected mod');
  const folder = gameFolder();
  if (!folder) return { ok: false, reason: 'no-game' };
  try { return putMod(folder, filename, data); } catch (e) { report.log('send-failed', e); return { ok: false, reason: 'error', message: e.message }; }
});
answer('choose-folder', async () => {
  const r = await dialog.showOpenDialog(win, { title: 'Choose your BeamNG.drive user folder', defaultPath: process.env.LOCALAPPDATA, properties: ['openDirectory'] });
  if (r.canceled) return 'cancelled';
  const folder = userFolderOf(r.filePaths[0]);
  if (!folder) return 'wrong';
  remember(folder); return 'ok';
});
answer('open-mods', async () => {
  const folder = gameFolder(); if (!folder) return;
  const mods = join(folder, 'mods'); await shell.openPath(existsSync(mods) ? mods : folder);
});
answer('save-report', saveReport);
let asked = false;
answer('died-last-time', () => { const d = report.diedLastTime && !asked; asked = true; return d; });
answer('start-game', () => shell.openExternal(STEAM_GAME).then(() => true, () => false));

/* ---------- updates ---------- */
const canUpdate = () => app.isPackaged && process.platform === 'win32';
answer('check-update', async () => {
  if (updateReady) return 'ready';
  if (!canUpdate()) return 'current';
  try { const r = await autoUpdater.checkForUpdates(); if (!r?.isUpdateAvailable) return 'current'; await r.downloadPromise; return 'ready'; } catch { return 'offline'; }
});
answer('install-update', () => { if (updateReady) autoUpdater.quitAndInstall(true, true); });
function watchUpdates() {
  if (!canUpdate()) return;
  autoUpdater.autoDownload = true; autoUpdater.autoInstallOnAppQuit = true; // closing the app is enough to get the new version
  autoUpdater.on('update-downloaded', (i) => { report.log('update-ready', i.version); updateReady = true; win?.webContents.send('update-ready'); });
  autoUpdater.on('error', (e) => report.log('update-error', e.message)); // offline is normal
  const check = () => { if (!updateReady) autoUpdater.checkForUpdates().catch(() => undefined); };
  check(); setInterval(check, HOUR);
}

async function start() {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.on('window-all-closed', () => app.quit());
  await app.whenReady();
  Menu.setApplicationMenu(null);
  session.defaultSession.setPermissionRequestHandler((_wc, permission, done) => done(permission === 'clipboard-sanitized-write'));
  protocol.handle('app', serve);
  open();
  win.webContents.once('did-finish-load', watchUpdates); // the page must be listening before an update can be announced
}
