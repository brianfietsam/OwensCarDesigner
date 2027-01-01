import type { Engine } from '../model/options';

/** A quick synthesised rev for the designer. BeamNG uses its own recorded engine sounds. */
let ctx: AudioContext | null = null;
export function rev(e: Engine): void {
  ctx ??= new AudioContext();
  void ctx.resume();
  const t = ctx.currentTime, end = t + 2.6, out = ctx.createGain(), lp = ctx.createBiquadFilter();
  out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(0.16, t + 0.08); out.gain.setValueAtTime(0.16, t + 1.9); out.gain.linearRampToValueAtTime(0, end);
  lp.type = 'lowpass'; lp.Q.value = 2; lp.connect(out).connect(ctx.destination);
  const ev = e.kind === 'electric', hz = (rpm: number) => (ev ? 90 + rpm / 11 : (rpm / 60) * (e.cyl / 2));
  const sweep = (p: AudioParam, k: number) => {
    const idle = Math.max(e.idle, 300), top = e.redline * 0.96;
    p.setValueAtTime(hz(idle) * k, t); p.setValueAtTime(hz(idle) * k, t + 0.25); p.exponentialRampToValueAtTime(hz(top) * k, t + 1.15);
    p.setValueAtTime(hz(top) * k, t + 1.35); p.exponentialRampToValueAtTime(hz(idle) * k, t + 2.2);
  };
  sweep(lp.frequency, ev ? 6 : 4.5);
  // Half-order partials give V engines their burble.
  const parts: [OscillatorType, number, number][] = ev ? [['sine', 1, 0.5], ['triangle', 2.02, 0.2]] : [['sawtooth', 1, 0.5], ['sawtooth', 0.5, e.cyl >= 8 ? 0.5 : 0.25], ['square', 0.25, e.cyl >= 8 ? 0.3 : 0.08], ['sawtooth', 1.503, 0.12]];
  for (const [type, k, g] of parts) { const o = ctx.createOscillator(), a = ctx.createGain(); o.type = type; a.gain.value = g; sweep(o.frequency, k); o.connect(a).connect(lp); o.start(t); o.stop(end); }
}
