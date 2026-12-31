// The live 3D duel in Mole Hills. The guardian's chest is a working gas model:
// piston height is volume, particle count is amount, particle speed is temperature.
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { item } from './items.js';
import { T, S, RoundedBoxGeometry, rim, rimI, reseed, density, R, rr, M, SM, C, mix, glow, brass, G, mesh, cyl, box, ico, tor, jit, rock, inst, island, put, fluff, lantern, gear, alembic, cloud, SK, athanor, hero2, pet, PETS, halo, envmap } from './models.js';

const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const HAIR = ['#2a1a18', '#5b3320', '#b0592f', '#e0bf80', '#7f86a8'];
const POSE = {
  idle: { wind: -.4 },
  guard: { wind: -.8, aR: [[-1.05, .15], -1.1], aL: [[-.85, .05], -1.2], sr: [.35, 0, -.6], grip: 1.15, leg: [[.28, .1], [-.2, .08]] },
  cast: { wind: -1.0, aR: [[-2.75, .25], -.1], aL: [[.35, .75], -.5], sr: [.12, 0, -.3], grip: .95, leg: [[.3, .1], [-.25, .1]] },
  cheer: { wind: -.7, happy: true, aR: [[-2.7, .42], -.15], aL: [[-2.7, .55], -.2], sr: [.1, 0, -.42], grip: .95, leg: [[.16, .2], [-.12, .2]] },
};
const HOP = 1.25; // seconds from one celebration jump to the next
const FLOOR = .6, FULL = 1.92, MAXN = 60;
const spring = (o, dt, k = 120, d = 15) => { o.v += ((o.to - o.x) * k - o.v * d) * dt; o.x += o.v * dt; return o.x; };
const sp = x => ({ x, v: 0, to: x });

// Phones get a lighter world: no post effects, fewer blades of grass, smaller shadows. `level` rises if the page crashed before.
export const isPhone = matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 600;
// In upright layouts the camera fits this box (center, width, height, viewing direction) into the space between the buttons and the panel.
const BOX = { duel: [[-.2, 1.75, .3], 5.5, 3.9, [-3.88, 2.85, 11.4]], hero: [[-1.95, 1.2, 1.55], 2.7, 2.8, [1.2, .6, 7.05]], joy: [[-1.95, 1.6, 1.55], 4.3, 3.9, [1.2, .5, 7.05]] };

export function start(canvas, look, level = 0, lite = isPhone || level > 0) {
  // On phones, small repeated spheres (hair curls, clouds, gas) use far fewer triangles.
  const slim = o => { if (lite) o.traverse(m => { const p = m.geometry?.parameters; if (m.isInstancedMesh && m.geometry.type === 'SphereGeometry' && p.widthSegments > 10) { m.geometry.dispose(); m.geometry = new T.SphereGeometry(p.radius, 9, 7); } }); return o; };
  const light = o => { if (lite) o.traverse(m => { const p = m.geometry?.parameters; if (m.geometry?.type === 'SphereGeometry' && p.widthSegments > 16) { m.geometry.dispose(); m.geometry = new T.SphereGeometry(p.radius, 14, 10, p.phiStart, p.phiLength, p.thetaStart, p.thetaLength); } }); return o; };
  // ---------- light and sky
  const tex = document.createElement('canvas'); tex.width = 4; tex.height = 512;
  const x2 = tex.getContext('2d');
  const bg = new T.CanvasTexture(tex); bg.colorSpace = T.SRGBColorSpace; S.background = bg;
  S.fog = new T.Fog('#c26a5c', 13, 48);
  const sun = new T.DirectionalLight('#ffc188', 2.9); sun.position.set(7, 12, 8); sun.castShadow = true; sun.shadow.mapSize.setScalar(lite ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, far: 40 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
  const hemi = new T.HemisphereLight('#b5a5ff', '#6b3d44', .9); S.add(sun, hemi);
  rim.value.set('#ffb070'); rimI.value = .5;

  // ---------- arena
  const g = G(); S.add(g); density(lite ? .16 : .45); reseed(7);
  const isle = put(g, island(9.5, '#a87a56', '#6b4648', { grass: .5, flowers: .5, fc: ['#ffd27a', '#ff9f6a', '#ffe9c0'], clear: [[0, 0, 5.2]] }), 0, -.02, 0);
  const tiles = [];
  for (let r = 0; r < 7; r++) { const n = 6 + r * 7; for (let i = 0; i < n; i++) { const a = i / n * 6.2832 + r * .3, q = .35 + r * .78; tiles.push({ p: [Math.cos(a) * q, .015 + rr(0, .03), Math.sin(a) * q], r: [0, -a, 0], s: [.7, 1, q * 6.2832 / n * .94], c: mix('#86685f', '#b18f7c', R()) }); } }
  const tileM = M('#ffffff').clone(); tileM.onBeforeCompile = M('#ffffff').onBeforeCompile; inst(new RoundedBoxGeometry(1, .12, 1, lite ? 1 : 2, .04), tileM, tiles, g);
  const ringM = new T.MeshBasicMaterial({ color: C('#ffb454').multiplyScalar(1.6) });
  mesh(tor(4.1, .05, 8, 120), ringM, 0, .075, 0, g).rotation.x = 1.57;
  const props = { mole: G() }; g.add(props.mole); put(props.mole, athanor(), -6, 0, -5.8, 1.35, .5); put(props.mole, alembic('#46d9c5'), 6.6, 0, -3.4, 1.35, -.5); put(props.mole, alembic('#c77bff'), -3.6, 0, -4.7, 1, .4);
  for (const [x, z] of [[-4.7, .2], [4.9, .8], [-1.9, -4.9], [4, -4.2]]) put(g, lantern('#ffb04a', 1.6), x, 0, z, 1, x < 0 ? 0 : 3.14);
  for (let i = 0; i < 13; i++) put(g, rock(rr(.35, .95), '#8b7078'), -9 + i * 1.45, .1, -7.4 + rr(-.6, .6));
  const sky = []; for (let i = 0; i < 8; i++) sky.push(put(S, cloud('#f0a58c'), rr(-22, 22), rr(5, 10), rr(-30, -22), rr(1.4, 2.4)));
  const sea = []; for (let i = 0; i < 90; i++) { const a = rr(0, 6.28), d = rr(13, 42), k = rr(1.6, 4); sea.push({ p: [Math.cos(a) * d, -6 + rr(-1, .6), Math.sin(a) * d - 8], s: [k * 1.3, k * .7, k], c: mix('#e09a86', '#ffc6a0', R()) }); }
  const seaM = new T.MeshStandardMaterial({ roughness: 1 }); inst(new T.SphereGeometry(1, 14, 10), seaM, sea, S).castShadow = false;
  const warm = new T.PointLight('#ffb04a', 14, 8, 1.6); warm.position.set(1.35, 1.5, 1); S.add(warm);
  const spell = new T.PointLight('#43e0c8', 1.2, 6, 1.6); spell.position.set(-1.0, 2.2, 2.3); S.add(spell);

  // ---------- guardian
  const w = G(); put(g, w, 1.35, .05, -.7, 1.05, -.3); reseed(4242);
  const st = '#77697f', stl = '#857690';
  mesh(jit(new T.CylinderGeometry(1.18, 1.4, .5, 14, 2), .035), M(st), 0, .25, 0, w); mesh(cyl(1.2, 1.2, .07, 40), brass, 0, .53, 0, w);
  mesh(new T.CylinderGeometry(1, 1, 2.25, 48, 1, true), SM('#c6fff6', { transparent: true, opacity: .13, roughness: .03, metalness: .1, side: T.DoubleSide, depthWrite: false }), 0, 1.66, 0, w);
  for (const y of [.6, 2.8]) mesh(tor(1.02, .07, 12, 56), brass, 0, y, 0, w).rotation.x = 1.57;
  for (let i = 0; i < 4; i++) { const a = .785 + i * 1.5708; mesh(cyl(.045, .045, 2.2, 12), brass, Math.cos(a) * 1.03, 1.7, Math.sin(a) * 1.03, w); }
  const pis = G(); w.add(pis);
  mesh(cyl(.95, .95, .15, 44), SM('#c98f45', { metalness: .6, roughness: .3 }), 0, 0, 0, pis); mesh(tor(.95, .03, 10, 48), SM('#6b4a35'), 0, 0, 0, pis).rotation.x = 1.57;
  const rod = mesh(cyl(.1, .1, 1, 16), brass, 0, 2.7, 0, w);
  const h = G(); h.position.set(0, 3.26, 0); w.add(h);
  mesh(jit(box(1.55, .78, 1.25), .02), M(stl), 0, 0, 0, h); mesh(jit(box(1.72, .2, 1.4), .02), M(st), 0, .42, .02, h); mesh(jit(box(1.3, .16, .2), .015), M(st), 0, .2, .62, h);
  const eyeM = new T.MeshBasicMaterial({ color: C('#ffd873').multiplyScalar(2.4) }), eyes = [];
  for (const s of [-1, 1]) {
    const e = mesh(box(.26, .12, .06), eyeM, s * .36, .03, .64, h); eyes.push(e);
    mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[0, 0, 0], [s * .2, .2, 0], [s * .24, .5, .02], [s * .12, .78, .05]].map(a => new T.Vector3(...a))), 18, .075, 10), brass, s * .66, .42, 0, h); mesh(ico(.075, 2), brass, s * .78, 1.2, .05, h);
  }
  for (let i = 0; i < 5; i++) mesh(box(.06, .13, .03), M('#4d4256'), -.24 + i * .12, -.21, .635, h);
  for (const s of [-1, 1]) {
    mesh(jit(ico(.42, 1), .035), M(stl), s * 1.45, 2.66, 0, w); mesh(tor(.3, .05, 10, 28), brass, s * 1.55, 2.3, .05, w).rotation.set(1.5, s * .2, 0);
    mesh(jit(cyl(.22, .29, .85, 12), .02), M(st), s * 1.62, 1.92, .14, w).rotation.x = -.2; mesh(jit(ico(.4, 1), .035), M(stl), s * 1.66, 1.22, .34, w);
    for (let i = 0; i < 3; i++) mesh(jit(box(.17, .3, .2), .012), M(st), s * 1.66 + (i - 1) * .2, .95, .52, w);
  }
  fluff([[-.5, .56, .1, .2], [.1, .54, -.25, .26], [.55, .54, .25, .17]], '#7fae55', 300, .07, h);
  // pressure dial on the plinth
  const dial = G(); dial.position.set(0, .3, 1.36); dial.rotation.x = -.12; w.add(dial);
  mesh(cyl(.34, .34, .08, 36), brass, 0, 0, 0, dial).rotation.x = 1.57; mesh(new T.CircleGeometry(.28, 36), SM('#fff4dc'), 0, 0, .045, dial);
  for (let i = 0; i < 7; i++) { const a = 2.2 - i * .733; mesh(box(.02, .06, .01), SM('#4d3a34'), Math.sin(-a) * .22, Math.cos(a) * .22, .052, dial).rotation.z = a; }
  const needle = G(); needle.position.z = .06; dial.add(needle); mesh(box(.03, .22, .012), SM('#c43f2b'), 0, .09, 0, needle); mesh(cyl(.035, .035, .03, 16), brass, 0, 0, 0, needle).rotation.x = 1.57;
  // gas
  const gasM = new T.MeshBasicMaterial(), gas = new T.InstancedMesh(new T.SphereGeometry(.062, 14, 10), gasM, MAXN); w.add(gas);
  const mol = Array.from({ length: MAXN }, () => { const a = rr(0, 6.28), q = Math.sqrt(R()) * .84, d = new T.Vector3(rr(-1, 1), rr(-1, 1), rr(-1, 1)).normalize(); return { p: new T.Vector3(Math.cos(a) * q, rr(.7, 2.3), Math.sin(a) * q), d, k: 0 }; });
  const vol = sp(1), amt = sp(24), temp = sp(1), pre = sp(1);

  // ---------- hero, with one model per pose
  const heroes = {}, heroG = G(); let accent = C('#ff9a5c');
  put(g, heroG, -1.95, .06, 1.55, 1, 1.45);
  // ---------- regions: same arena and guardian, with each land's own sky, light, ground, weather, and landmarks
  const LAND = {
    mole: { sky: ['#2b1f4d', '#a34f5c', '#ffb27c'], fog: '#c26a5c', sun: ['#ffc188', 2.9], hemi: ['#b5a5ff', '#6b3d44', .9], ground: '#a87a56', tile: '#a1857a', cloud: '#f0a58c', mote: '#ffb45a', drift: 1, rim: '#ffb070' },
    joule: { sky: ['#0f1a3c', '#38558c', '#a9c4e6'], fog: '#7f9dca', sun: ['#d6e4ff', 2.5], hemi: ['#a9c4ff', '#3c4a6c', 1.1], ground: '#d5e2f4', tile: '#8f9dbc', cloud: '#5f6c90', mote: '#ffffff', drift: -4, rim: '#a9ccff' },
    gene: { sky: ['#2c6b86', '#8ac4a4', '#f4edb4'], fog: '#a6cda0', sun: ['#fff0b8', 2.8], hemi: ['#d8f0c8', '#4c6a3c', 1], ground: '#69a24c', tile: '#98a688', cloud: '#eef6dc', mote: '#e6ff94', drift: .6, rim: '#f2ffb4' },
    peer: { sky: ['#3a74c4', '#9ac4ea', '#fff0d2'], fog: '#cbdcea', sun: ['#fff0cc', 3], hemi: ['#d6e6ff', '#7a6a50', 1], ground: '#93bf5c', tile: '#cbb899', cloud: '#ffffff', mote: '#ffe9a0', drift: .5, rim: '#ffe6b0' },
    star: { sky: ['#070b2c', '#2a2c70', '#6f86bc'], fog: '#39457e', sun: ['#bccaff', 2], hemi: ['#96a4ff', '#2f3c5c', 1.1], ground: '#5c8f88', tile: '#8584b0', cloud: '#6d6cae', mote: '#cfe0ff', drift: .3, rim: '#c0b4ff' },
  };
  const tree = (c, k = 1) => { const t = G(); mesh(cyl(.12, .2, 1.3, 9), M('#6b4a35'), 0, .65, 0, t); fluff([[0, 1.9, 0, .8], [.5, 1.55, .1, .55], [-.5, 1.6, -.1, .55]], c, 420, .12, t); t.scale.setScalar(k); return t; };
  const pine = (k = 1) => { const t = G(); mesh(cyl(.09, .13, .6, 8), M('#5a4438'), 0, .3, 0, t); for (let i = 0; i < 3; i++) mesh(new T.ConeGeometry(.75 - i * .19, .95, 9), M(['#4d6f78', '#668a92', '#d9e6f2'][i]), 0, .85 + i * .55, 0, t); t.scale.setScalar(k); return t; };
  const BUILD = {
    joule(p) { const a = gear(1.5, brass, 16); a.position.set(-5.8, 1.5, -5); a.rotation.set(1.57, 0, .3); p.add(a); const b = gear(.95, SM('#b8693c', { metalness: .6, roughness: .35 }), 12); b.position.set(-3.9, .9, -5.2); b.rotation.set(1.57, 0, 0); p.add(b); const c = G(); mesh(cyl(.5, .7, .4, 10), M('#5a6684'), 0, .2, 0, c); mesh(cyl(.16, .22, 2.1, 14), brass, 0, 1.4, 0, c); for (let i = 0; i < 8; i++) mesh(tor(.3, .05, 8, 24), SM('#d0723c', { metalness: .7, roughness: .3 }), 0, .7 + i * .18, 0, c).rotation.x = 1.57; mesh(ico(.4, 3), glow('#9fd0ff', 1.8), 0, 2.75, 0, c); put(p, c, 6, 0, -3.6, 1.15); for (const [x, z, k] of [[-7.4, -2.6, 1.1], [-2.2, -6.4, 1.3], [3.6, -6.4, 1.5], [7.6, -1, 1], [5.2, -6, 1.1]]) put(p, pine(k), x, 0, z); },
    gene(p) { for (const [x, z, k, c] of [[-6, -5, 1.7, '#5f9e3e'], [-4, -6, 1.3, '#7ab648'], [5.8, -4.4, 1.6, '#4f9148'], [7.6, -1.6, 1.1, '#8cc152'], [3.4, -6.6, 1.3, '#6aa84a'], [-7.8, -1.8, 1.1, '#e79ab0']]) put(p, tree(c, k), x, 0, z); const h2 = G(); for (let i = 0; i < 18; i++) { const a = i * .5, y = .3 + i * .15; for (const s of [0, Math.PI]) mesh(ico(.09, 2), glow(s ? '#8fd8ff' : '#ffd27a', .9), Math.cos(a + s) * .45, y, Math.sin(a + s) * .45, h2); const b = mesh(cyl(.025, .025, .9, 6), M('#f3ead2'), 0, y, 0, h2); b.rotation.set(0, -a, 1.57); } put(p, h2, -4.6, 0, -2.6, 1.05); },
    peer(p) { const o = G(); mesh(cyl(1.5, 1.6, 1.7, 24), M('#f1e4cc'), 0, .85, 0, o); mesh(new T.SphereGeometry(1.5, 28, 14, 0, 6.29, 0, 1.57), SM('#3f8f8a', { roughness: .4 }), 0, 1.7, 0, o); const t = mesh(cyl(.2, .28, 1.9, 16), brass, .7, 2.9, .5, o); t.rotation.set(.5, 0, -.8); for (const x of [-.6, .2]) mesh(box(.36, .55, .06), glow('#ffd98f', 1.5), x, .95, 1.5, o); put(p, o, -5.8, 0, -5.2, 1.2, .5); const stack = (x, z, k) => { const b = G(); ['#c65243', '#3f8f8a', '#e0a950', '#5a6db8'].forEach((c, i) => { const m = mesh(box(1.1, .2, .8), M(c), 0, .1 + i * .21, 0, b); m.rotation.y = i * .35; }); put(p, b, x, 0, z, k); }; stack(5.8, -3.4, 1.2); stack(-3.5, -5, .9); for (const [x, z, k, c] of [[3.6, -6.2, 1.3, '#e8923c'], [7.4, -1.4, 1.1, '#e7879c'], [-7.8, -2, 1, '#8cc152']]) put(p, tree(c, k), x, 0, z); },
    star(p) { const v = G(); mesh(jit(new T.CylinderGeometry(.5, 2, 2.3, 12, 3), .09), M('#6b4852'), 0, 1.15, 0, v); mesh(cyl(.42, .42, .08, 16), glow('#ff8a3a', 1.8), 0, 2.31, 0, v); put(p, v, -5.8, 0, -5.4, 1.3); const c = G(); for (const [x, z, k, r] of [[0, 0, 1.5, .1], [.5, .2, 1, -.35], [-.45, .15, .9, .4]]) { const m = mesh(new T.OctahedronGeometry(.4), SM('#b4a6ff', { emissive: '#6a5ce0', emissiveIntensity: .7, roughness: .2, flatShading: true }), x, k * .75, z, c); m.scale.set(.7, k * 1.9, .7); m.rotation.z = r; } put(p, c, 5.9, 0, -3.4, 1.15); put(p, c.clone(), -3.6, 0, -4.6, .7); const s = G(); const m = new T.MeshBasicMaterial({ color: C('#ffffff').multiplyScalar(1.5), fog: false }), L = []; for (let i = 0; i < 170; i++) { const k = rr(.04, .13); L.push({ p: [rr(-38, 38), rr(3, 26), rr(-46, -40)], s: [k, k, k] }); } inst(new T.OctahedronGeometry(1), m, L, s).castShadow = false; p.add(s); },
  };
  let where = '';
  function theme(id, hero) {
    if (hero !== cls) { cls = hero; dress(look); } if (id === where) return; where = id; const l = LAND[id];
    const gr = x2.createLinearGradient(0, 0, 0, 512); l.sky.forEach((c, i) => gr.addColorStop([0, .55, 1][i], c)); x2.fillStyle = gr; x2.fillRect(0, 0, 4, 512); bg.needsUpdate = true;
    S.fog.color.set(l.fog); sun.color.set(l.sun[0]); LIGHT.sun = l.sun[1]; hemi.color.set(l.hemi[0]); hemi.groundColor.set(l.hemi[1]); LIGHT.hemi = l.hemi[2]; rim.value.set(l.rim); moteM.color.set(l.mote).multiplyScalar(l.drift < 0 ? 1.1 : 2); drift = l.drift;
    const ratio = (m, want, base) => { const a = C(want), b = C(base); m.color.setRGB(a.r / b.r, a.g / b.g, a.b / b.b); };
    isle.traverse(m => { if (m.isMesh && m.material.color && !(m.geometry instanceof T.IcosahedronGeometry)) ratio(m.material, l.ground, LAND.mole.ground); }); ratio(tileM, l.tile, LAND.mole.tile); ratio(seaM, l.cloud, '#f0a58c');
    sky.forEach(c => c.traverse(m => { if (m.isMesh) { if (!m.userData.own) { m.material = m.material.clone(); m.userData.own = true; } ratio(m.material, l.cloud, '#f0a58c'); } }));
    if (!props[id]) { reseed(99); props[id] = G(); BUILD[id](props[id]); g.add(props[id]); props[id].traverse(m => { if (m.material?.envMapIntensity !== undefined) m.material.envMapIntensity = .45; }); } for (const k in props) props[k].visible = k === id;
  }
  const LIGHT = { sun: 2.9, hemi: .9 };
  function dress(l) {
    look = l; if (friend?.userData.id !== (l.pet ?? undefined)) { if (friend) { S.remove(friend); friend.traverse(m => { if (m.isMesh) m.geometry.dispose(); }); } friend = l.pet ? light(pet(l.pet)) : null; if (friend) { friend.userData.id = l.pet; friend.scale.setScalar(1.15); S.add(friend); joy.v = 5; } }
    trail = l.trail ? { id: l.trail, colors: item(l.trail).colors.map(c => C(c).multiplyScalar(1.35)) } : null; for (const k in heroes) { heroG.remove(heroes[k]); heroes[k].traverse(m => { if (m.isMesh) m.geometry.dispose(); }); }
    for (const k in POSE) { reseed(777); const m = hero2(cls, { skin: SK[l.skin], style: l.style, hair: HAIR[l.hair], cape: item(l.cape)?.colors[0], ...POSE[k] }); m.visible = k === pose; heroes[k] = slim(m); heroG.add(m); }
    squash.v = -3; sun.shadow.needsUpdate = true;
  }
  let friend = null, trail = null, yaw = .43, yawV = 0, owe = 0; const joy = sp(0);
  let cls = 'alch', pose = 'idle'; const squash = sp(1), lean = sp(0);
  const setPose = k => { if (k === pose) return; pose = k; for (const n in heroes) heroes[n].visible = n === k; squash.x = .9; squash.v = 2; };
  dress(look);
  const shieldM = new T.MeshBasicMaterial({ color: accent.clone(), transparent: true, opacity: 0, side: T.DoubleSide, depthWrite: false, blending: T.AdditiveBlending });
  const shield = mesh(new T.SphereGeometry(1.35, 36, 22, -.9, 1.8, .5, 2), shieldM, -1.85, 1.2, 1.4, g); shield.rotation.y = 3.57; let shieldTo = 0;

  // ---------- effects
  const N = 260, sparkM = new T.MeshBasicMaterial(), sparks = new T.InstancedMesh(new T.OctahedronGeometry(1), sparkM, N); sparks.frustumCulled = false; S.add(sparks);
  const sk = Array.from({ length: N }, () => ({ p: new T.Vector3(0, -50, 0), v: new T.Vector3(), life: 0, max: 1, s: 0, g: 0 })); let si = 0;
  const cWhite = C('#ffffff'), tmpC = C('#fff');
  for (let i = 0; i < N; i++) sparks.setColorAt(i, cWhite);
  const emit = (p, v, life, s, c, grav = 0) => { const q = sk[si]; q.p.copy(p); q.v.copy(v); q.life = q.max = life; q.s = s; q.g = grav; sparks.setColorAt(si, c); si = (si + 1) % N; };
  const heart = new T.Vector3(1.35, 1.8, -.7), vv = new T.Vector3(), pp = new T.Vector3();
  const rings = [0, 1, 2].map(() => { const m = mesh(tor(1, .03, 8, 90), new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending }), 1.35, .14, -.7, g); m.rotation.x = 1.57; m.castShadow = false; m.userData.t = 9; return m; });
  const bc = document.createElement('canvas'); bc.width = 64; bc.height = 128; const bx = bc.getContext('2d'), px = bx.createImageData(64, 128);
  for (let y = 0; y < 128; y++) for (let x = 0; x < 64; x++) { const k = Math.exp(-(((x - 31.5) / 13) ** 2)) * Math.min(1, (127 - y) / 26) * Math.min(1, y / 70), i = (y * 64 + x) * 4; px.data[i] = px.data[i + 1] = px.data[i + 2] = 255; px.data[i + 3] = k * 255; }
  bx.putImageData(px, 0, 0);
  const beam = mesh(new T.PlaneGeometry(4.4, 9), new T.MeshBasicMaterial({ map: new T.CanvasTexture(bc), transparent: true, opacity: 0, depthWrite: false, fog: false, blending: T.AdditiveBlending }), 1.35, 4.4, -1.9, g); beam.castShadow = false; let beamTo = 0;
  const bolt = G(); mesh(new T.SphereGeometry(.13, 18, 14), new T.MeshBasicMaterial({ color: C('#ffffff').multiplyScalar(2) }), 0, 0, 0, bolt); const bh = halo('#ffd9b0', 1); bolt.add(bh); bolt.visible = false; S.add(bolt); let boltT = -1, onHit = null;
  const from = new T.Vector3(-1.5, 2.5, 1.9), mid = new T.Vector3(-.2, 3.7, 1.8);
  const motes = Array.from({ length: 70 }, () => ({ x: rr(-6, 6), y: rr(.2, 5.5), z: rr(-5, 4), k: rr(.2, .7), s: rr(.012, .032) }));
  const moteI = new T.InstancedMesh(new T.IcosahedronGeometry(1, 0), new T.MeshBasicMaterial(), motes.length); let drift = 1; const moteM = moteI.material; moteI.frustumCulled = false; S.add(moteI);
  const dusk = sp(0), glowS = sp(0), shake = { t: 0 }; let awake = false;

  // ---------- renderer
  const r = new T.WebGLRenderer({ canvas, antialias: lite, powerPreference: 'high-performance' });
  r.shadowMap.enabled = level < 1; r.shadowMap.type = lite ? T.PCFShadowMap : T.PCFSoftShadowMap; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = .95;
  S.environment = envmap(r, '#6a5aa8', '#ff9d64', '#5b3d42');
  S.traverse(m => { if (m.material?.envMapIntensity !== undefined) m.material.envMapIntensity = .45; });
  const cam = new T.PerspectiveCamera(38, 1, .1, 120);
  const rt = lite ? null : new T.WebGLRenderTarget(4, 4, { samples: 4, type: T.HalfFloatType }), comp = lite ? null : new EffectComposer(r, rt);
  const bloom = new UnrealBloomPass(new T.Vector2(4, 4), .4, .75, .9);
  const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, dusk: { value: 0 }, acc: { value: accent }, lift: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform sampler2D tDiffuse;uniform float dusk,lift;uniform vec3 acc;varying vec2 u;void main(){vec3 c=texture2D(tDiffuse,u).rgb;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.08-dusk*.62);c=mix(c,c*vec3(.66,.64,.86),dusk);c+=vec3(.035,.012,.05)*(1.-smoothstep(0.,.45,l));float v=pow(length(u-.5)*1.25,2.6);c*=1.-(.32+dusk*.25)*v;c+=acc*lift*v*.9;gl_FragColor=vec4(c,1.);}' });
  if (comp) { comp.addPass(new RenderPass(S, cam)); comp.addPass(bloom); comp.addPass(new OutputPass()); comp.addPass(grade); }
  // The light version draws straight to the screen; a plain layer on top gives the vignette and the dimming after a miss.
  const veil = document.createElement('div'), night = document.createElement('div'); let dim = 0, odd = 0; if (lite) { veil.id = 'veil'; night.id = 'night'; canvas.after(veil, night); document.body.classList.add('lite'); r.shadowMap.autoUpdate = false; }
  const paint = dt => { if (comp) return comp.render(dt); if (++odd % 2) r.shadowMap.needsUpdate = true; r.render(S, cam); const d = Math.round(Math.max(0, Math.min(1, dusk.x)) * 20) / 20; if (d !== dim) night.style.opacity = dim = d; };

  // ---------- camera: one framing for each screen shape
  let shot = 'far', drag = { x: 0, y: 0 }; const camP = new T.Vector3(), camL = new T.Vector3(), wantP = new T.Vector3(), wantL = new T.Vector3();
  let ratio = Math.min(devicePixelRatio || 1, level ? 1.25 : 2), wide = true, W = 0, H = 0;
  const free = { top: 0, bottom: 0 }, floor = Math.min(devicePixelRatio || 1, 1.25); let lift = 0, liftTo = 0;
  function frame() {
    const a = W / H; wide = a > 1.05; liftTo = 0; S.fog.near = 13; const b = !wide && free.bottom && BOX[shot];
    if (b) {
      const room = Math.max(120, free.bottom - free.top), px = Math.min((W - 24) / b[1], room / b[2]), D = H / (2 * Math.tan(cam.fov * Math.PI / 360) * px);
      wantL.set(...b[0]); wantP.set(...b[3]).setLength(D).add(wantL); liftTo = H / 2 - free.top - room / 2; S.fog.near = 13 + Math.max(0, D - 12); return;
    } const far = wide ? Math.max(1, 1.42 / a) : 1;
    if (shot === 'joy') { // keep the jump clear of the results card on every screen shape
      if (wide && H < 560) { wantP.set(1.9, 1.9, 8.8); wantL.set(.75, 1.4, 1.55); }
      else if (wide) { wantP.set(-.3, 1.9, 8.4); wantL.set(-1.3, 1.5, 1.55); }
      else if (a < .62) { wantP.set(-.75, 1.7, 17); wantL.set(-2.05, -1.05, 1.55); }
      else { wantP.set(-.75, 1.9, 12.4); wantL.set(-1.95, .25, 1.55); }
    }
    else if (shot === 'hero') { const l = wide; wantP.set(l ? .05 : -.75, 1.75, l ? 5.9 : 8.6); wantL.set(l ? -1.2 : -1.95, l ? 1.14 : .62, 1.55); }
    else if (shot === 'far') { wantP.set(-5, 6.5, 17); wantL.set(0, 2.4, 0); }
    else if (wide) { wantP.set(-.15, 2.5, 11.6 * far); wantL.set(-.05, 1.22, 0); }
    else { const k = Math.max(1, .52 / a); wantP.set(-4.1 * k, 3.8, 11.6 * k); wantL.set(-.22, .95, .2); }
  }
  function size() { W = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight; r.setPixelRatio(ratio); r.setSize(W, H, false); comp?.setPixelRatio(ratio); comp?.setSize(W, H); cam.aspect = W / H; cam.updateProjectionMatrix(); frame(); }
  size(); new ResizeObserver(size).observe(canvas); camP.copy(wantP); camL.copy(wantL);
  let grab = null;
  canvas.addEventListener('pointerdown', e => { grab = [e.clientX, e.clientY, drag.x, drag.y, yaw]; yawV = 0; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => { if (!grab) return; if (stage()) { const to = grab[4] + (e.clientX - grab[0]) / 110; yawV = Math.max(-9, Math.min(9, (to - yaw) * 26)); yaw = to; return; } drag.x = Math.max(-.7, Math.min(.7, grab[2] - (e.clientX - grab[0]) / W * 1.8)); drag.y = Math.max(-.12, Math.min(.4, grab[3] + (e.clientY - grab[1]) / H)); });
  for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, () => { grab = null; });

  // ---------- loop
  const o = new T.Object3D(); let on = false, last = 0, t = 0, slow = 0, frames = 0, acc = 0, spin = 0; const stats = { fps: 0, ratio };
  // End of a quest: the hero jumps for joy, spinning on every third jump, while the companion hops in between.
  const stage = () => shot === 'hero' || shot === 'joy', leap = s => { if (calm || s < 0) return 0; const u = (s % HOP) / HOP; return u < .18 || u > .74 ? 0 : 4 * ((u - .18) / .56) * (1 - (u - .18) / .56); };
  let joyT = 0, landed = 0; const PAPER = ['#ffffff', '#ffd873', '#ff9fbc', '#8fd8ff', '#a5dd7c'];
  function party(dt) {
    joyT += dt; const n = Math.floor(joyT / HOP), u = joyT % HOP / HOP, up = leap(joyT); heroG.position.y = .06 + up * .62;
    if (!calm) {
      const bend = u < .18 ? Math.sin(u / .18 * Math.PI) * .13 : u > .74 ? Math.sin((u - .74) / .26 * Math.PI) * .1 : -up * .05; heroG.scale.set(1 + bend * .5, 1 - bend, 1 + bend * .5);
      if (n % 3 === 2 && up > 0) heroG.rotation.y = yaw + ss((u - .18) / .56) * 6.2832; heroG.rotation.z = up ? Math.sin(joyT * 5) * .04 : 0;
      if (u > .74 && landed <= n) { landed = n + 1; for (let i = 0; i < 12; i++) { const a = rr(0, 6.28); emit(pp.set(heroG.position.x + Math.cos(a) * .3, .12, heroG.position.z + Math.sin(a) * .3), vv.set(Math.cos(a) * 1.3, .5, Math.sin(a) * 1.3), .55, rr(.016, .034), tmpC.copy(accent).multiplyScalar(1.3), 1.5); } }
      for (paper += dt * (joyT < 4 ? 34 : 9); paper >= 1; paper--) emit(pp.set(heroG.position.x + rr(-1.9, 2.3), rr(3, 3.9), heroG.position.z + rr(-1.4, 1)), vv.set(rr(-.4, .4), rr(-.5, -.1), rr(-.3, .3)), 2.7, rr(.03, .055), i3() ? tmpC.set(PAPER[Math.floor(R() * PAPER.length)]) : tmpC.copy(accent), .32);
    }
  }
  let paper = 0; const i3 = () => R() < .7, ss = x => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
  // The companion hops or floats beside the hero, cheers on a right answer, and droops on a miss.
  const MASCOT = { mole: 'mole', joule: 'cloud', peer: 'owl', gene: 'axolotl', star: 'star' }, crew = {}, SEATS = [[-2.95, 1.75], [-.95, 1.6], [-3.55, .9], [-.35, .8], [-2.6, .2]], LEFT = [[-2.95, 1.75], [-3.7, 1.2], [-2.75, .3], [-1.15, .5], [-4.3, 1.9]];
  function act(p, x, z, turn, height, beat) {
    const fly = p.userData.fly, b = p.userData.body, hop = fly ? Math.sin(t * 1.9 + x) * .06 : Math.abs(Math.sin(t * 2.3 + x)) * .035;
    p.position.set(x, .06 + fly * height + hop + Math.max(0, joy.x) * .4 + (shot === 'joy' ? leap(joyT - HOP * beat) * .42 : 0), z); p.rotation.y = turn; p.rotation.z = fly ? Math.sin(t * 1.2 + x) * .06 : 0;
    b.scale.set(1 + Math.max(0, dusk.x) * .06, 1 - Math.max(0, dusk.x) * .16 + Math.sin(t * 4.6) * .012, 1); b.rotation.y = joy.x * 2.2;
    b.children.forEach(m => { if (m.name) m.rotation.z = (m.name === 'wl' ? -1 : 1) * (.25 + Math.sin(t * (joy.x > .1 || shot === 'joy' ? 22 : 9)) * .22); });
  }
  function company(dt) {
    spring(joy, dt, 90, 7);
    if (friend) { const side = wide || stage(); act(friend, shot === 'joy' ? -2.95 : stage() && !wide ? -2.72 : side ? -2.95 : -1.12, side ? 1.75 : 2.35, stage() ? .4 : .75, side ? 1 : .8, .5); }
    // The region's own mascot watches the duel. All five come to the celebration, with the mascot in front.
    const star = MASCOT[where], mine = friend?.userData.id; let seat = friend ? 1 : 0;
    for (const id of Object.values(MASCOT)) {
      const here = id !== mine && (shot === 'joy' || (shot === 'duel' && id === star)); if (!here && !crew[id]) continue;
      const p = crew[id] ??= (() => { const n = light(pet(id)); n.scale.setScalar(1.15); S.add(n); return n; })(); p.visible = here; if (!here) continue; p.scale.setScalar(shot === 'duel' && !wide ? 1.5 : 1.15);
      if (shot === 'duel') act(p, wide ? 3.15 : -.5, wide ? .9 : 2.3, wide ? -.6 : -.3, wide ? 1 : .7, 0);
      else if (id === star) act(p, -1.35, 2.55, .1, .45, .35); else { const [x, z] = (wide ? LEFT : SEATS)[seat++]; act(p, x, z, x < -1.95 ? .4 : -.2, 1, .5 + seat * .17); }
    }
    if (trail) for (owe += dt * 15; owe >= 1; owe--) {
      const a = rr(0, 6.28), d = rr(.3, .75), c = trail.colors[Math.floor(R() * trail.colors.length)], at = pp.set(heroG.position.x + Math.cos(a) * d, rr(.1, 1.5), heroG.position.z + Math.sin(a) * d), k = trail.id;
      if (k === 'petals' || k === 'flurry') { at.y = rr(1.7, 2.5); emit(at, vv.set(rr(-.25, .25), -.25, rr(-.25, .25)), 2.4, k === 'petals' ? rr(.026, .042) : rr(.014, .03), c, .18); }
      else if (k === 'static') emit(at, vv.set(rr(-1.6, 1.6), rr(-1, 1.6), rr(-1.6, 1.6)), .38, rr(.016, .034), c);
      else if (k === 'stardust') emit(at, vv.set(-Math.sin(a) * .9, .35, Math.cos(a) * .9), 1.7, rr(.014, .034), c);
      else if (k === 'fireflies') { if (R() < .55) emit(at, vv.set(rr(-.3, .3), rr(-.1, .3), rr(-.3, .3)), 2.8, rr(.018, .03), c); }
      else if (k === 'bubbles') { if (R() < .6) emit(at, vv.set(rr(-.15, .15), rr(.4, .8), rr(-.15, .15)), 2.2, rr(.03, .055), c); }
      else emit(at, vv.set(rr(-.2, .2), rr(.5, 1.1), rr(-.2, .2)), 1.5, rr(.015, .034), c);
    }
  }
  function step(dt) {
    t += dt; spin += dt;
    spring(vol, dt, 60, 13); spring(amt, dt, 60, 14); spring(temp, dt, 40, 12); spring(pre, dt, 50, 7); spring(dusk, dt, 60, 15); spring(glowS, dt, 40, 9); spring(squash, dt, 260, 16); spring(lean, dt, 110, 13);
    const top = FLOOR + .08 + vol.x * FULL * .96; pis.position.y = top; rod.scale.y = Math.max(.05, 2.95 - top); rod.position.y = (2.95 + top) / 2;
    const v = Math.sqrt(Math.max(.05, temp.x)) * 1.5, hi = top - .15, lo = FLOOR + .08;
    for (let i = 0; i < MAXN; i++) {
      const m = mol[i]; m.k += ((i < Math.round(amt.x) ? 1 : 0) - m.k) * Math.min(1, dt * 6); m.p.addScaledVector(m.d, v * dt);
      if (m.p.y > hi) { m.p.y = hi; m.d.y = -Math.abs(m.d.y); } else if (m.p.y < lo) { m.p.y = lo; m.d.y = Math.abs(m.d.y); }
      const q = Math.hypot(m.p.x, m.p.z); if (q > .86) { const nx = m.p.x / q, nz = m.p.z / q, dn = m.d.x * nx + m.d.z * nz; if (dn > 0) { m.d.x -= 2 * dn * nx; m.d.z -= 2 * dn * nz; } m.p.x = nx * .86; m.p.z = nz * .86; }
      o.position.copy(m.p); o.rotation.set(0, 0, 0); o.scale.setScalar(Math.max(.001, m.k)); o.updateMatrix(); gas.setMatrixAt(i, o.matrix);
    }
    gas.instanceMatrix.needsUpdate = true;
    // Cold gas is blue, the starting gas is gold, and hot gas is red-orange.
    if (temp.x < 1) gasM.color.set('#ffb63f').lerp(tmpC.set('#4fb4ff'), Math.min(1, (1 - temp.x) * 2)); else gasM.color.set('#ffb63f').lerp(tmpC.set('#ff5a24'), Math.min(1, temp.x - 1)); gasM.color.multiplyScalar(1.15);
    needle.rotation.z = 2.2 - Math.max(0, Math.min(4.4, 4.4 * (.34 + .24 * Math.log2(Math.max(.12, pre.x)))));
    h.rotation.x = .06 + Math.sin(t * 1.1) * .018 + dusk.x * .05; h.rotation.y = Math.sin(t * .5) * .05; h.position.y = 3.26 + Math.sin(t * 1.4) * .018;
    const blink = (t % 4.2) < .13 ? .15 : 1; for (const e of eyes) e.scale.y = blink * (awake ? 1.35 : 1);
    eyeM.color.set('#ffd873').lerp(accent, Math.min(1, glowS.x)).multiplyScalar(2.2 + glowS.x);
    heroG.scale.set(1 + (1 - squash.x) * .5, squash.x + Math.sin(t * 2.1) * .006, 1 + (1 - squash.x) * .5); if (stage()) { if (!grab) { yaw += yawV * dt; yawV *= Math.exp(-dt * 2.6); } } heroG.rotation.y = stage() ? yaw : 1.45; w.visible = !stage(); if (shot === 'joy') party(dt); else heroG.position.y = .06; heroG.rotation.x = lean.x;
    company(dt); heroG.position.z = 1.55 - lean.x * -1.2;
    shieldM.opacity += (shieldTo - shieldM.opacity) * Math.min(1, dt * 8);
    sun.intensity = LIGHT.sun * (1 - dusk.x * .5) + glowS.x * .5; hemi.intensity = LIGHT.hemi * (1 - dusk.x * .3); warm.intensity = (14 + Math.sin(t * 9) * 1.2 + Math.sin(t * 23) * .8) * (1 - dusk.x * .55) + glowS.x * 12; spell.intensity = 1.2 + (boltT >= 0 ? 6 : 0);
    if (boltT >= 0) { boltT += dt * (calm ? 4 : 2.3); const k = Math.min(1, boltT), a = (1 - k) * (1 - k), b = 2 * k * (1 - k), c = k * k; bolt.position.set(from.x * a + mid.x * b + heart.x * c, from.y * a + mid.y * b + (heart.y) * c, from.z * a + mid.z * b + (heart.z + 1) * c); emit(bolt.position, vv.set(rr(-.4, .4), rr(-.4, .4), rr(-.4, .4)), .5, .04, tmpC.copy(accent).multiplyScalar(1.6)); if (k >= 1) { boltT = -1; bolt.visible = false; onHit?.(); onHit = null; } }
    for (const m of rings) { m.userData.t += dt; const k = m.userData.t / .9; if (k < 0 || k > 1) { m.material.opacity = 0; continue; } m.scale.setScalar(1.2 + k * 3.4); m.material.opacity = (1 - k) * .9; }
    beam.material.opacity += (beamTo - beam.material.opacity) * Math.min(1, dt * 5);
    for (let i = 0; i < N; i++) { const q = sk[i]; if (q.life > 0) { q.life -= dt; q.v.y -= q.g * dt; q.v.multiplyScalar(1 - dt * 1.3); q.p.addScaledVector(q.v, dt); } const k = Math.max(0, q.life / q.max); o.position.copy(q.p); o.rotation.set(t * 3 + i, t * 2 + i, 0); o.scale.setScalar(k > 0 ? q.s * Math.min(1, k * 2.2) : .0001); o.updateMatrix(); sparks.setMatrixAt(i, o.matrix); }
    sparks.instanceMatrix.needsUpdate = true; if (sparks.instanceColor) sparks.instanceColor.needsUpdate = true;
    motes.forEach((m, i) => { m.y += dt * m.k * .55 * drift; if (m.y > 5.8) m.y = .1; else if (m.y < .1) m.y = 5.8; o.position.set(m.x + Math.sin(t * m.k + i) * .35 + (m.y * .25), m.y, m.z); o.rotation.set(0, 0, 0); o.scale.setScalar(m.s); o.updateMatrix(); moteI.setMatrixAt(i, o.matrix); }); moteI.instanceMatrix.needsUpdate = true;
    sky.forEach((c, i) => { c.position.x += dt * (.12 + i * .015); if (c.position.x > 26) c.position.x = -26; });
    if (awake && Math.random() < dt * 14) emit(pp.set(heart.x + rr(-1.4, 1.4), rr(.4, 1), heart.z + rr(-1, 1.4)), vv.set(rr(-.2, .2), rr(.7, 1.5), 0), 2, rr(.02, .05), tmpC.copy(accent).multiplyScalar(1.7));
    grade.uniforms.dusk.value = Math.max(0, dusk.x); grade.uniforms.lift.value = Math.max(0, glowS.x) * .55;
    const e = 1 - Math.exp(-dt * (calm ? 60 : 3.4)); camP.lerp(wantP, e); camL.lerp(wantL, e);
    if (!grab) { drag.x *= 1 - dt * .5; drag.y *= 1 - dt * .5; }
    const sway = calm ? 0 : Math.sin(t * .23) * .025; pp.copy(camP).sub(camL).applyAxisAngle(vv.set(0, 1, 0), drag.x + sway); pp.y += drag.y * 6; cam.position.copy(camL).add(pp);
    if (shake.t > 0 && !calm) { shake.t -= dt; const k = shake.t * .16; cam.position.x += Math.sin(t * 46) * k; cam.position.y += Math.sin(t * 39) * k * .6; }
    cam.lookAt(camL); lift += (liftTo - lift) * e; if (Math.abs(lift) > .5) cam.setViewOffset(W, H, 0, lift, W, H); else if (cam.view?.enabled) cam.clearViewOffset();
  }
  function tick(now) {
    if (!on) return; requestAnimationFrame(tick); const raw = (now - last) / 1000; last = now; const dt = Math.min(.04, Math.max(0, raw));
    step(dt); paint(dt);
    // Keep it smooth: if frames stay slow, draw fewer pixels.
    acc += raw; frames++; if (acc >= 1) { stats.fps = Math.round(frames / acc); slow = stats.fps < (lite ? 27 : 42) ? slow + 1 : 0; frames = acc = 0; if (slow >= 2) { slow = 0; if (ratio > floor) { ratio = Math.max(floor, ratio * .8); stats.ratio = ratio; size(); } else if (lite && r.shadowMap.enabled) { r.shadowMap.enabled = false; S.traverse(m => { if (m.material) [m.material].flat().forEach(k => { k.needsUpdate = true; }); }); } } }
  }
  theme('mole', 'alch'); slim(S); r.compile(S, cam);
  // Phones drop the 3D picture when they need memory. Rebuild it when it returns; if it does not, the page reloads and the quest resumes.
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); setTimeout(() => { if (r.getContext().isContextLost() && !document.hidden) dispatchEvent(new Event('worldlost')); }, 2500); });
  canvas.addEventListener('webglcontextrestored', () => { S.environment = envmap(r, '#6a5aa8', '#ff9d64', '#5b3d42'); bg.needsUpdate = true; r.shadowMap.needsUpdate = true; size(); });
  document.addEventListener('visibilitychange', () => { if (on) { on = false; if (!document.hidden) api.play(); else paused = true; } else if (paused && !document.hidden) api.play(); }); let paused = false;

  const wait = ms => new Promise(f => setTimeout(f, calm ? ms * .4 : ms));
  // Small pictures drawn off screen: the hero on the map, hair choices, and companions.
  let booth = null; const album = new Map();
  let packing; const pack = () => { clearTimeout(packing); if (lite) packing = setTimeout(() => { booth?.pr.dispose(); booth?.pr.forceContextLoss(); booth = null; }, 2500); };
  function shoot(key, make, eye, at, fov, px = 560) {
    if (album.has(key)) return album.get(key);
    if (!booth) { const pr = new T.WebGLRenderer({ alpha: true, antialias: true }); pr.setPixelRatio(1); pr.toneMapping = T.ACESFilmicToneMapping; const sc = new T.Scene(); sc.environment = envmap(pr, '#c9ccff', '#ffe0b4', '#7a5a68'); const d = new T.DirectionalLight('#ffe0b4', 3); d.position.set(-4, 8, 8); sc.add(d, new T.HemisphereLight('#c9ccff', '#7a5a68', 1.1)); booth = { pr, sc, pc: new T.PerspectiveCamera(17, 1, .1, 30) }; }
    const { pr, sc, pc } = booth; pr.setSize(px, px, false); pc.fov = fov; pc.updateProjectionMatrix(); pc.position.set(...eye); pc.lookAt(...at); const m = make(); sc.add(m); pr.render(sc, pc); const url = pr.domElement.toDataURL('image/png');
    sc.remove(m); m.traverse(q => { if (q.isMesh) q.geometry.dispose(); }); if (album.size > 60) album.delete(album.keys().next().value); album.set(key, url); pack(); return url;
  }
  const model = (c, l) => { reseed(777); return hero2(c, { skin: SK[l.skin], style: l.style, hair: HAIR[l.hair], cape: item(l.cape)?.colors[0] }); };
  const portrait = (c, l) => shoot(['p', c, l.skin, l.style, l.hair, l.cape, l.pet].join(), () => { const a = G(), m = model(c, l); m.rotation.y = .3; a.add(m); if (l.pet) { const p = pet(l.pet); p.position.set(-.78, PETS[l.pet] * .95, .3); p.rotation.y = .35; p.scale.setScalar(1.1); a.add(p); } return a; }, [.1, 1.6, 9], [-.02, 1.18, 0], 17, lite ? 640 : 1000);
  const bust = (c, l) => shoot(['b', c, l.skin, l.style, l.hair].join(), () => { const m = model(c, { ...l, cape: null }); m.rotation.y = .5; return m; }, [0, 2.0, 5], [-.03, 1.93, 0], 9.5, 144);
  const petPicture = id => shoot('t' + id, () => { const p = pet(id); p.rotation.y = .35; return p; }, [0, .6, 3], [0, .24, 0], 13, 144);
  const api = {
    portrait, bust, petPicture, theme,
    yaw: () => yaw, memory: () => ({ shapes: r.info.memory.geometries, textures: r.info.memory.textures }),
    turn(d) { yawV = d * 4; }, wave() { joy.v = 6; },
    show(colors = ['#ffffff']) { setPose('cast'); joy.v = 6; for (let i = 0; i < 46; i++) { const a = rr(0, 6.28); emit(pp.set(heroG.position.x + Math.cos(a) * .5, rr(.2, 1.9), heroG.position.z + Math.sin(a) * .5), vv.set(Math.cos(a) * rr(.4, 1.4), rr(.6, 2.2), Math.sin(a) * rr(.4, 1.4)), rr(.6, 1.3), rr(.02, .05), tmpC.set(colors[i % colors.length]).multiplyScalar(1.4), 1.4); } setTimeout(() => { if (shot === 'hero') setPose('idle'); }, 750); },
    stats, HAIR, SKIN: SK, dress,
    play() { paused = false; if (on) return; on = true; last = performance.now(); acc = frames = 0; requestAnimationFrame(tick); },
    stop() { on = false; paused = false; },
    draw(n = 1, show = true) { for (let i = 0; i < n; i++) step(1 / 30); if (show) paint(1 / 30); },
    // Where the picture is unobstructed, in pixels from the top.
    room(top, bottom) { if (free.top === top && free.bottom === bottom) return; free.top = top; free.bottom = bottom; frame(); }, lite,
    accent(c) { accent.set(c); spell.color.set(c); shieldM.color.set(c); ringM.color.set(c).multiplyScalar(1.3); beam.material.color.set(c); rings.forEach(m => m.material.color.set(c).multiplyScalar(1.4)); },
    shot(k, cut) { if (k === 'hero' && shot !== 'hero') { yaw = calm ? .43 : -2.9; yawV = calm ? 0 : 8.66; } if (k === 'joy') { yaw = .43; yawV = 0; joyT = 0; landed = 0; awake = false; beamTo = 0; glowS.to = 0; dusk.to = 0; shieldTo = 0; setPose('cheer'); } heroG.rotation.z = 0; if (k === 'duel' && shot !== 'duel') joy.v = 7; shot = k; drag.x = drag.y = 0; if (k === 'hero') { vol.to = 1; setPose('idle'); } frame(); if (cut) { camP.copy(wantP); camL.copy(wantL); lift = liftTo; } },
    // Show the gas before the change, then make the change. Bars are scaled so both states fit.
    set(c) { const f = k => c ? c[k][0] / c[k][1] : 1; this.gas = f; vol.to = 1 / Math.max(1, f('V')); amt.to = Math.min(40, 24) / Math.max(1, f('n') / 2); temp.to = 1; pre.to = 1; awake = false; beamTo = 0; glowS.to = 0; setPose('idle'); shieldTo = 0; },
    change() { const f = this.gas; vol.to *= f('V'); amt.to = Math.max(4, amt.to * f('n')); temp.to = f('T'); },
    async right(p, big) {
      setPose('cast'); joy.v = big ? 7 : 4.5; shieldTo = 0; dusk.to = 0; from.set(wide ? -1.55 : -1.6, 3, 1.75); boltT = 0; bolt.visible = true;
      await new Promise(f => { onHit = f; setTimeout(f, 900); });
      if (p) pre.to = p[0] / p[1]; glowS.x = 1; glowS.v = 0; glowS.to = big ? .55 : 0; if (!calm) shake.t = .2;
      rings.slice(0, big ? 3 : 2).forEach((m, i) => { m.userData.t = -i * .13; });
      for (let i = 0; i < (big ? 150 : 80); i++) { vv.set(rr(-1, 1), rr(-.3, 1.2), rr(-.4, 1)).normalize().multiplyScalar(rr(1.5, big ? 6 : 4.2)); emit(heart, vv, rr(.7, 1.6), rr(.025, .085), i % 4 ? tmpC.copy(accent).multiplyScalar(1.7) : tmpC.set('#ffffff').multiplyScalar(1.6), 1.6); }
      if (big) { awake = true; beamTo = .5; } await wait(big ? 1500 : 950); if (!big) setPose('idle');
    },
    async wrong() {
      setPose('guard'); shieldTo = .3; dusk.to = 1; lean.v = -1.6; shake.t = calm ? 0 : .28;
      for (let i = 0; i < 26; i++) { const a = rr(0, 6.28); emit(pp.set(-1.3, 1.2, 1.2), vv.set(Math.cos(a) * rr(.5, 1.8), rr(0, 1.2), Math.sin(a) * rr(.5, 1.5)), rr(.5, 1), rr(.02, .05), tmpC.set('#c9bfe6'), 1); }
      await wait(1050); dusk.to = 0; shieldTo = 0; await wait(250); setPose('idle');
    },
  };
  return api;
}

// Without 3D the quest still works: same questions, a painted scene, and the hero's picture.
export function still(canvas) {
  document.body.classList.add('still'); const im = new Image(); im.id = 'stand'; im.alt = ''; canvas.after(im); const nap = ms => new Promise(f => setTimeout(f, ms)), hop = k => { im.className = ''; void im.offsetWidth; im.className = k; }, no = () => {};
  const portrait = c => `img/h_${c}.webp`, PIC = { axolotl: 'p_axolotl', mole: 'p_mole', owl: 'p_owl' };
  return { still: true, lite: true, HAIR, SKIN: SK, stats: {}, portrait, bust: portrait, petPicture: id => `img/nb/${PIC[id] ?? 'crystal'}.webp`, theme(id, c) { im.src = portrait(c); }, accent: no, dress: no, turn: no, wave: no, play: no, stop: no, set: no, change: no, room: no, draw: no, yaw: () => 0,
    show: () => hop('hop'), shot: k => { im.className = k === 'joy' ? 'party' : ''; }, async right() { hop('hop'); await nap(900); }, async wrong() { hop('sag'); await nap(900); } };
}
