import { GAMES, VAULT, TEARDOWNS } from '../arcade/data.js';
import { ROLES, findCompany } from '../studio/companies.js?v=2';
import { ME, LINKS, FACTS, FLAG, VERSIONS, DEVICE, MODULES, SOFT, MODE, PEOPLE, EDITIONS, ED_ORDER, BUILD, SPEC, DIFF, AGENT_LOG, TESTS, QUIZ, T, CHAT, FIT } from './content.js?v=3';

// ---------- основа ----------
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const q = new URLSearchParams(location.search);
const LIVE = 'https://condrusarsen.github.io/ai-game-lab/';
const onSite = location.hostname.endsWith('github.io');
const ROOT = new URL('../', import.meta.url).href; // корень сайта — страница может лежать и в /, и в /desk/
const media = (p) => (/^https?:/.test(p) ? p : ROOT + p);
const live = (p) => (/^https?:/.test(p) ? p : (onSite ? ROOT : LIVE) + p);
const ic = (id) => new URL(`img/ic/${id}.webp`, import.meta.url).href;
const PHONE = matchMedia('(max-width: 760px)');
const TOUCH = matchMedia('(pointer: coarse)').matches;
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (TOUCH && (navigator.hardwareConcurrency || 8) <= 4) document.body.classList.add('lite');

const forKey = (q.get('for') || '').trim();
const co = await findCompany(forKey);
let roleId = ROLES[q.get('role')] ? q.get('role') : co?.role || 'proto';
const nav = (navigator.language || 'ru').toLowerCase();
let lang = q.get('lang') || co?.lang || (/^(ru|be|uk|kk)/.test(nav) ? 'ru' : 'en');
if (lang !== 'en') lang = 'ru';
const L = (o) => (o && typeof o === 'object' && !Array.isArray(o) ? o[lang] ?? o.ru : o);
const t = (k) => T[lang][k];
const roleName = () => ROLES[roleId][lang];
const fill = (s) => s.replace(/\{co\}/g, co?.name || '').replace(/\{role\}/g, roleName());

const TEAM_FIX = new Set(['deep-contract']);
const ALL = [...GAMES, ...VAULT].map((g) => (TEAM_FIX.has(g.id) ? { ...g, by: 'team' } : g));
const SOLO = ALL.filter((g) => g.by === 'me'), TEAM = ALL.filter((g) => g.by !== 'me');
const TD_CAT = { Roblox: ['Roblox', 'Roblox'], 'Reference games': ['Референсы', 'Reference games'], 'Action & shooters': ['Экшен', 'Action'], 'Strategy & sim': ['Стратегии', 'Strategy & sim'], 'Puzzle & word': ['Головоломки', 'Puzzle'], 'Idle & casual': ['Казуал', 'Idle & casual'], 'RPG, roguelike & adventure': ['RPG и приключения', 'RPG & adventure'], 'Experiments & spaces': ['Эксперименты', 'Experiments'] };
const catName = (c) => (TD_CAT[c] || [c, c])[lang === 'ru' ? 0 : 1];
const ROLE_TD = { u: ['Idle & casual', 'Roblox'], proto: ['Idle & casual', 'Reference games'], gd: ['Roblox', 'Puzzle & word'], roblox: ['Roblox'], ai: ['Roblox', 'Idle & casual'], qa: ['Roblox', 'Action & shooters'], edu: ['Puzzle & word', 'Roblox'] };
const tdCats = () => co?.td || ROLE_TD[roleId] || ['Roblox'];
function tdPicks() {
  const pools = tdCats().map((c) => TEARDOWNS.filter((x) => x.cat === c && !/-reference$/.test(x.id)));
  const out = [];
  for (let i = 0; out.length < 3 && i < 12; i++) { const p = pools[i % pools.length]; const d = p[Math.floor(i / pools.length)]; if (d && !out.includes(d)) out.push(d); }
  return out;
}
const short = (s, n = 200) => (s.length > n ? s.slice(0, n).replace(/\s+\S*$/, '') + '…' : s);

// ---------- состояние ----------
const S = {
  g: { tab: 'flag', i: 0 },
  b: { cur: 0, done: new Set(), td: null, spec: new Set(), bug: false, miss: -1, tests: 0, quiz: null },
  td: { cat: tdCats()[0], open: null },
  ver: VERSIONS.length - 1,
  chat: { items: [], replies: [], started: false, busy: false },
};

// ---------- приложения ----------
const APPS = {
  games: { w: 980, h: 640, html: gamesHtml },
  build: { w: 940, h: 620, html: buildHtml },
  td: { w: 920, h: 600, html: tdHtml },
  chat: { w: 390, h: 470, html: chatHtml, after: chatAfter },
  cv: { w: 900, h: 680, html: cvHtml },
  about: { w: 900, h: 640, html: aboutHtml, after: (el) => setEra(S.ver) },
  sys: { w: 900, h: 680, html: sysHtml },
  studio: { w: 1020, h: 640, html: () => `<iframe src="${ROOT}studio/?lang=${lang}${forKey ? '&for=' + encodeURIComponent(forKey) : ''}" title="Studio" style="width:100%;height:100%;border:0;display:block" allow="autoplay"></iframe>` },
};
const appName = (id) => t('apps')[id];

// ---------- оконный менеджер ----------
const wins = new Map();
let zTop = 10, cascade = 0;
function deskArea(forId) {
  const W = innerWidth, H = innerHeight - 34;
  let left = W > 1180 ? 370 : 20, right = W > 1000 ? 140 : 20;
  const c = wins.get('chat');
  if (forId !== 'chat' && c && !c.el.hidden && !PHONE.matches) { right = W - c.el.offsetLeft + 14; if (W - left - right < 760) left = 20; }
  return { x: left, y: 12, w: W - left - right, h: H - 110 };
}
function openApp(id, from, opt = {}) {
  const app = APPS[id];
  if (!app) return;
  let w = wins.get(id);
  if (w) {
    if (w.el.hidden) { w.el.hidden = false; animateFrom(w.el, from || dockEl(id)); }
    focus(id); if (opt.rerender) render(id); return w;
  }
  const el = document.createElement('section');
  el.className = 'win';
  el.dataset.app = id;
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', appName(id));
  const a = deskArea(id);
  const ww = Math.min(app.w, a.w - 10), hh = Math.min(app.h, a.h);
  let x = a.x + (a.w - ww) / 2 + cascade, y = a.y + (a.h - hh) / 2 + cascade * 0.6;
  if (id === 'chat' && !PHONE.matches) { x = a.x + a.w - ww; y = a.y + 6; }
  x = Math.min(x, a.x + a.w - ww); y = Math.min(y, a.y + a.h - hh);
  cascade = (cascade + 26) % 104;
  Object.assign(el.style, { left: Math.max(8, x) + 'px', top: Math.max(8, y) + 'px', width: ww + 'px', height: hh + 'px' });
  el.innerHTML = `<header class="wt"><div class="lights"><button class="c" data-act="close" aria-label="Закрыть"></button><button class="m" data-act="mini" aria-label="Свернуть"></button><button class="x" data-act="max" aria-label="Развернуть"></button></div>
    <button class="home" data-act="close">‹ ${esc(t('home'))}</button>
    <div class="wt-t"><img src="${ic(id === 'studio' ? 'studio' : id)}" alt=""><span>${esc(appName(id))}</span></div><div class="wt-r"></div></header><div class="wb"></div>`;
  $('wins').appendChild(el);
  w = { el, id };
  wins.set(id, w);
  render(id);
  animateFrom(el, from || dockEl(id));
  focus(id);
  dockEl(id)?.classList.add('run');
  if (PHONE.matches) history.pushState({ app: id }, '');
  return w;
}
function render(id) {
  const w = wins.get(id); if (!w) return;
  const wb = w.el.querySelector('.wb');
  const keep = wb.scrollTop;
  wb.innerHTML = APPS[id].html();
  wb.scrollTop = keep;
  w.el.querySelector('.wt-t span').textContent = appName(id);
  APPS[id].after?.(w.el);
}
function animateFrom(el, from) {
  if (RM || !from) { el.classList.add('opening'); setTimeout(() => el.classList.remove('opening'), 500); return; }
  const r = from.getBoundingClientRect(), e = el.getBoundingClientRect();
  el.style.setProperty('--dx', (r.left + r.width / 2 - (e.left + e.width / 2)) + 'px');
  el.style.setProperty('--dy', (r.top + r.height / 2 - (e.top + e.height / 2)) + 'px');
  el.classList.remove('opening'); void el.offsetWidth; el.classList.add('opening');
  setTimeout(() => el.classList.remove('opening'), 520);
}
function focus(id) {
  wins.forEach((w) => w.el.classList.toggle('focus', w.id === id));
  const w = wins.get(id); if (w) w.el.style.zIndex = ++zTop;
}
function closeApp(id, fromHistory) {
  const w = wins.get(id); if (!w) return;
  if (id === 'about') setEra(-1);
  w.el.classList.add('closing');
  setTimeout(() => w.el.remove(), 250);
  wins.delete(id);
  dockEl(id)?.classList.remove('run');
  if (PHONE.matches && !fromHistory && history.state?.app) { skipPop = true; history.back(); }
}
function miniApp(id) {
  const w = wins.get(id), d = dockEl(id); if (!w) return;
  if (d) {
    const r = d.getBoundingClientRect(), e = w.el.getBoundingClientRect();
    w.el.style.setProperty('--dx', (r.left + r.width / 2 - (e.left + e.width / 2)) + 'px');
    w.el.style.setProperty('--dy', (r.top + r.height / 2 - (e.top + e.height / 2)) + 'px');
  }
  w.el.classList.add('mini');
  setTimeout(() => { w.el.hidden = true; w.el.classList.remove('mini'); }, 400);
}
let skipPop = false;
addEventListener('popstate', () => { if (skipPop) { skipPop = false; return; } const top = [...wins.values()].sort((a, b) => b.el.style.zIndex - a.el.style.zIndex)[0]; if (top) closeApp(top.id, true); });

// перетаскивание окна за заголовок
let drag = null;
$('wins').addEventListener('pointerdown', (e) => {
  const win = e.target.closest('.win'); if (!win) return;
  focus(win.dataset.app);
  const head = e.target.closest('.wt');
  if (!head || e.target.closest('button') || PHONE.matches || win.classList.contains('max')) return;
  drag = { win, x: e.clientX - win.offsetLeft, y: e.clientY - win.offsetTop };
  try { head.setPointerCapture(e.pointerId); } catch {}
});
addEventListener('pointermove', (e) => {
  if (!drag) return;
  const x = Math.min(innerWidth - 120, Math.max(-drag.win.offsetWidth + 160, e.clientX - drag.x));
  const y = Math.min(innerHeight - 140, Math.max(0, e.clientY - drag.y));
  drag.win.style.left = x + 'px'; drag.win.style.top = y + 'px';
});
addEventListener('pointerup', () => { drag = null; });
$('wins').addEventListener('dblclick', (e) => { const h = e.target.closest('.wt'); if (h && !PHONE.matches) h.parentElement.classList.toggle('max'); });

// ---------- экран блокировки ----------
const tz = { timeZone: 'Europe/Minsk' };
function tick() {
  const d = new Date(), loc = lang === 'ru' ? 'ru-RU' : 'en-GB';
  const hm = d.toLocaleTimeString(loc, { ...tz, hour: '2-digit', minute: '2-digit' });
  $('lk-clock').textContent = hm; $('clock').textContent = hm; if ($('sb-clock')) $('sb-clock').textContent = hm;
  $('lk-date').textContent = d.toLocaleDateString(loc, { ...tz, weekday: 'long', day: 'numeric', month: 'long' }) + (lang === 'ru' ? ' · Гомель' : ' · Gomel');
}
function lockText() {
  document.documentElement.lang = lang;
  const uni = roleId === 'u' && !co;
  $('lk-name').textContent = L(ME.name); $('lk-title').textContent = uni ? (lang === 'ru' ? 'От электрощитов до ИИ-разработки' : 'From switchboards to AI development') : L(ME.title);
  $('lk-pitch').textContent = uni ? (lang === 'ru' ? 'Электромонтёр 4 разряда, учитель математики, 6,5 лет преподавал программирование, 80+ игр с ИИ-агентами.' : 'Grade 4 electrician, maths teacher, 6.5 years teaching programming, 80+ games with AI agents.') : L(ME.pitch); $('lk-status').textContent = uni ? (lang === 'ru' ? 'Ищу постоянную работу · Гомель или удалённо' : 'Looking for a permanent job · Gomel or remote') : L(ME.status);
  $('enter-t').textContent = t('enter'); $('lk-cv').textContent = t('cv'); $('lk-cv').href = media(ROLES[roleId].cv[lang] || ROLES[roleId].cv.ru);
  $('lk-lang').textContent = $('lang').textContent = lang === 'ru' ? 'EN' : 'RU';
  $('bar-name').textContent = L(ME.name); $('bar-role').textContent = co ? `${roleName()} · ${co.name}` : L(ME.title);
  $('bar-st').textContent = lang === 'ru' ? 'Открыт к работе' : 'Open to work'; $('bar-cv').textContent = t('cv');
  const msg = co ? fill(CHAT[lang].hiFor.a[0] + ' ' + CHAT[lang].hiFor.a[1]) : uni ? CHAT[lang].hiU.a.join(' ') : (lang === 'ru' ? 'Загляните: здесь можно поиграть в мои игры и поймать баг ИИ-агента.' : 'Come in: you can play my games here and catch an AI agent’s bug.');
  $('lk-notes').innerHTML = `<button class="note glass" data-note type="button"><img src="${ic('chat')}" alt=""><span><b>${esc(t('apps').chat)} · ${esc(L(ME.name))}</b><span>${esc(short(msg, 120))}</span></span><time>${esc(t('now'))}</time></button>`;
  tick();
}
let unlocked = false;
function unlock(then) {
  if (unlocked) { then?.(); return; }
  unlocked = true;
  document.body.classList.remove('locked');
  setTimeout(() => {
    if (then) then();
    else if (PHONE.matches) showBanner();
    else if (roleId === 'u' && !co) { S.ver = 0; openApp('chat', null); setTimeout(() => openApp('about', null), RM ? 0 : 500); }
    else openApp('chat', null);
  }, RM ? 0 : 750);
}
$('enter').onclick = () => unlock();
$('lk-notes').addEventListener('click', (e) => { if (e.target.closest('[data-note]')) unlock(() => openApp('chat', e.target.closest('[data-note]'))); });
addEventListener('keydown', (e) => {
  if (!unlocked && (e.key === 'Enter' || e.key === ' ') && !e.target.closest('a,button')) { e.preventDefault(); unlock(); }
  if (e.key === 'Escape') { const top = [...wins.values()].find((w) => w.el.classList.contains('focus')); if (top) closeApp(top.id); }
});
let ty = null;
$('lock').addEventListener('touchstart', (e) => { ty = e.touches[0].clientY; }, { passive: true });
$('lock').addEventListener('touchend', (e) => { if (ty !== null && ty - e.changedTouches[0].clientY > 70) unlock(); ty = null; });

function showBanner() {
  const b = $('banner');
  const msg = co ? fill(CHAT[lang].hiFor.a[0]) : roleId === 'u' ? CHAT[lang].hiU.a[1] : CHAT[lang].hi.a[0];
  b.innerHTML = `<img src="${ic('chat')}" alt=""><span><b>${esc(t('apps').chat)}</b><span>${esc(msg)}</span></span>`;
  b.hidden = false;
  b.onclick = () => { b.hidden = true; openApp('chat', b); };
  setTimeout(() => { b.hidden = true; }, 3200);
}

// ---------- рабочий стол ----------
function deskHtml() {
  $('widgets').innerHTML = `
    <section class="wd glass w-me"><img src="${media(ME.photo)}" alt="" width="64" height="64"><div><b>${esc(L(ME.name))}</b><small>${esc(co ? roleName() : L(ME.title))}</small></div>
      <p>${esc(L(ME.pitch))}</p>
      <div class="row"><button class="btn gold" data-open="chat">${esc(t('write'))}</button><button class="btn glass-btn" data-open="cv">${esc(t('cv'))}</button></div></section>
    <section class="wd glass w-facts"><p class="wd-k">${esc(t('facts'))}</p><div class="facts">${[FACTS[0], FACTS[2], FACTS[1]].map((f) => `<div class="fact"><b>${esc(L(f.n))}</b><span>${esc(L(f))}</span></div>`).join('')}</div></section>
    <button class="wd glass w-now" data-open="games" data-flag="glyuk" type="button"><img src="${media(FLAG[0].img)}" alt="${esc(L(FLAG[0].t))}"><p class="wd-k">▶ ${lang === 'ru' ? 'Сыграйте прямо здесь' : 'Play it right here'}</p><em class="btn gold">▶</em></button>`;
  const desk = PHONE.matches ? ['games', 'build', 'td', 'chat', 'cv', 'sys', 'about', 'studio', 'folder'] : ['folder', 'cv', 'sys', 'studio'];
  $('icons').innerHTML = desk.map((id) => {
    const name = id === 'folder' ? (lang === 'ru' ? '80+ игр' : '80+ games') : id === 'cv' && !PHONE.matches ? (lang === 'ru' ? 'Резюме.pdf' : 'CV.pdf') : appName(id);
    return `<button class="dicon" data-open="${id === 'folder' ? 'games' : id}"${id === 'folder' ? ' data-tab="me"' : ''} type="button"><span class="ico"><img src="${ic(id)}" alt=""></span><span>${esc(name)}</span></button>`;
  }).join('');
  const dock = PHONE.matches ? ['chat', 'games', 'build', 'cv'] : ['games', 'build', 'td', 'chat', 'cv', 'studio', '|', 'sys', 'about'];
  $('dock').innerHTML = dock.map((id) => (id === '|' ? '<span class="dsep"></span>' : `<button class="dk${wins.has(id) ? ' run' : ''}" data-open="${id}" data-dock="${id}" type="button" aria-label="${esc(appName(id))}"><span class="ico"><img src="${ic(id)}" alt=""></span><b>${esc(appName(id))}</b></button>`)).join('');
}
const dockEl = (id) => document.querySelector(`.dk[data-dock="${id}"]`);

// увеличение иконок дока под курсором
const dockN = $('dock');
dockN.addEventListener('mousemove', (e) => {
  if (PHONE.matches || TOUCH) return;
  dockN.querySelectorAll('.dk').forEach((d) => {
    const r = d.getBoundingClientRect(), dist = Math.abs(e.clientX - (r.left + r.width / 2));
    d.style.setProperty('--s', (1 + 0.55 * Math.exp(-(dist * dist) / (2 * 70 * 70))).toFixed(3));
  });
});
dockN.addEventListener('mouseleave', () => dockN.querySelectorAll('.dk').forEach((d) => d.style.setProperty('--s', 1)));

// параллакс обоев
if (!RM && !TOUCH) addEventListener('pointermove', (e) => {
  const x = (e.clientX / innerWidth - 0.5) * -18, y = (e.clientY / innerHeight - 0.5) * -12;
  $('wall').style.setProperty('--px', x.toFixed(1) + 'px'); $('wall').style.setProperty('--py', y.toFixed(1) + 'px');
});

// общий обработчик кликов
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-open],[data-act],[data-g],[data-flag-i],[data-game],[data-step],[data-tdpick],[data-chk],[data-dl],[data-run],[data-quiz],[data-next],[data-cat],[data-book],[data-sheet],[data-tdclose],[data-reply],[data-cv],[data-upd],[data-player-close],[data-ver],[data-copy]');
  if (!el) return;
  const win = el.closest('.win'), id = win?.dataset.app;
  if (el.dataset.act) { if (el.dataset.act === 'close') closeApp(id); else if (el.dataset.act === 'mini') miniApp(id); else win.classList.toggle('max'); return; }
  if (el.dataset.open) {
    const app = el.dataset.open;
    if (app === 'games') { if (el.dataset.tab) S.g.tab = el.dataset.tab; if (el.dataset.flag) { S.g.tab = 'flag'; S.g.i = FLAG.findIndex((f) => f.id === el.dataset.flag); } }
    const d = el.closest('.dk'); if (d && !RM) { d.classList.remove('bounce'); void d.offsetWidth; d.classList.add('bounce'); }
    openApp(app, el, { rerender: true });
    if (app === 'games' && el.dataset.flag && FLAG[S.g.i].embed) setTimeout(() => openPlayer(wins.get('games').el, L(FLAG[S.g.i].t), FLAG[S.g.i].play), 450);
    return;
  }
  // Игры
  if (el.dataset.g) { S.g.tab = el.dataset.g; render('games'); return; }
  if (el.dataset.flagI) { S.g.i = +el.dataset.flagI; render('games'); return; }
  if (el.dataset.game) { const g = ALL.find((x) => x.id === el.dataset.game) || FLAG.find((x) => x.id === el.dataset.game); openPlayer(win, L(g.title || g.t), g.play); return; }
  if (el.hasAttribute('data-player-close')) { el.closest('.player').remove(); return; }
  // Сборка
  const b = S.b;
  if (el.dataset.step) { b.cur = +el.dataset.step; render('build'); return; }
  if (el.dataset.tdpick) { b.td = b.td === el.dataset.tdpick ? null : el.dataset.tdpick; done(0); render('build'); return; }
  if (el.dataset.chk) { const i = +el.dataset.chk; b.spec.has(i) ? b.spec.delete(i) : b.spec.add(i); if (b.spec.size === SPEC.ru.length) done(1); render('build'); return; }
  if (el.dataset.dl) {
    const i = +el.dataset.dl;
    if (DIFF[i].bug) { b.bug = true; done(2); render('build'); }
    else { b.miss = i; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); const s = win.querySelector('.say'); if (s) s.textContent = t('miss'); else el.closest('.code').insertAdjacentHTML('afterend', `<p class="say">${esc(t('miss'))}</p>`); }
    return;
  }
  if (el.hasAttribute('data-run')) { runTests(win); return; }
  if (el.dataset.quiz) { b.quiz = +el.dataset.quiz; if (QUIZ.ru[b.quiz][2]) done(4); render('build'); if (b.done.size === 5) { const st = win.querySelector('.stage2'); st.querySelector('.final')?.scrollIntoView({ behavior: 'auto', block: 'center' }); setTimeout(() => confetti(st), 250); } return; }
  if (el.hasAttribute('data-next')) { b.cur = Math.min(4, b.cur + 1); render('build'); win.querySelector('.stage2').scrollTop = 0; return; }
  // Разборы
  if (el.dataset.cat) { S.td.cat = el.dataset.cat; render('td'); return; }
  if (el.dataset.book) { S.td.open = el.dataset.book; render('td'); return; }
  if (el.hasAttribute('data-tdclose') || (el.hasAttribute('data-sheet') && e.target === el)) { S.td.open = null; render('td'); return; }
  // Чат
  if (el.dataset.reply) { reply(+el.dataset.reply); return; }
  // Резюме
  if (el.dataset.cv) { roleId = el.dataset.cv; render('cv'); lockText(); return; }
  if (el.dataset.copy) { const u = el.dataset.copy, sp = el.querySelector('span'); (navigator.clipboard?.writeText(u) || Promise.reject()).then(() => { sp.textContent = t('copied'); setTimeout(() => { sp.textContent = t('copyLink'); }, 1600); }, () => prompt(t('copyLink'), u)); return; }
  // История версий
  if (el.dataset.ver) { S.ver = +el.dataset.ver; render('about'); return; }
  if (el.hasAttribute('data-upd')) { openApp('chat', el); go('contact'); return; }
});
const done = (i) => S.b.done.add(i);

// ---------- Игры ----------
function gamesHtml() {
  const g = S.g, f = FLAG[g.i] || FLAG[0];
  const seg = `<div class="seg"><button data-g="flag" class="${g.tab === 'flag' ? 'on' : ''}">${esc(t('flag'))}</button><button data-g="me" class="${g.tab === 'me' ? 'on' : ''}">${esc(t('shelfMe'))} · ${SOLO.length}</button><button data-g="team" class="${g.tab === 'team' ? 'on' : ''}">${esc(t('shelfTeam'))} · ${TEAM.length}</button></div>`;
  if (g.tab !== 'flag') {
    const list = g.tab === 'me' ? SOLO : TEAM;
    return `<div class="pad">${seg}<div class="shelf rise">${list.map((x) => `<button class="gcard" data-game="${esc(x.id)}" type="button"><img src="${esc(media(x.cover))}" alt="" loading="lazy"><b>${esc(x.title)}</b></button>`).join('')}</div>
      <p class="lead" style="margin-top:16px"><a href="${esc(live('list/'))}" target="_blank" rel="noopener">${esc(t('allGames'))} ↗</a></p></div>`;
  }
  const playBtn = !f.play ? `<span class="btn glass-btn soon">${lang === 'ru' ? 'Прототип · пока не опубликован' : 'Prototype · not published yet'}</span>` : f.embed ? `<button class="btn gold" data-game="${f.id}" type="button">▶ ${esc(t('play'))}</button>` : `<a class="btn gold" href="${esc(f.play)}" target="_blank" rel="noopener">▶ ${esc(t('play'))} · Roblox ↗</a>`;
  return `<div class="pad">${seg}
    <article class="hero rise" key="${f.id}"><div class="hero-img"><img src="${esc(media(f.img))}" alt=""></div>
      <div class="hero-tx"><span class="tag ${f.by}">${f.by === 'me' ? esc(t('shelfMe')) : esc(t('shelfTeam'))} · ${esc(L(f.kind))}</span><h3>${esc(L(f.t))}</h3><p>${esc(L(f.d))}</p>
      <p class="mine"><b>${esc(t('myPart'))}:</b> ${esc(L(f.me))}</p>${playBtn}</div></article>
    <div class="thumbs">${FLAG.map((x, i) => `<button class="thumb${i === g.i ? ' on' : ''}" data-flag-i="${i}" type="button"><img src="${esc(media(x.img))}" alt="" loading="lazy"><span>${esc(L(x.t))}</span></button>`).join('')}</div>
    <div class="marq-h"><b>${lang === 'ru' ? 'Ещё 80+ игр — запускаются прямо в окне' : '80+ more games — they run right in the window'}</b><button data-g="me" type="button">${lang === 'ru' ? 'Все полки' : 'All shelves'} →</button></div>
    ${[SOLO, TEAM].map((row, k) => `<div class="marq${k ? ' rev' : ''}"><div class="mq">${[...row, ...row].map((x) => `<button class="mqi" data-game="${esc(x.id)}" type="button" title="${esc(x.title)}"><img src="${esc(media(x.cover))}" alt="" loading="lazy"></button>`).join('')}</div></div>`).join('')}</div>`;
}
function openPlayer(win, title, url) {
  if (!win) return;
  const wb = win.querySelector('.wb');
  wb.querySelector('.player')?.remove();
  wb.style.position = 'relative';
  const p = document.createElement('div');
  p.className = 'player';
  p.style.top = wb.scrollTop + 'px'; p.style.height = wb.clientHeight + 'px'; p.style.bottom = 'auto';
  p.innerHTML = `<header><button data-player-close type="button">‹ ${esc(t('back'))}</button><b>${esc(title)}</b><a href="${esc(live(url))}" target="_blank" rel="noopener">${esc(t('newTab'))} ↗</a></header>
    <div class="stage"><div class="loader"><i></i>${esc(t('loading'))}</div><iframe src="${esc(live(url))}" title="${esc(title)}" allow="autoplay; fullscreen; gamepad" loading="eager"></iframe></div>`;
  wb.appendChild(p);
  p.querySelector('iframe').addEventListener('load', () => p.classList.add('ready'));
}

// ---------- Как рождается игра ----------
function buildHtml() {
  const b = S.b, st = BUILD[b.cur], pct = Math.round((b.done.size / 5) * 100);
  const side = `<nav class="steps"><div class="prog" style="--p:${pct}%"><b>${pct}%</b><span>${lang === 'ru' ? 'сборка готова' : 'build ready'}</span><i></i></div>
    ${BUILD.map((s, i) => `<button class="stp${i === b.cur ? ' on' : ''}${b.done.has(i) ? ' done' : ''}" data-step="${i}" type="button"><i>${b.done.has(i) ? '✓' : i + 1}</i>${esc(L(s))}</button>`).join('')}</nav>`;
  let body = '';
  if (st.id === 'td') {
    const list = tdPicks(), sel = list.find((d) => d.id === b.td);
    body = `<div class="cards3">${list.map((d) => `<button class="tdc${d === sel ? ' on' : ''}" data-tdpick="${esc(d.id)}" type="button"><img src="${esc(media(d.thumb))}" alt="" loading="lazy"><b>${esc(d.title)}</b><small>${esc(catName(d.cat))}</small></button>`).join('')}</div>
      ${sel ? `<div class="tdv"><img src="${esc(media(sel.thumb))}" alt=""><div><b>${esc(sel.title)}</b><p>${esc(short(sel.sub))}</p><a class="btn glass-btn" href="${esc(live(sel.url))}" target="_blank" rel="noopener">${esc(t('tdOpen'))} ↗</a></div></div>` : ''}`;
  } else if (st.id === 'spec') {
    body = `<div class="spec">${SPEC[lang].map((s, i) => `<button class="chk${b.spec.has(i) ? ' on' : ''}" data-chk="${i}" type="button"><i>✓</i><span>${esc(s)}</span><small>п.${i + 1}</small></button>`).join('')}</div>${b.done.has(1) ? `<p class="say">${esc(t('specDone'))}</p>` : ''}`;
  } else if (st.id === 'agents') {
    body = `<div class="code"><div class="fh">DiceClient.client.luau · ${lang === 'ru' ? 'изменения агента' : 'agent’s diff'}</div>${DIFF.map((l, i) => `<button class="dl${b.bug && l.bug ? ' bug' : ''}" data-dl="${i}" type="button"><i>+</i>${esc(l.code)}</button>`).join('')}</div>
      ${b.bug ? `<p class="say">${esc(t('found'))}</p><div class="log">${AGENT_LOG[lang].map(([k, who, s], i) => `<div class="${k}" style="animation-delay:${0.25 + i * 0.45}s"><b>${esc(who)} ›</b> ${esc(s)}</div>`).join('')}</div>` : ''}`;
  } else if (st.id === 'test') {
    const lines = TESTS[lang].slice(0, b.tests);
    body = `<div class="term" id="term">${lines.map(([k, s]) => `<div class="${k}">${k === 'ok' ? '✓' : k === 'bad' ? '✗' : '→'} ${esc(s)}</div>`).join('') || `<div class="mut">$ npm test -- --device=phone-375</div>`}</div>
      ${b.tests ? '' : `<button class="btn gold nextb" data-run type="button">▶ ${esc(t('run'))}</button>`}`;
  } else {
    const all5 = b.done.size === 5;
    body = `<div class="metric"><div><b>2,4%</b><span>D1 · ${lang === 'ru' ? 'вернулись на 2-й день' : 'came back on day 2'}</span></div><div><b>1,6%</b><span>CTR ${lang === 'ru' ? 'иконки' : 'icon'}</span></div></div>
      <div class="opts">${QUIZ[lang].map(([a, why, ok], i) => `<button class="opt${b.quiz === i ? (ok ? ' ok' : ' no') : ''}" data-quiz="${i}" type="button">${esc(a)}${b.quiz === i ? `<small>${esc(why)}</small>` : ''}</button>`).join('')}</div>
      ${all5 ? `<div class="final"><img class="medal" src="${ic('build')}" alt=""><h3 class="h2">${esc(t('done'))}</h3><p class="lead">${esc(t('built'))}</p><button class="btn gold" data-open="games" data-flag="glyuk" type="button">▶ ${esc(t('playNow'))}</button></div>` : ''}`;
  }
  const canNext = b.cur < 4 && b.done.has(b.cur);
  return `<div class="build">${side}<div class="stage2"><div class="rise" key="${b.cur}"><p class="k">${esc(t('step'))} ${b.cur + 1} · ${esc(L(st))}</p><h2 class="h2">${esc(L(st.h))}</h2><p class="lead">${esc(L(st.p))}</p><div>${body}</div>
    ${canNext ? `<button class="btn gold nextb" data-next type="button">${esc(t('next'))}: ${esc(L(BUILD[b.cur + 1]))} →</button>` : ''}</div></div></div>`;
}
function runTests(win) {
  const b = S.b; b.tests = 0;
  win.querySelector('[data-run]')?.remove();
  const term = win.querySelector('#term'); term.innerHTML = '<div class="mut">$ npm test -- --device=phone-375</div>';
  TESTS[lang].forEach(([k, s], i) => setTimeout(() => {
    b.tests = i + 1;
    term.insertAdjacentHTML('beforeend', `<div class="${k}" style="animation:rise .3s both">${k === 'ok' ? '✓' : k === 'bad' ? '✗' : '→'} ${esc(s)}</div>`);
    if (i === TESTS[lang].length - 1) { done(3); setTimeout(() => render('build'), 500); }
  }, 450 + i * 520));
}
function confetti(box) {
  if (!box || RM) return;
  const c = document.createElement('div'); c.className = 'confetti';
  const m = box.querySelector('.final .medal'), br = box.getBoundingClientRect(), mr = m ? m.getBoundingClientRect() : br;
  const ox = mr.left - br.left + mr.width / 2, oy = mr.top - br.top + box.scrollTop + mr.height / 2;
  const cols = ['#ffd23f', '#8b6cff', '#5ee6a0', '#7fe7ff', '#ff7a8a'];
  c.style.height = box.scrollHeight + 'px';
  c.innerHTML = Array.from({ length: 70 }, (_, i) => { const a = Math.random() * Math.PI * 2, d = 120 + Math.random() * 220; return `<i style="--ox:${ox}px;--oy:${oy}px;--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d - 60}px;--r:${Math.random() * 720 - 360}deg;background:${cols[i % 5]};animation-delay:${Math.random() * 0.15}s"></i>`; }).join('');
  box.appendChild(c); setTimeout(() => c.remove(), 1600);
}
// ---------- Разборы ----------
function tdHtml() {
  const cats = Object.keys(TD_CAT).filter((c) => TEARDOWNS.some((x) => x.cat === c));
  const list = TEARDOWNS.filter((x) => x.cat === S.td.cat && !/-reference$/.test(x.id) || (S.td.cat === 'Reference games' && x.cat === S.td.cat));
  const open = TEARDOWNS.find((x) => x.id === S.td.open);
  return `<div class="lib"><nav class="cats">${cats.map((c) => `<button class="${c === S.td.cat ? 'on' : ''}" data-cat="${esc(c)}" type="button">${esc(catName(c))}<span>${TEARDOWNS.filter((x) => x.cat === c).length}</span></button>`).join('')}</nav>
    <div class="libg" style="position:relative"><h2 class="h2">${esc(catName(S.td.cat))}</h2><p class="lead">${esc(t('tdLead'))}</p>
      <div class="books rise">${list.map((d) => `<button class="book" data-book="${esc(d.id)}" type="button"><div class="cv"><img src="${esc(media(d.thumb))}" alt="" loading="lazy"></div><b>${esc(d.title)}</b></button>`).join('')}</div>
      ${open ? `<div class="sheet" data-sheet><div class="sheet-in"><img src="${esc(media(open.thumb))}" alt=""><div><span class="tag">${esc(catName(open.cat))}</span>${lang === 'ru' ? ' <span class="tag">описание на английском</span>' : ''}<h3 class="h2" style="margin-top:8px">${esc(open.title)}</h3><p>${esc(short(open.sub, 260))}</p>
        <a class="btn gold" href="${esc(live(open.url))}" target="_blank" rel="noopener">${esc(t('tdOpen'))} ↗</a> <button class="btn glass-btn" data-tdclose type="button">${esc(t('back'))}</button></div></div></div>` : ''}</div></div>`;
}

// ---------- Сообщения ----------
function chatHtml() {
  return `<div class="chat"><div class="ch-head"><img src="${media(ME.photo)}" alt=""><div><b>${esc(L(ME.name))}</b><small>● ${lang === 'ru' ? 'в сети · отвечаю в тот же день' : 'online · replies the same day'}</small></div></div>
    <div class="msgs" id="msgs">${S.chat.items.join('')}</div><div class="replies" id="replies"></div></div>`;
}
function chatAfter() {
  showReplies();
  scrollChat();
  if (!S.chat.started) { S.chat.started = true; go(co ? 'hiFor' : roleId === 'u' ? 'hiU' : 'hi').then(() => S.chat.then ? go(S.chat.then) : push(`<button class="mcard" data-open="games" data-flag="glyuk" type="button"><img src="${media(FLAG[0].img)}" alt="" style="width:64px;height:44px;object-fit:cover;border-radius:8px"><span><b>${esc(L(FLAG[0].t))}</b><small>${lang === 'ru' ? 'играется прямо здесь' : 'playable right here'}</small></span><em>▶ ${esc(t('play'))}</em></button>`)); }
}
const scrollChat = () => { const m = $('msgs'); if (m) m.scrollTop = m.scrollHeight; };
function push(html) { S.chat.items.push(html); const m = $('msgs'); if (m) { m.insertAdjacentHTML('beforeend', html); scrollChat(); } }
function showReplies() {
  const r = $('replies'); if (!r) return;
  r.innerHTML = S.chat.busy ? `<span style="color:var(--dim);font-size:13px;padding:8px">${esc(L(ME.name).split(' ')[0])} ${esc(t('typing'))}</span>` : S.chat.replies.map(([label], i) => `<button data-reply="${i}" type="button" style="animation-delay:${i * 0.05}s">${esc(fill(label))}</button>`).join('');
}
const appCard = (id) => `<button class="mcard" data-open="${id}" type="button"><img src="${ic(id)}" alt=""><span><b>${esc(appName(id))}</b><small>${lang === 'ru' ? 'приложение' : 'app'}</small></span><em>${esc(t('open'))} →</em></button>`;
const contactsHtml = () => `<div class="contacts"><a href="${LINKS.tg}" target="_blank" rel="noopener">Telegram · @qintin</a><a href="${LINKS.mail}">Email<small>arsen123593@gmail.com</small></a><a href="${LINKS.li}" target="_blank" rel="noopener">LinkedIn<small>arseni-atrokhov</small></a><a href="${LINKS.gh}" target="_blank" rel="noopener">GitHub<small>CondrusArsen</small></a><a href="${esc(media(ROLES[roleId].cv[lang] || ROLES[roleId].cv.ru))}" target="_blank" rel="noopener">${esc(t('cv'))} PDF<small>${esc(roleName())}</small></a></div>`;
async function say(lines) {
  S.chat.busy = true; showReplies();
  for (const s of lines) {
    const m = $('msgs');
    m?.insertAdjacentHTML('beforeend', '<div class="msg typing" id="typing"><i></i><i></i><i></i></div>'); scrollChat();
    await new Promise((r) => setTimeout(r, RM ? 0 : Math.min(1300, 380 + s.length * 14)));
    $('typing')?.remove();
    push(`<div class="msg">${esc(fill(s))}</div>`);
  }
  S.chat.busy = false;
}
async function go(key) {
  if (key.startsWith('r:')) {
    roleId = key.slice(2); lockText();
    await say([FIT[roleId][lang]]);
    push(appCard('cv'));
    S.chat.replies = [[lang === 'ru' ? 'Контакты' : 'Contacts', 'contact'], [lang === 'ru' ? 'Покажи игры' : 'Show games', 'games']];
    showReplies(); return;
  }
  const n = CHAT[lang][key]; if (!n) return;
  if (!wins.has('chat')) openApp('chat');
  await say(n.a);
  if (n.app) { push(appCard(n.app)); if (!PHONE.matches) openApp(n.app, $('msgs')?.lastElementChild, { rerender: true }); }
  if (n.contact) push(contactsHtml());
  S.chat.replies = n.r;
  showReplies();
}
function reply(i) {
  const r = S.chat.replies[i]; if (!r || S.chat.busy) return;
  push(`<div class="msg me">${esc(fill(r[0]))}</div>`);
  S.chat.replies = []; showReplies();
  setTimeout(() => go(r[1]), 250);
}

// ---------- Резюме: редакции ----------
const EXP = {
  ru: ['Свои игры с ИИ-агентами — с октября 2026: Roblox и веб', 'Игровая студия, контракт — июль–октябрь 2026', 'Преподаватель программирования (самозанятый) — 12.2019–07.2026, ≈14 000 человеко-занятий', 'Учитель математики, школа — 2020–2022', 'ГГУ им. Скорины, математика — 2017–2021'],
  en: ['My own games with AI agents — since Oct 2026: Roblox and web', 'Game studio, contract — Jul–Oct 2026', 'Coding teacher for kids (self-employed) — Dec 2019–Jul 2026, ≈14,000 student sessions', 'Maths teacher, secondary school — 2020–2022', 'Gomel State University, Mathematics — 2017–2021'],
};
const EXP_U = {
  ru: ['Электромонтёр — 2016–2018: производство (≈50–60 станков) и выездные бригады', 'Лицей: электромонтёр 4 разряда, слесарь КИПиА 3 разряда · права категории B'],
  en: ['Electrician — 2016–2018: a plant (≈50–60 machines) and field crews', 'Vocational school: grade 4 electrician, grade 3 instrumentation fitter · driving licence B'],
};
const edUrl = (k) => `${LIVE}?role=${k}${lang === 'en' ? '&lang=en' : ''}#cv`;
function cvHtml() {
  const r = ROLES[roleId], e = EDITIONS[roleId] || EDITIONS.proto, ru = lang === 'ru';
  const exp = roleId === 'u' ? [...EXP[lang], ...EXP_U[lang]] : EXP[lang];
  const enPdf = ROLES.proto.cv.en;
  return `<div class="cvw"><nav class="vers"><p class="wd-k" style="margin:4px 8px 8px">${esc(t('editions'))}</p>${ED_ORDER.filter((k) => ROLES[k]).map((k) => `<button class="${k === roleId ? 'on' : ''}" data-cv="${k}" type="button" style="--ec:${EDITIONS[k].c}"><i class="edot"></i>${esc(ROLES[k][lang])}${EDITIONS[k].badge ? ` <em class="new">${esc(L(EDITIONS[k].badge))}</em>` : ''}<small>${esc(L(EDITIONS[k].line))}</small></button>`).join('')}
      <a class="en-ed" href="${esc(media(enPdf))}" target="_blank" rel="noopener"><i class="edot" style="--ec:#fff"></i>${esc(t('enPdf'))}<small>AI Game Prototyper · EN</small></a></nav>
    <div class="paperw"><p class="lead" style="margin:0">${esc(t('cvLead'))}</p>
      <article class="paper" key="${roleId}" style="--ec:${e.c}"><div class="ed-tag">Arseni OS · ${esc(r[lang])}</div><header><img src="${media(ME.photo)}" alt=""><div><h4>${esc(L(ME.name))}</h4><small>${esc(L(e.line))}</small></div></header>
        <p>${esc(roleId === 'u' ? FIT.u[lang] : L(ME.pitch) + ' ' + FIT[roleId][lang])}</p>
        <div class="pk">${ru ? 'Главное' : 'Key facts'}</div><div class="pf">${e.f[lang].map(([n, s]) => `<div><b>${esc(n)}</b>${esc(s)}</div>`).join('')}</div>
        <div class="pk">${ru ? 'Опыт' : 'Experience'}</div><ul>${exp.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
        ${roleId === 'u' ? '' : `<div class="pk">${ru ? 'Код' : 'Code'}</div><p style="margin:0">${esc(L(ME.honest))}</p>`}</article>
      <div class="row"><a class="btn gold" href="${esc(media(r.cv[lang] || r.cv.ru))}" target="_blank" rel="noopener">↓ ${esc(t('download'))}</a><button class="btn glass-btn" data-copy="${esc(edUrl(roleId))}" type="button">🔗 <span>${esc(t('copyLink'))}</span></button></div></div></div>`;
}

// ---------- О системе: история версий ----------
function setEra(i) {
  const wall = $('wall'); if (!wall) return;
  const era = i >= 0 && i < VERSIONS.length - 1 ? VERSIONS[i].era : '';
  if (era) wall.dataset.era = era; else delete wall.dataset.era;
}
const toolChip = (x) => `<span class="tchip"><img src="${new URL(`img/tools/${x}.svg`, import.meta.url).href}" alt="">${esc(SOFT.flatMap((g) => g.items).find((it) => it[1] === x)?.[0] || x)}</span>`;
function aboutHtml() {
  const ru = lang === 'ru', i = S.ver, v = VERSIONS[i], cur = i === VERSIONS.length - 1;
  const tools = Array.isArray(v.tools) ? v.tools.map(toolChip).join('') : (v.tools?.[lang] || []).map((x) => `<span class="tchip txt">${esc(x)}</span>`).join('');
  return `<div class="hist"><nav class="hv"><div class="hv-top"><img src="${ic('about')}" alt=""><div><b>Arseni OS</b><small>${ru ? 'Версия' : 'Version'} ${VERSIONS.at(-1).v}</small></div></div>
      <p class="wd-k" style="margin:10px 8px 6px">${esc(t('history'))}</p>
      ${VERSIONS.map((x, j) => `<button class="hvb${j === i ? ' on' : ''}" data-ver="${j}" type="button" data-era="${x.era}"><i>v${x.v}</i><span>${esc(x[lang][0])}<small>${esc(ru ? x.y : x.yen || x.y)}</small></span>${j === VERSIONS.length - 1 ? `<em>${esc(t('current'))}</em>` : ''}</button>`).join('')}
      <button class="upd" data-upd type="button"><span>${esc(t('update'))}</span><span class="btn gold">${esc(t('install'))}</span></button></nav>
    <div class="hn rise" key="${i}"><div class="era-hd" data-era="${v.era}"><b>v${v.v}</b><div><h3>${esc(v[lang][0])}</h3><small>${esc(ru ? v.y : v.yen || v.y)}</small></div></div>
      <p class="hn-tx">${esc(v[lang][1])}</p>
      <p class="wd-k">${esc(t('added'))}</p><div class="chips">${v.add[lang].map((x) => `<span class="tchip add">+ ${esc(x)}</span>`).join('')}</div>
      <p class="wd-k">${esc(t('toolsOf'))}</p><div class="chips">${tools}</div>
      ${v.limits ? `<p class="wd-k">${esc(t('limits'))}</p><p class="hn-lim">${esc(v.limits[lang])}</p>` : ''}
      <div class="hn-nav">${i > 0 ? `<button class="btn glass-btn" data-ver="${i - 1}" type="button">← v${VERSIONS[i - 1].v}</button>` : '<span></span>'}${!cur ? `<button class="btn gold" data-ver="${i + 1}" type="button">v${VERSIONS[i + 1].v} →</button>` : `<button class="btn gold" data-open="sys" type="button">${esc(t('apps').sys)} →</button>`}</div>
      <p class="lead hn-hint">${esc(t('aboutLead'))}</p></div></div>`;
}

// ---------- Характеристики ----------
function sysHtml() {
  const tool = ([name, slug]) => `<span class="sw">${slug ? `<img src="${new URL(`img/tools/${slug}.${slug === 'tilda' ? 'png' : 'svg'}`, import.meta.url).href}" alt="" loading="lazy">` : `<i>${esc(name.slice(0, 2))}</i>`}<span>${esc(name)}</span></span>`;
  const n = SOFT.reduce((a, g) => a + g.items.length, 0);
  return `<div class="sys"><header class="sys-hd"><img src="${ic('sys')}" alt=""><div><h3>Arseni OS ${VERSIONS.at(-1).v}</h3><p class="lead" style="margin:2px 0 0">${esc(t('sysLead'))}</p></div></header>
    <div class="sys-g"><section class="sys-c"><p class="wd-k">${esc(t('device'))}</p><dl class="specs">${DEVICE[lang].map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl></section>
      <section class="sys-c"><p class="wd-k">${esc(t('mode'))}</p><div class="mode">${MODE[lang].map(([a, b]) => `<div><i></i><b>${esc(a)}</b><span>${esc(b)}</span><em>${esc(t('on'))}</em></div>`).join('')}</div></section></div>
    <section class="sys-c"><p class="wd-k">${esc(t('modules'))} · 12</p><div class="mods">${MODULES[lang].map((m) => `<span><i></i>${esc(m)}<small>${esc(t('active'))}</small></span>`).join('')}</div></section>
    <section class="sys-c"><p class="wd-k">${esc(t('soft'))} · ${n}</p>${SOFT.map((g) => `<div class="sg"><b>${esc(L(g))}</b><div class="sws">${g.items.map(tool).join('')}</div></div>`).join('')}</section>
    <section class="sys-c"><p class="wd-k">${esc(t('people'))}</p><div class="chips">${PEOPLE[lang].map((x) => `<span class="tchip">${esc(x)}</span>`).join('')}</div></section></div>`;
}

// ---------- язык и запуск ----------
function setLang(l) { lang = l; lockText(); deskHtml(); wins.forEach((w) => { w.el.setAttribute('aria-label', appName(w.id)); render(w.id); }); }
$('lang').onclick = $('lk-lang').onclick = () => setLang(lang === 'ru' ? 'en' : 'ru');
$('bar-cv').onclick = (e) => openApp('cv', e.currentTarget, { rerender: true });
PHONE.addEventListener('change', () => { deskHtml(); });
document.body.insertAdjacentHTML('afterbegin', '<div class="sbar" aria-hidden="true"><span id="sb-clock"></span><i>●●● 5G ▮</i></div>');
lockText(); deskHtml(); setInterval(tick, 15000);
window.__desk = { S, openApp, wins };

// глубокая ссылка: #games, #build, #td, #chat, #cv, #about (#history), #sys (#specs, #skills) — сразу в приложение
const ALIAS = { how: 'build', teardowns: 'td', resume: 'cv', contact: 'chat', specs: 'sys', skills: 'sys', history: 'about' };
const deep = ALIAS[location.hash.slice(1)] || location.hash.slice(1);
if (location.hash === '#contact') S.chat.then = 'contact';
if (APPS[deep]) unlock(() => openApp(deep));
