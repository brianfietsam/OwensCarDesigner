declare const __VERSION__: string;
declare const __COMMIT__: string;
declare const __BUILT__: string;
type Sent = { ok: true; path: string } | { ok: false; reason: 'no-game' } | { ok: false; reason: 'busy' } | { ok: false; reason: 'error'; message: string };
interface Window {
  /** Present in the Windows app. See desktop/preload.cjs. */
  desktop?: {
    sendMod(filename: string, data: Uint8Array): Promise<Sent>;
    chooseFolder(): Promise<'ok' | 'wrong' | 'cancelled'>;
    openMods(): Promise<void>;
    startGame(): Promise<boolean>;
    saveReport(): Promise<'saved' | 'failed' | 'cancelled'>;
    /** True once after the app was cut off instead of closed. */
    diedLastTime(): Promise<boolean>;
    checkForUpdate(): Promise<'ready' | 'current' | 'offline'>;
    installUpdate(): Promise<void>;
    onUpdateReady(fn: () => void): void;
  };
  /** Present when the app is running as a claude.ai artifact, where plain downloads are blocked. */
  claude?: { use(name: 'downloads'): Promise<{ save(f: { filename: string; data: Blob }): Promise<unknown> } | null> };
}
