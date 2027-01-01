import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';

/** What the app needs to start without a network. Icons and the manifest are only read by the system, online. */
const OFFLINE = /\.(html|js|css|woff2)$/;

export function workerSource(files: [path: string, integrity: string][]): string {
  const id = createHash('sha256').update(JSON.stringify(files)).digest('hex').slice(0, 12);
  return readFileSync(join(import.meta.dirname, 'sw.js'), 'utf8').replace('self.__FILES__', JSON.stringify(files)).replace('self.__ID__', JSON.stringify(id));
}

/** Adds the install tags to the page and writes sw.js from the finished build. */
export function pwa(): Plugin {
  let out = '';
  return {
    name: 'car-designer-pwa',
    apply: 'build',
    configResolved(c) { out = c.build.outDir; },
    transformIndexHtml: () => [
      { tag: 'link', attrs: { rel: 'manifest', href: './manifest.webmanifest' }, injectTo: 'head' },
      { tag: 'link', attrs: { rel: 'apple-touch-icon', href: './icon-180.png' }, injectTo: 'head' },
    ],
    writeBundle() {
      const names = readdirSync(out, { recursive: true, encoding: 'utf8' }).map((f) => f.replaceAll('\\', '/')).filter((f) => OFFLINE.test(f) && f !== 'sw.js' && !f.startsWith('dev/')).sort();
      writeFileSync(join(out, 'sw.js'), workerSource(names.map((f) => [f, `sha256-${createHash('sha256').update(readFileSync(join(out, f))).digest('base64')}`])));
    },
  };
}
