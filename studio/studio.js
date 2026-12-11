import { GAMES, VAULT, TEARDOWNS } from '../arcade/data.js';
import { ROLES, COMPANIES } from './companies.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const q = new URLSearchParams(location.search);
const LIVE = 'https://condrusarsen.github.io/ai-game-lab/';
const onSite = location.hostname.endsWith('github.io');
const media = (p) => (/^https?:/.test(p) ? p : '../' + p);           // картинки есть локально
const live = (p) => (/^https?:/.test(p) ? p : (onSite ? '../' : LIVE) + p); // игры и разборы — с сайта

// --- кто пришёл ---
const forKey = (q.get('for') || '').trim();
const co = COMPANIES[forKey.toLowerCase()] || (forKey ? { name: forKey.slice(0, 40) } : null);
const roleId = ROLES[q.get('role')] ? q.get('role') : co?.role || 'proto';
const role = ROLES[roleId];
const nav = (navigator.language || 'ru').toLowerCase();
let lang = q.get('lang') || co?.lang || (/^(ru|be|uk|kk)/.test(nav) ? 'ru' : 'en');
if (!['ru', 'en'].includes(lang)) lang = 'ru';

const T = {
  ru: {
    marquee: 'Студия из одного человека', name: 'Арсений Атрохов', roleDefault: 'геймдизайнер и ИИ-прототипист',
    pitch: 'Придумываю игры и собираю их с ИИ-агентами. Дизайн, ТЗ и приёмка — мои, код пишут агенты.',
    start: 'Пройти студию · 2 минуты', cv: 'Резюме PDF', games: 'Сразу к играм', contact: 'Связаться',
    coin1: '80+ веб-игр', coin2: '3 игры в Roblox', coin3: '400+ разборов', cvShort: 'CV', hint: '← → или нажмите на станцию',
    p2: (n) => `Игрок 2 вошёл: ${n}`, forRole: (n, r) => `${r} — для ${n}`,
    next: 'Дальше →', open: 'Открыть', play: 'Играть', solo: 'сам', team: 'с коллегой', more: 'Ещё 80+ игр и архив →',
    done: 'Студия пройдена. Нанять?',
  },
  en: {
    marquee: 'A one-person game studio', name: 'Arseni Atrokhov', roleDefault: 'game designer and AI prototyper',
    pitch: 'I design games and build them with AI agents. Design, spec and sign-off are mine; agents write the code.',
    start: 'Walk through the studio · 2 min', cv: 'CV PDF', games: 'Skip to the games', contact: 'Contact',
    coin1: '80+ web games', coin2: '3 Roblox games', coin3: '400+ teardowns', cvShort: 'CV', hint: '← → or tap a station',
    p2: (n) => `Player 2 has joined: ${n}`, forRole: (n, r) => `${r} — for ${n}`,
    next: 'Next →', open: 'Open', play: 'Play', solo: 'solo', team: 'with a teammate', more: '80+ more games and the vault →',
    done: 'Studio cleared. Hire me?',
  },
};
const t = (k, ...a) => { const v = T[lang][k]; return typeof v === 'function' ? v(...a) : v; };
const L = (o) => (o && typeof o === 'object' ? o[lang] ?? o.ru : o);

// --- герой (пиксели 12×16, масштаб 2) ---
const PAL = { h: '#9a6a3f', H: '#7a4f2c', s: '#f1c6a5', e: '#1a1530', m: '#c9826f', t: '#2b2740', T: '#3a3556', p: '#35507e', b: '#e9e4ff', o: '#06040d' };
const BODY = [
  '...hhhhhh...', '..hhhHhhhh..', '..hHssssHh..', '..sessssse..', '..ssssssss..', '...ssmmss...', '....ssss....',
  '..tttTTttt..', '.tttttttttt.', '.sttttttts..', '.stttttttts.', '..tttttttt..', '..pppppppp..',
];
const LEGS = [['..ppp..ppp..', '..ppp..ppp..', '..bbb..bbb..'], ['..ppp...pp..', '.ppp....pp..', '.bbb....bbb.'], ['..pp...ppp..', '..pp....ppp.', '.bbb....bbb.']];
function drawHero(cv, frame = 0, blink = false) {
  const g = cv.getContext('2d'); g.clearRect(0, 0, 24, 32);
  const rows = [...BODY, ...LEGS[frame]];
  if (blink) rows[3] = '..ssssssss..';
  for (const pass of ['o', 'c']) rows.forEach((r, y) => [...r].forEach((ch, x) => {
    if (ch === '.') return;
    if (pass === 'o') { g.fillStyle = PAL.o; g.fillRect(x * 2 - 1, y * 2 - 1, 4, 4); }
    else { g.fillStyle = PAL[ch]; g.fillRect(x * 2, y * 2, 2, 2); }
  }));
}

// --- станции ---
const ST = [
  { id: 'teardown', ru: 'Разбор', en: 'Teardown', prop: '<div class="board"><b style="top:14px;width:90px"></b><b style="top:30px;width:70px"></b><b style="top:46px;width:100px"></b><b style="top:62px;width:56px"></b></div>' },
  { id: 'spec', ru: 'ТЗ', en: 'Spec', prop: '<div class="board" style="background:#fffbe0"><b style="top:14px;width:60px;background:#13906f"></b><b style="top:30px;width:96px"></b><b style="top:46px;width:80px"></b><b style="top:62px;width:96px"></b></div>' },
  { id: 'agents', ru: 'Агенты', en: 'Agents', prop: '<div class="bots"><div class="bot" data-n="Claude Code"></div><div class="bot" data-n="Codex"></div></div>' },
  { id: 'playtest', ru: 'Плейтест', en: 'Playtest', prop: '<div class="phones"><div class="ph"></div><div class="pc"></div></div>' },
  { id: 'metrics', ru: 'Метрики', en: 'Metrics', prop: '<div class="chart"><span style="height:80%"></span><span style="height:46%"></span><span style="height:24%"></span><span style="height:12%;background:var(--c)"></span></div>' },
  { id: 'arcade', ru: 'Игры', en: 'Games', prop: '<div class="cabinet"></div>' },
  { id: 'hire', ru: 'Нанять', en: 'Hire', prop: '<div class="door"></div>' },
];
const hot = { build: 'agents' }[role.focus] || role.focus;

const all = [...GAMES, ...VAULT];
// Deep Contract делали с коллегой (README репозитория), в data.js он помечен как «me»
const TEAM_FIX = new Set(['deep-contract']);
const byId = (id) => { const g = all.find((x) => x.id === id); return g && TEAM_FIX.has(id) ? { ...g, by: 'team' } : g; };
const picks = (co?.games || role.games).map(byId).filter(Boolean).slice(0, 6);
const cvUrl = media(role.cv[lang] || role.cv.ru);

// пары «разбор референса → моя игра»
const PAIRS = [['digit-dash-reference', 'digit-dash'], ['sticky-blob-descent-reference', 'sticky-blob'], ['brambleforge-reference', 'brambleforge'], ['mishmash-run-reference', 'mishmash-run'], ['sugar-siege-reference', 'sugar-siege'], ['drill-core', 'deep-contract']];
const tdById = (id) => TEARDOWNS.find((x) => x.id === id);

function card({ href, img, title, sub, play }) {
  const attr = play ? `type="button" data-play="${esc(play)}"` : `href="${esc(href)}" target="_blank" rel="noopener"`;
  const tag = play ? 'button' : 'a';
  return `<${tag} class="card" ${attr}><img src="${esc(img)}" alt="" loading="lazy"><span>${esc(title)}<em>${esc(sub)}</em></span></${tag}>`;
}

const PANELS = {
  teardown() {
    const pairs = PAIRS.map(([a, b]) => [tdById(a), byId(b)]).filter(([a, b]) => a && b).slice(0, 3);
    const rob = TEARDOWNS.filter((x) => x.cat === 'Roblox').slice(0, 3);
    const list = roleId === 'roblox' || roleId === 'gd' ? rob : [];
    return `<h2>${lang === 'ru' ? 'Сначала — чужая игра' : 'It starts with someone else’s game'}</h2>
      <p class="kick">${lang === 'ru' ? '400+ разборов игр, ~150 из них — Roblox' : '400+ game teardowns, ~150 of them Roblox'}</p>
      <p>${lang === 'ru' ? 'Разбираю, что цепляет игрока и где он бросает. Конвейер свой: запись игры → Whisper → OCR → LLM → моя проверка → отчёт.' : 'I take apart what hooks players and where they quit. My own pipeline: gameplay recording → Whisper → OCR → LLM → my review → report.'}</p>
      <p class="mut">${lang === 'ru' ? 'Слева разбор референса, справа игра, которую я сделал после него:' : 'Left: the reference teardown. Right: the game I built after it:'}</p>
      <div class="cards">${pairs.map(([a, b]) => card({ href: live(a.url), img: media(a.thumb), title: a.title, sub: lang === 'ru' ? 'разбор' : 'teardown' }) + card({ play: b.id, img: media(b.cover), title: b.title, sub: (lang === 'ru' ? 'моя игра · ' : 'my game · ') + t(b.by === 'team' ? 'team' : 'solo') })).join('')}
      ${list.map((a) => card({ href: live(a.url), img: media(a.thumb), title: a.title, sub: 'Roblox' })).join('')}</div>`;
  },
  spec() {
    const edu = roleId === 'edu';
    const items = edu
      ? (lang === 'ru' ? ['Правило', 'Алгоритм', 'Примеры', 'Типичная ошибка', 'Практика', 'Ответы'] : ['Rule', 'Algorithm', 'Examples', 'Typical mistake', 'Practice', 'Answers'])
      : (lang === 'ru' ? ['Раунд 90 секунд, до 7 игроков', 'Бросок решает сервер, клиент только показывает', '«Мешок» граней: без серий неудач подряд', 'Что видит игрок на каждой секунде', 'Автотест на каждый пункт'] : ['90-second round, up to 7 players', 'The server decides the roll; the client only shows it', 'A "bag" of dice faces: no long losing streaks', 'What the player sees every second', 'An autotest for every item']);
    return `<h2>${edu ? (lang === 'ru' ? 'Стандарт урока' : 'A lesson standard') : (lang === 'ru' ? 'ТЗ, которое можно проверить' : 'A spec you can check')}</h2>
      <p class="kick">${edu ? (lang === 'ru' ? 'По нему я собрал ИИ-ассистента подготовки уроков, 6 версий' : 'I built an AI lesson-prep assistant on it, 6 versions') : (lang === 'ru' ? 'Dice & Dash — новое ядро раунда, в работе' : 'Dice & Dash — new round core, in progress')}</p>
      <div class="spec"><h3>${edu ? (lang === 'ru' ? 'Каждый урок' : 'Every lesson') : (lang === 'ru' ? 'Критерии приёмки' : 'Acceptance criteria')}</h3><ul id="spec-list">${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <p class="mut">${edu ? (lang === 'ru' ? '6,5 лет учил детей программированию — около 14 000 человеко-занятий. Математическое образование, работал учителем математики.' : '6.5 years teaching kids to code — about 14,000 student-lessons. Math degree, worked as a math teacher.') : (lang === 'ru' ? 'Агенту нельзя сказать «сделай хорошо». Поэтому каждое ТЗ — это список, который можно отметить галочками.' : 'You can’t tell an agent “make it good”. So every spec is a list you can tick off.')}</p>`;
  },
  agents() {
    return `<h2>${lang === 'ru' ? 'Код пишут агенты. Решаю я' : 'Agents write the code. I make the calls'}</h2>
      <p class="kick">${lang === 'ru' ? '9 месяцев каждый день с Claude Code и Codex' : '9 months of daily work with Claude Code and Codex'}</p>
      <div class="log" id="log"></div>
      <p class="mut">${lang === 'ru' ? 'Ставлю задачу мелкими шагами, читаю дифф, гоняю тесты, сверяю вторым агентом. Свои навыки и агенты, MCP к Roblox Studio.' : 'Small steps, I read every diff, run the tests and cross-check with a second agent. Custom skills and agents, MCP into Roblox Studio.'}</p>
      <div class="row"><a class="btn" href="https://github.com/CondrusArsen/ai-agent-demo" target="_blank" rel="noopener">${lang === 'ru' ? 'ИИ-агент с tool calling и 9 тестами' : 'AI agent with tool calling and 9 tests'} ↗</a></div>`;
  },
  playtest() {
    return `<h2>${lang === 'ru' ? 'Готово — когда проверено' : 'Done means tested'}</h2>
      <p class="kick">${lang === 'ru' ? 'Каждая сборка — на телефоне и на ПК' : 'Every build — on a phone and on a PC'}</p>
      <div class="stats"><div class="stat"><b>45</b><span>${lang === 'ru' ? 'веб-игр за 10 дней — конвейер выпуска с коллегой' : 'web games in 10 days — release pipeline with a teammate'}</span></div><div class="stat"><b>30</b><span>${lang === 'ru' ? 'мини-игр в «Глюке» проходит бот-автопилот' : 'mini-games in Glyuk, played by an autopilot QA bot'}</span></div></div>
      <p class="mut">${lang === 'ru' ? 'Чек-лист приёмки, баг-репорт, правка, повторная проверка. Автотесты — Playwright и vitest.' : 'Acceptance checklist, bug report, fix, re-test. Autotests with Playwright and vitest.'}</p>
      <div class="row"><a class="btn" href="https://github.com/CondrusArsen/playable-ads-demo" target="_blank" rel="noopener">Playable Ads Demo: ${lang === 'ru' ? '3 плейабла под 5 сетей' : '3 playables for 5 ad networks'} ↗</a></div>`;
  },
  metrics() {
    return `<h2>${lang === 'ru' ? 'Свою игру выпустил — и посмотрел правде в глаза' : 'I shipped my own game and faced the numbers'}</h2>
      <p class="kick">+1 Knife Size Every Cut · Roblox</p>
      <div class="stats"><div class="stat"><b>2,4%</b><span>D1 retention (${lang === 'ru' ? 'ноябрь 2026' : 'Nov 2026'})</span></div><div class="stat"><b>1,6%</b><span>CTR ${lang === 'ru' ? 'иконки' : 'of the icon'}</span></div></div>
      <p>${lang === 'ru' ? 'Цифры слабые, и это полезный результат: ядро не держит игрока. Решение — менять ядро, а не красить кнопки. Новый прототип уже собран.' : 'Weak numbers, and a useful result: the core doesn’t hold players. The call: change the core, not the button colours. The new prototype is built.'}</p>
      <div class="row"><a class="btn" href="https://www.roblox.com/games/102709455340707" target="_blank" rel="noopener">${lang === 'ru' ? 'Игра в Roblox' : 'Play on Roblox'} ↗</a>
      <a class="btn" href="https://www.roblox.com/games/134519178428493" target="_blank" rel="noopener">Fish &amp; Survive: Zombie Lake · ${lang === 'ru' ? 'совместный' : 'co-dev'} ↗</a></div>`;
  },
  arcade() {
    const head = co ? (lang === 'ru' ? `Подобрал для ${esc(co.name)}` : `Picked for ${esc(co.name)}`) : (lang === 'ru' ? 'Вставьте картридж' : 'Insert a cartridge');
    return `<h2>${head}</h2>
      <p class="kick">${lang === 'ru' ? '80+ веб-игр и прототипов: 40+ сделал сам, остальные — с коллегой' : '80+ web games and prototypes: 40+ solo, the rest with a teammate'}</p>
      <div class="cards">${picks.map((g) => card({ play: g.id, img: media(g.cover), title: g.title, sub: `${t('play')} · ${t(g.by === 'team' ? 'team' : 'solo')}` })).join('')}</div>
      <div class="row"><a class="btn" href="${esc(live('list/'))}" target="_blank" rel="noopener">${t('more')}</a></div>`;
  },
  hire() {
    const other = Object.entries(ROLES).filter(([k]) => k !== roleId);
    return `<h2>${co ? (lang === 'ru' ? `${esc(co.name)}, давайте поговорим` : `${esc(co.name)}, let’s talk`) : (lang === 'ru' ? 'Нанять студию из одного человека' : 'Hire a one-person studio')}</h2>
      <p class="kick">${lang === 'ru' ? 'Удалённо, Гомель или Минск · самозанятый или договор' : 'Remote (Belarus, UTC+3) · contractor or employee'}</p>
      <div class="hire">
        <a href="${esc(cvUrl)}" target="_blank" rel="noopener"><span>${lang === 'ru' ? 'Резюме' : 'CV'}: ${esc(L(role))}</span><b>PDF ↓</b></a>
        <a href="https://t.me/qintin" target="_blank" rel="noopener"><span>Telegram</span><b>@qintin</b></a>
        <a href="mailto:arsen123593@gmail.com"><span>Email</span><b>arsen123593@gmail.com</b></a>
        <a href="https://www.linkedin.com/in/arseni-atrokhov/" target="_blank" rel="noopener"><span>LinkedIn</span><b>arseni-atrokhov</b></a>
        <a href="https://github.com/CondrusArsen" target="_blank" rel="noopener"><span>GitHub</span><b>CondrusArsen</b></a>
      </div>
      <p class="mut">${lang === 'ru' ? 'Другие резюме:' : 'Other CVs:'} ${other.map(([, r]) => `<a href="${esc(media(r.cv[lang] || r.cv.ru))}" target="_blank" rel="noopener">${esc(L(r))}</a>`).join(' · ')}</p>
      <p class="mut">${lang === 'ru' ? 'Английский — чтение и переписка, созвоны — на русском.' : 'English: reading and writing; calls in Russian.'}</p>`;
  },
};

const QUIPS = {
  ru: { teardown: 'Сначала понять, почему играют.', spec: 'Без галочек — не ТЗ.', agents: 'Дифф читаю целиком.', playtest: 'Телефон, ПК, ещё раз.', metrics: 'Цифры не врут.', arcade: 'Жми любой картридж!', hire: 'Ваш ход.' },
  en: { teardown: 'First: why do people play it?', spec: 'No checkboxes, no spec.', agents: 'I read the whole diff.', playtest: 'Phone, PC, again.', metrics: 'Numbers don’t lie.', arcade: 'Pick any cartridge!', hire: 'Your move.' },
};

// --- мир ---
let at = 0, heroX = 0, frame = 0, walking = null;
const seen = new Set();
const spacing = () => (innerWidth < 600 ? 250 : 320);
const stX = (i) => 210 + i * spacing();
const heroOff = () => (innerWidth < 600 ? 116 : 136);

function buildWorld() {
  const tr = $('track');
  tr.querySelectorAll('.st,.wallpaper').forEach((n) => n.remove());
  tr.style.width = stX(ST.length - 1) + 260 + 'px';
  tr.insertAdjacentHTML('afterbegin', '<div class="wallpaper"></div>');
  ST.forEach((s, i) => tr.insertAdjacentHTML('beforeend',
    `<button type="button" class="st" data-i="${i}" style="left:${stX(i) - (innerWidth < 600 ? 90 : 110)}px" aria-label="${esc(L(s))}"><span class="wallsign">${i + 1}. ${esc(L(s))}</span><span class="prop">${s.prop}</span></button>`));
  $('map').innerHTML = ST.map((s, i) => `<li><button type="button" data-i="${i}" class="${s.id === hot ? 'hot' : ''}">${esc(L(s))}</button></li>`).join('');
  placeHero(stX(at) - heroOff(), true);
}
function placeHero(x, instant) {
  heroX = x;
  const h = $('hero');
  h.style.transition = instant ? 'none' : '';
  h.style.left = x - 36 + 'px';
  $('bubble').style.left = Math.max(70, x - 20) + 'px';
  const w = $('world').clientWidth;
  const max = stX(ST.length - 1) + 260 - w;
  const tx = Math.max(0, Math.min(max, x - w / 2));
  $('track').style.transition = instant ? 'none' : '';
  $('track').style.transform = `translateX(${-tx}px)`;
}
function go(i, instant = false) {
  i = Math.max(0, Math.min(ST.length - 1, i));
  const from = at; at = i;
  $('hero').classList.toggle('flip', i < from);
  $('bubble').hidden = true;
  clearInterval(walking);
  if (!instant && i !== from) {
    const dur = Math.min(1400, 350 * Math.abs(i - from));
    $('hero').style.transitionDuration = dur + 'ms';
    walking = setInterval(() => { frame = frame === 1 ? 2 : 1; drawHero($('hero'), frame); }, 140);
    setTimeout(() => { clearInterval(walking); drawHero($('hero'), 0); arrive(); }, dur);
  } else setTimeout(arrive, 30);
  placeHero(stX(i) - heroOff(), instant);
}
function arrive() {
  const s = ST[at]; seen.add(s.id);
  document.querySelectorAll('.st').forEach((n) => n.classList.toggle('here', +n.dataset.i === at));
  document.querySelectorAll('#map button').forEach((n) => { const i = +n.dataset.i; n.classList.toggle('here', i === at); n.classList.toggle('seen', seen.has(ST[i].id)); });
  document.querySelector(`#map button[data-i="${at}"]`)?.scrollIntoView({ inline: 'center', block: 'nearest' });
  const nextBtn = at < ST.length - 1 ? `<button type="button" class="next" data-go="${at + 1}">${esc(L(ST[at + 1]))} →</button>` : '';
  $('panel').innerHTML = PANELS[s.id]() + nextBtn;
  $('panel').scrollTop = 0;
  const b = $('bubble');
  b.textContent = seen.size === ST.length && s.id === 'hire' ? t('done') : QUIPS[lang][s.id];
  b.hidden = false;
  if (s.id === 'spec') tickSpec();
  if (s.id === 'agents') typeLog();
}
function tickSpec() {
  const li = [...document.querySelectorAll('#spec-list li')];
  li.forEach((n, i) => setTimeout(() => n.classList.add('ok'), 350 + i * 380));
}
function typeLog() {
  const lines = lang === 'ru'
    ? [['me', 'я › собери раунд по ТЗ, пункты 1–3, без UI'], ['ag', 'агент › готово: 3 файла, 12 тестов'], ['me', 'я › в диффе таймер на клиенте — нарушает п.2, верни на сервер'], ['ag', 'агент › исправил, таймер на сервере'], ['ok', 'тесты › 12/12 ✓  · второй агент: замечаний нет'], ['me', 'я › принято. дальше п.4']]
    : [['me', 'me › build the round from the spec, items 1–3, no UI'], ['ag', 'agent › done: 3 files, 12 tests'], ['me', 'me › the diff runs the timer on the client — breaks item 2, move it to the server'], ['ag', 'agent › fixed, timer on the server'], ['ok', 'tests › 12/12 ✓ · second agent: no issues'], ['me', 'me › accepted. next: item 4']];
  const box = $('log'); let i = 0;
  const tick = () => { if (!box.isConnected || i >= lines.length) return; box.insertAdjacentHTML('beforeend', `<div class="${lines[i][0]}">${esc(lines[i][1])}</div>`); i++; setTimeout(tick, 650); };
  tick();
}

// --- игра в окне ---
function openGame(id) {
  const g = byId(id); if (!g) return;
  $('play-title').textContent = g.title;
  $('play-by').textContent = t(g.by === 'team' ? 'team' : 'solo');
  $('play-frame').src = live(g.play);
  $('play').showModal();
}
$('play-close').onclick = () => $('play').close();
$('play').addEventListener('close', () => { $('play-frame').src = 'about:blank'; });
document.addEventListener('click', (e) => {
  const p = e.target.closest('[data-play]'); if (p) { openGame(p.dataset.play); return; }
  const n = e.target.closest('[data-go]'); if (n) { go(+n.dataset.go); return; }
  const s = e.target.closest('.st, #map button'); if (s) go(+s.dataset.i);
});

// --- экраны ---
function show(id) { document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('is-on', s.id === id)); }
function enter(i = 0) { show('studio'); buildWorld(); go(i, true); }
$('start').onclick = () => enter(0);
$('q-games').onclick = () => enter(ST.findIndex((s) => s.id === 'arcade'));
$('q-hire').onclick = () => enter(ST.findIndex((s) => s.id === 'hire'));
$('back').onclick = () => show('attract');
addEventListener('keydown', (e) => {
  if ($('play').open || !$('studio').classList.contains('is-on')) { if (e.key === 'Enter' && $('attract').classList.contains('is-on') && document.activeElement === document.body) enter(0); return; }
  if (e.key === 'ArrowRight' || e.key === 'd') go(at + 1);
  if (e.key === 'ArrowLeft' || e.key === 'a') go(at - 1);
  if (e.key === 'Escape') show('attract');
});
let sx = null;
$('world').addEventListener('pointerdown', (e) => { sx = e.clientX; });
$('world').addEventListener('pointerup', (e) => { if (sx === null) return; const d = e.clientX - sx; sx = null; if (Math.abs(d) > 40) go(at + (d < 0 ? 1 : -1)); });
addEventListener('resize', () => { if ($('studio').classList.contains('is-on')) buildWorld(); });

// --- тексты ---
function renderTexts() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach((n) => { const v = t(n.dataset.t); if (typeof v === 'string') n.textContent = v; });
  $('lang').textContent = lang === 'ru' ? 'EN' : 'RU';
  $('q-cv').href = $('hud-cv').href = media(role.cv[lang] || role.cv.ru);
  const rl = $('role-line');
  if (co) {
    $('p2').hidden = false; $('p2').textContent = t('p2', co.name);
    rl.textContent = t('forRole', co.name, L(role));
    const note = L(co.note); $('for-note').hidden = !note; $('for-note').textContent = note || '';
    document.title = `${co.name} × Arseni Atrokhov`;
  } else if (q.get('role')) rl.textContent = L(role);
  if ($('studio').classList.contains('is-on')) { buildWorld(); arrive(); }
}
$('lang').onclick = () => { lang = lang === 'ru' ? 'en' : 'ru'; renderTexts(); };

drawHero($('hero-big')); drawHero($('hero'));
setInterval(() => { drawHero($('hero-big'), 0, true); setTimeout(() => drawHero($('hero-big')), 160); }, 3200);
renderTexts();
