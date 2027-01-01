import { PRESETS, presetById } from '../src/model/presets';
import { fromPreset, LIMITS, sanitize, type CarSpec } from '../src/model/spec';
import { makeVariant, variantsOf } from '../src/model/variants';

/** Every variant of every body, dealt out evenly between test files. */
export const share = (k: number, of: number): CarSpec[] => PRESETS.flatMap((p) => variantsOf(p.id).map((v) => makeVariant(p.id, v.id))).filter((_, i) => i % of === k);

/** A body with every slider pushed to one end. */
export const extreme = (end: 0 | 1, body: string): CarSpec => sanitize({ ...fromPreset(presetById(body)), ...Object.fromEntries(Object.entries(LIMITS).map(([k, v]) => [k, v[end]])), name: `Extreme ${end} ${body}` });
