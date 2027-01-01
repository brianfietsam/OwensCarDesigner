/** Builds the Windows installer with the version of the web app. Optional arguments, used by the update test: version, output folder. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { build, Platform } from 'electron-builder';

const root = JSON.parse(readFileSync(join(import.meta.dirname, '../package.json'), 'utf8'));
const [version = root.version, output = 'release'] = process.argv.slice(2);
await build({ targets: Platform.WINDOWS.createTarget(), publish: 'never', config: { extraMetadata: { version }, directories: { output } } });
