import type { V3 } from '../geometry/mesh';

/** The soft-body skeleton: point masses joined by springs. */
export interface Node { id: string; p: V3; w: number; group: string; fuel?: boolean; /** anything else the game needs to know about it */ extra?: Record<string, unknown> }
export interface Beam { a: string; b: string; k: number; c: number; deform: number; strength: number; kind: 'body' | 'arm' | 'steer' | 'shock'; factor?: number; pre?: number; cRebound?: number }

/** BeamNG steps physics at a fixed 2000 Hz. Springs too stiff for the mass they hang on blow up, so each node gets a stiffness budget. */
const BUDGET = 7e6; // sum of spring rates per kg
export const STEER_LOCK = (34 * Math.PI) / 180;

/** Collects nodes, beams and collision triangles. Cars and trailers are both built with one. */
export class Kit {
  nodes: Node[] = []; beams: Beam[] = []; tris: [string, string, string][] = [];
  at = new Map<string, Node>(); /** positions as drawn, before any crazy bending */ raw = new Map<string, V3>();
  private joined = new Set<string>();
  constructor(private place: (v: V3, group: string) => V3) {}

  node = (id: string, v: V3, w: number, group: string): string => { const n = { id, p: this.place(v, group), w, group }; this.raw.set(id, v); this.nodes.push(n); this.at.set(id, n); return id; };
  beam = (a: string, b: string, o: Partial<Beam> & Pick<Beam, 'k' | 'deform'>): void => {
    const key = a < b ? `${a}|${b}` : `${b}|${a}`;
    if (a === b || this.joined.has(key)) return;
    this.joined.add(key);
    this.beams.push({ a, b, c: 0, strength: o.deform * 4, kind: 'body', ...o });
  };
  all(a: string[], b: string[], k: number, deform: number): void { for (const i of a) for (const j of b) this.beam(i, j, { k, deform }); }

  /** Soften springs until every node is inside its budget, and damp them to match. */
  budget(): void {
    const load = new Map<string, number>(), { beams, at } = this;
    for (const b of beams) if (b.kind !== 'shock') for (const id of [b.a, b.b]) load.set(id, (load.get(id) ?? 0) + b.k);
    const room = (id: string) => Math.min(1, (BUDGET * at.get(id)!.w) / (load.get(id) ?? 1));
    for (const b of beams) if (b.kind !== 'shock') { b.k = Math.round(b.k * Math.min(room(b.a), room(b.b))); b.c = +(b.k * 6e-5).toFixed(1); }
  }
  /** Triangles that face away from a centre. */
  skin(centre: V3): { tri: (a: string, b: string, c: string) => void; quad: (a: string, b: string, c: string, d: string) => void } {
    const tri = (a: string, b: string, c: string) => {
      const [p, q, r] = [a, b, c].map((i) => this.raw.get(i)!), u = q.map((v, i) => v - p[i]), v = r.map((w, i) => w - p[i]);
      const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
      const o = p.map((x, i) => (x + q[i] + r[i]) / 3 - centre[i]);
      this.tris.push(n[0] * o[0] + n[1] * o[1] + n[2] * o[2] >= 0 ? [a, b, c] : [a, c, b]);
    };
    return { tri, quad: (a, b, c, d) => { tri(a, b, c); tri(a, c, d); } };
  }
  round(): void { for (const n of this.nodes) { n.p = n.p.map((v) => +v.toFixed(4)) as V3; n.w = +n.w.toFixed(3); } }
}

export interface CornerSpec {
  /** id prefix and node group */ q: string; hub: string;
  sx: 1 | -1; /** axle centre */ x: number; y: number; R: number;
  /** wheel centre from the axle centre */ xw: number; reach: number; caster: number;
  /** how far the top of the spring sits above the upper arm */ strut: number;
  /** hub mass unit */ up: number; /** vehicle size against a 1400 kg car */ m: number; /** body stiffness */ K: number;
  /** share of normal steering, 0 for none */ turn: number;
}
/** One double-wishbone corner. The caller ties `mounts` to the body, then hangs the spring between hl and mounts[5]. */
export function addCorner({ node, beam }: Kit, o: CornerSpec): { hl: string; hu: string; wi: string; wo: string; mounts: string[] } {
  const { q, hub: group, sx, y, R, xw, reach, caster, up, m, K, turn } = o, kp = xw - 0.09, arm = Math.min(0.36, kp - 0.2), xi = kp - arm;
  const n = (id: string, x: number, yy: number, z: number, w: number, g: string) => node(`${q}_${id}`, [sx * x + o.x, yy, z], w, g);
  const hl = n('hl', kp, y - caster, R - reach, up * 1.1, group), hu = n('hu', kp, y + caster, R + reach, up * 1.0, group);
  const ht = n('ht', kp, y + 0.14, R, up * 0.7, group), wi = n('wi', xw - 0.1, y, R, up * 1.1, group), wo = n('wo', xw + 0.1, y, R, up * 1.1, group);
  const hub = [hl, hu, ht, wi, wo];
  for (const a of hub) for (const b of hub) beam(a, b, { k: 3.2e6 * m, deform: 160000 * m, kind: 'arm' });
  const hp = [
    n('a1', xi, y - 0.2, R - reach, 1, 'mount'), n('a2', xi, y + 0.2, R - reach, 1, 'mount'), n('b1', xi, y - 0.2, R + reach, 1, 'mount'), n('b2', xi, y + 0.2, R + reach, 1, 'mount'),
    n('ti', xi, y + 0.14, R, 0.8, 'mount'), n('st', kp - 0.1, y, R + reach + o.strut, 1, 'mount'),
  ];
  const arm1 = (a: string, b: string) => beam(a, b, { k: 2.6e6 * m, deform: 110000 * m, strength: 260000 * m, kind: 'arm' });
  arm1(hl, hp[0]); arm1(hl, hp[1]); arm1(hu, hp[2]); arm1(hu, hp[3]);
  // The rack sits behind the axle. +1 input is a right turn, which pushes the left rod out and pulls the right one in.
  if (turn) beam(ht, hp[4], { k: 2.2e6 * m, deform: 90000 * m, strength: 220000 * m, kind: 'steer', factor: +((sx * turn * 0.14 * Math.sin(STEER_LOCK)) / arm).toFixed(4) });
  else arm1(ht, hp[4]);
  for (const a of hp) for (const b of hp) beam(a, b, { k: K, deform: 90000 * m });
  return { hl, hu, wi, wo, mounts: hp };
}

/** Sets a spring and damper to carry `load` kg at a ride frequency of f Hz. */
export function spring({ at }: Kit, b: Beam, load: number, f: number): { k: number; crit: number; cos: number } {
  const a = at.get(b.a)!.p, t = at.get(b.b)!.p, l = Math.hypot(a[0] - t[0], a[1] - t[1], a[2] - t[2]), cos = Math.abs(a[2] - t[2]) / l;
  const k = ((2 * Math.PI * f) ** 2 * load) / (cos * cos), crit = 2 * Math.sqrt(k * load);
  b.k = Math.round(k); b.c = Math.round(crit * 0.28); b.cRebound = Math.round(crit * 0.55); b.pre = +((load * 9.81) / cos / k).toFixed(4);
  return { k, crit, cos };
}
