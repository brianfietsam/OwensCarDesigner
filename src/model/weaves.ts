/** Small repeating patterns for materials that are visibly woven or punched. Shared by the preview and the export. */
export const WEAVE_SIZE = 64;
/** How many metres one repeat covers. */
export const WEAVE_TILE = { mesh: 0.036, trim: 0.024 };

function pixels(shade: (u: number, v: number) => number): Uint8Array {
  const N = WEAVE_SIZE, o = new Uint8Array(N * N * 4);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const k = Math.round(255 * shade((x + 0.5) / N, (y + 0.5) / N)); o.set([k, k, k, 255], (y * N + x) * 4); }
  return o;
}
/** Honeycomb grille: dark holes, lighter webs. */
export const meshPixels = (): Uint8Array => pixels((u, v) => {
  let d = 9;
  for (const [cx, cy] of [[0, 0], [1, 0], [0, 1], [1, 1], [0.5, 0.5]]) { const a = Math.abs(u - cx), b = Math.abs(v - cy); d = Math.min(d, Math.max(a * 1.0 + b * 0.5, b) / 0.5); }
  return d < 0.62 ? 0.012 : d < 0.72 ? 0.05 : 0.2;
});
/** Two-by-two carbon twill. */
export const carbonPixels = (): Uint8Array => pixels((u, v) => {
  const x = u * 4, y = v * 4, over = ((Math.floor(x) + Math.floor(y)) % 4 + 4) % 4 < 2, t = over ? x % 1 : y % 1, along = over ? y : x;
  return (over ? 0.2 : 0.07) * (0.55 + 0.45 * Math.sin(Math.PI * t)) * (0.9 + 0.1 * Math.sin(along * 40));
});
