/** Builds every drivable surface ("strip") from the real freeway waypoints.
 *  A strip is a centre-line with a width profile; the drivable world is the union of strips
 *  at a compatible height, so freeways, flyovers, ramps and streets connect without loading. */
import data from '../data/network.json';
import { POIS } from '../data/pois';
import { macroH, project, smooth } from './geo';

export type StripKind = 'main' | 'conn' | 'ramp' | 'street' | 'lot' | 'uturn';
export interface Link { from: number; s0: number; to: number; s1: number }
export interface Strip {
  id: number; kind: StripKind; name: string; road: number; dir: 1 | -1; lanes: number; concrete: boolean; oneway: boolean; speed: number;
  n: number; x: Float64Array; z: Float64Array; y: Float32Array; hw: Float32Array; s: Float64Array; cs: Float32Array; len: number;
  out: Link[]; toName?: string;
}
export interface RoadDef { id: string; ref: string; kind: 'i' | 's' | 'u'; name: string; lanes: number; concrete: number; dirs: string[]; cities: string[]; pts: (number | string)[][] }
export interface Road { def: RoadDef; idx: number; cx: Float64Array; cz: Float64Array; cy: Float32Array; cs: Float64Array; len: number; n: number; t0: number; t1: number; strips: [number, number]; half: number }
export interface Exit { road: number; label: string; name: string; s: number; x: number; z: number; ramps: { dir: 1 | -1; off: number; on: number; offS: number }[]; street: number }
export interface Junction { a: number; b: number; sa: number; sb: number; x: number; z: number }
export interface SignSpec { strip: number; s: number; kind: 'exit' | 'conn' | 'pre'; label?: string; text: string; sub?: string; shield?: { kind: string; ref: string } }
export interface Poi { id: string; type: string; name: string; x: number; z: number; y: number; strip: number; heading: number; region: string }
export interface Hit { strip: Strip; seg: number; t: number; s: number; d: number; y: number; hw: number; tx: number; tz: number }

export const LANE = 3.7, SHL = 2.4, SHR = 3.2, STEP = 20;
const CELL = 64, KEY = 1 << 14;
const key = (cx: number, cz: number) => (cx + 4096) * KEY + (cz + 4096);

function resample(px: number[], pz: number[], step: number): [Float64Array, Float64Array, Float64Array] {
  const S = [0]; for (let i = 1; i < px.length; i++) S.push(S[i - 1] + Math.hypot(px[i] - px[i - 1], pz[i] - pz[i - 1]));
  const L = S[S.length - 1], n = Math.max(2, Math.round(L / step) + 1), x = new Float64Array(n), z = new Float64Array(n), s = new Float64Array(n);
  let k = 0;
  for (let i = 0; i < n; i++) {
    const t = (L * i) / (n - 1); while (k < S.length - 2 && S[k + 1] < t) k++;
    const f = (t - S[k]) / (S[k + 1] - S[k] || 1); x[i] = px[k] + (px[k + 1] - px[k]) * f; z[i] = pz[k] + (pz[k + 1] - pz[k]) * f; s[i] = t;
  }
  return [x, z, s];
}
/** Centripetal Catmull-Rom through the surveyed points. */
function spline(P: [number, number][]): [number[], number[]] {
  const X: number[] = [], Z: number[] = [], n = P.length;
  const at = (i: number): [number, number] => i < 0 ? [2 * P[0][0] - P[1][0], 2 * P[0][1] - P[1][1]] : i >= n ? [2 * P[n - 1][0] - P[n - 2][0], 2 * P[n - 1][1] - P[n - 2][1]] : P[i];
  for (let i = 0; i < n - 1; i++) {
    const p = [at(i - 1), at(i), at(i + 1), at(i + 2)], t = [0];
    for (let k = 1; k < 4; k++) t.push(t[k - 1] + Math.max(1, Math.hypot(p[k][0] - p[k - 1][0], p[k][1] - p[k - 1][1]) ** 0.5));
    const m = Math.max(2, Math.ceil(Math.hypot(p[2][0] - p[1][0], p[2][1] - p[1][1]) / 20));
    for (let j = 0; j < m; j++) {
      const u = t[1] + ((t[2] - t[1]) * j) / m, L = (a: number[], b: number[], ta: number, tb: number) => [(a[0] * (tb - u) + b[0] * (u - ta)) / (tb - ta), (a[1] * (tb - u) + b[1] * (u - ta)) / (tb - ta)];
      const A1 = L(p[0], p[1], t[0], t[1]), A2 = L(p[1], p[2], t[1], t[2]), A3 = L(p[2], p[3], t[2], t[3]);
      const C = L(L(A1, A2, t[0], t[2]), L(A2, A3, t[1], t[3]), t[1], t[2]); X.push(C[0]); Z.push(C[1]);
    }
  }
  X.push(P[n - 1][0]); Z.push(P[n - 1][1]); return [X, Z];
}
function blur(a: Float64Array | Float32Array, passes: number) {
  for (let p = 0; p < passes; p++) { let prev = a[0]; for (let i = 1; i < a.length - 1; i++) { const c = a[i]; a[i] = (prev + 2 * c + a[i + 1]) / 4; prev = c; } }
}

export class RoadNet {
  strips: Strip[] = []; roads: Road[] = []; exits: Exit[] = []; junctions: Junction[] = []; signs: SignSpec[] = []; pois: Poi[] = [];
  private grid = new Map<number, number[]>();
  private dg!: Float32Array; private dgx = 0; private dgz = 0; private dgw = 0; private dgh = 0;
  totalMiles = 0;

  constructor() { this.buildRoads(); this.buildJunctions(); this.buildExits(); this.buildEnds(); this.buildDist(); }

  tangent(st: Strip, i: number): [number, number] { const a = Math.max(0, i - 1), b = Math.min(st.n - 1, i + 1), dx = st.x[b] - st.x[a], dz = st.z[b] - st.z[a], l = Math.hypot(dx, dz) || 1; return [dx / l, dz / l]; }
  /** Position on a strip at arc length s and lateral offset d (right positive). */
  at(st: Strip, s: number, d = 0): { x: number; z: number; y: number; tx: number; tz: number; hw: number; i: number } {
    const f = Math.max(0, Math.min(st.n - 1.0001, (s / st.len) * (st.n - 1))); const i = Math.floor(f), t = f - i;
    const [ax, az] = this.tangent(st, i), [bx, bz] = this.tangent(st, i + 1); let tx = ax + (bx - ax) * t, tz = az + (bz - az) * t; const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l;
    return { x: st.x[i] + (st.x[i + 1] - st.x[i]) * t - tz * d, z: st.z[i] + (st.z[i + 1] - st.z[i]) * t + tx * d, y: st.y[i] + (st.y[i + 1] - st.y[i]) * t, tx, tz, hw: st.hw[i] + (st.hw[i + 1] - st.hw[i]) * t, i };
  }
  laneD(st: Strip, lane: number, s = 0): number { // lane 0 = leftmost
    if (st.kind === 'main') return -((st.lanes * LANE + SHL + SHR) / 2) + SHL + LANE * (lane + 0.5);
    const w = this.at(st, s).hw * 2 - 2; return -w / 2 + (w / st.lanes) * (lane + 0.5);
  }

  private add(p: Partial<Strip> & { kind: StripKind; name: string }, x: Float64Array, z: Float64Array, y: Float32Array, hw: Float32Array, cs?: Float32Array): Strip {
    const n = x.length, s = new Float64Array(n); for (let i = 1; i < n; i++) s[i] = s[i - 1] + Math.hypot(x[i] - x[i - 1], z[i] - z[i - 1]);
    // force uniform parameterisation so index <-> arc length stays O(1)
    const st: Strip = { id: this.strips.length, road: -1, dir: 1, lanes: 1, concrete: true, oneway: true, speed: 20, out: [], n, x, z, y, hw, s, cs: cs ?? Float32Array.from(s), len: s[n - 1], ...p };
    for (let i = 0; i < n; i++) st.s[i] = (st.len * i) / (n - 1);
    this.strips.push(st);
    for (let i = 0; i < n - 1; i++) {
      const w = Math.max(hw[i], hw[i + 1]) + 1, x0 = Math.floor((Math.min(x[i], x[i + 1]) - w) / CELL), x1 = Math.floor((Math.max(x[i], x[i + 1]) + w) / CELL), z0 = Math.floor((Math.min(z[i], z[i + 1]) - w) / CELL), z1 = Math.floor((Math.max(z[i], z[i + 1]) + w) / CELL);
      for (let a = x0; a <= x1; a++) for (let b = z0; b <= z1; b++) { const k = key(a, b); let c = this.grid.get(k); if (!c) this.grid.set(k, (c = [])); c.push(st.id * 65536 + i); }
    }
    return st;
  }
  link(from: Strip, s0: number, to: Strip, s1: number) { from.out.push({ from: from.id, s0, to: to.id, s1 }); }

  private project1(st: Strip, i: number, x: number, z: number, m: number): Hit | null {
    const dx = st.x[i + 1] - st.x[i], dz = st.z[i + 1] - st.z[i], L2 = dx * dx + dz * dz; let t = ((x - st.x[i]) * dx + (z - st.z[i]) * dz) / L2;
    if (t < (i ? -0.12 : 0) || t > (i < st.n - 2 ? 1.12 : 1)) return null; t = Math.max(0, Math.min(1, t));
    const L = Math.sqrt(L2), tx = dx / L, tz = dz / L, d = -(x - st.x[i]) * tz + (z - st.z[i]) * tx, hw = st.hw[i] + (st.hw[i + 1] - st.hw[i]) * t;
    if (Math.abs(d) > hw + m) return null;
    return { strip: st, seg: i, t, s: (st.len * (i + t)) / (st.n - 1), d, y: st.y[i] + (st.y[i + 1] - st.y[i]) * t, hw, tx, tz };
  }
  /** Every strip whose surface contains (x,z), widened by margin m, within dy of height y. */
  query(x: number, z: number, y = NaN, dy = 3, m = 0, out: Hit[] = []): Hit[] {
    out.length = 0; const r = m > 1 ? Math.ceil(m / CELL) : 0, cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
    for (let a = cx - r; a <= cx + r; a++) for (let b = cz - r; b <= cz + r; b++) {
      const c = this.grid.get(key(a, b)); if (!c) continue;
      for (const id of c) {
        const h = this.project1(this.strips[Math.floor(id / 65536)], id % 65536, x, z, m); if (!h || (y === y && Math.abs(h.y - y) > dy)) continue;
        const p = out.find(o => o.strip === h.strip); if (p) { if (Math.abs(h.d) < Math.abs(p.d)) out[out.indexOf(p)] = h; } else out.push(h);
      }
    }
    return out;
  }
  private tmp: Hit[] = [];
  covered(x: number, z: number, y: number, not: number, dy = 2.4): boolean {
    const c = this.grid.get(key(Math.floor(x / CELL), Math.floor(z / CELL))); if (!c) return false;
    for (const id of c) { const sid = Math.floor(id / 65536); if (sid === not) continue; const h = this.project1(this.strips[sid], id % 65536, x, z, 0); if (h && Math.abs(h.y - y) < dy) return true; }
    return false;
  }

  /* ---------- freeways ---------- */
  private buildRoads() {
    (data as unknown as RoadDef[]).forEach((def, idx) => {
      const raw = def.pts.map(p => project(p[0] as number, p[1] as number)), P: [number, number][] = [];
      raw.forEach((p, i) => { const q = P[P.length - 1]; if (!q || i === raw.length - 1 || Math.hypot(p[0] - q[0], p[1] - q[1]) > 420) P.push(p); else if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 200 && raw[i + 1]) P[P.length - 1] = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; });
      const [X, Z] = spline(P); let [cx, cz] = resample(X, Z, STEP); blur(cx, 45); blur(cz, 45);
      let cs: Float64Array;[cx, cz, cs] = resample(Array.from(cx), Array.from(cz), STEP);
      const n = cx.length, cy = new Float32Array(n); for (let i = 0; i < n; i++) cy[i] = Math.max(3.5, macroH(cx[i], cz[i]));
      blur(cy, 500);
      const half = 0.5 + def.lanes * LANE + SHL + SHR;
      this.roads.push({ def, idx, cx, cz, cy, cs, len: cs[n - 1], n, t0: 0, t1: cs[n - 1], strips: [-1, -1], half });
      this.totalMiles += cs[n - 1] / 1609.34;
    });
    // crossings and junctions
    const near = (r: Road, x: number, z: number): [number, number] => { let b = Infinity, bi = 0; for (let i = 0; i < r.n; i++) { const d = (r.cx[i] - x) ** 2 + (r.cz[i] - z) ** 2; if (d < b) { b = d; bi = i; } } return [r.cs[bi], Math.sqrt(b)]; };
    for (let a = 0; a < this.roads.length; a++) for (let b = a + 1; b < this.roads.length; b++) {
      const A = this.roads[a], B = this.roads[b], found: Junction[] = [];
      for (const p of A.def.pts) for (const q of B.def.pts) {
        if (Math.abs((p[0] as number) - (q[0] as number)) > 0.0006 || Math.abs((p[1] as number) - (q[1] as number)) > 0.0006) continue;
        const [x, z] = project(p[0] as number, p[1] as number); const [sa] = near(A, x, z), [sb] = near(B, x, z);
        if (!found.some(j => Math.abs(j.sa - sa) < 1500)) found.push({ a, b, sa, sb, x, z });
      }
      this.junctions.push(...found);
      // grade separation wherever two centre-lines cross
      let last = -1e9;
      for (let i = 0; i < A.n - 1; i++) {
        const [sb, d] = i % 6 ? [0, 0] : near(B, A.cx[i], A.cz[i]); if (i % 6 || d > 130) continue;
        const sa = A.cs[i]; if (sa - last < 700) continue; last = sa;
        const jn = found.find(j => Math.abs(j.sa - sa) < 400), s = jn ? jn.sb : sb;
        if (s < 200 || s > B.len - 200) continue;
        const ya = A.cy[Math.round(((jn ? jn.sa : sa) / A.len) * (A.n - 1))], k0 = Math.round((s / B.len) * (B.n - 1)), lift = Math.max(0, ya + 7.5 - B.cy[k0]);
        for (let k = 0; k < B.n; k++) { const e = Math.abs(B.cs[k] - s); if (e < 520) B.cy[k] += lift * (1 - smooth(110, 520, e)); }
      }
    }
    // trim road ends that finish at a junction, so connectors take over
    for (const j of this.junctions) for (const [ri, s] of [[j.a, j.sa], [j.b, j.sb]] as const) {
      const r = this.roads[ri]; if (s < 260) r.t0 = Math.max(r.t0, s + 430); else if (s > r.len - 260) r.t1 = Math.min(r.t1, s - 430);
    }
    for (const r of this.roads) for (const dir of [1, -1] as const) {
      const i0 = Math.round((r.t0 / r.len) * (r.n - 1)), i1 = Math.round((r.t1 / r.len) * (r.n - 1)), m = i1 - i0 + 1, x = new Float64Array(m), z = new Float64Array(m), y = new Float32Array(m), hw = new Float32Array(m), cs = new Float32Array(m);
      const w = r.def.lanes * LANE + SHL + SHR, off = 0.5 + w / 2;
      for (let k = 0; k < m; k++) {
        const i = dir > 0 ? i0 + k : i1 - k, a = Math.max(0, i - 1), b = Math.min(r.n - 1, i + 1); let tx = r.cx[b] - r.cx[a], tz = r.cz[b] - r.cz[a]; const l = Math.hypot(tx, tz) * dir; tx /= l; tz /= l;
        x[k] = r.cx[i] - tz * off; z[k] = r.cz[i] + tx * off; y[k] = r.cy[i]; hw[k] = w / 2; cs[k] = r.cs[i];
      }
      const d = r.def, st = this.add({ kind: 'main', name: `${this.label(r.idx)} ${d.dirs[dir > 0 ? 0 : 1]}`, road: r.idx, dir, lanes: d.lanes, concrete: !!d.concrete, speed: 29 }, x, z, y, hw, cs);
      r.strips[dir > 0 ? 0 : 1] = st.id;
    }
  }
  label(i: number) { const d = this.roads[i].def; return `${d.kind === 'i' ? 'I-' : d.kind === 'u' ? 'US-' : 'SR-'}${d.ref}`; }
  carriage(road: number, dir: 1 | -1) { return this.strips[this.roads[road].strips[dir > 0 ? 0 : 1]]; }
  /** Strip arc length for a centre-line station. */
  sOf(st: Strip, station: number) { const a = st.cs[0], b = st.cs[st.n - 1]; return Math.max(0, Math.min(1, (station - a) / (b - a))) * st.len; }

  /** Smooth curve between two poses, following existing road heights while still overlapping them. */
  private curve(kind: StripKind, name: string, a: { x: number; z: number; y: number; tx: number; tz: number }, b: { x: number; z: number; y: number; tx: number; tz: number }, hw0: number, hwm: number, hw1: number, lift: number, from: Strip | null, to: Strip | null, extra: Partial<Strip>, h = 0): Strip {
    const D = Math.hypot(b.x - a.x, b.z - a.z), turn = Math.acos(Math.max(-1, Math.min(1, a.tx * b.tx + a.tz * b.tz))), k = h || D * (0.36 + 0.08 * (turn / 1.57)), X: number[] = [], Z: number[] = [];
    for (let i = 0; i <= 60; i++) { const t = i / 60, u = 1 - t, A = u * u * u, B = 3 * u * u * t, C = 3 * u * t * t, E = t * t * t; X.push(A * a.x + B * (a.x + a.tx * k) + C * (b.x - b.tx * k) + E * b.x); Z.push(A * a.z + B * (a.z + a.tz * k) + C * (b.z - b.tz * k) + E * b.z); }
    const [x, z] = resample(X, Z, 11), n = x.length, y = new Float32Array(n), hw = new Float32Array(n);
    const on = (st: Strip | null, i: number) => { if (!st) return null; const q = this.query(x[i], z[i], NaN, 0, 2, this.tmp).find(q => q.strip === st); return q ? q.y : null; };
    let i0 = 0, i1 = n - 1, y0 = a.y, y1 = b.y;
    for (let i = 0; i < n * 0.45; i++) { const v = on(from, i); if (v === null) break; y[i] = y0 = v; i0 = i; }
    for (let i = n - 1; i > n * 0.55; i--) { const v = on(to, i); if (v === null) break; y[i] = y1 = v; i1 = i; }
    if (i0 === 0) y[0] = y0; if (i1 === n - 1) y[n - 1] = y1;
    for (let i = i0 + 1; i < i1; i++) { const t = (i - i0) / (i1 - i0); y[i] = y0 + (y1 - y0) * smooth(0, 1, t) + lift * smooth(0, 0.42, t) * (1 - smooth(0.58, 1, t)); }
    for (let i = 0; i < n; i++) { const t = i / (n - 1); hw[i] = t < 0.5 ? hw0 + (hwm - hw0) * smooth(0, 0.45, t) : hw1 + (hwm - hw1) * (1 - smooth(0.55, 1, t)); }
    return this.add({ kind, name, ...extra }, x, z, y, hw);
  }

  /* ---------- freeway-to-freeway interchanges ---------- */
  private buildJunctions() {
    const ends = new Map<string, { st: Strip; into: boolean; moves: { turn: number; make: (d: number, w: number) => void }[] }>();
    const later: (() => void)[] = [];
    for (const j of this.junctions) {
      const lim = (ri: number, s: number) => { let m = 1e9; for (const k of this.junctions) for (const [r, q] of [[k.a, k.sa], [k.b, k.sb]]) if (r === ri && Math.abs(q - s) > 300) m = Math.min(m, Math.abs(q - s)); return Math.max(320, Math.min(500, m * 0.5)); };
      const legs = [[j.a, j.sa], [j.b, j.sb]].map(([ri, s]) => ({ r: this.roads[ri], s, L: lim(ri, s) }));
      for (const [F, T] of [[legs[0], legs[1]], [legs[1], legs[0]]]) for (const df of [1, -1] as const) for (const dt of [1, -1] as const) {
        const sf = this.carriage(F.r.idx, df), tt = this.carriage(T.r.idx, dt), inS = F.s - df * F.L, outS = T.s + dt * T.L;
        const endF = df > 0 ? F.s > F.r.len - 260 : F.s < 260, startT = dt > 0 ? T.s < 260 : T.s > T.r.len - 260;
        if ((df > 0 ? F.s < 260 : F.s > F.r.len - 260) || (dt > 0 ? T.s > T.r.len - 260 : T.s < 260)) continue; // no road on that side
        const f0 = endF ? sf.len - 45 : this.sOf(sf, inS), t1 = startT ? 45 : this.sOf(tt, outS), pf = this.at(sf, f0), pt = this.at(tt, t1);
        const cross = pf.tx * pt.tz - pf.tz * pt.tx, dot = pf.tx * pt.tx + pf.tz * pt.tz, turn = Math.atan2(cross, dot); // + = right
        if (Math.abs(turn) > 2.35) continue;
        const spec = { fd: NaN, fw: 4.6, td: NaN, tw: 4.6 }, wf = pf.hw, wt = pt.hw;
        if (!endF) spec.fd = wf - 4.6; if (!startT) spec.td = wt - 4.6;
        const go = () => {
          const a = this.at(sf, f0, spec.fd), b = this.at(tt, t1, spec.td), left = turn < -0.12, hi = Math.max(this.yAt(F.r, F.s), this.yAt(T.r, T.s));
          const lift = left ? Math.min(0.055 * Math.hypot(a.x - b.x, a.z - b.z), Math.max(6, hi + (F === legs[0] ? 7 : 13) - (a.y + b.y) / 2)) : 0;
          const city = T.r.def.cities[dt > 0 ? 0 : 1], nm = `${this.label(T.r.idx)} ${T.r.def.dirs[dt > 0 ? 0 : 1]}`;
          const c = this.curve('conn', nm, a, b, spec.fw, Math.max(5.4, Math.min(spec.fw, spec.tw)), spec.tw, lift, sf, tt, { lanes: 2, speed: 26, road: T.r.idx, dir: dt, toName: city });
          this.link(sf, f0, c, 0); this.link(c, c.len, tt, t1);
          this.signs.push({ strip: sf.id, s: Math.max(20, f0 - 330), kind: 'conn', text: city, sub: T.r.def.dirs[dt > 0 ? 0 : 1], shield: { kind: T.r.def.kind, ref: T.r.def.ref } });
        };
        const reg = (st: Strip, into: boolean, set: (d: number, w: number) => void, tu: number) => { const k = `${st.id}${into}`; let e = ends.get(k); if (!e) ends.set(k, (e = { st, into, moves: [] })); e.moves.push({ turn: tu, make: set }); };
        if (endF) reg(sf, true, (d, w) => { spec.fd = d; spec.fw = w; }, turn);
        if (startT) reg(tt, false, (d, w) => { spec.td = d; spec.tw = w; }, -turn);
        later.push(go);
      }
    }
    for (const e of ends.values()) { const W = e.st.hw[0] * 2, k = e.moves.length; e.moves.sort((a, b) => a.turn - b.turn).forEach((m, i) => m.make(-W / 2 + (W / k) * (i + 0.5), W / k / 2)); }
    later.forEach(f => f());
  }
  private yAt(r: Road, s: number) { return r.cy[Math.round((s / r.len) * (r.n - 1))]; }

  /* ---------- exits, overcrossings, service streets ---------- */
  private buildExits() {
    const blocked = (ri: number, s: number) => this.junctions.some(j => (j.a === ri && Math.abs(j.sa - s) < 960) || (j.b === ri && Math.abs(j.sb - s) < 960));
    this.roads.forEach((r, ri) => {
      let last = -1e9, prev: Exit | null = null; const want = (l: string) => POIS.some(p => p.road === r.def.id && p.exit === l);
      const cand = r.def.pts.filter(p => p[3]).map(p => { const [x, z] = project(p[0] as number, p[1] as number); let b = 1e18, bi = 0; for (let i = 0; i < r.n; i++) { const d = (r.cx[i] - x) ** 2 + (r.cz[i] - z) ** 2; if (d < b) { b = d; bi = i; } } return { s: r.cs[bi], label: p[2] as string, name: p[3] as string }; });
      const keep = cand.filter(c => c.s > r.t0 + 420 && c.s < r.t1 - 420 && !blocked(ri, c.s));
      const chosen: typeof keep = [];
      for (const c of keep) { if (c.s - last < 930) { if (want(c.label) && chosen.length && !want(chosen[chosen.length - 1].label)) chosen.pop(); else continue; } chosen.push(c); last = c.s; }
      for (const c of chosen) { const e = this.makeExit(r, ri, c.s, c.label, c.name); if (e) { this.exits.push(e); prev = e; } } void prev;
    });
  }
  private makeExit(r: Road, ri: number, s: number, label: string, name: string): Exit | null {
    const i = Math.round((s / r.len) * (r.n - 1)), a = Math.max(0, i - 2), b = Math.min(r.n - 1, i + 2); let tx = r.cx[b] - r.cx[a], tz = r.cz[b] - r.cz[a]; const l = Math.hypot(tx, tz); tx /= l; tz /= l;
    const nx = -tz, nz = tx, cx = r.cx[i], cz = r.cz[i], half = r.half, reach = [1, -1].map(sg => { // how far the cross street may run
      for (let d = half + 30; d <= 360; d += 20) for (const o of this.roads) { if (o === r) continue; const x = cx + nx * d * sg, z = cz + nz * d * sg; if (this.query(x, z, NaN, 0, 46, this.tmp).some(h => h.strip.road !== ri || h.strip.kind !== 'main')) return d - 40; break; }
      return 340;
    });
    if (Math.min(...reach) < half + 60) return null;
    const yc = r.cy[i], n = Math.round((reach[0] + reach[1]) / 10) + 1, x = new Float64Array(n), z = new Float64Array(n), y = new Float32Array(n), hw = new Float32Array(n).fill(8.5), top = half + 40;
    const g1 = Math.max(3, macroH(cx + nx * reach[0], cz + nz * reach[0])), g2 = Math.max(3, macroH(cx - nx * reach[1], cz - nz * reach[1]));
    for (let k = 0; k < n; k++) { const d = -reach[1] + ((reach[0] + reach[1]) * k) / (n - 1), sg = d > 0 ? 0 : 1; x[k] = cx + nx * d; z[k] = cz + nz * d; y[k] = yc + 7 + ((sg ? g2 : g1) - yc - 7) * smooth(top + 6, Math.max(top + 60, reach[sg] - 10), Math.abs(d)); }
    const st = this.add({ kind: 'street', name, lanes: 4, oneway: false, speed: 16, concrete: false }, x, z, y, hw), ex: Exit = { road: ri, label, name, s, x: cx, z: cz, ramps: [], street: st.id };
    for (const dir of [1, -1] as const) {
      const m = this.carriage(ri, dir), sc = this.sOf(m, s), side = dir, L = 330, sd = (half + 34) * side, ss = ((sd + reach[1]) / (reach[0] + reach[1])) * st.len;
      const P = { x: cx + nx * sd, z: cz + nz * sd, y: this.at(st, ss).y, tx: tx * dir, tz: tz * dir };
      const a0 = this.at(m, sc - L, m.hw[0] - 2.6), b0 = this.at(m, sc + L, m.hw[0] - 2.6);
      const off = this.curve('ramp', name, a0, P, 2.6, 4, 5, 0, m, st, { lanes: 1, speed: 15, road: ri, dir }), on = this.curve('ramp', `${this.label(ri)} ${r.def.dirs[dir > 0 ? 0 : 1]}`, P, b0, 5, 4, 2.6, 0, st, m, { lanes: 1, speed: 20, road: ri, dir });
      this.link(m, sc - L, off, 0); this.link(off, off.len, st, ss); this.link(st, ss, on, 0); this.link(on, on.len, m, sc + L); this.link(off, off.len, on, 0);
      ex.ramps.push({ dir, off: off.id, on: on.id, offS: sc - L });
      this.signs.push({ strip: m.id, s: sc - L + 15, kind: 'exit', label, text: name });
      if (sc - L > 900) this.signs.push({ strip: m.id, s: sc - L - 805, kind: 'pre', label, text: name });
    }
    // turnaround lots at both ends; POIs live here
    const pois = POIS.filter(p => p.road === r.def.id && p.exit === label);
    [0, 1].forEach(sg => {
      const d = (reach[sg] - 4) * (sg ? -1 : 1), px = cx + nx * d, pz = cz + nz * d, g = sg ? g2 : g1, X = new Float64Array(7), Z = new Float64Array(7), Y = new Float32Array(7).fill(g), H = new Float32Array(7).fill(23), o = sg ? -1 : 1;
      for (let k = 0; k < 7; k++) { X[k] = px + tx * (k - 3) * 10 + nx * o * 20; Z[k] = pz + tz * (k - 3) * 10 + nz * o * 20; }
      const poi = pois[sg], lot = this.add({ kind: 'lot', name: poi ? poi.name : name, lanes: 1, oneway: false, speed: 7, concrete: false }, X, Z, Y, H);
      this.link(st, sg ? 0 : st.len, lot, lot.len / 2);
      if (poi) this.pois.push({ id: poi.id, type: poi.type, name: poi.name, x: X[3], z: Z[3], y: g, strip: lot.id, heading: Math.atan2(nx * o, -nz * o), region: poi.region });
    });
    return ex;
  }

  /* ---------- turnarounds at the edge of the map ---------- */
  private buildEnds() {
    for (const r of this.roads) for (const e of [0, 1]) {
      if (e ? r.t1 < r.len - 100 : r.t0 > 100) continue;
      const dir = e ? 1 : -1 as 1 | -1, A = this.carriage(r.idx, dir), B = this.carriage(r.idx, -dir as 1 | -1), a = this.at(A, A.len - 30, 3), b = this.at(B, 30, 3), px: [number, number][] = [[a.x, a.z]], rx = -a.tz, rz = a.tx, R = 52, mx = (a.x + b.x) / 2 + a.tx * 150, mz = (a.z + b.z) / 2 + a.tz * 150;
      for (let k = 0; k <= 8; k++) { const t = (-0.18 + (k / 8) * 1.36) * Math.PI; px.push([mx + rx * Math.cos(t) * R + a.tx * Math.sin(t) * R, mz + rz * Math.cos(t) * R + a.tz * Math.sin(t) * R]); }
      px.push([b.x, b.z]); const [X, Z] = spline(px), [x, z] = resample(X, Z, 8), n = x.length;
      const y = new Float32Array(n), hw = new Float32Array(n); for (let i = 0; i < n; i++) { y[i] = a.y + (b.y - a.y) * (i / (n - 1)); hw[i] = Math.max(9, A.hw[0] - Math.min(i, n - 1 - i) * 0.8); }
      const u = this.add({ kind: 'uturn', name: 'Turnaround', lanes: 2, speed: 13, road: r.idx, dir }, x, z, y, hw); this.link(A, A.len - 30, u, 0); this.link(u, u.len, B, 30);
    }
  }

  /* ---------- coarse distance field (used to keep hills off the road) ---------- */
  private buildDist() {
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const s of this.strips) for (let i = 0; i < s.n; i++) { x0 = Math.min(x0, s.x[i]); x1 = Math.max(x1, s.x[i]); z0 = Math.min(z0, s.z[i]); z1 = Math.max(z1, s.z[i]); }
    const C = 100, w = (this.dgw = Math.ceil((x1 - x0) / C) + 40), h = (this.dgh = Math.ceil((z1 - z0) / C) + 40); this.dgx = x0 - 20 * C; this.dgz = z0 - 20 * C;
    const g = (this.dg = new Float32Array(w * h).fill(1e6));
    for (const s of this.strips) for (let i = 0; i < s.n; i++) { const fx = (s.x[i] - this.dgx) / C, fz = (s.z[i] - this.dgz) / C, a = Math.floor(fx), b = Math.floor(fz); for (const [p, q] of [[a, b], [a + 1, b], [a, b + 1], [a + 1, b + 1]]) { const d = Math.max(0, Math.hypot(fx - p, fz - q) * C - s.hw[i]); if (d < g[q * w + p]) g[q * w + p] = d; } }
    const D = C, E = C * 1.4142;
    for (let j = 1; j < h; j++) for (let i = 1; i < w - 1; i++) { const k = j * w + i; g[k] = Math.min(g[k], g[k - 1] + D, g[k - w] + D, g[k - w - 1] + E, g[k - w + 1] + E); }
    for (let j = h - 2; j >= 0; j--) for (let i = w - 2; i > 0; i--) { const k = j * w + i; g[k] = Math.min(g[k], g[k + 1] + D, g[k + w] + D, g[k + w + 1] + E, g[k + w - 1] + E); }
  }
  roadDist(x: number, z: number): number {
    const fx = (x - this.dgx) / 100, fz = (z - this.dgz) / 100, i = Math.floor(fx), j = Math.floor(fz); if (i < 0 || j < 0 || i >= this.dgw - 1 || j >= this.dgh - 1) return 5000;
    const u = fx - i, v = fz - j, g = this.dg, k = j * this.dgw + i; return (g[k] * (1 - u) + g[k + 1] * u) * (1 - v) + (g[k + this.dgw] * (1 - u) + g[k + this.dgw + 1] * u) * v;
  }
}
