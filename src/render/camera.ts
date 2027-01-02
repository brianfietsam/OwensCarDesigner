import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

const VERT = 'varying vec2 q; void main(){ q = uv; gl_Position = vec4(position.xy, 0., 1.); }';

/**
 * Turns the scene into a picture the way a camera does: soft shade in the gaps and under the car, glare around bright
 * lights, film-like colour. While nothing moves it keeps averaging slightly shifted frames, which cleans up edges and shade.
 */
export class Photo {
  private raw: THREE.WebGLRenderTarget;
  private sum: THREE.WebGLRenderTarget;
  private n = 0;
  private shade = new FullScreenQuad(new THREE.ShaderMaterial({
    vertexShader: VERT, transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    uniforms: { color: { value: null }, depth: { value: null }, inv: { value: new THREE.Matrix4() }, proj: { value: new THREE.Matrix4() }, px: { value: new THREE.Vector2() }, seed: { value: 0 }, k: { value: 1 }, on: { value: 1 } },
    fragmentShader: `
      varying vec2 q; uniform sampler2D color, depth; uniform mat4 inv, proj; uniform vec2 px; uniform float seed, k, on;
      vec3 at(vec2 u){ vec4 p = inv * vec4(vec3(u, texture2D(depth, u).r) * 2. - 1., 1.); return p.xyz / p.w; }
      void main(){
        vec4 c = texture2D(color, q); float d = texture2D(depth, q).r, ao = 1.;
        if (on > .5 && d < .9999) {
          vec3 p = at(q), r = at(q + vec2(px.x, 0.)) - p, l = p - at(q - vec2(px.x, 0.)), u = at(q + vec2(0., px.y)) - p, b = p - at(q - vec2(0., px.y));
          vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(u.z) < abs(b.z) ? u : b));
          float spin = 6.2832 * fract(52.9829 * fract(dot(gl_FragCoord.xy + seed * 5.588, vec2(.06711, .00584)))), occ = 0.;
          for (int i = 0; i < 14; i++) {
            float t = (float(i) + fract(seed * .618 + .5)) / 14., a = spin + float(i) * 2.39996, rad = mix(.03, .42, t * t);
            vec2 s = vec2(cos(a), sin(a)) * rad * vec2(proj[0][0], proj[1][1]) / -p.z * .5;
            vec3 v = at(q + s) - p; float m = dot(v, v);
            occ += max(0., dot(v, n) - .004 - .0012 * -p.z) / (m + .0015) * smoothstep(.5, .1, sqrt(m)) * sqrt(m) ;
          }
          ao = pow(clamp(1. - occ / 14. * 1.9, 0., 1.), 1.25);
        }
        gl_FragColor = vec4(min(c.rgb, 60.) * ao, k);
      }` }));
  private develop = new FullScreenQuad(new THREE.ShaderMaterial({
    vertexShader: VERT, depthTest: false, depthWrite: false,
    uniforms: { color: { value: null }, glare: { value: 0.05 } },
    fragmentShader: `
      varying vec2 q; uniform sampler2D color; uniform float glare;
      vec3 soft(float l){ vec2 s = exp2(l) / vec2(textureSize(color, 0)); vec3 c = vec3(0.);
        for (int i = 0; i < 4; i++) { vec2 o = vec2(i < 2 ? -.5 : .5, i == 0 || i == 2 ? -.5 : .5); c += textureLod(color, q + o * s, l).rgb; } return c * .25; }
      void main(){
        vec3 c = texture2D(color, q).rgb, g = (soft(2.) + soft(3.) + soft(4.) + soft(5.) + soft(6.)) / 5.;
        c = mix(c, g, glare) + max(g - 1.1, 0.) * glare * 1.5;
        vec2 v = q - .5; c *= 1. - dot(v, v) * .42;
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .012;
      }` }));

  constructor(private r: THREE.WebGLRenderer, private simple: boolean) {
    const t = { type: THREE.HalfFloatType };
    this.raw = new THREE.WebGLRenderTarget(1, 1, { ...t, samples: simple ? 2 : 4, depthTexture: new THREE.DepthTexture(1, 1) });
    this.sum = new THREE.WebGLRenderTarget(1, 1, { ...t, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  }
  /** How many still frames make up a finished picture. */
  get frames(): number { return this.simple ? 4 : 16; }
  get done(): boolean { return this.n >= this.frames; }
  restart(): void { this.n = 0; }

  render(scene: THREE.Scene, cam: THREE.PerspectiveCamera): void {
    const r = this.r, size = r.getDrawingBufferSize(new THREE.Vector2());
    if (this.raw.width !== size.x || this.raw.height !== size.y) { this.raw.setSize(size.x, size.y); this.sum.setSize(size.x, size.y); this.n = 0; }
    const i = this.n++, halton = (b: number) => { let f = 1, v = 0, k = i + 1; while (k) { f /= b; v += f * (k % b); k = Math.floor(k / b); } return v; };
    if (i) cam.setViewOffset(size.x, size.y, halton(2) - 0.5, halton(3) - 0.5, size.x, size.y);
    r.setRenderTarget(this.raw); r.clear(); r.render(scene, cam);
    const u = (this.shade.material as THREE.ShaderMaterial).uniforms;
    u.color.value = this.raw.texture; u.depth.value = this.raw.depthTexture; u.inv.value.copy(cam.projectionMatrixInverse); u.proj.value.copy(cam.projectionMatrix);
    u.px.value.set(1 / size.x, 1 / size.y); u.seed.value = i; u.k.value = 1 / (i + 1); u.on.value = this.simple ? 0 : 1;
    if (i) cam.clearViewOffset();
    const auto = r.autoClear; r.autoClear = false;
    r.setRenderTarget(this.sum); this.shade.render(r);
    r.setRenderTarget(null); (this.develop.material as THREE.ShaderMaterial).uniforms.color.value = this.sum.texture; this.develop.render(r);
    r.autoClear = auto;
  }
  dispose(): void { this.raw.dispose(); this.sum.dispose(); }
}
