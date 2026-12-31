import { quest, make, show, TOPICS, ALL } from './questions.js';
import { GUIDE } from './guide.js';
import { ITEMS, SLOTS, PAY, item, finds } from './items.js';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids); return e; };
const wait = ms => new Promise(f => setTimeout(f, ms));
const replay = (e, cls) => { e.classList.remove(cls); void e.offsetWidth; e.classList.add(cls); };

// ---------- icons
const ICON = {
  play: 'M8 5.2v13.6L19 12z', 'map-i': 'M9 4 3 6.5V20l6-2.500 6 2.500 6-2.500V4l-6 2.500zM9 4v13.500M15 6.500V20', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.500 20.500c1-4 4-6 7.500-6s6.500 2 7.500 6',
  'help-i': 'M8.800 9a3.200 3.200 0 1 1 5 2.700c-1.200.8-1.800 1.400-1.800 2.800M12 18.400v.1', close: 'M6 6l12 12M18 6 6 18', check: 'M5 12.500l4.500 4.500L19 7.500', again: 'M4 12a8 8 0 1 0 2.500-5.800M4 4v4.500h4.500',
  up: 'M12 20V4M5 11l7-7 7 7', down: 'M12 4v16M5 13l7 7 7-7', same: 'M5 9h14M5 15h14', next: 'M4 12h16M13 5l7 7-7 7', eye: 'M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z',
  spark: 'M12 2.500c1 5.500 4 8.500 9.500 9.500-5.500 1-8.500 4-9.500 9.500-1-5.500-4-8.500-9.500-9.500 5.500-1 8.500-4 9.500-9.500z', bulb: 'M9 18h6M10 21h4M8.500 14.500A6 6 0 1 1 15.500 14.500c-.8.700-1 1.500-1 3.500h-5c0-2-.200-2.800-1-3.500z', cape: 'M9 4h6M9 4c0 6-4 9-5 16 5 1.500 11 1.500 16 0-1-7-5-10-5-16M12 9v8', sparkle: 'M9 4c.7 3.300 2.200 4.800 5.500 5.500C11.200 10.200 9.700 11.700 9 15c-.7-3.300-2.200-4.800-5.500-5.500C6.800 8.800 8.300 7.300 9 4zM17.500 13.500c.4 2 1.300 2.900 3.300 3.300-2 .4-2.900 1.300-3.300 3.300-.4-2-1.300-2.900-3.300-3.300 2-.4 2.900-1.300 3.300-3.300z', paw: 'M12 12.500c-2.500 0-5 2.500-5 5 0 1.700 1.300 2.500 2.700 2.500 1 0 1.500-.500 2.300-.500s1.300.500 2.300.500c1.400 0 2.700-.8 2.700-2.500 0-2.500-2.500-5-5-5zM5.500 9v1.500M9.300 5v2M14.700 5v2M18.500 9v1.500', lock: 'M7 11h10v8H7zM9 11V8a3 3 0 0 1 6 0v3', none: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM6.500 6.500l11 11',
  book: 'M12 6c-2-1.500-5-2-8-2v14c3 0 6 .500 8 2 2-1.500 5-2 8-2V4c-3 0-6 .500-8 2zM12 6v14', 'saved-i': 'M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6', lantern: 'M8 8h8l1.500 12h-11zM9 8a3 3 0 0 1 6 0M12 12.500v3', flask: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.800 3h10.400a2 2 0 0 0 1.800-3l-5-9V3M7.600 15h8.800', bolt: 'M13 2.500 5 14h6l-1 7.500 8-11.500h-6z', leaf: 'M5 19C4 10 10 4 20 4c0 10-6 16-15 15zM5 19l8-8',
  compass: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.800 8.200l-2.300 5.300-5.300 2.300 2.300-5.300z', lens: 'M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.300 15.300 21 21', comb: 'M4 6h16v5H4zM6 11v7M10 11v7M14 11v7M18 11v7', drop: 'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z',
};
const NS = 'http://www.w3.org/2000/svg';
for (const k in ICON) { const s = document.createElementNS(NS, 'symbol'), p = document.createElementNS(NS, 'path'); s.id = k; s.setAttribute('viewBox', '0 0 24 24'); p.setAttribute('d', ICON[k]); s.append(p); $('#icons').append(s); }
const icon = (k, cls) => { const s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', ICON[k]); s.append(p); if (cls) s.setAttribute('class', cls); return s; };

// ---------- regions: each pun names what the land tests, and each color comes from its hero
const LANDS = [
  { id: 'mole', name: 'Mole Hills', sub: 'Chemistry', hero: 'alch', acc: '#ffa566', ink: '#33170b', icon: 'flask', x: 262, y: 352 },
  { id: 'joule', name: 'Crown Joules', sub: 'Physics', hero: 'storm', acc: '#86bcff', ink: '#0c2144', icon: 'bolt', x: 946, y: 276 },
  { id: 'peer', name: 'Peer View', sub: 'Science practices and teaching', hero: 'lens', acc: '#ffd98f', ink: '#3a2708', icon: 'lens', x: 642, y: 560 },
  { id: 'gene', name: 'Gene Pool', sub: 'Life science', hero: 'green', acc: '#a5dd7c', ink: '#16300c', icon: 'leaf', x: 196, y: 680 },
  { id: 'star', name: 'Starboard Isles', sub: 'Earth and space science', hero: 'way', acc: '#bdb0ff', ink: '#1e1650', icon: 'compass', x: 1086, y: 690 },
];

// ---------- saved progress
// Every answer saves by itself: in this browser's storage, and in the player's private record when opened in Claude.
const today = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); }, DAY = 864e5;
const KEY = 'kindled', SPARE = 'kindled-spare', FRESH = { at: 0, look: { skin: 1, style: 2, hair: 0 }, region: 0, lands: {}, tally: {}, seen: {}, miss: {}, quests: {}, sparks: 0, owned: [], wear: { cape: null, trail: null, pet: null }, got: {} };
const copy = v => JSON.parse(JSON.stringify(v)), whole = (v, max) => Number.isInteger(v) && v >= 0 && v <= max;
// Read a save defensively: any damaged part falls back to a fresh value instead of breaking the game.
function clean(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null; const s = copy(FRESH);
  if (Number.isFinite(raw.at) && raw.at >= 0) s.at = raw.at;
  for (const k in s.look) if (whole(raw.look?.[k], 4)) s.look[k] = raw.look[k];
  if (whole(raw.region, 4)) s.region = raw.region;
  const lantern = l => l && whole(l.step, 3) && Number.isFinite(l.due) && l.due >= 0 ? { step: l.step, due: l.due } : null, tallied = t => Array.isArray(t) && whole(t[0], 1e6) && whole(t[1], 1e6) && t[0] <= t[1];
  for (const k in TOPICS) { const l = lantern(raw.lands?.[k]); if (l) s.lands[k] = l; }
  for (const k in ALL) { if (tallied(raw.tally?.[k])) s.tally[k] = [raw.tally[k][0], raw.tally[k][1]]; for (const m of ['seen', 'miss']) if (Array.isArray(raw[m]?.[k])) s[m][k] = [...new Set(raw[m][k].filter(i => whole(i, 500)))]; }
  if (Array.isArray(raw.owned)) s.owned = ITEMS.map(i => i.id).filter(id => raw.owned.includes(id)); for (const k of SLOTS) if (s.owned.includes(raw.wear?.[k]) && item(raw.wear[k]).slot === k) s.wear[k] = raw.wear[k];
  for (const k in TOPICS) if (Number.isFinite(raw.got?.[k]) && raw.got[k] > 0) s.got[k] = raw.got[k];
  // Older saves get sparks for the answers already earned.
  s.sparks = whole(raw.sparks, 1e7) ? raw.sparks : Math.min(300, 10 * Object.values(raw.tally ?? {}).reduce((n, t) => n + (tallied(t) ? t[0] : 0), 0));
  // Saves from the first version kept one lantern and six gas skills, all in Mole Hills.
  if (!raw.lands) { const l = lantern(raw); if (l?.due) s.lands.mole = l; for (const [was, now] of [['direction', 'gases'], ['strength', 'gases'], ['combination', 'gases'], ['kelvin', 'gases'], ['particles', 'matter'], ['classroom', 'matter']]) if (tallied(raw.tally?.[was])) { const t = s.tally[now] ??= [0, 0]; t[0] += raw.tally[was][0]; t[1] += raw.tally[was][1]; } }
  for (const land in TOPICS) { const q = raw.quests?.[land]; if (q && Array.isArray(q.Q) && q.Q.length >= 6 && q.Q.length <= 12 && whole(q.pos, q.Q.length) && q.first && q.retried && Array.isArray(q.out) && q.Q.every(x => x && TOPICS[land][x.kind] && typeof x.ask === 'string' && Array.isArray(x.options) && x.options.filter(o => o?.ok).length === 1)) s.quests[land] = q; }
  return s;
}
const outfit = () => ({ ...save.look, ...save.wear });
const read = key => { try { return clean(JSON.parse(localStorage.getItem(key))); } catch { return null; } };
let save = read(KEY) ?? read(SPARE) ?? copy(FRESH), cloudDoc = null, canSave = true, writing = Promise.resolve();
const loaded = copy(save);
function store() { try { const t = JSON.stringify(save); localStorage.setItem(KEY, t); canSave = localStorage.getItem(KEY) === t; if (canSave) localStorage.setItem(SPARE, t); } catch { canSave = false; } return canSave; }
function keep() {
  save.at = Math.max(Date.now(), save.at + 1); store(); lock(); replay($('#saved'), canSave ? 'in' : 'off');
  if (cloudDoc) { const doc = { at: save.at, json: JSON.stringify(save) }; writing = writing.then(() => cloudDoc.set(doc)).catch(() => {}); }
}
// Take in progress from another tab, device, or save code without disturbing a quest being played.
function adopt(next) { const id = screen() === 'duel' && LANDS[at].id, mine = id && save.quests[id]; save = next; if (id) { if (mine) save.quests[id] = mine; else delete save.quests[id]; } world?.dress(outfit()); drawPins(); drawSparks(); if (screen() !== 'duel') choose(save.region, true); }
addEventListener('storage', e => { if (e.key !== KEY) return; const n = read(KEY); if (n && n.at > save.at) adopt(n); });
for (const n of ['pagehide', 'visibilitychange']) addEventListener(n, () => { if (save.at && (n === 'pagehide' || document.hidden)) { const n2 = read(KEY); if (!n2 || n2.at <= save.at) store(); } }, true);
try { navigator.storage?.persist?.().catch(() => {}); } catch {}
// Join a newer save with whatever was played here since the page opened. Returns true if something here was new.
function join(there) {
  const here = save, next = there, played = here.at > loaded.at, same = (m, k) => JSON.stringify(here[m][k]) === JSON.stringify(loaded[m][k]);
  for (const k in here.tally) { const was = loaded.tally[k] ?? [0, 0], t = next.tally[k] ?? [0, 0]; next.tally[k] = [t[0] + here.tally[k][0] - was[0], t[1] + here.tally[k][1] - was[1]]; }
  for (const [m, keys] of [['lands', TOPICS], ['quests', TOPICS], ['seen', ALL], ['miss', ALL]]) for (const k in keys) if (!same(m, k)) { if (here[m][k]) next[m][k] = here[m][k]; else delete next[m][k]; }
  next.sparks = Math.max(0, next.sparks + here.sparks - loaded.sparks); next.owned = [...new Set([...next.owned, ...here.owned])]; for (const k in here.got) next.got[k] = Math.max(next.got[k] ?? 0, here.got[k]);
  for (const m of ['look', 'wear']) if (JSON.stringify(here[m]) !== JSON.stringify(loaded[m])) next[m] = here[m]; next.at = Math.max(next.at, here.at); adopt(next); Object.assign(loaded, copy(next)); store(); return played;
}
// localStorage reaches the disk with a delay, so a crash can lose the last minute. This second copy is written at once.
let vault = null;
const lock = () => { if (vault) try { vault.transaction('s', 'readwrite', { durability: 'strict' }).objectStore('s').put(JSON.stringify(save), 'save'); } catch {} };
const vaultReady = new Promise(done => { try {
  const o = indexedDB.open('kindled', 1); o.onupgradeneeded = () => o.result.createObjectStore('s'); o.onerror = o.onblocked = () => done();
  o.onsuccess = () => { const db = o.result, g = db.transaction('s').objectStore('s').get('save'); db.onversionchange = () => db.close(); g.onerror = () => done(); g.onsuccess = () => { let v = null; try { v = clean(JSON.parse(g.result)); } catch {} vault = db; if (v && v.at > save.at || v && v.at > loaded.at) { if (join(v)) keep(); } else if (save.at) lock(); done(); }; };
} catch { done(); } });
(async () => {
  try {
    const db = await window.claude?.use?.('db'), user = await window.claude?.use?.('user'); if (!db || !user) return; await vaultReady;
    const doc = db.doc('data/users/' + await user.id() + '/quest'), snap = await doc.get(); if (!snap.exists && snap.metadata?.fromCache) return;
    const d = snap.exists ? snap.data() : null, there = d && clean(d.json ? JSON.parse(d.json) : d); cloudDoc = doc;
    if (there && there.at > loaded.at) { if (join(there)) keep(); else lock(); } else if (save.at && (!there || save.at > there.at)) keep();
  } catch {}
})();
// Save codes move progress to another device. The check digits catch a code that was cut short or mistyped.
const sum = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619); return (h >>> 0).toString(36); };
const toCode = () => { const { look, lands, tally, seen, miss, at, sparks, owned, wear, got } = save, t = btoa(JSON.stringify({ look, lands, tally, seen, miss, at, sparks, owned, wear, got })).replace(/=+$/, ''); return `KL1-${t}-${sum(t)}`; };
function fromCode(c) { const m = c.replace(/\s/g, '').match(/^KL1-([A-Za-z0-9+/]+)-([a-z0-9]+)$/); if (!m || sum(m[1]) !== m[2]) return null; try { return clean(JSON.parse(atob(m[1]))); } catch { return null; } }

// ---------- 3D world loads behind the title
let world = null; const canvas = $('#world');
// If the last visit died while 3D was running, start lighter; after a second time, use the painted version.
const mem = { get: k => { try { return +sessionStorage.getItem(k) || 0; } catch { return 0; } }, set: (k, v) => { try { v ? sessionStorage.setItem(k, v) : sessionStorage.removeItem(k); } catch {} } };
const level = Math.min(2, mem.get('k-low') + (mem.get('k-live') ? 1 : 0)); mem.set('k-low', level); mem.set('k-live', 0);
const loading = import('./world.js').then(async m => { await Promise.race([document.fonts?.ready, wait(1500)]); await wait(60); try { if (level > 1) throw Error('3D stopped twice'); world = m.start(canvas, outfit(), level); } catch (e) { console.warn(e); world = m.still(canvas); } window.__world = world; world.accent(LANDS[0].acc); guide(); rehearse(); return world; }).catch(e => { console.error(e); return null; });

// ---------- screens
let at = 0, busy = false; const screen = () => document.body.dataset.screen;
const LIVE = ['duel', 'hero', 'rest']; // screens drawn by the 3D world
const alive = () => mem.set('k-live', LIVE.includes(screen()) && !document.hidden && !world?.still ? 1 : 0); addEventListener('pagehide', () => mem.set('k-live', 0)); document.addEventListener('visibilitychange', alive);
addEventListener('worldlost', () => { mem.set('k-low', Math.min(2, level + 1)); mem.set('k-live', 0); location.reload(); });
// Tell the camera which part of the screen is free, so the panel never covers the hero.
const PANEL = { duel: '#ask', hero: '#wardrobe', rest: '#result' };
let party = false; // the celebration fills the screen before the summary slides in
function room() { const s = screen(), p = PANEL[s] && $(PANEL[s]); if (!p || !world || !p.offsetHeight) return; const top = $('nav').offsetTop + $('nav').offsetHeight + (s === 'duel' && $('#gas').style.opacity !== '0' ? $('#gas').offsetHeight + 8 : 0), bottom = s === 'rest' && party ? innerHeight - 24 : p.offsetTop - 8; world.room(top, bottom); document.documentElement.style.setProperty('--mid', (top + Math.max(top + 140, bottom)) / 2 + 'px'); }
{ const see = new ResizeObserver(room); Object.values(PANEL).forEach(p => see.observe($(p))); addEventListener('resize', room); }
const go = s => { document.body.dataset.screen = s; alive(); room(); if (LIVE.includes(s)) world?.play(); else setTimeout(() => { if (!LIVE.includes(screen())) world?.stop(); }, 450); };
async function iris(x, y, during) { const i = $('#iris'); i.style.setProperty('--ix', x + 'px'); i.style.setProperty('--iy', y + 'px'); await wait(20); i.classList.add('shut'); await wait(520); await during(); i.style.setProperty('--ix', '50%'); i.style.setProperty('--iy', '45%'); await wait(80); i.classList.remove('shut'); }

// ---------- sparks: one currency, earned only by answering
let shown = null, counting;
function drawSparks() { const b = $('#sparks b'), to = save.sparks; clearInterval(counting); if (shown === null || shown === to || screen() === 'home') { b.textContent = shown = to; return; } if (to > shown) replay($('#sparks'), 'up'); const by = Math.ceil(Math.abs(to - shown) / 14) * Math.sign(to - shown); counting = setInterval(() => { shown = by > 0 ? Math.min(to, shown + by) : Math.max(to, shown + by); b.textContent = shown; if (shown === to) clearInterval(counting); }, 32); }
const picture = i => i.slot === 'pet' ? (() => { const m = new Image(); m.src = world.petPicture(i.id); m.alt = ''; return m; })() : i.slot === 'cape' ? (() => { const d = el('span', 'dye'); d.style.background = i.colors[0]; return d; })() : (() => { const g = icon('sparkle', 'solid'); g.style.color = i.colors[0]; return g; })();

// ---------- map
const land = $('#land'); LANDS.forEach((l, i) => { const b = el('button', 'pin glass', icon(l.icon)); b.setAttribute('aria-label', l.name + ', ' + l.sub); b.style.left = l.x / 13.66 + '%'; b.style.top = l.y / 10.24 + '%'; b.onclick = () => { choose(i); }; $('#pins').append(b); });
// Upright phones cannot show all five regions at once, so the card carries a tab for each.
$('#regions').append(...LANDS.map((l, i) => { const b = el('button', '', icon(l.icon)); b.setAttribute('role', 'tab'); b.setAttribute('aria-label', l.name); b.onclick = () => choose(i); return b; }));
// Drag to look around; a tap still picks a region. A quick flick keeps gliding.
{ let d = null; const m = $('#map'), on = e => e.pointerId === d?.id;
  m.addEventListener('pointerdown', e => { if (d || e.target.closest('#place')) return; const now = new DOMMatrix(getComputedStyle(land).transform); d = { id: e.pointerId, x: e.clientX, y: e.clientY, px: now.e, py: now.f, vx: 0, vy: 0, t: e.timeStamp, lx: e.clientX, ly: e.clientY, moved: false }; });
  m.addEventListener('pointermove', e => { if (!on(e)) return; const x = e.clientX - d.x, y = e.clientY - d.y; if (!d.moved) { if (Math.hypot(x, y) < 8) return; d.moved = true; m.setPointerCapture(e.pointerId); m.classList.add('drag'); }
    const dt = Math.max(1, e.timeStamp - d.t); d.vx = d.vx * .6 + (e.clientX - d.lx) / dt * .4; d.vy = d.vy * .6 + (e.clientY - d.ly) / dt * .4; d.lx = e.clientX; d.ly = e.clientY; d.t = e.timeStamp; place(d.px + x, d.py + y); });
  for (const n of ['pointerup', 'pointercancel']) m.addEventListener(n, e => { if (!on(e)) return; const g = d; d = null; if (!g.moved) return; m.classList.remove('drag'); const k = n === 'pointerup' && e.timeStamp - g.t < 80 ? 260 : 0; place(spot.x + g.vx * k, spot.y + g.vy * k); });
  m.addEventListener('wheel', e => { if (!e.target.closest('#place')) place(spot.x - e.deltaX, spot.y - e.deltaY); }, { passive: true });
}
const drawTabs = () => { $('#regions').style.setProperty('--at', at); $$('#regions button').forEach((b, i) => { b.setAttribute('aria-selected', i === at); b.classList.toggle('ready', save.lands[LANDS[i].id]?.due <= today()); }); };
const drawPins = () => drawTabs() ?? $$('.pin').forEach((b, i) => { b.setAttribute('aria-pressed', i === at); b.classList.toggle('acc', i === at); b.classList.toggle('glass', i !== at); b.querySelector('.due')?.remove(); if (save.lands[LANDS[i].id]?.due <= today()) { const d = el('span', 'due'); d.title = 'Ready to relight'; b.append(d); } });
function pan() {
  const W = innerWidth, H = innerHeight, k = Math.max(W / 1366, H / 1024) * (W < 700 ? 1.02 : 1.06), w = 1366 * k, h = 1024 * k, l = LANDS[at], wide = W / H > 1.2 && H > 560, fx = wide ? 674 + (l.x - 674) * .3 : l.x, fy = wide ? 470 + (l.y - 470) * .15 : l.y;
  land.style.width = w + 'px'; land.style.height = h + 'px'; size = { w, h }; place(W / 2 - fx * k, H * (wide ? .44 : W < 700 ? .3 : .36) - fy * k);
}
// Puts the map at x, y without showing past its edges. On phones it can rise above the card, so no region hides behind it.
let size = { w: 0, h: 0 }, spot = { x: 0, y: 0 };
function place(x, y) { const fit = (v, lo) => Math.min(0, Math.max(lo, v)), under = innerWidth < 700 && innerHeight > innerWidth ? $('#place').offsetHeight + 24 : 0; spot = { x: fit(x, innerWidth - size.w), y: fit(y, innerHeight - size.h - under) }; land.style.transform = `translate(${spot.x}px,${spot.y}px)`; }
const sub = l => save.quests[l.id] ? `Continue: ${Object.keys(save.quests[l.id].first).length} of 6 answered` : l.sub;
function choose(i, quiet) {
  at = (i + LANDS.length) % LANDS.length; if (!quiet && save.region !== at) { save.region = at; keep(); } const l = LANDS[at], root = document.documentElement.style; root.setProperty('--acc', l.acc); root.setProperty('--ink', l.ink);
  drawPins(); pan(); const p = $('#place'); p.querySelector('h2').textContent = l.name; p.querySelector('p').textContent = sub(l); $('#placeIcon').replaceChildren(...icon(l.icon).childNodes); $('#placeIcon').setAttribute('viewBox', '0 0 24 24'); const f = finds(l.id), have = f.filter(i => save.owned.includes(i.id)).length; $('#finds').replaceChildren(...f.map((i, n) => el('i', n < have ? 'has' : n === have && save.got[l.id] !== today() ? 'soon' : ''))); $('#finds').setAttribute('aria-label', `${have} of 3 keepsakes found`); setEnter('play', save.quests[l.id] ? 'Continue the quest' : 'Start the quest');
  if (!quiet) replay(p.querySelector('.words'), 'swap'); guide(!quiet);
}
// The hero steps in only once the picture is decoded, so it is always sharp.
const portrait = cls => { try { return world.portrait(cls, outfit()); } catch { return `img/h_${cls}.webp`; } };
async function guide(step) { const g = $('#guide'), l = LANDS[at], im = new Image(); im.src = world ? portrait(l.hero) : `img/h_${l.hero}.webp`; try { await im.decode(); } catch {} if (LANDS[at] !== l || g.src === im.src) return; g.src = im.src; if (step) replay(g, 'in'); }
// Draw the other portraits while nothing is moving, so changing regions never stalls.
const idle = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 1500 }) : f => setTimeout(f, 250);
function rehearse(i = 0) { if (i < LANDS.length) idle(() => { if (!LIVE.includes(screen())) portrait(LANDS[i].hero); rehearse(i + 1); }); }
const setEnter = (k, label) => { const b = $('#enter'); b.replaceChildren(icon(k, k === 'play' ? 'solid' : '')); b.setAttribute('aria-label', label); };
async function enter() {
  if (busy) return; const l = LANDS[at]; 
  busy = true; const b = $$('.pin')[at].getBoundingClientRect();
  await iris(b.x + b.width / 2, b.y + b.height / 2, async () => { const slow = setTimeout(() => $('#iris').classList.add('slow'), 300), ready = await loading; clearTimeout(slow); $('#iris').classList.remove('slow'); if (!ready) { $('#place p').textContent = 'Could not load. Check your connection.'; return; } world.accent(l.acc); world.theme(l.id, l.hero); world.shot('far', true); begin(true); go('duel'); });
  busy = false;
}

// ---------- quest
let hinted = false, double = false, earned = 0, topic = 0;
let Q = [], pos = 0, out = [], missed = false, first = {}, retried = {}, locked = false, run = 0;
// Called at every change in a quest, so closing the page loses nothing.
const checkpoint = (next = pos) => { save.quests[LANDS[at].id] = copy({ Q, pos: next, first, retried, out: next === pos ? out : [], missed: next === pos && missed, hinted: next === pos && hinted, double, earned, topic }); keep(); };
function begin(resume) {
  run++; const id = LANDS[at].id, s = resume && save.quests[id]; kinds = Object.keys(TOPICS[id]); out = []; missed = hinted = double = false; earned = 0; if (s) { ({ Q, pos, first, retried, out, missed, hinted = false, double = false, earned = 0, topic } = copy(s)); if (!whole(topic, 3)) topic = Math.floor(Math.random() * 4); } else { topic = Math.floor(Math.random() * 4); double = save.lands[id]?.due <= today(); Q = quest(id, save); pos = 0; first = {}; retried = {}; }
  if (pos >= Q.length) { setTimeout(finish, 0); return; }
  drawPips(); $('#ask').classList.add('away'); $('#gas').style.opacity = 0; $('#mark').replaceChildren(); world.set(null); const r = run; setTimeout(() => { if (r === run && screen() === 'duel') { world.shot('duel'); setTimeout(() => r === run && screen() === 'duel' && (s ? ask(true) : brief()), 1300); } }, 350);
}
// Before the first question, the mascot says what it will ask you to explain at the end.
function brief() {
  $('#asked').hidden = true; tell(el('span', '', `At the end, teach me ${SAY[LANDS[at].id][topic][0]}.`)); more(false); const n = $('.next'), r = run; n.setAttribute('aria-label', 'Start');
  n.onclick = async () => { if (busy) return; busy = true; $('#ask').classList.add('away'); await wait(260); busy = false; if (r === run && screen() === 'duel') ask(); }; $('#ask').classList.remove('away'); room();
}
let kinds = Object.keys(TOPICS.mole); const lit = k => !!first[k] || retried[k] === true;
const drawPips = () => $('#pips').replaceChildren(...kinds.map(k => { const now = Q[pos]?.kind === k, li = el('li', [now && 'now', lit(k) && 'lit', !now && first[k] === false && !lit(k) && 'back'].filter(Boolean).join(' ')); li.setAttribute('aria-label', ALL[k] + (lit(k) ? ', done' : '')); return li; }));
const row = q => q.change ? ['V', 'n', 'T'].map(k => [k, k === 'T' && q.temps ? `${q.temps[0]} → ${q.temps[1]} °C`.replace(/-/g, '−') : q.change[k][0] !== q.change[k][1] ? show(q.change[k]) : '=']) : q.chips;
function chips(q, answer) {
  const c = $('#gas'), r = row(q); c.style.opacity = r ? 1 : 0; if (!r) return; if (answer) { const b = c.querySelector('.p b'); b.textContent = answer; c.querySelector('.p').classList.add('on'); replay(b, 'num'); return; }
  c.replaceChildren(...r.map(([k, v]) => el('span', v === '=' ? '' : 'on', k, el('b', v === '=' ? '' : 'num', v))), el('span', 'p', q.out ?? 'P', el('b', '', '?')));
}
function ask(resumed) {
  const q = Q[pos]; if (!resumed) { missed = hinted = false; out = []; } locked = false; $('#asked').hidden = false; drawPips(); world.set(q.change); $('#question').textContent = q.ask; $('#note').hidden = true; chips(q);
  if (q.change) setTimeout(() => Q[pos] === q && world.change(), 500);
  const most = Math.max(...q.options.map(o => o.label.length)), long = most > 14, box = $('#options'); box.className = long ? 'long' : most > 5 ? 'mid' : ''; box.style.setProperty('--n', q.options.length);
  box.replaceChildren(...q.options.map((o, i) => { const b = el('button', 'opt acc'); if (o.icon) b.append(icon(o.icon)); b.append(o.label); b.style.setProperty('--i', i); b.disabled = out.includes(o.label); b.onclick = () => answer(o, b); return b; })); if (missed || hinted) teach(q); drawHint(); $('#ask').classList.remove('away'); room(); checkpoint();
}
// A hint is free and teaches the idea; the question then earns less.
function drawHint() { $('#hint').classList.toggle('gone', hinted || missed); }
function hint() {
  if (locked || $('#hint').classList.contains('gone')) return; hinted = true; world.wave(); teach(Q[pos]); drawHint(); checkpoint();
}
$('#hint').onclick = hint;
function mark(ok, gain) { const m = $('#mark'); m.className = ''; const f = el('div', 'face ' + (ok ? 'yes' : 'no'), icon(ok ? 'check' : 'close')); f.setAttribute('role', 'img'); f.setAttribute('aria-label', ok ? 'Right' : 'Not yet'); m.replaceChildren(...(ok ? [el('i', 'ring'), el('i', 'ring')] : []), f, ...(gain ? [el('span', 'gain', icon('spark', 'solid'), '+' + gain)] : [])); }
const unmark = async () => { $('#mark').classList.add('bye'); await wait(240); $('#mark').replaceChildren(); };
const note = (...kids) => { const n = $('#note'); n.className = 'glass'; n.replaceChildren(...kids); n.hidden = false; replay(n, 'swap'); };
// The region's mascot does the teaching.
const mascot = () => finds(LANDS[at].id).find(i => i.slot === 'pet'), called = () => mascot().name.split(' ')[0];
const face = () => { const m = new Image(); m.src = world.petPicture(mascot().id); m.alt = ''; return m; };
function tell(...kids) { note(face(), el('span', 'tell', el('small', '', called()), ...kids)); $('#note').classList.add('says'); }
const RULE = 'Above the line, change goes the same way. Below the line, it goes the opposite way.';
// After a miss or a hint: the idea behind the question, or its equation with the changed quantities lit.
function teach(q) {
  const r = row(q); if (!r) return tell(q.tip ?? ''); const e = q.eq ?? { out: 'P', top: 'n R T', bot: 'V' }, hot = r.filter(([, v]) => v !== '=').map(([k]) => k), side = t => el('i', '', ...t.split(' ').flatMap((w, i) => [i ? ' ' : '', hot.includes(w.replace(/²$/, '')) ? el('b', '', w) : w]));
  tell(el('span', 'eq', e.out + ' =', el('span', e.bot ? '' : 'flat', side(e.top), ...(e.bot ? [side(e.bot)] : []))), el('span', 'rule', q.temps ? 'Change °C to kelvin first: add 273.' : e.bot ? RULE + (/²/.test(e.top + e.bot) ? ' Square the change if the symbol is squared.' : '') : 'Square the change if the symbol is squared.'));
}
async function answer(o, b) {
  if (locked) return; locked = true; const q = Q[pos], r = run; $('#ask').classList.add('away');
  if (!o.ok) {
    const over = missed; if (!missed) { missed = true; record(q, false); } b.disabled = true; out.push(o.label); checkpoint(over ? pos + 1 : pos); mark(false); await world.wrong(); if (r !== run || screen() !== 'duel') return; await unmark(); $('#hint').classList.add('gone');
    // First miss: learn the idea and try once more. Second miss: see the answer and why. Guessing through the list never pays.
    if (over) { const yes = q.options.find(a => a.ok).label; tell(el('b', '', yes), el('span', 'rule', q.note ?? q.why.parts.join(', ') + ', so ' + q.why.out + ' ' + (q.why.p === '=' ? 'stays the same' : q.why.p) + '.')); if (q.why) chips(q, q.why.p); more(pos === Q.length - 1); } else { teach(q); locked = false; }
    $('#ask').classList.remove('away'); return;
  }
  const gain = missed ? 0 : (first[q.kind] === undefined && !hinted ? PAY.first : PAY.later) * (double ? 2 : 1); if (!missed) record(q, true); save.sparks += gain; earned += gain;
  const end = pos === Q.length - 1; checkpoint(pos + 1); const fly = world.right(q.change && q.p, end); await wait(430); if (r !== run) return; mark(true, gain); drawSparks(); if (q.why) chips(q, q.why.p); drawPips(); await fly; if (r !== run || screen() !== 'duel') return; await unmark();
  if (q.why) note(...q.why.parts.map(t => el('span', '', t)), icon('next'), el('b', '', q.why.out + ' ' + q.why.p)); else note(q.note); $('#hint').classList.add('gone');
  more(end); $('#ask').classList.remove('away');
}
function more(end) { const n = el('button', 'opt acc next', icon(end ? 'lantern' : 'next')); n.setAttribute('aria-label', end ? 'Light the lantern' : 'Next'); n.onclick = next; const box = $('#options'); box.className = ''; box.replaceChildren(n); }
function record(q, ok) {
  const k = q.kind; if (Number.isInteger(q.id)) { save.seen[k] = [...(save.seen[k] ?? []).filter(i => i !== q.id), q.id]; const m = (save.miss[k] ?? []).filter(i => i !== q.id); save.miss[k] = ok && !hinted ? m : [...m, q.id]; }
  if (first[k] === undefined && ok && hinted) first[k] = 'hint'; else if (first[k] === undefined) { first[k] = ok; const t = save.tally[k] ??= [0, 0]; t[0] += ok; t[1]++; if (!ok) Q.push(make(k, { ...save, miss: {} }, q.id)); } else retried[k] = ok;
}
async function next() { if (busy) return; busy = true; $('#ask').classList.add('away'); await wait(260); if (screen() !== 'duel') { busy = false; return; } if (pos === Q.length - 1) finish(); else { pos++; ask(); } busy = false; }

// ---------- rest
// What to explain at the end of a quest, and a model answer to compare with. The mascot names the topic before the first question,
// because people learn more from explaining when they know it is coming.
const SAY = {
  mole: [
    ['why squeezing a gas raises its pressure', 'The same particles move at the same speed in less space, so they hit the walls more often. More hits mean more pressure.'],
    ['why gas laws need kelvin', 'Kelvin starts at zero thermal motion, so doubling it doubles the average kinetic energy. Zero on the Celsius scale is only where water freezes.'],
    ['why boiling water does not split into hydrogen and oxygen', 'Boiling only overcomes the attractions between water molecules. The O–H bonds inside each molecule hold, so the steam is still H₂O.'],
    ['why salt water conducts but solid salt does not', 'Current needs charges that can move. In a solid the ions are locked in a crystal. Dissolved in water, they are free to drift.'],
  ],
  joule: [
    ['why a thrown ball still accelerates at the top', 'Its velocity is zero for an instant, but gravity still pulls. The velocity keeps changing by 9.8 m/s each second, downward.'],
    ['why airbags work', 'Your momentum change is the same either way. The bag makes the stop take longer, and the same change over more time needs less force.'],
    ['why adding a parallel branch raises the current', 'A new branch gives charge another path, so total resistance drops. The voltage is the same, so more current flows from the battery.'],
    ['why a still magnet makes no current', 'A current is induced only while the magnetic field through the coil changes. A still magnet makes a steady field, so nothing drives the charges.'],
  ],
  gene: [
    ['where a tree’s mass comes from', 'Mostly from the air. Photosynthesis joins carbon dioxide and water into sugars, which become wood. Soil adds only a small amount of minerals.'],
    ['how bacteria become resistant', 'A few already carry a resistant variation by chance. The drug kills the others, the resistant ones multiply, and the population changes. No single cell adapts.'],
    ['why a fourth child still has even odds', 'Each child is a separate event. Every sperm carries an X or a Y with about equal chance, and earlier births do not change that.'],
    ['why energy pyramids get narrow', 'Organisms use most of their energy to live and lose it as heat. Only about 10% is stored as tissue that the next level can eat.'],
  ],
  star: [
    ['why seasons are not about distance', 'Both hemispheres are the same distance from the Sun but have opposite seasons. The tilt changes how directly sunlight hits and how long days last.'],
    ['why the Moon has phases', 'The Sun always lights half of the Moon. As the Moon orbits us, we see more or less of that lit half. Earth’s shadow is not involved.'],
    ['why ocean plates sink', 'Ocean crust is made of dense basalt, and it gets colder and denser as it ages. Continental crust is lighter, so it stays on top.'],
    ['why coasts are milder', 'Water has a high specific heat, so it warms and cools slowly. Sea air keeps the land nearby from getting very hot or very cold.'],
  ],
  peer: [
    ['how a theory differs from a law', 'A law describes a pattern, often with an equation. A theory explains why the pattern happens. Both rest on evidence, and one never becomes the other.'],
    ['how data can be precise but wrong', 'Precise means the measurements agree with each other. A badly calibrated tool can give the same wrong value every time, so they still miss the true value.'],
    ['why experiments need a control', 'The control group gets everything except the treatment. Without that comparison, you cannot tell whether the treatment caused the change.'],
    ['why you ask before you correct a student', 'The answer alone does not show the reasoning. Once you hear it, you can choose evidence that challenges the actual idea, and the student does the thinking.'],
  ],
};
function prizeRow(i) {
  const t = el('span', 'sw', picture(i)), b = el('button', 'pill acc', 'Wear'); b.onclick = () => { save.wear[i.slot] = i.id; keep(); world.dress(outfit()); b.textContent = 'Wearing'; b.disabled = true; }; t.style.borderRadius = '20px'; t.style.width = t.style.height = '64px'; return el('div', 'prize', t, el('b', '', i.name), b);
}
// Explain first, then compare. The model answer stays hidden until you ask for it.
function aloud(prompt, model) {
  const p = el('p', '', `Teach ${called()} out loud: ${prompt}.`), b = el('button', 'pill acc', 'Check'); b.id = 'check'; p.setAttribute('aria-live', 'polite');
  b.onclick = () => { p.replaceChildren(el('small', '', 'Did you say this?'), model); $('#result').classList.add('checked'); replay(p, 'swap'); b.remove(); world.wave(); }; return el('div', 'aloud', face(), p, b);
}
function finish() {
  const good = kinds.filter(k => first[k] === true).length; const land = LANDS[at], step = good >= 5 ? Math.min(3, (save.lands[land.id]?.step ?? 0) + 1) : 1, days = [1, 1, 3, 7][step], [prompt, model] = SAY[land.id][topic]; save.lands[land.id] = { step, due: today() + days * DAY }; delete save.quests[land.id];
  // One keepsake per land per day. Once a land has given all three, it pays sparks instead.
  let prize = null, bonus = 0; const fresh = save.got[land.id] !== today(); if (fresh) { save.got[land.id] = today(); prize = finds(land.id).find(i => !save.owned.includes(i.id)); if (prize) save.owned.push(prize.id); else { bonus = PAY.full; save.sparks += bonus; earned += bonus; } } keep(); drawSparks();
  const lamps = el('div', 'lamps', ...kinds.map((k, i) => { const s = icon('lantern', lit(k) ? 'lit' : ''); s.style.setProperty('--i', i); return s; })); lamps.setAttribute('role', 'img'); lamps.setAttribute('aria-label', kinds.filter(lit).length + ' of 6 lanterns lit');
  const again = el('button', 'round glass', icon('again')); again.setAttribute('aria-label', 'Play again'); again.onclick = () => { world.shot('far', true); begin(); go('duel'); }; const map = el('button', 'round acc', icon('map-i')); map.id = 'done'; map.setAttribute('aria-label', 'Back to the map'); map.onclick = toMap;
  // Every line shows where its sparks came from, and the lines add up to the total.
  const by = double ? 2 : 1, hints = kinds.filter(k => first[k] === 'hint').length, missedN = kinds.filter(k => first[k] === false).length, back = kinds.filter(k => first[k] === false && retried[k] === true).length;
  const line = (name, count, n, cls = '') => el('div', cls, el('span', '', name), el('span', '', count), el('b', '', '+' + n));
  const ledger = el('div', 'ledger', line('Right first try', `${good} of 6`, good * PAY.first * by), ...(hints ? [line('Right with a hint', `${hints}`, hints * PAY.later * by)] : []), ...(missedN ? [line('Second chances', `${back} of ${missedN}`, back * PAY.later * by)] : []), ...(bonus ? [line('Daily bonus', '', bonus)] : []), line(double ? 'Earned, doubled for relighting' : 'Earned', '', earned, 'sum'));
  $('#result').replaceChildren(el('h2', '', `${kinds.filter(lit).length} of 6 lanterns lit`), lamps, ledger, ...(prize ? [prizeRow(prize)] : []), aloud(prompt, model), el('div', 'pair', again, el('p', '', days === 1 ? 'Relight tomorrow' : `Relight in ${days} days`), map)); party = true; $('#result').classList.remove('checked'); $('#result').classList.add('later'); go('rest'); world.shot('joy', true); replay(canvas, 'arrive'); const r = run; setTimeout(() => { if (r !== run) return; party = false; $('#result').classList.remove('later'); room(); }, 2600);
}
const toMap = () => { if (trying) { trying = null; world.dress(outfit()); } run++; busy = false; shut(); go('map'); choose(at, true); rehearse(); };

// ---------- hero: looks are free, everything else is found or bought. Tapping a locked item tries it on.
let tab = 'style', trying = null; const TABS = ['style', 'hair', 'skin', ...SLOTS];
const press = (list, on) => list.forEach((b, j) => b.setAttribute('aria-pressed', j === on));
function drawHero() {
  const box = $('#swatches'), l = LANDS[at], shop = SLOTS.includes(tab); trying = null; $$('#wardrobe .tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === tab)); $('#wardrobe .tabs').style.setProperty('--at', TABS.indexOf(tab)); box.className = shop ? 'swatches items' : 'swatches'; drawTag();
  if (!shop) return box.replaceChildren(...[0, 1, 2, 3, 4].map(i => {
    const b = el('button', 'sw'); if (tab === 'style') { const m = new Image(); m.alt = ''; m.style.opacity = 0; setTimeout(() => { if (m.isConnected) { m.src = world.bust(l.hero, { ...save.look, style: i }); m.style.opacity = 1; } }, 480 + i * 70); b.append(m); } else b.style.background = (tab === 'hair' ? world.HAIR : world.SKIN)[i];
    b.setAttribute('aria-label', { style: 'Hair style ', hair: 'Hair color ', skin: 'Skin tone ' }[tab] + (i + 1)); b.setAttribute('aria-pressed', save.look[tab] === i); b.style.animationDelay = i * 40 + 'ms';
    b.onclick = () => { save.look = { ...save.look, [tab]: i }; keep(); world.dress(outfit()); world.show(tab === 'skin' ? undefined : [world.HAIR[save.look.hair], '#ffffff']); press($$('#swatches .sw'), i); }; return b;
  }));
  const list = [null, ...ITEMS.filter(i => i.slot === tab)];
  box.replaceChildren(...list.map((i, n) => {
    const own = !i || save.owned.includes(i.id), b = el('button', 'sw' + (own ? '' : ' locked'), i ? picture(i) : icon('none')); if (!own) b.append(el('span', 'lock', icon(i.price ? 'spark' : LANDS.find(l => l.id === i.land).icon, i.price ? 'solid' : '')));
    b.setAttribute('aria-label', i ? i.name + (own ? '' : i.price ? `, ${i.price} sparks` : ', locked') : 'None'); b.setAttribute('aria-pressed', (i?.id ?? null) === save.wear[tab]); b.style.animationDelay = n * 30 + 'ms';
    b.onclick = () => { if (own) { save.wear = { ...save.wear, [tab]: i?.id ?? null }; keep(); trying = null; } else trying = i; world.dress({ ...outfit(), [tab]: i?.id ?? null }); if (i) world.show(i.colors ?? ['#ffe08a', '#ffffff']); press($$('#swatches .sw'), n); drawTag(i); }; return b;
  }));
}
function drawTag(i = SLOTS.includes(tab) ? item(save.wear[tab]) : null) {
  const t = $('#tag'); if (!SLOTS.includes(tab)) return t.replaceChildren(); if (!i) return t.replaceChildren(el('span', '', { cape: 'The region’s own cape', trail: 'No trail', pet: 'No companion' }[tab])); const own = save.owned.includes(i.id), land = LANDS.find(l => l.id === i.land), n = land ? finds(land.id).indexOf(i) + 1 : 0;
  const s = el('span', '', i.name); if (!own && land) s.append(el('small', '', `Keepsake ${n} of 3 in ${land.name}`)); if (!own && i.price && save.sparks < i.price) s.append(el('small', '', `${i.price - save.sparks} more sparks`)); t.replaceChildren(s);
  if (!own && i.price) { const b = el('button', 'pill acc', icon('spark', 'solid'), String(i.price)); b.setAttribute('aria-label', `Buy for ${i.price} sparks`); b.disabled = save.sparks < i.price; b.onclick = () => { if (save.sparks < i.price || save.owned.includes(i.id)) return; save.sparks -= i.price; save.owned.push(i.id); save.wear = { ...save.wear, [i.slot]: i.id }; keep(); drawSparks(); world.show(i.colors ?? ['#ffe08a', '#ffffff']); drawHero(); }; t.append(b); }
}
$$('#wardrobe .tabs button').forEach(b => b.onclick = () => { if (trying) world.dress(outfit()); tab = b.dataset.tab; drawHero(); });
$('#toHero').onclick = async () => { if (busy) return; busy = true; if (await loading) { const l = LANDS[at]; world.accent(l.acc); world.theme(l.id, l.hero); world.set(null); world.shot('hero', true); drawHero(); go('hero'); } busy = false; };
$('#wear').onclick = toMap;

// ---------- help
const say = t => { $('#codeSay').textContent = t; replay($('#codeSay'), 'swap'); };
$('#copyCode').onclick = async () => { const c = toCode(), f = $('#code'); f.value = c; try { await navigator.clipboard.writeText(c); say('Code copied.'); } catch { f.focus(); f.select(); say('Select the code and copy it.'); } };
let before = null;
$('#loadCode').onclick = () => { const b = $('#loadCode'); if (before) { adopt(before); before = null; keep(); b.textContent = 'Load code'; drawRecord(); return say('Your earlier progress is back.'); } const n = fromCode($('#code').value); if (!n) return say('That code is incomplete. Copy it again.'); before = copy(save); n.region = save.region; adopt(n); keep(); drawRecord(); b.textContent = 'Undo'; $('#code').value = ''; say('Progress loaded.'); };
function drawRecord() { $('#record').replaceChildren(...Object.keys(TOPICS[LANDS[at].id]).map(k => { const [a, n] = save.tally[k] ?? [0, 0], i = el('i'); i.style.setProperty('--w', (n ? a / n * 100 : 0) + '%'); return el('div', 'bar', el('span', '', ALL[k]), i, el('b', '', n ? `${a} of ${n}` : '–')); })); $('#saveState').textContent = canSave ? 'Your progress saves by itself in this browser after every answer.' : 'This browser is blocking saves. Turn off Private Browsing, or keep a save code.'; }
function openHelp() { if (!save.at) store(); before = null; $('#loadCode').textContent = 'Load code'; $('#code').value = ''; $('#codeSay').textContent = ''; drawRecord(); $('#recordT').textContent = LANDS[at].name + ': right on the first try'; $('#help').classList.remove('out'); $('#help').showModal(); }
const shut = () => { const h = $('dialog[open]'); if (!h) return; h.classList.add('out'); setTimeout(() => { h.close(); h.classList.remove('out'); }, 260); };
$('#toHelp').onclick = openHelp; $$('.shut').forEach(b => b.onclick = shut); $$('dialog').forEach(d => { d.addEventListener('cancel', e => { e.preventDefault(); shut(); }); d.addEventListener('click', e => { if (e.target === d && e.clientX < d.getBoundingClientRect().left) shut(); }); });

// ---------- study guide: the master equation sheet, folded so only names and equations show
let page = 0; const tidy = t => t.replace(/super>/g, 'sup>').replace(/'/g, '’').replace(/∝/g, '<span class="prop">∝</span>');
function drawGuide(i) {
  page = i; const l = LANDS[i], g = $('#study'); g.style.setProperty('--acc', l.acc); g.style.setProperty('--ink', l.ink); g.style.setProperty('--at', i); $$('#shelf button').forEach((b, j) => b.setAttribute('aria-selected', i === j)); $('#studyT').textContent = l.sub;
  $('#sheet').innerHTML = GUIDE[l.id].map(([t, rows]) => (t === l.sub ? '' : `<h3>${t}</h3>`) + rows.map(([n, eq, sym, why, trap]) => `<details><summary><span>${tidy(n)}</span><b>${tidy(eq)}</b></summary>${sym ? `<p class="sym">${tidy(sym)}</p>` : ''}<p>${tidy(why)}</p><p>${tidy(trap)}</p></details>`).join('')).join(''); replay($('#sheet'), 'swap'); g.scrollTop = 0;
}
$('#shelf').append(...LANDS.map((l, i) => { const b = el('button', '', icon(l.icon)); b.setAttribute('role', 'tab'); b.setAttribute('aria-label', l.sub); b.onclick = () => { drawGuide(i); }; return b; }));
const openGuide = () => { drawGuide(at); $('#study').classList.remove('out'); $('#study').showModal(); };
$('#toGuide').onclick = openGuide;

// ---------- the notebook: tap a drawing and it answers back
$$('.egg').forEach((e, i) => e.addEventListener('click', () => { replay(e, e.classList.contains('apple') ? 'fall' : 'wiggle'); }));

// ---------- input
$('#begin').onclick = async () => { await Promise.race([vaultReady, wait(800)]); go('map'); choose(save.region); }; $('#home').addEventListener('click', e => { if (!e.target.closest('.egg,button')) $('#begin').click(); }); $('#enter').onclick = enter; $('#toMap').onclick = toMap;
addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') return;
  if (e.metaKey || e.ctrlKey || e.altKey) return; const s = screen(), k = e.key.toLowerCase(); if ($('dialog[open]')) { if (k === ($('#help').open ? 'h' : 'g')) shut(); return; }
  if (k === 'h') return openHelp(); if (k === 'g' && s !== 'duel') return openGuide(); if (k === 'm' && s !== 'home') return toMap();
  if (s === 'map' && (k === 'arrowright' || k === 'arrowleft')) { return choose(at + (k === 'arrowright' ? 1 : -1)); }
  if ((s === 'hero' || s === 'rest') && (k === 'arrowright' || k === 'arrowleft')) return world.turn(k === 'arrowright' ? 1 : -1);
  if (k === 't' && s === 'duel' && !$('#ask').classList.contains('away')) return hint();
  if (s === 'duel' && !$('#ask').classList.contains('away')) { const b = $$('#options .opt')[+k - 1]; if (b && !b.disabled) return b.click(); }
  if (k === 'enter' && document.activeElement?.tagName !== 'BUTTON') ({ home: () => $('#begin').click(), map: enter, hero: toMap, rest: () => $('#done')?.click(), duel: () => $('.next')?.click() })[s]?.();
});
$('#iris').append(icon('lantern')); addEventListener('resize', pan); drawSparks(); choose(save.region, true);
