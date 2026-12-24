/** Used-car market. Inventory is deterministic per dealer and week, so it rotates with the in-game calendar. */
import { CARS, PAINTS, carById, type Class } from '../data/cars';
import { PARTS, STOCK_SETUP, partById, type PartMap, type Setup } from '../data/parts';
import type { Condition } from '../sim/spec';
import { Rng, seedOf } from './rng';
export interface Look { paint: string; finish: 'gloss' | 'metallic' | 'matte'; wheel: number; rim: string; wing: number; kit: number; hood: number; tint: number; glow: string; stripe: string; plate: string }
export interface OwnedCar { uid: string; model: string; year: number; miles: number; color: string; look: Look; cond: Condition; parts: PartMap; setup: Setup; accidents: number; owners: number; story: string; wins: number; paid: number; from?: string; nick?: string; loaner?: boolean }
export interface Listing { car: OwnedCar; price: number; floor: number; claim: Condition; tag: string; inspected?: boolean; patience: number; hidden: string }
export interface Dealer { id: string; name: string; kind: string; pitch: string; classes: Class[]; size: number; cond: [number, number]; markup: number; max: number; rep: number }
export const DEALERS: Dealer[] = [
  { id: 'budget', name: 'Crown Valley Cash Cars', kind: 'Budget lot', pitch: 'No credit, no problem, no refunds.', classes: ['budget'], size: 9, cond: [.35, .9], markup: 1, max: 9000, rep: 0 },
  { id: 'import', name: 'Euclid Import Exchange', kind: 'Japanese import specialist', pitch: 'Containers land Thursday.', classes: ['import'], size: 8, cond: [.55, .97], markup: 1.06, max: 60000, rep: 0 },
  { id: 'muscle', name: 'Katella Muscle Barn', kind: 'American muscle dealer', pitch: 'If it does not shake, we fix it.', classes: ['muscle'], size: 7, cond: [.45, .95], markup: 1.04, max: 45000, rep: 0 },
  { id: 'euro', name: 'Bison Euro Werks', kind: 'European performance dealer', pitch: 'Full service history, mostly.', classes: ['euro'], size: 6, cond: [.6, .98], markup: 1.12, max: 80000, rep: 0 },
  { id: 'salvage', name: 'Harbor Salvage Auction', kind: 'Salvage auction', pitch: 'Sold as is, where is, if it is.', classes: ['budget', 'import', 'muscle', 'euro'], size: 8, cond: [.08, .5], markup: .62, max: 60000, rep: 0 },
  { id: 'exotic', name: 'Sunset Exotics', kind: 'Exotic dealership', pitch: 'By appointment. You are the appointment.', classes: ['exotic'], size: 5, cond: [.75, .99], markup: 1.1, max: 200000, rep: 6 },
];
export const dealerById = (id: string) => DEALERS.find(d => d.id === id)!;
export const plate = (r: Rng) => `${r.int(1, 8)}${String.fromCharCode(...[0, 0, 0].map(() => 65 + r.int(0, 25)))}${r.int(100, 999)}`;
export const defaultLook = (paint: string, r: Rng): Look => ({ paint, finish: 'metallic', wheel: r.int(0, 2), rim: '#aab0b6', wing: 0, kit: 0, hood: 0, tint: .4, glow: '', stripe: '', plate: plate(r) });
export const partsValue = (p: PartMap) => Object.entries(p).reduce((s, [id, l]) => s + (l ? partById(id).levels.slice(0, l).reduce((q, x) => Math.max(q, x.price), 0) : 0), 0);
export const condAvg = (c: Condition) => c.engine * .38 + c.trans * .18 + c.susp * .16 + c.body * .22 + c.tires * .06;
/** What a car is truly worth. */
export function valueOf(c: Pick<OwnedCar, 'model' | 'miles' | 'cond' | 'parts' | 'accidents'>): number {
  const m = carById(c.model), k = condAvg(c.cond), age = Math.max(.55, 1.18 - c.miles / 330000); return Math.round((m.price * age * (.28 + .86 * k) * (1 - Math.min(.3, c.accidents * .08)) + partsValue(c.parts) * .42) / 10) * 10;
}
const STORIES = ['One owner said it was "mostly highway miles".', 'Traded in by a college student moving to Oregon.', 'Smells faintly of surf wax.', 'Comes with a shoebox of receipts.', 'The radio only gets one station.', 'Repossessed twice, same address.', 'Parked behind a taco shop since spring.', 'Someone loved this once. You can tell.', 'The previous owner cried a little.', 'Has a parking permit from three campuses.'];
export function generate(dealerId: string, period: number, salt = 0): Listing[] {
  const d = dealerById(dealerId), r = new Rng(seedOf(`${dealerId}:${period}:${salt}`)), out: Listing[] = [], pool = CARS.filter(c => c.cls.some(k => d.classes.includes(k)) && c.price <= d.max);
  const seen: Record<string, number> = {};
  for (let i = 0; out.length < d.size && i < 200; i++) {
    let m = r.pick(pool); if (r.next() > m.rare! || (seen[m.id] ?? 0) >= 2) continue; seen[m.id] = (seen[m.id] ?? 0) + 1;
    const roll = r.next(), kind = roll < .06 ? 'barn' : roll < .17 ? 'gem' : roll < .29 ? 'lemon' : roll < .4 ? 'modded' : 'normal', span = () => Math.max(.05, Math.min(1, r.range(...d.cond))), cond: Condition = { engine: span(), trans: span(), susp: span(), body: span(), tires: r.range(.2, .95) };
    let miles = Math.round(r.range(58000, 212000)), parts: PartMap = {}, tag = '', hidden = 'What you see is what you get.', accidents = r.next() < .35 ? r.int(1, 2) : 0, bias = r.range(.9, 1.14);
    if (kind === 'barn') { miles = r.int(9000, 48000); cond.engine = r.range(.5, .8); cond.body = r.range(.2, .45); accidents = 0; tag = 'Barn find'; bias = r.range(.62, .85); hidden = 'Under the dust, the shell is dead straight.'; }
    if (kind === 'gem') { cond.engine = r.range(.86, .98); cond.trans = r.range(.8, .97); bias = r.range(.68, .84); hidden = 'The engine is far healthier than the seller thinks.'; }
    if (kind === 'lemon') { cond.engine = r.range(.12, .36); bias = r.range(1.05, 1.3); hidden = 'Coolant in the oil. The head gasket is going.'; }
    if (kind === 'modded') { for (const p of PARTS) if (!['swap', 'super', 'turbo'].includes(p.id) && r.next() < .3) parts[p.id] = r.int(1, Math.min(2, p.levels.length)); if (r.next() < .25) { parts.turbo = 1; parts.fuel = 1; } tag = 'Modified trade-in'; hidden = 'Real parts, fitted by somebody who read the instructions.'; }
    if (d.id === 'salvage') { accidents = r.int(1, 3); tag = 'Salvage title'; }
    const col = r.pick(PAINTS)[1], car: OwnedCar = { uid: `${dealerId}-${period}-${salt}-${i}`, model: m.id, year: r.int(...m.years), miles, color: col, look: defaultLook(col, r), cond, parts, setup: { ...STOCK_SETUP }, accidents, owners: r.int(1, 6), story: r.pick(STORIES), wins: 0, paid: 0 };
    const truth = valueOf(car); let fair = kind === 'lemon' ? valueOf({ ...car, cond: { ...cond, engine: .75 } }) : kind === 'gem' ? valueOf({ ...car, cond: { ...cond, engine: .6, trans: .6 } }) : truth;
    const price = Math.max(450, Math.round((fair * bias * d.markup * 1.08) / 50) * 50); if (price > d.max) continue;
    const say = (v: number) => Math.min(1, Math.max(.1, Math.round((v + r.range(-.08, .16)) * 10) / 10)), claim: Condition = { engine: kind === 'lemon' ? .8 : kind === 'gem' ? .6 : say(cond.engine), trans: say(cond.trans), susp: say(cond.susp), body: Math.round(cond.body * 10) / 10, tires: Math.round(cond.tires * 10) / 10 };
    if (!tag && price > truth * 1.35) tag = ''; out.push({ car, price, floor: Math.round(price * r.range(.76, .93) / 10) * 10, claim, tag, patience: 3, hidden });
  }
  if (dealerId === 'budget') { // the starter lot always has something a new driver can afford
    out.sort((a, b) => a.price - b.price); if (out[0].price > 2600) { out[0].floor = Math.round(out[0].floor * 2400 / out[0].price); out[0].price = 2400; } if (out.filter(o => o.price <= 7500).length < 5) for (const o of out) if (o.price > 7500) { o.floor = Math.round(o.floor * 7200 / o.price); o.price = 7200; }
  }
  return out.sort((a, b) => a.price - b.price);
}
export type OfferResult = { ok: boolean; price: number; line: string; over?: boolean };
/** Haggling: each low offer costs patience; insulting offers cost it all. */
export function negotiate(l: Listing, offer: number): OfferResult {
  if (l.patience <= 0) return { ok: false, price: l.price, line: 'The price is the price now.', over: true };
  if (offer >= l.price) return { ok: true, price: l.price, line: 'Pleasure doing business.' };
  if (offer >= l.floor) { l.price = offer; l.patience = 0; return { ok: true, price: offer, line: 'You are killing me. Fine, that works.' }; }
  if (offer < l.floor * .72) { l.patience = 0; return { ok: false, price: l.price, line: 'Now you are wasting my time. Full price or walk.', over: true }; }
  l.patience--; const mid = Math.max(l.floor, Math.round((l.price * .55 + Math.max(offer, l.floor) * .45) / 10) * 10); l.price = Math.min(l.price, mid);
  return { ok: false, price: l.price, line: l.patience ? `Cannot do that. I could do $${l.price.toLocaleString()}.` : `Last number: $${l.price.toLocaleString()}.`, over: !l.patience };
}
export const tradeIn = (c: OwnedCar) => c.loaner ? 0 : Math.max(150, Math.round(valueOf(c) * .74 / 10) * 10);
