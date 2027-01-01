import { mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';
import { slugOf } from '../src/beamng/export';
import { fromPreset } from '../src/model/spec';
import { PRESETS } from '../src/model/presets';
// @ts-expect-error plain JavaScript, shared with the Windows app
import * as reportModule from '../desktop/report.mjs';
// @ts-expect-error plain JavaScript, shared with the Windows app
import * as beamng from '../desktop/beamng.mjs';

const { findUserFolder, putMod, userFolderOf, MOD_NAME } = beamng as {
  findUserFolder(local: string | undefined, chosen?: string | null): string | null;
  putMod(folder: string, name: string, data: Uint8Array): { ok: boolean; path?: string };
  userFolderOf(p: string): string | null; MOD_NAME: RegExp;
};
let local = '';
const make = (...p: string[]) => { const d = join(local, ...p); mkdirSync(d, { recursive: true }); return d; };
const ini = (text: string) => { make('BeamNG'); writeFileSync(join(local, 'BeamNG', 'BeamNG.drive.ini'), text); };
beforeEach(() => { local = mkdtempSync(join(tmpdir(), 'beamng-')); });

describe('finding the BeamNG folder', () => {
  it('uses the current layout before the old one', () => {
    make('BeamNG.drive', '0.36'); const now = make('BeamNG', 'BeamNG.drive', 'current');
    expect(findUserFolder(local)).toBe(now);
  });
  it('uses the newest version of the old layout', () => {
    make('BeamNG.drive', '0.9'); const last = make('BeamNG.drive', '0.36'); make('BeamNG.drive', 'logs');
    expect(findUserFolder(local)).toBe(last);
  });
  it('follows a folder that was moved in the launcher', () => {
    make('BeamNG', 'BeamNG.drive', 'current'); const moved = make('Games', 'My BeamNG');
    ini(`\uFEFF[filesystem]\r\nuserFolder = ${moved}\r\n`); expect(findUserFolder(local)).toBe(moved);
    const inner = make('Games', 'My BeamNG', 'current'); expect(findUserFolder(local)).toBe(inner);
  });
  it('ignores an empty or missing custom folder', () => {
    const now = make('BeamNG', 'BeamNG.drive', 'current');
    for (const v of ['', join(local, 'gone')]) { ini(`userFolder = ${v}\nother = 1\n`); expect(findUserFolder(local)).toBe(now); }
  });
  it('finds nothing when the game is not there', () => { expect(findUserFolder(local)).toBeNull(); expect(findUserFolder(undefined)).toBeNull(); });
  it('prefers a folder the player picked, in any of the ways they might pick it', () => {
    make('BeamNG', 'BeamNG.drive', 'current'); const user = make('D', 'BeamNG.drive', 'current'); make('D', 'BeamNG.drive', 'current', 'mods');
    for (const p of [['D'], ['D', 'BeamNG.drive'], ['D', 'BeamNG.drive', 'current'], ['D', 'BeamNG.drive', 'current', 'mods']]) expect(findUserFolder(local, join(local, ...p))).toBe(user);
    expect(userFolderOf(make('Photos'))).toBeNull();
  });
});

describe('sending a mod', () => {
  it('creates the mods folder, replaces the old version and leaves no half files', () => {
    const user = make('BeamNG', 'BeamNG.drive', 'current');
    putMod(user, 'cardesigner_a.zip', new Uint8Array([1])); const r = putMod(user, 'cardesigner_a.zip', new Uint8Array([2, 3]));
    expect(r).toEqual({ ok: true, path: join(user, 'mods', 'cardesigner_a.zip') });
    expect([...readFileSync(r.path!)]).toEqual([2, 3]); expect(readdirSync(join(user, 'mods'))).toEqual(['cardesigner_a.zip']);
  });
  it('accepts only names this app makes', () => {
    for (const n of ['../evil.zip', 'cardesigner_../x.zip', 'other.zip', 'cardesigner_a.exe']) expect(() => putMod(local, n, new Uint8Array())).toThrow();
    for (const name of ['Owen’s ÜBER car!!', '日本', 'x'.repeat(32), '\uFDFA'.repeat(32)]) expect(`${slugOf({ ...fromPreset(PRESETS[0]), name })}.zip`).toMatch(MOD_NAME);
  });
});

describe('the log', () => {
  const { hideHome, openLog } = reportModule as { hideHome(t: string, home: string): string; openLog(dir: string): { log(k: string, d?: unknown): void; closed(): void; diedLastTime: boolean } };
  it('leaves out the Windows user name, however the path is written', () => {
    const home = 'C:\\Users\\Some One';
    for (const t of [`${home}\\AppData`, 'C:/Users/Some One/AppData', JSON.stringify(`${home}\\AppData`), 'file:///C:/Users/Some%20One/x', 'c:\\users\\some one\\x']) expect(hideHome(t, home)).not.toMatch(/some( |%20)one/i);
  });
  it('knows whether the last run was closed or cut off', () => {
    const dir = join(local, 'logs');
    const first = openLog(dir); expect(first.diedLastTime).toBe(false); first.log('start', { a: 1 });
    const second = openLog(dir); expect(second.diedLastTime).toBe(true); second.closed();
    expect(openLog(dir).diedLastTime).toBe(false); expect(readFileSync(join(dir, 'app.log'), 'utf8')).toMatch(/Z start {"a":1}\n$/);
  });
  it('does not grow without end', () => {
    const dir = join(local, 'logs'), { log } = openLog(dir); writeFileSync(join(dir, 'app.log'), 'x'.repeat(1_100_000)); log('next');
    expect(readFileSync(join(dir, 'app.log')).length).toBeLessThan(100); expect(readdirSync(dir)).toContain('app.old.log');
  });
});
