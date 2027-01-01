/**
 * A small stand-in for BeamNG's solver: point masses, damped springs, 2000 Hz symplectic Euler.
 * It reads the exported jbeam text, not our internal structures, so it also proves the file says what we mean.
 * Tyres are simplified to vertical springs at the axle nodes. This checks structure, not final handling.
 */
type Part = Record<string, unknown>;
type Cell = string | number | Record<string, unknown>;
export const DT = 1 / 2000;

export function rows(table: unknown): { cells: Cell[]; props: Record<string, unknown> }[] {
  const out: { cells: Cell[]; props: Record<string, unknown> }[] = [], props: Record<string, unknown> = {};
  for (const r of (table as unknown[]).slice(1)) {
    if (Array.isArray(r)) { const tail = r[r.length - 1], own = tail && typeof tail === 'object' && !Array.isArray(tail); out.push({ cells: own ? r.slice(0, -1) : r, props: { ...props, ...(own ? tail : {}) } }); } else Object.assign(props, r);
  }
  return out;
}

interface B { a: number; b: number; k: number; c: number; cr: number; L: number; L0: number; kind: 'n' | 's' | 'h'; lo: number; hi: number; kl: number; deform: number; factor: number }
export class Sim {
  ids = new Map<string, number>(); x: Float64Array; v: Float64Array; m: Float64Array; beams: B[] = []; wheels: { name: string; o: number; i: number; R: number }[] = [];
  steer = 0; input = 0; peak = 0; ground = true; /** nodes that can stand on the ground, such as a trailer's jack */ feet: number[] = [];
  constructor(part: Part) {
    const ns = rows(part.nodes), n = ns.length;
    this.x = new Float64Array(n * 3); this.v = new Float64Array(n * 3); this.m = new Float64Array(n);
    ns.forEach((r, i) => { this.ids.set(String(r.cells[0]), i); this.x.set(r.cells.slice(1, 4) as number[], i * 3); this.m[i] = Number(r.props.nodeWeight) + (r.props.engineGroup === 'fuel' ? 19 : 0); });
    const add = (r: { cells: Cell[]; props: Record<string, unknown> }, kind: B['kind']) => {
      const p = r.props, a = this.id(r.cells[0]), b = this.id(r.cells[1]), L = this.dist(a, b), N = (k: string, d = 0) => (p[k] === undefined ? d : Number(p[k]));
      this.beams.push({ a, b, k: N('beamSpring'), c: N('beamDamp'), cr: N('beamDampRebound', N('beamDamp')), L: L + N('precompressionRange'), L0: L, kind, lo: L - N('shortBoundRange', 9), hi: L + N('longBoundRange', 9), kl: N('beamLimitSpring'), deform: N('beamDeform', Infinity), factor: N('factor') });
    };
    for (const r of rows(part.beams)) add(r, r.props.beamType === '|BOUNDED' ? 's' : 'n');
    for (const r of rows(part.hydros)) add(r, 'h');
    for (const r of rows(part.pressureWheels)) {
      const o = this.id(r.cells[3]), i = this.id(r.cells[4]), w = Number(r.props.numRays) * 2 * (Number(r.props.hubNodeWeight) + Number(r.props.nodeWeight));
      this.m[o] += w / 2; this.m[i] += w / 2; this.wheels.push({ name: String(r.cells[0]), o, i, R: Number(r.props.radius) });
    }
  }
  id(c: Cell): number { const i = this.ids.get(String(c)); if (i === undefined) throw new Error(`unknown node ${String(c)}`); return i; }
  dist(a: number, b: number): number { const x = this.x; return Math.hypot(x[a * 3] - x[b * 3], x[a * 3 + 1] - x[b * 3 + 1], x[a * 3 + 2] - x[b * 3 + 2]); }
  get mass(): number { return this.m.reduce((a, b) => a + b, 0); }
  run(seconds: number): void {
    const { x, v, m, beams } = this, f = new Float64Array(x.length), heavy = Math.max(1, this.mass / 1400); // heavy vehicles run stiffer, higher-pressure tires
    for (let s = 0, N = Math.round(seconds / DT); s < N; s++) {
      this.input += Math.max(-2 * DT, Math.min(2 * DT, this.steer - this.input)); // same rate limit as the exported hydros
      for (let i = 0; i < m.length; i++) { f[i * 3] = f[i * 3 + 1] = 0; f[i * 3 + 2] = -9.81 * m[i]; }
      for (const b of beams) {
        const a = b.a * 3, c = b.b * 3, dx = x[a] - x[c], dy = x[a + 1] - x[c + 1], dz = x[a + 2] - x[c + 2], l = Math.sqrt(dx * dx + dy * dy + dz * dz);
        const rate = ((v[a] - v[c]) * dx + (v[a + 1] - v[c + 1]) * dy + (v[a + 2] - v[c + 2]) * dz) / l;
        const rest = b.kind === 'h' ? b.L * (1 + b.factor * this.input) : b.L;
        let F = b.k * (rest - l) - (rate > 0 ? b.cr : b.c) * rate;
        if (b.kind === 's') { if (l < b.lo) F += b.kl * (b.lo - l); if (l > b.hi) F -= b.kl * (l - b.hi); } else if (b.deform < Infinity) this.peak = Math.max(this.peak, Math.abs(F) / b.deform);
        const q = F / l; f[a] += q * dx; f[a + 1] += q * dy; f[a + 2] += q * dz; f[c] -= q * dx; f[c + 1] -= q * dy; f[c + 2] -= q * dz;
      }
      if (this.ground) for (const w of this.wheels) for (const n of [w.o, w.i]) {
        const i = n * 3, pen = w.R - x[i + 2];
        if (pen > 0) { const N2 = Math.max(0, (125000 * pen - 300 * v[i + 2]) * heavy); f[i + 2] += N2; f[i] -= 400 * heavy * v[i]; f[i + 1] -= 400 * heavy * v[i + 1]; }
      }
      for (const n of this.feet) { const i = n * 3; if (x[i + 2] < 0) { f[i + 2] += Math.max(0, -4e5 * heavy * x[i + 2] - 5000 * heavy * v[i + 2]); f[i] -= 400 * heavy * v[i]; f[i + 1] -= 400 * heavy * v[i + 1]; } }
      for (let i = 0; i < m.length; i++) for (let k = 0; k < 3; k++) { const j = i * 3 + k; v[j] += (f[j] / m[i]) * DT; x[j] += v[j] * DT; }
    }
  }
  /** Wheel heading in degrees, + is to the right. Forward is -y and left is +x. */
  heading(name: string): number {
    const w = this.wheels.find((q) => q.name === name)!, s = name[1] === 'L' ? 1 : -1;
    const ax = (this.x[w.o * 3] - this.x[w.i * 3]) * s, ay = (this.x[w.o * 3 + 1] - this.x[w.i * 3 + 1]) * s;
    return (Math.atan2(-ay, ax) * 180) / Math.PI;
  }
  /** Highest natural frequency (rad/s) by power iteration. Explicit stepping needs w * dt < 2. */
  maxFreq(): number {
    const { m, beams, x } = this, n = x.length; let u = Float64Array.from({ length: n }, (_, i) => Math.sin(i * 12.9898) + 0.01), l = 0;
    for (let it = 0; it < 250; it++) {
      const y = new Float64Array(n);
      for (const b of beams) {
        const a = b.a * 3, c = b.b * 3, d = [x[a] - x[c], x[a + 1] - x[c + 1], x[a + 2] - x[c + 2]], L = Math.hypot(...d); let s = 0;
        for (let k = 0; k < 3; k++) s += ((u[a + k] - u[c + k]) * d[k]) / L;
        for (let k = 0; k < 3; k++) { const q = (b.k * s * d[k]) / L; y[a + k] += q; y[c + k] -= q; }
      }
      for (let i = 0; i < n; i++) y[i] /= m[Math.floor(i / 3)];
      l = Math.hypot(...y); u = y.map((q) => q / l);
    }
    return Math.sqrt(l);
  }
}
