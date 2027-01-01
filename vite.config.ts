import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { pwa } from './pwa/plugin.ts';

const commit = () => { try { return process.env.GITHUB_SHA?.slice(0, 7) ?? execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { return 'local'; } };
const { version } = JSON.parse(readFileSync('package.json', 'utf8')) as { version: string };

export default defineConfig(({ mode }) => ({
  base: './', // the same build is served from /dev/ and from the site root
  define: { __VERSION__: JSON.stringify(version), __COMMIT__: JSON.stringify(commit()), __BUILT__: JSON.stringify(new Date().toISOString().slice(0, 10)) },
  plugins: mode === 'single' ? [viteSingleFile()] : [pwa()],
  publicDir: mode === 'single' ? false : 'public',
  build: { outDir: mode === 'single' ? 'dist-single' : 'dist', chunkSizeWarningLimit: 900 },
}));
