import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { extname, join, sep } from 'node:path';
import { app, BrowserWindow, dialog, ipcMain, Menu, protocol, session, shell } from 'electron';
import updater from 'electron-updater';
import { findUserFolder, putMod, STEAM_GAME, userFolderOf } from './beamng.mjs';

const { autoUpdater } = updater;
const ORIGIN = 'app://cars', WEB = join(import.meta.dirname, 'web'), HOUR = 60 * 60_000, MAX_MOD = 200 * 1024 * 1024;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png' };
const CSP = "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' data: blob:; object-src 'none'; base-uri 'none'; form-action 'none'";

protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);
if (!app.requestSingleInstanceLock()) app.quit(); else void start();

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
    width: 1440, height: 900, minWidth: 420, minHeight: 600, backgroundColor: '#d9d9d6', title: "Owen's Car Designer",
    webPreferences: { preload: join(import.meta.dirname, 'preload.cjs'), contextIsolation: true, sandbox: true, nodeIntegration: false },
  });
  // The window only ever shows the app itself. Web links go to the normal browser.
  win.webContents.setWindowOpenHandler(({ url }) => { if (url.startsWith('https://')) void shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith(`${ORIGIN}/`)) e.preventDefault(); });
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
  try { return putMod(folder, filename, data); } catch (e) { console.error('Could not write the mod', e); return { ok: false, reason: 'error', message: e.message }; }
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
  autoUpdater.on('update-downloaded', () => { updateReady = true; win?.webContents.send('update-ready'); });
  autoUpdater.on('error', (e) => console.warn('Update check failed', e.message)); // offline is normal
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
