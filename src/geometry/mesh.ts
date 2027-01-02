import type { FunMat } from '../model/crazy';
import { WEAVE_TILE } from '../model/weaves';
import type { LoadMat } from './loads';

/** Small mesh toolkit. Everything is in BeamNG's vehicle frame: +x left, +y back, +z up, right-handed. */
export type V3 = [number, number, number];
export type Mat =
  | 'paint' | 'roof' | 'accent' | 'glass' | 'trim' | 'black' | 'under' | 'interior' | 'seat' | 'headlight' | 'taillight' | 'signal' | 'beacon'
  | 'plate' | 'exhaust' | 'tire' | 'rim' | 'disc' | 'caliper' | 'lens' | 'lamp' | 'redlens' | 'mesh' | 'rubber' | 'chrome' | FunMat | LoadMat;

export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const dot = (a: V3, b: V3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const len = (a: V3): number => Math.hypot(a[0], a[1], a[2]);
export const norm = (a: V3): V3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
export const clamp = (x: number, a: number, b: number): number => Math.min(b, Math.max(a, x));
export const smooth = (a: number, b: number, x: number): number => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const mir = (p: V3): V3 => [-p[0], p[1], p[2]];

export interface Mesh { mat: Mat; position: Float32Array; normal: Float32Array; uv: Float32Array; index: Uint32Array }

export class Soup {
  tris = new Map<Mat, number[]>();

  tri(mat: Mat, a: V3, b: V3, c: V3, mirror = false): void {
    const n = cross(sub(b, a), sub(c, a));
    if (dot(n, n) < 1e-16) return;
    let t = this.tris.get(mat);
    if (!t) this.tris.set(mat, (t = []));
    t.push(...a, ...b, ...c);
    if (mirror) t.push(...mir(a), ...mir(c), ...mir(b));
  }
  quad(mat: Mat, a: V3, b: V3, c: V3, d: V3, mirror = false): void {
    this.tri(mat, a, b, c, mirror);
    this.tri(mat, a, c, d, mirror);
  }
  /** Surface of revolution about an x-parallel axis. Profile is [x, radius], listed so the outside is on the left of travel. */
  lathe(mat: Mat, c: V3, profile: [number, number][], seg: number, side = 1, wobble?: (i: number, x: number, r: number) => number): void {
    const at = (i: number, [x, r]: [number, number]): V3 => {
      const a = (i / seg) * Math.PI * 2, rr = wobble ? wobble(i % seg, x, r) : r;
      return [c[0] + x * side, c[1] + Math.cos(a) * rr, c[2] + Math.sin(a) * rr];
    };
    for (let i = 0; i < seg; i++) for (let j = 0; j + 1 < profile.length; j++) {
      const a = at(i, profile[j]), b = at(i + 1, profile[j]), d = at(i, profile[j + 1]), e = at(i + 1, profile[j + 1]);
      if (side > 0) this.quad(mat, a, b, e, d); else this.quad(mat, a, d, e, b);
    }
  }
  /** Box with chamfered long edges. */
  box(mat: Mat, c: V3, s: V3, opts: { mirror?: boolean; taper?: number; rotX?: number; shearY?: number } = {}): void {
    const { mirror = false, taper = 1, rotX = 0, shearY = 0 } = opts;
    const [hx, hy, hz] = [s[0] / 2, s[1] / 2, s[2] / 2], co = Math.cos(rotX), si = Math.sin(rotX);
    const p = (x: number, y: number, z: number): V3 => {
      const k = z > 0 ? taper : 1, yy = y * hy * k + shearY * z * hz, zz = z * hz;
      return [c[0] + x * hx * k, c[1] + yy * co - zz * si, c[2] + yy * si + zz * co];
    };
    const F: [V3, V3, V3, V3][] = [
      [p(1, -1, -1), p(1, 1, -1), p(1, 1, 1), p(1, -1, 1)], [p(-1, 1, -1), p(-1, -1, -1), p(-1, -1, 1), p(-1, 1, 1)],
      [p(-1, -1, -1), p(1, -1, -1), p(1, -1, 1), p(-1, -1, 1)], [p(1, 1, -1), p(-1, 1, -1), p(-1, 1, 1), p(1, 1, 1)],
      [p(-1, -1, 1), p(1, -1, 1), p(1, 1, 1), p(-1, 1, 1)], [p(-1, 1, -1), p(1, 1, -1), p(1, -1, -1), p(-1, -1, -1)],
    ];
    for (const f of F) this.quad(mat, f[0], f[1], f[2], f[3], mirror);
  }
  /** Round tube along a polyline. */
  tube(mat: Mat, pts: V3[], r: number, seg = 10, mirror = false): void {
    const rings = pts.map((p, i) => {
      const d = norm(sub(pts[Math.min(i + 1, pts.length - 1)], pts[Math.max(i - 1, 0)]));
      const u = norm(cross(d, Math.abs(d[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1])), v = cross(d, u);
      return Array.from({ length: seg }, (_, k): V3 => {
        const a = (k / seg) * Math.PI * 2;
        return add(add(p, u, Math.cos(a) * r), v, Math.sin(a) * r);
      });
    });
    for (let i = 0; i + 1 < rings.length; i++) for (let k = 0; k < seg; k++) {
      const n = (k + 1) % seg;
      this.quad(mat, rings[i][k], rings[i][n], rings[i + 1][n], rings[i + 1][k], mirror);
    }
    const a = rings[0], b = rings[rings.length - 1];
    for (let k = 1; k + 1 < seg; k++) { this.tri(mat, a[0], a[k + 1], a[k], mirror); this.tri(mat, b[0], b[k], b[k + 1], mirror); }
  }

  /** Weld, then smooth normals across edges flatter than the crease angle. */
  build(creaseDeg = 38): Mesh[] {
    const out: Mesh[] = [], cosC = Math.cos((creaseDeg * Math.PI) / 180);
    for (const [mat, t] of this.tris) {
      const nTri = t.length / 9, fn = new Float32Array(nTri * 3), area = new Float32Array(nTri);
      const ids = new Map<number, number>(), vid = new Uint32Array(nTri * 3), at: number[][] = [];
      for (let i = 0; i < nTri; i++) {
        const o = i * 9;
        const a: V3 = [t[o], t[o + 1], t[o + 2]], b: V3 = [t[o + 3], t[o + 4], t[o + 5]], c: V3 = [t[o + 6], t[o + 7], t[o + 8]];
        const n = cross(sub(b, a), sub(c, a)), l = len(n) || 1;
        fn.set([n[0] / l, n[1] / l, n[2] / l], i * 3); area[i] = l;
        for (let k = 0; k < 3; k++) {
          const key = ((Math.round(t[o + k * 3] * 5e3) + 32768) * 65536 + Math.round(t[o + k * 3 + 1] * 5e3) + 32768) * 65536 + Math.round(t[o + k * 3 + 2] * 5e3) + 32768; // 0.2 mm grid, good for cars up to 13 m
          let id = ids.get(key);
          if (id === undefined) { id = at.length; ids.set(key, id); at.push([]); }
          vid[i * 3 + k] = id; at[id].push(i);
        }
      }
      const pos: number[] = [], nor: number[] = [], uv: number[] = [], index = new Uint32Array(nTri * 3), seen = new Map<number, number>();
      for (let i = 0; i < nTri; i++) for (let k = 0; k < 3; k++) {
        const id = vid[i * 3 + k], x = fn[i * 3], y = fn[i * 3 + 1], z = fn[i * 3 + 2];
        let nx = 0, ny = 0, nz = 0;
        for (const j of at[id]) {
          const jx = fn[j * 3], jy = fn[j * 3 + 1], jz = fn[j * 3 + 2];
          if (jx * x + jy * y + jz * z >= cosC) { nx += jx * area[j]; ny += jy * area[j]; nz += jz * area[j]; }
        }
        const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
        const key = ((id * 401 + Math.round(nx * 200) + 200) * 401 + Math.round(ny * 200) + 200) * 401 + Math.round(nz * 200) + 200;
        let w = seen.get(key);
        if (w === undefined) {
          w = pos.length / 3; seen.set(key, w);
          const o = i * 9 + k * 3;
          pos.push(t[o], t[o + 1], t[o + 2]); nor.push(nx, ny, nz); 
          // Woven and meshed materials are laid on from whichever side they face; painted patterns run on around the car.
          const ax = Math.abs(x), ay = Math.abs(y), az = Math.abs(z);
          const g = mat === 'mesh' || mat === 'trim' ? 1 / WEAVE_TILE[mat] : 0;
          if (!g) uv.push(t[o + 1] * 0.5, t[o + 2] * 0.5 + t[o] * 0.25);
          else if (ax >= ay && ax >= az) uv.push(t[o + 1] * g, t[o + 2] * g); else if (ay >= az) uv.push(t[o] * g, t[o + 2] * g); else uv.push(t[o] * g, t[o + 1] * g);
        }
        index[i * 3 + k] = w;
      }
      out.push({ mat, position: new Float32Array(pos), normal: new Float32Array(nor), uv: new Float32Array(uv), index });
    }
    return out;
  }
}

/** Casts axis-aligned rays at a soup, so lights, seams and stripes can be laid onto the finished bodywork. */
export type Dir = 'front' | 'rear' | 'side' | 'top';
export interface Hit { p: V3; n: V3; mat: Mat }
const AXES: Record<Dir, { a: 0 | 1; b: 1 | 2; d: 0 | 1 | 2; sign: 1 | -1 }> = {
  front: { a: 0, b: 2, d: 1, sign: -1 }, rear: { a: 0, b: 2, d: 1, sign: 1 }, side: { a: 1, b: 2, d: 0, sign: 1 }, top: { a: 0, b: 1, d: 2, sign: 1 },
};
export class Projector {
  private list: { t: V3[]; n: V3; mat: Mat }[] = [];
  private bins: Partial<Record<Dir, Map<number, number[]>>> = {};
  private static C = 0.1;
  constructor(soup: Soup) {
    for (const [mat, t] of soup.tris) for (let i = 0; i < t.length; i += 9) {
      const tri: V3[] = [[t[i], t[i + 1], t[i + 2]], [t[i + 3], t[i + 4], t[i + 5]], [t[i + 6], t[i + 7], t[i + 8]]];
      this.list.push({ t: tri, n: norm(cross(sub(tri[1], tri[0]), sub(tri[2], tri[0]))), mat });
    }
  }
  private grid(dir: Dir): Map<number, number[]> {
    let g = this.bins[dir];
    if (g) return g;
    g = this.bins[dir] = new Map();
    const { a, b, d, sign } = AXES[dir], C = Projector.C;
    this.list.forEach((f, i) => {
      if (f.n[d] * sign <= 0.01) return;
      const A = f.t.map((v) => Math.floor(v[a] / C)), B = f.t.map((v) => Math.floor(v[b] / C));
      for (let u = Math.min(...A); u <= Math.max(...A); u++) for (let w = Math.min(...B); w <= Math.max(...B); w++) {
        const k = u * 1000 + w, l = g!.get(k);
        if (l) l.push(i); else g!.set(k, [i]);
      }
    });
    return g;
  }
  cast(dir: Dir, u: number, w: number): Hit | null {
    const { a, b, d, sign } = AXES[dir], C = Projector.C;
    let best: Hit | null = null;
    for (const i of this.grid(dir).get(Math.floor(u / C) * 1000 + Math.floor(w / C)) ?? []) {
      const { t, n, mat } = this.list[i], [p, q, r] = t;
      const det = (q[a] - p[a]) * (r[b] - p[b]) - (r[a] - p[a]) * (q[b] - p[b]);
      if (Math.abs(det) < 1e-12) continue;
      const s = ((u - p[a]) * (r[b] - p[b]) - (r[a] - p[a]) * (w - p[b])) / det;
      const v = ((q[a] - p[a]) * (w - p[b]) - (u - p[a]) * (q[b] - p[b])) / det;
      if (s < -1e-5 || v < -1e-5 || s + v > 1.00001) continue;
      const h = p[d] + s * (q[d] - p[d]) + v * (r[d] - p[d]);
      if (!best || (h - best.p[d]) * sign > 0) {
        const pt: V3 = [0, 0, 0]; pt[a] = u; pt[b] = w; pt[d] = h;
        best = { p: pt, n, mat };
      }
    }
    return best;
  }
}

/** Monotone cubic through control points. */
export function curve(pts: [number, number][]): (x: number) => number {
  const n = pts.length, d: number[] = [], m: number[] = [];
  for (let i = 0; i + 1 < n; i++) d.push((pts[i + 1][1] - pts[i][1]) / (pts[i + 1][0] - pts[i][0]));
  for (let i = 0; i < n; i++) m.push(i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]));
  return (x) => {
    if (x <= pts[0][0]) return pts[0][1];
    if (x >= pts[n - 1][0]) return pts[n - 1][1];
    let i = 0; while (x > pts[i + 1][0]) i++;
    const h = pts[i + 1][0] - pts[i][0], t = (x - pts[i][0]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * pts[i][1] + (t3 - 2 * t2 + t) * h * m[i] + (3 * t2 - 2 * t3) * pts[i + 1][1] + (t3 - t2) * h * m[i + 1];
  };
}
