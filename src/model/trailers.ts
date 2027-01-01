/** What makes a trailer a trailer. Distances are metres; overall length, width, height and wheels sit in the body style like any other vehicle's. */
export interface TrailerDef {
  /** From the ball coupler back to the start of the deck. */
  tongue: number;
  /** Height of the deck, and of whatever is built on top of it. */
  deck: number; wall: number;
  axles: 1 | 2 | 3;
  /** Wheels stand beside the deck under fenders, rather than below it. */
  out: boolean;
  /** Closed on top, so things land on the roof. */
  roofed?: boolean;
  /** The last stretch of deck slopes down to this height, for driving on. */
  ramp?: { len: number; z: number };
  /** Something it can carry, as part of the trailer. */
  cargo?: { name: string; mass: number; h: number; on: boolean };
}

interface Row { id: string; name: string; blurb: string; L: number; W: number; R: number; rim: number; tw: number; mass: number; rimStyle?: string; tire?: string; def: TrailerDef }

/** Every car's hitch ball and every trailer's coupler sit at this height, so any of them can pull any other. */
export const HITCH_Z = 0.46;

export const TRAILER_ROWS: Row[] = [
  { id: 'utility', name: 'Utility trailer', blurb: 'Carries nearly anything', L: 4.3, W: 2.0, R: 0.3, rim: 14, tw: 0.185, mass: 420, def: { tongue: 1.3, deck: 0.5, wall: 0.45, axles: 1, out: true, cargo: { name: 'Moving boxes', mass: 180, h: 0.9, on: false } } },
  { id: 'flatbed', name: 'Flatbed trailer', blurb: 'Big, flat and ready', L: 7.6, W: 2.4, R: 0.36, rim: 16, tw: 0.235, mass: 1350, def: { tongue: 1.5, deck: 0.88, wall: 0.06, axles: 2, out: false, cargo: { name: 'Hay bales', mass: 900, h: 1.1, on: false } } },
  { id: 'carhauler', name: 'Car hauler', blurb: 'Drive a car up the back', L: 8.3, W: 2.56, R: 0.33, rim: 15, tw: 0.205, mass: 1150, def: { tongue: 1.4, deck: 0.58, wall: 0.05, axles: 2, out: true, ramp: { len: 1.9, z: 0.16 } } },
  { id: 'enclosed', name: 'Cargo trailer', blurb: 'Locks up tight', L: 6.2, W: 2.45, R: 0.33, rim: 15, tw: 0.205, mass: 1250, def: { tongue: 1.3, deck: 0.5, wall: 2.0, axles: 2, out: true, roofed: true } },
  { id: 'dumper', name: 'Dump trailer', blurb: 'Dirt, rocks, more dirt', L: 5.6, W: 2.4, R: 0.36, rim: 16, tw: 0.235, mass: 1700, rimStyle: 'six', def: { tongue: 1.45, deck: 0.68, wall: 0.85, axles: 2, out: true, cargo: { name: 'A pile of dirt', mass: 1400, h: 0.95, on: false } } },
  { id: 'caravan', name: 'Travel trailer', blurb: 'Home, but it follows you', L: 7.4, W: 2.35, R: 0.34, rim: 15, tw: 0.215, mass: 2100, def: { tongue: 1.35, deck: 0.45, wall: 2.25, axles: 2, out: false, roofed: true } },
  { id: 'teardrop', name: 'Teardrop camper', blurb: 'Tiny bed on wheels', L: 4.1, W: 2.05, R: 0.32, rim: 15, tw: 0.195, mass: 620, rimStyle: 'six', def: { tongue: 1.15, deck: 0.42, wall: 1.35, axles: 1, out: true, roofed: true } },
  { id: 'tinyhouse', name: 'Tiny house', blurb: 'With a chimney and all', L: 7.6, W: 2.45, R: 0.36, rim: 16, tw: 0.235, mass: 3600, def: { tongue: 1.4, deck: 0.8, wall: 2.55, axles: 3, out: false, roofed: true } },
  { id: 'foodtrailer', name: 'Food trailer', blurb: 'Tacos to go', L: 5.7, W: 2.3, R: 0.33, rim: 15, tw: 0.205, mass: 1600, def: { tongue: 1.3, deck: 0.46, wall: 2.1, axles: 1, out: false, roofed: true } },
  { id: 'horsebox', name: 'Horse trailer', blurb: 'Two horse power', L: 5.5, W: 2.35, R: 0.34, rim: 16, tw: 0.215, mass: 1450, def: { tongue: 1.35, deck: 0.45, wall: 2.05, axles: 2, out: true, roofed: true } },
  { id: 'boat', name: 'Boat trailer', blurb: 'Speedboat included', L: 7.2, W: 2.35, R: 0.32, rim: 14, tw: 0.195, mass: 480, def: { tongue: 1.3, deck: 0.5, wall: 0.1, axles: 2, out: true, cargo: { name: 'Speedboat', mass: 950, h: 1.15, on: true } } },
  { id: 'jetski', name: 'Jet ski trailer', blurb: 'Two skis, one weekend', L: 4.7, W: 2.5, R: 0.28, rim: 14, tw: 0.17, mass: 300, def: { tongue: 1.3, deck: 0.45, wall: 0.06, axles: 1, out: true, cargo: { name: 'Jet skis', mass: 520, h: 0.9, on: true } } },
  { id: 'tanker', name: 'Tanker trailer', blurb: 'Please do not crash it', L: 8.2, W: 2.35, R: 0.4, rim: 17, tw: 0.245, mass: 2900, rimStyle: 'six', def: { tongue: 1.5, deck: 0.98, wall: 1.65, axles: 2, out: false, roofed: true } },
  { id: 'logger', name: 'Log trailer', blurb: 'Straight from the forest', L: 8.0, W: 2.3, R: 0.4, rim: 17, tw: 0.245, mass: 1500, rimStyle: 'steel', tire: 'allterrain', def: { tongue: 1.6, deck: 0.95, wall: 1.25, axles: 2, out: false, cargo: { name: 'Logs', mass: 2600, h: 1.25, on: true } } },
  { id: 'container', name: 'Container trailer', blurb: 'Fresh off the ship', L: 7.9, W: 2.44, R: 0.4, rim: 17, tw: 0.245, mass: 3400, def: { tongue: 1.6, deck: 1.0, wall: 2.45, axles: 2, out: false, roofed: true } },
  { id: 'longbox', name: 'Long box trailer', blurb: 'Big-rig size, car hitch', L: 10.8, W: 2.5, R: 0.42, rim: 18, tw: 0.255, mass: 4600, def: { tongue: 1.6, deck: 1.05, wall: 2.6, axles: 3, out: false, roofed: true } },
  { id: 'rocket', name: 'Rocket trailer', blurb: 'Launch pad sold separately', L: 8.2, W: 2.4, R: 0.36, rim: 16, tw: 0.235, mass: 1200, def: { tongue: 1.5, deck: 0.88, wall: 0.08, axles: 2, out: false, cargo: { name: 'Rocket', mass: 1100, h: 1.55, on: true } } },
];

const among = (ids: string) => { const all = new Set(ids.split(' ')); return (id: string) => all.has(id); };
/** Which paint and trim choices can be seen on a trailer. The app hides the others. */
export const SHOWS = {
  glass: among('caravan teardrop tinyhouse foodtrailer horsebox boat rocket'), roof: among('enclosed caravan teardrop tinyhouse foodtrailer horsebox longbox'),
  stripes: among('enclosed caravan teardrop tinyhouse foodtrailer horsebox longbox'), /** one accent band, on or off */ band: among('dumper tanker container'), trim: among('enclosed caravan teardrop foodtrailer horsebox longbox rocket'),
};
