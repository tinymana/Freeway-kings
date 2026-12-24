/** Turn-by-turn routing over the strip network (Dijkstra on ramps and connectors). */
import type { RoadNet, Strip } from '../world/roads';
interface E { from: number; s0: number; to: number; s1: number }
export interface Leg { strip: number; a: number; b: number }
export class Gps {
  private out: E[][]; constructor(private net: RoadNet) { this.out = net.strips.map(() => []); for (const s of net.strips) for (const l of s.out) { this.out[s.id].push(l); if (!s.oneway && !net.strips[l.to].oneway) this.out[l.to].push({ from: l.to, s0: l.s1, to: l.from, s1: l.s0 }); } }
  route(strip: number, s: number, goal: number, avoid = false): Leg[] | null {
    const key = (e: E) => `${e.from}:${Math.round(e.s0)}:${e.to}`, D = new Map<string, number>(), prev = new Map<string, E | null>(), heap: [number, E][] = [], push = (c: number, e: E) => { heap.push([c, e]); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break;[heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } }, pop = () => { const t = heap[0], l = heap.pop()!; if (heap.length) { heap[0] = l; let i = 0; for (; ;) { let m = i; const a = 2 * i + 1, b = a + 1; if (a < heap.length && heap[a][0] < heap[m][0]) m = a; if (b < heap.length && heap[b][0] < heap[m][0]) m = b; if (m === i) break;[heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return t; };
    if (strip === goal) return [{ strip, a: s, b: this.net.strips[goal].len / 2 }];
    const relax = (id: number, at: number, base: number, from: E | null) => { const st = this.net.strips[id], sp = Math.max(8, st.speed); for (const e of this.out[id]) { const ds = e.s0 - at; if (st.oneway && ds < -.5) continue; const c = base + Math.abs(ds) / sp + (this.net.strips[e.to].kind === 'uturn' ? 40 : this.net.strips[e.to].kind === 'ramp' ? 6 : 0) + (avoid ? 0 : 0), k = key(e); if (c < (D.get(k) ?? 1e18)) { D.set(k, c); prev.set(k, from); push(c, e); } } }; relax(strip, s, 0, null);
    while (heap.length) { const [c, e] = pop(); if (c > (D.get(key(e)) ?? 1e18)) continue; if (e.to === goal) { const L: E[] = []; let q: E | null = e; while (q) { L.push(q); q = prev.get(key(q)) ?? null; } L.reverse(); const r: Leg[] = []; let a = s; for (const x of L) { r.push({ strip: x.from, a, b: x.s0 }); a = x.s1; } r.push({ strip: goal, a, b: this.net.strips[goal].len / 2 }); return r; } relax(e.to, e.s1, c, e); } return null;
  }
  static length(l: Leg[]) { return l.reduce((s, x) => s + Math.abs(x.b - x.a), 0); }
  /** Next instruction for the HUD. */
  next(legs: Leg[]): { dist: number; text: string; kind: Strip['kind'] | 'arrive' } { let d = 0; for (let i = 0; i < legs.length; i++) { d += Math.abs(legs[i].b - legs[i].a); const n = legs[i + 1] && this.net.strips[legs[i + 1].strip]; if (!n) return { dist: d, text: 'Arrive', kind: 'arrive' }; if (n.kind === 'street' || n.kind === 'lot' || (n.kind === 'main' && this.net.strips[legs[i].strip].kind !== 'main')) continue; return { dist: d, text: n.kind === 'ramp' ? n.name : n.kind === 'conn' ? `${n.name}` : n.kind === 'uturn' ? 'Turn around' : n.name, kind: n.kind }; } return { dist: d, text: 'Arrive', kind: 'arrive' }; }
}
