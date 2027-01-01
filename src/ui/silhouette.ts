import { shapeOf } from '../geometry/shape';
import type { BodyPreset } from '../model/presets';
import { fromPreset } from '../model/spec';

/** Side-on icon drawn from the same profile the 3D body uses. All share one scale, so a van looks bigger than a city car. */
export function silhouette(p: BodyPreset): string {
  const s = shapeOf(fromPreset(p)), ox = (5.8 - s.L) / 2, X = (y: number) => ((y + ox) * 20).toFixed(1), Y = (z: number) => (42 - z * 20).toFixed(1), pts: string[] = [];
  const z0 = s.sill + 0.03;
  for (let i = 0; i <= 24; i++) { const y = (i / 24) * s.L; pts.push(`${X(y)} ${Y(Math.max(s.zs(y), s.zt(y)))}`); }
  const c = s.cab, glass = p.cab.open ? `M${X(c.fb)} ${Y(s.zt(c.fb))}L${X(c.ft)} ${Y(c.zF)}` : `M${X(c.fb)} ${Y(s.zt(c.fb))}Q${X(c.ft - 0.1)} ${Y(c.zF)} ${X(c.ft + 0.2)} ${Y(c.zF)}L${X(c.rt - 0.1)} ${Y(c.zR)}Q${X(c.rt)} ${Y(c.zR)} ${X(c.rb)} ${Y(s.zt(c.rb))}z`;
  const w = [s.yF, s.yR].map((y) => `<circle cx="${X(y)}" cy="${Y(s.R)}" r="${(s.R * 20).toFixed(1)}" fill="#15171a"/><circle cx="${X(y)}" cy="${Y(s.R)}" r="${(s.R * 11).toFixed(1)}" fill="#d5d8db"/>`).join('');
  return `<svg viewBox="0 0 116 44" aria-hidden="true"><path d="${glass}" fill="${p.cab.open ? 'none' : '#3a4047'}" stroke="#3a4047" stroke-width="${p.cab.open ? 1.6 : 0}"/><path d="M${X(0.03)} ${Y(z0)}L${pts.join('L')}L${X(s.L - 0.03)} ${Y(z0)}z" fill="#8b9299"/>${w}</svg>`;
}
