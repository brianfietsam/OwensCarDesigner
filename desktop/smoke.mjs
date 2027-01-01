/**
 * Drives the real app. Usage: node smoke.mjs app [exe]           sends a car into a pretend BeamNG folder
 *                             node smoke.mjs update <exe> <dir>  updates an older installed build from the installer in <dir>
 */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createReadStream, existsSync, mkdirSync, mkdtempSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { _electron } from 'playwright-core';

const [mode, exe, feed] = process.argv.slice(2), { version } = JSON.parse(readFileSync(join(import.meta.dirname, '../package.json'), 'utf8'));
const local = mkdtempSync(join(tmpdir(), 'localappdata-')), errors = [];
const launch = async () => {
  const app = await _electron.launch({ ...(exe ? { executablePath: exe, args: [] } : { args: [import.meta.dirname, '--no-sandbox'] }), env: { ...process.env, LOCALAPPDATA: local } });
  const page = await app.firstWindow(); page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.waitForSelector('#tabs button'); return { app, page };
};
const about = async (page) => { await page.getByLabel('Garage').click(); await page.locator('summary').click(); return (await page.locator('.about').innerText()).replace(/\s+/g, ' '); };
const send = (page) => page.locator('#go .go').click();

async function appTest() {
  const { app, page } = await launch();
  assert.equal(await page.title(), "Owen's Car Designer");
  assert.equal(await page.evaluate(() => typeof window.require), 'undefined');
  await page.locator('#name').fill('Smoke Test'); await page.locator('#name').press('Enter');

  await send(page); await page.getByText('Where is BeamNG.drive?').waitFor();
  await page.screenshot({ path: 'smoke-missing.png' }); await page.getByLabel('Close').click();

  const user = join(local, 'BeamNG', 'BeamNG.drive', 'current'), zip = join(user, 'mods', 'cardesigner_smoke_test.zip'); mkdirSync(user, { recursive: true });
  await send(page); await page.getByText('Smoke Test is in BeamNG.drive').waitFor();
  assert.equal(readFileSync(zip).subarray(0, 2).toString(), 'PK'); assert.ok(statSync(zip).size > 20_000);
  await page.screenshot({ path: 'smoke-sent.png' }); await page.getByLabel('Close').click();

  if (process.platform === 'win32') { // the game keeps its mods open, which Windows treats as a lock
    const lock = `$f=[IO.File]::Open('${zip}','Open','Read','Read');Set-Content '${local}\\locked' 1;Start-Sleep 12;$f.Close()`;
    const { spawn } = await import('node:child_process'); const ps = spawn('powershell', ['-NoProfile', '-Command', lock]), done = new Promise((r) => ps.on('exit', r));
    while (!existsSync(join(local, 'locked'))) await wait(200);
    await send(page); await page.getByText('Close the game and send it again').waitFor(); await done;
    await send(page); await page.getByText('Smoke Test is in BeamNG.drive').waitFor(); await page.getByLabel('Close').click();
  }
  const info = await about(page); console.log(info); assert.match(info, /Windows app/); if (exe) assert.ok(info.includes(version));
  await app.close();
  const again = await launch(); assert.equal(await again.page.locator('#name').inputValue(), 'Smoke Test'); await again.app.close(); // work survives a restart
}

async function updateTest() {
  const server = createServer((q, r) => {
    const f = join(feed, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (!existsSync(f) || !statSync(f).isFile()) { r.writeHead(404).end(); return; }
    r.writeHead(200, { 'content-length': statSync(f).size }); createReadStream(f).pipe(r);
  });
  await new Promise((r) => server.listen(8199, r));
  writeFileSync(join(dirname(exe), 'resources', 'app-update.yml'), 'provider: generic\nurl: http://localhost:8199\nupdaterCacheDirName: owens-car-designer-updater\n');
  const fileVersion = () => execFileSync('powershell', ['-NoProfile', '-Command', `(Get-Item '${exe}').VersionInfo.ProductVersion`]).toString().trim();
  const before = fileVersion(); console.log('installed', before); assert.ok(!before.startsWith(version));
  const { page } = await launch(); await page.locator('#name').fill('Keep Me'); await page.locator('#name').press('Enter');
  await page.getByText('An update is ready').waitFor({ timeout: 120_000 }); await page.locator('#toast button').click({ force: true });
  let now = before; for (let i = 0; i < 60 && !now.startsWith(version); i++) { await wait(2000); try { now = fileVersion(); } catch { /* being replaced */ } }
  console.log('updated to', now); assert.ok(now.startsWith(version));
  await wait(8000); // it starts itself again after updating
  const running = execFileSync('tasklist', ['/FI', 'IMAGENAME eq OwensCarDesigner.exe']).toString(); assert.match(running, /OwensCarDesigner/);
  execFileSync('taskkill', ['/F', '/IM', 'OwensCarDesigner.exe']); await wait(2000);
  const again = await launch(); assert.equal(await again.page.locator('#name').inputValue(), 'Keep Me'); await again.app.close(); server.close();
}

try { await (mode === 'update' ? updateTest() : appTest()); assert.deepEqual(errors, []); console.log('PASS', mode); process.exit(0); } catch (e) { console.error(e, errors); process.exit(1); }
