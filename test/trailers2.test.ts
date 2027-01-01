import { TRAILERS } from '../src/model/presets';
import { makeVariant, variantsOf } from '../src/model/variants';
import { extreme } from './share';
import { checkTrailers } from './trailerChecks';

checkTrailers([...TRAILERS.flatMap((t) => [extreme(0, t.id), extreme(1, t.id)]), ...TRAILERS.map((t) => makeVariant(t.id, variantsOf(t.id).at(-1)!.id))]);
