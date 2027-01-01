/** Keeps a log on the PC and turns it into one zip when the player asks. Nothing is ever sent anywhere. */
import { execFile } from 'node:child_process';
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { strToU8, zipSync } from 'fflate';

const MAX_LOG = 1_000_000, MAX_DUMPS = 3;
const KEPT = ['app.log', 'app.old.log'];

/** The home folder holds the player's Windows name, so leave it out. */
export function hideHome(text, home = homedir()) {
  let out = text;
  for (const h of new Set([home, home.replaceAll('\\', '/'), home.replaceAll('\\', '\\\\'), encodeURI(home.replaceAll('\\', '/'))])) if (h.length > 3) out = out.replace(new RegExp(h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), '~');
  return out;
}

export function openLog(dir) {
  const file = join(dir, 'app.log'), mark = join(dir, 'running');
  try { mkdirSync(dir, { recursive: true }); } catch { /* logging must never stop the app */ }
  const log = (kind, detail = '') => {
    const text = detail instanceof Error ? detail.stack ?? detail.message : typeof detail === 'string' ? detail : JSON.stringify(detail);
    try {
      if (existsSync(file) && statSync(file).size > MAX_LOG) renameSync(file, join(dir, 'app.old.log'));
      appendFileSync(file, `${new Date().toISOString()} ${kind}${text ? ` ${hideHome(text).slice(0, 4000)}` : ''}\n`);
    } catch { /* a full disk is not worth a crash */ }
  };
  // The mark stays behind when the app dies, and that is how the next start knows.
  const diedLastTime = existsSync(mark);
  try { writeFileSync(mark, String(process.pid)); } catch { /* as above */ }
  return { dir, log, diedLastTime, closed: () => { try { rmSync(mark, { force: true }); } catch { /* as above */ } } };
}

/** What Windows itself noted about this app, and about graphics drivers that stopped. */
async function windowsEvents() {
  if (process.platform !== 'win32') return 'Only available on Windows';
  const week = '*[System[TimeCreated[timediff(@SystemTime) <= 604800000] and ';
  const read = async (channel, filter, keep) => {
    const { stdout } = await promisify(execFile)('wevtutil', ['qe', channel, '/c:200', '/rd:true', '/f:text', `/q:${week}${filter}]]`], { windowsHide: true, timeout: 15000, maxBuffer: 2e7 });
    return stdout.split(/(?=^Event\[)/m).filter(keep).slice(0, 20).join('\n');
  };
  const parts = await Promise.allSettled([
    read('Application', "Provider[@Name='Application Error' or @Name='Application Hang' or @Name='Windows Error Reporting']", (e) => e.includes('OwensCarDesigner')),
    read('System', "Provider[@Name='Display']", () => true),
  ]);
  return ['Crashes and hangs of this app', 'Graphics driver problems'].map((t, i) => `== ${t}, last 7 days ==\n${parts[i].status === 'fulfilled' ? parts[i].value || 'None' : `Could not read: ${parts[i].reason.message}`}`).join('\n\n');
}

function dumps(dir, found = []) {
  if (existsSync(dir)) for (const d of readdirSync(dir, { withFileTypes: true })) { const p = join(dir, d.name); if (d.isDirectory()) dumps(p, found); else if (d.name.endsWith('.dmp')) found.push(p); }
  return found.sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs).slice(0, MAX_DUMPS);
}

export async function buildReport(logDir, dumpDir, system) {
  const files = { 'system.json': strToU8(hideHome(JSON.stringify(system, null, 1))), 'windows-events.txt': strToU8(hideHome(await windowsEvents())) };
  for (const f of KEPT) if (existsSync(join(logDir, f))) files[f] = readFileSync(join(logDir, f));
  for (const [i, f] of dumps(dumpDir).entries()) files[`crash-${i + 1}.dmp`] = readFileSync(f);
  return zipSync(files);
}
