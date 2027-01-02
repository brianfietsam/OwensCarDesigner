import type * as THREE from 'three';

export type Surface = 'flake' | 'glass' | 'rubber' | 'grille';
const HASH = 'vec3 hash33(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }\n';

/** Small-scale surface that the plain material cannot show. Works from the point on the car, so it needs no texture files. */
const BUMPS: Record<Exclude<Surface, 'glass'>, string> = {
  // Metal flakes under the clear coat: every half millimetre tilts its own way. They melt together once they are smaller than a pixel.
  flake: `{ vec3 f = vSpot * 900.; float seen = clamp(1.6 - length(fwidth(f)) * .22, .0, 1.);
    normal = normalize(normal + (hash33(floor(f)) - .5) * .28 * metalnessFactor * smoothstep(.1, .3, roughnessFactor) * (.35 + .65 * seen)); }`,
  rubber: `{ vec3 f = vSpot * 420.; float seen = clamp(1.3 - length(fwidth(f)) * .5, 0., 1.); normal = normalize(normal + (hash33(floor(f)) - .5) * .25 * seen); }`,
  grille: '',
};

export function finishShader(m: THREE.MeshPhysicalMaterial, s: Surface | undefined): void {
  if (!s) return;
  m.customProgramCacheKey = () => s;
  m.onBeforeCompile = (p) => {
    if (s === 'glass') { // reflections on glass are as strong as on anything else, however clear it is
      p.fragmentShader = p.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight = totalDiffuse + (outgoingLight - totalDiffuse) / max(diffuseColor.a, .02);\n#include <opaque_fragment>');
      return;
    }
    p.vertexShader = p.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSpot;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvSpot = position;');
    p.fragmentShader = p.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vSpot;\n${HASH}`).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${BUMPS[s]}`);
  };
}
