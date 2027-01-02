import type { Detailer } from './detailer';
import type { Dir } from './mesh';

/** Number-plate letters as pen strokes on a 2 by 4 grid: each pair of digits is a point, a space lifts the pen. */
const PEN: Record<string, string> = {
  A: '0003142320 0222', B: '00041423221202 12211000', C: '2314030110 1021', D: '000414232110 1000', E: '24040020 0212', F: '240400 0212', G: '231403011021 212212', H: '0004 2420 0222', I: '1014', J: '24211001', K: '0004 240220', L: '040020', M: '0004122420', N: '00042024', O: '03011021231403', P: '00041423221202', Q: '03011021231403 1120', R: '00041423221202 1220', S: '2314030212211001', T: '0424 1410', U: '0401102124', V: '041024', W: '0400122024', X: '0024 0420', Y: '041224 1210', Z: '04240020', 0: '0004242000', 1: '031410', 2: '031423220020', 3: '04241222211001', 4: '140121 2420', 5: '2404021222211001', 6: '231403011021221202', 7: '042410', 8: '0004242000 0222', 9: '2202042420',
};
/** Strokes as pairs of points. */
const strokes = (c: string): [number, number, number, number][] => (PEN[c] ?? '').split(' ').flatMap((w) => {
  const p = (w.match(/../g) ?? []).map((d) => [+d[0], +d[1]]), o: [number, number, number, number][] = [];
  for (let i = 0; i + 1 < p.length; i++) o.push([p[i][0], p[i][1], p[i + 1][0], p[i + 1][1]]);
  return o;
});

export const plateText = (name: string): string => name.toUpperCase().normalize('NFKD').replace(/[^A-Z0-9 ]/g, '').trim().split(/\s+/).reduce((t, w) => (t && `${t} ${w}`.length > 8 ? t : t ? `${t} ${w}` : w.slice(0, 8)), '') || 'OWEN';

/** Write on the nose or the tail, centred on (0, z). */
export function write(d: Detailer, dir: Dir, text: string, z: number, h: number, wide: number, off: number): void {
  const pitch = Math.min(h * 0.72, wide / text.length), w = pitch * 0.62, t = h * 0.13, flip = dir === 'rear' ? -1 : 1;
  [...text].forEach((c, i) => {
    const x0 = (i - (text.length - 1) / 2) * pitch - w / 2;
    for (const [ax, ay, bx, by] of strokes(c)) {
      const a = [x0 + (ax / 2) * w, z + (ay / 4 - 0.5) * h], b = [x0 + (bx / 2) * w, z + (by / 4 - 0.5) * h], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, ex = (dx / l) * t * 0.45, ey = (dy / l) * t * 0.45, nx = (-dy / l) * t * 0.5, ny = (dx / l) * t * 0.5;
      const q = ([[a[0] - ex - nx, a[1] - ey - ny], [b[0] + ex - nx, b[1] + ey - ny], [b[0] + ex + nx, b[1] + ey + ny], [a[0] - ex + nx, a[1] - ey + ny]] as [number, number][]).map(([x, y]): [number, number] => [x * flip, y]);
      d.patch(dir, 'black', d.quadMap(q), 1, 1, off, { mirror: false });
    }
  });
}
