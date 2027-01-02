import { zlibSync } from 'fflate';
import { LOADS } from '../geometry/loads';
import type { Mesh } from '../geometry/mesh';
import { crazyOf, FUN, SKIN_SIZE, skinPixels } from '../model/crazy';
import { carbonPixels, meshPixels, WEAVE_SIZE } from '../model/weaves';
import { byId, FINISHES } from '../model/options';
import { presetById } from '../model/presets';
import type { CarSpec, Paint } from '../model/spec';

/* ---------- textures ---------- */
const CRC = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = (b: Uint8Array) => { let c = 0xffffffff; for (const x of b) c = CRC[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
export const solidPng = (r: number, g: number, b: number, a = 255, size = 16): Uint8Array => png(size, Uint8Array.from({ length: size * size * 4 }, (_, i) => [r, g, b, a][i % 4]));
export const skinPng = (id: string): Uint8Array => png(SKIN_SIZE, skinPixels(id));
export const weavePng = (kind: 'mesh' | 'carbon'): Uint8Array => png(WEAVE_SIZE, kind === 'mesh' ? meshPixels() : carbonPixels());
function png(size: number, rgba: Uint8Array): Uint8Array {
  const raw = new Uint8Array(size * (size * 4 + 1));
  for (let y = 0; y < size; y++) raw.set(rgba.subarray(y * size * 4, (y + 1) * size * 4), y * (size * 4 + 1) + 1);
  const chunk = (type: string, data: Uint8Array) => {
    const o = new Uint8Array(12 + data.length), v = new DataView(o.buffer);
    v.setUint32(0, data.length); o.set([...type].map((c) => c.charCodeAt(0)), 4); o.set(data, 8); v.setUint32(8 + data.length, crc(o.subarray(4, 8 + data.length)));
    return o;
  };
  const head = new Uint8Array(13), hv = new DataView(head.buffer); hv.setUint32(0, size); hv.setUint32(4, size); head.set([8, 6, 0, 0, 0], 8);
  const parts = [new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', zlibSync(raw)), chunk('IEND', new Uint8Array())];
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0)); let o = 0;
  for (const p of parts) { out.set(p, o); o += p.length; }
  return out;
}

/* ---------- COLLADA ---------- */
const num = (a: Float32Array, d: number) => { const o = new Array<string>(a.length); for (let i = 0; i < a.length; i++) o[i] = String(+a[i].toFixed(d)); return o.join(' '); };
export function buildDae(slug: string, meshes: { name: string; mesh: Mesh }[]): string {
  const mats = [...new Set(meshes.map((m) => m.mesh.mat))].map((m) => `${slug}_${m}`);
  const geo = meshes.map(({ name, mesh }) => {
    const n = mesh.position.length / 3, src = (kind: string, data: string, count: number, axes: string[]) =>
      `<source id="${name}-${kind}"><float_array id="${name}-${kind}-array" count="${count * axes.length}">${data}</float_array><technique_common><accessor source="#${name}-${kind}-array" count="${count}" stride="${axes.length}">${axes.map((a) => `<param name="${a}" type="float"/>`).join('')}</accessor></technique_common></source>`;
    return `<geometry id="${name}-mesh" name="${name}"><mesh>${src('positions', num(mesh.position, 4), n, ['X', 'Y', 'Z'])}${src('normals', num(mesh.normal, 3), n, ['X', 'Y', 'Z'])}${src('map0', num(mesh.uv, 4), n, ['S', 'T'])}`
      + `<vertices id="${name}-vertices"><input semantic="POSITION" source="#${name}-positions"/></vertices><triangles material="${slug}_${mesh.mat}-material" count="${mesh.index.length / 3}">`
      + `<input semantic="VERTEX" source="#${name}-vertices" offset="0"/><input semantic="NORMAL" source="#${name}-normals" offset="0"/><input semantic="TEXCOORD" source="#${name}-map0" offset="0" set="0"/><p>${mesh.index.join(' ')}</p></triangles></mesh></geometry>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="utf-8"?>
<COLLADA xmlns="http://www.collada.org/2005/11/COLLADASchema" version="1.4.1">
<asset><contributor><authoring_tool>Owen's Car Designer</authoring_tool></contributor><created>2027-01-01T00:00:00</created><modified>2027-01-01T00:00:00</modified><unit name="meter" meter="1"/><up_axis>Z_UP</up_axis></asset>
<library_effects>${mats.map((m) => `<effect id="${m}-effect"><profile_COMMON><technique sid="common"><lambert><diffuse><color sid="diffuse">0.8 0.8 0.8 1</color></diffuse></lambert></technique></profile_COMMON></effect>`).join('')}</library_effects>
<library_materials>${mats.map((m) => `<material id="${m}-material" name="${m}"><instance_effect url="#${m}-effect"/></material>`).join('')}</library_materials>
<library_geometries>
${geo}
</library_geometries>
<library_visual_scenes><visual_scene id="Scene" name="Scene">
${meshes.map(({ name, mesh }) => `<node id="${name}" name="${name}" type="NODE"><matrix sid="transform">1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1</matrix><instance_geometry url="#${name}-mesh" name="${name}"><bind_material><technique_common><instance_material symbol="${slug}_${mesh.mat}-material" target="#${slug}_${mesh.mat}-material"><bind_vertex_input semantic="UVMap" input_semantic="TEXCOORD" input_set="0"/></instance_material></technique_common></bind_material></instance_geometry></node>`).join('\n')}
</visual_scene></library_visual_scenes>
<scene><instance_visual_scene url="#Scene"/></scene>
</COLLADA>
`;
}

/* ---------- materials ---------- */
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const linear = (hex: string) => rgb(hex).map((c) => +(c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4).toFixed(4));

export function buildMaterials(s: CarSpec, slug: string): Record<string, unknown> {
  const out: Record<string, unknown> = {}, dir = `/vehicles/${slug}/${slug}`;
  const mat = (name: string, stage: Record<string, unknown>, top: Record<string, unknown> = {}) => {
    const n = `${slug}_${name}`;
    out[n] = { name: n, mapTo: n, class: 'Material', Stages: [stage, {}, {}, {}], activeLayers: 1, dynamicCubemap: true, translucentBlendOp: 'None', version: 1.5, ...top };
  };
  // Paint is left to BeamNG's own paint system, so the car can be resprayed from the in-game menu.
  (['paint', 'roof', 'accent'] as const).forEach((n, i) => mat(n, {
    baseColorFactor: [1, 1, 1, 1], metallicFactor: 1, roughnessFactor: 1, clearCoatFactor: 1, clearCoatRoughnessFactor: 1, instanceDiffuse: true, colorPaletteMap: `${dir}_palette${i + 1}.color.png`, colorPaletteMapUseUV: 0,
  }));
  const crazy = crazyOf(s);
  if (crazy.skin !== 'none') { // a printed pattern replaces the resprayable paint on the body
    const f = byId(FINISHES, s.paint.finish);
    mat('paint', { baseColorFactor: [1, 1, 1, 1], baseColorMap: `${dir}_skin.color.png`, metallicFactor: f.metallic * 0.5, roughnessFactor: f.roughness, clearCoatFactor: f.clearcoat, clearCoatRoughnessFactor: f.ccRough });
  }
  const flat = (name: string, hex: string, metallicFactor: number, roughnessFactor: number, extra: Record<string, unknown> = {}) => mat(name, { baseColorFactor: [...linear(hex), 1], metallicFactor, roughnessFactor, ...extra });
  const T: Record<string, [string, number, number]> = { chrome: ['#e8eaec', 1, 0.08], black: ['#101113', 0.3, 0.35], body: [s.paint.color, 0.3, 0.3], gold: ['#d6a23c', 1, 0.2], carbon: ['#1b1d20', 0.5, 0.28] };
  if (s.trimFinish === 'carbon') mat('trim', { baseColorFactor: [1, 1, 1, 1], baseColorMap: `${dir}_carbon.color.png`, metallicFactor: 0.4, roughnessFactor: 0.35, clearCoatFactor: 1, clearCoatRoughnessFactor: 0.03 });
  else flat('trim', ...(T[s.trimFinish] ?? T.black));
  mat('mesh', { baseColorFactor: [1, 1, 1, 1], baseColorMap: `${dir}_mesh.color.png`, metallicFactor: 0.3, roughnessFactor: 0.45 });
  flat('chrome', '#f0f1f2', 1, 0.05); flat('lamp', '#16181b', 0.7, 0.25); flat('redlens', '#4a0206', 0.1, 0.12, { clearCoatFactor: 1 }); flat('rubber', '#0d0e0f', 0, 0.7);
  flat('black', '#131416', 0, 0.55); flat('under', '#0b0b0c', 0, 0.95); flat('interior', '#1d1e21', 0, 0.85); flat('seat', '#2a2b2f', 0, 0.75);
  flat('tire', '#17181a', 0, 0.9); flat('rim', s.rimColor, 0.9, 0.25, { clearCoatFactor: 0.7, clearCoatRoughnessFactor: 0.05 }); flat('disc', '#9a9da1', 1, 0.35); flat('caliper', s.caliper, 0, 0.35, { clearCoatFactor: 1 });
  flat('exhaust', '#d6d8da', 1, 0.15); flat('plate', '#e9ebe6', 0, 0.5); flat('signal', '#e98a1c', 0, 0.25); flat('beacon', '#1446ff', 0, 0.2, { emissiveFactor: [0.05, 0.15, 1], emissiveIntensityNits: 1500 });
  flat('headlight', '#e9eef2', 0.5, 0.12); flat('taillight', '#b00d14', 0, 0.16);
  flat('headlight_on', '#ffffff', 0, 0.2, { emissiveFactor: [1, 0.98, 0.94], emissiveIntensityNits: 15000 });
  flat('taillight_on', '#ff1420', 0, 0.2, { emissiveFactor: [1, 0.02, 0.03], emissiveIntensityNits: 4000 });
  if (crazy.on) for (const [n, [hex, metal, rough, glowing]] of Object.entries(FUN) as [string, readonly [string, number, number, number?]][]) flat(n, hex, metal, rough, glowing ? { emissiveFactor: linear(hex), emissiveIntensityNits: glowing } : {});
  if (presetById(s.body).trailer) for (const [n, [hex, metal, rough]] of Object.entries(LOADS)) flat(n, hex, metal, rough);
  mat('glass', { baseColorFactor: [0.01, 0.015, 0.017, 1], metallicFactor: 0.1, roughnessFactor: 0, opacityMap: `${dir}_glass_o.data.png` }, { translucent: true, translucentBlendOp: 'PreMulAlpha', translucentRecvShadows: true, castShadows: false, doubleSided: true });
  mat('lens', { baseColorFactor: [0.75, 0.8, 0.85, 1], metallicFactor: 0, roughnessFactor: 0.02, opacityMap: `${dir}_lens_o.data.png` }, { translucent: true, translucentBlendOp: 'PreMulAlpha', translucentRecvShadows: true, castShadows: false });
  return out;
}
export const glassOpacity = (s: CarSpec): number => Math.round(255 * (0.3 + s.tint * 0.62));

export const gamePaint = (p: Paint) => {
  const f = byId(FINISHES, p.finish);
  return { baseColor: [...rgb(p.color).map((c) => +c.toFixed(4)), 1], metallic: f.metallic, roughness: f.roughness, clearcoat: f.clearcoat, clearcoatRoughness: f.ccRough };
};
