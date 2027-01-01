import { strToU8, zipSync, type Zippable } from 'fflate';
import { buildCar } from '../geometry/car';
import { byId, COLORS, ENGINES, GEARBOXES } from '../model/options';
import { performance } from '../model/perf';
import { presetById } from '../model/presets';
import type { CarSpec } from '../model/spec';
import { buildDae, buildMaterials, gamePaint, glassOpacity, solidPng } from './files';
import { buildJbeam } from './jbeam';

export const slugOf = (s: CarSpec): string => `cardesigner_${s.name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '') || 'car'}`;

/** Every file in the mod, keyed by its path inside the zip. */
export function buildMod(s: CarSpec, preview?: Uint8Array): { slug: string; files: Record<string, Uint8Array> } {
  const slug = slugOf(s), dir = `vehicles/${slug}`, car = buildCar(s), perf = performance(s), p = presetById(s.body);
  const meshes = car.parts.flatMap((part) => part.meshes.map((mesh) => ({ name: `${slug}_${part.id}_${mesh.mat}`, part: part.id, mesh })));
  const json = (o: unknown) => strToU8(JSON.stringify(o, null, 1));
  const paints = [s.paint, s.twoTone ? s.roof : s.paint, s.accent].map(gamePaint);
  const drive = { fwd: 'FWD', rwd: 'RWD', awd: 'AWD' }[s.drive], box = byId(GEARBOXES, s.gearbox);
  const named = { Body: paints[0], Roof: paints[1], Accent: paints[2], ...Object.fromEntries(COLORS.map(([n, c]) => [n, gamePaint({ color: c, finish: 'metallic' })])) };
  const files: Record<string, Uint8Array> = {
    [`${dir}/${slug}.jbeam`]: json(buildJbeam(s, car, slug, meshes)),
    [`${dir}/${slug}.dae`]: strToU8(buildDae(slug, meshes)),
    [`${dir}/main.materials.json`]: json(buildMaterials(s, slug)),
    [`${dir}/${slug}_palette1.color.png`]: solidPng(255, 0, 0),
    [`${dir}/${slug}_palette2.color.png`]: solidPng(0, 255, 0),
    [`${dir}/${slug}_palette3.color.png`]: solidPng(0, 0, 255),
    [`${dir}/${slug}_glass_o.data.png`]: solidPng(glassOpacity(s), glassOpacity(s), glassOpacity(s)),
    [`${dir}/base.pc`]: json({ format: 2, model: slug, mainPartName: slug, parts: {}, vars: {}, paints }),
    [`${dir}/info.json`]: json({ Name: s.name, Brand: "Owen's Car Designer", Author: "Owen's Car Designer", Type: 'Car', 'Body Style': p.name, Description: `${p.name} built in Owen's Car Designer`, default_pc: 'base', defaultPaintName1: 'Body', defaultPaintName2: 'Roof', defaultPaintName3: 'Accent', paints: named }),
    [`${dir}/info_base.json`]: json({
      Configuration: byId(ENGINES, s.engine).name, 'Config Type': 'Factory', Drivetrain: drive, Transmission: box.type === 'auto' || box.type === 'ev' ? 'Automatic' : box.type === 'seq' ? 'Sequential' : 'Manual',
      Power: perf.hp, Torque: perf.nm, Weight: perf.mass, 'Top Speed': +(perf.top * 0.44704).toFixed(1), ...(Number.isFinite(perf.zero60) ? { '0-60 mph': +perf.zero60.toFixed(1) } : {}), Value: 15000 + perf.hp * 90,
      defaultPaintName1: 'Body', defaultPaintName2: 'Roof', defaultPaintName3: 'Accent',
    }),
  };
  if (preview) { files[`${dir}/default.jpg`] = preview; files[`${dir}/base.jpg`] = preview; }
  return { slug, files };
}

export function exportZip(s: CarSpec, preview?: Uint8Array): { filename: string; data: Uint8Array } {
  const { slug, files } = buildMod(s, preview);
  return { filename: `${slug}.zip`, data: zipSync(files as Zippable, { level: 6 }) };
}
