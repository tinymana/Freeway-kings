/** NPC traffic: lane-following with the Intelligent Driver Model, signalled lane changes and yielding. */
import type { RoadNet, Strip } from '../world/roads';
import type { Body } from '../data/cars';
export interface Npc { st: Strip; s: number; lane: number; d: number; v: number; want: number; type: number; color: number; x: number; z: number; y: number; h: number; pitch: number; brake: boolean; blink: number; cool: number; L: number; W: number; hit: number; vx: number; vz: number; stall?: boolean }
export const TYPES: { body: Body; L: number; W: number; H: number; wb: number; w: number }[] = [{ body: 'sedan', L: 4.75, W: 1.8, H: 1.42, wb: 2.75, w: .34 }, { body: 'suv', L: 4.75, W: 1.9, H: 1.78, wb: 2.75, w: .24 }, { body: 'hatch', L: 4.1, W: 1.7, H: 1.42, wb: 2.55, w: .14 }, { body: 'pickup', L: 5.5, W: 1.98, H: 1.82, wb: 3.45, w: .14 }, { body: 'van', L: 4.95, W: 1.96, H: 1.92, wb: 3, w: .08 }, { body: 'semi', L: 18.6, W: 2.6, H: 4, wb: 10, w: .06 }];
export interface Other { x: number; z: number; y: number; h: number; speed: number; L: number; W: number; strip: Strip | null; s: number; d: number }
export function density(hour: number, zone: string, wet: number) { const k = [.16, .12, .1, .1, .14, .32, .72, 1, .95, .72, .62, .62, .66, .66, .74, .9, 1, 1, .92, .7, .5, .42, .32, .22], i = Math.floor(hour) % 24, f = hour - Math.floor(hour); return (k[i] * (1 - f) + k[(i + 1) % 24] * f) * (zone === 'hills' ? .45 : zone === 'beach' ? .7 : 1) * (1 - wet * .2); }
export class Traffic {
  cars: Npc[] = []; max = 30; private t = 0;
  constructor(private net: RoadNet, public rnd: () => number = Math.random) { }
  clear() { this.cars.length = 0; }
  private pose(c: Npc) { const p = this.net.at(c.st, c.s, c.d); c.x = p.x; c.z = p.z; c.y = p.y; c.h = Math.atan2(p.tx, -p.tz); c.vx = p.tx * c.v; c.vz = p.tz * c.v; const i = p.i; c.pitch = Math.atan((c.st.y[i + 1] - c.st.y[i]) / (c.st.len / (c.st.n - 1))); }
  update(dt: number, me: Other, others: Other[], dens: number) {
    const net = this.net, target = Math.round(this.max * dens); this.t -= dt;
    for (let i = this.cars.length - 1; i >= 0; i--) { const c = this.cars[i], d = Math.hypot(c.x - me.x, c.z - me.z), rel = (c.x - me.x) * Math.sin(me.h) - (c.z - me.z) * Math.cos(me.h); if (d > 1000 || (rel < -330 && d > 330)) this.cars.splice(i, 1); }
    if (this.t <= 0 && this.cars.length < target) { this.t = .06; for (let k = 0; k < 3 && this.cars.length < target; k++) this.spawn(me, others); }
    // group by strip for car following
    const by = new Map<number, Npc[]>(); for (const c of this.cars) (by.get(c.st.id) ?? by.set(c.st.id, []).get(c.st.id)!).push(c); for (const l of by.values()) l.sort((a, b) => a.s - b.s);
    for (const c of this.cars) {
      const list = by.get(c.st.id)!; let gap = 1e9, lv = 40; const look = (s: number, d: number, v: number, L: number, W: number) => { const g = s - c.s - (L + c.L) / 2; if (s > c.s && g < gap && Math.abs(d - c.d) < (W + c.W) / 2 + .35) { gap = g; lv = v; } };
      for (const o of list) if (o !== c && o.s > c.s && o.s - c.s < 120) look(o.s, o.d, o.v, o.L, o.W); for (const o of others) if (o.strip === c.st && o.s - c.s < 120) look(o.s, o.d, o.speed, o.L, o.W);
      if (c.hit > 0) { c.hit -= dt; c.v = Math.max(0, c.v - 5 * dt); } else { const a = 1.7, s0 = 4 + c.v * 1.05 + (c.v * (c.v - lv)) / (2 * Math.sqrt(a * 3)), acc = a * (1 - (c.v / Math.max(1, c.want)) ** 4 - (gap < 200 ? (Math.max(0, s0) / Math.max(.6, gap)) ** 2 : 0)); c.v = Math.max(0, c.v + Math.max(-8.5, acc) * dt); c.brake = acc < -1.2; }
      c.cool -= dt; const target = net.laneD(c.st, c.lane, c.s);
      if (c.cool < 0 && c.st.kind === 'main' && c.hit <= 0) { c.cool = 1.2 + this.rnd() * 2.5; const slow = gap < 45 && lv < c.want - 2.5; if (slow || (this.rnd() < .05)) for (const nl of this.rnd() < .5 ? [c.lane - 1, c.lane + 1] : [c.lane + 1, c.lane - 1]) { if (nl < 0 || nl >= c.st.lanes || (c.type === 5 && nl < c.st.lanes - 2)) continue; const nd = net.laneD(c.st, nl), free = [...list.filter(o => o !== c).map(o => [o.s, o.d, o.v, o.L]), ...others.filter(o => o.strip === c.st).map(o => [o.s, o.d, o.speed, o.L])].every(([s, d, v, L]) => Math.abs(d - nd) > 2.4 || (s > c.s ? s - c.s > 14 + L / 2 + c.L / 2 : c.s - s > 10 + (L + c.L) / 2 + Math.max(0, v - c.v) * 2.6)); if (free) { c.lane = nl; c.blink = Math.sign(nd - c.d); break; } } }
      const dd = target - c.d; if (Math.abs(dd) > .06) c.d += Math.sign(dd) * Math.min(Math.abs(dd), 1.35 * dt * Math.min(1, c.v / 8)); else c.blink = 0;
      c.s += c.v * dt; const st = c.st; if (st.out.length && c.s > st.len - 50 && (st.kind !== 'main' || st.out.some(l => l.s0 > st.len - 60))) { const L = st.out.filter(l => l.s0 > st.len - 60); if (L.length && c.s >= L[0].s0 - .5) { const l = L[(c.type * 7 + c.color) % L.length], to = net.strips[l.to], before = [c.x, c.z]; c.st = to; c.s = l.s1 + .5; const near = net.at(to, c.s); c.d = Math.max(-near.hw + 1.4, Math.min(near.hw - 1.4, -(before[0] - near.x) * near.tz + (before[1] - near.z) * near.tx)); c.lane = to.kind === 'main' ? Math.max(0, Math.min(to.lanes - 1, Math.round((c.d + (to.lanes * 3.7 + 5.6) / 2 - 2.4) / 3.7 - .5))) : Math.min(to.lanes - 1, c.lane % to.lanes); } } if (c.s >= c.st.len) c.s = c.st.len - .1; this.pose(c);
    }
  }
  private spawn(me: Other, others: Other[]) {
    let base = me.strip; if (!base) return; if (base.kind !== 'main') { const h = this.net.query(me.x, me.z, NaN, 0, 90).find(h => h.strip.kind === 'main'); base = h?.strip ?? null; if (!base) return; const p = this.net.query(me.x, me.z, NaN, 0, 90).find(h => h.strip === base)!; me = { ...me, strip: base, s: p.s }; }
    const same = this.rnd() < .68, st = same ? base : this.net.carriage(base.road, -base.dir as 1 | -1), here = same ? me.s : this.net.sOf(st, base.cs[Math.min(base.n - 1, Math.round((me.s / base.len) * (base.n - 1)))]); const fast = me.speed > 24, off = same ? (fast ? 1 : -1) * (240 + this.rnd() * 560) * (this.rnd() < .82 ? 1 : -.6) : 330 + this.rnd() * 560, s = here + (same ? off : -off); if (s < 5 || s > st.len - 70) return;
    let r = this.rnd(), type = 0; for (let i = 0; i < TYPES.length; i++) { r -= TYPES[i].w; if (r <= 0) { type = i; break; } } const T = TYPES[type], lane = type === 5 ? st.lanes - 1 - (this.rnd() < .3 ? 1 : 0) : Math.floor(this.rnd() * st.lanes), d = this.net.laneD(st, lane); if (this.cars.some(o => o.st === st && Math.abs(o.d - d) < 3 && Math.abs(o.s - s) < 26 + (o.L + T.L) / 2) || others.some(o => o.strip === st && Math.abs(o.s - s) < 60)) return;
    const want = (type === 5 ? 24.5 : 31.5 - lane * 1.25 + this.rnd() * 3.2), c: Npc = { st, s, lane, d, v: want * .95, want, type, color: Math.floor(this.rnd() * 12), x: 0, z: 0, y: 0, h: 0, pitch: 0, brake: false, blink: 0, cool: this.rnd() * 3, L: T.L, W: T.W, hit: 0, vx: 0, vz: 0 }; this.pose(c); if (Math.hypot(c.x - me.x, c.z - me.z) < 190) return; this.cars.push(c);
  }
}
/** Oriented box contact between two cars. Returns push direction from b to a and depth, or null. */
export function obb(ax: number, az: number, ah: number, aL: number, aW: number, bx: number, bz: number, bh: number, bL: number, bW: number): { nx: number; nz: number; pen: number } | null {
  const dx = ax - bx, dz = az - bz; if (dx * dx + dz * dz > ((aL + bL) / 2 + 1) ** 2) return null; const A = [[Math.sin(ah), -Math.cos(ah), aL / 2], [Math.cos(ah), Math.sin(ah), aW / 2]], B = [[Math.sin(bh), -Math.cos(bh), bL / 2], [Math.cos(bh), Math.sin(bh), bW / 2]]; let best = 1e9, nx = 0, nz = 0;
  for (const [x, z] of [...A, ...B]) { const pr = (Q: number[][]) => Q.reduce((s, q) => s + Math.abs(q[0] * x + q[1] * z) * q[2], 0), dist = dx * x + dz * z, o = pr(A) + pr(B) - Math.abs(dist); if (o <= 0) return null; if (o < best) { best = o; const g = dist < 0 ? -1 : 1; nx = x * g; nz = z * g; } } return { nx, nz, pen: best };
}
