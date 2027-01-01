import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { bounds, buildCar, type CarModel } from '../geometry/car';
import { LOADS } from '../geometry/loads';
import type { Mat, Mesh } from '../geometry/mesh';
import { crazyOf, FUN, SKIN_SIZE, skinPixels } from '../model/crazy';
import { byId, FINISHES } from '../model/options';
import type { CarSpec, Paint } from '../model/spec';

const TRIM: Record<string, [string, number, number]> = {
  chrome: ['#e8eaec', 1, 0.08], black: ['#101113', 0.3, 0.35], body: ['#15171a', 0.3, 0.4], gold: ['#d6a23c', 1, 0.2], carbon: ['#1b1d20', 0.5, 0.28],
};

export type View = 'hero' | 'front' | 'side' | 'rear' | 'wheel' | 'top';
const VIEWS: Record<View, [number, number, number]> = { // azimuth, elevation (degrees), distance factor
  hero: [-38, 11, 1], front: [-18, 8, 0.88], side: [-90, 6, 1], rear: [-146, 13, 0.98], wheel: [-68, 4, 0.72], top: [-40, 38, 1.08],
};

/** Light box for reflections: long softboxes give the bodywork its highlight lines. */
function studio(renderer: THREE.WebGLRenderer): THREE.Texture {
  const sc = new THREE.Scene();
  sc.add(new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide,
    vertexShader: 'varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: 'varying vec3 p; void main(){ float h = p.y; vec3 c = mix(vec3(.24), vec3(.34), smoothstep(-.05,.5,h)); c = mix(vec3(.16), c, smoothstep(-.12,.02,h)); gl_FragColor = vec4(c,1.); }',
  })));
  const box = (w: number, h: number, p: [number, number, number], k: number) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k), side: THREE.DoubleSide }));
    m.position.set(...p); m.lookAt(0, 0, 0); sc.add(m);
  };
  box(2.2, 16, [0, 9, 0], 4.5); box(16, 2.2, [11, 4.5, 0], 5); box(16, 2.2, [-11, 4.5, 0], 4); box(9, 3, [0, 4, 13], 3.5); box(9, 2, [0, 5, -13], 3);
  const g = new THREE.PMREMGenerator(renderer), t = g.fromScene(sc, 0.015).texture;
  g.dispose();
  return t;
}

export class Viewer {
  readonly renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private cam = new THREE.PerspectiveCamera(28, 1, 0.1, 80);
  private ctl: OrbitControls;
  private car = new THREE.Group();
  private mats = new Map<Mat, THREE.MeshPhysicalMaterial>();
  private floor: THREE.Mesh<THREE.CircleGeometry, THREE.ShaderMaterial>;
  private size = 4.6; private tall = 1.4; private sun = new THREE.DirectionalLight('#fff', 1.1); private midZ = 0.6; private midY = 0;
  private goal: { pos: THREE.Vector3; target: THREE.Vector3 } | null = null;
  private dirty = true; private bump = 0; private boing = false;
  private skins = new Map<string, THREE.DataTexture>();
  private bg = new THREE.Color('#d9d9d6'); private bgGoal = new THREE.Color('#d9d9d6');
  private beams = new THREE.Group();
  lightsOn = false;
  model: CarModel | null = null;
  private calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  constructor(private host: HTMLElement) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: false });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 1.0;
    this.renderer.shadowMap.enabled = true;
    host.append(this.renderer.domElement);
    this.scene.environment = studio(this.renderer);
    this.scene.background = this.bg;
    const sun = this.sun;
    sun.position.set(4, 11.2, 4.8); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 9;
    Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 24 });
    sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
    this.scene.add(sun);
    const sh = new THREE.Mesh(new THREE.CircleGeometry(12, 48), new THREE.ShadowMaterial({ opacity: 0.22 }));
    sh.rotation.x = -Math.PI / 2; sh.position.y = 0.002; sh.receiveShadow = true; this.scene.add(sh);
    // soft contact shadow, which is what makes the car feel parked rather than floating
    this.floor = new THREE.Mesh(new THREE.CircleGeometry(12, 48), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { s: { value: new THREE.Vector2(1, 2) } },
      vertexShader: 'varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
      fragmentShader: 'varying vec2 p; uniform vec2 s; void main(){ vec2 d = max(abs(p) - s + .35, 0.); float k = smoothstep(.75, 0., length(d)); gl_FragColor = vec4(0.,0.,0., k*k*.62); }',
    }));
    this.floor.rotation.x = -Math.PI / 2; this.floor.position.y = 0.001; this.scene.add(this.floor);
    this.car.rotation.x = -Math.PI / 2; // BeamNG's z-up frame to three's y-up
    this.scene.add(this.car); this.car.add(this.beams);

    this.ctl = new OrbitControls(this.cam, this.renderer.domElement);
    Object.assign(this.ctl, { enableDamping: true, dampingFactor: 0.08, enablePan: false, minPolarAngle: 0.25, maxPolarAngle: 1.54, rotateSpeed: 0.7 });
    this.ctl.addEventListener('start', () => { this.goal = null; });
    this.ctl.addEventListener('change', () => { this.dirty = true; });
    new ResizeObserver(() => this.resize()).observe(host);
    this.resize();
    // A graphics driver can restart at any time. three.js reloads the car by itself, but not the reflections, which were drawn on the card.
    this.renderer.domElement.addEventListener('webglcontextlost', () => console.warn('Graphics context lost'));
    this.renderer.domElement.addEventListener('webglcontextrestored', () => { console.warn('Graphics context restored'); this.scene.environment = studio(this.renderer); this.dirty = true; });
    const tick = () => { requestAnimationFrame(tick); this.frame(); };
    tick();
  }

  private material(m: Mat): THREE.MeshPhysicalMaterial {
    let x = this.mats.get(m);
    if (!x) { x = new THREE.MeshPhysicalMaterial(); x.name = m; this.mats.set(m, x); }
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
    for (const c of [...this.car.children]) if (c !== this.beams) { this.car.remove(c); (c as THREE.Mesh).geometry.dispose(); }
    for (const p of this.model.parts) for (const m of p.meshes) this.car.add(this.mesh(m));
    const sh = this.model.shape;
    this.size = Math.max(sh.L, 3.9); this.tall = (sh.p.box?.z ?? sh.H) + sh.lift + 0.15;
    const r = Math.max(4, sh.L * 0.62); Object.assign(this.sun.shadow.camera, { left: -r, right: r, top: r, bottom: -r }); this.sun.shadow.camera.updateProjectionMatrix(); this.midZ = this.tall * 0.44; this.midY = (sh.L / 2 - sh.y0);
    const foot = this.floor.material.uniforms.s.value as THREE.Vector2; foot.set(sh.W / 2 + 0.05, sh.L / 2 + 0.05);
    this.boing = crazyOf(s).on;
    if (this.boing || this.model.trailer) { // crazy cars and trailers can be any shape, so frame what was actually built
      const { lo, hi } = bounds(this.model), l = hi[1] - lo[1], q = Math.max(4, l * 0.62, hi[2]);
      this.size = Math.max(3.9, l, (hi[0] - lo[0]) * 1.15) * 1.07; this.tall = hi[2] + 0.1; this.midZ = this.tall * 0.46; this.midY = -(lo[1] + hi[1]) / 2; foot.set((hi[0] - lo[0]) / 2, this.model.trailer ? l / 2 - 0.45 : l / 2);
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
    o.castShadow = m.mat !== 'glass';
    if (m.mat === 'glass') o.renderOrder = 2;
    return o;
  }

  private skin(id: string): THREE.DataTexture | null {
    if (id === 'none') return null;
    let t = this.skins.get(id);
    if (!t) {
      t = new THREE.DataTexture(skinPixels(id), SKIN_SIZE, SKIN_SIZE); this.skins.set(id, t);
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
    set('black', '#131416', 0.1, 0.5); set('under', '#0b0b0c', 0, 0.95); set('interior', '#1d1e21', 0, 0.85); set('seat', '#2a2b2f', 0, 0.75);
    set('tire', '#17181a', 0, 0.86); set('rim', s.rimColor, 0.75, 0.3, { clearcoat: 0.7 }); set('disc', '#9a9da1', 0.95, 0.32); set('caliper', s.caliper, 0.1, 0.4, { clearcoat: 1 });
    set('exhaust', '#d6d8da', 1, 0.15); set('plate', '#e9ebe6', 0, 0.5); set('signal', '#e98a1c', 0, 0.25, { clearcoat: 1 }); set('beacon', '#1446ff', 0, 0.2, { clearcoat: 1 }); this.material('beacon').emissive.set('#0a2cff');
    const g = this.material('glass');
    Object.assign(g, { transparent: true, opacity: 0.38 + s.tint * 0.57, metalness: 0.1, roughness: 0.03, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.1 }); g.color.set('#0c1114');
    this.glow();
    const hsl = { h: 0, s: 0, l: 0 }; new THREE.Color(s.paint.color).getHSL(hsl);
    const grey = hsl.s < 0.12; // the studio takes the opposite hue, so any paint stands out
    this.bgGoal.setHSL(grey ? 0.1 : (hsl.h + 0.47) % 1, crazy.on ? 0.55 : grey ? 0.3 : 0.24, hsl.l > 0.8 ? 0.5 : 0.64);
    if (this.calm) this.bg.copy(this.bgGoal);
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
    this.renderer.setSize(w, h); this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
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
    if (Math.abs(this.bg.r - this.bgGoal.r) + Math.abs(this.bg.g - this.bgGoal.g) + Math.abs(this.bg.b - this.bgGoal.b) > 0.004) { this.bg.lerp(this.bgGoal, 0.08); this.dirty = true; }
    if (this.ctl.update()) this.dirty = true;
    if (!this.dirty) return;
    this.dirty = false;
    this.renderer.render(this.scene, this.cam);
  }

  /** Render a still, used for garage thumbnails and the vehicle picture in BeamNG. */
  snapshot(w: number, h: number): string {
    const r = this.renderer, size = r.getSize(new THREE.Vector2()), pr = r.getPixelRatio(), p = this.cam.position.clone(), t = this.ctl.target.clone(), a = this.cam.aspect, goal = this.goal;
    r.setPixelRatio(1); r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    this.look('hero', true); this.cam.lookAt(this.ctl.target);
    r.render(this.scene, this.cam);
    const url = r.domElement.toDataURL('image/jpeg', 0.9);
    r.setPixelRatio(pr); r.setSize(size.x, size.y); this.cam.aspect = a; this.cam.updateProjectionMatrix();
    this.cam.position.copy(p); this.ctl.target.copy(t); this.ctl.update(); this.goal = goal; this.dirty = true;
    this.frame();
    return url;
  }
}
