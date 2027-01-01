import { expect, it } from 'vitest';
import { PRESETS } from '../src/model/presets';
import { fromPreset, goCrazy, type CarSpec } from '../src/model/spec';
import { checkMods, load } from './checks';
import { extreme } from './share';
import { rows } from './softbody';

const hitched = (s: CarSpec): CarSpec => ({ ...s, hitch: true, name: `${s.name} hitched` });
const cars = [...PRESETS.map(fromPreset), ...['kart', 'minicar', 'bus', 'monster', 'supercar'].flatMap((b) => [extreme(0, b), extreme(1, b)])];
checkMods(cars.map(hitched));

it('puts the ball behind the bodywork and always at the same height', () => {
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (const s of [...cars, ...PRESETS.map((p) => goCrazy(fromPreset(p), rnd))].map(hitched)) {
    const all = rows(load(s).part.nodes), ball = all.filter((r) => r.props.couplerTag);
    expect(ball.map((r) => r.props.couplerTag), s.name).toEqual(['tow_hitch']);
    expect(ball[0].cells[3], s.name).toBeCloseTo(0.46);
    expect(ball[0].cells[2] as number, s.name).toBeGreaterThan(Math.max(...all.filter((r) => /^f[lcr]6$/.test(String(r.cells[0]))).map((r) => r.cells[2] as number)));
  }
}, 60000);
it('leaves cars without one alone', () => {
  const { part, text } = load(fromPreset(PRESETS[0]));
  expect(JSON.stringify(part)).not.toMatch(/hitch|coupler/); expect(text('main.materials.json')).not.toMatch(/load_/);
});
