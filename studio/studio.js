import { GAMES, VAULT, TEARDOWNS } from '../arcade/data.js';
import { ROLES, COMPANIES } from './companies.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const q = new URLSearchParams(location.search);
const LIVE = 'https://condrusarsen.github.io/ai-game-lab/';
const onSite = location.hostname.endsWith('github.io');
const media = (p) => (/^https?:/.test(p) ? p : '../' + p);
const live = (p) => (/^https?:/.test(p) ? p : (onSite ? '../' : LIVE) + p);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TOUCH = matchMedia('(pointer: coarse)').matches;

// ---------- кто пришёл ----------
const forKey = (q.get('for') || '').trim();
const co = COMPANIES[forKey.toLowerCase()] || (forKey ? { name: forKey.slice(0, 40) } : null);
const roleId = ROLES[q.get('role')] ? q.get('role') : co?.role || 'proto';
const role = ROLES[roleId];
const nav = (navigator.language || 'ru').toLowerCase();
let lang = q.get('lang') || co?.lang || (/^(ru|be|uk|kk)/.test(nav) ? 'ru' : 'en');
if (!['ru', 'en'].includes(lang)) lang = 'ru';
const RU = () => lang === 'ru';

const T = {
  ru: {
    marquee: 'Студия из одного человека', name: 'Арсений Атрохов', roleDefault: 'геймдизайнер и ИИ-прототипист',
    pitch: 'Придумываю игры и собираю их с ИИ-агентами. Дизайн, ТЗ и приёмка — мои, код пишут агенты.',
    start: 'Пройти студию · 2 минуты', cv: 'Резюме PDF', games: 'Сразу к играм', contact: 'Связаться',
    inside: 'Внутри: 7 станций · 8 фактов · 9 достижений · игры прямо на сайте',
    coin1: '80+ веб-игр', coin2: '3 игры в Roblox', coin3: '400+ разборов', cvShort: 'CV',
    p2: (n) => `Игрок 2 вошёл: ${n}`, forRole: (n, r) => `${r} — для ${n}`,
    neon1: 'СТУДИЯ', neon2: 'АРСЕНИЯ', door: 'ВАША КОМАНДА', playHint: '▶ играть',
    play: 'Играть', solo: 'сам', team: 'с коллегой', more: 'Ещё 80+ игр и архив →',
    done: 'Студия пройдена. Нанять?', meow: 'мяу', ach: 'Достижение',
  },
  en: {
    marquee: 'A one-person game studio', name: 'Arseni Atrokhov', roleDefault: 'game designer and AI prototyper',
    pitch: 'I design games and build them with AI agents. Design, spec and sign-off are mine; agents write the code.',
    start: 'Walk through the studio · 2 min', cv: 'CV PDF', games: 'Skip to the games', contact: 'Contact',
    inside: 'Inside: 7 stations · 8 facts · 9 achievements · games playable right here',
    coin1: '80+ web games', coin2: '3 Roblox games', coin3: '400+ teardowns', cvShort: 'CV',
    p2: (n) => `Player 2 has joined: ${n}`, forRole: (n, r) => `${r} — for ${n}`,
    neon1: "ARSENI'S", neon2: 'STUDIO', door: 'YOUR TEAM', playHint: '▶ play',
    play: 'Play', solo: 'solo', team: 'with a teammate', more: '80+ more games and the vault →',
    done: 'Studio cleared. Hire me?', meow: 'meow', ach: 'Achievement',
  },
};
const t = (k, ...a) => { const v = T[lang][k]; return typeof v === 'function' ? v(...a) : v; };
const L = (o) => (o && typeof o === 'object' ? o[lang] ?? o.ru : o);

// ---------- данные ----------
const ST = [
  { id: 'teardown', ru: 'Разбор', en: 'Teardown' },
  { id: 'spec', ru: 'ТЗ', en: 'Spec' },
  { id: 'agents', ru: 'Агенты', en: 'Agents' },
  { id: 'playtest', ru: 'Плейтест', en: 'Playtest' },
  { id: 'metrics', ru: 'Метрики', en: 'Metrics' },
  { id: 'arcade', ru: 'Игры', en: 'Games' },
  { id: 'hire', ru: 'Нанять', en: 'Hire' },
];
const hot = { build: 'agents' }[role.focus] || role.focus;
const all = [...GAMES, ...VAULT];
const TEAM_FIX = new Set(['deep-contract']); // в data.js помечен «me», по README — с коллегой
const byId = (id) => { const g = all.find((x) => x.id === id); return g && TEAM_FIX.has(id) ? { ...g, by: 'team' } : g; };
const picks = (co?.games || role.games).map(byId).filter(Boolean).slice(0, 6);
const cvUrl = () => media(role.cv[lang] || role.cv.ru);
const PAIRS = [['digit-dash-reference', 'digit-dash'], ['sticky-blob-descent-reference', 'sticky-blob'], ['brambleforge-reference', 'brambleforge'], ['mishmash-run-reference', 'mishmash-run'], ['sugar-siege-reference', 'sugar-siege'], ['drill-core', 'deep-contract']];
const tdById = (id) => TEARDOWNS.find((x) => x.id === id);
const TD_CAT = { Roblox: { ru: 'Roblox', en: 'Roblox' }, 'Reference games': { ru: 'референс', en: 'reference' }, 'Action & shooters': { ru: 'экшен', en: 'action' }, 'Strategy & sim': { ru: 'стратегия', en: 'strategy' }, 'Puzzle & word': { ru: 'головоломка', en: 'puzzle' }, 'Idle & casual': { ru: 'казуал', en: 'casual' }, 'RPG, roguelike & adventure': { ru: 'RPG', en: 'RPG' }, 'Experiments & spaces': { ru: 'эксперимент', en: 'experiment' } };
const ROLE_TD = { proto: ['Idle & casual', 'Reference games'], gd: ['Roblox', 'Puzzle & word'], roblox: ['Roblox'], ai: ['Roblox', 'Idle & casual'], qa: ['Roblox', 'Action & shooters'], edu: ['Puzzle & word', 'Roblox'] };
// три разбора под компанию/роль: по одному из каждой категории по кругу
function tdPicks() {
  const cats = co?.td || ROLE_TD[roleId] || ['Roblox'];
  const pools = cats.map((c) => TEARDOWNS.filter((x) => x.cat === c && !/-reference$/.test(x.id)));
  const out = [];
  for (let i = 0; out.length < 3 && i < 9; i++) { const p = pools[i % pools.length]; const d = p[Math.floor(i / pools.length)]; if (d && !out.includes(d)) out.push(d); }
  return out;
}

const FACTS = [
  { ru: '80+ веб-игр и прототипов, 40+ из них — сам', en: '80+ web games and prototypes, 40+ of them solo' },
  { ru: '400+ разборов игр, ~150 из них — Roblox', en: '400+ game teardowns, ~150 of them Roblox' },
  { ru: '9 месяцев каждый день с Claude Code и Codex', en: '9 months of daily work with Claude Code and Codex' },
  { ru: 'Эта страница тоже собрана с ИИ-агентами — и проверена мной на телефоне', en: 'This page was built with AI agents too — and tested by me on a phone' },
  { ru: '45 веб-игр за 10 дней — конвейер выпуска с коллегой', en: '45 web games in 10 days — a release pipeline with a teammate' },
  { ru: '3 игры в Roblox — смотрю на D1 и CTR, а не на ощущения', en: '3 Roblox games — I look at D1 and CTR, not at gut feeling' },
  { ru: '6,5 лет учил детей программированию — около 14 000 человеко-занятий', en: '6.5 years teaching kids to code — about 14,000 student-lessons' },
  { ru: 'Работодатель выкупил моё распределение из школы, чтобы я работал у них', en: 'My employer bought out my school placement contract so I could work for them' },
];
const ACH = [
  { id: 'explorer', ru: 'Исследователь', en: 'Explorer', d: { ru: 'все 7 станций', en: 'all 7 stations' } },
  { id: 'reviewer', ru: 'Ревьюер', en: 'Reviewer', d: { ru: 'нашёл баг в коде агента', en: 'caught the agent’s bug' } },
  { id: 'producer', ru: 'Продюсер', en: 'Producer', d: { ru: 'принял решение по метрикам', en: 'made a call on the metrics' } },
  { id: 'tester', ru: 'Тестировщик', en: 'Tester', d: { ru: 'запустил автотесты', en: 'ran the autotests' } },
  { id: 'player', ru: 'Игрок', en: 'Player', d: { ru: 'сыграл в мою игру', en: 'played one of my games' } },
  { id: 'hidden', ru: 'Зоркий глаз', en: 'Sharp eye', d: { ru: 'допрыгнул до спрятанного факта', en: 'jumped for the hidden fact' } },
  { id: 'cat', ru: 'Друг кота', en: 'Cat person', d: { ru: 'погладил кота', en: 'petted the cat' } },
  { id: 'facts', ru: 'Коллекционер', en: 'Collector', d: { ru: 'все 8 фактов', en: 'all 8 facts' } },
  { id: 'speed', ru: 'Спидран', en: 'Speedrun', d: { ru: 'до двери быстрее 2 минут', en: 'reached the door under 2 min' } },
];

// ---------- звук (синтез, без файлов) ----------
let AC = null;
let soundOn = localStorage.getItem('studio-sound') !== '0';
function tone(f, d = 0.08, type = 'square', v = 0.035, f2 = null, delay = 0) {
  if (!soundOn) return;
  try {
    AC ||= new (window.AudioContext || window.webkitAudioContext)();
    const t0 = AC.currentTime + delay, o = AC.createOscillator(), gn = AC.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t0);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + d);
    gn.gain.setValueAtTime(v, t0); gn.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    o.connect(gn).connect(AC.destination); o.start(t0); o.stop(t0 + d + 0.02);
  } catch { /* без звука */ }
}
const SFX = {
  coin() { tone(988, 0.06); tone(1319, 0.14, 'square', 0.035, null, 0.06); },
  jump() { tone(260, 0.14, 'square', 0.025, 560); },
  ach() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.1, 'square', 0.03, null, i * 0.08)); },
  door() { tone(196, 0.35, 'triangle', 0.06, 392); tone(523, 0.3, 'triangle', 0.04, null, 0.3); },
  tick() { tone(1500, 0.03, 'square', 0.015); },
  ok() { tone(660, 0.08); tone(990, 0.14, 'square', 0.035, null, 0.08); },
  no() { tone(220, 0.16, 'sawtooth', 0.025, 150); },
  step() { tone(110, 0.025, 'triangle', 0.025); },
  meow() { tone(760, 0.22, 'sine', 0.05, 520); },
  arrive() { tone(880, 0.05, 'square', 0.02); },
};

// ---------- спрайт героя ----------
const PAL = { h: '#9a6a3f', H: '#7a4f2c', s: '#f1c6a5', e: '#1a1530', m: '#c9826f', t: '#2b2740', T: '#3a3556', p: '#35507e', b: '#e9e4ff', o: '#06040d' };
const BODY = ['...hhhhhh...', '..hhhHhhhh..', '..hHssssHh..', '..sessssse..', '..ssssssss..', '...ssmmss...', '....ssss....', '..tttTTttt..', '.tttttttttt.', '.sttttttts..', '.stttttttts.', '..tttttttt..', '..pppppppp..'];
const LEGS = {
  idle: ['..ppp..ppp..', '..ppp..ppp..', '..bbb..bbb..'],
  a: ['..ppp...pp..', '.ppp....pp..', '.bbb....bbb.'],
  b: ['..pp...ppp..', '..pp....ppp.', '.bbb....bbb.'],
  jump: ['..pp....pp..', '.pp......pp.', '.bb......bb.'],
};
function sprite(rows) {
  const c = document.createElement('canvas'); c.width = 14; c.height = 18;
  const x = c.getContext('2d');
  rows.forEach((r, y) => [...r].forEach((ch, X) => { if (ch !== '.') { x.fillStyle = PAL.o; x.fillRect(X, y, 3, 3); } }));
  rows.forEach((r, y) => [...r].forEach((ch, X) => { if (ch !== '.') { x.fillStyle = PAL[ch]; x.fillRect(X + 1, y + 1, 1, 1); } }));
  return c;
}
const blinkBody = BODY.slice(); blinkBody[3] = '..ssssssss..';
const JUMP_BODY = BODY.slice(); JUMP_BODY[9] = 'stttttttttts'; JUMP_BODY[8] = 'stttttttttts';
const SPR = {
  idle: sprite([...BODY, ...LEGS.idle]), blink: sprite([...blinkBody, ...LEGS.idle]),
  a: sprite([...BODY, ...LEGS.a]), b: sprite([...BODY, ...LEGS.b]), jump: sprite([...JUMP_BODY, ...LEGS.jump]),
};
function drawBig(blink) { const c = $('hero-big'), x = c.getContext('2d'); x.clearRect(0, 0, 14, 18); x.drawImage(blink ? SPR.blink : SPR.idle, 0, 0); }

// ---------- мир ----------
const FLOOR = 124, GAP = 230, X0 = 200;
const stX = (i) => X0 + i * GAP;     // центр зоны станции
const pcX = (i) => stX(i) + 22;      // центр предмета
const gapX = (i) => stX(i) + 115;    // окно и постер между станциями
const WORLD_W = stX(6) + 190;
const SHELF = { x1: stX(2) + 152, x2: stX(2) + 196, y: 94 };
const CAT_X = pcX(5) + 46;
const COINS = [
  { x: gapX(0), y: 106, f: 0 }, { x: gapX(1), y: 106, f: 1 }, { x: stX(2) + 82, y: 106, f: 2 },
  { x: stX(2) + 174, y: 40, f: 3, hidden: true }, { x: gapX(3), y: 106, f: 4 }, { x: gapX(4), y: 106, f: 5 },
  { x: gapX(5) + 10, y: 106, f: 6 }, { x: CAT_X, y: FLOOR - 26, f: 7, cat: true },
];
let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const STARS = Array.from({ length: 220 }, () => ({ x: rnd() * 2600 - 300, y: 10 + rnd() * 36, p: rnd() }));
const CITY = []; for (let x = -400; x < 2700;) { const w = 9 + rnd() * 16, h = 8 + rnd() * 26; CITY.push({ x, w, h, l: Array.from({ length: 6 }, () => rnd() > 0.55) }); x += w + 1 + rnd() * 3; }

const hero = { x: 70, y: FLOOR, vx: 0, vy: 0, ground: true, face: 1, anim: 0, target: null, goal: -1, stepT: 0 };
const inp = { l: false, r: false, jump: false };
let cur = -1, moved = false, time = 0, camX = 0, door = 0, doorOpen = false, catAwake = 0;
let settle = 0, dimmed = false;
let started = false, t0 = 0, stopAt = 0, got = 0, bubble = null, running = false, last = 0, lastSec = -1;
const seen = new Set(), ach = new Set(), played = new Set(), parts = [];
const state = { review: false, choice: null, tests: false, td: null };

const cv = $('cv'), g = cv.getContext('2d');
let dpr = 1, u = 2, cssW = 0, cssH = 0, visH = 160, viewW = 300;
function resize() {
  const r = $('world').getBoundingClientRect();
  cssW = r.width; cssH = r.height; dpr = Math.min(2, devicePixelRatio || 1);
  cv.width = Math.round(cssW * dpr); cv.height = Math.round(cssH * dpr);
  u = Math.min(cssH / 160, cssW / 230); visH = cssH / u; viewW = cssW / u;
}
new ResizeObserver(() => { if ($('studio').classList.contains('is-on')) { resize(); if (!running) render(); } }).observe($('world'));

// ---------- частицы и тосты ----------
function burst(x, y, colors, n, sp = 60, up = 40, grav = 160, life = 0.7) {
  if (RM) return;
  for (let i = 0; i < n; i++) parts.push({ x, y, vx: (Math.random() - 0.5) * sp, vy: -Math.random() * up - 10, g: grav, life: life * (0.6 + Math.random() * 0.6), c: colors[i % colors.length], s: 1 + Math.random() * 1.6 });
}
// уведомления идут по одному, без наслоения
const toastQ = []; let toastBusy = false;
function toast(html, kind) { toastQ.push([html, kind]); if (toastQ.length > 4) toastQ.splice(0, toastQ.length - 4); if (!toastBusy) nextToast(); }
function nextToast() {
  const item = toastQ.shift(); if (!item) { toastBusy = false; return; }
  toastBusy = true;
  const box = $('toasts'), n = document.createElement('div');
  n.className = 'toast ' + item[1]; n.innerHTML = item[0]; box.replaceChildren(n);
  const hold = toastQ.length ? 1700 : 2600;
  setTimeout(() => n.classList.add('out'), hold); setTimeout(() => { n.remove(); nextToast(); }, hold + 380);
}
let arriving = false;
function unlock(id) {
  if (ach.has(id)) return;
  ach.add(id); const a = ACH.find((x) => x.id === id);
  toast(`<b>★ ${esc(t('ach'))}: ${esc(L(a))}</b> — ${esc(L(a.d))}`, 'ach'); SFX.ach();
  burst(hero.x, hero.y - 36, ['#ff5d8f', '#ffd23f', '#3ee6c1'], 18, 90, 70);
  if (ST[cur]?.id === 'hire' && !arriving) renderPanel();
}
function collect(c) {
  if (c.got) return;
  c.got = true; got++;
  burst(c.x, c.y, ['#ffd23f', '#fff3c4'], 14, 70, 60);
  SFX.coin();
  toast(`<b>★ ${got}/8</b> ${esc(L(FACTS[c.f]))}`, 'fact');
  $('st-coins').textContent = `★ ${got}/8`;
  if (c.hidden) unlock('hidden');
  if (got === 8) unlock('facts');
}
const elapsed = () => (started ? ((stopAt || performance.now()) - t0) / 1000 : 0);
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

// ---------- логика ----------
function walkTo(i) { hero.target = stX(i) - 62; hero.goal = i; }
function teleport(i) { hero.x = stX(i) - 62; hero.target = null; hero.goal = -1; camX = clampCam(hero.x - viewW * 0.4); moved = true; }
const OY = () => Math.min(visH - 160, TOUCH ? 34 : 60); // лишняя высота уходит под пол — там кнопки
const clampCam = (x) => Math.max(0, Math.min(Math.max(0, WORLD_W - viewW), x));

function update(dt) {
  time += dt;
  let dir = (inp.r ? 1 : 0) - (inp.l ? 1 : 0), speed = 115;
  if (dir) { hero.target = null; hero.goal = -1; }
  else if (hero.target != null) {
    const d = hero.target - hero.x;
    if (Math.abs(d) < 3) { hero.x = hero.target; hero.target = null; } else { dir = Math.sign(d); speed = Math.abs(d) > 240 ? 300 : 150; }
  }
  if (dir) { hero.face = dir; moved = true; }
  hero.vx = dir * speed;
  hero.x = Math.max(14, Math.min(WORLD_W - 14, hero.x + hero.vx * dt));
  if (inp.jump) { inp.jump = false; if (hero.ground) { hero.vy = -215; hero.ground = false; SFX.jump(); moved = true; burst(hero.x, FLOOR, ['#6b5d99'], 5, 30, 8, 60, 0.4); } }
  const prevY = hero.y;
  hero.vy += 540 * dt; hero.y += hero.vy * dt;
  const wasGround = hero.ground; hero.ground = false;
  const land = (y) => { if (!wasGround && hero.vy > 140) burst(hero.x, y, ['#6b5d99', '#8b7bc4'], 6, 40, 10, 80, 0.4); hero.y = y; hero.vy = 0; hero.ground = true; };
  if (hero.vy >= 0 && hero.x > SHELF.x1 && hero.x < SHELF.x2 && prevY <= SHELF.y + 0.5 && hero.y >= SHELF.y) land(SHELF.y);
  if (hero.y >= FLOOR) land(FLOOR);
  if (hero.vx && hero.ground) {
    hero.anim += dt * (Math.abs(hero.vx) / 115) * 8;
    hero.stepT -= dt;
    if (hero.stepT < 0) { hero.stepT = 0.27 * 115 / Math.abs(hero.vx); SFX.step(); burst(hero.x - hero.face * 8, hero.y, ['#4e4280'], 1, 10, 4, 20, 0.35); }
  } else hero.anim = 0;

  const target = clampCam(hero.x - viewW * (TOUCH ? 0.5 : 0.4));
  camX = RM ? target : camX + (target - camX) * Math.min(1, dt * 5);

  for (const c of COINS) if (!c.got && !c.cat && Math.abs(c.x - hero.x) < 12 && c.y > hero.y - 34 && c.y < hero.y + 2) collect(c);

  // станция открывается, только когда герой остановился у неё: по пути панель не мелькает
  const near = ST.findIndex((s, i) => Math.abs(hero.x - stX(i)) < 100);
  const stopped = hero.ground && hero.vx === 0;
  if (near !== -1 && near !== cur) {
    if (hero.goal === near && hero.target == null) arrive(near);
    else if (hero.goal < 0) { settle = stopped ? settle + dt : 0; if (settle > 0.3) arrive(near); }
  } else settle = 0;
  if (hero.target == null) hero.goal = -1;
  const away = hero.vx !== 0 && near !== cur;
  if (away !== dimmed) { dimmed = away; $('panel').classList.toggle('dim', away); }

  if (doorOpen) door += (1 - door) * Math.min(1, dt * 3);
  for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.life -= dt; if (p.life <= 0) { parts.splice(i, 1); continue; } p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; }

  const s = Math.floor(elapsed());
  if (s !== lastSec) { lastSec = s; $('st-time').textContent = fmt(s); }
}

function arrive(i) {
  cur = i; arriving = true;
  const s = ST[i]; seen.add(s.id); SFX.arrive();
  bubble = { text: seen.size === ST.length && s.id === 'hire' ? t('done') : QUIPS[lang][s.id], until: time + 3.2 };
  if (s.id === 'hire' && !doorOpen) {
    doorOpen = true; stopAt = performance.now(); SFX.door();
    burst(pcX(6), FLOOR - 60, ['#ff5d8f', '#ffd23f', '#3ee6c1', '#8fd3ff', '#fff'], 60, 160, 120, 120, 1.6);
    if (elapsed() < 120) unlock('speed');
  }
  if (seen.size === ST.length) unlock('explorer');
  arriving = false;
  renderMap(); renderPanel(true);
}

// ---------- отрисовка ----------
const IMG = {};
const img = (src) => { if (!IMG[src]) { const im = new Image(); im.decoding = 'async'; im.src = src; IMG[src] = im; } return IMG[src]; };
const fitCache = new Map();
function fit(s, max) {
  const k = g.font + '|' + max + '|' + s; if (fitCache.has(k)) return fitCache.get(k);
  let r = s; if (g.measureText(r).width > max) { while (r.length > 1 && g.measureText(r + '…').width > max) r = r.slice(0, -1); r += '…'; }
  fitCache.set(k, r); return r;
}
const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
function rrect(x, y, w, h, r) { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); }

function render() {
  const k = dpr * u, oy = OY(), top = -oy - 2;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
  g.imageSmoothingEnabled = false;
  g.setTransform(k, 0, 0, k, -camX * k, oy * k);
  const x0 = camX - 10, x1 = camX + viewW + 10, W = x1 - x0, vis = (a, b) => b > x0 - 20 && a < x1 + 20;

  // стена
  R(x0, top, W, FLOOR - top, '#231d3a');
  for (let x = Math.floor(x0 / 40) * 40; x < x1; x += 40) R(x, top, 1, FLOOR - 31 - top, 'rgba(255,255,255,.035)');
  R(x0, FLOOR - 31, W, 2, '#3a3160'); R(x0, FLOOR - 29, W, 29, '#2b2447');
  for (let x = Math.floor(x0 / 60) * 60; x < x1; x += 60) R(x, FLOOR - 29, 1, 29, 'rgba(0,0,0,.18)');
  R(x0, top, W, 4, '#16122a');
  // пол
  R(x0, FLOOR, W, 400, '#3a2f5c'); R(x0, FLOOR, W, 2, '#5a4a8a'); R(x0, FLOOR + 14, W, 1, 'rgba(0,0,0,.14)');
  for (let x = Math.floor(x0 / 26) * 26; x < x1; x += 26) R(x, FLOOR + 2, 1, 12, 'rgba(0,0,0,.2)');
  for (let x = Math.floor(x0 / 26) * 26 + 13; x < x1; x += 26) R(x, FLOOR + 15, 1, 25, 'rgba(0,0,0,.2)');
  R(x0, FLOOR + 40, W, 1, 'rgba(0,0,0,.14)');

  // окна и постеры
  for (let i = 0; i < 6; i++) { const wx = gapX(i); if (vis(wx - 40, wx + 40)) { drawWindow(wx); if (picks[i]) drawPoster(wx, picks[i]); } }
  if (vis(0, 190)) drawNeon();
  // световые конусы и таблички
  ST.forEach((s, i) => { const x = pcX(i); if (!vis(x - 70, x + 70)) return; drawCone(x, i === cur); drawPlaque(x, i, s); });
  if (vis(SHELF.x1, SHELF.x2)) drawShelf();
  // станции
  ST.forEach((s, i) => { const x = pcX(i); if (vis(x - 70, x + 70)) PROPS[s.id](x, i === cur); });
  drawPlant(150); drawPlant(WORLD_W - 30);
  if (vis(CAT_X - 20, CAT_X + 20)) drawCat(CAT_X);
  // монеты
  for (const c of COINS) if (!c.got && !c.cat && vis(c.x - 8, c.x + 8)) drawCoin(c);
  // герой
  const air = Math.min(1, (FLOOR - hero.y) / 60);
  g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(hero.x, (hero.y < FLOOR && !(hero.x > SHELF.x1 && hero.x < SHELF.x2 && hero.y <= SHELF.y) ? FLOOR : hero.y) + 1, 10 * (1 - air * 0.5), 2.2, 0, 0, 7); g.fill();
  let spr = SPR.idle, bob = 0;
  if (!hero.ground) spr = SPR.jump;
  else if (hero.vx) { const f = Math.floor(hero.anim) % 4; spr = [SPR.a, SPR.idle, SPR.b, SPR.idle][f]; bob = f % 2 ? 0 : -1; }
  else if (time % 3.4 < 0.14) spr = SPR.blink;
  g.save(); g.translate(Math.round(hero.x), Math.round(hero.y) + bob); if (hero.face < 0) g.scale(-1, 1);
  g.drawImage(spr, -14, -35, 28, 36); g.restore();
  // частицы
  for (const p of parts) { g.globalAlpha = Math.min(1, p.life * 2); R(p.x, p.y, p.s, p.s, p.c); }
  g.globalAlpha = 1;
  // реплика и подсказка
  if (bubble && time < bubble.until) drawBubble(bubble.text, hero.x, hero.y - 40);
  if (!moved && Math.floor(time * 2) % 2 === 0) { g.font = '800 12px Unb, sans-serif'; g.fillStyle = '#ffd23f'; g.fillText('→', hero.x + 18, hero.y - 14); }
  if (catAwake > time) { g.font = '600 6px Int, sans-serif'; g.fillStyle = '#fff'; g.fillText(t('meow'), CAT_X + 6, FLOOR - 16 - (2.6 - (catAwake - time)) * 4); }
}

function drawWindow(wx) {
  const L0 = wx - 32, T0 = 8, W0 = 64, H0 = 40;
  R(L0 - 3, T0 - 3, W0 + 6, H0 + 6, '#3b3166');
  g.save(); rrect(L0, T0, W0, H0, 0); g.clip();
  const gr = g.createLinearGradient(0, T0, 0, T0 + H0); gr.addColorStop(0, '#0c0922'); gr.addColorStop(1, '#3a2366'); g.fillStyle = gr; g.fillRect(L0, T0, W0, H0);
  const mx = 760 + camX * 0.95; if (mx > L0 - 8 && mx < L0 + W0 + 8) { g.fillStyle = '#fff3c4'; g.beginPath(); g.arc(mx, 19, 5, 0, 7); g.fill(); g.fillStyle = '#2a1a50'; g.beginPath(); g.arc(mx + 2.5, 17.5, 4, 0, 7); g.fill(); }
  for (const s of STARS) { const sx = s.x + camX * 0.85; if (sx < L0 || sx > L0 + W0) continue; const tw = RM ? 1 : 0.5 + 0.5 * Math.sin(time * 2 + s.p * 20); g.fillStyle = `rgba(255,255,255,${0.3 + 0.6 * tw})`; g.fillRect(sx, s.y, 0.8, 0.8); }
  for (const b of CITY) {
    const bx = b.x + camX * 0.6; if (bx + b.w < L0 || bx > L0 + W0) continue;
    R(bx, 48 - b.h, b.w, b.h, '#150f2b');
    b.l.forEach((on, j) => { if (on) R(bx + 2 + (j % 2) * (b.w / 2), 48 - b.h + 3 + Math.floor(j / 2) * 5, 1.6, 2, '#ffd23f'); });
  }
  g.restore();
  R(wx - 1, T0, 2, H0, '#3b3166'); R(L0, T0 + 19, W0, 2, '#3b3166'); R(L0 - 5, T0 + H0 + 3, W0 + 10, 3, '#4a3f7a');
}
function drawPoster(x, game) {
  const near = Math.abs(hero.x - x) < 70, w = 44, h = 28, y = 60;
  R(x - w / 2 - 2, y - 2, w + 4, h + 4, game.by === 'team' ? '#3ee6c1' : '#ffd23f');
  R(x - w / 2, y, w, h, '#0b0916');
  const im = img(media(game.cover));
  if (im.complete && im.naturalWidth) { g.imageSmoothingEnabled = true; g.drawImage(im, x - w / 2, y, w, h); g.imageSmoothingEnabled = false; }
  if (near) { const p = 0.6 + 0.4 * Math.sin(time * 6); g.globalAlpha = p; g.fillStyle = '#ffd23f'; g.beginPath(); g.moveTo(x - 5, y + 8); g.lineTo(x + 7, y + 14); g.lineTo(x - 5, y + 20); g.fill(); g.globalAlpha = 1; }
  g.font = '600 5px Int, sans-serif'; g.textAlign = 'center';
  g.fillStyle = near ? '#ffd23f' : '#cfc8ee';
  g.fillText(near ? t('playHint') + ' · ' + fit(game.title, 40) : fit(game.title, 62), x, y + h + 8);
  g.textAlign = 'left';
}
function drawNeon() {
  const flick = RM || Math.sin(time * 37) > -0.97 ? 1 : 0.35;
  g.save(); g.textAlign = 'center';
  g.shadowBlur = 8 * dpr * u; g.globalAlpha = flick;
  g.font = '800 13px Unb, sans-serif'; g.shadowColor = g.fillStyle = '#ff5d8f'; g.fillText(t('neon1'), 92, 30);
  g.font = '800 10px Unb, sans-serif'; g.shadowColor = g.fillStyle = '#3ee6c1'; g.fillText(t('neon2'), 92, 44);
  g.restore(); g.textAlign = 'center';
  g.font = '600 5.5px Int, sans-serif'; g.fillStyle = '#a9a2c7'; g.fillText(t('marquee'), 92, 56);
  if (co) { g.font = '800 6px Unb, sans-serif'; g.fillStyle = '#ffd23f'; g.fillText(fit(t('p2', co.name).toUpperCase(), 170), 92, 68); }
  g.textAlign = 'left';
}
function drawCone(x, on) {
  const gr = g.createLinearGradient(0, 26, 0, FLOOR);
  gr.addColorStop(0, `rgba(255,210,63,${on ? 0.16 : 0.04})`); gr.addColorStop(1, 'rgba(255,210,63,0)');
  g.fillStyle = gr; g.beginPath(); g.moveTo(x - 10, 26); g.lineTo(x + 10, 26); g.lineTo(x + 62, FLOOR); g.lineTo(x - 62, FLOOR); g.fill();
}
function drawPlaque(x, i, s) {
  const on = i === cur;
  g.font = '800 6px Unb, sans-serif';
  const txt = `${s.id === hot ? '★ ' : ''}${i + 1} · ${L(s).toUpperCase()}`, w = g.measureText(txt).width + 10;
  R(x - w / 2 - 1, 13, w + 2, 13, on ? '#ffd23f' : '#3e3466'); R(x - w / 2, 14, w, 11, on ? '#ffd23f' : '#2d2649');
  g.fillStyle = on ? '#241a00' : seen.has(s.id) ? '#f3efff' : '#a9a2c7'; g.textAlign = 'center'; g.fillText(txt, x, 22); g.textAlign = 'left';
}
function drawShelf() {
  const { x1, x2, y } = SHELF;
  R(x1, y, x2 - x1, 4, '#8b6a3f'); R(x1, y + 4, x2 - x1, 1, '#5e4526'); R(x1 + 4, y + 5, 2, 6, '#5e4526'); R(x2 - 6, y + 5, 2, 6, '#5e4526');
  R(x1 + 2, y - 9, 3, 9, '#ff5d8f'); R(x1 + 5, y - 7, 3, 7, '#3ee6c1'); R(x1 + 8, y - 10, 3, 10, '#ffd23f'); R(x2 - 8, y - 6, 6, 6, '#8fd3ff');
}
function drawPlant(x) {
  R(x - 6, FLOOR - 12, 12, 12, '#b5643c'); R(x - 7, FLOOR - 13, 14, 3, '#d27a4d');
  g.fillStyle = '#2fae7d'; [[-6, -22, 5, 10], [1, -26, 5, 14], [-2, -30, 4, 18], [4, -20, 5, 8]].forEach(([a, b, w, h]) => g.fillRect(x + a, FLOOR + b, w, h));
}
function drawCoin(c) {
  const y = c.y + (RM ? 0 : Math.sin(time * 3 + c.x) * 2), w = Math.abs(Math.cos(time * 2.4 + c.x)) * 5 + 1;
  g.fillStyle = c.hidden ? '#ff5d8f' : '#c99a1b'; g.beginPath(); g.ellipse(c.x, y, w + 1, 6, 0, 0, 7); g.fill();
  g.fillStyle = c.hidden ? '#ffb3c7' : '#ffd23f'; g.beginPath(); g.ellipse(c.x, y, w, 5, 0, 0, 7); g.fill();
  if (w > 3) { g.fillStyle = '#fff8d6'; g.fillRect(c.x - 0.5, y - 3, 1, 4); }
  if (c.hidden && !RM && Math.sin(time * 5) > 0.6) { R(c.x + 6, y - 7, 1, 3, '#fff'); R(c.x + 5, y - 6, 3, 1, '#fff'); }
}
function drawCat(x) {
  const y = FLOOR, awake = catAwake > time;
  R(x - 8, y - 6, 14, 6, '#e8964a'); R(x + 4, y - 9, 8, 7, '#e8964a'); R(x + 4, y - 11, 2, 2, '#e8964a'); R(x + 10, y - 11, 2, 2, '#e8964a');
  R(x - 6, y - 6, 2, 6, '#b8692b'); R(x - 1, y - 6, 2, 6, '#b8692b');
  const tail = awake && !RM ? Math.sin(time * 10) * 1.5 : 0; R(x - 13, y - 3 + tail, 5, 2, '#e8964a');
  if (awake) { R(x + 6, y - 7, 1.5, 1.5, '#1a1530'); R(x + 9.5, y - 7, 1.5, 1.5, '#1a1530'); } else { R(x + 5.5, y - 6.5, 2, 0.8, '#1a1530'); R(x + 9, y - 6.5, 2, 0.8, '#1a1530'); }
  R(x + 7.7, y - 5, 1, 0.8, '#ffb3c7');
  if (!awake && !RM) { g.font = '800 5px Unb, sans-serif'; g.fillStyle = 'rgba(169,162,199,.8)'; const z = (time * 0.8) % 1; g.fillText('z', x + 12 + z * 4, y - 12 - z * 8); }
}
function drawBubble(text, x, y) {
  g.font = '600 6px Int, sans-serif';
  const words = text.split(' '), lines = []; let ln = '';
  for (const w of words) { const tt = ln ? ln + ' ' + w : w; if (g.measureText(tt).width > 96 && ln) { lines.push(ln); ln = w; } else ln = tt; }
  lines.push(ln);
  const w = Math.max(...lines.map((l) => g.measureText(l).width)) + 10, h = lines.length * 7.5 + 6;
  const bx = Math.max(camX + 4, Math.min(camX + viewW - w - 4, x - w / 2)), by = y - h;
  g.fillStyle = '#fff'; rrect(bx, by, w, h, 3); g.fill();
  g.beginPath(); g.moveTo(x - 3, by + h); g.lineTo(x + 3, by + h); g.lineTo(x, by + h + 4); g.fill();
  g.fillStyle = '#1a1530'; lines.forEach((l, i) => g.fillText(l, bx + 5, by + 9 + i * 7.5));
}
function desk(x) { R(x - 40, FLOOR - 26, 80, 5, '#6a58a3'); R(x - 40, FLOOR - 21, 80, 1, '#4a3d75'); R(x - 36, FLOOR - 21, 4, 21, '#4a3d75'); R(x + 32, FLOOR - 21, 4, 21, '#4a3d75'); }
function tick(x, y, s, c) { g.strokeStyle = c; g.lineWidth = s * 0.28; g.beginPath(); g.moveTo(x - s * 0.5, y); g.lineTo(x - s * 0.1, y + s * 0.4); g.lineTo(x + s * 0.55, y - s * 0.45); g.stroke(); }
const PROPS = {
  teardown(x) {
    R(x - 28, FLOOR - 30, 3, 30, '#6b5d99'); R(x + 25, FLOOR - 30, 3, 30, '#6b5d99'); R(x - 1, FLOOR - 30, 3, 26, '#4a3d75');
    R(x - 36, FLOOR - 78, 72, 50, '#8b7bc4'); R(x - 33, FLOOR - 75, 66, 44, '#f3efff');
    R(x - 29, FLOOR - 71, 26, 18, '#5aa9e6'); R(x - 27, FLOOR - 61, 22, 6, '#2fae7d'); R(x - 22, FLOOR - 68, 5, 5, '#ffd23f');
    g.strokeStyle = '#ff5d8f'; g.lineWidth = 1.2; g.beginPath(); g.arc(x - 19, FLOOR - 66, 6 + (RM ? 0 : Math.sin(time * 4)), 0, 7); g.stroke();
    g.beginPath(); g.moveTo(x - 12, FLOOR - 66); g.lineTo(x + 2, FLOOR - 66); g.stroke();
    [[x + 4, FLOOR - 72, '#ffd23f'], [x + 16, FLOOR - 70, '#ff9ec0'], [x + 6, FLOOR - 58, '#8fe9d2'], [x + 18, FLOOR - 57, '#ffd23f']].forEach(([a, b, c]) => { R(a, b, 10, 10, c); R(a + 2, b + 3, 6, 1, 'rgba(0,0,0,.3)'); R(a + 2, b + 6, 4, 1, 'rgba(0,0,0,.3)'); });
    R(x - 29, FLOOR - 48, 30, 1.5, '#5a4a8a'); R(x - 29, FLOOR - 44, 22, 1.5, '#5a4a8a'); R(x - 29, FLOOR - 40, 34, 1.5, '#5a4a8a');
  },
  spec(x) {
    R(x - 3, FLOOR - 20, 6, 20, '#4a3d75'); R(x - 16, FLOOR - 3, 32, 3, '#4a3d75');
    R(x - 28, FLOOR - 84, 56, 66, '#c9b26b'); R(x - 26, FLOOR - 82, 52, 62, '#fffbe0'); R(x - 9, FLOOR - 87, 18, 7, '#8a8aa0');
    const n = RM ? 5 : Math.min(5, Math.floor((time * 1.4) % 8));
    for (let k = 0; k < 5; k++) {
      const y = FLOOR - 74 + k * 11;
      R(x - 21, y, 7, 7, '#5a4a8a'); R(x - 20, y + 1, 5, 5, k < n ? '#13906f' : '#fffbe0');
      if (k < n) tick(x - 17.5, y + 3.5, 5, '#fff');
      R(x - 10, y + 2, [30, 24, 28, 18, 26][k], 2, '#8a7a55');
    }
  },
  agents(x) {
    desk(x);
    R(x - 24, FLOOR - 60, 48, 33, '#2a2346'); R(x - 21, FLOOR - 57, 42, 27, '#0b0916'); R(x - 3, FLOOR - 27, 6, 2, '#2a2346');
    g.save(); g.beginPath(); g.rect(x - 21, FLOOR - 57, 42, 27); g.clip();
    const cols = ['#3ee6c1', '#ffd23f', '#8fd3ff', '#ff9ec0'];
    for (let k = 0; k < 8; k++) { const yy = FLOOR - 57 + ((k * 4.5 + (RM ? 0 : time * 9)) % 32) - 2; R(x - 18 + (k % 3) * 3, yy, [24, 14, 30, 18, 10, 26, 20, 16][k], 1.6, cols[k % 4]); }
    g.restore();
    [[x - 60, '#8b7bc4', 'Claude Code', 0], [x + 50, '#4fb3ff', 'Codex', 1]].forEach(([bx, c, name, ph]) => {
      const by = FLOOR - 44 + (RM ? 0 : Math.sin(time * 2.6 + ph * 2) * 3);
      R(bx - 1, by - 7, 2, 6, '#a9a2c7'); R(bx - 2, by - 9, 4, 3, Math.sin(time * 4 + ph) > 0 ? '#ff5d8f' : '#ffd23f');
      g.fillStyle = c; rrect(bx - 9, by - 2, 18, 18, 4); g.fill();
      const bl = (time + ph) % 2.7 < 0.12; R(bx - 5, by + 4, 3, bl ? 0.8 : 3, '#0b0916'); R(bx + 2, by + 4, 3, bl ? 0.8 : 3, '#0b0916');
      g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(bx, FLOOR + 1, 7, 1.6, 0, 0, 7); g.fill();
      g.font = '600 5px Int, sans-serif'; g.fillStyle = '#a9a2c7'; g.textAlign = 'center'; g.fillText(name, bx, by + 24); g.textAlign = 'left';
    });
  },
  playtest(x) {
    desk(x);
    R(x - 30, FLOOR - 52, 16, 26, '#8b7bc4'); R(x - 28, FLOOR - 50, 12, 21, '#0b0916');
    R(x - 6, FLOOR - 56, 40, 28, '#8b7bc4'); R(x - 4, FLOOR - 54, 36, 24, '#0b0916'); R(x + 11, FLOOR - 28, 6, 2, '#8b7bc4');
    const p = RM ? 1 : 0.6 + 0.4 * Math.sin(time * 4);
    g.globalAlpha = p; tick(x - 22, FLOOR - 40, 7, '#3ee6c1'); tick(x + 14, FLOOR - 43, 11, '#3ee6c1'); g.globalAlpha = 1;
    const ph = (time * 0.5) % 1, bx = x - 34 + ph * 60;
    if (ph < 0.85) { R(bx, FLOOR - 29, 4, 3, '#c0392b'); R(bx + (Math.floor(time * 10) % 2), FLOOR - 26, 1, 1, '#1a1530'); R(bx + 3 - (Math.floor(time * 10) % 2), FLOOR - 26, 1, 1, '#1a1530'); }
    else { g.font = '800 7px Unb, sans-serif'; g.fillStyle = '#3ee6c1'; g.fillText('✓', bx - 2, FLOOR - 28); }
  },
  metrics(x) {
    R(x - 3, FLOOR - 30, 6, 30, '#4a3d75'); R(x - 14, FLOOR - 4, 28, 4, '#4a3d75');
    R(x - 34, FLOOR - 84, 68, 54, '#2a2346'); R(x - 31, FLOOR - 81, 62, 48, '#0b0916');
    const hs = [38, 24, 15, 9, 4], grow = RM ? 1 : Math.min(1, ((time * 0.5) % 3));
    hs.forEach((h, k) => { const hh = h * grow; R(x - 26 + k * 11, FLOOR - 36 - hh, 8, hh, k === 4 ? '#ff5d8f' : '#3ee6c1'); });
    g.font = '800 6px Unb, sans-serif'; g.fillStyle = '#ff5d8f'; g.fillText('D1 2,4%', x - 4, FLOOR - 72);
    g.font = '600 4.5px Int, sans-serif'; g.fillStyle = '#a9a2c7'; g.fillText('D0  D1  D3  D7  D14', x - 27, FLOOR - 32 + 0);
  },
  arcade(x) {
    R(x - 19, FLOOR - 76, 38, 76, '#c23a68'); R(x - 17, FLOOR - 76, 34, 76, '#ff5d8f');
    R(x - 15, FLOOR - 73, 30, 9, '#ffd23f'); g.font = '800 5px Unb, sans-serif'; g.fillStyle = '#241a00'; g.textAlign = 'center'; g.fillText('PLAY', x, FLOOR - 66.5); g.textAlign = 'left';
    R(x - 13, FLOOR - 61, 26, 21, '#0b0916');
    const bx = x - 11 + Math.abs(((time * 30) % 44) - 22), by = FLOOR - 58 + Math.abs(((time * 23) % 30) - 15);
    R(bx, by, 2, 2, '#ffd23f'); R(x - 9 + Math.abs(((time * 20) % 28) - 14), FLOOR - 43, 8, 1.5, '#3ee6c1');
    R(x - 17, FLOOR - 37, 34, 7, '#a32a55'); R(x - 10, FLOOR - 41, 2, 5, '#222'); R(x - 11.5, FLOOR - 43, 5, 3, '#e74c3c');
    R(x + 2, FLOOR - 36, 3, 2, '#ffd23f'); R(x + 7, FLOOR - 36, 3, 2, '#3ee6c1');
    R(x - 3, FLOOR - 20, 6, 8, '#a32a55'); R(x - 1, FLOOR - 18, 2, 4, '#ffd23f');
  },
  hire(x) {
    g.save(); g.textAlign = 'center'; g.font = '800 7px Unb, sans-serif';
    g.shadowBlur = 6 * dpr * u; g.shadowColor = g.fillStyle = '#ff5d8f';
    g.globalAlpha = RM || Math.sin(time * 29) > -0.95 ? 1 : 0.4;
    g.fillText(fit(co ? co.name.toUpperCase() : t('door'), 90), x, FLOOR - 84); g.restore();
    R(x - 25, FLOOR - 76, 50, 76, '#5e3b18');
    const gr = g.createLinearGradient(0, FLOOR - 72, 0, FLOOR); gr.addColorStop(0, '#fff6c8'); gr.addColorStop(1, '#ffd23f');
    g.fillStyle = gr; g.fillRect(x - 21, FLOOR - 72, 42, 72);
    if (door > 0.05) { g.fillStyle = `rgba(255,230,140,${0.18 * door})`; g.beginPath(); g.moveTo(x - 21, FLOOR); g.lineTo(x + 21, FLOOR); g.lineTo(x + 50, FLOOR + 30); g.lineTo(x - 50, FLOOR + 30); g.fill(); }
    const lw = 42 * (1 - door * 0.82);
    R(x - 21, FLOOR - 72, lw, 72, '#8a5a2b'); R(x - 21 + 4, FLOOR - 66, Math.max(0, lw - 8), 26, '#7a4f24'); R(x - 21 + 4, FLOOR - 34, Math.max(0, lw - 8), 26, '#7a4f24');
    if (lw > 10) R(x - 21 + lw - 6, FLOOR - 38, 3, 3, '#ffd23f');
  },
};

// ---------- панели ----------
function card({ href, img: im, title, sub, play }) {
  const attr = play ? `type="button" data-play="${esc(play)}"` : `href="${esc(href)}" target="_blank" rel="noopener"`;
  const tag = play ? 'button' : 'a';
  return `<${tag} class="card" ${attr}><img src="${esc(im)}" alt="" loading="lazy"><span>${esc(title)}<em>${esc(sub)}</em></span></${tag}>`;
}
const DIFF = [
  { code: 'local ROUND_TIME = 90' },
  { code: 'Remotes.Roll.OnClientEvent:Connect(showRoll)' },
  { code: 'local face = math.random(1, 6)', bug: true },
  { code: 'DiceUI:Spin(face)' },
];
const LOG = {
  ru: [['me', 'я › бросок считается на клиенте — нарушает п.2. Перенеси на сервер, клиент только показывает'], ['ag', 'агент › исправил: сервер шлёт грань, клиент анимирует'], ['ok', 'тесты › 12/12 ✓ · второй агент: замечаний нет'], ['me', 'я › принято. Дальше п.3']],
  en: [['me', 'me › the roll is computed on the client — breaks item 2. Move it to the server; the client only shows it'], ['ag', 'agent › fixed: the server sends the face, the client animates'], ['ok', 'tests › 12/12 ✓ · second agent: no issues'], ['me', 'me › accepted. Next: item 3']],
};
const QUIZ = {
  ru: ['Перерисовать иконку и кнопки', 'Добавить ежедневные награды', 'Менять ядро: в первой сессии нет причины остаться'],
  en: ['Redraw the icon and buttons', 'Add daily rewards', 'Change the core: the first session gives no reason to stay'],
};
const TESTS = {
  ru: [['ok', '✓ раунд стартует за 3 с'], ['ok', '✓ до 7 игроков в лобби'], ['bad', '✗ телефон 375 px: кнопка «Бросок» за краем экрана'], ['mut', '→ баг-репорт агенту: шаги, ожидание, скриншот'], ['ok', '✓ правка, повторный прогон: 12/12']],
  en: [['ok', '✓ round starts within 3 s'], ['ok', '✓ up to 7 players in the lobby'], ['bad', '✗ 375 px phone: the Roll button is off-screen'], ['mut', '→ bug report to the agent: steps, expected, screenshot'], ['ok', '✓ fix, re-run: 12/12']],
};
const QUIPS = {
  ru: { teardown: 'Сначала понять, почему играют.', spec: 'Без галочек — не ТЗ.', agents: 'Найдёте баг в коде агента?', playtest: 'Телефон, ПК, ещё раз.', metrics: 'Цифры не врут. Ваше решение?', arcade: 'Постеры на стенах тоже играбельны!', hire: 'Ваш ход.' },
  en: { teardown: 'First: why do people play it?', spec: 'No checkboxes, no spec.', agents: 'Can you spot the agent’s bug?', playtest: 'Phone, PC, again.', metrics: 'Numbers don’t lie. Your call?', arcade: 'The wall posters are playable too!', hire: 'Your move.' },
};

const more = (html) => `<details class="more"><summary>${RU() ? 'Подробнее' : 'More'}</summary><div class="more-in">${html}</div></details>`;
function head() {
  if (cur < 0) return '';
  const s = ST[cur];
  const dots = ST.map((x, i) => `<i class="${i === cur ? 'on' : seen.has(x.id) ? 'seen' : ''}"></i>`).join('');
  const nx = cur < ST.length - 1 ? `<button type="button" class="nx" data-go="${cur + 1}">${esc(L(ST[cur + 1]))} →</button>` : '';
  const star = s.id === hot ? `<span class="foryou">★ ${RU() ? 'главное для роли' : 'key for the role'}</span>` : '';
  return `<header class="ph"><span class="badge">${cur + 1}/7 · ${esc(L(s))}</span><span class="dots" aria-hidden="true">${dots}</span>${star}${nx}</header>`;
}
// пара «разбор → моя игра»: сначала та, чья игра есть в подборке компании
const pairsFor = () => {
  const ok = PAIRS.map(([a, b]) => [tdById(a), byId(b)]).filter(([a, b]) => a && b);
  return [...ok.filter(([, b]) => picks.some((p) => p.id === b.id)), ...ok.filter(([, b]) => !picks.some((p) => p.id === b.id))];
};

const PANELS = {
  intro() {
    const ru = RU();
    const keys = TOUCH
      ? (ru ? ['<kbd>◀ ▶</kbd> идти', '<kbd>▲</kbd> прыжок', 'тап по постеру — играть'] : ['<kbd>◀ ▶</kbd> walk', '<kbd>▲</kbd> jump', 'tap a poster to play'])
      : (ru ? ['<kbd>← →</kbd> идти', '<kbd>пробел</kbd> прыжок', 'клик по постеру — играть'] : ['<kbd>← →</kbd> walk', '<kbd>space</kbd> jump', 'click a poster to play']);
    return `<h2>${co ? (ru ? `${esc(co.name)}, это студия из одного человека` : `${esc(co.name)}, meet a one-person studio`) : (ru ? 'Студия из одного человека' : 'A one-person studio')}</h2>
      <p class="lead">${ru ? '7 станций — как я делаю игру. Идите вправо.' : '7 stations — how I make a game. Walk right.'}</p>
      <div class="howto">${keys.map((k) => `<span>${k}</span>`).join('')}</div>
      <button type="button" class="next" data-go="0">${ru ? 'Начать →' : 'Start →'}</button>
      <p class="mut small">${ru ? '8 фактов-монет, два спрятаны. В конце — отчёт о прохождении.' : '8 fact coins, two are hidden. A run report at the end.'}</p>`;
  },
  teardown() {
    const ru = RU(), list = tdPicks(), [pair] = pairsFor(), sel = list.find((d) => d.id === state.td);
    const view = sel ? `<div class="tdview"><img src="${esc(media(sel.thumb))}" alt=""><div><b>${esc(sel.title)}</b><p>${esc(sel.sub.length > 190 ? sel.sub.slice(0, 190).replace(/\s+\S*$/, '') + '…' : sel.sub)}</p>
      <a class="next" href="${esc(live(sel.url))}" target="_blank" rel="noopener">${ru ? 'Открыть полный разбор ↗' : 'Open the full teardown ↗'}</a>${ru ? '<span class="mut small"> на английском</span>' : ''}</div></div>` : '';
    return `<h2>${ru ? 'Сначала — чужая игра' : 'It starts with someone else’s game'}</h2>
      <p class="lead">${ru ? '400+ разборов: что цепляет игрока и где он бросает. Нажмите на любой.' : '400+ teardowns: what hooks players and where they quit. Tap one.'}</p>
      <div class="cards">${list.map((d) => `<button type="button" class="card${d === sel ? ' sel' : ''}" data-td="${esc(d.id)}"><img src="${esc(media(d.thumb))}" alt="" loading="lazy"><span>${esc(d.title)}<em>${ru ? 'разбор' : 'teardown'} · ${esc(TD_CAT[d.cat]?.[lang] || d.cat)}</em></span></button>`).join('')}</div>
      ${view}
      ${more(`<p>${ru ? 'Конвейер свой: запись игры → Whisper → OCR → LLM → моя проверка. Около 150 разборов — Roblox.' : 'My own pipeline: recording → Whisper → OCR → LLM → my review. About 150 are Roblox.'}</p>
        ${pair ? `<p>${ru ? 'Из разбора — в свою игру:' : 'From a teardown to my own game:'} <a href="${esc(live(pair[0].url))}" target="_blank" rel="noopener">${esc(pair[0].title)}</a> → <button type="button" class="linkish" data-play="${esc(pair[1].id)}">${esc(pair[1].title)}</button></p>` : ''}
        <a class="btn" href="${esc(live('list/'))}" target="_blank" rel="noopener">${ru ? 'Все разборы' : 'All teardowns'} ↗</a>`)}`;
  },
  spec() {
    const ru = RU(), edu = roleId === 'edu';
    const items = edu
      ? (ru ? ['Правило', 'Алгоритм', 'Примеры', 'Типичная ошибка', 'Практика', 'Ответы'] : ['Rule', 'Algorithm', 'Examples', 'Typical mistake', 'Practice', 'Answers'])
      : (ru ? ['Раунд 90 с, до 7 игроков', 'Бросок решает сервер', 'Без длинных серий неудач', 'Игроку понятно каждую секунду', 'Автотест на каждый пункт'] : ['90 s round, up to 7 players', 'The server decides the roll', 'No long losing streaks', 'Clear to the player every second', 'An autotest for every item']);
    return `<h2>${edu ? (ru ? 'Стандарт урока' : 'A lesson standard') : (ru ? 'ТЗ, которое можно проверить' : 'A spec you can check')}</h2>
      <p class="lead">${edu ? (ru ? 'По нему я собрал ИИ-ассистента подготовки уроков.' : 'I built an AI lesson-prep assistant on it.') : (ru ? 'Dice & Dash, новое ядро раунда. Пункт 2 пригодится дальше.' : 'Dice & Dash, the new round core. Item 2 matters next.')}</p>
      <div class="spec"><ul id="spec-list">${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
      ${more(edu ? `<p>${ru ? '6,5 лет учил детей программированию — около 14 000 человеко-занятий. Математическое образование, работал учителем математики.' : '6.5 years teaching kids to code — about 14,000 student-lessons. Math degree, worked as a math teacher.'}</p>` : `<p>${ru ? 'Агенту нельзя сказать «сделай хорошо». Каждое ТЗ — список, который можно отметить галочками, и на каждый пункт есть тест.' : 'You can’t tell an agent “make it good”. Every spec is a list you can tick off, with a test per item.'}</p>`)}`;
  },
  agents() {
    const ru = RU(), ok = state.review;
    return `<h2>${ru ? 'Код пишут агенты. Решаю я' : 'Agents write the code. I make the calls'}</h2>
      <p class="lead">${ru ? 'Найдите строку, которая нарушает пункт 2: «бросок решает сервер».' : 'Find the line that breaks item 2: “the server decides the roll”.'}</p>
      <div class="diff">${DIFF.map((l, i) => `<button type="button" class="dl${ok && l.bug ? ' bug' : ''}" data-dl="${i}"><i>+</i>${esc(l.code)}</button>`).join('')}</div>
      <p class="verdict" id="verdict">${ok ? (ru ? '<b>Точно.</b> Бросок на клиенте подменит любой читер.' : '<b>Exactly.</b> Any cheater can fake a client-side roll.') : `<button type="button" class="linkish" data-reveal>${ru ? 'Показать ответ' : 'Show the answer'}</button>`}</p>
      <div class="log" id="log"${ok ? '' : ' hidden'}></div>
      ${more(`<p>${ru ? '9 месяцев каждый день с Claude Code и Codex: мелкие шаги, читаю каждый дифф, гоняю тесты, второй агент сверяет. Свои навыки и агенты, MCP к Roblox Studio.' : '9 months of daily work with Claude Code and Codex: small steps, I read every diff, run tests, a second agent cross-checks. Custom skills and agents, MCP into Roblox Studio.'}</p>
        <a class="btn" href="https://github.com/CondrusArsen/ai-agent-demo" target="_blank" rel="noopener">${ru ? 'ИИ-агент с tool calling и 9 тестами' : 'AI agent with tool calling and 9 tests'} ↗</a>`)}`;
  },
  playtest() {
    const ru = RU();
    return `<h2>${ru ? 'Готово — когда проверено' : 'Done means tested'}</h2>
      <div class="stats"><div class="stat"><b>45</b><span>${ru ? 'игр за 10 дней с коллегой' : 'games in 10 days with a teammate'}</span></div><div class="stat"><b>30</b><span>${ru ? 'мини-игр проходит бот-тестер' : 'mini-games played by a QA bot'}</span></div></div>
      <button type="button" class="next" data-run>${state.tests ? (ru ? '↻ Ещё раз' : '↻ Again') : (ru ? '▶ Запустить автотесты' : '▶ Run the autotests')}</button>
      <div class="tests" id="tests"${state.tests ? '' : ' hidden'}></div>
      ${more(`<p>${ru ? 'Каждая сборка — на телефоне и на ПК. Чек-лист приёмки, баг-репорт, правка, перепроверка. Playwright и vitest.' : 'Every build on a phone and a PC. Acceptance checklist, bug report, fix, re-test. Playwright and vitest.'}</p>
        <a class="btn" href="https://github.com/CondrusArsen/playable-ads-demo" target="_blank" rel="noopener">Playable Ads Demo ↗</a>`)}`;
  },
  metrics() {
    const ru = RU(), c = state.choice;
    const ans = c == null ? '' : c === 2
      ? (ru ? '<b>Мой выбор тоже.</b> Игрок уходит в первой сессии — это лечится ядром, а не кнопками. Новый прототип уже собран.' : '<b>My call too.</b> Players leave in the first session — that’s fixed by the core, not buttons. The new prototype is built.')
      : (ru ? '<b>Я выбрал ядро.</b> Игрок уходит в первой сессии — кнопки и награды это не лечат. Иконка — отдельная задача.' : '<b>I chose the core.</b> Players leave in the first session — buttons and rewards won’t fix it. The icon is a separate task.');
    return `<h2>${ru ? 'Своя игра — и честные цифры' : 'My own game, honest numbers'}</h2>
      <div class="stats"><div class="stat"><b>2,4%</b><span>D1 · Roblox</span></div><div class="stat"><b>1,6%</b><span>CTR ${ru ? 'иконки' : 'icon'}</span></div></div>
      <p class="lead">${ru ? 'Вы продюсер. Что делаем?' : 'You’re the producer. What now?'}</p>
      <div class="quiz">${QUIZ[lang].map((o, i) => `<button type="button" class="qo${c === i ? ' on' : ''}${c != null && i === 2 ? ' best' : ''}" data-q="${i}">${esc(o)}</button>`).join('')}</div>
      ${ans ? `<p class="verdict">${ans}</p>` : ''}
      ${more(`<p>+1 Knife Size Every Cut, ${ru ? 'ноябрь 2026.' : 'Nov 2026.'}</p><div class="row"><a class="btn" href="https://www.roblox.com/games/102709455340707" target="_blank" rel="noopener">${ru ? 'Игра в Roblox' : 'On Roblox'} ↗</a>
        <a class="btn" href="https://www.roblox.com/games/134519178428493" target="_blank" rel="noopener">Zombie Lake · ${ru ? 'совместный' : 'co-dev'} ↗</a></div>`)}`;
  },
  arcade() {
    const ru = RU();
    return `<h2>${co ? (ru ? `Подобрал для ${esc(co.name)}` : `Picked for ${esc(co.name)}`) : (ru ? 'Вставьте картридж' : 'Insert a cartridge')}</h2>
      <p class="lead">${ru ? 'Играются прямо здесь. Постеры на стенах — тоже.' : 'Playable right here. So are the wall posters.'}</p>
      <div class="cards">${picks.map((gm) => card({ play: gm.id, img: media(gm.cover), title: gm.title, sub: t(gm.by === 'team' ? 'team' : 'solo') })).join('')}</div>
      ${more(`<p>${ru ? '80+ веб-игр и прототипов: 40+ сделал сам, остальные — с коллегой.' : '80+ web games and prototypes: 40+ solo, the rest with a teammate.'}</p><a class="btn" href="${esc(live('list/'))}" target="_blank" rel="noopener">${t('more')}</a>`)}`;
  },
  hire() {
    const ru = RU(), other = Object.entries(ROLES).filter(([k]) => k !== roleId);
    const verdict = got === 8 ? (ru ? 'Все факты собраны — вы читаете внимательно.' : 'All facts found — you read carefully.')
      : got >= 6 ? (ru ? `Осталось ${8 - got}: попробуйте прыжок и… кота.` : `${8 - got} left: try jumping, and the cat.`) : '';
    return `<h2>${co ? (ru ? `${esc(co.name)}, давайте поговорим` : `${esc(co.name)}, let’s talk`) : (ru ? 'Давайте поговорим' : 'Let’s talk')}</h2>
      <div class="hire">
        <a class="main" href="${esc(cvUrl())}" target="_blank" rel="noopener"><span>${ru ? 'Резюме' : 'CV'} · ${esc(L(role))}</span><b>PDF ↓</b></a>
        <a href="https://t.me/qintin" target="_blank" rel="noopener"><span>Telegram</span><b>@qintin</b></a>
        <a href="mailto:arsen123593@gmail.com"><span>Email</span><b>arsen123593@gmail.com</b></a>
      </div>
      <div class="report">
        <div class="rep"><div><b>${fmt(elapsed())}</b><span>${ru ? 'время' : 'time'}</span></div><div><b>${got}/8</b><span>${ru ? 'фактов' : 'facts'}</span></div><div><b>${played.size}</b><span>${ru ? 'игр' : 'games'}</span></div><div><b>${ach.size}/${ACH.length}</b><span>${ru ? 'достижений' : 'badges'}</span></div></div>
        <ul class="badges">${ACH.map((a) => `<li class="${ach.has(a.id) ? 'on' : ''}" title="${esc(L(a.d))}"><b>★</b>${esc(L(a))}</li>`).join('')}</ul>
        ${verdict ? `<p class="verdict">${verdict}</p>` : ''}</div>
      ${more(`<div class="hire"><a href="https://www.linkedin.com/in/arseni-atrokhov/" target="_blank" rel="noopener"><span>LinkedIn</span><b>arseni-atrokhov</b></a><a href="https://github.com/CondrusArsen" target="_blank" rel="noopener"><span>GitHub</span><b>CondrusArsen</b></a></div>
        <p>${ru ? 'Удалённо, Гомель или Минск. Английский — чтение и переписка, созвоны — на русском.' : 'Remote (Belarus, UTC+3). English: reading and writing; calls in Russian.'}</p>
        <p class="mut">${ru ? 'Другие резюме:' : 'Other CVs:'} ${other.map(([, r]) => `<a href="${esc(media(r.cv[lang] || r.cv.ru))}" target="_blank" rel="noopener">${esc(L(r))}</a>`).join(' · ')}</p>`)}`;
  },
};

let swapT = 0;
function afterPanel(id, fresh) {
  if (id === 'spec') document.querySelectorAll('#spec-list li').forEach((n, i) => setTimeout(() => { n.classList.add('ok'); if (fresh) SFX.tick(); }, fresh ? 650 + i * 300 : 0));
  if (id === 'agents' && state.review) typeLines($('log'), LOG[lang], false);
  if (id === 'playtest' && state.tests) typeLines($('tests'), TESTS[lang], false);
}
function renderPanel(fresh = false) {
  const id = cur < 0 ? 'intro' : ST[cur].id;
  const html = head() + PANELS[id]();
  const box = $('panel-in');
  $('panel').classList.remove('dim'); dimmed = false;
  clearTimeout(swapT);
  if (!fresh || RM) { box.innerHTML = html; afterPanel(id, false); return; }
  box.classList.remove('in'); box.classList.add('out');
  swapT = setTimeout(() => {
    box.innerHTML = html; $('panel').scrollTop = 0;
    box.classList.remove('out'); void box.offsetWidth; box.classList.add('in');
    afterPanel(id, true);
  }, 220);
}

function typeLines(box, lines, anim) {
  box.hidden = false; box.innerHTML = '';
  let i = 0;
  const step = () => {
    if (!box.isConnected || i >= lines.length) return;
    box.insertAdjacentHTML('beforeend', `<div class="${lines[i][0]}">${esc(lines[i][1])}</div>`);
    if (anim) (lines[i][0] === 'bad' ? SFX.no : SFX.tick)();
    i++; if (anim) setTimeout(step, 520); else step();
  };
  step();
}
function renderMap() {
  $('map').innerHTML = ST.map((s, i) => `<li><button type="button" data-i="${i}" class="${s.id === hot ? 'hot ' : ''}${i === cur ? 'here ' : ''}${seen.has(s.id) ? 'seen' : ''}">${esc(L(s))}</button></li>`).join('');
  const h = document.querySelector('#map .here'); if (h) h.scrollIntoView({ inline: 'center', block: 'nearest' }); else $('map').scrollLeft = 0;
}

// ---------- игра в окне ----------
function openGame(id) {
  const gm = byId(id); if (!gm) return;
  $('play-title').textContent = gm.title;
  $('play-by').textContent = t(gm.by === 'team' ? 'team' : 'solo');
  $('play').classList.remove('ready');
  $('play-load').textContent = RU() ? 'Загружаю игру…' : 'Loading the game…';
  $('play-new').href = live(gm.play); $('play-new').title = RU() ? 'Открыть в новой вкладке' : 'Open in a new tab';
  $('play-frame').src = live(gm.play);
  $('play').showModal();
  played.add(id); unlock('player');
}
$('play-close').onclick = () => $('play').close();
$('play-frame').addEventListener('load', () => { if ($('play-frame').src !== 'about:blank') $('play').classList.add('ready'); });
$('play').addEventListener('close', () => { $('play-frame').src = 'about:blank'; });

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-td],[data-play],[data-go],[data-dl],[data-q],[data-run],[data-reveal],#map button');
  if (!el) return;
  if (el.dataset.td) { state.td = state.td === el.dataset.td ? null : el.dataset.td; SFX.tick(); renderPanel(); document.querySelector('.tdview')?.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'nearest' }); return; }
  if (el.dataset.play) return openGame(el.dataset.play);
  if (el.dataset.go != null) return walkTo(+el.dataset.go);
  if (el.dataset.i != null) return walkTo(+el.dataset.i);
  if (el.dataset.dl != null || el.hasAttribute('data-reveal')) {
    const line = DIFF[+el.dataset.dl];
    if (el.hasAttribute('data-reveal') || line.bug) {
      state.review = true; renderPanel();
      typeLines($('log'), LOG[lang], true);
      if (!el.hasAttribute('data-reveal')) { SFX.ok(); unlock('reviewer'); }
    } else {
      SFX.no(); el.classList.add('no');
      $('verdict').innerHTML = RU() ? 'Это нормально для клиента. Ищите, <b>кто решает бросок</b>.' : 'That’s fine on the client. Look for <b>who decides the roll</b>.';
    }
    return;
  }
  if (el.dataset.q != null) { state.choice = +el.dataset.q; (state.choice === 2 ? SFX.ok : SFX.tick)(); unlock('producer'); renderPanel(); return; }
  if (el.hasAttribute('data-run')) { state.tests = true; renderPanel(); typeLines($('tests'), TESTS[lang], true); setTimeout(() => unlock('tester'), 2700); }
});

// ---------- ввод ----------
const studioOn = () => $('studio').classList.contains('is-on');
addEventListener('keydown', (e) => {
  if ($('play').open) return;
  if (!studioOn()) { if (e.key === 'Enter' && document.activeElement === document.body) enter(0); return; }
  if (e.target.closest?.('button,a') && (e.key === ' ' || e.key === 'Enter')) return;
  const k = e.key.toLowerCase();
  if (k === 'arrowleft' || k === 'a' || k === 'ф') inp.l = true;
  else if (k === 'arrowright' || k === 'd' || k === 'в') inp.r = true;
  else if ((k === ' ' || k === 'arrowup' || k === 'w' || k === 'ц') && !e.repeat) inp.jump = true;
  else if (k === 'escape') return back();
  else return;
  e.preventDefault();
});
addEventListener('keyup', (e) => {
  const k = e.key.toLowerCase();
  if (k === 'arrowleft' || k === 'a' || k === 'ф') inp.l = false;
  if (k === 'arrowright' || k === 'd' || k === 'в') inp.r = false;
});
addEventListener('blur', () => { inp.l = inp.r = false; });
for (const [id, key] of [['b-l', 'l'], ['b-r', 'r'], ['b-j', 'jump']]) {
  const b = $(id);
  const on = (e) => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch { /* синтетическое событие */ } b.classList.add('on'); inp[key] = true; };
  const off = () => { b.classList.remove('on'); if (key !== 'jump') inp[key] = false; };
  b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('lostpointercapture', off);
  b.addEventListener('contextmenu', (e) => e.preventDefault());
}
function toWorld(e) { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / u + camX, (e.clientY - r.top) / u - OY()]; }
function hitPoster(wx, wy) { for (let i = 0; i < 6; i++) if (picks[i] && Math.abs(wx - gapX(i)) < 26 && wy > 56 && wy < 98) return picks[i]; return null; }
let pd = null;
cv.addEventListener('pointerdown', (e) => { pd = { x: e.clientX, y: e.clientY }; });
cv.addEventListener('pointerup', (e) => {
  if (!pd) return; const d = Math.hypot(e.clientX - pd.x, e.clientY - pd.y); pd = null; if (d > 14) return;
  const [wx, wy] = toWorld(e);
  const p = hitPoster(wx, wy); if (p) return openGame(p.id);
  if (Math.abs(wx - CAT_X) < 16 && wy > FLOOR - 18 && wy < FLOOR + 6) return petCat();
  if (Math.abs(wx - hero.x) < 14 && wy > hero.y - 36 && wy < hero.y + 2) { inp.jump = true; return; }
  const st = ST.findIndex((s, i) => Math.abs(wx - pcX(i)) < 46 && wy > 10 && wy < FLOOR + 4);
  if (st !== -1) return walkTo(st);
  hero.target = Math.max(14, Math.min(WORLD_W - 14, wx)); hero.goal = -1; moved = true;
});
cv.addEventListener('pointermove', (e) => {
  if (TOUCH) return; const [wx, wy] = toWorld(e);
  cv.style.cursor = hitPoster(wx, wy) || (Math.abs(wx - CAT_X) < 16 && wy > FLOOR - 18) || ST.some((s, i) => Math.abs(wx - pcX(i)) < 46 && wy > 10 && wy < FLOOR) ? 'pointer' : 'default';
});
function petCat() {
  catAwake = time + 2.6; SFX.meow();
  burst(CAT_X + 6, FLOOR - 14, ['#ff5d8f', '#ffb3c7'], 6, 30, 30, 20, 1);
  unlock('cat');
  const c = COINS.find((x) => x.cat); setTimeout(() => collect(c), 500);
}

// ---------- цикл и экраны ----------
function loop(ts) {
  if (!running) return;
  const dt = Math.min(0.12, (ts - last) / 1000 || 0); last = ts;
  if (!$('play').open && !document.hidden) {
    const n = Math.ceil(dt / 0.02); // слабые устройства: шаги физики по реальному времени
    for (let i = 0; i < n; i++) update(dt / n);
    render();
  }
  requestAnimationFrame(loop);
}
function show(id) { document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('is-on', s.id === id)); }
function enter(i) {
  show('studio'); resize();
  if (!started) { started = true; t0 = performance.now(); renderMap(); renderPanel(true); camX = 0; }
  if (i > 0) teleport(i);
  if (!running) { running = true; last = performance.now(); requestAnimationFrame(loop); }
}
function back() { running = false; inp.l = inp.r = false; show('attract'); }
$('start').onclick = () => enter(0);
$('q-games').onclick = () => enter(ST.findIndex((s) => s.id === 'arcade'));
$('q-hire').onclick = () => enter(ST.findIndex((s) => s.id === 'hire'));
$('back').onclick = back;
$('snd').onclick = () => { soundOn = !soundOn; localStorage.setItem('studio-sound', soundOn ? '1' : '0'); $('snd').classList.toggle('off', !soundOn); if (soundOn) SFX.coin(); };
$('snd').classList.toggle('off', !soundOn);

function renderTexts() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach((n) => { const v = t(n.dataset.t); if (typeof v === 'string') n.textContent = v; });
  $('lang').textContent = lang === 'ru' ? 'EN' : 'RU';
  $('q-cv').href = $('hud-cv').href = cvUrl();
  const rl = $('role-line');
  if (co) {
    $('p2').hidden = false; $('p2').textContent = t('p2', co.name);
    rl.textContent = t('forRole', co.name, L(role));
    const note = L(co.note); $('for-note').hidden = !note; $('for-note').textContent = note || '';
    document.title = `${co.name} × Arseni Atrokhov`;
  } else if (q.get('role')) rl.textContent = L(role);
  fitCache.clear();
  if (started) { renderMap(); renderPanel(); }
}
$('lang').onclick = () => { lang = lang === 'ru' ? 'en' : 'ru'; renderTexts(); };

document.fonts?.load('800 10px Unb', 'АБВ').then(() => fitCache.clear()).catch(() => {});
drawBig(false);
setInterval(() => { drawBig(true); setTimeout(() => drawBig(false), 160); }, 3200);
renderTexts();
// для проверки и скриншотов: ?go=3 сразу открывает станцию
if (q.get('go') != null) enter(+q.get('go') || 0);
window.__studio = { hero, COINS, ach, inp }; // для автопроверки
