/** The dialogs that link devices, so they share one garage. */
import { el } from './controls';
import { cleanCode, getCode, linked, Refused, sync, unlink, useCode } from './sync';

type Ui = { dialog(...kids: (Node | string)[]): HTMLDialogElement; toast(text: string): void };
const SAYS: Record<string, string> = { 'wrong-code': 'That code is wrong or too old. Get a new one on the other device.', 'slow-down': 'Too many tries. Wait 15 minutes and try again.' };
const explain = (e: unknown) => (e instanceof Refused && SAYS[e.message]) || 'Could not reach the shared garage. Are you online?';
const alertLine = () => { const p = el('p', { cls: 'error' }); p.setAttribute('role', 'alert'); return p; };
async function attempt(b: HTMLButtonElement, says: HTMLElement, job: () => Promise<void>): Promise<boolean> {
  b.disabled = true; says.textContent = '';
  try { await job(); return true; } catch (e) { says.textContent = explain(e); return false; } finally { b.disabled = false; }
}

export function openLink(ui: Ui): void {
  const says = alertLine(), inp = el('input', { autocomplete: 'off', autocapitalize: 'characters', spellcheck: false, maxLength: 12, placeholder: 'ABCD-2345' }), go = el('button', { cls: 'btn go', type: 'submit', textContent: 'Link' });
  const show = el('button', { cls: 'btn', type: 'button', textContent: 'Show a code' }), place = el('div', {}, show);
  const form = el('form', { cls: 'form', noValidate: true }, el('label', { cls: 'field' }, 'Code from the other device', inp), go);
  const done = (text: string) => { d.close(); ui.toast(text); };
  form.onsubmit = async (e) => {
    e.preventDefault(); if (cleanCode(inp.value).length !== 8) { says.textContent = 'A code has 8 letters and numbers.'; inp.focus(); return; }
    if (await attempt(go, says, () => useCode(inp.value))) done('Linked. Your devices now share one garage.');
  };
  show.onclick = () => void attempt(show, says, async () => {
    const code = await getCode(), before = linked().devices;
    place.replaceChildren(el('p', { cls: 'code', textContent: `${code.slice(0, 4)}-${code.slice(4)}` }), el('p', { cls: 'note', textContent: 'On the other device, open the Garage, press Link devices and type this code. It works once, for 10 minutes.' }));
    const look = setInterval(() => { void sync().then(() => { if (linked().devices > before && d.open) done('Linked. Your devices now share one garage.'); }); }, 4000);
    const stop = setTimeout(() => { clearInterval(look); place.replaceChildren(show); }, 10 * 60_000);
    d.addEventListener('close', () => { clearInterval(look); clearTimeout(stop); });
  });
  const d = ui.dialog(el('h1', { textContent: 'Link your phone and PC' }), el('p', { textContent: 'You do this once. After that, cars you save on one device show up on the other by themselves.' }), place, form, says);
}

export function openLinked(ui: Ui): void {
  const says = alertLine(), off = el('button', { cls: 'btn', type: 'button', textContent: 'Unlink this device' }), { devices } = linked();
  off.onclick = async () => { if (await attempt(off, says, unlink)) { d.close(); ui.toast('This device is no longer linked'); } };
  const d = ui.dialog(el('h1', { textContent: devices === 1 ? 'One device linked' : `${devices} devices linked` }), el('p', { textContent: 'They all show the same cars. If you unlink this device, its cars stay on it, but it stops following the others.' }), says,
    el('div', { cls: 'row' }, el('button', { cls: 'btn go', type: 'button', textContent: 'Link another device', onclick: () => { d.close(); openLink(ui); } }), off));
}
