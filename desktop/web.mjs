/** Copies the finished web build into the desktop app. Run `npm run build` in the repository root first. */
import { cpSync, existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const from = join(import.meta.dirname, '../dist'), to = join(import.meta.dirname, 'web');
if (!existsSync(join(from, 'index.html'))) throw new Error('Build the web app first: npm run build');
rmSync(to, { recursive: true, force: true });
cpSync(from, to, { recursive: true });
