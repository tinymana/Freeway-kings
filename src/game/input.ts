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
  /** On-screen controls. State is rebuilt from the list of fingers actually on the glass at every touch event,
   *  so hiding the controls (race dialogs, menus) can never leave a pedal stuck or a held thumb ignored. */
  bindTouch(root: HTMLElement) {
    type Role = 'steer' | 'gas' | 'brake' | 'hand' | 'act'; const el = (s: string) => root.querySelector<HTMLElement>(s)!, box = root.querySelector<HTMLElement>('.touch')!, knob = el('.t-knob'), parts: [Role, HTMLElement][] = [['steer', el('.t-steer')], ['gas', el('.t-gas')], ['brake', el('.t-brake')], ['hand', el('.t-hand')], ...[...box.querySelectorAll<HTMLElement>('[data-act]')].map(b => ['act', b] as [Role, HTMLElement])];
    const held = new Map<number, { role: Role; x0: number }>(), shown = () => root.classList.contains('show-touch'), within = (e: HTMLElement, x: number, y: number, m: number) => { const r = e.getBoundingClientRect(); return x > r.left - m && x < r.right + m && y > r.top - m && y < r.bottom + m; };
    const find = (x: number, y: number) => parts.find(p => within(p[1], x, y, 0)) ?? parts.find(p => within(p[1], x, y, 12));
    const press = (id: number, x: number, y: number) => { const p = shown() ? find(x, y) : undefined; if (!p) return false; this.device = 'touch'; if (p[0] === 'act') this.q.push(p[1].dataset.act as Act); let x0 = x; if (p[0] === 'steer') { const r = p[1].getBoundingClientRect(), c = r.left + r.width / 2; if (Math.abs(x - c) > r.width * .24) x0 = c; } held.set(id, { role: p[0], x0 }); return true; };
    const apply = (pts: { id: number; x: number; y: number }[]) => {
      for (const id of [...held.keys()]) if (!pts.some(p => p.id === id)) held.delete(id); if (shown()) for (const p of pts) if (!held.has(p.id) && find(p.x, p.y)?.[0] !== 'act') press(p.id, p.x, p.y); /* pick up thumbs that were already down */ let st = 0, gas = 0, brake = 0, hand = false;
      for (const p of pts) { const h = held.get(p.id); if (!h) continue; if (h.role === 'steer') { const s = Math.max(-1, Math.min(1, (p.x - h.x0) / Math.min(74, innerWidth * .15))); st = Math.sign(s) * Math.abs(s) ** 1.35; } if (h.role === 'gas' || h.role === 'brake') { if (within(parts[1][1], p.x, p.y, 0)) h.role = 'gas'; else if (within(parts[2][1], p.x, p.y, 0)) h.role = 'brake'; if (h.role === 'gas') gas = 1; else brake = 1; } if (h.role === 'hand') hand = true; }
      this.touch = { steer: st, gas, brake, hand }; knob.style.transform = `translateX(${Math.sign(st) * Math.abs(st) ** (1 / 1.35) * 52}px)`; parts[1][1].classList.toggle('on', !!gas); parts[2][1].classList.toggle('on', !!brake); parts[3][1].classList.toggle('on', hand);
    };
    const list = (e: TouchEvent) => [...e.touches].map(t => ({ id: t.identifier, x: t.clientX, y: t.clientY })), o = { passive: false, capture: true } as const;
    addEventListener('touchstart', e => { let hit = false; for (const t of [...e.changedTouches]) if (press(t.identifier, t.clientX, t.clientY)) hit = true; apply(list(e)); if (hit && e.cancelable) e.preventDefault(); }, o);
    addEventListener('touchmove', e => { apply(list(e)); if ((held.size || shown()) && e.cancelable) e.preventDefault(); }, o); for (const k of ['touchend', 'touchcancel'] as const) addEventListener(k, e => apply(list(e)), o); addEventListener('gesturestart', e => e.preventDefault(), { passive: false } as AddEventListenerOptions);
    // mouse, for trying the touch layout on a computer
    const M = -99; addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && press(M, e.clientX, e.clientY)) apply([{ id: M, x: e.clientX, y: e.clientY }]); }); addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && held.has(M)) apply([{ id: M, x: e.clientX, y: e.clientY }]); }); addEventListener('pointerup', e => { if (e.pointerType === 'mouse' && held.has(M)) apply([]); });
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
