import { expect, it } from 'vitest';
import { presetById } from '../src/model/presets';
import { fromPreset } from '../src/model/spec';
import { makeVariant } from '../src/model/variants';
import { checkRolling, exported, swing } from './checkRolling';
import { Roller } from './rolling';
import { extreme } from './share';

checkRolling([...['sedan:drift', 'coupe:track', 'pickup:lifted', 'landyacht:lowrider', 'hatch:rally', 'muscle:drag', 'micro:base', 'suv:electric'].map((q) => makeVariant(...(q.split(':') as [string, string]))), ...['sedan', 'minicar', 'bus'].flatMap((b) => [extreme(0, b), extreme(1, b)])]);

it('notices the tire damping that made 1.4.0 cars wobble', () => {
  const sim = new Roller(exported(fromPreset(presetById('sedan')), { spring: 1, damp: 4 }));
  sim.run(0.6);
  expect(sim.ok && swing(sim, 0.15) < 0.3).toBe(false);
});
