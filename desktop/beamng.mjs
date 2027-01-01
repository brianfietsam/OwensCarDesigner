/** Finds the folder where BeamNG.drive keeps the player's files, and puts mods in it. No Electron in here, so tests can use it. */
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, isAbsolute, join, resolve } from 'node:path';

export const STEAM_GAME = 'steam://rungameid/284160';
const isDir = (p) => { try { return statSync(p).isDirectory(); } catch { return false; } };

/** `userFolder = D:\Games\BeamNG` from BeamNG.drive.ini, written there when a player moves the folder in the launcher. */
export function customFolder(ini, iniPath) {
  const m = /^\s*userFolder\s*=\s*(.*?)\s*$/im.exec(ini.replace(/^\uFEFF/, ''));
  const value = m?.[1].replace(/^"(.*)"$/, '$1').trim();
  return value ? (isAbsolute(value) ? value : resolve(dirname(iniPath), value)) : null;
}

/** People and settings may name the user folder, its parent or the mods folder inside it. */
export function userFolderOf(picked) {
  if (!isDir(picked)) return null;
  if (basename(picked).toLowerCase() === 'mods') return dirname(picked);
  const inner = [join(picked, 'current'), join(picked, 'BeamNG.drive', 'current')].find(isDir);
  if (inner) return inner;
  return newest(picked) ?? (['mods', 'settings', 'vehicles', 'temp'].some((d) => isDir(join(picked, d))) ? picked : null);
}

/** Before 0.37 each game version had its own folder, such as 0.36. */
function newest(parent) {
  const versions = readdirSync(parent).filter((d) => /^\d+\.\d+$/.test(d) && isDir(join(parent, d)));
  versions.sort((a, b) => { const [x, y] = [a, b].map((v) => v.split('.').map(Number)); return y[0] - x[0] || y[1] - x[1]; });
  return versions.length ? join(parent, versions[0]) : null;
}

export function findUserFolder(localAppData, chosen) {
  if (chosen) { const f = userFolderOf(chosen); if (f) return f; }
  if (!localAppData) return null;
  const ini = join(localAppData, 'BeamNG', 'BeamNG.drive.ini');
  if (existsSync(ini)) {
    const custom = customFolder(readFileSync(ini, 'utf8'), ini);
    // A custom folder can be empty until the game first runs, so accept it as it is.
    if (custom && isDir(custom)) return userFolderOf(custom) ?? custom;
  }
  const current = join(localAppData, 'BeamNG', 'BeamNG.drive', 'current');
  if (isDir(current)) return current;
  const old = join(localAppData, 'BeamNG.drive');
  return isDir(old) ? newest(old) : null;
}

export const MOD_NAME = /^cardesigner_[a-z0-9_]{1,200}\.zip$/;
const LOCKED = new Set(['EBUSY', 'EPERM', 'EACCES']);

/** Writes beside the target and then swaps, so the game never sees half a file. */
export function putMod(userFolder, filename, data) {
  if (!MOD_NAME.test(filename)) throw new Error('Unexpected file name');
  const mods = join(userFolder, 'mods'), target = join(mods, filename), part = `${target}.part`;
  mkdirSync(mods, { recursive: true });
  try {
    writeFileSync(part, data);
    renameSync(part, target);
  } catch (e) {
    rmSync(part, { force: true });
    if (LOCKED.has(e.code) && existsSync(target)) return { ok: false, reason: 'busy' };
    throw e;
  }
  return { ok: true, path: target };
}
