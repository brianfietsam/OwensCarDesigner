/**
 * Drives the real app. Usage: node smoke.mjs app [exe]           sends a car into a pretend BeamNG folder
 *                             node smoke.mjs update <exe> <dir>  updates an older installed build from the installer in <dir>
 */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createReadStream, existsSync, mkdirSync, mkdtempSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { homedir, tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { strFromU8, unzipSync } from 'fflate';
import { _electron } from 'playwright-core';

const [mode, exe, feed] = process.argv.slice(2), { version } = JSON.parse(readFileSync(join(import.meta.dirname, '../package.json'), 'utf8'));
const local = mkdtempSync(join(tmpdir(), 'localappdata-')), errors = [];
const launch = async () => {
  const app = await _electron.launch({ ...(exe ? { executablePath: exe, args: [] } : { args: [import.meta.dirname, '--no-sandbox'] }), env: { ...process.env, LOCALAPPDATA: local } });
  const page = await app.firstWindow(); page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.waitForSelector('#tabs button'); return { app, page };
};
const about = async (page) => { await page.getByLabel('Garage').click(); await page.locator('summary').click(); return (await page.locator('.about').innerText()).replace(/\s+/g, ' '); };
const processes = () => process.platform !== 'win32' ? '' : execFileSync('powershell', ['-NoProfile', '-Command', "Get-CimInstance Win32_Process -Filter \"Name='OwensCarDesigner.exe'\" | ForEach-Object { '{0} parent {1} {2}' -f $_.ProcessId, $_.ParentProcessId, ([regex]::Match($_.CommandLine, '--type=[a-z-]+|--utility-sub-type=\S+').Value) }"]).toString().trim().replace(/\r?\n/g, ' | ');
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
  await page.getByLabel('Close').click();

  await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].webContents.forcefullyCrashRenderer()); // the app must come back by itself
  let back = ''; for (let i = 0; i < 40 && back !== 'Smoke Test'; i++) { await wait(500); back = await app.evaluate(({ BrowserWindow }) => Promise.race([BrowserWindow.getAllWindows()[0].webContents.executeJavaScript("document.querySelector('#tabs button') ? document.querySelector('#name').value : ''").catch(() => ''), new Promise((r) => setTimeout(r, 2000, ''))])); }
  assert.equal(back, 'Smoke Test');
  console.log('before the kill', app.process().pid, processes());
  app.process().kill('SIGKILL'); // cut off, as in a real crash
  for (let i = 0; i < 8; i++) { await wait(i ? 2000 : 300); const left = processes(); console.log(`after the kill, check ${i}:`, left || 'none left'); if (!left) break; }

  const again = await launch(); assert.equal(await again.page.locator('#name').inputValue(), 'Smoke Test'); // work survives
  const zipPath = join(local, 'report.zip');
  await again.app.evaluate(({ dialog, shell }, filePath) => { dialog.showSaveDialog = async () => ({ canceled: false, filePath }); shell.showItemInFolder = () => undefined; }, zipPath);
  await again.page.getByText('The app closed by itself last time').waitFor(); await again.page.screenshot({ path: 'smoke-report.png' });
  await again.page.getByRole('button', { name: 'Save problem report' }).click(); await again.page.getByText('Report saved').waitFor({ timeout: 30_000 });
  const files = unzipSync(readFileSync(zipPath)), log = strFromU8(files['app.log']); console.log(Object.keys(files).map((f) => `${f} ${files[f].length}`).join(', '));
  console.log(log.split('\n').slice(-12).join('\n')); console.log(strFromU8(files['windows-events.txt']).slice(0, 1500));
  assert.match(log, /page-gone/); assert.match(log, /"diedLastTime":true/); assert.ok(files['system.json']); assert.ok(!log.includes(homedir()));
  if (process.platform === 'win32') assert.doesNotMatch(strFromU8(files['windows-events.txt']), /Could not read/);
  await again.app.close();
  const clean = await launch(); await wait(1000); assert.equal(await clean.page.getByText('The app closed by itself last time').count(), 0); await clean.app.close();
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

try { await (mode === 'update' ? updateTest() : appTest()); assert.deepEqual(errors, []); console.log('PASS', mode); process.exit(0); } catch (e) {
  console.error(e, errors); console.log('still running:', processes());
  const log = join(process.env.APPDATA ?? '', "Owen's Car Designer", 'logs', 'app.log'); if (existsSync(log)) console.log(readFileSync(log, 'utf8').slice(-4000));
  process.exit(1);
}
