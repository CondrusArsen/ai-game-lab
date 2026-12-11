import { GAMES, VAULT, TEARDOWNS } from '../arcade/data.js';
import { ROLES, findCompany } from '../studio/companies.js';
import { ME, LINKS, FACTS, FLAG, VERSIONS, BUILD, SPEC, DIFF, AGENT_LOG, TESTS, QUIZ, T, CHAT, FIT } from './content.js?v=2';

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
const ROLE_TD = { proto: ['Idle & casual', 'Reference games'], gd: ['Roblox', 'Puzzle & word'], roblox: ['Roblox'], ai: ['Roblox', 'Idle & casual'], qa: ['Roblox', 'Action & shooters'], edu: ['Puzzle & word', 'Roblox'] };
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
  chat: { items: [], replies: [], started: false, busy: false },
};

// ---------- приложения ----------
const APPS = {
  games: { w: 980, h: 640, html: gamesHtml },
  build: { w: 940, h: 620, html: buildHtml },
  td: { w: 920, h: 600, html: tdHtml },
  chat: { w: 390, h: 470, html: chatHtml, after: chatAfter },
  cv: { w: 860, h: 660, html: cvHtml },
  about: { w: 560, h: 640, html: aboutHtml },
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
  $('lk-name').textContent = L(ME.name); $('lk-title').textContent = L(ME.title); $('lk-pitch').textContent = L(ME.pitch); $('lk-status').textContent = L(ME.status);
  $('enter-t').textContent = t('enter'); $('lk-cv').textContent = t('cv'); $('lk-cv').href = media(ROLES[roleId].cv[lang] || ROLES[roleId].cv.ru);
  $('lk-lang').textContent = $('lang').textContent = lang === 'ru' ? 'EN' : 'RU';
  $('bar-name').textContent = L(ME.name); $('bar-role').textContent = co ? `${roleName()} · ${co.name}` : L(ME.title);
  $('bar-st').textContent = lang === 'ru' ? 'Открыт к работе' : 'Open to work'; $('bar-cv').textContent = t('cv');
  const msg = co ? fill(CHAT[lang].hiFor.a[0] + ' ' + CHAT[lang].hiFor.a[1]) : (lang === 'ru' ? 'Загляните: здесь можно поиграть в мои игры и поймать баг ИИ-агента.' : 'Come in: you can play my games here and catch an AI agent’s bug.');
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
  const msg = co ? fill(CHAT[lang].hiFor.a[0]) : CHAT[lang].hi.a[0];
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
  const desk = PHONE.matches ? ['games', 'build', 'td', 'chat', 'cv', 'about', 'studio', 'folder'] : ['folder', 'cv', 'studio'];
  $('icons').innerHTML = desk.map((id) => {
    const name = id === 'folder' ? (lang === 'ru' ? '80+ игр' : '80+ games') : id === 'cv' && !PHONE.matches ? (lang === 'ru' ? 'Резюме.pdf' : 'CV.pdf') : appName(id);
    return `<button class="dicon" data-open="${id === 'folder' ? 'games' : id}"${id === 'folder' ? ' data-tab="me"' : ''} type="button"><span class="ico"><img src="${ic(id)}" alt=""></span><span>${esc(name)}</span></button>`;
  }).join('');
  const dock = PHONE.matches ? ['chat', 'games', 'build', 'cv'] : ['games', 'build', 'td', 'chat', 'cv', 'studio', '|', 'about'];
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
  const el = e.target.closest('[data-open],[data-act],[data-g],[data-flag-i],[data-game],[data-step],[data-tdpick],[data-chk],[data-dl],[data-run],[data-quiz],[data-next],[data-cat],[data-book],[data-sheet],[data-tdclose],[data-reply],[data-cv],[data-upd],[data-player-close]');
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
  const playBtn = f.embed ? `<button class="btn gold" data-game="${f.id}" type="button">▶ ${esc(t('play'))}</button>` : `<a class="btn gold" href="${esc(f.play)}" target="_blank" rel="noopener">▶ ${esc(t('play'))} · Roblox ↗</a>`;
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
  if (!S.chat.started) { S.chat.started = true; go(co ? 'hiFor' : 'hi').then(() => S.chat.then ? go(S.chat.then) : push(`<button class="mcard" data-open="games" data-flag="glyuk" type="button"><img src="${media(FLAG[0].img)}" alt="" style="width:64px;height:44px;object-fit:cover;border-radius:8px"><span><b>${esc(L(FLAG[0].t))}</b><small>${lang === 'ru' ? 'играется прямо здесь' : 'playable right here'}</small></span><em>▶ ${esc(t('play'))}</em></button>`)); }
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

// ---------- Резюме ----------
const EXP = {
  ru: ['Свои игры с ИИ-агентами — с октября 2026: Roblox и веб', 'Игровая студия, контракт — июль–октябрь 2026', 'Преподаватель программирования (самозанятый) — 12.2019–07.2026, ≈14 000 человеко-занятий', 'Учитель математики, школа — 2020–2022', 'ГГУ им. Скорины, математика'],
  en: ['My own games with AI agents — since Oct 2026: Roblox and web', 'Game studio, contract — Jul–Oct 2026', 'Coding instructor (self-employed) — Dec 2019–Jul 2026, ≈14,000 student sessions', 'Maths teacher, secondary school — 2020–2022', 'Gomel State University, Mathematics'],
};
function cvHtml() {
  const r = ROLES[roleId];
  return `<div class="cvw"><nav class="vers">${Object.entries(ROLES).map(([k, v]) => `<button class="${k === roleId ? 'on' : ''}" data-cv="${k}" type="button">${esc(v[lang])}<small>PDF · ${lang === 'ru' ? '1 стр.' : '1 page'}</small></button>`).join('')}</nav>
    <div class="paperw"><p class="lead" style="margin:0">${esc(t('cvLead'))}</p>
      <article class="paper" key="${roleId}"><header><img src="${media(ME.photo)}" alt=""><div><h4>${esc(L(ME.name))}</h4><small>${esc(r[lang])}</small></div></header>
        <p>${esc(L(ME.pitch))} ${esc(FIT[roleId][lang])}</p>
        <div class="pk">${lang === 'ru' ? 'В цифрах' : 'In numbers'}</div><div class="pf">${FACTS.slice(0, 3).map((f) => `<div><b>${esc(L(f.n))}</b>${esc(L(f))}</div>`).join('')}</div>
        <div class="pk">${lang === 'ru' ? 'Опыт' : 'Experience'}</div><ul>${EXP[lang].map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
        <div class="pk">${lang === 'ru' ? 'Код' : 'Code'}</div><p style="margin:0">${esc(L(ME.honest))}</p></article>
      <a class="btn gold" href="${esc(media(r.cv[lang] || r.cv.ru))}" target="_blank" rel="noopener">↓ ${esc(t('download'))}</a></div></div>`;
}

// ---------- О системе ----------
function aboutHtml() {
  const ru = lang === 'ru';
  const specs = ru
    ? [['Процессор', 'математик (ГГУ)'], ['Графика', '80+ игр, 40+ — сам'], ['Память', '400+ разборов игр'], ['Сопроцессоры', 'Claude Code, Codex, MCP к Roblox Studio'], ['Связь', 'русский; английский A2 — письменно'], ['Режим', 'удалённо · Гомель · Минск']]
    : [['Processor', 'mathematician (GSU)'], ['Graphics', '80+ games, 40+ solo'], ['Memory', '400+ game teardowns'], ['Co-processors', 'Claude Code, Codex, Roblox Studio MCP'], ['I/O', 'Russian; English A2 — in writing'], ['Mode', 'remote · Gomel · Minsk']];
  return `<div class="about"><img src="${ic('about')}" alt=""><h3>Arseni OS</h3><p class="vv">${ru ? 'Версия' : 'Version'} 5.0 · ${esc(L(ME.title))}</p>
    <dl class="specs">${specs.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>
    <p class="lead" style="margin:0 0 10px">${esc(t('aboutLead'))}</p>
    <div class="vlist rise">${VERSIONS.slice().reverse().map((v, i) => `<div class="ver${i === 0 ? ' cur' : ''}"><i>v${v.v}</i><div><b>${esc(v[lang][0])}</b><small>${esc(ru ? v.y : v.yen || v.y)}</small><p>${esc(v[lang][1])}</p></div></div>`).join('')}</div>
    <button class="upd" data-upd type="button"><span>${esc(t('update'))}</span><span class="btn gold">${esc(t('install'))}</span></button></div>`;
}

// ---------- язык и запуск ----------
function setLang(l) { lang = l; lockText(); deskHtml(); wins.forEach((w) => { w.el.setAttribute('aria-label', appName(w.id)); render(w.id); }); }
$('lang').onclick = $('lk-lang').onclick = () => setLang(lang === 'ru' ? 'en' : 'ru');
$('bar-cv').onclick = (e) => openApp('cv', e.currentTarget, { rerender: true });
PHONE.addEventListener('change', () => { deskHtml(); });
document.body.insertAdjacentHTML('afterbegin', '<div class="sbar" aria-hidden="true"><span id="sb-clock"></span><i>●●● 5G ▮</i></div>');
lockText(); deskHtml(); setInterval(tick, 15000);
window.__desk = { S, openApp, wins };

// глубокая ссылка: #games, #build, #td, #chat, #cv, #about — сразу в приложение
const ALIAS = { how: 'build', teardowns: 'td', resume: 'cv', contact: 'chat' };
const deep = ALIAS[location.hash.slice(1)] || location.hash.slice(1);
if (location.hash === '#contact') S.chat.then = 'contact';
if (APPS[deep]) unlock(() => openApp(deep));
