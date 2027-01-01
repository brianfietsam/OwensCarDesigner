import { BRAKES, byId, TIRES } from '../model/options';
import type { CarSpec } from '../model/spec';
import type { Beam, Node } from './kit';

/** The jbeam tables that cars and trailers write the same way. */
export type Row = unknown[] | Record<string, unknown>;

/** `solid` lists the node groups that bump into the vehicle's own bodywork. */
export function nodeTable(slug: string, all: Node[], solid: string[], ghosts: string[] = []): Row[] {
  const nodes: Row[] = [['id', 'posX', 'posY', 'posZ'], { frictionCoef: 0.5 }, { nodeMaterial: '|NM_METAL' }, { selfCollision: false }, { collision: true }];
  let group = '';
  for (const n of [...all].sort((a, b) => a.group.localeCompare(b.group))) {
    if (n.group !== group) { group = n.group; nodes.push({ group: `${slug}_${group}` }, { selfCollision: solid.includes(group) }); if (ghosts.length) nodes.push({ collision: !ghosts.includes(group) }); }
    nodes.push([n.id, ...n.p, { nodeWeight: n.w, ...(n.fuel ? { engineGroup: 'fuel' } : {}), ...n.extra }]);
  }
  nodes.push({ group: '' }, { selfCollision: false });
  return nodes;
}

/** `m` is the vehicle's size against a 1400 kg car, `travel` how far a wheel can move up before the bump stop. */
export function beamTable(all: Beam[], m: number, travel: number): Row[] {
  const beams: Row[] = [['id1:', 'id2:']];
  const tag = (b: Beam) => JSON.stringify([b.k, b.c, Math.round(b.deform), Math.round(b.strength)]);
  const plain = all.filter((b) => b.kind === 'body' || b.kind === 'arm').sort((a, b) => tag(a).localeCompare(tag(b)));
  let last = '';
  for (const b of plain) {
    if (tag(b) !== last) { last = tag(b); beams.push({ beamSpring: b.k, beamDamp: b.c }, { beamDeform: Math.round(b.deform), beamStrength: Math.round(b.strength) }); }
    beams.push([b.a, b.b]);
  }
  const limit = Math.round(70000 * m);
  for (const b of all.filter((q) => q.kind === 'shock')) beams.push([b.a, b.b, {
    beamType: '|BOUNDED', beamSpring: b.k, beamDamp: b.c, beamDampRebound: b.cRebound, beamDampVelocitySplit: 0.25, beamDampFast: Math.round(b.c * 0.6), beamDampReboundFast: Math.round(b.cRebound! * 0.6),
    beamDeform: Math.round(b.deform), beamStrength: Math.round(b.strength), precompressionRange: b.pre, longBoundRange: 0.1, shortBoundRange: travel,
    boundZone: 0.04, beamLimitSpring: limit, beamLimitDamp: Math.round(1200 * m),
  }]);
  beams.push({ beamType: '|NORMAL' }, { beamSpring: 0, beamDamp: 0 }, { beamDeform: 'FLT_MAX', beamStrength: 'FLT_MAX' });
  return beams;
}

interface Axle { R: number; tw: number; /** rim scale */ k: number }
interface WheelSetup { /** sets the tire pressure: what a car on four of these wheels would weigh */ mass: number; m: number; rays: number; hubNodeWeight: number; tireNodeWeight: number; axle: Axle; /** extra grip */ grip: number; abs: boolean }

/** Rims and tires, up to but not including the wheels themselves. `size` gives the rows that switch to another wheel size. */
export function wheelTable(s: CarSpec, w: WheelSetup): { table: Row[]; size: (a: Axle) => Row[] } {
  const { m, axle } = w, tire = byId(TIRES, s.tire), psi = Math.round(Math.min(95, Math.max(22, 29 + (w.mass - 1400) / 70)));
  const hubK = Math.sqrt(m); // matches how hub node weight grows, so heavy vehicles keep the same stability margin
  const hubs = (a: Axle): Row[] => [{ hubRadius: +(((s.rimSize * 0.0254) / 2) * a.k - 0.005).toFixed(3) }, { hubWidth: +(a.tw * 0.82).toFixed(3) }], tires = (a: Axle): Row[] => [{ radius: +a.R.toFixed(3) }, { tireWidth: +(a.tw * 0.96).toFixed(3) }];
  const table: Row[] = [
    ['name', 'hubGroup', 'group', 'node1:', 'node2:', 'nodeS', 'nodeArm:', 'wheelDir'],
    { selfCollision: false }, { collision: true },
    hubs(axle)[0], { wheelOffset: 0 }, hubs(axle)[1], { numRays: w.rays },
    { hubTreadBeamSpring: Math.round(5e5 * hubK), hubTreadBeamDamp: 6 }, { hubPeripheryBeamSpring: Math.round(5e5 * hubK), hubPeripheryBeamDamp: 6 }, { hubSideBeamSpring: Math.round(8e5 * hubK), hubSideBeamDamp: 6 },
    { hubNodeWeight: w.hubNodeWeight }, { hubNodeMaterial: '|NM_METAL' }, { hubFrictionCoef: 0.5 },
    { hubBeamDeform: Math.round(60000 * m), hubBeamStrength: Math.round(160000 * m) },
    { hasTire: true }, ...tires(axle),
    // Tire nodes weigh about 200 g. Damping much above these values is more than one physics step can absorb: it feeds the tire
    // energy instead of removing it, and the wheel shakes. test/rolling.ts checks the margin.
    { wheelSideBeamSpring: psi * 550, wheelSideBeamDamp: 10 }, { wheelSideBeamSpringExpansion: 281000, wheelSideBeamDampExpansion: 14 }, { wheelSideTransitionZone: 0.09, wheelSideBeamPrecompression: 0.98 },
    { wheelReinfBeamSpring: 15000, wheelReinfBeamDamp: 45 }, { wheelReinfBeamDampCutoffHz: 250, wheelReinfBeamPrecompression: 0.98 },
    { wheelTreadBeamSpring: 50000, wheelTreadBeamDamp: 20 }, { wheelTreadBeamDampCutoffHz: 500, wheelTreadBeamPrecompression: 0.98 }, { wheelTreadReinfBeamSpring: 120000, wheelTreadReinfBeamDamp: 16 }, { wheelTreadReinfBeamDampCutoffHz: 500, wheelTreadReinfBeamPrecompression: 0.98 },
    { wheelPeripheryBeamSpring: 35000, wheelPeripheryBeamDamp: 10 }, { wheelPeripheryBeamDampCutoffHz: 500, wheelPeripheryBeamPrecompression: 0.98 }, { wheelPeripheryReinfBeamSpring: 95000, wheelPeripheryReinfBeamDamp: 10 }, { wheelPeripheryReinfBeamDampCutoffHz: 500, wheelPeripheryReinfBeamPrecompression: 0.98 },
    { wheelSideBeamDeform: 15000, wheelSideBeamStrength: 22000 }, { wheelTreadBeamDeform: 12000, wheelTreadBeamStrength: 18000 }, { wheelPeripheryBeamDeform: 40000, wheelPeripheryBeamStrength: 45000 },
    { nodeWeight: w.tireNodeWeight }, { nodeMaterial: '|NM_RUBBER' }, { triangleCollision: false }, { pressurePSI: psi }, { dragCoef: 5 },
    { frictionCoef: +(tire.mu * w.grip).toFixed(3), slidingFrictionCoef: +(tire.slide * w.grip).toFixed(3), stribeckExponent: 1.75, treadCoef: tire.tread },
    { noLoadCoef: 1.36, loadSensitivitySlope: +(0.00016 / m).toFixed(6), fullLoadCoef: 0.5, softnessCoef: tire.soft },
    { enableBrakeThermals: false }, { enableABS: w.abs }, { brakeSpring: Math.round(110 * byId(BRAKES, s.brakes).k) },
  ];
  return { table, size: (a) => [...hubs(a), ...tires(a)] };
}

/** How many kg one tire node and one rim node weigh. */
export const wheelWeights = (s: CarSpec, m: number, a: { R: number; tw: number }): { hub: number; tire: number } => ({ hub: +(0.55 * Math.sqrt(m)).toFixed(3), tire: +(Math.max(0.19, (0.19 * a.tw * a.R) / (0.26 * 0.34)) * (s.tire === 'mud' ? 1.25 : 1)).toFixed(3) });
export const RAYS = 16;
