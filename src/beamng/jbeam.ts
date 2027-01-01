import { extent, type CarModel } from '../geometry/car';
import { crazyOf, GRIPS } from '../model/crazy';
import { byId, ENGINES, GEARBOXES } from '../model/options';
import { axleRatio, brakeTorque, torqueCurve, tuneOf } from '../model/perf';
import type { CarSpec } from '../model/spec';
import { buildStructure, type Corner } from './structure';
import { beamTable, nodeTable, wheelTable, type Row } from './tables';

const CORNERS: Corner[] = ['FR', 'FL', 'RR', 'RL'];

/** One self-contained part in the "main" slot. It relies on no stock BeamNG parts, so game updates cannot pull pieces out from under it. */
export function buildJbeam(s: CarSpec, car: CarModel, slug: string, meshes: { name: string; part: string }[]): Record<string, unknown> {
  const st = buildStructure(s, car), sh = car.shape;
  const eng = byId(ENGINES, s.engine), box = byId(GEARBOXES, s.gearbox), brakes = brakeTorque(s);
  const ev = eng.kind === 'electric', m = st.mass / 1400, fd = +axleRatio(s).toFixed(3), tune = tuneOf(s), crazy = crazyOf(s), { F, R } = sh.axles;
  const mu = byId(GRIPS, crazy.grip).k, uneven = F.R !== R.R || F.tw !== R.tw;
  // On all-wheel drive the smaller wheels have to turn faster, or the two axles fight each other.
  const fdF = s.drive === 'awd' && uneven ? +((fd * F.R) / R.R).toFixed(3) : fd;

  const nodes = nodeTable(slug, st.nodes, ['body']), beams = beamTable(st.beams, m, Math.min(0.12, Math.max(0.05, 0.09 + s.ride * 0.4)));

  const hydros: Row[] = [['id1:', 'id2:']];
  for (const b of st.beams.filter((q) => q.kind === 'steer')) hydros.push({ beamSpring: b.k, beamDamp: b.c }, { beamDeform: Math.round(b.deform), beamStrength: Math.round(b.strength) }, [b.a, b.b, { factor: b.factor, steeringWheelLock: 450, inRate: 2, outRate: 2, autoCenterRate: 2 }]);

  const triangles: Row[] = [['id1:', 'id2:', 'id3:'], { group: `${slug}_body` }, { groundModel: 'plastic' }, { dragCoef: Math.round(sh.p.cd * 32) }, ...st.tris, { group: '' }];

  // wheels
  const { table: pressureWheels, size } = wheelTable(s, { mass: st.mass, m, rays: st.rays, hubNodeWeight: st.hubNodeWeight, tireNodeWeight: st.tireNodeWeight[0], axle: F, grip: mu, abs: s.abs });
  for (const c of CORNERS) {
    const q = st.corners[c], front = c[0] === 'F';
    if (c === 'RR' && uneven) pressureWheels.push(...size(R), { nodeWeight: st.tireNodeWeight[1] });
    pressureWheels.push([c, `${slug}_wheel_${c}`, `${slug}_tire_${c}`, q.outer, q.inner, 9999, q.arm, c[1] === 'R' ? 1 : -1, { brakeTorque: front ? brakes.f : brakes.r, parkingTorque: front ? 0 : Math.round(brakes.r * 1.3) }]);
  }

  const flexbodies: Row[] = [['mesh', '[group]:', 'nonFlexMaterials']];
  for (const { name, part } of meshes) {
    const [kind, c] = part.split('_');
    flexbodies.push([name, [kind === 'body' || kind === 'hitch' ? `${slug}_${kind}` : kind === 'tire' ? `${slug}_tire_${c}` : kind === 'rim' ? `${slug}_wheel_${c}` : `${slug}_hub_${c}`]]);
  }

  // powertrain
  const pt: Row[] = [['type', 'name', 'inputName', 'inputIndex']], engineNodes = st.engine.slice(0, 3);
  const lsd = (extra: Record<string, unknown>) => ({ diffType: 'lsd', lsdPreload: 60, lsdLockCoef: 0.18, lsdRevLockCoef: 0.05, gearRatio: 1, friction: 4, ...extra });
  const axle = (e: 'F' | 'R', from: string, idx: number, ratio: number) => {
    pt.push(['differential', `differential_${e}`, from, idx, lsd({ gearRatio: ratio, lsdLockCoef: e === 'F' ? 0.1 : 0.2, uiName: e === 'F' ? 'Front Differential' : 'Rear Differential' })]);
    pt.push(['shaft', `wheelaxle${e}L`, `differential_${e}`, 1, { connectedWheel: `${e}L`, friction: 1, uiName: `${e === 'F' ? 'Front' : 'Rear'} Left Axle` }], ['shaft', `wheelaxle${e}R`, `differential_${e}`, 2, { connectedWheel: `${e}R`, friction: 1, uiName: `${e === 'F' ? 'Front' : 'Rear'} Right Axle` }]);
  };
  const part: Record<string, unknown> = {};
  const split = ev && s.drive === 'awd'; // electric all-wheel drive has a motor per axle
  if (ev) {
    const motors = (s.drive === 'fwd' ? ['F'] : s.drive === 'rwd' ? ['R'] : ['F', 'R']) as ('F' | 'R')[];
    for (const e of motors) {
      const name = e === 'F' ? 'frontMotor' : 'rearMotor';
      pt.push(['electricMotor', name, 'dummy', 0, { uiName: e === 'F' ? 'Front Motor' : 'Rear Motor' }]);
      axle(e, name, 1, e === 'F' ? fdF : fd);
      part[name] = {
        torque: [['rpm', 'torque'], ...torqueCurve(eng, tune * (split ? 0.5 : 1)), [eng.redline + 800, 0]], maxRPM: eng.redline, inertia: eng.inertia, friction: 2, dynamicFriction: 0.0004,
        electricalEfficiency: 0.94, 'torqueReactionNodes:': engineNodes, energyStorage: 'mainBattery',
      };
    }
    part.vehicleController = { shiftLogicName: 'electricMotor', motorNames: motors.map((e) => (e === 'F' ? 'frontMotor' : 'rearMotor')), automaticModes: 'PRND', defaultAutomaticMode: 'N', defaultRegen: 0.15, brakeRegenCoef: 0.3, topSpeedLimitReverse: 15 };
    part.energyStorage = [['type', 'name'], ['electricBattery', 'mainBattery']];
    part.mainBattery = { energyType: 'electricEnergy', batteryCapacity: 75, startingCapacity: 75 };
  } else {
    pt.push(['combustionEngine', 'mainEngine', 'dummy', 0]);
    if (box.type === 'auto') pt.push(['torqueConverter', 'torqueConverter', 'mainEngine', 1], ['automaticGearbox', 'gearbox', 'torqueConverter', 1]);
    else pt.push(['frictionClutch', 'clutch', 'mainEngine', 1], [box.type === 'seq' ? 'sequentialGearbox' : 'manualGearbox', 'gearbox', 'clutch', 1]);
    if (s.drive === 'fwd') axle('F', 'gearbox', 1, fd);
    if (s.drive === 'rwd') { pt.push(['shaft', 'driveshaft', 'gearbox', 1, { friction: 1, uiName: 'Driveshaft' }]); axle('R', 'driveshaft', 1, fd); }
    if (s.drive === 'awd') {
      pt.push(['differential', 'transfercase', 'gearbox', 1, lsd({ diffTorqueSplit: 0.55, uiName: 'Center Differential' })]);
      pt.push(['shaft', 'driveshaft', 'transfercase', 1, { friction: 1, uiName: 'Rear Driveshaft' }], ['shaft', 'driveshaft_F', 'transfercase', 2, { friction: 1, uiName: 'Front Driveshaft' }]);
      axle('R', 'driveshaft', 1, fd); axle('F', 'driveshaft_F', 1, fdF);
    }
    const peak = eng.torque * tune, red = eng.redline;
    part.mainEngine = {
      torque: [['rpm', 'torque'], ...torqueCurve(eng, tune), [red + 1000, +(peak * 0.3).toFixed(1)]], idleRPM: eng.idle, maxRPM: red, revLimiterRPMDrop: 150, inertia: eng.inertia,
      friction: Math.round(8 + eng.litres * 3.2), dynamicFriction: +(0.016 + eng.litres * 0.0026).toFixed(4), engineBrakeTorque: Math.round(18 + eng.litres * 11), burnEfficiency: eng.kind === 'diesel' ? 0.42 : 0.34,
      energyStorage: 'mainTank', requiredEnergyType: eng.kind === 'diesel' ? 'diesel' : 'gasoline', 'torqueReactionNodes:': engineNodes, thermalsEnabled: false,
      ...(eng.sound ? { soundConfig: 'soundConfig', soundConfigExhaust: 'soundConfigExhaust' } : {}),
    };
    if (eng.sound) {
      const mix = { onLoadGain: 1, offLoadGain: 0.6, maxLoadMix: 0.8, minLoadMix: 0, fundamentalFrequencyCylinderCount: eng.cyl };
      part.soundConfig = { sampleName: eng.sound[0], intakeMuffling: 0.7, mainGain: -6, ...mix };
      part.soundConfigExhaust = { sampleName: eng.sound[1], mainGain: 1, ...mix };
    }
    part.energyStorage = [['type', 'name'], ['fuelTank', 'mainTank']];
    part.mainTank = { energyType: eng.kind === 'diesel' ? 'diesel' : 'gasoline', fuel: { '[engineGroup]:': ['fuel'] }, fuelCapacity: 55, startingFuelCapacity: 50 };
    part.gearbox = { gearRatios: [+(-box.ratios[0] * 0.95).toFixed(2), 0, ...box.ratios], friction: 3, 'gearboxNode:': ['e2l'], ...(box.type === 'auto' ? { parkLockTorque: Math.round(2200 * m) } : {}) };
    if (box.type === 'auto') part.torqueConverter = { converterDiameter: +Math.min(0.75, 0.2 + peak * 0.00014).toFixed(3), converterStiffness: 12, couplingAVRatio: 0.9, stallTorqueRatio: 1.9, lockupClutchTorque: Math.round(peak * 1.5 + 150), additionalEngineInertia: 0.08 };
    else part.clutch = { clutchTorque: Math.round(peak * 1.8 + 80) };
    part.vehicleController = {
      calculateOptimalLoadShiftPoints: true, lowShiftDownRPM: Math.round(red * 0.2), lowShiftUpRPM: Math.round(red * 0.36), highShiftDownRPM: Math.round(red * 0.5), highShiftUpRPM: Math.round(red * 0.94),
      ...(box.type === 'auto' ? { automaticModes: 'PRNDS', transmissionGearChangeDelay: 0.6 } : { clutchLaunchStartRPM: Math.round(red * 0.2), clutchLaunchTargetRPM: Math.round(red * 0.38), transmissionShiftDelay: box.shift }),
    };
  }

  const glow = (off: string, on: string, fn: Record<string, number>) => ({ simpleFunction: fn, off: `${slug}_${off}`, on: `${slug}_${on}` });
  const cam = st.cameraNodes, hood = sh.place([0, sh.cab.fb - 0.1, sh.zt(sh.cab.fb) + 0.2]), long = Math.max(4.2, crazy.on ? extent(car) : sh.L);
  return {
    [slug]: {
      information: { authors: "Owen's Car Designer", name: s.name },
      slotType: 'main',
      refNodes: [['ref:', 'back:', 'left:', 'up:'], st.ref],
      cameraExternal: { distance: +(long * 1.15).toFixed(2), distanceMin: +(long * 0.6).toFixed(2), offset: { x: 0, y: 0, z: 0.4 }, fov: 65 },
      cameraChase: { distance: +(long * 1.15).toFixed(2), distanceMin: +(long * 0.6).toFixed(2), defaultRotation: { x: 0, y: -12, z: 0 }, offset: { x: 0, y: 0, z: 0.6 }, fov: 65 },
      camerasInternal: [
        ['type', 'x', 'y', 'z', 'fov', 'id1:', 'id2:', 'id3:', 'id4:', 'id5:', 'id6:'],
        { nodeWeight: 1.24 }, { selfCollision: false }, { collision: false }, { beamSpring: 46000, beamDamp: 300 }, { beamDeform: 5001000, beamStrength: 'FLT_MAX' },
        ['driver', ...st.driver, 65, ...cam], ['hood', +hood[0].toFixed(3), +hood[1].toFixed(3), +hood[2].toFixed(3), 65, ...cam],
      ],
      controller: [['fileName'], ['vehicleController', {}]],
      powertrain: pt,
      ...part,
      glowMap: {
        [`${slug}_headlight`]: glow('headlight', 'headlight_on', { lowhighbeam: 1 }),
        [`${slug}_taillight`]: glow('taillight', 'taillight_on', { lowhighbeam: 0.4, brake: 1 }),
      },
      flexbodies, nodes, beams, hydros, triangles, pressureWheels,
    },
  };
}
