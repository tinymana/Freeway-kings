/** Overhead guide signs drawn to canvas in highway lettering. */
import * as THREE from 'three';
import type { SignSpec } from '../world/roads';
export function shield(x: CanvasRenderingContext2D, kind: string, ref: string, cx: number, cy: number, r: number) {
  x.save(); x.translate(cx, cy); x.textAlign = 'center'; x.textBaseline = 'middle';
  if (kind === 'i') { x.beginPath(); x.moveTo(-r * .82, -r * .78); x.quadraticCurveTo(-r * .4, -r * .6, 0, -r * .86); x.quadraticCurveTo(r * .4, -r * .6, r * .82, -r * .78); x.quadraticCurveTo(r * 1.35, r * .3, 0, r); x.quadraticCurveTo(-r * 1.35, r * .3, -r * .82, -r * .78); x.closePath(); x.fillStyle = '#1b4a9c'; x.fill(); x.save(); x.clip(); x.fillStyle = '#bd2130'; x.fillRect(-r * 1.4, -r, r * 2.8, r * .56); x.restore(); x.strokeStyle = '#fff'; x.lineWidth = r * .09; x.stroke(); }
  else if (kind === 's') { x.beginPath(); x.moveTo(0, -r); x.bezierCurveTo(r * .5, -r * .45, r, -r * .1, r * .92, r * .55); x.quadraticCurveTo(r * .5, r * .95, 0, r * .92); x.quadraticCurveTo(-r * .5, r * .95, -r * .92, r * .55); x.bezierCurveTo(-r, -r * .1, -r * .5, -r * .45, 0, -r); x.fillStyle = '#0c6b45'; x.fill(); x.strokeStyle = '#fff'; x.lineWidth = r * .09; x.stroke(); }
  else { x.beginPath(); x.moveTo(-r * .8, -r * .8); x.quadraticCurveTo(0, -r * .55, r * .8, -r * .8); x.quadraticCurveTo(r * 1.35, r * .25, 0, r); x.quadraticCurveTo(-r * 1.35, r * .25, -r * .8, -r * .8); x.fillStyle = '#fff'; x.fill(); x.strokeStyle = '#111'; x.lineWidth = r * .07; x.stroke(); }
  x.fillStyle = kind === 'u' ? '#111' : '#fff'; x.font = `700 ${r * (ref.length > 2 ? .78 : .98)}px Overpass, sans-serif`; x.fillText(ref, 0, r * .2); x.restore();
}
export function signTexture(s: SignSpec): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d')!; x.fillStyle = '#0a5a3c'; x.fillRect(0, 0, 512, 256); x.strokeStyle = '#eef3ee'; x.lineWidth = 7; x.beginPath(); x.roundRect(9, 9, 494, 238, 22); x.stroke(); x.fillStyle = '#f3f6f1'; x.textBaseline = 'middle';
  const fit = (t: string, y: number, size: number, cx: number, w: number, wt = 700) => { x.font = `${wt} ${size}px Overpass, sans-serif`; x.textAlign = 'center'; x.fillText(t, cx, y, w); };
  if (s.kind === 'conn') { shield(x, s.shield!.kind, s.shield!.ref, 96, 92, 62); fit(s.sub!.toUpperCase(), 84, 56, 330, 300); fit(s.text, 184, 62, 230, 380); arrow(x, 452, 184, 30, .55); }
  else { const w = s.text.split(' '), last = w.length > 2 ? w.slice(-1)[0] : w[w.length - 1], first = w.slice(0, -1).join(' ') || s.text; const ab = last.replace('Boulevard', 'Blvd').replace('Parkway', 'Pkwy').replace('Avenue', 'Ave').replace('Road', 'Rd').replace('Street', 'St').replace('Drive', 'Dr').replace('Highway', 'Hwy'); fit(w.length > 1 ? `${first} ${ab}` : s.text, 84, 66, 256, 466); if (s.kind === 'pre') fit('1/2 MILE', 178, 60, 256, 440); else { fit('EXIT ' + s.label, 178, 60, 210, 300); arrow(x, 430, 176, 36, .7); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function arrow(x: CanvasRenderingContext2D, cx: number, cy: number, r: number, a: number) { x.save(); x.translate(cx, cy); x.rotate(a); x.beginPath(); x.moveTo(0, -r); x.lineTo(r * .8, r * .05); x.lineTo(r * .28, r * .05); x.lineTo(r * .28, r); x.lineTo(-r * .28, r); x.lineTo(-r * .28, r * .05); x.lineTo(-r * .8, r * .05); x.closePath(); x.fill(); x.restore(); }
