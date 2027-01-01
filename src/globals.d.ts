declare const __VERSION__: string;
declare const __COMMIT__: string;
declare const __BUILT__: string;
interface Window {
  /** Present when the app is running as a claude.ai artifact, where plain downloads are blocked. */
  claude?: { use(name: 'downloads'): Promise<{ save(f: { filename: string; data: Blob }): Promise<unknown> } | null> };
}
