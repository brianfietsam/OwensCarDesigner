import { checkTowing, PAIRS } from './trailerChecks';

checkTowing(PAIRS.filter((_, i) => i % 2 === 1));
