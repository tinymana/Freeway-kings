/** Planar vehicle dynamics: two-axle slip-angle tyre model with friction ellipse, load transfer,
 *  torque curve, gearing, turbo lag, drag, downforce and engine heat. Heading 0 = north, clockwise positive. */
import type { Spec } from './spec';
import type { Hit, RoadNet, Strip } from '../world/roads';
export interface Input { throttle: number; brake: number; steer: number; handbrake: boolean; up?: boolean; down?: boolean }
export interface Assists { auto: boolean; tcs: boolean; abs: boolean; stability: number; lane: number }
export const DEFAULT_ASSISTS: Assists = { auto: true, tcs: true, abs: true, stability: 1, lane: .5 };
const G = 9.81, NM = 1.3558;
export class Vehicle {
  x = 0; z = 0; y = 0; h = 0; vx = 0; vy = 0; r = 0; steer = 0; gear = 1; rpm = 900; boost = 0; shiftT = 0; temp = 86; tireWear = 0; limp = false;
  ax = 0; ay = 0; pitch = 0; roll = 0; slipF = 0; slipR = 0; spin = 0; grade = 0; bank = 0; strip: Strip | null = null; hit: Hit | null = null; odo = 0; fuel = 45; wallHit = 0; wallSide = 0; blowoff = 0; shifted = 0; engDamage = 0; bodyDamage = 0; throttle = 0; braking = 0;
  private hits: Hit[] = [];
  constructor(public spec: Spec, public assists: Assists = { ...DEFAULT_ASSISTS }) {}
  get speed() { return Math.hypot(this.vx, this.vy); }
  get mph() { return this.speed * 2.23694; }
  get velX() { return Math.sin(this.h) * this.vx + Math.cos(this.h) * this.vy; }
  get velZ() { return -Math.cos(this.h) * this.vx + Math.sin(this.h) * this.vy; }
  setVel(wx: number, wz: number) { const s = Math.sin(this.h), c = Math.cos(this.h); this.vx = wx * s - wz * c; this.vy = wx * c + wz * s; }
  place(net: RoadNet, st: Strip, s: number, d: number, speed = 0, reverse = false) {
    const p = net.at(st, s, d); this.x = p.x; this.z = p.z; this.y = p.y; this.h = Math.atan2(p.tx, -p.tz) + (reverse ? Math.PI : 0); this.vx = speed; this.vy = this.r = this.steer = this.ax = this.ay = 0; this.strip = st; this.hit = null; this.gear = 1; this.boost = 0;
    if (speed > 3) { for (let g = 1; g <= this.spec.gears.length; g++) { this.gear = g; if (this.rpmAt(speed, g) < this.spec.redline * .62) break; } } this.locate(net);
  }
  rpmAt(v: number, g: number) { return (Math.abs(v) / this.spec.rw) * 9.549 * this.spec.gears[g - 1] * this.spec.final; }
  topGearSpeed(g: number) { return (this.spec.redline / 9.549 / this.spec.gears[g - 1] / this.spec.final) * this.spec.rw; }

  step(dt: number, inp: Input, net: RoadNet | null, mu = 1) {
    const sp = this.spec, v = Math.max(0, this.vx), W = sp.kg * G; this.throttle = inp.throttle; this.braking = inp.brake;
    this.wallHit = 0; this.blowoff = 0; this.shifted = 0;
    const wet = mu < .9 ? mu * sp.wetF / .8 : mu;
    // gearbox
    const n = sp.gears.length; let rpm = this.gear > 0 ? this.rpmAt(this.vx, this.gear) : this.rpmAt(this.vx, 1);
    if (this.shiftT > 0) this.shiftT -= dt;
    else if (this.gear > 0) {
      let g = this.gear;
      if (this.assists.auto) {
        const upAt = sp.redline * (.62 + .355 * Math.min(1, inp.throttle * 1.05)); if (rpm > upAt && g < n && this.spin < .3) g++;
        else if (g > 1) { const lower = this.rpmAt(this.vx, g - 1); if (lower < sp.redline * (inp.throttle > .9 ? .86 : inp.brake > .2 ? .7 : .42)) g--; }
      } else { if (inp.up && g < n) g++; if (inp.down && g > 1 && this.rpmAt(this.vx, g - 1) < sp.redline * 1.05) g--; }
      if (g !== this.gear) { this.shifted = g > this.gear ? 1 : -1; if (this.boost > .45 && g > this.gear) this.blowoff = this.boost; this.gear = g; this.shiftT = sp.shift * (g < this.gear ? .6 : 1); rpm = this.rpmAt(this.vx, g); }
    }
    if (this.gear > 0 && this.vx < .6 && inp.brake > .3 && inp.throttle < .1) this.gear = -1;
    if (this.gear < 0 && (inp.throttle > .1 || (inp.brake < .05 && this.vx > -.3))) this.gear = 1;
    const reverse = this.gear < 0;
    // engine
    const load = reverse ? inp.brake : inp.throttle, slipRev = 1 + this.spin * .5, launch = v < 9 && !reverse ? sp.idle + load * (Math.min(4200, sp.redline * .55) - sp.idle) : sp.idle; const targetRpm = Math.min(sp.redline * 1.02, Math.max(launch, rpm * slipRev));
    this.rpm += (targetRpm - this.rpm) * Math.min(1, dt * 16 / sp.inertia);
    if (sp.boostMax > 0) { const want = load > .3 ? Math.max(0, Math.min(1, (this.rpm - sp.boostRpm * .68) / (sp.boostRpm * .36))) * load : 0; if (want < this.boost - .5 && this.boost > .5 && load < .2) this.blowoff = this.boost; this.boost += (want - this.boost) * Math.min(1, dt / (want > this.boost ? sp.lag : .16)); }
    let T = this.rpm >= sp.redline ? 0 : sp.torque(this.rpm, this.boost) * NM * load; if (this.shiftT > 0) T = 0; if (this.limp || this.fuel <= 0) T *= .35;
    const ratio = reverse ? -3.2 * sp.final : sp.gears[this.gear - 1] * sp.final; let Fd = (T * ratio * sp.eff) / sp.rw; if (load < .05 && !reverse && this.vx > 2) Fd -= 160 + this.rpm * .05 * (sp.gears[this.gear - 1]);
    // loads
    const dfz = .5 * 1.2 * sp.clA * v * v, tr = (sp.kg * this.ax * sp.h) / sp.wb, Nf = Math.max(W * .12, (W * sp.b) / sp.wb - tr + dfz * .4), Nr = Math.max(W * .12, (W * sp.a) / sp.wb + tr + dfz * .6);
    const sens = (N: number, N0: number) => 1 - .08 * (N / N0 - 1), latT = Math.min(.12, (Math.abs(this.ay) / G) * (sp.h / sp.track) * .16);
    const bump = 1 - sp.bumpy * Math.min(1, v / 40), muF = sp.muF * wet * sens(Nf, W / 2) * (1 - latT * sp.rollF * 2) * bump * (1 - this.tireWear * .15), muR = sp.muR * wet * sens(Nr, W / 2) * (1 - latT * (1 - sp.rollF) * 2) * bump * (1 - this.tireWear * .15);
    // brakes and drive
    const bk = reverse ? inp.throttle : inp.brake, Bt = bk * sp.brake * W * 1.02 * wet * (this.vx > .1 ? -1 : this.vx < -.1 ? 1 : 0); let Ff = Bt * sp.bias, Fr = Bt * (1 - sp.bias); if (inp.handbrake && Math.abs(this.vx) > .5) Fr -= Math.sign(this.vx) * muR * Nr * .85;
    let dF = Fd * sp.driveF, dR = Fd * (1 - sp.driveF); const open = 1 - (1 - sp.lock) * Math.min(.35, Math.abs(this.ay) / G * .4), capF = muF * Nf * open * 1.12, capR = muR * Nr * open * 1.16;
    let over = 0; if (Math.abs(dF) > capF) { over = Math.max(over, Math.abs(dF) / capF - 1); dF = Math.sign(dF) * capF * (this.assists.tcs ? .97 : .86); } if (Math.abs(dR) > capR) { over = Math.max(over, Math.abs(dR) / capR - 1); dR = Math.sign(dR) * capR * (this.assists.tcs ? .97 : .86); }
    if (this.assists.tcs) over *= .25; this.spin += (Math.min(1.2, over) - this.spin) * Math.min(1, dt * 10);
    Ff += dF; Fr += dR; const lim = this.assists.abs ? .98 : .8; const mF = muF * Nf * 1.12, mR = muR * Nr * 1.16; if (Math.abs(Ff) > mF) Ff = Math.sign(Ff) * mF * lim; if (Math.abs(Fr) > mR) Fr = Math.sign(Fr) * mR * lim;
    // steering: full lock at low speed, limited to just past peak grip at speed
    const maxA = muF * G, peak = 1.1 / sp.stiff, lock = Math.min(.58, Math.atan((sp.wb * maxA) / Math.max(20, v * v)) + peak * 1.15), slide = Math.atan2(this.vy, Math.max(4, v)); let want = inp.steer * lock; want += slide * .55 * this.assists.stability;
    want = Math.max(-.6, Math.min(.6, want)); const rate = (v < 12 ? 2.6 : 1.7) * sp.respond; this.steer += Math.max(-rate * dt, Math.min(rate * dt, want - this.steer));
    // tyres
    const low = Math.abs(this.vx) < 4, u = Math.max(4, Math.abs(this.vx)), sg = this.vx >= -.2 ? 1 : -1, af = Math.atan((this.vy + sp.a * this.r) / u) - this.steer * sg, ar = Math.atan((this.vy - sp.b * this.r) / u);
    const mag = (a: number) => Math.sin(1.45 * Math.atan(sp.stiff * a)), ell = (F: number, c: number) => Math.sqrt(Math.max(.05, 1 - Math.min(1, F / c) ** 2 * .92)); let Yf = -muF * Nf * mag(af) * ell(Ff, mF), Yr = -muR * Nr * mag(ar) * ell(Fr, mR) * (1 - this.spin * .3 * (1 - sp.driveF)) * (inp.handbrake ? .55 : 1);
    if (sp.driveF > .3) Yf *= 1 - this.spin * .25 * sp.driveF; this.slipF = Math.abs(af); this.slipR = Math.abs(ar);
    const drag = .5 * 1.2 * sp.cdA * this.vx * Math.abs(this.vx) + (W * .011 + sp.toeDrag) * Math.sign(this.vx) * Math.min(1, Math.abs(this.vx)), climb = W * this.grade;
    const Fx = Ff + Fr - drag - climb - Yf * Math.sin(this.steer) * .8, ax = Fx / sp.kg; let ay = (Yf + Yr) / sp.kg;
    if (low) { // kinematic at walking pace
      this.vx += ax * dt; const kr = (this.vx * Math.tan(this.steer)) / sp.wb; this.r += (kr - this.r) * Math.min(1, dt * 12); this.vy += (this.r * sp.b * .5 - this.vy) * Math.min(1, dt * 10); ay = this.vx * this.r;
      if (bk > .1 && Math.abs(this.vx) < .25) this.vx = 0; if (!load && !bk && Math.abs(this.vx) < .15) this.vx *= .9;
    } else {
      const M = sp.a * Yf - sp.b * Yr; this.vx += (ax + this.vy * this.r) * dt; this.vy += (ay - this.vx * this.r) * dt; this.r += (M / sp.iz) * dt;
      const st = this.assists.stability; if (st) { const ideal = Math.max(-maxA / u, Math.min(maxA / u, (this.vx * Math.tan(this.steer)) / (sp.wb * (1 + (v / 32) ** 2)))); if (!inp.handbrake) { this.r += (ideal - this.r) * dt * 1.6 * st; this.vy *= 1 - dt * .5 * st * Math.min(1, Math.abs(slide) * 6); } }
    }
    this.ax += (ax - this.ax) * Math.min(1, dt * 9); this.ay += (ay - this.ay) * Math.min(1, dt * 9);
    this.h += this.r * dt; const wx = this.velX, wz = this.velZ; this.x += wx * dt; this.z += wz * dt; const mv = Math.hypot(wx, wz) * dt; this.odo += mv;
    this.pitch += (-this.ax * .0045 - this.pitch) * Math.min(1, dt * 7); this.roll += (this.ay * .0055 * (11 / sp.stiff) - this.roll) * Math.min(1, dt * 7);
    // heat, wear, fuel
    const heatIn = load * (this.rpm / sp.redline) ** 2 * (6 + 5.5 * sp.heat) * (1 + this.boost * .25), coolOut = (this.temp - 58) * (.045 + .0045 * Math.min(60, v)) * sp.cool; this.temp += (heatIn - coolOut * 1.05) * dt * .6; if (this.temp < 80) this.temp += dt * 2;
    if (this.temp > 118) { this.engDamage += dt * (this.temp - 118) * .00012; this.temp = Math.min(this.temp, 135); } if (sp.stress > 0 && load > .8 && this.rpm > sp.redline * .55) this.engDamage += dt * sp.stress * .0032;
    this.tireWear = Math.min(1, this.tireWear + (mv / 9e5) * (1 + Math.min(1, (this.slipF + this.slipR) * 5) * 14 + this.spin * 12)); this.fuel = Math.max(0, this.fuel - (load * this.rpm / 6000 * sp.peakHp / 200 * .0045 + .0003) * dt);
    if (net) this.contain(net);
  }
  /** Keep the car on the drivable surface: outside every strip means barrier contact. */
  private contain(net: RoadNet) {
    this.locate(net);
    if (this.hit) { const lim = this.hit.hw - this.spec.W * .5; if (Math.abs(this.hit.d) <= lim) return; const side = Math.sign(this.hit.d), nx = -this.hit.tz * side, nz = this.hit.tx * side, ex = this.x + nx * this.spec.W * .5, ez = this.z + nz * this.spec.W * .5; if (net.covered(ex, ez, this.y, this.hit.strip.id)) return; this.bounce(Math.abs(this.hit.d) - lim, nx, nz); return; }
    const st = this.strip; if (!st) return; // left the surface: push back to the strip we were last on
    let b = 1e18, bi = 0; const near = this.lastSeg; for (let i = Math.max(0, near - 6); i < Math.min(st.n - 1, near + 7); i++) { const d = ((st.x[i] + st.x[i + 1]) / 2 - this.x) ** 2 + ((st.z[i] + st.z[i + 1]) / 2 - this.z) ** 2; if (d < b) { b = d; bi = i; } }
    const [tx, tz] = net.tangent(st, bi), L = st.len / (st.n - 1); let along = (this.x - st.x[bi]) * tx + (this.z - st.z[bi]) * tz; const d = -(this.x - st.x[bi]) * tz + (this.z - st.z[bi]) * tx, lim = st.hw[bi] - this.spec.W * .5, side = Math.sign(d);
    if (Math.abs(d) > lim) this.bounce(Math.abs(d) - lim, -tz * side, tx * side);
    if (bi === 0 && along < 0) this.bounce(-along + .3, -tx, -tz); else if (bi === st.n - 2 && along > L) this.bounce(along - L + .3, tx, tz);
  }
  private lastSeg = 0;
  private bounce(pen: number, nx: number, nz: number) {
    this.x -= nx * pen; this.z -= nz * pen; const wx = this.velX, wz = this.velZ, vn = wx * nx + wz * nz; if (vn <= 0) return;
    const tx = -nz, tz = nx, vt = wx * tx + wz * tz, f = Math.max(0, 1 - vn * .035 - .004); this.wallHit = vn; this.wallSide = nx * Math.cos(this.h) + nz * Math.sin(this.h); if (vn > 3) this.bodyDamage += Math.min(.12, (vn - 3) * .008);
    this.setVel(tx * vt * f - nx * vn * .12, tz * vt * f - nz * vn * .12);
    const want = Math.atan2(tx * Math.sign(vt), -tz * Math.sign(vt)); let dh = want - this.h; dh = Math.atan2(Math.sin(dh), Math.cos(dh)); if (Math.abs(vt) > 2) { this.h += dh * .22; this.r *= .3; this.vy *= .4; }
  }
  locate(net: RoadNet) {
    const hs = net.query(this.x, this.z, this.y, 3.2, 0, this.hits); if (!hs.length) { this.hit = null; return; }
    const hx = Math.sin(this.h), hz = -Math.cos(this.h); let best = hs[0], bs = -1e9;
    for (const h of hs) { const al = h.tx * hx + h.tz * hz; let sc = (h.strip.oneway ? al : Math.abs(al)) * 2 - Math.abs(h.y - this.y) * .5 + (h.strip === this.strip ? .22 : 0) - Math.abs(h.d) / h.hw * .15; if (h.strip.kind === 'main') sc += .03; if (sc > bs) { bs = sc; best = h; } }
    this.hit = best; this.strip = best.strip; this.lastSeg = best.seg; this.y += (best.y - this.y) * (Math.abs(best.y - this.y) > 1.2 ? .5 : .85);
    const st = best.strip, i = best.seg, L = st.len / (st.n - 1), al = best.tx * hx + best.tz * hz; this.grade = ((st.y[i + 1] - st.y[i]) / L) * al; 
  }
}
