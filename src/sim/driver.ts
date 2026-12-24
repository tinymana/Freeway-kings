/** Opponent driver: steers the same physics car the player uses. Skill changes judgement, never grip or power. */
import type { RoadNet, Strip } from '../world/roads';
import type { Input, Vehicle } from './vehicle';
import type { Traffic, Other } from './traffic';
const G = 9.81;
export class Driver {
  st!: Strip; s = 0; d = 0; lane = 0; target = 0; racing = false; cruise = 30; trail: number[] = []; next: { s0: number; to: number; s1: number } | null = null; private think = 0; private err = 0; private blocked = 1e9; private bv = 0; stuck = 0; private laneT = 0;
  constructor(public car: Vehicle, private net: RoadNet, public skill: number, public aggro: number, private rnd: () => number = Math.random) { }
  start(st: Strip, s: number, lane: number, speed: number) { this.st = st; this.s = s; this.lane = lane; this.target = this.d = this.net.laneD(st, lane, s); this.car.place(this.net, st, s, this.d, speed); this.next = null; this.trail = [st.id]; }
  private pick(follow: number[]) { // which way at the end of this strip; follow a leader's trail when there is one
    const o = this.st.out.filter(l => this.net.strips[l.to].kind !== 'ramp' && this.net.strips[l.to].kind !== 'lot' && l.s0 > this.s + 5); const f = o.find(l => follow.includes(l.to) && !this.trail.includes(l.to)); if (f) return f; const end = o.filter(l => l.s0 > this.st.len - 60); return end.length ? end[Math.floor(this.rnd() * end.length)] : null;
  }
  private ahead(dist: number, off: number) { let st = this.st, s = this.s + dist, d = off; const n = this.next; if (n && s > n.s0) { const to = this.net.strips[n.to]; s = n.s1 + (s - n.s0); st = to; d = to.kind === 'main' ? this.net.laneD(to, to.lanes - 1) : 0; if (s > to.len && to.out[0]) { s = to.out[0].s1 + (s - to.len); st = this.net.strips[to.out[0].to]; d = this.net.laneD(st, st.lanes - 1); } } return { p: this.net.at(st, Math.min(s, st.len - .01), Math.max(-1e3, d)), st, s }; }
  update(dt: number, traffic: Traffic, others: Other[], follow: number[] = [], mu = 1): Input {
    const c = this.car, net = this.net, v = Math.max(1, c.vx);
    // locate on our strip
    const near = net.query(c.x, c.z, c.y, 4, 3).find(h => h.strip === this.st); if (near) { this.s = near.s; this.d = near.d; }
    if (this.next && this.s >= this.next.s0 - (this.st.kind === 'main' ? 0 : 6)) { this.st = net.strips[this.next.to]; this.s = this.next.s1 + Math.max(0, this.s - this.next.s0); this.trail.push(this.st.id); if (this.trail.length > 14) this.trail.shift(); this.next = null; this.lane = this.st.kind === 'main' ? this.st.lanes - 1 : 0; this.target = this.st.kind === 'main' ? net.laneD(this.st, this.lane) : 0; this.think = .8; }
    if (!this.next || (this.think <= 0 && follow.length)) { const p = this.pick(follow); if (p && p.s0 - this.s < 900) this.next = p; }
    this.think -= dt; this.laneT -= dt;
    const obs: number[][] = []; for (const o of traffic.cars) if (o.st === this.st && o.s > this.s - 12 && o.s - this.s < 230) obs.push([o.s, o.d, o.v, o.L, o.W]); for (const o of others) if (o.strip === this.st && o.s > this.s - 8 && o.s - this.s < 120) obs.push([o.s, o.d, o.speed, o.L, o.W]);
    const scan = (d: number) => { let g = 1e9, w = 60; for (const [s, od, ov, L, W] of obs) { if (Math.abs(od - d) > (W + c.spec.W) / 2 + .45) continue; const q = s - this.s - (L + c.spec.L) / 2; if (q < -L - 4) continue; if (q < g) { g = q; w = ov; } } return [g, w]; };
    if (this.st.kind === 'main') { if (this.think <= 0) { this.think = .1 + (1 - this.skill) * .35; this.err = (this.rnd() - .5) * (1 - this.skill) * .8; const toEnd = this.next ? this.next.s0 - this.s : 1e9; let best = -1e9, bl = this.lane; for (let l = 0; l < this.st.lanes; l++) { const d = net.laneD(this.st, l), [g, w] = scan(d), close = Math.max(.1, v - w), ttc = g / close, cur = net.laneD(this.st, this.lane); let sc = (this.racing ? 1 : .6) * Math.min(6, w > v ? 6 : ttc) + Math.min(g, 220) / 70 - Math.abs(l - this.lane) * (this.racing ? .55 : 1.6); for (let k = Math.min(l, this.lane); k <= Math.max(l, this.lane); k++) { const [gg] = scan(net.laneD(this.st, k)); if (k !== this.lane && gg < 7) sc -= 14; } void cur; if (toEnd < 420) sc -= Math.abs(l - (this.st.lanes - 1)) * (420 - toEnd) / 60 * (this.next!.s0 > this.st.len - 60 ? .2 : 1); if (sc > best + (l === this.lane ? 0 : .35)) { best = sc; bl = l; } } if (bl !== this.lane && this.laneT <= 0) { this.lane = bl; this.laneT = .35; } } this.target = net.laneD(this.st, this.lane) + this.err; }
    [this.blocked, this.bv] = scan(this.d);
    // steer: pure pursuit on a target that slides toward the chosen lane
    const Ld = 9 + v * (.5 + .12 * this.skill), latRate = Math.min(1, Ld / Math.max(18, v * 1.35)), aim = this.d + (this.target - this.d) * latRate, A = this.ahead(Ld, aim).p, dx = A.x - c.x, dz = A.z - c.z, fx = Math.sin(c.h), fz = -Math.cos(c.h), lx = dx * -fz + dz * fx, lz = dx * fx + dz * fz, al = Math.atan2(lx, lz), delta = Math.atan2(2 * c.spec.wb * Math.sin(al), Math.hypot(dx, dz)) * (1 + (v / 32) ** 2 * .35), peak = 1.1 / c.spec.stiff, lock = Math.min(.58, Math.atan((c.spec.wb * c.spec.muF * G) / Math.max(20, v * v)) + peak * 1.15);
    // speed from curvature ahead
    let want = this.racing ? 200 : this.cruise; const grip = Math.min(c.spec.muF, c.spec.muR) * mu * G * (.62 + .3 * this.skill), dec = c.spec.brake * mu * G * (.55 + .25 * this.skill); for (let q = 0; q < Math.max(60, v * v / dec * .62 + 30); q += 14) { const a = this.ahead(q, this.target).p, b = this.ahead(q + 16, this.target).p, k = Math.abs(a.tx * b.tz - a.tz * b.tx) / 16; if (k > 5e-4) want = Math.min(want, Math.sqrt(grip / k + 2 * dec * q)); }
    if (this.blocked < 180) { const safe = 4 + v * .1; want = Math.min(want, Math.sqrt(Math.max(0, this.bv * this.bv + 2 * dec * .8 * Math.max(0, this.blocked - safe)))); if (this.blocked < safe) want = Math.min(want, this.bv * .92); }
    if (c.temp > 124 && this.racing) want = Math.min(want, v * .99); const e = want - v; if (v < 2 && this.racing) this.stuck += dt; else this.stuck = 0;
    return { throttle: e > 1 ? 1 : e > -.5 ? Math.max(0, .45 + e * .5) : 0, brake: e < -1 ? Math.min(1, -e * .22) : 0, steer: Math.max(-1, Math.min(1, delta / lock)), handbrake: false };
  }
}
