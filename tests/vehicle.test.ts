import { describe, expect, it } from 'vitest';
import { CARS } from '../src/data/cars';
import { freshBuild, makeSpec, dyno } from '../src/sim/spec';
import { Vehicle } from '../src/sim/vehicle';
const DT = 1 / 120;
function run(b: ReturnType<typeof freshBuild>) { const v = new Vehicle(makeSpec(b)); v.vx = .1; let t60 = 0, q = 0, trap = 0, t = 0; for (; t < 90; t += DT) { v.step(DT, { throttle: 1, brake: 0, steer: 0, handbrake: false }, null); if (!t60 && v.mph >= 60) t60 = t; if (!q && v.odo >= 402) { q = t; trap = v.mph; } } return { t60, q, trap, top: v.mph, temp: v.temp }; }
function lat(b: ReturnType<typeof freshBuild>, steer = 1, thr = .35) { const v = new Vehicle(makeSpec(b)); v.vx = 25; let g = 0; for (let t = 0; t < 4; t += DT) { v.step(DT, { throttle: thr, brake: 0, steer, handbrake: false }, null); if (t > 1) g = Math.max(g, Math.abs(v.ay) / 9.81); } return { g, v }; }
describe('vehicle physics', () => {
  it('stock cars hit believable numbers', () => {
    for (const c of CARS) { const r = run(freshBuild(c.id)); const v = new Vehicle(makeSpec(freshBuild(c.id))); v.vx = 26.8; const o = v.odo; while (v.vx > .3) v.step(DT, { throttle: 0, brake: 1, steer: 0, handbrake: false }, null); const l = lat(freshBuild(c.id));
      console.log(c.name.padEnd(18), `${makeSpec(freshBuild(c.id)).peakHp.toFixed(0)}hp 0-60 ${r.t60.toFixed(1)} 1/4 ${r.q.toFixed(1)}@${r.trap.toFixed(0)} top ${r.top.toFixed(0)} 60-0 ${((v.odo - o) * 3.28).toFixed(0)}ft ${l.g.toFixed(2)}g ${r.temp.toFixed(0)}C`);
      expect(makeSpec(freshBuild(c.id)).peakHp).toBeGreaterThan(c.hp * .96); expect(makeSpec(freshBuild(c.id)).peakHp).toBeLessThan(c.hp * 1.04); expect(r.t60).toBeGreaterThan(3.3); expect(r.t60).toBeLessThan(13); expect(r.top).toBeGreaterThan(98); expect(r.top).toBeLessThan(215); expect(l.g).toBeGreaterThan(.68); expect(l.g).toBeLessThan(1.15); }
  });
  it('a full build is much quicker than stock and shows on the dyno', () => {
    const b = freshBuild('cive'); const s = run(b); b.parts = { turbo: 2, fuel: 2, ecu: 2, inter: 1, pistons: 1, rods: 1, exhaust: 2, tires: 2, diff: 1, clutch: 1 }; const f = run(b), d = dyno(makeSpec(b)); console.log('cive', s, f, Math.max(...d.map(p => p.hp)));
    expect(f.q).toBeLessThan(s.q - 1.5); expect(makeSpec(b).peakHp).toBeGreaterThan(210);
  });
  it('fuel caps power until upgraded, and weak internals add stress', () => {
    const b = freshBuild('cive'); b.parts = { turbo: 3, ecu: 2 }; const a = makeSpec(b); b.parts.fuel = 2; const c = makeSpec(b); expect(c.peakHp).toBeGreaterThan(a.peakHp * 1.2); expect(c.stress).toBeGreaterThan(.2); b.parts.pistons = 2; b.parts.rods = 1; expect(makeSpec(b).stress).toBe(0);
  });
  it('drivetrains behave differently at the limit', () => {
    const y = (id: string) => { const b = freshBuild(id), v = new Vehicle(makeSpec(b), { auto: true, tcs: false, abs: true, stability: 0, lane: 0 }); v.vx = 14; v.gear = 2; let m = 0; for (let t = 0; t < 1.6; t += DT) { v.step(DT, { throttle: 1, brake: 0, steer: .7, handbrake: false }, null); m = Math.max(m, Math.abs(Math.atan2(v.vy, v.vx))); } return m; };
    const r = y('stallion'), f = y('rallye'); console.log('slide RWD', r, 'FWD', f); expect(r).toBeGreaterThan(f * 1.3);
  });
  it('a balanced 400 hp car out-drives a badly built 800 hp car on a course with corners', () => {
    const lap = (b: ReturnType<typeof freshBuild>) => { const sp = makeSpec(b), v = new Vehicle(sp); let T = 0; for (const R of [90, 140, 70, 200, 110, 60]) { const g = lat(b, 1, .3).g * 9.81, vc = Math.sqrt(g * R * .92); v.odo = 0; v.vx = Math.max(1, Math.min(v.vx, vc)); while (v.odo < 420) { const left = 420 - v.odo, need = (v.vx * v.vx - vc * vc) / (2 * sp.brake * 9.2); v.step(DT, need > left - 6 ? { throttle: 0, brake: 1, steer: 0, handbrake: false } : { throttle: 1, brake: 0, steer: 0, handbrake: false }, null); T += DT; } v.vx = Math.min(v.vx, vc); T += (R * 1.4) / v.vx; } return { T, hp: sp.peakHp }; };
    const good = freshBuild('s240'); good.parts = { turbo: 2, fuel: 2, ecu: 2, swap: 1, inter: 1, pistons: 1, rods: 1, tires: 3, wheels: 2, susp: 2, brakes: 2, diff: 1, weight: 2, clutch: 1 }; good.setup.camber = 2;
    const bad = freshBuild('suprema'); bad.parts = { turbo: 3, fuel: 2, ecu: 2, inter: 2, pistons: 2, rods: 1, cams: 2, exhaust: 3, header: 2, intake: 3 }; bad.cond.tires = .4;
    const a = lap(good), b = lap(bad); console.log('good', a, 'bad', b); expect(b.hp).toBeGreaterThan(a.hp * 1.5); expect(a.T).toBeLessThan(b.T);
  });
});
