import { rows } from './softbody';

/* A second, heavier simulator. The one in softbody.ts treats each wheel as two weights on an axle, which cannot show anything
 * that depends on a wheel turning. This one builds every wheel the way BeamNG documents its pressure wheels (rim ring, tire ring,
 * sidewall, tread and air pressure) and lets the whole car roll on them. */
type Part = Record<string, unknown>;
const DT = 1 / 2000, G = 9.81, GRIP_SPEED = 0.25;

interface Ring { name: string; o: number; i: number; rim: number; tire: number; rays: number; R: number; psi: number; mu: number; brake: number }

export class Roller {
  ids = new Map<string, number>(); x: Float64Array; v: Float64Array; m: Float64Array; wheels: Ring[] = [];
  steer = 0; input = 0; /** total drive torque, Nm, shared by the driven wheels */ drive = 0; n = 0; private count = 0;
  private a: Int32Array; private b: Int32Array; private L: Float64Array; private k: Float64Array; private c: Float64Array; private kx: Float64Array; private cx: Float64Array; private lo: Float64Array; private hi: Float64Array; private kl: Float64Array; private fac: Float64Array;
  private f: Float64Array; private driven: Set<string>;

  /** hitch ball and coupler, when towing */ private hook: [number, number] | null = null; private feet = 0;
  private src: Int32Array; // what moves a hydro: 0 steering, 1 a trailer's jack

  constructor(part: Part, trailer?: Part) {
    const pos: number[] = [], mass: number[] = [], B: number[][] = [];
    const node = (p: number[], w: number) => { pos.push(...p); mass.push(w); return mass.length - 1; };
    const load = (part: Part, pre: string, off: number[]) => {
    for (const r of rows(part.nodes)) this.ids.set(pre + String(r.cells[0]), node((r.cells.slice(1, 4) as number[]).map((v, k) => v + off[k]), Number(r.props.nodeWeight) + (r.props.engineGroup === 'fuel' ? 19 : 0)));
    const id = (q: unknown) => this.ids.get(pre + String(q))!, len = (a: number, b: number) => Math.hypot(pos[a * 3] - pos[b * 3], pos[a * 3 + 1] - pos[b * 3 + 1], pos[a * 3 + 2] - pos[b * 3 + 2]);
    // a, b, rest, spring, damp, spring stretched, damp stretched (or rebounding), low stop, high stop, stop spring, steering factor
    for (const s of ['beams', 'hydros']) for (const r of rows(part[s])) {
      const a = id(r.cells[0]), b = id(r.cells[1]), l = len(a, b), q = (k: string, d = 0) => (r.props[k] === undefined ? d : Number(r.props[k])), bounded = r.props.beamType === '|BOUNDED';
      B.push([a, b, l + q('precompressionRange'), q('beamSpring'), q('beamDamp'), q('beamSpring'), q('beamDampRebound', q('beamDamp')), bounded ? l - q('shortBoundRange') : 0, bounded ? l + q('longBoundRange') : 99, q('beamLimitSpring'), s === 'hydros' ? q('factor') : 0, r.props.inputSource === 'feet' ? 1 : 0]);
    }
    for (const r of rows(part.pressureWheels)) {
      const p = r.props, q = (k: string, d = 0) => (p[k] === undefined ? d : Number(p[k])), o = id(r.cells[3]), i = id(r.cells[4]), N = q('numRays'), R = q('radius'), hr = q('hubRadius');
      const at = (a: number, k: number) => pos[a * 3 + k], mid = [0, 1, 2].map((k) => (at(o, k) + at(i, k)) / 2), ax = [0, 1, 2].map((k) => (at(o, k) - at(i, k)) / len(o, i));
      const ring = (rad: number, width: number, w: number) => { const first = mass.length; for (let j = 0; j < N * 2; j++) { const t = (Math.PI * j) / N, side = j % 2 ? -1 : 1; node([mid[0] + ax[0] * side * width / 2, mid[1] + Math.sin(t) * rad, mid[2] + ax[2] * side * width / 2 + Math.cos(t) * rad], w); } return first; };
      const h = ring(hr, q('hubWidth'), q('hubNodeWeight')), t = ring(R, q('tireWidth'), q('nodeWeight')), M = N * 2, at2 = (f: number, j: number) => f + ((j + M) % M);
      const link = (a: number, b: number, name: string, stretch = false) => { const s = q(`${name}BeamSpring`), c = q(`${name}BeamDamp`); B.push([a, b, len(a, b) * q(`${name}BeamPrecompression`, 1), s, c, stretch ? q(`${name}BeamSpringExpansion`, s) : s, stretch ? q(`${name}BeamDampExpansion`, c) : c, 0, 99, 0, 0, 0]); };
      for (let j = 0; j < M; j++) { // even = outer side, odd = inner side
        link(at2(h, j), o, 'hubSide'); link(at2(h, j), i, 'hubSide');
        link(at2(h, j), at2(h, j + 1), 'hubTread'); link(at2(h, j), at2(h, j + 2), 'hubPeriphery');
        link(at2(h, j), at2(t, j), 'wheelSide', true); link(at2(h, j), at2(t, j + 2), 'wheelSide', true); link(at2(h, j + 2), at2(t, j), 'wheelSide', true);
        link(at2(h, j), at2(t, j + 1), 'wheelReinf'); link(at2(h, j + 1), at2(t, j), 'wheelReinf');
        link(at2(t, j), at2(t, j + 1), 'wheelTread'); link(at2(t, j), at2(t, j + 3), 'wheelTreadReinf');
        link(at2(t, j), at2(t, j + 2), 'wheelPeriphery'); link(at2(t, j), at2(t, j + 4), 'wheelPeripheryReinf');
      }
      this.wheels.push({ name: pre + String(r.cells[0]), o, i, rim: h, tire: t, rays: N, R, psi: q('pressurePSI'), mu: q('frictionCoef'), brake: 0 });
    }
    };
    load(part, '', [0, 0, 0]);
    if (trailer) { // parked with the coupler right on the ball, and hooked up
      const at = (p: Part, n: string) => rows(p.nodes).find((r) => r.cells[0] === n)!.cells.slice(1, 4) as number[], ball = at(part, 'tw'), tg = at(trailer, 'tg');
      load(trailer, 't:', ball.map((v, k) => v - tg[k])); this.hook = [this.ids.get('tw')!, this.ids.get('t:tg')!];
    }
    this.n = mass.length; this.x = Float64Array.from(pos); this.v = new Float64Array(pos.length); this.m = Float64Array.from(mass); this.f = new Float64Array(pos.length); this.count = B.length;
    const col = (i: number) => Float64Array.from(B, (q) => q[i]);
    this.a = Int32Array.from(B, (q) => q[0] * 3); this.b = Int32Array.from(B, (q) => q[1] * 3);
    [this.L, this.k, this.c, this.kx, this.cx, this.lo, this.hi, this.kl, this.fac] = [2, 3, 4, 5, 6, 7, 8, 9, 10].map(col); this.src = Int32Array.from(B, (q) => q[11]);
    this.driven = new Set(rows(part.powertrain).filter((r) => r.props.connectedWheel).map((r) => String(r.props.connectedWheel)));
  }

  /** Set the whole car rolling forward (-y) at a speed in m/s. */
  launch(speed: number): void {
    for (let i = 0; i < this.n; i++) this.v[i * 3 + 1] -= speed;
    for (const w of this.wheels) for (const first of [w.rim, w.tire]) for (let j = first; j < first + w.rays * 2; j++) {
      const c = (k: number) => (this.x[w.o * 3 + k] + this.x[w.i * 3 + k]) / 2, om = speed / (w.R * 0.985); // rolling forward: the top moves forward
      this.v[j * 3 + 1] -= om * (this.x[j * 3 + 2] - c(2)); this.v[j * 3 + 2] += om * (this.x[j * 3 + 1] - c(1));
    }
  }

  run(seconds: number, each?: () => void): void {
    const { x, v, m, f, a, b, L, k, c, kx, cx, lo, hi, kl, fac, src, count, n, hook } = this;
    for (let s = 0, S = Math.round(seconds / DT); s < S; s++) {
      this.input += Math.max(-2 * DT, Math.min(2 * DT, this.steer - this.input));
      if (hook) this.feet = Math.min(1, this.feet + 0.8 * DT);
      for (let i = 0; i < n; i++) { f[i * 3] = f[i * 3 + 1] = 0; f[i * 3 + 2] = -G * m[i]; }
      for (let q = 0; q < count; q++) {
        const A = a[q], C = b[q], dx = x[A] - x[C], dy = x[A + 1] - x[C + 1], dz = x[A + 2] - x[C + 2], l = Math.sqrt(dx * dx + dy * dy + dz * dz);
        const rate = ((v[A] - v[C]) * dx + (v[A + 1] - v[C + 1]) * dy + (v[A + 2] - v[C + 2]) * dz) / l, d = (fac[q] ? L[q] * (1 + fac[q] * (src[q] ? this.feet : this.input)) : L[q]) - l;
        let F = (d < 0 ? kx[q] : k[q]) * d - (kl[q] ? (rate > 0 ? cx[q] : c[q]) : d < 0 ? cx[q] : c[q]) * rate;
        if (kl[q]) { if (l < lo[q]) F += kl[q] * (lo[q] - l); else if (l > hi[q]) F -= kl[q] * (l - hi[q]); }
        F /= l; f[A] += F * dx; f[A + 1] += F * dy; f[A + 2] += F * dz; f[C] -= F * dx; f[C + 1] -= F * dy; f[C + 2] -= F * dz;
      }
      if (hook) for (let e = 0; e < 3; e++) { const A = hook[0] * 3 + e, C = hook[1] * 3 + e, F = 2e6 * (x[A] - x[C]) + 1200 * (v[A] - v[C]); f[A] -= F; f[C] += F; }
      for (const w of this.wheels) this.wheel(w);
      for (let i = 0; i < n; i++) { const q = DT / m[i], j = i * 3; for (let e = j; e < j + 3; e++) { v[e] += f[e] * q; x[e] += v[e] * DT; } }
      each?.();
    }
  }

  private press(a: number, b: number, c: number, P: number): void { // air pushes out along the face normal
    const { x, f } = this, A = a * 3, B = b * 3, C = c * 3, ux = x[B] - x[A], uy = x[B + 1] - x[A + 1], uz = x[B + 2] - x[A + 2], wx = x[C] - x[A], wy = x[C + 1] - x[A + 1], wz = x[C + 2] - x[A + 2], q = P / 6;
    const nx = (uy * wz - uz * wy) * q, ny = (uz * wx - ux * wz) * q, nz = (ux * wy - uy * wx) * q;
    for (const e of [A, B, C]) { f[e] += nx; f[e + 1] += ny; f[e + 2] += nz; }
  }
  private wheel(w: Ring): void {
    const { x, v, f, m } = this, M = w.rays * 2, P = w.psi * 6895, flip = x[w.o * 3] > x[w.i * 3];
    const face = (a: number, b: number, c: number) => (flip ? this.press(a, b, c, P) : this.press(a, c, b, P));
    for (let j = 0; j < M; j++) {
      const t0 = w.tire + j, t1 = w.tire + ((j + 1) % M), t2 = w.tire + ((j + 2) % M), h0 = w.rim + j, h2 = w.rim + ((j + 2) % M);
      if (j % 2) { face(t0, t1, t2); face(h0, t0, t2); face(h0, t2, h2); } else { face(t0, t2, t1); face(h0, t2, t0); face(h0, h2, t2); }
    }
    for (let j = w.tire; j < w.tire + M; j++) {
      const i = j * 3, pen = -x[i + 2];
      if (pen <= 0) continue;
      const N = Math.max(0, m[j] * 1.2e6 * pen - m[j] * 700 * v[i + 2]), sp = Math.hypot(v[i], v[i + 1]), g = (w.mu * N) / Math.max(sp, GRIP_SPEED);
      const cap = (m[j] / DT) * 0.5, q = Math.min(g, cap); f[i + 2] += N; f[i] -= q * v[i]; f[i + 1] -= q * v[i + 1];
    }
    const T = (this.driven.has(w.name) ? this.drive / this.driven.size : 0) - w.brake;
    if (T) { // pairs of forces around the rim
      const cy = (x[w.o * 3 + 1] + x[w.i * 3 + 1]) / 2, cz = (x[w.o * 3 + 2] + x[w.i * 3 + 2]) / 2; let I = 0;
      for (let j = w.rim; j < w.rim + M; j++) I += (x[j * 3 + 1] - cy) ** 2 + (x[j * 3 + 2] - cz) ** 2;
      for (let j = w.rim; j < w.rim + M; j++) { f[j * 3 + 1] -= (T / I) * (x[j * 3 + 2] - cz); f[j * 3 + 2] += (T / I) * (x[j * 3 + 1] - cy); }
    }
  }
  /** Direction a wheel points, degrees, + is to the right, in the world. */
  heading(name: string): number { const w = this.wheels.find((q) => q.name === name)!, x = this.x, s = name.replace('t:', '')[1] === 'L' ? 1 : -1; return (Math.atan2(-s * (x[w.o * 3 + 1] - x[w.i * 3 + 1]), s * (x[w.o * 3] - x[w.i * 3])) * 180) / Math.PI; }
  lean(name: string): number { const w = this.wheels.find((q) => q.name === name)!, x = this.x, s = name.replace('t:', '')[1] === 'L' ? 1 : -1; return (Math.atan2(x[w.o * 3 + 2] - x[w.i * 3 + 2], s * (x[w.o * 3] - x[w.i * 3])) * 180) / Math.PI; }
  /** Direction the body points, same sign as heading(). */
  get yaw(): number { const a = this.ids.get('fc1')! * 3, b = this.ids.get('fc5')! * 3, x = this.x; return (Math.atan2(-(x[a] - x[b]), x[b + 1] - x[a + 1]) * 180) / Math.PI; }
  /** Direction a towed trailer points. */
  get trailerYaw(): number { const a = this.ids.get('t:bc0')! * 3, b = this.ids.get('t:bc3')! * 3, x = this.x; return (Math.atan2(-(x[a] - x[b]), x[b + 1] - x[a + 1]) * 180) / Math.PI; }
  get speed(): number { return -this.v[this.ids.get('fc3')! * 3 + 1]; }
  /** Stiffest vibration, as spring force and damping against the step length. Explicit stepping breaks down as this nears 2. */
  limit(only?: (i: number) => boolean): { wdt: number; at: number } {
    const { x, m, a, b, k, kx, n, count } = this, u = new Float64Array(n * 3).map((_, i) => Math.sin(i * 7.3 + 1)), y = new Float64Array(n * 3); let lam = 0, best = 0;
    for (let it = 0; it < 250; it++) {
      y.fill(0);
      for (let q = 0; q < count; q++) { const A = a[q], C = b[q]; if (only && !(only(A / 3) || only(C / 3))) continue; const dx = x[A] - x[C], dy = x[A + 1] - x[C + 1], dz = x[A + 2] - x[C + 2], l2 = dx * dx + dy * dy + dz * dz, s = (Math.max(k[q], kx[q]) * ((u[A] - u[C]) * dx + (u[A + 1] - u[C + 1]) * dy + (u[A + 2] - u[C + 2]) * dz)) / l2; y[A] += s * dx; y[A + 1] += s * dy; y[A + 2] += s * dz; y[C] -= s * dx; y[C + 1] -= s * dy; y[C + 2] -= s * dz; }
      let g = 0; for (let i = 0; i < n * 3; i++) { y[i] /= m[(i / 3) | 0]; g += y[i] * y[i]; } lam = Math.sqrt(g); best = 0; let top = 0;
      for (let i = 0; i < n * 3; i++) { u[i] = y[i] / lam; if (Math.abs(u[i]) > top) { top = Math.abs(u[i]); best = (i / 3) | 0; } }
    }
    return { wdt: Math.sqrt(lam) * DT, at: best };
  }
  get ok(): boolean { return this.x.every((q) => Number.isFinite(q)); }
}
