/** Keyboard, gamepad (Xbox / DualSense standard mapping) and touch, merged into one input state. */
import type { Input } from '../sim/vehicle';
export type Act = 'flash' | 'camera' | 'map' | 'pause' | 'use' | 'up' | 'down' | 'radio' | 'hud' | 'look';
const KEY: Record<string, Act> = { KeyF: 'flash', KeyC: 'camera', KeyM: 'map', Escape: 'pause', KeyP: 'pause', KeyE: 'use', Enter: 'use', ShiftLeft: 'up', KeyX: 'up', ControlLeft: 'down', KeyZ: 'down', KeyR: 'radio', KeyH: 'hud' };
const PAD: Record<number, Act> = { 3: 'flash', 8: 'map', 9: 'pause', 0: 'use', 5: 'up', 4: 'down', 12: 'camera', 15: 'radio', 13: 'hud' };
export class Controls {
  keys = new Set<string>(); private q: Act[] = []; steer = 0; private padPrev: boolean[] = []; device: 'touch' | 'keys' | 'pad' = matchMedia('(pointer:coarse)').matches ? 'touch' : 'keys'; touch = { steer: 0, gas: 0, brake: 0, hand: false }; autoGas = false; back = false; padName = '';
  constructor(private el: HTMLElement) {
    addEventListener('keydown', e => { if ((e.target as HTMLElement).tagName === 'INPUT') return; if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code) && document.body.dataset.mode === 'drive') e.preventDefault(); this.device = 'keys'; if (!e.repeat && KEY[e.code]) this.q.push(KEY[e.code]); this.keys.add(e.code); }); addEventListener('keyup', e => this.keys.delete(e.code)); addEventListener('blur', () => { this.keys.clear(); this.touch = { steer: 0, gas: 0, brake: 0, hand: false }; });
    addEventListener('gamepadconnected', e => { this.padName = e.gamepad.id; this.device = 'pad'; }); void this.el;
  }
  push(a: Act) { this.q.push(a); } drain(): Act[] { return this.q.splice(0); }
  /** Wire the on-screen pads. */
  bindTouch(root: HTMLElement) {
    const z = root.querySelector<HTMLElement>('.t-steer')!, knob = root.querySelector<HTMLElement>('.t-knob')!; let id = -1, x0 = 0; const set = (x: number) => { const s = Math.max(-1, Math.min(1, x / Math.min(74, innerWidth * .15))); this.touch.steer = Math.sign(s) * Math.abs(s) ** 1.35; knob.style.transform = `translateX(${s * 52}px)`; };
    z.addEventListener('pointerdown', e => { e.preventDefault(); this.device = 'touch'; id = e.pointerId; z.setPointerCapture(id); x0 = e.clientX; const r = z.getBoundingClientRect(); const c = r.left + r.width / 2; if (Math.abs(e.clientX - c) > r.width * .24) { x0 = c; set(e.clientX - x0); } }); z.addEventListener('pointermove', e => { if (e.pointerId === id) set(e.clientX - x0); }); const up = (e: PointerEvent) => { if (e.pointerId === id) { id = -1; set(0); } }; z.addEventListener('pointerup', up); z.addEventListener('pointercancel', up);
    const hold = (sel: string, f: (on: boolean) => void) => { const b = root.querySelector<HTMLElement>(sel)!; const on = (e: PointerEvent) => { e.preventDefault(); this.device = 'touch'; b.setPointerCapture(e.pointerId); b.classList.add('on'); f(true); }, off = () => { b.classList.remove('on'); f(false); }; b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); }; hold('.t-gas', v => this.touch.gas = v ? 1 : 0); hold('.t-brake', v => this.touch.brake = v ? 1 : 0); hold('.t-hand', v => this.touch.hand = v);
    root.querySelectorAll<HTMLElement>('[data-act]').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); this.q.push(b.dataset.act as Act); }));
  }
  pads() { try { return [...(navigator.getGamepads?.() ?? [])].filter(Boolean) as Gamepad[]; } catch { return []; } }
  read(dt: number, speed: number): Input {
    const k = (...c: string[]) => c.some(x => this.keys.has(x)), i: Input = { throttle: 0, brake: 0, steer: 0, handbrake: false }; let want = (k('ArrowRight', 'KeyD') ? 1 : 0) - (k('ArrowLeft', 'KeyA') ? 1 : 0); i.throttle = k('ArrowUp', 'KeyW') ? 1 : 0; i.brake = k('ArrowDown', 'KeyS') ? 1 : 0; i.handbrake = k('Space'); this.back = k('KeyB');
    const rate = want === 0 ? 5.5 : 2.1 + 2.4 / (1 + speed / 18); this.steer += Math.max(-rate * dt, Math.min(rate * dt, want - this.steer)); i.steer = this.steer;
    const p = this.pads()[0]; if (p) { const ax = p.axes[0] ?? 0, d = Math.abs(ax) < .09 ? 0 : (Math.abs(ax) - .09) / .91 * Math.sign(ax), gas = p.buttons[7]?.value ?? 0, br = p.buttons[6]?.value ?? 0; if (Math.abs(d) > .02 || gas > .05 || br > .05) this.device = 'pad'; if (this.device === 'pad') { i.steer = Math.sign(d) * Math.abs(d) ** 1.6; i.throttle = Math.max(i.throttle, gas); i.brake = Math.max(i.brake, br); i.handbrake ||= !!p.buttons[1]?.pressed; this.back ||= !!p.buttons[11]?.pressed; } p.buttons.forEach((b, n) => { if (b.pressed && !this.padPrev[n] && PAD[n]) { this.device = 'pad'; this.q.push(PAD[n]); } this.padPrev[n] = b.pressed; }); }
    if (this.device === 'touch') { i.steer = this.touch.steer; i.brake = this.touch.brake; i.throttle = this.touch.brake ? 0 : this.autoGas ? 1 : this.touch.gas; i.handbrake = this.touch.hand; } return i;
  }
  rumble(s: number, ms = 120) { const p = this.pads()[0] as any; try { p?.vibrationActuator?.playEffect?.('dual-rumble', { duration: ms, strongMagnitude: Math.min(1, s), weakMagnitude: Math.min(1, s * .6) }); if (this.device === 'touch' && s > .5) navigator.vibrate?.(Math.min(60, ms)); } catch { /* */ } }
}
