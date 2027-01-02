import '@fontsource-variable/archivo/wdth.css';
import './ui/style.css';
import { exportZip } from './beamng/export';
import { shapeOf } from './geometry/shape';
import { BOOST_KEY, JUMP_KEY } from './beamng/export';
import { BENDS, calm, CRAZY_LIMITS, GRIPS, HEFTS, MADE, SKINS, STEERS, STUFF, WHEELS, type Crazy } from './model/crazy';
import * as O from './model/options';
import { axleRatio, performance as perf, tireRadius } from './model/perf';
import { BODIES, GROUPS, PRESETS, presetById, type Group } from './model/presets';
import { decode, encode, fromPreset, goCrazy, LIMITS, reconcile, sanitize, type CarSpec } from './model/spec';
import { SHOWS } from './model/trailers';
import { type Car, carsIn, plan, remove, restore, saveNew, twinOf, update } from './model/garage';
import { changeBody, changeVariant, surprise, surpriseTrailer, variantsOf } from './model/variants';
import { chips, el, group, options, picks, slider, swatches, toggle } from './ui/controls';
import { ICON } from './ui/icons';
import { checkForUpdate, install, INSTALLER, installWay, restart, startPwa, updatable } from './ui/pwa';
import { silhouette } from './ui/silhouette';
import { rev } from './ui/sound';
import { garage, setGarage, startSync, sync, syncState } from './ui/sync';
import { Viewer, type View } from './ui/viewer';
import { PLACES } from './render/scenes';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const store = {
  get<T>(k: string, d: T): T { try { return (JSON.parse(localStorage.getItem(k) ?? 'null') as T) ?? d; } catch { return d; } },
  set(k: string, v: unknown): boolean { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
};
const embedded = !!window.claude, SITE = 'https://brianfietsam.github.io/OwensCarDesigner/';

/* ---------- state ---------- */
const shared = location.hash.startsWith('#car=') ? decode(location.hash.slice(5)) : null;
let spec: CarSpec = shared ?? sanitize(store.get<unknown>('car', fromPreset(PRESETS[0])));
if (shared) history.replaceState(null, '', location.pathname + location.search);
let past: CarSpec[] = [], future: CarSpec[] = [], settled = spec, timer = 0, queued = false, rebuild = false;

const trailer = () => presetById(spec.body).trailer, thing = () => (trailer() ? 'trailer' : 'car');

let viewer: Viewer | null = null;
try { viewer = new Viewer($('view'), { place: store.get('place', ''), simple: store.get('simple', false), onSimple: () => { store.set('simple', true); if (!$('toast').matches('.on:has(button)')) toast('Switched to simple graphics to keep things smooth'); } }); } catch (e) {
  console.error('3D view unavailable', e);
  $('view').append(el('p', { cls: 'note', textContent: 'This browser cannot show 3D graphics. You can still design and export your car.', style: 'padding:110px 24px' } as never));
}

// Paint changes only restyle materials; everything else may move metal.
const LOOKS = new Set<keyof CarSpec>(['paint', 'roof', 'accent', 'tint', 'rimColor', 'caliper', 'engine', 'tune', 'drive', 'gearbox', 'finalDrive', 'stiffness', 'brakes', 'abs', 'weight']);
function change(patch: Partial<CarSpec>, redraw = false): void {
  const wasEv = spec.engine.startsWith('ev');
  const geo = Object.keys(patch).some((k) => !LOOKS.has(k as keyof CarSpec));
  spec = reconcile({ ...spec, ...patch });
  apply(geo || wasEv !== spec.engine.startsWith('ev'));
  if (redraw) drawPanel();
}
function apply(geo: boolean): void {
  rebuild ||= geo;
  if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; viewer?.update(spec, rebuild); rebuild = false; }); }
  drawSpecs();
  clearTimeout(timer);
  timer = window.setTimeout(settle, 350);
}
/** One undo step per pause, not one per slider tick. */
function settle(): void {
  clearTimeout(timer);
  if (JSON.stringify(settled) === JSON.stringify(spec)) return;
  past = [...past.slice(-60), settled]; future = []; settled = spec;
  store.set('car', spec); drawTools();
}
function replace(next: CarSpec): void { settle(); spec = next; apply(true); settle(); drawAll(); }
function step(back: boolean): void {
  settle();
  const from = back ? past : future, to = back ? future : past, next = from.pop();
  if (!next) return;
  to.push(spec); spec = settled = next; store.set('car', spec); rebuild = true; viewer?.update(spec, true); rebuild = false; drawAll();
}

/* ---------- chrome ---------- */
const nameBox = $<HTMLInputElement>('name');
nameBox.oninput = () => change({ name: nameBox.value.slice(0, 32) });
// Leave the toolbar alone here: this runs between press and release when someone taps a button straight from the name box.
nameBox.onchange = () => { if (!nameBox.value.trim()) change({ name: 'My car' }); nameBox.value = spec.name; };
nameBox.onkeydown = (e) => { if (e.key === 'Enter') nameBox.blur(); };

function drawTools(): void {
  const b = (icon: keyof typeof ICON, label: string, fn: () => void, o: { off?: boolean; on?: boolean } = {}) => {
    const x = el('button', { cls: 'icon', type: 'button', title: label, ariaLabel: label, innerHTML: ICON[icon], onclick: fn, disabled: !!o.off });
    if (o.on !== undefined) x.setAttribute('aria-pressed', String(o.on));
    return x;
  };
  $('tools').replaceChildren(
    ...(installWay() ? [b('install', 'Install the app', openInstall)] : []),
    b('undo', 'Undo', () => step(true), { off: !past.length }), b('redo', 'Redo', () => step(false), { off: !future.length }),
    b('place', 'Change the surroundings', () => { if (!viewer) return; const p = PLACES[(PLACES.indexOf(viewer.place) + 1) % PLACES.length]; viewer.park(p.id); store.set('place', p.id); toast(p.name); }),
    b('light', 'Headlights', () => { viewer?.setLights(!viewer.lightsOn); drawTools(); }, { on: !!viewer?.lightsOn }),
    ...(trailer() ? [] : [b('sound', 'Rev the engine', () => { try { rev(O.byId(O.ENGINES, spec.engine)); } catch { toast('Sound is not available here'); } })]),
    b('garage', 'Garage', openGarage),
  );
}
function drawSpecs(): void {
  const p = perf(spec), f = (label: string, v: string, unit: string) => el('div', {}, el('dt', { textContent: label }), el('dd', {}, v, el('small', { textContent: unit })));
  const t = trailer();
  if (t) { const sh = shapeOf(spec); $('specs').replaceChildren(f('Length', sh.L.toFixed(1), 'm'), f('Width', sh.W.toFixed(1), 'm'), f('Axles', String(t.axles), ''), f('Weight', p.mass.toLocaleString('en-US'), 'kg')); return; }
  $('specs').replaceChildren(f('Power', String(p.hp), 'hp'), f('0 to 60', Number.isFinite(p.zero60) ? p.zero60.toFixed(1) : '–', 's'), f('Top speed', String(Math.round(p.top)), 'mph'), f('Weight', p.mass.toLocaleString('en-US'), 'kg'));
}

/* ---------- panel ---------- */
type Tab = 'body' | 'paint' | 'trim' | 'wheels' | 'engine' | 'handling' | 'crazy';
const TABS: [Tab, string, View][] = [['body', 'Body', 'hero'], ['paint', 'Paint', 'hero'], ['trim', 'Trim', 'front'], ['wheels', 'Wheels', 'wheel'], ['engine', 'Engine', 'rear'], ['handling', 'Handling', 'side'], ['crazy', 'Crazy', 'hero']];
let tab: Tab = 'body';
const pct = (v: number) => `${Math.round(v * 100)}%`, cm = (v: number) => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v * 100))} cm`;
let shelf: Group | null = null; // which shelf of bodies is open; follows the car until someone picks another
// Of the crazy settings, only these leave the metal where it is.
const CRAZY_LOOKS = new Set<keyof Crazy>(['skin', 'made', 'grip', 'steer', 'heft', 'bouncy', 'boost', 'power']);
function crazy(patch: Partial<Crazy>, redraw = false): void {
  const still = Object.keys(patch).every((k) => CRAZY_LOOKS.has(k as keyof Crazy));
  spec = { ...spec, crazy: { ...spec.crazy, ...patch } };
  apply(!still);
  if (redraw) drawPanel();
}
const PANELS: Record<Tab, () => Node[]> = {
  body() {
    const now = presetById(spec.body), open = shelf ?? now.group, grid = el('div', { cls: 'bodies' });
    const swap = (next: CarSpec) => { spec = next; apply(true); settle(); const y = $('panel').scrollTop; drawAll(); $('panel').scrollTop = y; };
    grid.setAttribute('role', 'radiogroup'); grid.setAttribute('aria-label', 'Body style');
    for (const p of BODIES.filter((q) => q.group === open)) {
      const b = el('button', { type: 'button', innerHTML: silhouette(p) }, el('b', { textContent: p.name }), el('span', { textContent: p.blurb }));
      b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', String(p.id === spec.body));
      b.onclick = () => swap(changeBody(spec, p.id));
      grid.append(b);
    }
    const shelves = chips('Kind of vehicle', GROUPS.map((g) => ({ id: g, name: g })), open, (g) => { shelf = g as Group; const y = $('panel').scrollTop; drawPanel(); $('panel').scrollTop = y; });
    shelves.classList.add('small');
    const versions = chips(`${now.name} version`, variantsOf(now.id).map((v) => ({ id: v.id, name: v.label })), spec.variant, (id) => swap(changeVariant(spec, id)));
    versions.classList.add('small');
    const sh = shapeOf(fromPreset(now)), t = now.trailer, hint = open === 'Trailers' ? [el('p', { cls: 'note', textContent: 'Any of these can go behind any car here. Switch on Trailer hitch in the car’s Trim tab, then send both to BeamNG. Save your car in the Garage first, so you can come back to it.' })] : [], m = (base: number) => (v: number) => `${(base * v).toFixed(2)} m`;
    return [group(`${now.name} versions`, versions), group('All bodies', shelves, ...hint, grid), group('Proportions',
      slider('Length', LIMITS.length, spec.length, m(sh.L), (length) => change({ length })), slider('Width', LIMITS.width, spec.width, m(sh.W), (width) => change({ width })),
      ...(t ? (t.wall > 0.25 ? [slider('Height', LIMITS.height, spec.height, pct, (height) => change({ height }))] : [])
        : [slider('Roof height', LIMITS.height, spec.height, (v) => `${(sh.sill + (sh.H - sh.sill) * v).toFixed(2)} m`, (height) => change({ height })), slider('Wheelbase', LIMITS.wheelbase, spec.wheelbase, pct, (wheelbase) => change({ wheelbase }))]))];
  },
  paint() {
    const zone = (k: 'paint' | 'roof' | 'accent', label: string) => [swatches(label, spec[k].color, (color) => change({ [k]: { ...spec[k], color } })), chips(`${label} finish`, O.FINISHES, spec[k].finish, (finish) => change({ [k]: { ...spec[k], finish } }))];
    const t = trailer(), id = spec.body, lines = !t || SHOWS.stripes(id) ? O.STRIPES.filter((o) => !t || !['single', 'hood', 'doors'].includes(o.id)) : SHOWS.band(id) ? [{ id: 'none', name: 'None' }, { id: 'side', name: 'Band' }] : [];
    return [
      group('Body', ...zone('paint', 'Body color')),
      ...(t && !SHOWS.roof(id) ? [] : [group('Roof', toggle('Contrast roof', spec.twoTone, (twoTone) => change({ twoTone }, true)), ...(spec.twoTone ? zone('roof', 'Roof color') : []))]),
      ...(!lines.length ? [] : [group('Stripes', chips('Stripes', lines, lines.some((o) => o.id === spec.stripes) ? spec.stripes : lines[1].id, (stripes) => change({ stripes }, true)), ...(spec.stripes !== 'none' ? zone('accent', 'Stripe color') : []))]),
      ...(t && !SHOWS.glass(id) ? [] : [group('Glass', slider('Window tint', LIMITS.tint, spec.tint, pct, (tint) => change({ tint })))]),
    ];
  },
  trim() {
    const pick = (title: string, k: keyof CarSpec, list: O.Option[]) => group(title, chips(title, list, String(spec[k]), (v) => change({ [k]: v })));
    const tog = (label: string, k: keyof CarSpec) => toggle(label, !!spec[k], (v) => change({ [k]: v })), t = trailer();
    if (t) return [
      ...(t.cargo ? [group('Load', tog(t.cargo.name, 'cargo'), el('p', { cls: 'note', textContent: `Adds ${t.cargo.mass.toLocaleString('en-US')} kg, so pulling it takes more power.` }))] : []),
      ...(SHOWS.trim(spec.body) ? [pick('Trim finish', 'trimFinish', O.TRIM_FINISHES)] : []),
      ...(t.cargo || SHOWS.trim(spec.body) ? [] : [el('p', { cls: 'note', textContent: 'Nothing to trim on this one. Try Paint or Wheels.' })]),
    ];
    return [
      pick('Trim finish', 'trimFinish', O.TRIM_FINISHES), pick('Grille', 'grille', O.GRILLES), pick('Headlights', 'lights', O.LIGHTS), pick('Taillights', 'tail', O.TAILS),
      pick('Spoiler', 'spoiler', O.SPOILERS), pick('Hood', 'hood', O.HOODS), pick('On the roof', 'topper', O.TOPPERS), ...(spec.engine.startsWith('ev') ? [] : [pick('Exhaust', 'exhaust', O.EXHAUSTS)]),
      group('Add-ons', el('div', { cls: 'switches' }, tog('Side skirts', 'skirts'), tog('Fender flares', 'flares'), tog('Roof rack', 'rack'), tog('Bull bar', 'bullbar'), tog('Roof light bar', 'lightbar'), tog('Rear spare wheel', 'spare'))),
      group('Towing', toggle('Trailer hitch', spec.hitch, (hitch) => { change({ hitch }); viewer?.look(hitch ? 'rear' : 'front'); }), el('p', { cls: 'note', textContent: 'Pulls any trailer from the Trailers shelf in the Body tab.' })),
    ];
  },
  wheels() {
    return [
      group('Wheel design', chips('Wheel design', O.RIMS, spec.rim, (rim) => change({ rim }))),
      group('Wheel color', swatches('Wheel color', spec.rimColor, (rimColor) => change({ rimColor }))),
      group('Tires', chips('Tires', O.TIRES, spec.tire, (tire) => change({ tire }))),
      group('Size', slider('Wheel size', LIMITS.rimSize, spec.rimSize, (v) => `${Math.round(v)} in`, (v) => change({ rimSize: Math.round(v) })),
        slider('Tire height', LIMITS.tireSize, spec.tireSize, (v) => `${Math.round((tireRadius({ ...spec, tireSize: v }) * 200) / 2.54)} in`, (tireSize) => change({ tireSize })), slider('Tire width', LIMITS.tireWidth, spec.tireWidth, (v) => `${Math.round((shapeOf({ ...spec, tireWidth: v }).tw * 1000) / 5) * 5} mm`, (tireWidth) => change({ tireWidth }))),
      group('Brake calipers', swatches('Caliper color', spec.caliper, (caliper) => change({ caliper }))),
    ];
  },
  engine() {
    const ev = O.byId(O.ENGINES, spec.engine).kind === 'electric', hp = (id: string) => `${perf({ ...reconcile({ ...spec, engine: id }), tune: 1 }).hp} hp`;
    return [
      group('Engine', options('Engine', O.ENGINES.map((e) => ({ ...e, value: hp(e.id) })), spec.engine, (engine) => change({ engine }, ev !== engine.startsWith('ev')))),
      group('Tuning', slider('Power', LIMITS.tune, spec.tune, pct, (tune) => change({ tune })), slider('Gearing', LIMITS.finalDrive, spec.finalDrive, (v) => `${axleRatio({ ...spec, finalDrive: v }).toFixed(2)}, ${v < 3.3 ? 'top speed' : v > 4.1 ? 'acceleration' : 'balanced'}`, (finalDrive) => change({ finalDrive }))),
      group('Driven wheels', chips('Driven wheels', O.DRIVES, spec.drive, (v) => change({ drive: v as CarSpec['drive'] }))),
      ev ? group('Gearbox', el('p', { cls: 'note', textContent: 'Electric cars run one gear, so there is nothing to shift.' })) : group('Gearbox', chips('Gearbox', O.GEARBOXES.filter((g) => g.id !== 'ev'), spec.gearbox, (gearbox) => change({ gearbox }))),
    ];
  },
  crazy() {
    const c = spec.crazy, L = CRAZY_LIMITS, times = (v: number) => `${v.toFixed(1)}×`;
    const t = trailer(), main = toggle('Crazy mode', c.on, (on) => { if (on && JSON.stringify({ ...c, on: false }) === JSON.stringify(calm())) replace({ ...goCrazy(spec), name: spec.name }); else crazy({ on }, true); viewer?.look('hero'); });
    main.classList.add('crazy-on');
    if (!c.on) return [main, el('p', { cls: 'note', textContent: t ? 'Put it on donuts or give it a silly paint job. It all goes to BeamNG with you, and your normal trailer is safe when you switch this off.' : 'Bend it, put it on donuts, give it googly eyes and a rocket. It all goes to BeamNG with you, and your normal car is safe when you switch this off.' })];
    const pick = (title: string, k: 'bend' | 'wheel' | 'skin' | 'made' | 'grip' | 'steer' | 'heft', list: O.Option[], redraw = false) => chips(title, list, c[k], (v) => crazy({ [k]: v }, redraw));
    const size = (label: string, k: keyof typeof L) => slider(label, L[k], c[k], times, (v) => crazy({ [k]: Math.abs(v - 1) < 0.04 ? 1 : v }));
    const head = el('div', { cls: 'group' }, main, el('div', { cls: 'row', style: 'margin:0' } as never,
        el('button', { cls: 'btn', type: 'button', innerHTML: ICON.dice, onclick: () => { const y = $('panel').scrollTop; replace(goCrazy(spec)); $('panel').scrollTop = y; } }, 'Crazier!'),
        el('button', { cls: 'btn', type: 'button', onclick: () => replace({ ...spec, crazy: { ...calm(), on: true } }) }, 'Start over')));
    if (t) return [head, group('Silly wheels', pick('Silly wheels', 'wheel', WHEELS), el('p', { cls: 'note', textContent: 'Square wheels look square but still roll round in BeamNG.' })), group('Crazy paint', pick('Crazy paint', 'skin', SKINS)), group('Tires like', pick('Tires like', 'grip', GRIPS))];
    return [
      head,
      group('Stick things on', picks('Stick things on', STUFF, c.stuff, (stuff) => crazy({ stuff })), slider('How big', L.stuffSize, c.stuffSize, times, (stuffSize) => crazy({ stuffSize }))),
      group('Bend it', pick('Bend it', 'bend', BENDS, true), ...(c.bend === 'none' ? [] : [slider('How much', L.bendAmt, c.bendAmt, pct, (bendAmt) => crazy({ bendAmt }))])),
      group('Stretch it', size('Long', 'long'), size('Wide', 'fat'), size('Tall', 'tall'), size('Big head', 'head')),
      group('Silly wheels', pick('Silly wheels', 'wheel', WHEELS), size('Front wheels', 'front'), size('Back wheels', 'rear'), el('p', { cls: 'note', textContent: 'Square wheels look square but still roll round in BeamNG.' })),
      group('Crazy paint', pick('Crazy paint', 'skin', SKINS)),
      group('Made of', pick('Made of', 'made', MADE)), group('Steering', pick('Steering', 'steer', STEERS)), group('Tires like', pick('Tires like', 'grip', GRIPS)), group('Heavy as', pick('Heavy as', 'heft', HEFTS)),
      group('Too much power', slider('Extra power', L.power, c.power, times, (power) => crazy({ power })), el('div', { cls: 'switches' }, toggle('Pogo suspension', c.bouncy, (bouncy) => crazy({ bouncy })), toggle('Rocket boost and jump', c.boost, (boost) => crazy({ boost }))),
        el('p', { cls: 'note', textContent: `In BeamNG, press ${BOOST_KEY.toUpperCase()} to blast forward and ${JUMP_KEY.toUpperCase()} to jump.` })),
    ];
  },
  handling() {
    return [
      group('Suspension', slider('Ride height', LIMITS.ride, spec.ride, cm, (ride) => change({ ride })), slider('Stiffness', LIMITS.stiffness, spec.stiffness, (v) => `${pct(v)}, ${v < 0.85 ? 'soft' : v > 1.4 ? 'race' : 'firm'}`, (stiffness) => change({ stiffness }))),
      group('Brakes', chips('Brakes', O.BRAKES, spec.brakes, (brakes) => change({ brakes })), ...(trailer() ? [] : [toggle('Anti-lock brakes', spec.abs, (abs) => change({ abs }))])),
      group('Weight', slider('Body weight', LIMITS.weight, spec.weight, pct, (weight) => change({ weight }))),
    ];
  },
};
function drawPanel(): void {
  $('panel').replaceChildren(...PANELS[tab]());
  // On phones these rows scroll sideways; keep the chosen chip in sight.
  for (const row of $('panel').querySelectorAll<HTMLElement>('.chips.small')) { const on = row.querySelector<HTMLElement>('[aria-checked=true]'); if (on) row.scrollLeft = on.offsetLeft - row.offsetLeft - (row.clientWidth - on.offsetWidth) / 2; }
}
function drawTabs(): void {
  if (tab === 'engine' && trailer()) tab = 'body';
  $('tabs').replaceChildren(...TABS.filter(([id]) => id !== 'engine' || !trailer()).map(([id, name, view]) => {
    const b = el('button', { type: 'button', innerHTML: ICON[id] }, name);
    b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(id === tab));
    b.onclick = () => { tab = id; drawTabs(); drawPanel(); $('panel').scrollTop = 0; viewer?.look(view); };
    return b;
  }));
}
function drawAll(): void { shelf = null; nameBox.value = spec.name; drawTools(); drawSpecs(); drawTabs(); drawPanel(); }

/* ---------- toast and dialogs ---------- */
let toastTimer = 0;
const toastBox = $('toast'), topDialog = () => [...document.querySelectorAll('dialog[open]')].pop();
function toast(text: string, action?: [string, () => void]): void {
  const t = toastBox; t.replaceChildren(text);
  if (action) t.append(el('button', { type: 'button', textContent: action[0], onclick: () => { action[1](); t.classList.remove('on'); } }));
  const host = topDialog() ?? document.body; host.append(t); // stay above an open dialog
  t.classList.add('on'); clearTimeout(toastTimer); toastTimer = window.setTimeout(() => t.classList.remove('on'), 4200);
}
function dialog(...kids: (Node | string)[]): HTMLDialogElement {
  const d = el('dialog', {}, ...kids), x = el('button', { cls: 'icon x', type: 'button', ariaLabel: 'Close', innerHTML: ICON.x, onclick: () => d.close() });
  d.append(x); d.onclick = (e) => { if (e.target === d) d.close(); }; d.onclose = () => { d.remove(); if (!$('toast')) (topDialog() ?? document.body).append(toastBox); };
  document.body.append(d); d.showModal(); return d;
}
async function copyCar(): Promise<void> {
  const code = encode(spec), text = embedded ? code : `${window.desktop ? SITE : location.origin + location.pathname}#car=${code}`;
  try { await navigator.clipboard.writeText(text); toast(embedded ? 'Car code copied' : 'Link copied'); } catch { const box = el('input', { value: text, readOnly: true }); dialog(el('h1', { textContent: 'Copy this' }), el('div', { cls: 'paste' }, box)); box.select(); }
}

const jpeg = (url: string) => Uint8Array.from(atob(url.split(',')[1]), (c) => c.charCodeAt(0));
async function download(btn: HTMLButtonElement): Promise<void> {
  btn.disabled = true; const label = btn.innerHTML; btn.textContent = 'Building your mod…';
  await new Promise((r) => setTimeout(r, 30));
  try {
    const { filename, data } = exportZip(spec, viewer ? jpeg(viewer.snapshot(640, 360)) : undefined), blob = new Blob([data as BlobPart], { type: 'application/zip' });
    if (embedded) {
      const d = await window.claude!.use('downloads');
      if (!d) throw new Error('Downloads are not available in this view');
      await d.save({ filename, data: blob });
    } else {
      const a = el('a', { href: URL.createObjectURL(blob), download: filename }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 20000);
    }
    toast(`${filename} is ready`);
  } catch (e) { console.error('Export failed', e); toast(e instanceof Error && e.message ? e.message : 'The download did not finish. Try again.'); }
  btn.disabled = false; btn.innerHTML = label;
}
const b = (t: string) => el('b', { textContent: t });
const boostNote = () => (spec.crazy.on && spec.crazy.boost && !trailer() ? [el('p', {}, 'While driving, press ', b(BOOST_KEY.toUpperCase()), ' for rocket boost and ', b(JUMP_KEY.toUpperCase()), ' to jump.')] : []);

const towNote = () => (trailer() ? [el('p', {}, 'To tow it, send a car with ', b('Trailer hitch'), ' switched on in its Trim tab. In the game, load the car, add this trailer with ', b('Spawn New'), ', back up until the ball is under the coupler and press ', b('L'), '. L also lets go.')]
  : spec.hitch ? [el('p', {}, 'To hook up a trailer, back up until the ball is under its coupler and press ', b('L'), '. L also lets go.')] : []);

/** The Windows app writes the car into the game's mods folder itself. */
async function sendToGame(btn: HTMLButtonElement): Promise<void> {
  const desk = window.desktop!; settle(); btn.disabled = true;
  await new Promise((r) => setTimeout(r, 30));
  try {
    const { filename, data } = exportZip(spec, viewer ? jpeg(viewer.snapshot(640, 360)) : undefined), sent = await desk.sendMod(filename, data);
    const mods = el('button', { cls: 'btn', type: 'button', textContent: 'Open mods folder', onclick: () => void desk.openMods() });
    if (sent.ok) {
      const play = el('button', { cls: 'btn go', type: 'button', textContent: 'Start BeamNG.drive' });
      play.onclick = async () => { toast(await desk.startGame() ? 'Starting BeamNG.drive' : 'Could not start it. Open BeamNG.drive yourself.'); };
      dialog(el('h1', { textContent: `${spec.name} is in BeamNG.drive` }), el('p', {}, 'In the game, open ', b('Vehicles'), ' and search for ', b(spec.name), '. If the game was already running and it is not there, restart the game.'), ...boostNote(), ...towNote(),
        el('p', { cls: 'note', textContent: `Sending a ${thing()} with the same name again replaces the old version.` }), el('div', { cls: 'row' }, play, mods));
    } else if (sent.reason === 'no-game') {
      const pick = el('button', { cls: 'btn go', type: 'button', textContent: 'Choose folder' });
      const d = dialog(el('h1', { textContent: 'Where is BeamNG.drive?' }), el('p', { textContent: 'Its folder was not found on this PC. If the game is new here, start it once and try again.' }),
        el('p', {}, 'If you moved the folder, open the BeamNG launcher and choose ', b('Manage User Folder'), ' to see where it is, then pick that folder here.'), el('div', { cls: 'row' }, pick));
      pick.onclick = async () => { const r = await desk.chooseFolder(); if (r === 'ok') { d.close(); void sendToGame(btn); } else if (r === 'wrong') toast('That does not look like a BeamNG folder'); };
    } else if (sent.reason === 'busy') toast(`BeamNG.drive is using this ${thing()}. Close the game and send it again.`);
    else toast(`Could not save the ${thing()}: ${sent.message}`);
  } catch (e) { console.error('Export failed', e); toast(`Could not send the ${thing()}. Try again.`); }
  btn.disabled = false;
}
function openExport(): void {
  settle();
  const get = el('button', { cls: 'btn go', type: 'button', innerHTML: ICON.send }, 'Download the mod'); get.onclick = () => void download(get);
  const li = (...k: (Node | string)[]) => el('li', {}, ...k);
  dialog(
    el('h1', { textContent: trailer() ? `Tow the ${spec.name}` : `Drive the ${spec.name}` }), el('p', { textContent: `You get one zip file. BeamNG.drive loads it as a new ${thing()}.` }),
    el('ol', {},
      li('Download the zip on the PC that runs BeamNG.drive. Do not unzip it.'),
      li('Open the BeamNG launcher, choose ', b('Manage User Folder'), ', then ', b('Open in Explorer'), '.'),
      li('Put the zip in the ', b('mods'), ' folder there. Create the folder if it is missing.'),
      li('Start the game, pick any map, open ', b('Vehicles'), ' and search for ', b(spec.name), '.')),
    ...boostNote(), ...towNote(),
    el('p', { cls: 'note', textContent: `Exporting again with the same name replaces the old version of this ${thing()}.` }),
    el('div', { cls: 'row' }, get, el('button', { cls: 'btn', type: 'button', textContent: embedded ? 'Copy code' : `Copy link to this ${thing()}`, onclick: () => void copyCar() })),
  );
}

function openInstall(): void {
  if (installWay() === 'prompt') { void install(); return; }
  if (installWay() === 'windows') {
    dialog(el('h1', { textContent: "Get Owen's Car Designer for Windows" }), el('p', { textContent: 'It puts your cars straight into BeamNG.drive, works without internet and updates itself.' }),
      el('ol', {}, el('li', { textContent: 'Download the installer and open it.' }), el('li', {}, 'If Windows says it protected your PC, choose ', b('More info'), ', then ', b('Run anyway'), '. It says that because the app has no paid certificate.')),
      el('p', { cls: 'note', textContent: 'Your saved cars show up there by themselves.' }),
      el('div', { cls: 'row' }, el('a', { cls: 'btn go', href: INSTALLER, textContent: 'Download for Windows' })));
    return;
  }
  dialog(el('h1', { textContent: "Install Owen's Car Designer" }), el('p', { textContent: 'It gets its own icon, works without internet and updates itself.' }),
    el('ol', {}, el('li', {}, 'Tap the ', el('b', { textContent: 'Share' }), ' button in your browser.'), el('li', {}, 'Choose ', el('b', { textContent: 'Add to Home Screen' }), '.')));
}

async function saveReport(): Promise<void> {
  const r = await window.desktop!.saveReport().catch(() => 'failed');
  if (r === 'saved') toast('Report saved'); else if (r === 'failed') toast('Could not save the report');
}
function offerReport(): void {
  const save = el('button', { cls: 'btn go', type: 'button', textContent: 'Save problem report' });
  const d = dialog(el('h1', { textContent: 'The app closed by itself last time' }), el('p', { textContent: 'Your car is still here. You can save a report and send it along, so this can be fixed. Simple graphics is now on, in case the graphics card was the cause. You can turn it off under Garage, About.' }),
    el('p', { cls: 'note', textContent: 'The zip has the app log, crash files and details of this PC such as its graphics card. It stays on this PC until you share it.' }), el('div', { cls: 'row' }, save, el('button', { cls: 'btn', type: 'button', textContent: 'Not now', onclick: () => d.close() })));
  save.onclick = () => { d.close(); void saveReport(); };
}

let redrawGarage: (() => void) | null = null; // while the garage is open
const SYNC_SAYS = { off: '', busy: 'Getting the newest cars…', ok: 'Everyone who uses this app shares this garage. Saved and removed cars change for everyone.', offline: 'Not online now. Your cars will be sent later.', full: 'The shared garage is full. Remove some cars.', 'no-room': 'This device is out of storage space.' };
/** Cars from other devices come without a picture, so draw one here when it scrolls into view. */
const drawn = new Map<string, string>(), lookOf = (s: CarSpec) => JSON.stringify({ ...s, name: '' });
function picture(c: Car): HTMLImageElement {
  const key = lookOf(c.spec), img = el('img', { src: c.pic || (drawn.get(key) ?? ''), alt: '' });
  if (!c.pic && !drawn.has(key) && viewer) { (img as HTMLImageElement & { car?: CarSpec }).car = c.spec; toDraw.observe(img); }
  return img;
}
const queue = new Set<HTMLImageElement>(); let drawing = 0;
const toDraw = new IntersectionObserver((seen) => { for (const e of seen) { const img = e.target as HTMLImageElement; if (e.isIntersecting) queue.add(img); else queue.delete(img); } drawing ||= window.setTimeout(drawNext, 50); });
/** One at a time with pauses, so the garage stays smooth. */
function drawNext(): void {
  drawing = 0; const [img] = queue; if (!img) return;
  queue.delete(img); toDraw.unobserve(img);
  const s = (img as HTMLImageElement & { car?: CarSpec }).car!;
  if (img.isConnected && viewer) { const key = lookOf(s); if (!drawn.has(key)) drawn.set(key, viewer.thumb(s, spec, 320, 200)); img.src = drawn.get(key)!; }
  if (queue.size) drawing = window.setTimeout(drawNext, 50);
}
function openGarage(): void {
  settle(); void sync();
  const grid = el('div', { cls: 'cars' }), bar = el('p', { cls: 'note' }), saving = el('div', { cls: 'row', style: 'margin:0 0 8px' } as never);
  const full = () => toast('This device is out of storage space'), pic = () => viewer?.snapshot(320, 200) ?? '';
  const draw = () => {
    const all = garage(), cars = carsIn(all), p = plan(all, spec), twin = twinOf(all, spec);
    bar.textContent = SYNC_SAYS[syncState()];
    grid.replaceChildren(...cars.map((c) => el('article', {},
      el('button', { cls: 'load', type: 'button', onclick: () => { replace(c.spec); d.close(); } }, picture(c), c.spec.name),
      el('button', { cls: 'icon del', type: 'button', ariaLabel: `Remove ${c.spec.name}`, innerHTML: ICON.x, onclick: () => {
        const was = garage().find((x) => x.id === c.id); if (!was) return;
        setGarage(remove(garage(), c.id)); draw(); toast(`${c.spec.name} removed`, ['Undo', () => { if (!setGarage(restore(garage(), was))) full(); draw(); }]);
      } }))));
    if (!cars.length) grid.replaceChildren(el('p', { cls: 'note', textContent: 'No saved cars yet. Save this one to start your collection.' }));
    const save = el('button', { cls: 'btn go', type: 'button', disabled: p.already, textContent: p.already ? `${p.name} is saved` : p.name === spec.name ? `Save ${spec.name}` : `Save as ${p.name}` });
    save.onclick = () => {
      const now = saveNew(garage(), spec, pic()); if (!setGarage(now.all)) { full(); return; }
      if (now.name !== spec.name) { spec = { ...spec, name: now.name }; settle(); nameBox.value = spec.name; }
      draw(); toast(`${now.name} saved`);
    };
    const upd = el('button', { cls: 'btn', type: 'button', textContent: `Update ${spec.name}` });
    upd.onclick = () => { if (!setGarage(update(garage(), twin!.id, spec, pic()))) { full(); return; } draw(); toast(`${spec.name} updated`); };
    saving.replaceChildren(save, ...(twin && !p.already ? [upd] : []));
  };
  const inp = el('input', { placeholder: 'Paste a car link or code', ariaLabel: 'Car link or code', autocomplete: 'off' });
  const open = () => { const s = decode(inp.value.trim().split('#car=').pop()!); if (!s) { toast('That is not a car code'); return; } replace(s); d.close(); };
  inp.onkeydown = (e) => { if (e.key === 'Enter') open(); };
  const env = window.desktop ? 'Windows app' : embedded ? 'Preview' : /^(localhost|127\.)/.test(location.hostname) ? 'Local' : 'Production';
  const about = el('dl', { cls: 'about' });
  for (const [k, v] of [['Version', __VERSION__], ['Commit', __COMMIT__], ['Environment', env], ['Build date', __BUILT__]]) about.append(el('dt', { textContent: k }), el('dd', { textContent: v }));
  const upd = el('button', { cls: 'btn', type: 'button', textContent: 'Check for updates' });
  upd.onclick = async () => {
    upd.disabled = true; upd.textContent = 'Checking…';
    const r = await checkForUpdate();
    upd.disabled = false; upd.textContent = r === 'ready' ? 'Restart to update' : 'Check for updates';
    if (r === 'ready') upd.onclick = restart; else toast(r === 'current' ? 'You have the newest version' : 'Could not check. Are you online?');
  };
  const rep = el('button', { cls: 'btn', type: 'button', textContent: 'Save problem report', onclick: () => void saveReport() });
  const d = dialog(el('h1', { textContent: 'Garage' }), bar, grid, saving, el('div', { cls: 'row', style: 'margin:0 0 16px' } as never, el('button', { cls: 'btn', type: 'button', textContent: embedded ? 'Copy car code' : 'Copy link', onclick: () => void copyCar() })),
    el('div', { cls: 'paste' }, inp, el('button', { cls: 'btn', type: 'button', textContent: 'Open', onclick: open })), el('details', {}, el('summary', { textContent: `About Owen's Car Designer ${__VERSION__}` }), about, ...(viewer ? [toggle('Simple graphics, for slow PCs', viewer.isSimple, (on) => { viewer!.setSimple(on); store.set('simple', on); })] : []), ...(updatable() ? [el('div', { cls: 'row' }, upd, ...(window.desktop ? [rep] : []))] : [])));
  redrawGarage = draw; d.addEventListener('close', () => { redrawGarage = null; });
  draw();
}

$('go').append(
  el('button', { cls: 'btn', type: 'button', innerHTML: ICON.dice, onclick: () => { const next = trailer() ? surpriseTrailer() : surprise(); replace(spec.crazy.on ? goCrazy(next) : next); viewer?.look('hero'); } }, 'Surprise me'),
  el('button', { cls: 'btn go', type: 'button', innerHTML: ICON.send, onclick: (e) => { if (window.desktop) void sendToGame(e.currentTarget as HTMLButtonElement); else openExport(); } }, 'Send to BeamNG'),
);
addEventListener('keydown', (e) => {
  if (!(e.ctrlKey || e.metaKey) || (e.target instanceof HTMLInputElement && e.target.type === 'text') || document.querySelector('dialog[open]')) return;
  const k = e.key.toLowerCase();
  if (k === 'z' || k === 'y') { e.preventDefault(); step(k === 'z' && !e.shiftKey); }
});
addEventListener('pagehide', settle);
// The installed app opens car links in the window it already has, which only changes the address.
addEventListener('hashchange', () => {
  const s = location.hash.startsWith('#car=') ? decode(location.hash.slice(5)) : null;
  if (!s) return;
  history.replaceState(null, '', location.pathname + location.search);
  document.querySelector<HTMLDialogElement>('dialog[open]')?.close(); replace(s);
});

viewer?.update(spec, true);
drawAll();
startPwa({ changed: drawTools, ready: () => toast('An update is ready', ['Restart', restart]), save: () => { settle(); store.set('car', spec); } });
startSync(store, embedded ? null : { changed: () => redrawGarage?.(), arrived: (n) => { redrawGarage?.(); const text = n === 1 ? 'A car arrived in your garage' : `${n} cars arrived in your garage`; if (redrawGarage) toast(text); else toast(text, ['Show', openGarage]); } });
const seen = 'version', last = store.get(seen, '');
if (last && last !== __VERSION__) toast(`Updated to version ${__VERSION__}`);
store.set(seen, __VERSION__);
void window.desktop?.diedLastTime().then((died) => { if (!died) return; if (viewer && !viewer.isSimple) { viewer.setSimple(true); store.set('simple', true); } offerReport(); });
