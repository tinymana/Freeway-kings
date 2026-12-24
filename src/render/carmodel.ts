/** Procedural full-size car models: lofted from each model's real length, width, height and wheelbase. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Body, CarModel } from '../data/cars';
import type { Look } from '../game/market';

interface Prof { nose: number; hood: number; cowl: number; rf: number; rr: number; deckT: number; deck: number; tail: number; belt: number; roofW: number; taperF: number; taperR: number; cp: number; bulge: number; clear: number; crown: number; rake: number; rearRake: number; doors: number; soft?: boolean; box?: boolean; bed?: boolean }
const P: Record<Exclude<Body, 'semi'>, Prof> = {
  hatch: { nose: .66, hood: .9, cowl: .27, rf: .42, rr: .8, deckT: .965, deck: .95, tail: .93, belt: .9, roofW: .74, taperF: .83, taperR: .9, cp: .76, bulge: .018, clear: .2, crown: .045, rake: .25, rearRake: .08, doors: 2 },
  coupe: { nose: .64, hood: .9, cowl: .29, rf: .44, rr: .68, deckT: .85, deck: .95, tail: .93, belt: .9, roofW: .72, taperF: .8, taperR: .86, cp: .69, bulge: .022, clear: .19, crown: .05, rake: .3, rearRake: .14, doors: 2 },
  fastback: { nose: .6, hood: .87, cowl: .31, rf: .46, rr: .62, deckT: .93, deck: .92, tail: .89, belt: .87, roofW: .68, taperF: .79, taperR: .84, cp: .7, bulge: .03, clear: .17, crown: .055, rake: .36, rearRake: .14, doors: 2 },
  roadster: { nose: .58, hood: .84, cowl: .36, rf: .47, rr: .6, deckT: .7, deck: .87, tail: .8, belt: .84, roofW: .7, taperF: .76, taperR: .78, cp: .6, bulge: .03, clear: .17, crown: .05, rake: .34, rearRake: .2, doors: 2, soft: true },
  sedan: { nose: .68, hood: .94, cowl: .28, rf: .42, rr: .7, deckT: .84, deck: 1.0, tail: .98, belt: .94, roofW: .76, taperF: .84, taperR: .88, cp: .76, bulge: .014, clear: .2, crown: .04, rake: .22, rearRake: .1, doors: 4 },
  notch: { nose: .7, hood: .92, cowl: .32, rf: .45, rr: .66, deckT: .79, deck: .97, tail: .95, belt: .92, roofW: .74, taperF: .88, taperR: .93, cp: .69, bulge: .008, clear: .2, crown: .03, rake: .2, rearRake: .08, doors: 2 },
  muscle: { nose: .78, hood: .92, cowl: .37, rf: .48, rr: .64, deckT: .84, deck: .97, tail: .92, belt: .91, roofW: .69, taperF: .9, taperR: .86, cp: .67, bulge: .035, clear: .21, crown: .05, rake: -.12, rearRake: -.06, doors: 2 },
  wedge: { nose: .5, hood: .8, cowl: .29, rf: .45, rr: .57, deckT: .8, deck: .9, tail: .87, belt: .82, roofW: .62, taperF: .78, taperR: .93, cp: .6, bulge: .035, clear: .13, crown: .04, rake: .42, rearRake: .1, doors: 2 },
  rear: { nose: .58, hood: .84, cowl: .3, rf: .42, rr: .6, deckT: .87, deck: .84, tail: .7, belt: .88, roofW: .66, taperF: .74, taperR: .82, cp: .72, bulge: .045, clear: .16, crown: .07, rake: .4, rearRake: .3, doors: 2 },
  suv: { nose: .9, hood: 1.12, cowl: .25, rf: .36, rr: .93, deckT: .985, deck: 1.1, tail: 1.08, belt: 1.12, roofW: .84, taperF: .9, taperR: .94, cp: .82, bulge: .01, clear: .28, crown: .03, rake: .1, rearRake: .06, doors: 4 },
  pickup: { nose: .92, hood: 1.12, cowl: .27, rf: .37, rr: .55, deckT: .575, deck: 1.1, tail: 1.1, belt: 1.12, roofW: .8, taperF: .92, taperR: .98, cp: .54, bulge: .006, clear: .3, crown: .02, rake: .08, rearRake: 0, doors: 2, bed: true },
  van: { nose: .95, hood: 1.18, cowl: .13, rf: .27, rr: .95, deckT: .99, deck: 1.2, tail: 1.18, belt: 1.18, roofW: .88, taperF: .88, taperR: .97, cp: .42, bulge: .006, clear: .24, crown: .03, rake: .16, rearRake: .03, doors: 4, box: true },
};
export type MatKey = 'paint' | 'glass' | 'black' | 'chrome' | 'head' | 'tail' | 'amber' | 'accent' | 'roof' | 'plate' | 'interior';
export interface PartGeo { key: MatKey; geo: THREE.BufferGeometry }
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const sm = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

function grid(rows: THREE.Vector3[][], flip = false): THREE.BufferGeometry {
  const n = rows.length, m = rows[0].length, p = new Float32Array(n * m * 3), uv = new Float32Array(n * m * 2), idx: number[] = [];
  rows.forEach((r, i) => r.forEach((v, j) => { p.set([v.x, v.y, v.z], (i * m + j) * 3); uv.set([j / (m - 1), i / (n - 1)], (i * m + j) * 2); }));
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j, b = a + 1, c = a + m, d = c + 1; idx.push(a, c, b, b, c, d); }
  void flip;
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  // every panel faces away from the cabin: flip the winding when the average normal points inward
  let dot = 0; const nn = g.attributes.normal; for (let i = 0; i < nn.count; i++) dot += nn.getX(i) * p[i * 3] + nn.getY(i) * (p[i * 3 + 1] - .45) + nn.getZ(i) * p[i * 3 + 2] * .3;
  if (dot < 0) { for (let i = 0; i < idx.length; i += 3) { const t = idx[i]; idx[i] = idx[i + 1]; idx[i + 1] = t; } g.setIndex(idx); g.computeVertexNormals(); } return g;
}
const box = (w: number, h: number, l: number, x: number, y: number, z: number, rx = 0, ry = 0) => { const g = new THREE.BoxGeometry(w, h, l); if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); g.translate(x, y, z); return g; };
const cyl = (r: number, l: number, x: number, y: number, z: number, seg = 20, rx = Math.PI / 2) => { const g = new THREE.CylinderGeometry(r, r, l, seg); if (rx) g.rotateX(rx); g.translate(x, y, z); return g; };
export const TIRE_R = 0.315;

export interface CarOpts { detail: number; look?: Look; lights?: CarModel['lights']; tails?: CarModel['tails'] }
export type Dims = Pick<CarModel, 'body' | 'L' | 'W' | 'H' | 'wb'>;
export function buildCar(d: Dims, o: CarOpts): PartGeo[] {
  if (d.body === 'semi') return semi();
  const p = P[d.body], out: PartGeo[] = [], add = (key: MatKey, geo: THREE.BufferGeometry) => out.push({ key, geo: geo.index ? geo : geo }), hi = o.detail > 0, look = o.look, kit = look?.kit ?? 0, wide = kit === 2 ? .055 : 0;
  const L = d.L, W = d.W / 2, H = d.H, z0 = -L / 2, overF = (L - d.wb) * (d.body === 'rear' ? .52 : d.body === 'wedge' ? .56 : .47), zF = z0 + overF, zR = zF + d.wb, ar = TIRE_R + (d.body === 'suv' || d.body === 'pickup' ? .1 : .05), ay = TIRE_R, cz = (zF + zR) / 2;
  const tz = (t: number) => z0 + t * L - cz, F = zF - cz, R = zR - cz; const hs = H / ({ suv: 1.78, pickup: 1.8, van: 1.95 } as Record<string, number>)[d.body]! || 1; const yk = isFinite(hs) ? hs : H / 1.33 * .25 + .75;
  const nose = p.nose * yk, hood = p.hood * yk, belt = p.belt * yk, deck = p.deck * yk, tail = p.tail * yk;
  const top = (t: number) => t < p.cowl ? nose + (hood - nose) * Math.pow(sm(-.12, p.cowl * 1.15, t), .8) / Math.pow(sm(-.12, p.cowl * 1.15, p.cowl), .8) : t < p.deckT ? belt + (hood - belt) * (1 - sm(p.cowl, p.cowl + .08, t)) + (deck - belt) * sm(p.deckT - .12, p.deckT, t) : deck + (tail - deck) * sm(p.deckT, 1, t);
  const flare = (z: number) => Math.max(0, 1 - Math.abs(z - F) / (ar * 1.7)) ** .7 * (p.bulge + wide * .9) + Math.max(0, 1 - Math.abs(z - R) / (ar * 1.8)) ** .7 * (p.bulge * 1.15 + wide * 1.1);
  const wid = (t: number) => { const a = p.taperF + (1 - p.taperF) * Math.pow(sm(-.02, .2, t), .6), b = p.taperR + (1 - p.taperR) * Math.pow(1 - sm(.82, 1.02, t), .6); return (W - p.bulge * .6) * a * b * (1 - (t < .012 ? .035 : 0) - (t > .988 ? .03 : 0)); };
  const arch = (z: number) => { let y = 0; for (const c of [F, R]) { const q = z - c; if (Math.abs(q) < ar) y = Math.max(y, ay + Math.sqrt(ar * ar - q * q)); } return y; };
  const ts: number[] = [0, .006, .02, .045]; const N = hi ? 34 : 16; for (let i = 1; i < N; i++) ts.push(.045 + (.91 * i) / N); ts.push(.955, .98, .994, 1);
  for (const c of [F, R]) for (let k = 0; k <= (hi ? 14 : 8); k++) { const q = c + ar * .9995 * Math.cos(Math.PI * k / (hi ? 14 : 8)); ts.push((q + cz - z0) / L); } for (const c of [F, R]) for (const e of [-1, 1]) ts.push((c + e * (ar + .006) + cz - z0) / L);
  ts.sort((a, b) => a - b); const S = ts.filter((t, i) => i === 0 || t - ts[i - 1] > .0008), clear = p.clear * (kit ? .8 : 1);
  const prof = (t: number): [number, number][] => { const z = tz(t), w = wid(t) + flare(z), y1 = top(t), yb = clear + .05 * (1 - sm(0, .06, t)) + .1 * sm(.9, 1, t), a = arch(z), up = (y: number) => Math.max(y, a), h = y1 - yb; return [[w * .93, up(yb)], [w * .985, up(yb + h * .13)], [w, up(yb + h * .42)], [w * .992, up(yb + h * .66)], [w * .972, Math.max(a + .01, y1 - h * .14)], [w * .945, Math.max(a + .015, y1 - h * .055)], [w * .885, Math.max(a + .018, y1 - h * .008)], [w * .6, Math.max(a + .02, y1 + p.crown * .62)], [w * .3, Math.max(a + .022, y1 + p.crown * .92)], [0, Math.max(a + .022, y1 + p.crown)]]; };
  const shear = (t: number, y: number) => p.rake * Math.max(0, y - .46) * (1 - sm(0, .11, t)) + .1 * Math.max(0, .36 - y) * (1 - sm(0, .08, t)) - p.rearRake * Math.max(0, y - .55) * sm(.9, 1, t) - .25 * Math.max(0, .42 - y) * sm(.92, 1, t);
  const pt = (t: number, [x, y]: [number, number], sg = 1, off = 0) => V((x + off) * sg, y, tz(t) + shear(t, y));
  const rows = S.map(t => { const q = prof(t); return [...q.map(k => pt(t, k)), ...q.slice(0, -1).reverse().map(k => pt(t, k, -1))]; });
  add('paint', grid(rows));
  for (const t of [0, 1]) { const q = prof(t).map(k => k), rr = q.map(k => [-1, -.5, 0, .5, 1].map(f => { const v = pt(t, k); return V(v.x * f, v.y, v.z - (t ? -1 : 1) * .035 * (1 - f * f)); })); add('paint', grid(rr, t === 1)); }
  add('black', box(W * 1.6, .1, L * .84, 0, clear + .06, 0)); // floor
  for (const c of [F, R]) add('black', box(W * 1.7, ar + .12, ar * 2.1, 0, ay + ar * .42, c)); // wheel wells
  // point on the body surface for overlay details
  const side = (t: number, f: number, sg: number, off = .003) => { const q = prof(t), k = Math.min(q.length - 1.001, Math.max(0, f)), i = Math.floor(k), g = k - i; return pt(t, [q[i][0] + (q[i + 1][0] - q[i][0]) * g, q[i][1] + (q[i + 1][1] - q[i][1]) * g + (f > 5 ? off : 0)], sg, f > 5 ? 0 : off); };
  const ribbon = (key: MatKey, a: (u: number) => THREE.Vector3, b: (u: number) => THREE.Vector3, n: number) => { const g = grid(Array.from({ length: n + 1 }, (_, i) => [a(i / n), b(i / n)])); g.setIndex([...Array.from(g.index!.array), ...Array.from(g.index!.array).reverse()]); add(key, g); };
  // greenhouse
  if (true) {
    const zc = p.cowl - .012, wt = (t: number) => wid(t) * .925, ez = [zc, p.rf, (p.rf + p.rr) / 2, p.rr, p.deckT + .008], roofY = H - .012; const edgeY = (t: number) => t <= p.rf ? top(zc) - .02 + (roofY - top(zc) - .02) * Math.pow((t - zc) / (p.rf - zc), .92) : t <= p.rr ? roofY + .018 * Math.sin(((t - p.rf) / (p.rr - p.rf)) * Math.PI) - .02 * sm(p.rr - .08, p.rr, t) : (roofY - .02) + (top(p.deckT) - .015 - roofY + .02) * Math.pow((t - p.rr) / (ez[4] - p.rr), 1.12);
    const xw = (t: number, y: number) => { const b = top(t) - .02, f = Math.max(0, Math.min(1, (y - b) / Math.max(.05, roofY - b))); return wt(t) * (1 - (1 - p.roofW / .925) * (f * .82 + f * f * .18)); };
    const us: number[] = []; for (let i = 0; i <= (hi ? 10 : 4); i++) us.push(zc + (p.rf - zc) * i / (hi ? 10 : 4)); for (let i = 1; i <= (hi ? 8 : 3); i++) us.push(p.rf + (p.rr - p.rf) * i / (hi ? 8 : 3)); for (let i = 1; i <= (hi ? 10 : 4); i++) us.push(p.rr + (ez[4] - p.rr) * i / (hi ? 10 : 4));
    const bow = (t: number, f: number) => (t <= p.rf ? -.09 * (1 - (t - zc) / (p.rf - zc) * .45) : t >= p.rr ? .06 : -.05 + .11 * ((t - p.rf) / (p.rr - p.rf))) * (1 - f * f);
    const topPt = (t: number, f: number, off = 0) => { const y = edgeY(t); return V(xw(t, y) * f, y + .035 * (1 - f * f) + off, tz(t) + bow(t, f)); }, sidePt = (t: number, f: number, sg: number, off = 0) => { const b = top(t) - .02, y = b + (edgeY(t) - b) * f; return V((xw(t, y) + .012 * Math.sin(f * Math.PI) + off) * sg, y, tz(t)); };
    const fs = [-1, -.75, -.4, 0, .4, .75, 1], sv = [0, .33, .66, 1]; const gm: MatKey = p.soft ? 'interior' : 'glass';
    const glassTo = us.filter(t => !p.box || t <= p.cp + .001); void glassTo;
    add(gm, grid(us.map(t => fs.map(f => topPt(t, f))), true)); for (const sg of [1, -1]) add('glass', grid(us.map(t => sv.map(f => sidePt(t, f, sg))), sg < 0));
    if (p.soft) { add('glass', grid(us.filter(t => t <= p.rf + .001).map(t => fs.map(f => topPt(t, f * .96, .004))), true)); }
    const paint: MatKey = p.soft ? 'interior' : 'roof', seg = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
    add(paint, grid(seg(p.rf + .006, p.rr - .004, hi ? 8 : 3).map(t => fs.map(f => topPt(t, f * 1.004, .005))), true));
    for (const sg of [1, -1]) {
      const pw = .052 / (W * .7); add(paint, grid(us.map(t => [topPt(t, sg * 1.004, .004), topPt(t, sg * (1 - pw * (t > p.rr ? 2.2 : 1)), .006)]), sg > 0)); add(paint, grid(us.map(t => [sidePt(t, 1.004, sg, .004), sidePt(t, Math.max(.0, 1 - .05 / Math.max(.06, edgeY(t) - top(t) + .02)), sg, .005)]), sg > 0));
      const cs = seg(p.cp, ez[4], hi ? 8 : 4); add(paint, grid(cs.map((t, i) => [0, .33, .66, 1].map(f => sidePt(t + (1 - f) * (i === 0 ? .025 : 0), f, sg, .006))), sg < 0));
      for (const bp of p.doors === 4 ? [(p.cowl + p.cp) / 2 + .06] : [p.box ? .3 : p.cp - .045]) add('black', grid(seg(bp - .008, bp + .008, 1).map(t => sv.map(f => sidePt(t, f, sg, .004))), sg < 0));
      if (hi) { ribbon('black', u => sidePt(p.cowl + (p.cp - p.cowl) * u, .0, sg, .008), u => sidePt(p.cowl + (p.cp - p.cowl) * u, .05, sg, .008), 10);
        // doors, handles, mirrors, skirts
        const da = p.cowl + .045, db = p.doors === 4 ? (p.cowl + p.cp) / 2 + .055 : Math.min(p.cp - .02, (R - ar + cz - z0) / L + .01), dc = p.doors === 4 ? Math.min(p.cp, (R - ar * .3 + cz - z0) / L) : 0;
        for (const t of [da, db, dc].filter(Boolean)) ribbon('black', u => side(t, .3 + u * 5.4, sg), u => side(t + .0022, .3 + u * 5.4, sg), 14); ribbon('black', u => side(da + (Math.max(db, dc) - da) * u, .3, sg), u => side(da + (Math.max(db, dc) - da) * u, .36, sg), 16);
        for (const t of [db - .035, dc ? dc - .035 : 0].filter(Boolean)) { const v = side(t, 3.75, sg, .012); add('black', box(.025, .03, .15, v.x, v.y, v.z)); }
        const mv = sidePt(p.cowl + .055, .08, sg, .1); add('paint', box(.2, .115, .1, mv.x, mv.y + .07, mv.z)); add('black', box(.17, .09, .012, mv.x, mv.y + .07, mv.z + .052)); add('black', box(.12, .03, .05, mv.x - sg * .09, mv.y, mv.z));
        const sk = side(.5, .2, sg); add(kit ? 'paint' : 'black', box(.05, .09 + kit * .02, d.wb - ar * 2.2, sk.x, sk.y - .03, 0));
        for (const c of [F, R]) { const arcs = 14; ribbon('black', u => { const a = Math.PI * u, z = c - Math.cos(a) * (ar - .002); const t = (z + cz - z0) / L; const x = wid(t) + flare(z) + .004; return V(x * sg, ay + Math.sin(a) * (ar - .002), z); }, u => { const a = Math.PI * u, z = c - Math.cos(a) * (ar + .018); const t = (z + cz - z0) / L; return V((wid(t) + flare(z) + .004) * sg, ay + Math.sin(a) * (ar + .018), z); }, arcs); }
      }
    }
    if (hi && look?.stripe) for (const x of [-1, 1]) { const g = (t: number, e: number) => { const q = side(t, 9, 1, .004); return V(x * (.1 + e * .22), q.y - .002 - (x * .2) ** 2 * p.crown, q.z); }; ribbon('accent', u => g(.02 + (p.cowl - .035) * u, 0), u => g(.02 + (p.cowl - .035) * u, 1), 12); ribbon('accent', u => topPt(p.rf + .01 + (p.rr - p.rf - .02) * u, x * .1 / (W * .7), .01), u => topPt(p.rf + .01 + (p.rr - p.rf - .02) * u, x * .32 / (W * .7), .01), 8); ribbon('accent', u => g(p.deckT + .02 + (.97 - p.deckT) * u, 0), u => g(p.deckT + .02 + (.97 - p.deckT) * u, 1), 4); }
    if (hi) { const hx = (t: number, x: number) => { const q = side(t, 7, 1, .003); return V(x, q.y + .004, q.z); }; for (const x of [-1, 1]) { const w = (t: number) => (wid(t) * .8) * x; ribbon('black', u => { const t = .03 + (p.cowl - .05) * u; return V(w(t), top(t) + p.crown * .28 + .004, tz(t) + shear(t, top(t))); }, u => { const t = .03 + (p.cowl - .05) * u; return V(w(t) + .007 * x, top(t) + p.crown * .27 + .004, tz(t) + shear(t, top(t))); }, 12); } void hx; if (look?.hood) { const t = p.cowl * .55, y = top(t) + p.crown; add(look.hood === 2 ? 'black' : 'paint', box(.5, .06, .55, 0, y + .015, tz(t), .04)); add('black', box(.42, .035, .02, 0, y + .02, tz(t) - .28)); } if (p.bed) add('black', box(W * 1.7, .03, L * .36, 0, top(.8) + .03, tz(.79))); }
  }
  // front fascia
  const fy = nose, fz = (y: number) => tz(0) + shear(0, y) - .036, lx = wid(0) * .72, li = o.lights ?? 'square';
  add('black', box(wid(0) * 1.15, kit ? .17 : .12, .05, 0, clear + .17, fz(clear + .17) + .012)); if (d.body !== 'wedge' && d.body !== 'roadster' && li !== 'pop') add('black', box(wid(0) * .8, fy * .11, .04, 0, fy * .86, fz(fy * .86) + .012));
  const lamp = (x: number, w: number, h: number, y: number) => { add('chrome', box(w + .03, h + .03, .05, x, y, fz(y) + .036)); add('head', box(w, h, .05, x, y, fz(y) + .03)); };
  for (const sg of [1, -1]) {
    if (li === 'square') lamp(sg * lx, .33, .125, fy * .87); else if (li === 'slim') lamp(sg * lx, .4, .085, fy * .9);
    else if (li === 'round') { const y = d.body === 'rear' ? fy + .05 : fy * .87; add('chrome', cyl(.115, .1, sg * lx, y, fz(y) + (d.body === 'rear' ? .12 : .05))); add('head', cyl(.095, .1, sg * lx, y, fz(y) + (d.body === 'rear' ? .108 : .038))); }
    else if (li === 'quad') for (const k of [0, 1]) { const y = fy * .86, x = sg * (lx + .08 - k * .2); add('chrome', cyl(.088, .07, x, y, fz(y) + .036)); add('head', cyl(.073, .07, x, y, fz(y) + .026)); }
    else { const t = .055, y = top(t) + .055; add('paint', box(.3, .13, .2, sg * lx * .93, y, tz(t) + shear(t, y) + .03, .06)); add('head', box(.25, .095, .02, sg * lx * .93, y, tz(t) + shear(t, y) - .075, .06)); }
    add('amber', box(.16, .045, .03, sg * lx, clear + .3, fz(clear + .3) + .022));
  }
  if (hi && kit) add('black', box(wid(0) * 1.9, .025, .2, 0, clear + .02, tz(0) + .06));
  // rear fascia
  const ty = tail, bz = (y: number) => tz(1) + shear(1, y) + .036, rx = wid(1) * .7, tl = o.tails ?? 'block';
  if (tl === 'bar') { add('black', box(rx * 2.5, .13, .04, 0, ty * .87, bz(ty * .87) - .02)); for (const s of [1, -1]) add('tail', box(rx * .72, .09, .04, s * rx * .82, ty * .87, bz(ty * .87) - .008)); add('tail', box(rx * .7, .022, .04, 0, ty * .87, bz(ty * .87) - .008)); }
  else for (const s of [1, -1]) { if (tl === 'round2' || tl === 'round3') { const n = tl === 'round2' ? 2 : 3, r = n === 2 ? .078 : .062; add('black', box(n * r * 2.5, r * 2.7, .03, s * (rx + .05 - (n - 1) * r * 1.15), ty * .86, bz(ty * .86) - .022)); for (let k = 0; k < n; k++) { const x = s * (rx + .05 - k * r * 2.3); add('tail', cyl(r, .05, x, ty * .86, bz(ty * .86) - .015)); if (hi) add('black', cyl(r * .42, .054, x, ty * .86, bz(ty * .86) - .015)); } } else if (tl === 'tall') add('tail', box(.12, .42, .05, s * wid(1) * .88, ty * .95, bz(ty * .8) - .02)); else { add('black', box(.4, .16, .03, s * rx, ty * .86, bz(ty * .86) - .022)); add('tail', box(.36, .125, .04, s * rx, ty * .86, bz(ty * .86) - .012)); } }
  if (hi) { add('black', box(wid(1) * 1.5, .1, .04, 0, clear + .16, bz(clear + .16) - .01)); const pg = new THREE.PlaneGeometry(.31, .155); pg.translate(0, ty * .62, bz(ty * .62) + .006); add('plate', pg); const ex = d.body === 'muscle' || d.body === 'sedan' || d.body === 'wedge' ? [1, -1] : [1]; for (const s of ex) { add('chrome', cyl(.048, .16, s * W * .55, clear + .09, tz(1) - .05)); add('black', cyl(.038, .162, s * W * .55, clear + .09, tz(1) - .046)); } }
  const wing = look?.wing ?? 0;
  if (wing) { const y = top(.95) + p.crown * .5, z = tz(.955); if (wing === 1) { add('paint', box(W * 1.55, .035, .17, 0, y + .15, z, -.1)); for (const s of [1, -1]) add('paint', box(.06, .16, .13, s * W * .72, y + .07, z)); } else { add('black', box(W * 1.75, .03, .27, 0, y + .33, z - .02, -.14)); for (const s of [1, -1]) { add('black', box(.03, .34, .14, s * W * .5, y + .16, z)); add('black', box(.015, .17, .3, s * W * .875, y + .33, z - .02)); } } }
  return out;
}
/** Wheel built around the X axis, outboard face towards +X. */
export function buildWheel(style: number, w = .2, detail = 1): PartGeo[] {
  const r = TIRE_R, rim = r * .72, seg = detail ? 32 : 14, lathe = (pts: [number, number][]) => { const g = new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a, b)), seg); g.rotateZ(-Math.PI / 2); return g; };
  const o: PartGeo[] = [{ key: 'black', geo: lathe([[rim, -w / 2], [r * .95, -w / 2], [r, -w * .36], [r, w * .36], [r * .95, w / 2], [rim, w / 2]]) }, { key: 'chrome', geo: lathe([[rim * .3, -w * .1], [rim * .86, -w * .05], [rim * .93, w * .4], [rim * 1.01, w * .5]]) }];
  if (!detail) { o.push({ key: 'chrome', geo: cyl(rim * .85, .02, 0, 0, 0, 10, 0).rotateZ(Math.PI / 2).translate(w * .3, 0, 0) }); return o; }
  o.push({ key: 'interior', geo: cyl(rim * .82, .02, 0, 0, 0, 24, 0).rotateZ(Math.PI / 2).translate(-w * .02, 0, 0) });
  const n = [5, 6, 10, 8][style] ?? 5, tw = [.075, .05, .024, .04][style] ?? .06; for (let i = 0; i < n; i++) { const g = new THREE.BoxGeometry(.03, rim * .86, tw); g.translate(0, rim * .5, 0); const a = g.attributes.position; for (let k = 0; k < a.count; k++) { const f = a.getY(k) / rim; a.setX(k, a.getX(k) + w * (.4 - .18 * (1 - f))); if (style === 0 && f < .3) a.setZ(k, a.getZ(k) * .7); } g.rotateX((i / n) * Math.PI * 2); g.computeVertexNormals(); o.push({ key: 'accent', geo: g }); }
  o.push({ key: 'accent', geo: cyl(rim * .19, .05, 0, 0, 0, 16, 0).rotateZ(Math.PI / 2).translate(w * .22, 0, 0) }); return o;
}
function semi(): PartGeo[] {
  const o: PartGeo[] = [], a = (key: MatKey, g: THREE.BufferGeometry) => o.push({ key, geo: g });
  a('roof', box(2.55, 2.75, 14.2, 0, 2.62, 2.6)); a('black', box(2.3, .25, 13.8, 0, 1.12, 2.6)); a('paint', box(2.4, 1.5, 2, 0, 2.2, -6.3)); a('paint', box(2.3, 1.1, 1.3, 0, 3.4, -6)); a('paint', box(1.7, 1.15, 1.9, 0, 1.55, -8.0)); a('glass', box(2.25, .75, .06, 0, 2.55, -7.33, -.12)); a('chrome', box(1.3, .9, .06, 0, 1.45, -8.98)); a('chrome', box(2.4, .32, .25, 0, .65, -9)); a('black', box(1.1, .5, 8.5, 0, .85, -4.6));
  for (const s of [1, -1]) { a('head', box(.3, .2, .05, s * .95, 1.15, -9)); a('tail', box(.35, .14, .05, s * .95, 1.12, 9.72)); a('chrome', cyl(.09, 3, s * 1.2, 2.6, -5.0, 10, 0)); for (const z of [-8, -5.3, -4.0, 7.2, 8.5]) a('black', cyl(.5, .35, 0, 0, 0, 14, 0).rotateZ(Math.PI / 2).translate(s * 1.03, .5, z)); for (let i = 0; i < 6; i++) a('amber', box(.03, .06, .12, s * 1.29, 1.3, -4 + i * 2.6)); }
  return o;
}
export function mergeByKey(parts: PartGeo[]): Map<MatKey, THREE.BufferGeometry> {
  const m = new Map<MatKey, THREE.BufferGeometry[]>(); for (const p of parts) { const g = p.geo.index ? p.geo.toNonIndexed() : p.geo; for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); (m.get(p.key) ?? m.set(p.key, []).get(p.key)!).push(g); }
  const r = new Map<MatKey, THREE.BufferGeometry>(); for (const [k, g] of m) r.set(k, mergeGeometries(g)!); return r;
}
function plateTex(text: string): THREE.Texture {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d')!; x.fillStyle = '#f2f3ee'; x.fillRect(0, 0, 256, 128); x.fillStyle = '#b3262e'; x.font = 'italic 700 26px Overpass, sans-serif'; x.textAlign = 'center'; x.fillText('SoCal', 128, 28); x.fillStyle = '#1b2c63'; x.font = '700 72px "Saira Condensed", sans-serif'; x.fillText(text.slice(0, 7), 128, 100, 236); x.strokeStyle = '#8a8f98'; x.lineWidth = 4; x.strokeRect(3, 3, 250, 122); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
/** A complete drawable car for the player, rivals and showroom. */
export class CarMesh {
  group = new THREE.Group(); body = new THREE.Group(); wheels: THREE.Group[] = []; mats: Record<MatKey, THREE.MeshStandardMaterial>; glowPlane?: THREE.Mesh; shadow: THREE.Mesh; private spin = 0;
  constructor(public m: Dims & { lights?: CarModel['lights']; tails?: CarModel['tails'] }, look: Look, hq = true) {
    const metal = look.finish === 'metallic' ? .55 : look.finish === 'matte' ? .15 : .1, rough = look.finish === 'matte' ? .62 : .28, P1 = (c: string) => new THREE.MeshPhysicalMaterial({ color: c, metalness: metal, roughness: rough, clearcoat: look.finish === 'matte' ? 0 : 1, clearcoatRoughness: .06, envMapIntensity: 1.25 }), S = (c: string | number, r: number, me = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: me });
    const paint = P1(look.paint); this.mats = { paint, roof: look.hood === 2 ? S(0x101113, .35) : paint, glass: new THREE.MeshPhysicalMaterial({ color: 0x07090c, roughness: .05, metalness: .2, envMapIntensity: 1.5, transparent: look.tint < .5, opacity: .9 }), black: S(0x0c0d0f, .75), interior: S(0x15161a, .9), chrome: S(0xc8ccd2, .18, 1), head: S(0xffffff, .2), tail: S(0x7a0408, .25), amber: S(0xd06a10, .3), accent: S(look.stripe || look.rim, .3, look.stripe ? 0 : .85), plate: S(0xffffff, .5) }; this.mats.head.emissive.set('#fff1d6'); this.mats.tail.emissive.set('#ff1008'); this.mats.amber.emissive.set('#ff7a10'); this.mats.plate.map = plateTex(look.plate);
    if (look.hood === 2) this.mats.roof = paint;
    for (const [k, g] of mergeByKey(buildCar(m, { detail: 1, look, lights: m.lights, tails: m.tails }))) this.body.add(new THREE.Mesh(g, this.mats[k])); this.group.add(this.body);
    const rim = S(look.rim, .25, .9), wide = look.kit === 2 ? .05 : 0, wg = mergeByKey(buildWheel(look.wheel, .2 + wide * .8)), hw = m.W / 2 - .1 + wide * .8; for (const [z, s] of [[-1, 1], [-1, -1], [1, 1], [1, -1]]) { const w = new THREE.Group(), inn = new THREE.Group(); for (const [k, g] of wg) inn.add(new THREE.Mesh(g, k === 'accent' || k === 'chrome' ? rim : this.mats[k])); if (s < 0) inn.scale.x = -1; w.add(inn); w.position.set(hw * s, TIRE_R, (z * m.wb) / 2); this.group.add(w); this.wheels.push(w); }
    this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(m.W * 1.35, m.L * 1.14).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: blob(), transparent: true, depthWrite: false, color: 0, opacity: .8 })); this.shadow.position.y = .03; this.shadow.renderOrder = 1; this.group.add(this.shadow);
    if (look.glow) { this.glowPlane = new THREE.Mesh(new THREE.PlaneGeometry(m.W * 2.2, m.L * 1.45).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: blob(), color: look.glow, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); this.glowPlane.position.y = .05; this.glowPlane.renderOrder = 2; this.group.add(this.glowPlane); } void hq;
  }
  update(steer: number, dist: number, pitch: number, roll: number, brake: boolean, night: number, flash = false) {
    this.spin = (this.spin + dist / TIRE_R) % (Math.PI * 2); this.wheels.forEach((w, i) => { w.rotation.y = i < 2 ? -steer : 0; w.children[0].rotation.x = -this.spin; }); this.body.rotation.x = -pitch; this.body.rotation.z = -roll; this.mats.head.emissiveIntensity = flash ? 9 : .12 + night * 3; this.mats.tail.emissiveIntensity = brake ? 4.5 : .1 + night * 1.5; this.mats.amber.emissiveIntensity = night * .7; if (this.glowPlane) (this.glowPlane.material as THREE.MeshBasicMaterial).opacity = .1 + night * .75;
  }
  dispose() { this.group.traverse(o => { const m = o as THREE.Mesh; if (m.isMesh) m.geometry.dispose(); }); this.mats.plate.map?.dispose(); }
}
let _b: THREE.Texture | null = null;
export function blob(): THREE.Texture { if (_b) return _b; const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d')!, d = x.createImageData(128, 128); for (let j = 0; j < 128; j++) for (let i = 0; i < 128; i++) { const u = Math.abs(i - 63.5) / 64, v = Math.abs(j - 63.5) / 64, q = Math.pow(u ** 4 + v ** 4, .25), a = Math.max(0, Math.min(1, (1 - q) / .4)); const k = (j * 128 + i) * 4; d.data[k] = d.data[k + 1] = d.data[k + 2] = 255; d.data[k + 3] = a * a * (3 - 2 * a) * 255; } x.putImageData(d, 0, 0); return (_b = new THREE.CanvasTexture(c)); }
let _g: THREE.Texture | null = null;
export function glowTex(): THREE.Texture { if (_g) return _g; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d')!, g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.18, 'rgba(255,255,255,.55)'); g.addColorStop(.5, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return (_g = new THREE.CanvasTexture(c)); }
