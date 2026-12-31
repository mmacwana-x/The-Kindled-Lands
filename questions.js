// Quests: six topics per region, following the Praxis 5436 outline.
// Facts come from bank.js. Gas and equation questions are generated, so their numbers and answers are always fresh.
import { BANK } from './bank.js';
import { HINTS } from './hints.js';
export const TOPICS = {
  mole: { gases: 'Gases', matter: 'Matter', atoms: 'Atoms', bonds: 'Bonds', reactions: 'Reactions', solutions: 'Solutions' },
  joule: { motion: 'Motion', forces: 'Forces', energy: 'Energy', electricity: 'Electricity', magnetism: 'Magnetism', waves: 'Waves' },
  gene: { cells: 'Cells', genetics: 'Genetics', evolution: 'Evolution', kingdoms: 'Classification', body: 'Body and plants', ecology: 'Ecology' },
  star: { sky: 'Sun and Moon', stars: 'Stars', plates: 'Plates', rocks: 'Rocks', time: 'Earth history', weather: 'Water and air' },
  peer: { methods: 'Methods', data: 'Data', safety: 'Lab safety', society: 'Society', models: 'Models', teaching: 'Teaching' },
};
export const ALL = Object.assign({}, ...Object.values(TOPICS));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const frac = (n, d) => { const g = gcd(n, d); return [n / g, d / g]; };
const GLYPH = { '1/2': '½', '1/3': '⅓', '2/3': '⅔', '1/4': '¼', '3/4': '¾', '1/6': '⅙', '1/8': '⅛', '3/8': '⅜' };
export const show = ([n, d]) => d === 1 ? '× ' + n : '× ' + (GLYPH[n + '/' + d] || (n > d && GLYPH[(n % d) + '/' + d] ? Math.floor(n / d) + GLYPH[(n % d) + '/' + d] : n + '/' + d));
const mul = (a, b) => frac(a[0] * b[0], a[1] * b[1]), inv = a => [a[1], a[0]], val = a => a[0] / a[1];
const ONE = [1, 1], F = [[1, 2], [2, 1], [3, 1], [1, 3], [4, 1], [1, 4]];
// P is proportional to n and T, and inversely proportional to V.
const pressure = c => mul(mul(c.n, c.T), inv(c.V));

function options(right, tries) {
  const out = [right], has = f => out.some(o => o[0] === f[0] && o[1] === f[1]);
  for (const t of [...tries, ONE, [2, 1], [1, 2], [3, 1], [4, 1], [1, 3]]) if (out.length < 4 && !has(t)) out.push(t);
  return out.sort((a, b) => val(a) - val(b)).map(f => ({ label: show(f), ok: f === right }));
}
const base = () => ({ V: ONE, n: ONE, T: ONE });
const why = (c, p) => ({ out: 'P', parts: ['n', 'T', 'V'].filter(k => val(c[k]) !== 1).map(k => k + ' ' + show(c[k])), p: val(p) === 1 ? '=' : show(p) });

function direction() {
  const c = base();
  if (Math.random() < .3) { const f = pick([[2, 1], [3, 1], [1, 2]]); c.V = f; c[pick(['n', 'T'])] = f; }
  else c[pick(['V', 'V', 'n', 'T'])] = pick(F);
  const p = pressure(c), v = val(p);
  return { kind: 'gases', ask: 'What happens to the pressure?', change: c, p, why: why(c, p), arrows: true,
    options: [['down', 'Falls', v < 1], ['same', 'Stays', v === 1], ['up', 'Rises', v > 1]].map(([icon, label, ok]) => ({ icon, label, ok })) };
}
function strength() {
  const c = base(), k = pick(['V', 'V', 'n', 'T']); c[k] = pick(F);
  const p = pressure(c);
  return { kind: 'gases', ask: 'How much does the pressure change?', change: c, p, why: why(c, p), options: options(p, [inv(p), mul(p, p), ONE]) };
}
function combination() {
  const c = base(), k = pick(['n', 'T']);
  do { c[k] = pick(F); c.V = pick(F); } while (val(c[k]) === val(c.V) || val(pressure(c)) > 6 || val(pressure(c)) < .15);
  const p = pressure(c);
  return { kind: 'gases', ask: 'Two changes at once. What is the new pressure?', change: c, p, why: why(c, p), options: options(p, [inv(p), mul(c[k], c.V), c[k]]) };
}
const PAIRS = [[127, 327], [27, 327], [-73, 127], [27, 177], [327, 27], [127, -73], [27, 127], [-73, 27]];
function kelvin() {
  const [a, b] = pick(PAIRS), c = base(); c.T = frac(b + 273, a + 273);
  const p = c.T, tries = [inv(p)];
  if (a > 0 && b > 0) tries.push(b % a === 0 ? [b / a, 1] : a % b === 0 ? [1, a / b] : [3, 1]);
  return { kind: 'gases', ask: 'The tank is sealed and rigid. What is the new pressure?', change: c, p, temps: [a, b],
    why: { out: 'P', parts: [`${a + 273} K → ${b + 273} K`], p: show(p) }, options: options(p, tries.filter(f => f[1] <= 12)) };
}

// Equations as proportions: the power on each quantity says how the answer responds to it.
const EQ = {
  matter: [{ out: 'D', name: 'density', top: 'm', bot: 'V', on: { m: [1, 'the mass'], V: [-1, 'the volume'] } }],
  solutions: [{ out: 'M', name: 'molarity', top: 'n', bot: 'V', on: { n: [1, 'the amount of solute'], V: [-1, 'the volume of solution'] } }],
  motion: [{ out: 'a', name: 'acceleration', top: 'Δv', bot: 't', on: { Δv: [1, 'the change in velocity'], t: [-1, 'the time'] } }],
  forces: [{ out: 'a', name: 'acceleration', top: 'F', bot: 'm', on: { F: [1, 'the net force'], m: [-1, 'the mass'] } }, { out: 'F', name: 'force of gravity', top: 'G m₁ m₂', bot: 'r²', on: { 'm₁': [1, 'one of the two masses'], r: [-2, 'the distance between them'] } }],
  energy: [{ out: 'KE', name: 'kinetic energy', top: '½ m v²', on: { m: [1, 'the mass'], v: [2, 'the speed'] } }, { out: 'P', name: 'power', top: 'W', bot: 't', on: { W: [1, 'the work done'], t: [-1, 'the time taken'] } }],
  electricity: [{ out: 'I', name: 'current', top: 'V', bot: 'R', on: { V: [1, 'the voltage'], R: [-1, 'the resistance'] } }, { out: 'P', name: 'electric power', top: 'V²', bot: 'R', on: { V: [2, 'the voltage'], R: [-1, 'the resistance'] } }, { out: 'F', name: 'electric force', top: 'k q₁ q₂', bot: 'r²', on: { 'q₁': [1, 'one of the two charges'], r: [-2, 'the distance between them'] } }],
  waves: [{ out: 'λ', name: 'wavelength', top: 'v', bot: 'f', on: { v: [1, 'the wave speed'], f: [-1, 'the frequency'] } }],
  stars: [{ out: 'b', name: 'apparent brightness', top: 'L', bot: 'd²', on: { L: [1, 'the star’s true output'], d: [-2, 'its distance'] } }],
};
const VERB = { '2/1': 'doubles', '3/1': 'triples', '4/1': 'is four times larger', '1/2': 'is cut in half', '1/3': 'is cut to one third', '1/4': 'is cut to one fourth' };
const power = (f, n) => { let r = ONE; for (let i = 0; i < Math.abs(n); i++) r = mul(r, n > 0 ? f : inv(f)); return r; };
function equation(kind) {
  const e = pick(EQ[kind]), vars = Object.keys(e.on), use = Math.random() < .45 ? [pick(vars)] : vars; let f, p;
  do { f = {}; p = ONE; for (const v of use) { f[v] = pick(F); p = mul(p, power(f[v], e.on[v][0])); } } while (val(p) > 16 || val(p) < 1 / 16 || (use.length > 1 && val(p) === 1 && Math.random() < .7));
  const said = use.map(v => `${e.on[v][1]} ${VERB[f[v].join('/')]}`).join(' and '), wrong = p.map(x => x), flat = use.reduce((a, v) => mul(a, power(f[v], Math.sign(e.on[v][0]))), ONE);
  return { kind, id: 'eq', ask: `${said[0].toUpperCase() + said.slice(1)}. What happens to the ${e.name}?`, eq: { out: e.out, top: e.top, bot: e.bot }, chips: vars.map(v => [v, f[v] ? show(f[v]) : '=']), out: e.out,
    why: { out: e.out, parts: use.map(v => v + ' ' + show(f[v])), p: val(p) === 1 ? '=' : show(p) }, options: options(p, [inv(wrong), flat, use.reduce((a, v) => mul(a, f[v]), ONE)]) };
}
// Facts: ones missed before come back first, then ones not seen yet.
function fact(kind, memory, skip) {
  const bank = BANK[kind], missed = (memory.miss?.[kind] ?? []).filter(i => i < bank.length && i !== skip), seen = memory.seen?.[kind] ?? [];
  let fresh = bank.map((_, i) => i).filter(i => !seen.includes(i) && i !== skip); if (!fresh.length) { const recent = seen.slice(-Math.floor(bank.length / 2)); fresh = bank.map((_, i) => i).filter(i => !recent.includes(i) && i !== skip); }
  const id = missed.length && Math.random() < .6 ? pick(missed) : pick(fresh), [ask, right, a, b, c, note] = bank[id];
  return { kind, id, ask, note, tip: HINTS[kind][id], options: shuffle([{ label: right, ok: true }, ...[a, b, c].map(label => ({ label, ok: false }))]) };
}
export function make(kind, memory = {}, skip = -1) {
  if (kind === 'gases') return pick([direction, strength, combination, kelvin])();
  return EQ[kind] && Math.random() < .35 ? equation(kind) : fact(kind, memory, skip);
}
export const quest = (land, memory) => Object.keys(TOPICS[land]).map(k => make(k, memory));
