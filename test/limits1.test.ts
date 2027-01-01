import { checkMods } from './checks';
import { extreme } from './share';
import { PRESETS } from '../src/model/presets';

checkMods(PRESETS.map((p) => extreme(1, p.id)));
