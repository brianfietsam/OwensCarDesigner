import { PRESETS } from '../src/model/presets';
import { fromPreset } from '../src/model/spec';
import { checkRolling } from './checkRolling';

checkRolling(PRESETS.filter((_, i) => i % 3 === 2).map(fromPreset));
