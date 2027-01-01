import { COLORS, type Option } from '../model/options';

export const el = <K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]> & { cls?: string } = {}, ...kids: (Node | string)[]): HTMLElementTagNameMap[K] => {
  const n = document.createElement(tag), { cls, ...rest } = props;
  Object.assign(n, rest); if (cls) n.className = cls; n.append(...kids); return n;
};

/** Arrow keys move between choices, as people expect from a radio group. */
function radios(box: HTMLElement, label: string): HTMLElement {
  box.setAttribute('role', 'radiogroup'); box.setAttribute('aria-label', label);
  box.addEventListener('keydown', (e) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
    const all = [...box.querySelectorAll<HTMLButtonElement>('button')], i = all.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return; e.preventDefault(); const n = all[(i + d + all.length) % all.length]; n.focus(); n.click();
  });
  return box;
}
const radio = (b: HTMLButtonElement, on: boolean) => { b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', String(on)); return b; };
const select = (box: HTMLElement, b: HTMLElement) => { box.querySelectorAll('[aria-checked=true]').forEach((x) => x.setAttribute('aria-checked', 'false')); b.setAttribute('aria-checked', 'true'); };

export const group = (title: string, ...kids: Node[]): HTMLElement => el('section', { cls: 'group' }, el('div', { cls: 'head' }, el('h2', { textContent: title })), ...kids);

export function chips(label: string, list: Option[], value: string, set: (id: string) => void): HTMLElement {
  const box = radios(el('div', { cls: 'chips' }), label);
  for (const o of list) { const b = radio(el('button', { textContent: o.name }), o.id === value); b.onclick = () => { select(box, b); set(o.id); }; box.append(b); }
  return box;
}
/** Chips where any number can be on at once. */
export function picks(label: string, list: Option[], value: string[], set: (ids: string[]) => void): HTMLElement {
  const box = el('div', { cls: 'chips' }), on = new Set(value);
  box.setAttribute('role', 'group'); box.setAttribute('aria-label', label);
  for (const o of list) {
    const b = el('button', { type: 'button', textContent: o.name }); b.setAttribute('aria-pressed', String(on.has(o.id)));
    b.onclick = () => { if (!on.delete(o.id)) on.add(o.id); b.setAttribute('aria-pressed', String(on.has(o.id))); set(list.map((x) => x.id).filter((id) => on.has(id))); };
    box.append(b);
  }
  return box;
}
export function options(label: string, list: (Option & { value?: string })[], value: string, set: (id: string) => void): HTMLElement {
  const box = radios(el('div', { cls: 'list' }), label);
  for (const o of list) { const b = radio(el('button', {}, el('b', { textContent: o.name }), el('em', { textContent: o.value ?? '' }), el('span', { textContent: o.note ?? '' })), o.id === value); b.onclick = () => { select(box, b); set(o.id); }; box.append(b); }
  return box;
}
export function swatches(label: string, value: string, set: (hex: string) => void): HTMLElement {
  const box = radios(el('div', { cls: 'swatches' }), label), known = COLORS.some(([, c]) => c === value);
  for (const [name, c] of COLORS.slice(0, 15)) { const b = radio(el('button', { title: name, ariaLabel: name }), c === value); b.style.background = c; b.onclick = () => { select(box, b); set(c); }; box.append(b); }
  const inp = el('input', { type: 'color', value, ariaLabel: `${label}: any color` }), any = el('label', { cls: 'any', title: 'Any color' }, inp);
  if (!known || value === COLORS[15][1]) any.setAttribute('aria-checked', 'true');
  inp.oninput = () => { select(box, any); set(inp.value); };
  box.append(any);
  return box;
}
export function slider(label: string, [min, max]: readonly [number, number], value: number, show: (v: number) => string, set: (v: number) => void): HTMLElement {
  const out = el('output', { textContent: show(value) }), inp = el('input', { type: 'range', min: String(min), max: String(max), step: String((max - min) / 200), value: String(value), ariaLabel: label });
  const fill = () => inp.style.setProperty('--p', `${((Number(inp.value) - min) / (max - min)) * 100}%`);
  inp.oninput = () => { const v = Number(inp.value); out.textContent = show(v); inp.ariaValueText = show(v); fill(); set(v); };
  inp.ariaValueText = show(value); fill();
  return el('label', { cls: 'slide' }, label, out, inp);
}
export function toggle(label: string, on: boolean, set: (v: boolean) => void): HTMLElement {
  const b = el('button', { cls: 'switch', type: 'button' }, label, el('i'));
  b.setAttribute('role', 'switch'); b.setAttribute('aria-checked', String(on));
  b.onclick = () => { const v = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', String(v)); set(v); };
  return b;
}
