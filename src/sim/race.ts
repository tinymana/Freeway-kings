/** Race referee for Spirit Battles and sprints. */
import type { RoadNet, Strip } from '../world/roads';
export interface Runner { x: number; z: number; strip: Strip | null; s: number; trail: number[]; progress: number; sp: number }
export const SPRINT_M = 4828; // 3 miles
export class Race {
  time = 0; count = 3; gap = 0; done: 'me' | 'them' | null = null; why = ''; off = 0; private last = 0;
  constructor(public mode: 'spirit' | 'sprint', public me: Runner, public them: Runner, private net: RoadNet) { me.sp = them.sp = 100; me.progress = them.progress = 0; me.trail = me.strip ? [me.strip.id] : []; them.trail = them.strip ? [them.strip.id] : []; }
  static note(r: Runner) { if (r.strip && r.trail[r.trail.length - 1] !== r.strip.id) { r.trail.push(r.strip.id); if (r.trail.length > 24) r.trail.shift(); } }
  /** Metres the player leads by (negative = behind). */
  lead(): number {
    const a = this.me, b = this.them, d = Math.hypot(a.x - b.x, a.z - b.z); if (!a.strip || !b.strip) return this.gap;
    if (a.strip === b.strip) return a.s - b.s; const same = this.net.query(a.x, a.z, NaN, 0, 0).find(h => h.strip === b.strip); if (same) return same.s - b.s; const back = this.net.query(b.x, b.z, NaN, 0, 0).find(h => h.strip === a.strip); if (back) return a.s - back.s;
    const ia = b.trail.lastIndexOf(a.strip.id), ib = a.trail.lastIndexOf(b.strip.id); if (ib >= 0 && ib < a.trail.length - 1 && (ia < 0 || this.gap >= 0)) return Math.max(d, 1); if (ia >= 0 && ia < b.trail.length - 1) return -Math.max(d, 1); return this.gap >= 0 ? d : -d;
  }
  update(dt: number, meMove: number, themMove: number, hits: { me: number; them: number }) {
    Race.note(this.me); Race.note(this.them); if (this.count > 0) { this.count -= dt; this.gap = this.lead(); return; } if (this.done) return;
    this.time += dt; this.gap = this.lead(); this.me.progress += meMove; this.them.progress += themMove; const g = Math.abs(this.gap), k = this.me.strip?.kind; this.off = k === 'ramp' || k === 'street' || k === 'lot' ? this.off + dt : Math.max(0, this.off - dt * 2); if (this.off > 6) { this.done = 'them'; this.why = 'You left the freeway.'; return; }
    if (g > 900) { this.done = this.gap > 0 ? 'me' : 'them'; this.why = this.gap > 0 ? 'You dropped them.' : 'They are gone.'; return; }
    if (this.mode === 'spirit') { const drain = Math.min(15, Math.max(0, g - 14) * .06) * dt; if (this.gap > 0) this.them.sp -= drain; else this.me.sp -= drain; this.me.sp = Math.max(0, this.me.sp - hits.me); this.them.sp = Math.max(0, this.them.sp - hits.them); if (this.me.sp <= 0) { this.done = 'them'; this.why = 'Your spirit broke.'; } else if (this.them.sp <= 0) { this.done = 'me'; this.why = 'Their spirit broke.'; } else if (this.time > 420) { this.done = this.me.sp >= this.them.sp ? 'me' : 'them'; this.why = 'Judged on spirit.'; } }
    else { const lead = this.gap >= 0 ? this.me : this.them; if (lead.progress >= SPRINT_M) { this.done = this.gap >= 0 ? 'me' : 'them'; this.why = 'Three miles, done.'; } } this.last = this.gap; void this.last;
  }
}
