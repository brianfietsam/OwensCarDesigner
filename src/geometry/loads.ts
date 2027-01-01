/** Fixed colors for what trailers are made of and carry: color, metallic, roughness. */
export const LOADS = {
  load_wood: ['#9a6f43', 0, 0.75], load_bark: ['#553a24', 0, 0.95], load_hay: ['#d2ab4a', 0, 0.95], load_dirt: ['#5d4229', 0, 1], load_card: ['#b98a56', 0, 0.85], load_white: ['#eceeec', 0, 0.35], load_steel: ['#8d949b', 0.8, 0.4],
} as const satisfies Record<string, readonly [string, number, number]>;
export type LoadMat = keyof typeof LOADS;
