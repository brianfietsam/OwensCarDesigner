import * as THREE from 'three';

/** Fine grit plus larger stains, tiling. */
function grit(): THREE.DataTexture {
  const N = 256, o = new Uint8Array(N * N * 4); let s = 7;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const layer = (c: number) => { const g = Array.from({ length: c * c }, rnd); return (x: number, y: number) => {
    const u = (x / N) * c, v = (y / N) * c, i = Math.floor(u), j = Math.floor(v), f = u - i, h = v - j, e = (a: number) => a * a * (3 - 2 * a), at = (a: number, b: number) => g[(b % c) * c + (a % c)];
    return (at(i, j) * (1 - e(f)) + at(i + 1, j) * e(f)) * (1 - e(h)) + (at(i, j + 1) * (1 - e(f)) + at(i + 1, j + 1) * e(f)) * e(h);
  }; };
  const a = [layer(4), layer(9), layer(23), layer(64), layer(128)], k = [0.3, 0.22, 0.16, 0.16, 0.16];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const v = a.reduce((q, f, i) => q + f(x, y) * k[i], 0), w = (y * N + x) * 4; o[w] = v * 255; o[w + 1] = rnd() * 255; o[w + 2] = a[1](x, y) * 255; o[w + 3] = 255; }
  const t = new THREE.DataTexture(o, N, N);
  Object.assign(t, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, magFilter: THREE.LinearFilter, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, anisotropy: 8, needsUpdate: true });
  return t;
}

/** The floor takes its colour from the surroundings photo below the horizon, so it runs into the background without an edge. */
export class Ground {
  readonly mesh: THREE.Mesh<THREE.CircleGeometry, THREE.ShaderMaterial>;
  private mirror: THREE.WebGLRenderTarget;
  constructor() {
    this.mirror = new THREE.WebGLRenderTarget(512, 512, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    this.mesh = new THREE.Mesh(new THREE.CircleGeometry(30, 64), new THREE.ShaderMaterial({
      transparent: true,
      uniforms: { pano: { value: null }, turn: { value: 0 }, grit: { value: grit() }, grain: { value: 0.5 }, gloss: { value: 0.2 }, foot: { value: new THREE.Vector2(1, 2) }, mid: { value: 0 }, mirror: { value: this.mirror.texture }, view: { value: new THREE.Vector2(1, 1) } },
      vertexShader: 'varying vec3 w; void main(){ vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
      fragmentShader: `
        varying vec3 w; uniform sampler2D pano, grit, mirror; uniform float turn, grain, gloss, mid; uniform vec2 foot, view;
        vec3 sky(vec3 d){ float u = atan(d.z, d.x) / 6.28318 + .5 + turn; return textureLod(pano, vec2(u, asin(clamp(d.y, -1., 1.)) / 3.14159 + .5), 3.5).rgb; }
        void main(){
          float r = length(w.xz); vec3 eye = normalize(w - cameraPosition);
          vec3 near = (sky(vec3(.7, -.7, 0.)) + sky(vec3(-.7, -.7, 0.)) + sky(vec3(0., -.7, .7)) + sky(vec3(0., -.7, -.7))) * .25;
          vec3 c = mix(near, sky(normalize(vec3(eye.x, min(eye.y, -.06), eye.z))), smoothstep(3., 16., r));
          vec3 a = texture2D(grit, w.xz * .33).rgb, b = texture2D(grit, w.xz * .061 + .37).rgb, e = texture2D(grit, w.zx * 1.9).rgb;
          c *= 1. + grain * ((a.r - .5) * .9 + (b.r - .5) * 1.1 + (e.g - .5) * .5 * smoothstep(14., 3., length(w - cameraPosition)));
          float cr = min(foot.x, .75); vec2 d = abs(w.xz - vec2(0., mid)) - foot + cr; float out_ = length(max(d, 0.)) + min(max(d.x, d.y), 0.) - cr;
          float shade = mix(.07, 1., smoothstep(-.55, .2, out_)) * mix(.72, 1., smoothstep(0., 1.3, out_)); // light that cannot get under the car
          c *= shade;
          vec2 s = gl_FragCoord.xy / view; float wob = (a.r - .5) * .012 * grain;
          vec4 m = (textureLod(mirror, s + vec2(0., wob), 1.6) + textureLod(mirror, s + vec2(.003, -.004), 2.6) + textureLod(mirror, s + vec2(-.003, .004), 2.6)) / 3.;
          float f = gloss * (.25 + .75 * pow(1. - abs(eye.y), 3.)) * (1. - grain * .8 * smoothstep(.35, .7, a.b));
          c = c * (1. - f * m.a) + m.rgb * f;
          gl_FragColor = vec4(c, 1. - smoothstep(14., 27., r));
        }`,
    }));
    this.mesh.rotation.x = -Math.PI / 2;
  }
  /** Draw the car upside down into a small picture that the floor then shows blurred. */
  reflect(r: THREE.WebGLRenderer, scene: THREE.Scene, cam: THREE.Camera, car: THREE.Object3D, hide: THREE.Object3D[], sun: THREE.Light): void {
    const size = r.getDrawingBufferSize(new THREE.Vector2()), w = Math.max(1, size.x >> 1), h = Math.max(1, size.y >> 1), bg = scene.background, power = sun.intensity, auto = r.shadowMap.autoUpdate, shown = hide.map((o) => o.visible);
    if (this.mirror.width !== w || this.mirror.height !== h) this.mirror.setSize(w, h);
    this.mesh.material.uniforms.view.value.copy(size);
    scene.background = null; sun.intensity = 0; r.shadowMap.autoUpdate = false; for (const o of hide) o.visible = false;
    car.scale.y = -1; car.updateMatrixWorld(true);
    r.setRenderTarget(this.mirror); r.setClearColor(0, 0); r.clear(); r.render(scene, cam); r.setRenderTarget(null);
    car.scale.y = 1; car.updateMatrixWorld(true);
    scene.background = bg; sun.intensity = power; r.shadowMap.autoUpdate = auto; hide.forEach((o, i) => { o.visible = shown[i]; });
  }
}
