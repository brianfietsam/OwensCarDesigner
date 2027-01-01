import { cross, dot, lerp, sub, type Dir, type Hit, type Mat, type Projector, type Soup, type V3 } from './mesh';
import type { Shape } from './shape';

export type Off = number | ((u: number, v: number) => number);
/** Lays lights, seams, windows and stripes onto finished bodywork. */
export class Detailer {
  constructor(private g: Soup, private pr: Projector, private sh: Shape) {}
  hit(dir: Dir, a: number, b: number): Hit | null {
    if (dir !== 'side' && a < 0) { const h = this.pr.cast(dir, -a, b); return h && { p: [-h.p[0], h.p[1], h.p[2]], n: [-h.n[0], h.n[1], h.n[2]], mat: h.mat }; }
    return this.pr.cast(dir, a, b);
  }
  /** Lay a patch on the bodywork. map goes from the unit square to projection-plane coordinates. */
  patch(dir: Dir, mat: Mat, map: (u: number, v: number) => [number, number], nu: number, nv: number, off: Off = 0.004, o: { mirror?: boolean; skipGlass?: boolean; jump?: number; straight?: boolean } = {}): void {
    const { mirror = true, skipGlass = false, jump = 0.14, straight = false } = o;
    const ax: V3 = dir === 'front' ? [0, -1, 0] : dir === 'rear' ? [0, 1, 0] : dir === 'side' ? [1, 0, 0] : [0, 0, 1];
    const P: (V3 | null)[][] = [];
    for (let i = 0; i <= nu; i++) {
      P.push([]);
      for (let j = 0; j <= nv; j++) {
        const u = i / nu, v = j / nv, [a, b] = map(u, v), h = this.hit(dir, a, b);
        if (!h || (skipGlass && (h.mat === 'glass' || h.mat === 'black' || h.mat === 'interior' || h.mat === 'trim'))) { P[i].push(null); continue; }
        const d = typeof off === 'number' ? off : off(u, v), n = straight ? ax : h.n;
        P[i].push([h.p[0] + n[0] * d, h.p[1] + n[1] * d, h.p[2] + n[2] * d]);
      }
    }
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const a = P[i][j], b = P[i + 1][j], c = P[i + 1][j + 1], d = P[i][j + 1];
      if (!a || !b || !c || !d) continue;
      const k = dir === 'side' ? 0 : dir === 'top' ? 2 : 1, ds = [a[k], b[k], c[k], d[k]];
      if (Math.max(...ds) - Math.min(...ds) > jump) continue;
      const n = cross(sub(b, a), sub(d, a));
      if (dot(n, ax) > 0) this.g.quad(mat, a, b, c, d, mirror); else this.g.quad(mat, a, d, c, b, mirror);
    }
  }
  quadMap(c: [number, number][]): (u: number, v: number) => [number, number] {
    return (u, v) => [lerp(lerp(c[0][0], c[1][0], u), lerp(c[3][0], c[2][0], u), v), lerp(lerp(c[0][1], c[1][1], u), lerp(c[3][1], c[2][1], u), v)];
  }
  disc(cx: number, cy: number, r0: number, r1: number, sx = 1): (u: number, v: number) => [number, number] {
    return (u, v) => { const r = lerp(r0, r1, v), a = u * Math.PI * 2; return [cx + Math.cos(a) * r * sx, cy + Math.sin(a) * r]; };
  }
  seam(dir: Dir, pts: [number, number][], w = 0.006): void {
    for (let i = 0; i + 1 < pts.length; i++) {
      const [a, b] = [pts[i], pts[i + 1]], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = (-dy / l) * (w / 2), ny = (dx / l) * (w / 2);
      this.patch(dir, 'black', this.quadMap([[a[0] - nx, a[1] - ny], [b[0] - nx, b[1] - ny], [b[0] + nx, b[1] + ny], [a[0] + nx, a[1] + ny]]), Math.max(2, Math.ceil(l / 0.07)), 1, 0.0015);
    }
  }
  get shape(): Shape { return this.sh; }
}
