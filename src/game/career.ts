/** Career rules: money, ownership, races, reputation, crews. No rendering, so it is fully testable. */
import { CREWS } from '../data/crews';
import { carById } from '../data/cars';
import { RIVALS, STAGES, rivalById, type Rival } from '../data/rivals';
import { STOCK_SETUP, partById, type PartMap } from '../data/parts';
import type { Build, Condition } from '../sim/spec';
import { condAvg, defaultLook, partsValue, tradeIn, type Listing, type OwnedCar } from './market';
import { Rng, seedOf } from './rng';
export interface Career {
  v: 1; cash: number; rep: number; cars: OwnedCar[]; active: string | null; garage: number; minute: number; day: number; weather: 'clear' | 'fog' | 'rain'; ngp: number;
  beaten: Record<string, { w: number; l: number; pinked?: boolean }>; met: string[]; rumors: string[]; bosses: string[]; region: Record<string, number>;
  stats: { wins: number; losses: number; streak: number; best: number; pinksWon: number; pinksLost: number; topMph: number; miles: number; earned: number; spent: number };
  found: string[]; market: Record<string, { period: number; sold: string[]; inspected: string[] }>; pos: { strip: number; s: number; d: number } | null; tow: number; crowned?: boolean; intro: number; fuel: Record<string, number>;
}
export const TITLES: [number, string][] = [[0, 'Nobody'], [40, 'Weekend Wrench'], [120, 'Local Runner'], [260, 'Freeway Rookie'], [500, 'Street Contender'], [900, 'Crew Hunter'], [1500, 'Orange County Legend'], [2400, 'Los Angeles Legend'], [3600, 'Midnight Royalty'], [5000, 'Freeway King']];
export const titleIdx = (c: Career) => { if (c.crowned) return 9; let i = 0; TITLES.forEach((t, k) => { if (c.rep >= t[0] && k < 9) i = k; }); return i; };
export const GARAGES: { slots: number; price: number; name: string }[] = [{ slots: 2, price: 0, name: 'Single-car garage' }, { slots: 4, price: 6500, name: 'Two-bay shop' }, { slots: 8, price: 28000, name: 'Warehouse workshop' }, { slots: 16, price: 90000, name: 'Private collection' }];
export const newCareer = (): Career => ({ v: 1, cash: 7500, rep: 0, cars: [], active: null, garage: 0, minute: 19 * 60 + 5, day: 1, weather: 'clear', ngp: 0, beaten: {}, met: [], rumors: ['kelp', 'latefee'], bosses: [], region: {}, stats: { wins: 0, losses: 0, streak: 0, best: 0, pinksWon: 0, pinksLost: 0, topMph: 0, miles: 0, earned: 0, spent: 0 }, found: ['home', 'budget'], market: {}, pos: null, tow: 0, intro: 0, fuel: {} });
export const active = (c: Career) => c.cars.find(k => k.uid === c.active) ?? null;
export const slots = (c: Career) => GARAGES[c.garage].slots;
export const buildOf = (o: OwnedCar): Build => ({ model: o.model, parts: o.parts, setup: o.setup, cond: o.cond });
export type Res = { ok: boolean; msg: string };
const no = (msg: string): Res => ({ ok: false, msg }), yes = (msg: string): Res => ({ ok: true, msg });
const spend = (c: Career, n: number) => { c.cash -= n; c.stats.spent += n; };
export const period = (c: Career) => Math.floor((c.day - 1) / 3);

export function buyCar(c: Career, l: Listing, dealer: string): Res {
  if (c.cash < l.price) return no(`You are $${(l.price - c.cash).toLocaleString()} short.`); if (c.cars.length >= slots(c)) return no('Your garage is full. Sell a car or upgrade the garage.');
  spend(c, l.price); const car = structuredClone(l.car); car.paid = l.price; c.cars = c.cars.filter(k => !k.loaner); c.cars.push(car); c.active = car.uid; const m = (c.market[dealer] ??= { period: period(c), sold: [], inspected: [] }); m.sold.push(l.car.uid); return yes(`The ${carById(car.model).name} is yours.`);
}
export function sellCar(c: Career, uid: string): Res {
  const o = c.cars.find(k => k.uid === uid); if (!o) return no('That car is gone.'); if (o.loaner) return no('That one is a loaner. It goes back when you buy a car.'); if (c.cars.length === 1 && c.cash + tradeIn(o) < 1500) return no('You need wheels. Keep at least one car.');
  const v = tradeIn(o); c.cars = c.cars.filter(k => k !== o); c.cash += v; if (c.active === uid) c.active = c.cars[0]?.uid ?? null; return yes(`Sold for $${v.toLocaleString()}.`);
}
export function buyPart(c: Career, uid: string, id: string, level: number): Res {
  const o = c.cars.find(k => k.uid === uid), p = partById(id); if (!o || !p?.levels[level - 1]) return no('Not available.'); if (o.loaner) return no('You cannot modify the loaner.'); const have = o.parts[id] ?? 0; if (have >= level && id !== 'turbo') return no('Already fitted.'); if (have === level) return no('Already fitted.');
  if (id === 'super' && o.parts.turbo) return no('Remove the turbo first.'); if (id === 'turbo' && o.parts.super) return no('Remove the supercharger first.');
  const cost = p.levels[level - 1].price; if (c.cash < cost) return no(`You are $${(cost - c.cash).toLocaleString()} short.`); const back = have ? Math.round(p.levels[have - 1].price * .35) : 0; spend(c, cost); c.cash += back; o.parts[id] = level; if (id === 'tires') o.cond.tires = 1; return yes(back ? `Fitted. $${back} back for the old part.` : 'Fitted.');
}
export function removePart(c: Career, uid: string, id: string): Res { const o = c.cars.find(k => k.uid === uid), l = o?.parts[id]; if (!o || !l) return no('Nothing to remove.'); const v = Math.round(partById(id).levels[l - 1].price * .35); delete o.parts[id]; c.cash += v; return yes(`Sold for $${v}.`); }
export const repairCost = (o: OwnedCar, k: keyof Condition) => Math.round((1 - o.cond[k]) * (k === 'tires' ? 340 + (o.parts.tires ?? 0) * 260 : Math.max(500, carById(o.model).price * { engine: .3, trans: .18, susp: .12, body: .17, tires: 0 }[k])) / 5) * 5;
export function repair(c: Career, uid: string, k: keyof Condition): Res { const o = c.cars.find(q => q.uid === uid); if (!o) return no('That car is gone.'); const p = repairCost(o, k); if (p <= 0) return no('Nothing to fix.'); if (c.cash < p) return no(`You are $${(p - c.cash).toLocaleString()} short.`); spend(c, p); o.cond[k] = 1; return yes('Good as new.'); }
export function upgradeGarage(c: Career): Res { const g = GARAGES[c.garage + 1]; if (!g) return no('This is as big as it gets.'); if (c.cash < g.price) return no(`You are $${(g.price - c.cash).toLocaleString()} short.`); spend(c, g.price); c.garage++; return yes(`${g.name}: room for ${g.slots} cars.`); }

/* ---- rivals ---- */
export const crewWins = (c: Career, crew: string) => RIVALS.filter(r => r.crew === crew && !r.boss && (c.beaten[r.id]?.w ?? 0) > 0).length;
export const crewOpen = (c: Career, crew: string) => c.bosses.length >= (CREWS.find(k => k.id === crew)?.after ?? 0);
export const isRare = (o: OwnedCar) => (carById(o.model).rare ?? 1) < 1;
export const partCount = (o: OwnedCar) => Object.values(o.parts).filter(Boolean).length;
export const hourIn = (h: number, [a, b]: [number, number]) => a <= b ? h >= a && h < b : h >= a || h < b;
/** May this rival be on the road right now, here, for this player? */
export function eligible(c: Career, r: Rival, region: string, ignorePlace = false): boolean {
  const h = c.minute / 60, car = active(c); if (!hourIn(h, r.hours)) return false; if (r.rain && c.weather !== 'rain') return false; if (r.need === 'rare' && !(car && isRare(car))) return false; if (r.need === 'built' && !(car && partCount(car) >= 10)) return false;
  if (r.ghost && titleIdx(c) < 2) return false;
  if (r.crew) { const k = CREWS.find(q => q.id === r.crew)!; if (!crewOpen(c, r.crew)) return false; if (r.boss && crewWins(c, r.crew) < k.need) return false; if (r.boss && c.bosses.includes(r.id)) return false; if (!ignorePlace && k.regions.length && !k.regions.includes(region)) return false; }
  return ignorePlace || !r.regions || r.regions.includes(region);
}
export function rivalBuild(r: Rival, ngp = 0): Build { const parts: PartMap = { ...STAGES[Math.min(7, r.stage + ngp)], ...r.extra }; const m = carById(r.model); if (m.boost && parts.turbo && parts.turbo < 2) delete parts.turbo; return { model: r.model, parts, setup: { ...STOCK_SETUP, camber: 2, boost: 1 }, cond: { engine: .97, trans: .97, susp: .97, body: .95, tires: .95 } }; }
export type RaceMode = 'spirit' | 'sprint';
export interface Stake { type: 'cash' | 'pink'; amount: number; mode: RaceMode }
export type Reply = { kind: 'accept' | 'decline' | 'counter'; line: string; stake?: Stake };
export const baseStake = (c: Career, r: Rival) => { const n = c.beaten[r.id]?.w ?? 0; return Math.max(60, Math.round(r.cash * (n === 0 ? 1 : n === 1 ? .6 : .35) / 10) * 10); };
/** The rival answers a proposal: accept, refuse, or counter with different stakes. */
export function answer(c: Career, r: Rival, s: Stake, car: OwnedCar | null, rnd = Math.random()): Reply {
  if (!car) return { kind: 'decline', line: 'In what car?' }; if (s.type === 'cash' && c.cash < s.amount) return { kind: 'decline', line: 'Show me the money first.' };
  if (s.type === 'pink') {
    if (car.loaner) return { kind: 'decline', line: 'That is a loaner. You cannot bet what you do not own.' }; if (c.cars.length >= slots(c)) return { kind: 'decline', line: 'You have nowhere to park mine. Clear a spot first.' }; if (r.pink === 'no' || c.beaten[r.id]?.pinked) return { kind: 'counter', line: 'I am not betting my car. Cash.', stake: { ...s, type: 'cash', amount: baseStake(c, r) } };
    const mine = carById(r.model).price + partsValue(STAGES[r.stage]) * .4, yours = carById(car.model).price * (.3 + .7 * condAvg(car.cond)) + partsValue(car.parts) * .4; if (yours < mine * .42 && r.pink !== 'always') return { kind: 'counter', line: `For that? No. Put up $${(baseStake(c, r) * 2).toLocaleString()} instead.`, stake: { ...s, type: 'cash', amount: baseStake(c, r) * 2 } };
    return { kind: 'accept', line: 'Pinks it is. Sign the back.', stake: s };
  }
  const b = baseStake(c, r); if (r.pink === 'always' && s.type === 'cash') return { kind: 'accept', line: 'Money, then. This time.', stake: s }; if (s.amount > b * 2.01) return { kind: 'counter', line: `Too rich. $${(b * 2).toLocaleString()} tops.`, stake: { ...s, amount: b * 2 } }; if (s.amount < b * .5 && rnd < .5) return { kind: 'counter', line: `Not worth the gas. $${b.toLocaleString()}.`, stake: { ...s, amount: b } };
  if (rnd > .9 && s.mode === 'sprint') return { kind: 'counter', line: 'No finish line. We go until somebody breaks.', stake: { ...s, mode: 'spirit' } }; return { kind: 'accept', line: r.hello, stake: s };
}
export interface Outcome { won: boolean; cash: number; rep: number; line: string; gained?: OwnedCar; lost?: OwnedCar; loaner?: OwnedCar; boss?: boolean; crowned?: boolean; title?: string; unlocked: string[] }
export const loanerCar = (): OwnedCar => { const r = new Rng(77); return { uid: `loaner-${Date.now()}`, model: 'camellia', year: 1993, miles: 214000, color: '#b7a98c', look: defaultLook('#b7a98c', r), cond: { engine: .7, trans: .7, susp: .6, body: .5, tires: .7 }, parts: {}, setup: { ...STOCK_SETUP }, accidents: 2, owners: 7, story: 'Crown Valley Cash Cars keeps this one for people having a bad week.', wins: 0, paid: 0, loaner: true }; };
export function settle(c: Career, r: Rival, st: Stake, won: boolean, region: string): Outcome {
  const before = titleIdx(c), b = (c.beaten[r.id] ??= { w: 0, l: 0 }), first = b.w === 0, o: Outcome = { won, cash: 0, rep: 0, line: won ? r.lose : r.win, unlocked: [] }, s = c.stats, car = active(c);
  if (!c.met.includes(r.id)) c.met.push(r.id);
  if (won) {
    b.w++; s.wins++; s.streak++; s.best = Math.max(s.best, s.streak); if (car) car.wins++;
    o.rep = Math.round((r.boss ? 140 : r.ghost ? 110 : 18) * (.6 + r.skill) * (first ? 1 : .3) * (1 + Math.min(.5, s.streak * .05))); c.region[region] = (c.region[region] ?? 0) + o.rep;
    if (st.type === 'cash') { o.cash = st.amount; } else {
      const rb = rivalBuild(r, c.ngp), rng = new Rng(seedOf(r.id)), look = defaultLook(r.color, rng); look.wing = r.wing ?? 0; look.plate = r.name.replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(0, 7); o.gained = { uid: `pink-${r.id}-${s.wins}`, model: r.model, year: carById(r.model).years[1], miles: rng.int(40000, 120000), color: r.color, look, cond: { ...rb.cond }, parts: { ...rb.parts }, setup: { ...rb.setup }, accidents: 0, owners: 2, story: `Won from ${r.name}.`, wins: 0, paid: 0, from: r.id }; c.cars.push(o.gained); b.pinked = true; s.pinksWon++; }
    if (r.boss && !c.bosses.includes(r.id)) { c.bosses.push(r.id); o.boss = true; if (st.type === 'pink') o.cash += Math.round(r.cash * .4); if (r.id === 'crown') { c.crowned = true; o.crowned = true; } for (const k of CREWS) if (k.after === c.bosses.length) o.unlocked.push(k.name); }
    c.cash += o.cash; s.earned += o.cash; const pool = RIVALS.filter(q => !c.rumors.includes(q.id) && (q.crew === r.crew || q.ghost || !q.crew)); if (pool.length) c.rumors.push(pool[Math.floor(seedOf(r.id + s.wins) % pool.length)].id);
  } else {
    b.l++; s.losses++; s.streak = 0; o.rep = -Math.min(c.rep, Math.round(4 + r.skill * 4));
    if (st.type === 'cash') { const p = Math.min(c.cash, st.amount); o.cash = -p; c.cash -= p; }
    else if (car) { o.lost = car; c.cars = c.cars.filter(k => k !== car); s.pinksLost++; c.active = c.cars[0]?.uid ?? null; if (!c.cars.length) { o.loaner = loanerCar(); c.cars.push(o.loaner); c.active = o.loaner.uid; } }
  }
  c.rep = Math.max(0, c.rep + o.rep); const after = titleIdx(c); if (after > before) o.title = TITLES[after][1]; return o;
}
/** New Game Plus: keep up to three cars, start again against stronger builds. */
export function newGamePlus(c: Career, keep: string[]): Career { const n = newCareer(); n.ngp = c.ngp + 1; n.garage = Math.max(1, c.garage); n.cars = c.cars.filter(k => keep.includes(k.uid)).slice(0, 3); n.active = n.cars[0]?.uid ?? null; n.stats = { ...n.stats, topMph: c.stats.topMph, miles: c.stats.miles }; return n; }
export const revealed = (c: Career, id: string) => c.met.includes(id) || c.rumors.includes(id);
export { rivalById };
