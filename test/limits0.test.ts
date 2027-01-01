import { checkMods } from './checks';
import { reconcile } from '../src/model/spec';
import { extreme } from './share';
import { PRESETS } from '../src/model/presets';

checkMods([...PRESETS.map((p) => extreme(0, p.id)), ...['kart', 'minicar'].flatMap((b) => ['d67', 'i3', 'ev3'].map((engine) => reconcile({ ...extreme(0, b), engine, name: `Light ${b} ${engine}` })))]);
