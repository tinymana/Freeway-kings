/** Side mirrors: one small rear-facing render shared by a left and a right mirror, reversed like real glass. */
import * as THREE from 'three';
export interface Rect { x: number; y: number; w: number; h: number }
const SHARE = .6; // each mirror shows 60% of the rear view, so they overlap on whatever is directly behind
export class Mirrors {
  private rt = new THREE.WebGLRenderTarget(480, 162, { type: THREE.HalfFloatType }); private cam = new THREE.PerspectiveCamera(23, 480 / 162, .3, 800); private scene = new THREE.Scene(); private ortho = new THREE.OrthographicCamera(0, 1, 1, 0, -1, 1); private q: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>[]; private n = 0; every = 2;
  constructor() {
    this.q = [0, 1].map(i => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).translate(.5, .5, 0), new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { t: { value: this.rt.texture }, o: { value: i ? 1 - SHARE : 0 }, px: { value: new THREE.Vector2(1, 1) } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 u;uniform sampler2D t;uniform float o;uniform vec2 px;void main(){vec2 p=(u-.5)*px,b=px*.5-1.;float r=px.y*.3;vec2 q=abs(p)-b+r;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-r;float a=1.-smoothstep(-.8,.8,d);if(a<=0.)discard;vec3 c=texture2D(t,vec2(1.-(o+u.x*${SHARE}),u.y)).rgb*1.25;c=mix(c,vec3(.018,.017,.022),smoothstep(-4.2,-3.2,d));c+=vec3(.5,.52,.58)*smoothstep(-1.9,-1.1,d);gl_FragColor=vec4(c,a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` })); m.frustumCulled = false; this.scene.add(m); return m; });
  }
  render(r: THREE.WebGLRenderer, world: THREE.Scene, at: THREE.Vector3, h: number, grade: number, L: number, rects: [Rect, Rect], W: number, H: number) {
    if (this.n++ % this.every === 0) { const fx = Math.sin(h), fz = -Math.cos(h); this.cam.position.set(at.x - fx * (L / 2 + .7), at.y + 1.25, at.z - fz * (L / 2 + .7)); this.cam.lookAt(at.x - fx * 40, at.y + .9 - Math.sin(grade) * 38, at.z - fz * 40); r.setRenderTarget(this.rt); r.clear(); r.render(world, this.cam); r.setRenderTarget(null); }
    this.ortho.right = W; this.ortho.top = H; this.ortho.updateProjectionMatrix(); this.q.forEach((m, i) => { const b = rects[i]; m.position.set(b.x, H - b.y - b.h, 0); m.scale.set(b.w, b.h, 1); m.material.uniforms.px.value.set(b.w, b.h); }); const ac = r.autoClear; r.autoClear = false; r.render(this.scene, this.ortho); r.autoClear = ac;
  }
}
