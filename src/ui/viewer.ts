import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { bounds, buildCar, type CarModel } from '../geometry/car';
import { LOADS } from '../geometry/loads';
import type { Mat, Mesh } from '../geometry/mesh';
import { crazyOf, FUN, SKIN_SIZE, skinPixels } from '../model/crazy';
import { carbonPixels, meshPixels, WEAVE_SIZE } from '../model/weaves';
import { byId, FINISHES } from '../model/options';
import type { CarSpec, Paint } from '../model/spec';
import { Photo } from '../render/camera';
import { Ground } from '../render/ground';
import { finishShader, type Surface } from '../render/materials';
import { panorama, PLACES, type Place } from '../render/scenes';

const TRIM: Record<string, [string, number, number]> = {
  chrome: ['#e8eaec', 1, 0.08], black: ['#101113', 0.3, 0.35], body: ['#15171a', 0.3, 0.4], gold: ['#d6a23c', 1, 0.2], carbon: ['#1b1d20', 0.5, 0.28],
};

const SURFACE: Partial<Record<Mat, Surface>> = { paint: 'flake', roof: 'flake', accent: 'flake', glass: 'glass', lens: 'glass', tire: 'rubber', mesh: 'grille' };

export type View = 'hero' | 'front' | 'side' | 'rear' | 'wheel' | 'top';
const VIEWS: Record<View, [number, number, number]> = { // azimuth, elevation (degrees), distance factor
  hero: [-38, 11, 1], front: [-18, 8, 0.88], side: [-90, 6, 1], rear: [-146, 13, 0.98], wheel: [-68, 4, 0.72], top: [-40, 38, 1.08],
};

export class Viewer {
  readonly renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private cam = new THREE.PerspectiveCamera(24, 1, 0.4, 90);
  private ctl: OrbitControls;
  private car = new THREE.Group();
  private stage = new THREE.Group();
  private ground = new Ground();
  private shadow: THREE.Mesh<THREE.CircleGeometry, THREE.ShadowMaterial>;
  private photo: Photo;
  private simple: boolean;
  place: Place = PLACES[0];
  private mats = new Map<Mat, THREE.MeshPhysicalMaterial>();
  private size = 4.6; private tall = 1.4; private sun = new THREE.DirectionalLight('#fff', 1.1); private midZ = 0.6; private midY = 0;
  private goal: { pos: THREE.Vector3; target: THREE.Vector3 } | null = null;
  private dirty = true; private still = 0; private last = 0; private slow = 0; private drew = false; private bump = 0; private boing = false;
  private skins = new Map<string, THREE.DataTexture>();
  lightsOn = false;
  model: CarModel | null = null;
  private calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  constructor(private host: HTMLElement, private o: { place?: string; /** skip the costly effects, for graphics cards that choke on them */ simple?: boolean; /** called when it switched to the simple picture by itself */ onSimple?: () => void } = {}) {
    this.simple = !!o.simple;
    this.renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false });
    if (o.onSimple && !this.simple) { // no graphics card at all: the processor draws every pixel
      const gl = this.renderer.getContext(), info = gl.getExtension('WEBGL_debug_renderer_info');
      this.simple = /swiftshader|llvmpipe|basic render|software/i.test(String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)));
    }
    this.renderer.setPixelRatio(this.ratio());
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.photo = new Photo(this.renderer, this.simple);
    host.append(this.renderer.domElement);
    const sun = this.sun;
    sun.castShadow = true; sun.shadow.mapSize.setScalar(this.simple ? 1024 : 2048); sun.shadow.radius = 4;
    Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 40 });
    sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
    this.scene.add(sun, sun.target);
    this.shadow = new THREE.Mesh(new THREE.CircleGeometry(14, 48), new THREE.ShadowMaterial({ opacity: 0.3 }));
    this.shadow.rotation.x = -Math.PI / 2; this.shadow.position.y = 0.002; this.shadow.receiveShadow = true;
    this.shadow.renderOrder = -1; this.ground.mesh.renderOrder = -2;
    this.scene.add(this.ground.mesh, this.shadow);
    this.car.rotation.x = -Math.PI / 2; // BeamNG's z-up frame to three's y-up
    this.stage.add(this.car); this.scene.add(this.stage);
    this.park(o.place ?? PLACES[0].id);

    this.ctl = new OrbitControls(this.cam, this.renderer.domElement);
    Object.assign(this.ctl, { enableDamping: true, dampingFactor: 0.08, enablePan: false, minPolarAngle: 0.25, maxPolarAngle: 1.53, rotateSpeed: 0.7 });
    this.ctl.addEventListener('start', () => { this.goal = null; });
    this.ctl.addEventListener('change', () => { this.dirty = true; });
    new ResizeObserver(() => this.resize()).observe(host);
    this.resize();
    // A graphics driver can restart at any time. three.js reloads the car by itself, but not the reflections, which were drawn on the card.
    this.renderer.domElement.addEventListener('webglcontextlost', () => { console.warn('Graphics context lost'); this.setSimple(true); o.onSimple?.(); });
    this.renderer.domElement.addEventListener('webglcontextrestored', () => { console.warn('Graphics context restored'); this.park(this.place.id); });
    const tick = () => { requestAnimationFrame(tick); this.frame(); };
    tick();
  }

  /** Big screens get fewer pixels per point, so a 4K monitor does not cost four times as much. */
  private ratio(): number {
    const area = Math.max(1, this.host.clientWidth * this.host.clientHeight);
    return Math.max(0.75, Math.min(devicePixelRatio, this.simple ? 1 : 2, Math.sqrt((this.simple ? 1.5e6 : 4.5e6) / area)));
  }

  get isSimple(): boolean { return this.simple; }
  /** Fewer pixels and no shading pass or floor reflection, for graphics cards that cannot keep up. */
  setSimple(on: boolean): void {
    if (on === this.simple) return;
    this.simple = on; this.photo.dispose(); this.photo = new Photo(this.renderer, on); this.resize(); this.park(this.place.id);
  }
  /** If drawing stutters for a couple of seconds in all, drop to the simple picture. */
  private pace(): void {
    const now = performance.now(), gap = now - this.last; this.last = now;
    if (this.simple || !this.o.onSimple || !this.drew) return; // after a pause the gap says nothing
    this.slow = gap > 75 ? this.slow + Math.min(3, gap / 75) : Math.max(0, this.slow - 2); // capped, because the first frame is always slow
    if (this.slow > 25) { this.slow = 0; console.warn('3D view is slow, switching to simple graphics'); this.setSimple(true); this.o.onSimple(); }
  }

  /** Move the car somewhere else. */
  park(id: string): void {
    const p = this.place = PLACES.find((q) => q.id === id) ?? PLACES[0], t = panorama(p), turn = THREE.MathUtils.degToRad(p.turn);
    this.scene.environment = this.scene.background = t;
    this.scene.environmentRotation.set(0, turn, 0); this.scene.backgroundRotation.set(0, turn, 0); this.scene.backgroundBlurriness = p.blur;
    const u = this.ground.mesh.material.uniforms; u.pano.value = t; u.turn.value = p.turn / 360; u.gloss.value = p.gloss; u.grain.value = p.grain;
    this.renderer.toneMappingExposure = p.exposure;
    this.sun.color.set(p.sun.color); this.sun.intensity = p.sun.power; this.shadow.material.opacity = p.sun.shade;
    this.aim(0); this.dirty = true;
  }
  /** The sun is a disc, not a point: each frame of a still picture looks at a different spot on it. */
  private aim(i: number): void {
    const { az, el } = this.place.sun, k = i ? 1 : 0, a = THREE.MathUtils.degToRad(az + k * 2.4 * Math.sqrt(i / 16) * Math.cos(i * 2.4)), e = THREE.MathUtils.degToRad(el + k * 2.4 * Math.sqrt(i / 16) * Math.sin(i * 2.4));
    this.sun.position.set(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)).multiplyScalar(16);
  }

  private material(m: Mat): THREE.MeshPhysicalMaterial {
    let x = this.mats.get(m);
    if (!x) { x = new THREE.MeshPhysicalMaterial(); x.name = m; finishShader(x, SURFACE[m]); this.mats.set(m, x); }
    return x;
  }

  update(s: CarSpec, geometry: boolean): void {
    if (geometry) this.rebuild(s);
    this.paint(s);
    this.dirty = true;
  }

  private rebuild(s: CarSpec): void {
    const first = !this.model, old = this.size, wasTall = this.tall;
    this.model = buildCar(s);
    for (const c of [...this.car.children]) { this.car.remove(c); (c as THREE.Mesh).geometry.dispose(); }
    for (const p of this.model.parts) for (const m of p.meshes) this.car.add(this.mesh(m));
    const sh = this.model.shape;
    this.size = Math.max(sh.L, 3.9); this.tall = (sh.p.box?.z ?? sh.H) + sh.lift + 0.15;
    const r = Math.max(4, sh.L * 0.62); Object.assign(this.sun.shadow.camera, { left: -r, right: r, top: r, bottom: -r }); this.sun.shadow.camera.updateProjectionMatrix(); this.midZ = this.tall * 0.44; this.midY = (sh.L / 2 - sh.y0);
    const u = this.ground.mesh.material.uniforms, foot = u.foot.value as THREE.Vector2; u.mid.value = this.midY; foot.set(sh.W / 2 + 0.05, sh.L / 2 + 0.05);
    this.boing = crazyOf(s).on;
    if (this.boing || this.model.trailer) { // crazy cars and trailers can be any shape, so frame what was actually built
      const { lo, hi } = bounds(this.model), l = hi[1] - lo[1], q = Math.max(4, l * 0.62, hi[2]);
      this.size = Math.max(3.9, l, (hi[0] - lo[0]) * 1.15) * 1.07; this.tall = hi[2] + 0.1; this.midZ = this.tall * 0.46; this.midY = -(lo[1] + hi[1]) / 2; u.mid.value = this.midY; foot.set((hi[0] - lo[0]) / 2, this.model.trailer ? l / 2 - 0.45 : l / 2);
      Object.assign(this.sun.shadow.camera, { left: -q, right: q, top: q, bottom: -q }); this.sun.shadow.camera.updateProjectionMatrix();
    }
    if (first) this.look('hero', true); else if (Math.abs(old - this.size) > 0.25 || (this.boing && Math.abs(wasTall - this.tall) > 0.2)) this.look('hero');
    if (!first && !this.calm) this.bump = 1;
  }

  private mesh(m: Mesh): THREE.Mesh {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(m.position, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(m.normal, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(m.uv, 2));
    g.setIndex(new THREE.BufferAttribute(m.index, 1));
    const o = new THREE.Mesh(g, this.material(m.mat));
    const clear = m.mat === 'glass' || m.mat === 'lens';
    o.castShadow = !clear; o.receiveShadow = !clear;
    if (clear) o.renderOrder = 2;
    return o;
  }

  /** A repeating picture: crazy paint, grille mesh or carbon weave. */
  private skin(id: string): THREE.DataTexture | null {
    if (id === 'none') return null;
    let t = this.skins.get(id);
    if (!t) {
      t = id === 'mesh' ? new THREE.DataTexture(meshPixels(), WEAVE_SIZE, WEAVE_SIZE) : id === 'carbon' ? new THREE.DataTexture(carbonPixels(), WEAVE_SIZE, WEAVE_SIZE) : new THREE.DataTexture(skinPixels(id), SKIN_SIZE, SKIN_SIZE); this.skins.set(id, t);
      Object.assign(t, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, colorSpace: THREE.SRGBColorSpace, magFilter: THREE.LinearFilter, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, anisotropy: 8, needsUpdate: true });
    }
    return t;
  }

  private paint(s: CarSpec): void {
    const set = (m: Mat, color: string, metalness: number, roughness: number, extra: Partial<THREE.MeshPhysicalMaterial> = {}) => {
      const x = this.material(m); x.color.set(color); Object.assign(x, { metalness, roughness, ...extra }); x.needsUpdate = true;
    };
    const coat = (m: Mat, p: Paint) => { const f = byId(FINISHES, p.finish); set(m, p.color, f.metallic, f.roughness, { clearcoat: f.clearcoat, clearcoatRoughness: f.ccRough }); };
    coat('paint', s.paint); coat('roof', s.roof); coat('accent', s.accent);
    const crazy = crazyOf(s), skin = this.skin(crazy.skin);
    if (skin) { const f = byId(FINISHES, s.paint.finish); set('paint', '#ffffff', f.metallic * 0.5, f.roughness, { clearcoat: f.clearcoat, clearcoatRoughness: f.ccRough }); }
    this.material('paint').map = skin;
    for (const [n, [color, metal, rough]] of Object.entries(LOADS) as [Mat, readonly [string, number, number]][]) set(n, color, metal, rough);
    if (crazy.on) for (const [n, [color, metal, rough, glowing]] of Object.entries(FUN) as [Mat, readonly [string, number, number, number?]][]) { set(n, color, metal, rough, { clearcoat: glowing ? 0 : 0.5 }); if (glowing) { this.material(n).emissive.set(color); this.material(n).emissiveIntensity = 1.6; } }
    const t = TRIM[s.trimFinish] ?? TRIM.black;
    set('trim', s.trimFinish === 'body' ? s.paint.color : t[0], t[1], t[2], { clearcoat: 0.6 });
    if (s.trimFinish === 'carbon') set('trim', '#ffffff', 0.4, 0.35, { clearcoat: 1, clearcoatRoughness: 0.03 });
    this.material('trim').map = s.trimFinish === 'carbon' ? this.skin('carbon') : null; this.material('mesh').map = this.skin('mesh');
    set('black', '#131416', 0.1, 0.5); set('under', '#0b0b0c', 0, 0.95); set('interior', '#1d1e21', 0, 0.85); set('seat', '#2a2b2f', 0, 0.75);
    set('tire', '#17181a', 0, 0.86); set('rim', s.rimColor, 0.9, 0.25, { clearcoat: 0.7, clearcoatRoughness: 0.05 }); set('disc', '#9a9da1', 0.95, 0.32); set('caliper', s.caliper, 0.1, 0.4, { clearcoat: 1 });
    set('exhaust', '#d6d8da', 1, 0.15); set('plate', '#e9ebe6', 0, 0.5); set('signal', '#e98a1c', 0, 0.25, { clearcoat: 1 }); set('beacon', '#1446ff', 0, 0.2, { clearcoat: 1 }); this.material('beacon').emissive.set('#0a2cff');
    set('chrome', '#f0f1f2', 1, 0.05); set('lamp', '#16181b', 0.7, 0.25); set('redlens', '#4a0206', 0.1, 0.12, { clearcoat: 1 }); set('rubber', '#0d0e0f', 0, 0.7); set('mesh', '#ffffff', 0.3, 0.45);
    Object.assign(this.material('lens'), { transparent: true, opacity: 0.06, metalness: 0, roughness: 0.02, depthWrite: false }); this.material('lens').color.set('#dfe8ee');
    const g = this.material('glass');
    Object.assign(g, { transparent: true, opacity: 0.38 + s.tint * 0.57, metalness: 0.1, roughness: 0.03, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.1 }); g.color.set('#0c1114');
    this.glow();
  }

  private glow(): void {
    const on = this.lightsOn, h = this.material('headlight'), t = this.material('taillight');
    Object.assign(h, { metalness: 0.5, roughness: 0.12, clearcoat: 1, emissiveIntensity: on ? 3.5 : 0.25 }); h.color.set('#e9eef2'); h.emissive.set('#f4f8ff');
    Object.assign(t, { metalness: 0.1, roughness: 0.16, clearcoat: 1, emissiveIntensity: on ? 2.4 : 0.15 }); t.color.set('#b00d14'); t.emissive.set('#ff1420');
  }
  setLights(on: boolean): void { this.lightsOn = on; this.glow(); this.dirty = true; }

  look(v: View, now = false): void {
    const [az, el, k] = VIEWS[v], a = (az * Math.PI) / 180, e = (el * Math.PI) / 180;
    const asp = this.cam.aspect, half = Math.tan((this.cam.fov * Math.PI) / 360);
    const need = Math.max((this.size * 0.52) / (half * asp), (this.size * 0.27) / half, (this.tall * 0.82) / half) + 0.8, d = need * k;
    const target = new THREE.Vector3(0, this.midZ, this.midY);
    // az 0 looks at the nose: the nose points to -y in the car's frame, which is +z here
    const pos = new THREE.Vector3(Math.sin(a) * Math.cos(e) * -d, target.y + Math.sin(e) * d, target.z + Math.cos(a) * Math.cos(e) * d);
    if (now || this.calm) { this.cam.position.copy(pos); this.ctl.target.copy(target); this.ctl.update(); } else this.goal = { pos, target };
    this.ctl.minDistance = 2.2; this.ctl.maxDistance = need * 1.7;
    this.dirty = true;
  }

  private resize(): void {
    const w = this.host.clientWidth, h = this.host.clientHeight;
    if (!w || !h) return;
    this.renderer.setPixelRatio(this.ratio()); this.renderer.setSize(w, h); this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    if (this.model) this.look('hero', true);
    this.dirty = true;
  }

  private frame(): void {
    if (this.goal) {
      const c = this.cam.position, from = new THREE.Spherical().setFromVector3(c.clone().sub(this.ctl.target)), to = new THREE.Spherical().setFromVector3(this.goal.pos.clone().sub(this.goal.target));
      let dt = to.theta - from.theta; if (dt > Math.PI) dt -= 2 * Math.PI; if (dt < -Math.PI) dt += 2 * Math.PI;
      const k = 0.09;
      from.theta += dt * k; from.phi += (to.phi - from.phi) * k; from.radius += (to.radius - from.radius) * k;
      this.ctl.target.lerp(this.goal.target, k);
      c.setFromSpherical(from).add(this.ctl.target);
      if (Math.abs(dt) < 0.002 && c.distanceTo(this.goal.pos) < 0.02) this.goal = null;
      this.dirty = true;
    }
    if (this.bump > 0) { this.bump = Math.max(0, this.bump - (this.boing ? 0.03 : 0.06)); const q = Math.sin(this.bump * Math.PI * (this.boing ? 6 : 2)) * this.bump; this.car.position.y = this.boing ? 0 : Math.max(-0.008, q * 0.012); this.car.scale.set(1 - q * (this.boing ? 0.05 : 0), 1, 1 + q * (this.boing ? 0.1 : 0)); this.dirty = true; }
    if (this.ctl.update()) this.dirty = true;
    if (this.dirty) { this.dirty = false; this.still = 0; } else if (++this.still < 3 || this.photo.done) { this.drew = false; return; } // hold for a moment before refining
    this.pace(); this.drew = true;
    this.expose(this.still === 0);
  }

  /** Take one frame. A fresh one starts a new picture, the rest refine it. */
  private expose(fresh: boolean): void {
    this.aim(fresh ? 0 : this.still);
    if (fresh) { this.photo.restart(); if (!this.simple) this.ground.reflect(this.renderer, this.scene, this.cam, this.stage, [this.ground.mesh, this.shadow], this.sun); else this.ground.mesh.material.uniforms.gloss.value = 0; }
    this.photo.render(this.scene, this.cam);
  }

  /** Render a still, used for garage thumbnails and the vehicle picture in BeamNG. */
  snapshot(w: number, h: number, quick = false): string {
    const r = this.renderer, size = r.getSize(new THREE.Vector2()), pr = r.getPixelRatio(), p = this.cam.position.clone(), t = this.ctl.target.clone(), a = this.cam.aspect, goal = this.goal;
    r.setPixelRatio(1); r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    this.look('hero', true); this.cam.lookAt(this.ctl.target);
    this.still = 0; this.expose(true);
    while (!quick && !this.photo.done) { this.still++; this.expose(false); }
    const url = r.domElement.toDataURL('image/jpeg', 0.9);
    r.setPixelRatio(pr); r.setSize(size.x, size.y); this.cam.aspect = a; this.cam.updateProjectionMatrix();
    this.cam.position.copy(p); this.ctl.target.copy(t); this.ctl.update(); this.goal = goal; this.dirty = true;
    this.frame();
    return url;
  }
  /** A quick still of another car. Nothing of it reaches the screen, because the open car is back before the browser paints. */
  thumb(other: CarSpec, open: CarSpec, w: number, h: number): string {
    const p = this.cam.position.clone(), t = this.ctl.target.clone(), goal = this.goal, bump = this.bump;
    this.update(other, true); this.bump = 0; this.car.scale.set(1, 1, 1); this.car.position.y = 0;
    const url = this.snapshot(w, h, true);
    this.update(open, true); this.cam.position.copy(p); this.ctl.target.copy(t); this.ctl.update(); this.goal = goal; this.bump = bump;
    this.dirty = true; this.frame(); this.drew = false; // a pause like this is not a slow graphics card
    return url;
  }
}
