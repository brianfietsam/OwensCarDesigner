import { expect, it } from 'vitest';
import { buildMod } from '../src/beamng/export';
import { plateText } from '../src/geometry/lettering';
import { presetById } from '../src/model/presets';
import { fromPreset } from '../src/model/spec';

it('ships every picture and material the car refers to', () => {
  for (const trimFinish of ['carbon', 'chrome']) for (const body of ['sedan', 'offroad', 'boat']) {
    const { slug, files } = buildMod({ ...fromPreset(presetById(body)), trimFinish }), text = (f: string) => new TextDecoder().decode(files[`vehicles/${slug}/${f}`]);
    const mats = text('main.materials.json');
    for (const [, path] of mats.matchAll(/"\/(vehicles\/[^"]+\.png)"/g)) expect(files[path], path).toBeDefined();
    const known = JSON.parse(mats) as Record<string, unknown>;
    for (const [, m] of text(`${slug}.dae`).matchAll(/<material id="[^"]+" name="([^"]+)"/g)) expect(known[m], m).toBeDefined();
  }
});

it('fits any name on the number plate', () => {
  expect(plateText('Turbo Falcon')).toBe('TURBO'); expect(plateText('Hot Rod')).toBe('HOT ROD'); expect(plateText('Überlongname')).toBe('UBERLONG'); expect(plateText('!!!')).toBe('OWEN');
});
