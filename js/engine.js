import * as THREE from './three.module.min.js'; import { gunzipSync } from './unzip.js';
export { THREE };
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const rand = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
/* a neck is a neck: nobody turns their head further than this (about 65 degrees to a side) */
export const NECK = 1.13;
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const choose = list => list[Math.floor(Math.random() * list.length)];
export const E = { zones: {}, sheets: [], models: null, world: null };

/* ---------- loading: rooms first, then every person, car and monster only when they are needed ---------- */
async function bytes(url, tick = () => {}) {
  if (self.PACK) { const t = atob(self.PACK[url]), a = new Uint8Array(t.length); for (let i = 0; i < a.length; i++) a[i] = t.charCodeAt(i); tick(a.length); return a; }
  let r; for (let go = 0; ; go++) { try { r = await fetch(url); if (r.ok) break; throw new Error('Could not load ' + url); } catch (e) { if (go > 2) throw e; await new Promise(k => setTimeout(k, 700 * (go + 1))); } }
  if (!r.body) { const b = await r.arrayBuffer(); tick(b.byteLength); return new Uint8Array(b); }
  const reader = r.body.getReader(), parts = []; let n = 0;
  for (;;) { const { done, value } = await reader.read(); if (done) break; parts.push(value); n += value.length; tick(value.length); }
  const out = new Uint8Array(n); let at = 0; for (const q of parts) { out.set(q, at); at += q.length; } return out;
}
export { bytes };
export async function picture(url, tick) {
  const data = await bytes(url, tick), blob = new Blob([data], { type: 'image/webp' }); let source, flip = false;
  try { source = await createImageBitmap(blob, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); if (E.small) source = await createImageBitmap(source, { resizeWidth: source.width / 2, resizeHeight: source.height / 2, resizeQuality: 'medium' }); }
  catch (e) { source = await new Promise((ok, no) => { const i = new Image(), u = URL.createObjectURL(blob); i.onload = () => { URL.revokeObjectURL(u); ok(i); }; i.onerror = () => no(new Error('Could not load ' + url)); i.src = u; }); if (E.small) { const c = document.createElement('canvas'); c.width = source.width / 2; c.height = source.height / 2; c.getContext('2d').drawImage(source, 0, 0, c.width, c.height); source = c; } }
  const t = new THREE.Texture(source); t.colorSpace = THREE.SRGBColorSpace; t.flipY = flip; t.anisotropy = E.small ? 1 : 4; t.needsUpdate = true; if (E.renderer) E.renderer.initTexture(t); return t;
}
const asked = {}; E.bins = {}; E.sheets = {}; E.ready = {};
function group(g, tick) {
  return asked[g] ||= (async () => {
    const [, ...pages] = E.groups[g]; const [bin, ...pics] = await Promise.all([bytes('assets/' + g + '.gz', tick), ...pages.map(k => picture('assets/' + k + '.webp', tick))]);
    const u = bin[0] === 31 && bin[1] === 139 ? gunzipSync(bin) : bin; E.bins[g] = u.byteOffset % 4 ? u.slice().buffer : u; pages.forEach((k, i) => { E.sheets[k] = pics[i]; }); E.ready[g] = true;
  })().catch(e => { delete asked[g]; throw e; });
}
export const need = (...list) => Promise.all([...new Set(list.flat())].map(g => group(g)));
export const BOOT = ['world', 'props', 'm_Bob'];
export async function loadAll(progress, small) {
  E.small = small; const text = new TextDecoder(); const [a, b] = await Promise.all([bytes('assets/models.json'), bytes('assets/world.json')]), info = JSON.parse(text.decode(a)); E.models = info.m; E.groups = info.groups; E.world = JSON.parse(text.decode(b));
  const total = BOOT.reduce((n, g) => n + E.groups[g][0], 0) * 1024; let got = 0; const tick = n => { got += n; progress(Math.min(0.99, got / total), total / 1e6); };
  await Promise.all(BOOT.map(g => group(g, tick))); progress(1, total / 1e6);
}

/* ---------- light: every room has its own short list of lamps ---------- */
const MAX = 9;
export const VERT = `uniform float wind; attribute vec3 tint; varying vec3 vN, vP; varying vec2 vU; varying vec3 vT;
void main(){ mat4 mm = modelMatrix;
#ifdef USE_INSTANCING
  mm = mm * instanceMatrix;
#endif
  vec4 w = mm * vec4(position, 1.);
#ifdef CUT
  w.xz += vec2(sin(wind + w.x * .35 + w.z * .2), cos(wind * .8 + w.z * .4)) * min(.3, position.y * .016 + .01) * (.3 + length(position.xz) * .2);
#endif
  vP = w.xyz; vN = mat3(mm) * normal; vU = uv; vT = tint; gl_Position = projectionMatrix * viewMatrix * w; }`;
export const FRAG = `precision highp float; uniform float soak; varying vec3 vN, vP; varying vec2 vU;
uniform sampler2D map; uniform vec3 flat3; uniform float useMap, ghost, glow; uniform vec3 ambLo, ambHi, moon, fogC; uniform float fogD;
uniform vec4 lp[${MAX}], lc[${MAX}]; uniform vec3 ld[${MAX}]; uniform vec3 torch; uniform float wet; uniform vec3 torchDir;
void main(){
  vec3 n = normalize(vN); vec3 view = cameraPosition - vP; float far = length(view); view /= far; if(dot(n, view) < -.35) n = -n;
#ifdef CUT
  vec4 cut = texture2D(map, vU); vec2 px = vU * 512.; float lod = max(0., .5 * log2(max(dot(dFdx(px), dFdx(px)), dot(dFdy(px), dFdy(px))))); if(cut.a * (1. + lod * .32) < .5) discard;
  n = normalize(vN);
#endif
  vec3 base = useMap > .5 ? texture2D(map, vU).rgb : flat3;
  if (soak > .5) { float w = sin(vP.y * 9. + sin(vP.x * 7.) * 2.) * .5 + .5; base *= mix(vec3(.3, .42, .48), vec3(.5, .66, .74), w); }
  vec3 light = mix(ambLo, ambHi, n.y * .5 + .5) + moon * max(0., dot(n, normalize(vec3(-.35, .8, .45)))); vec3 shine = vec3(0.);
  for(int i = 0; i < ${MAX}; i++){
    if(lc[i].w < -1.5) continue; vec3 d = lp[i].xyz - vP; float r = dot(d, d); if(r > lp[i].w * lp[i].w) continue; r = sqrt(r); d /= r; float k = 1. - r / lp[i].w; k = k * k * (1. + 2.2 / (1. + r * .55));
    if(lc[i].w > -1.) k *= smoothstep(lc[i].w, mix(lc[i].w, 1., .45), dot(-d, ld[i]));
    float a = dot(n, d); light += lc[i].rgb * k * max(0., a * .82 + .18);
#ifndef LOW
    shine += lc[i].rgb * k * pow(max(0., dot(n, normalize(d + view))), 30.) * step(0., a) * (.13 + wet);
#endif
  }
  if(torch.x > 0.){ vec3 d = vP - cameraPosition; float r = length(d); d /= r; float k = pow(max(0., 1. - r / 46.), 2.) * smoothstep(.86, .955, dot(d, torchDir)); light += vec3(1., .95, .85) * k * torch.x * max(0., dot(n, -d) * .85 + .15); }
  vec3 c = base * light + shine + base * glow;
  if(ghost > .5){ float rim = pow(max(0., 1. - abs(dot(n, view))), 2.); gl_FragColor = vec4(vec3(.35, .65, 1.) * (rim * .55 + .05), 1.); return; }
  c = mix(fogC, c, exp(-pow(far * fogD, 1.6)));
  gl_FragColor = vec4(c, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
export const shared = { torch: { value: V(0, 0, 0) }, torchDir: { value: V(0, 0, -1) }, fogC: { value: new THREE.Color(0.012, 0.016, 0.026) }, wind: { value: 0 } };
export class Zone {
  constructor(name, lo, hi, moon, fog) {
    this.name = name; this.lamps = []; this.mats = {}; this.full = [new THREE.Color(...lo), new THREE.Color(...hi)];
    this.u = { ambLo: { value: this.full[0].clone() }, ambHi: { value: this.full[1].clone() }, moon: { value: new THREE.Color(...moon) }, fogD: { value: fog }, lp: { value: [] }, lc: { value: [] }, ld: { value: [] }, ...shared };
    for (let i = 0; i < MAX; i++) { this.u.lp.value.push(new THREE.Vector4(0, 0, 0, 1)); this.u.lc.value.push(new THREE.Vector4(0, 0, 0, -2)); this.u.ld.value.push(V(0, -1, 0)); }
    E.zones[name] = this;
  }
  lamp(p, power, range, color, dir, angle) { const l = { p: p.clone ? p : V(...p), power, range, color: new THREE.Color(...color).convertSRGBToLinear(), dir: dir ? (dir.clone ? dir : V(...dir)).normalize() : null, cos: angle ? Math.cos(angle * Math.PI / 360) : -1.2, on: 1 }; this.lamps.push(l); return l; }
  update(gloom) {
    for (let i = 0; i < MAX; i++) {
      const l = this.lamps[i], c = this.u.lc.value[i]; if (!l || l.on <= 0) { c.w = -2; continue; }
      const k = l.power * l.on * gloom * 1.5; c.set(l.color.r * k, l.color.g * k, l.color.b * k, l.cos); this.u.lp.value[i].set(l.p.x, l.p.y, l.p.z, l.range); if (l.dir) this.u.ld.value[i].copy(l.dir);
    }
    const a = this.dark ? 0.32 : 1; this.u.ambLo.value.copy(this.full[0]).multiplyScalar(gloom * a); this.u.ambHi.value.copy(this.full[1]).multiplyScalar(gloom * a);
  }
  mat(sheet, kind = '') {
    const key = sheet + '|' + kind; if (this.mats[key]) return this.mats[key];
    const m = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, defines: { ...(E.small ? { LOW: 1 } : {}), ...(kind === 'cut' ? { CUT: 1 } : {}) }, side: THREE.DoubleSide, uniforms: { ...this.u, map: { value: sheet ? E.sheets[sheet] : null }, flat3: { value: new THREE.Color(0.035, 0.045, 0.024) }, useMap: { value: sheet ? 1 : 0 }, ghost: { value: kind === 'ghost' ? 1 : 0 }, wet: { value: kind === 'wet' ? .5 : kind === 'soak' ? .85 : 0 }, soak: { value: kind === 'soak' ? 1 : 0 }, glow: { value: kind === 'glow' ? 0.9 : kind === 'bones' ? 1.6 : 0 } } });
    if (kind === 'ghost') { m.transparent = true; m.blending = THREE.AdditiveBlending; m.depthWrite = false; m.side = THREE.FrontSide; }
    return this.mats[key] = m;
  }
}

/* ---------- meshes ---------- */
const geos = {};
export function geo(name) {
  if (geos[name]) return geos[name];
  const m = E.models[name]; if (!m) throw new Error('No model ' + name);
  const raw = E.bins[m.g]; if (!raw) throw new Error('Not loaded yet: ' + name); const bin = raw.buffer || raw, off = raw.byteOffset || 0;
  const n = m.v, q = new Uint16Array(bin, off + m.o, n * 3), t = new Uint16Array(bin, off + m.o + n * 6, n * 2), nr = new Int8Array(bin, off + m.o + n * 10, n * 3);
  let at = m.o + n * 13; at += at % 2; const ix = new Uint16Array(bin, off + at, m.i);
  const p = new Float32Array(n * 3), u = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) p[i * 3 + k] = m.lo[k] + q[i * 3 + k] / 65535 * m.sp[k]; u[i * 2] = m.t[0] + t[i * 2] / 65535 * m.t[2]; u[i * 2 + 1] = m.t[1] + (1 - t[i * 2 + 1] / 65535) * m.t[3]; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nr, 3, true)); g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); g.setIndex(new THREE.BufferAttribute(ix, 1)); g.computeBoundingSphere();
  return geos[name] = g;
}
export const cf = c => new THREE.Matrix4().set(c[3], c[4], c[5], c[0], c[6], c[7], c[8], c[1], c[9], c[10], c[11], c[2], 0, 0, 0, 1);
export function place(object, c) { cf(c).decompose(object.position, object.quaternion, object.scale); return object; }
export function setZone(root, zone, kind) {
  root.traverse(o => { if (o.isMesh && o.userData.key) o.material = E.zones[zone].mat(E.models[o.userData.key].s, kind ? kind(o) : o.userData.kind || ''); });
  root.userData.zone = zone; return root;
}
export function zoneAt(p) { return Math.abs(p.x) < 16.6 && p.z > -10.4 && p.z < 10.6 ? 'kitchen' : Math.abs(p.x) < 10.6 && p.z >= 10.6 && p.z < 21.8 ? 'storage' : 'out'; }
export function mesh(name, scale = 1, zone = 'kitchen') { const o = new THREE.Mesh(geo(name), E.zones[zone].mat(E.models[name].s)); o.userData.key = name; if (scale !== 1) o.scale.setScalar(scale); return o; }

/* one big mesh per room and picture sheet keeps the number of draw calls tiny */
export function buildStatic(scene) {
  const groups = {}; const areas = { kitchen: new THREE.Group(), storage: new THREE.Group(), front: new THREE.Group(), back: new THREE.Group() };
  const cams = {}; let camId = 0;
  for (const [key, k, c] of E.world.mesh) {
    const m = cf(c); m.scale(V(k, k, k));
    if (key === 'CctvCam') { const o = mesh(key, 1, zoneAt(V(c[0], 0, c[2]))); o.matrixAutoUpdate = false; o.matrix.copy(m); scene.add(o); cams[++camId] = o; continue; }
    if (key.startsWith('Note')) { const o = mesh(key, 1, 'storage'); o.matrixAutoUpdate = false; o.matrix.copy(m); areas.storage.add(o); continue; }
    let area = zoneAt(V(c[0], 0, c[2])); if (/^(Ext|Roof|Awning|SideWalk|OpenSign)/.test(key)) area = 'out';
    if (area === 'out') area = c[2] < 10 || key === 'Ground' || key === 'Roof' ? 'front' : 'back';
    const cell = E.models[key].i > 9000 || Math.max(E.models[key].sp[0], E.models[key].sp[2]) > 40 ? 'big' : Math.floor((c[0] + 60) / 20) + '_' + Math.floor((c[2] + 60) / 20); const id = [area, E.models[key].s, key === 'OpenSign' || key === 'RoofSign' ? 'glow' : '', cell].join('|'); (groups[id] = groups[id] || []).push([key, m]);
  }
  for (const id in groups) {
    const [area, s, glow] = id.split('|'), list = groups[id]; let nv = 0, ni = 0; for (const [k] of list) { nv += E.models[k].v; ni += E.models[k].i; }
    const p = new Float32Array(nv * 3), nr = new Int8Array(nv * 3), u = new Float32Array(nv * 2), ix = new Uint32Array(ni); let a = 0, b = 0; const w = V(0, 0, 0), nm = new THREE.Matrix3();
    for (const [k, m] of list) {
      const g = geo(k), gp = g.attributes.position.array, gn = g.attributes.normal.array, gi = g.index.array; nm.getNormalMatrix(m); u.set(g.attributes.uv.array, a * 2);
      for (let i = 0; i < gp.length; i += 3) { w.set(gp[i], gp[i + 1], gp[i + 2]).applyMatrix4(m); p[a * 3 + i] = w.x; p[a * 3 + i + 1] = w.y; p[a * 3 + i + 2] = w.z; w.set(gn[i], gn[i + 1], gn[i + 2]).applyMatrix3(nm).normalize(); nr[a * 3 + i] = w.x * 127; nr[a * 3 + i + 1] = w.y * 127; nr[a * 3 + i + 2] = w.z * 127; }
      for (let i = 0; i < gi.length; i++) ix[b + i] = gi[i] + a; a += gp.length / 3; b += gi.length;
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nr, 3, true)); g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); g.setIndex(new THREE.BufferAttribute(ix, 1));
    g.computeBoundingSphere(); const o = new THREE.Mesh(g, E.zones[area === 'front' || area === 'back' ? 'out' : area].mat(s, glow)); o.matrixAutoUpdate = false; areas[area].add(o);
  }
  for (const k in areas) scene.add(areas[k]);
  return { areas, cams };
}

/* ---------- small effects ---------- */
export const dotTexture = (() => { let t; return () => { if (t) return t; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return t = new THREE.CanvasTexture(c); }; })();
export function glowSprite(color, size, opacity = 0.8) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTexture(), color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); s.scale.setScalar(size); return s; }
export function shadowBlob(w, d, strength = 0.7) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: dotTexture(), color: 0, transparent: true, opacity: strength, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); m.rotation.x = -Math.PI / 2; m.position.y = 0.06; return m; }
export class Rain {
  constructor(scene, count) {
    const areas = [[0, -25, 78, 24], [0, 34, 54, 23], [-23, 7, 10, 30], [23, 7, 10, 30]], share = [0.48, 0.36, 0.08, 0.08], p = [], s = [];
    areas.forEach((a, i) => { for (let k = 0; k < count * share[i]; k++) { const x = a[0] + rand(-0.5, 0.5) * a[2], z = a[1] + rand(-0.5, 0.5) * a[3], y = rand(30); p.push(x, y, z, x + 0.05, y, z); s.push(0, 1); } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('end', new THREE.Float32BufferAttribute(s, 1));
    this.mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 } }, vertexShader: `attribute float end; uniform float t; varying float a; void main(){ vec3 p = position; p.y = mod(p.y - t * 34., 30.); p.y += end * .85; a = 1. - end * .8; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`, fragmentShader: `varying float a; void main(){ gl_FragColor = vec4(vec3(.34, .42, .52) * a * .34, 1.); }` });
    this.lines = new THREE.LineSegments(g, this.mat); this.lines.frustumCulled = false; scene.add(this.lines);
  }
  step(t) { this.mat.uniforms.t.value = t; }
}
export class Puffs {
  constructor(scene, max = 260) {
    this.max = max; this.list = []; const g = new THREE.BufferGeometry(); this.p = new Float32Array(max * 3); this.c = new Float32Array(max * 4); this.s = new Float32Array(max);
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('col', new THREE.BufferAttribute(this.c, 4)); g.setAttribute('size', new THREE.BufferAttribute(this.s, 1)); this.g = g;
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { map: { value: dotTexture() }, h: { value: 700 } }, vertexShader: `attribute vec4 col; attribute float size; uniform float h; varying vec4 c; void main(){ c = col; vec4 v = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * v; gl_PointSize = min(400., size * h / max(.2, -v.z)); }`, fragmentShader: `uniform sampler2D map; varying vec4 c; void main(){ gl_FragColor = vec4(c.rgb, c.a * texture2D(map, gl_PointCoord).a); }` });
    this.mat = m; this.points = new THREE.Points(g, m); this.points.frustumCulled = false; scene.add(this.points);
  }
  add(p, v, color, life, s0, s1, alpha, fall = 0) { if (this.list.length < this.max) this.list.push({ p: p.clone(), v, color, life, t: 0, s0, s1, alpha, fall }); }
  step(dt) {
    const L = this.list; for (let i = L.length - 1; i >= 0; i--) { const q = L[i]; q.t += dt; if (q.t >= q.life) { L[i] = L[L.length - 1]; L.pop(); continue; } q.v.y -= q.fall * dt; q.p.addScaledVector(q.v, dt); }
    L.forEach((q, i) => { const u = q.t / q.life; this.p.set([q.p.x, q.p.y, q.p.z], i * 3); this.c.set([...q.color, q.alpha * Math.min(1, u * 6) * (1 - u)], i * 4); this.s[i] = q.s0 + (q.s1 - q.s0) * u; });
    this.g.setDrawRange(0, L.length); for (const k of ['position', 'col', 'size']) this.g.attributes[k].needsUpdate = true;
  }
}
