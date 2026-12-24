/** Turns a car (model + parts + condition + setup) into the numbers the physics needs. */
import { carById, type CarModel, type Engine } from '../data/cars';
import { STOCK_SETUP, type PartMap, type Setup } from '../data/parts';

export interface Condition { engine: number; trans: number; susp: number; body: number; tires: number }
export interface Build { model: string; parts: PartMap; setup: Setup; cond: Condition }
export interface Spec {
  kg: number; wb: number; a: number; b: number; h: number; iz: number; track: number; L: number; W: number;
  torque: (rpm: number, boost: number) => number; idle: number; redline: number; peakHp: number; peakHpRpm: number; peakTq: number; peakTqRpm: number;
  boostMax: number; boostRpm: number; lag: number; gears: number[]; final: number; rw: number; shift: number; inertia: number;
  muF: number; muR: number; wetF: number; stiff: number; rollF: number; respond: number; toeDrag: number; brake: number; bias: number; bumpy: number;
  driveF: number; lock: number; cdA: number; clA: number; cool: number; heat: number; stress: number; eff: number; drive: string; eng: Engine; reliability: number; cond: Condition;
}
const SHAPE: Record<Engine, [number, number, number]> = { // low-rpm fraction, position of torque peak (of redline), fall-off at redline
  i4: [.62, .62, .78], i4hi: [.55, .74, .86], i6: [.68, .6, .8], v6: [.62, .7, .84], v8: [.82, .55, .76], v8old: [.88, .5, .68], rotary: [.45, .72, .88], flat4: [.6, .58, .76], flat6: [.6, .66, .82], v12: [.64, .7, .88],
};
const lv = (p: PartMap, k: string) => p[k] ?? 0;
export function makeSpec(b: Build): Spec {
  const m: CarModel = carById(b.model), p = b.parts, s = b.setup, c = b.cond;
  const [lo, pk0, hi] = SHAPE[m.eng], pk = pk0 + [0, .035, .085][lv(p, 'cams')], cam = lv(p, 'cams');
  const redline = m.redline + cam * 250 + (lv(p, 'rods') ? 400 : 0) + (lv(p, 'swap') ? -200 : 0), idle = m.eng === 'i4hi' ? 850 : 750;
  const shape = (r: number) => { const f = r / redline; const l = lo * (1 - cam * .05); return f < pk ? l + (1 - l) * Math.sin((Math.max(0, f) / pk) * Math.PI / 2) ** 1.15 : 1 - (1 - hi) * ((f - pk) / (1 - pk)) ** 1.8 * (1 - cam * .15); };
  // normalise the stock curve to the advertised peak horsepower
  let best = 0; const s0 = (r: number) => { const f = r / m.redline; return f < pk0 ? lo + (1 - lo) * Math.sin((f / pk0) * Math.PI / 2) ** 1.15 : 1 - (1 - hi) * ((f - pk0) / (1 - pk0)) ** 1.8; };
  for (let r = 1000; r <= m.redline; r += 100) best = Math.max(best, s0(r) * r); const base = (m.hp * 5252) / best;
  const na = (1 + [0, .015, .035, .09][lv(p, 'intake')]) * (1 + [0, .03, .055, .08][lv(p, 'exhaust')]) * (1 + [0, .03, .06][lv(p, 'header')]) * (1 + [0, .025, .05][cam]) * (1 + [0, .035, .07][lv(p, 'ecu')]) * (lv(p, 'swap') ? 1.45 : 1);
  const health = .72 + .28 * c.engine, t = lv(p, 'turbo'), sc = lv(p, 'super'), ic = lv(p, 'inter');
  const kit = [0, .55, 1.0, 1.6, 1.5][t], bst = (t ? Math.max(kit, m.boost ? m.boost + kit * .45 : kit) : m.boost) * s.boost;
  const fuelCap = [1.28, 1.75, 4.2][lv(p, 'fuel')], dens = [.78, .88, .96][ic], kBoost = (bar: number) => 1 + bar * dens * .82;
  const stockK = m.boost ? 1 + m.boost * .78 * .82 : 1, scBar = sc && !t ? .5 : 0;
  const raw = (rpm: number, boost: number) => { const v = shape(rpm) * na * health * (kBoost(boost * bst + scBar) / stockK), cap = fuelCap * (1 - .0); return base * Math.min(v, cap); };
  const torque = (rpm: number, boost: number) => rpm < 400 ? 0 : raw(rpm, boost);
  let hp = 0, hr = 0, tq = 0, tr = 0; for (let r = 1200; r <= redline; r += 50) { const T = torque(r, r > 1200 ? boostAt(r) : 0), P = T * r / 5252; if (P > hp) { hp = P; hr = r; } if (T > tq) { tq = T; tr = r; } }
  const boostRpm = redline * [m.boost ? .44 : .4, .36, .46, .6, .47][t];
  function boostAt(r: number) { return bst > 0 ? Math.min(1, Math.max(0, (r - redline * [m.boost ? .3 : .3, .22, .32, .44, .33][t]) / (redline * .16))) : 0; }
  const kg = m.kg * (1 - [0, .04, .09, .15][lv(p, 'weight')]) + (lv(p, 'swap') ? 45 : 0) + [0, 12, 18, 26, 35][t] + (sc ? 25 : 0) + (lv(p, 'brace') === 2 ? 25 : 0) - [0, 6, 9, 14][lv(p, 'exhaust')] - [0, 0, 10][lv(p, 'wheels')] + 75;
  const susp = lv(p, 'susp'), ride = susp >= 2 ? s.ride : [0, -25][susp] ?? 0, front = m.front + (lv(p, 'swap') ? .012 : 0);
  const tg = [m.tire, Math.max(m.tire, .96), 1.06, 1.2][lv(p, 'tires')] + [0, .025, .05][lv(p, 'wheels')], cam2 = susp >= 2 ? s.camber : .5, camLat = 1 - .018 * (cam2 - 2) ** 2, wear = .8 + .2 * c.tires, sp = .93 + .07 * c.susp + [0, .015, .03, .05][susp];
  const mu = tg * camLat * wear * sp, sF = (susp >= 2 ? s.springF : 1) + (lv(p, 'arb') ? s.arbF : 1) * .8, sR = (susp >= 2 ? s.springR : 1) + (lv(p, 'arb') ? s.arbR : 1) * .8;
  const bal = Math.max(-.1, Math.min(.1, (sF - sR) * .055)); // + = more front transfer = understeer
  const drv = m.drive === 'FWD' ? 1 : m.drive === 'RWD' ? 0 : .42, bottom = tq * (hp / m.hp), hold = 1.32 + [0, .8, 2.2][lv(p, 'pistons')] + (lv(p, 'rods') ? .55 : 0) + (['suprema', 'gtx'].includes(m.id) ? .7 : 0); void bottom;
  const stress = Math.max(0, hp / (m.hp * hold) - 1), cl = .02;
  const ratios = lv(p, 'gearbox') === 2 ? [3.1, 2.15, 1.62, 1.28, 1.05, .87] : m.gears, tune = lv(p, 'gearbox') > 0, gears = tune ? ratios.map((g, i) => g * Math.pow(s.spread, ratios.length - 1 - i)) : ratios;
  const low = Math.max(-60, ride), bumpy = Math.max(0, (-low - 45) / 15) * .05 + (sF + sR > 4.6 ? .025 : 0);
  return {
    kg, wb: m.wb, a: m.wb * (1 - front), b: m.wb * front, h: .5 + ride / 1000 * .8 + (m.H - 1.3) * .35, iz: kg * (m.wb * m.wb * .27 + .35), track: m.W - .22, L: m.L, W: m.W,
    torque, idle, redline, peakHp: hp, peakHpRpm: hr, peakTq: tq, peakTqRpm: tr, boostMax: bst + scBar, boostRpm, lag: [.45, .28, .6, 1.25, .7][t] * (lv(p, 'exhaust') >= 2 ? .85 : 1),
    gears, final: m.final * (tune ? s.final : 1), rw: .305 + (m.W > 1.8 ? .015 : 0), shift: ([.42, .3, .2][lv(p, 'clutch')] * (lv(p, 'gearbox') === 2 ? .45 : 1)) * (1.35 - .35 * c.trans), inertia: lv(p, 'flywheel') ? .7 : 1,
    muF: mu * (1 - bal * .8), muR: mu * (1 + bal * .5) * (m.drive === 'RWD' ? 1.035 : 1.02), wetF: [.8, .86, .8, .62][lv(p, 'tires')], stiff: 9.5 + [0, 1, 2.2, 3][susp] + lv(p, 'brace') * .8, rollF: .5 + bal,
    respond: 1 + .1 * susp + .08 * lv(p, 'brace') + (susp >= 2 ? -s.toe * .25 : 0), toeDrag: susp >= 2 ? Math.abs(s.toe) * 60 : 0, brake: [.94, 1.02, 1.12, 1.2][lv(p, 'brakes')] * mu * (1 - Math.max(0, cam2 - 2) * .03), bias: lv(p, 'brakes') >= 2 ? s.bias : .62, bumpy,
    driveF: drv, lock: [.35, .7, .92][lv(p, 'diff')], cdA: m.cd * m.W * m.H * .82 * (1 + ride / 1000 * .9) * (1.06 - .06 * c.body), clA: cl * 10, cool: 1 + [0, .28, .6][lv(p, 'cooling')] + [0, .06, .14][ic], heat: hp / m.hp, stress, eff: .86 * (.93 + .07 * c.trans), drive: m.drive, eng: m.eng,
    reliability: Math.max(5, Math.round(100 * (.35 + .4 * c.engine + .15 * c.trans + .1 * c.susp) - stress * 90)), cond: c,
  };
}
export const steadyBoost = (sp: Spec, rpm: number) => sp.boostMax > 0 ? Math.max(0, Math.min(1, (rpm - sp.boostRpm * .68) / (sp.boostRpm * .36))) : 0;
export function dyno(sp: Spec): { rpm: number; hp: number; tq: number }[] { const o = []; for (let r = 1500; r <= sp.redline; r += 125) { const tq = sp.torque(r, steadyBoost(sp, r)); o.push({ rpm: r, tq, hp: tq * r / 5252 }); } return o; }
export const freshBuild = (model: string): Build => ({ model, parts: {}, setup: { ...STOCK_SETUP }, cond: { engine: 1, trans: 1, susp: 1, body: 1, tires: 1 } });
