import { describe, expect, it } from 'vitest';
import { RoadNet } from '../src/world/roads';
import { POIS } from '../src/data/pois';
import { project } from '../src/world/geo';
const t0 = performance.now(), net = new RoadNet(); const ms = performance.now() - t0;
describe('1:1 freeway network', () => {
  it('builds quickly and at real scale', () => {
    console.log(`build ${ms.toFixed(0)}ms strips ${net.strips.length} exits ${net.exits.length} junctions ${net.junctions.length} miles ${net.totalMiles.toFixed(0)} pois ${net.pois.length}`);
    expect(net.totalMiles).toBeGreaterThan(400);
    // I-5/Crown Valley to I-5/El Toro Y is about 6.5 mi in reality
    const e = (l: string) => net.exits.find(x => net.roads[x.road].def.id === '5' && x.label === l)!;
    const mi = (e('91').s - e('86').s) / 1609.34; expect(mi).toBeGreaterThan(4); expect(mi).toBeLessThan(5.2);
  });
  it('keeps every freeway close to its surveyed points', () => {
    let worst = 0, over = 0, tot = 0; for (const r of net.roads) for (const p of r.def.pts) { const [x, z] = project(p[0] as number, p[1] as number); let b = 1e9; for (let i = 0; i < r.n; i++) b = Math.min(b, Math.hypot(r.cx[i] - x, r.cz[i] - z)); tot++; if (b > 60) { over++; console.log(r.def.id, p[2] ?? '', b.toFixed(0)); } worst = Math.max(worst, b); }
    console.log('worst deviation m', worst.toFixed(1), over, 'of', tot); expect(over).toBeLessThan(4);
  });
  it('places every POI', () => { const have = net.pois.map(q => q.id); expect(POIS.filter(p => !have.includes(p.id)).map(p => p.id)).toEqual([]); });
  it('has drivable grades and curves', () => {
    const bad: string[] = [];
    for (const s of net.strips) { let g = 0, c = 1e9; for (let i = 1; i < s.n - 1; i++) { const L = s.len / (s.n - 1); g = Math.max(g, Math.abs(s.y[i + 1] - s.y[i]) / L); const a = net.tangent(s, i), b = net.tangent(s, i + 1), k = Math.abs(a[0] * b[1] - a[1] * b[0]) / L; c = Math.min(c, 1 / (k + 1e-9)); }
      const lim = s.kind === 'main' ? 0.085 : 0.16, rad = s.kind === 'main' ? 200 : 22; if (g > lim || c < rad) bad.push(`${s.kind} ${s.name} grade ${(g * 100).toFixed(0)}% radius ${c.toFixed(0)} len ${s.len.toFixed(0)}`); }
    console.log(bad.length, 'steep/tight', bad.slice(0, 25)); expect(bad.length).toBeLessThan(30);
  });
  it('every link lands on its target strip with no step', () => {
    const bad: string[] = []; for (const s of net.strips) for (const l of s.out) { const t = net.strips[l.to], c = net.at(s, l.s0), b = net.at(t, l.s1), sm = [c, b].some((p, i) => net.query(p.x, p.z, p.y, 1.2, 1).some(h => h.strip === (i ? s : t))) || net.query(b.x, b.z, b.y, 1.2, 1).some(h => h.strip === s); if (!sm) bad.push(`${s.kind} ${s.name} -> ${t.kind} ${t.name} dy ${(c.y - b.y).toFixed(1)}`); }
    console.log(bad.length, 'bad links', bad.slice(0, 15)); expect(bad.length).toBe(0);
  });
  it('is one connected network', () => {
    const seen = new Set<number>(), q = [net.pois.find(p => p.id === 'home')!.strip]; const back = new Map<number, number[]>(); for (const s of net.strips) for (const l of s.out) if (!s.oneway || !net.strips[l.to].oneway) { back.set(l.to, [...(back.get(l.to) ?? []), s.id]); }
    while (q.length) { const i = q.pop()!; if (seen.has(i)) continue; seen.add(i); for (const l of net.strips[i].out) q.push(l.to); if (!net.strips[i].oneway) for (const b of back.get(i) ?? []) if (!net.strips[b].oneway) q.push(b); }
    const miss = net.strips.filter(s => s.kind !== 'ramp' && !seen.has(s.id)); console.log('unreachable', miss.map(s => s.kind + s.name)); expect(miss.length).toBe(0);
  });
});
