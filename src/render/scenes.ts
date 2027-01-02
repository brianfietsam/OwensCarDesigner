import dawn from '@pmndrs/assets/hdri/dawn.exr.js';
import sunset from '@pmndrs/assets/hdri/sunset.exr.js';
import warehouse from '@pmndrs/assets/hdri/warehouse.exr.js';
import * as THREE from 'three';
import { EXRLoader } from 'three/addons/loaders/EXRLoader.js';

/** Where the car is parked. The photographs are CC0 panoramas from Poly Haven, packed by @pmndrs/assets. */
export interface Place {
  id: string; name: string;
  photo?: string;
  /** turns the panorama, degrees */ turn: number;
  exposure: number;
  sun: { az: number; el: number; color: string; power: number; /** shadow strength on the ground */ shade: number };
  /** how much the floor mirrors the car, and how grainy it is */ gloss: number; grain: number; blur: number;
}
export const PLACES: Place[] = [
  { id: 'warehouse', name: 'Warehouse', photo: warehouse, turn: 0, exposure: 1.2, sun: { az: 20, el: 68, color: '#fff3e0', power: 0.8, shade: 0.3 }, gloss: 0.3, grain: 0.45, blur: 0.02 },
  { id: 'sunset', name: 'Sunset square', photo: sunset, turn: 30, exposure: 1.1, sun: { az: 58, el: 22, color: '#ffd0a0', power: 1.6, shade: 0.45 }, gloss: 0.16, grain: 0.5, blur: 0.02 },
  { id: 'dawn', name: 'Desert dawn', photo: dawn, turn: 60, exposure: 0.95, sun: { az: 84, el: 16, color: '#ffc9a8', power: 1.3, shade: 0.35 }, gloss: 0, grain: 0.9, blur: 0.02 },
  { id: 'studio', name: 'Studio', turn: 0, exposure: 1.05, sun: { az: 30, el: 65, color: '#ffffff', power: 0.7, shade: 0.25 }, gloss: 0.4, grain: 0.05, blur: 0.02 },
];

const W = 512, H = 256;
/** A photo studio: grey backdrop, a big overhead softbox and long strips that draw highlight lines along the bodywork. */
function studio(): Float32Array {
  const o = new Float32Array(W * H * 4), step = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const box = (x: number, c: number, half: number, soft: number) => 1 - step(half, half + soft, Math.abs(x - c));
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const el = ((j + 0.5) / H - 0.5) * Math.PI, az = ((i + 0.5) / W - 0.5) * 2 * Math.PI, y = Math.sin(el), x = Math.cos(el) * Math.cos(az), z = Math.cos(el) * Math.sin(az);
    let k = y < 0 ? 0.26 + 0.1 * step(0, -0.5, y) : 0.26 - 0.2 * step(0.02, 0.4, y);
    if (y > 0.05) {
      const px = x / y, pz = z / y; // on the ceiling, one unit up
      k += 7 * box(px, 0, 0.28, 0.05) * box(pz, 0, 1.9, 0.1);
      k += 4.5 * box(Math.abs(px), 1.75, 0.3, 0.06) * box(pz, 0, 2.4, 0.15);
      k += 3 * box(Math.abs(px), 3.1, 0.35, 0.1) * box(pz, 0, 3.4, 0.4);
      k += 2.5 * box(px, 0, 1.3, 0.1) * box(Math.abs(pz), 3.1, 0.35, 0.1);
    }
    o.set([k, k * 1.005, k * 1.02, 1], (j * W + i) * 4);
  }
  return o;
}

function pixels(p: Place): Float32Array {
  if (!p.photo) return studio();
  const bin = Uint8Array.from(atob(p.photo.slice(p.photo.indexOf(',') + 1)), (c) => c.charCodeAt(0));
  const r = new EXRLoader().setDataType(THREE.FloatType).parse(bin.buffer) as { data: Float32Array; width: number; height: number };
  const n = r.width * r.height, ch = r.data.length / n, o = new Float32Array(n * 4);
  // Desert dawn is so purple that it stains light paint, so some of the colour comes out.
  const keep = p.id === 'dawn' ? 0.4 : 1;
  // The sun itself is a separate light with a real shadow, so cap it here. That also stops single bright pixels from sparkling.
  for (let i = 0; i < n; i++) { const q = i * ch, grey = (r.data[q] + r.data[q + 1] + r.data[q + 2]) / 3; for (let c = 0; c < 3; c++) o[i * 4 + c] = Math.min(24, grey + (r.data[q + c] - grey) * keep); o[i * 4 + 3] = 1; }
  return o;
}

const cache = new Map<string, THREE.DataTexture>();
/** The surroundings as an equirectangular picture, with real light intensities. */
export function panorama(p: Place): THREE.DataTexture {
  let t = cache.get(p.id);
  if (!t) {
    const half = Uint16Array.from(pixels(p), (v) => THREE.DataUtils.toHalfFloat(v));
    t = new THREE.DataTexture(half, W, H, THREE.RGBAFormat, THREE.HalfFloatType);
    Object.assign(t, { mapping: THREE.EquirectangularReflectionMapping, wrapS: THREE.RepeatWrapping, magFilter: THREE.LinearFilter, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, needsUpdate: true });
    cache.set(p.id, t);
  }
  return t;
}
