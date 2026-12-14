import { GAMES, VAULT } from '../arcade/data.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const params = new URLSearchParams(location.search);
const nav = (navigator.language || 'ru').toLowerCase();
let lang = params.get('lang') === 'en' ? 'en' : params.get('lang') === 'ru' ? 'ru' : (/^(ru|be|uk|kk)/.test(nav) ? 'ru' : 'en');
let role = params.get('role') || 'all';

const T = {
  ru: {},
  en: {
    logoSub: 'games and tools built with AI', navWork: 'Work', navHow: 'How I work', navGames: 'Games', navCv: 'CV',
    open: 'Open to work · remote', who: 'Who are you looking for?', cvBtn: 'CV PDF', mail: 'Email',
    f1: 'web games and prototypes built with AI, 40+ of them solo', f2: 'Roblox games: one live, one new core in progress, one co-developed',
    f3: 'game teardowns on my own pipelines', f4: 'web games in 10 days — release pipeline run with a teammate', f5: 'years teaching kids to code, ~14,000 student-sessions',
    workH: 'Selected work', workSub: 'The order follows the role you pick. Every project says what I did, what the AI did and how I checked it.',
    howH: 'How I work with AI', howSub: 'You can hand me a problem with no ready answer: I will dig in, propose a move and build something people actually use.',
    s1h: 'Teardown', s1: 'I study the market and competitors and find what hooks the player or user.',
    s2h: 'Spec', s2: 'I write a spec with pass criteria: what must work and how to check it.',
    s3h: 'Agents build', s3: 'Claude Code and Codex write the code; I lead them step by step and read the diffs.',
    s4h: 'Check', s4: 'I play every build on phone and PC, run automated tests and use a second model for cross-review.',
    s5h: 'Ship & measure', s5: 'I publish, read the numbers and decide what to change — like Knife: D1 2.4% → a new prototype.',
    honest: 'Honest note on code: on bigger projects AI agents write most of it — I set the task, read and check the result. I script Luau myself (I taught it for 6.5 years) and read and edit JS/TS with AI.',
    gamesH: 'Browser games: two shelves', gamesSub: 'Every game is labelled honestly. They play right in the browser, many on phones.',
    solo: 'Made solo', team: 'With a teammate', allGames: 'Full catalogue: games, Roblox, teardowns →', market: '3D market (just for fun) ↗',
    expH: 'Experience', j1d: '10.2026 — now', j1t: 'Independent game projects', j1: 'Roblox and web games with AI agents: Dice & Dash, my own prototypes and teardown tools.',
    j2t: 'Game designer & AI prototyper · indie game studio, contract', j2: 'Game and competitor teardowns, prototype specs, builds with AI agents, playtests, QA and release; economy analysis of a live Roblox game.',
    j3t: 'Coding teacher for kids · Itgenio', j3: 'Scratch, Minecraft, Roblox Studio, App Inventor, hackathons; ~14,000 student-sessions; an AI assistant for lesson prep.',
    j4t: 'Math teacher · secondary school', j4: 'Full-time; an online-education employer bought out my mandatory placement so I could join them.',
    j5t: 'F. Skorina Gomel State University · Mathematics', j5: 'Degree in mathematics.',
    cvH: 'A CV for each role', cvSub: 'One-page PDFs. The plain version is for application forms with automatic screening.', phone: 'Phone',
    format: 'Gomel, Belarus · UTC+3 · remote · full-time · self-employed contractor in Belarus · English A2 (written, with translation tools)',
    reel: 'Showreel', shelfOld: 'Game shelf', os: 'CondrusOS (easter egg)',
  },
};
const tr = (k, fallback) => (lang === 'en' && T.en[k]) || fallback;

const ROLES = [
  { id: 'all', ru: 'Все роли', en: 'Any role', cv: 'V2', order: ['glyuk', 'playable', 'knife', 'catalog', 'dice', 'lake', 'teardowns', 'agent', 'deep'],
    h: ['Довожу идею до играбельной сборки за дни', 'I turn ideas into playable builds in days'],
    p: ['Игры, прототипы и инструменты с ИИ-агентами: геймдизайн, ТЗ и приёмка — мои, код пишут Claude Code и Codex, каждую сборку я проверяю сам.', 'Games, prototypes and tools built with AI agents: I own the design, the spec and acceptance — Claude Code and Codex write the code, and I check every build myself.'] },
  { id: 'proto', ru: 'Прототипист / HTML5', en: 'Game prototyper', cv: 'V2', cvEn: 'V1', order: ['glyuk', 'playable', 'catalog', 'deep', 'knife', 'dice'],
    h: ['Играбельный прототип — за дни, а не недели', 'A playable prototype in days, not weeks'],
    p: ['80+ браузерных игр и прототипов (40+ — сам), 3 плейбла под 5 рекламных сетей, «Тридцать билдов Глюка» на three.js.', '80+ browser games and prototypes (40+ solo), 3 playables for 5 ad networks, “Thirty Builds of Glyuk” on three.js.'] },
  { id: 'gd', ru: 'Геймдизайнер', en: 'Game designer', cv: 'V3', order: ['knife', 'teardowns', 'match3', 'dice', 'glyuk', 'catalog'],
    h: ['Проверяю идею играбельным прототипом до документа', 'I test an idea with a playable prototype before the doc'],
    p: ['Математик по образованию: 400+ разборов игр, аналитика экономики живой Roblox-игры, своя игра с решением по метрикам.', 'Math graduate: 400+ game teardowns, economy analysis of a live Roblox game, my own game with a metrics-driven pivot.'] },
  { id: 'roblox', ru: 'Roblox', en: 'Roblox', cv: 'V4', cvEn: 'V1', order: ['knife', 'dice', 'lake', 'featurepack', 'teardowns', 'catalog'],
    h: ['Собираю и выпускаю Roblox-игры с ИИ-агентами', 'I build and ship Roblox games with AI agents'],
    p: ['4 Roblox-игры, ≈150 разборов Roblox-игр, MCP к Roblox Studio. Каждую сборку проверяю в Studio на телефоне и ПК.', '4 Roblox games, ~150 Roblox teardowns, an MCP bridge to Roblox Studio. I check every build in Studio on phone and PC.'] },
  { id: 'ai', ru: 'AI-разработчик', en: 'AI developer', cv: 'V5', cvEn: 'V1', order: ['agent', 'tpipe', 'catalog', 'schoolbot', 'glyuk', 'playable'],
    h: ['Довожу идеи до работающих инструментов с Claude Code и Codex', 'I turn ideas into working tools with Claude Code and Codex'],
    p: ['Telegram-агент с tool calling, конвейер разбора видео (Whisper, OCR, LLM), боты, 80+ игр тем же способом. Качество проверяю измеримо.', 'A Telegram agent with tool calling, a video-teardown pipeline (Whisper, OCR, LLM), bots and 80+ games built the same way. I measure quality.'] },
  { id: 'qa', ru: 'QA / тестировщик', en: 'QA', cv: 'V6', order: ['catalog', 'glyuk', 'dice', 'agent', 'playable', 'knife'],
    h: ['Нахожу, где игрок споткнётся, и довожу сборку до приёмки', 'I find where players stumble and get builds through acceptance'],
    p: ['Конвейер проверки и выпуска: 45 веб-игр за 10 дней вдвоём с коллегой, бот-автопилот для 30 мини-игр, слепая проверка офлайн-подбора (25 из 30).', 'A check-and-release pipeline: 45 web games in 10 days with a colleague, an autopilot bot for 30 mini-games, a blind check of offline matching (25/30).'] },
  { id: 'edu', ru: 'Методист / EdTech', en: 'EdTech', cv: 'V7', order: ['schoolbot', 'catalog', 'knife', 'glyuk', 'agent'],
    h: ['Превращаю сложную тему в урок с работающим результатом', 'I turn a hard topic into a lesson that ends in something that works'],
    p: ['6,5 лет учил детей программированию (≈14 000 человеко-занятий), 2,5 года — учитель математики, ИИ-ассистент для подготовки уроков.', '6.5 years teaching kids to code (~14,000 student-sessions), 2.5 years as a math teacher, an AI assistant for lesson prep.'] },
];

const CV = {
  V1: ['AI Game Prototyper (EN)', 'Arseni_Atrokhov_AI_Game_Prototyper_EN'],
  V2: ['Разработчик игр и прототипов с ИИ', 'Atrokhov_Arseniy_HTML5_AI_Game_Developer_RU'],
  V3: ['Геймдизайнер', 'Atrokhov_Arseniy_Game_Designer_RU'],
  V4: ['Roblox-разработчик', 'Atrokhov_Arseniy_Roblox_Developer_RU'],
  V5: ['AI-разработчик / вайбкодер', 'Atrokhov_Arseniy_AI_Developer_RU'],
  V6: ['Тестировщик игр и ИИ-сервисов', 'Atrokhov_Arseniy_QA_RU'],
  V7: ['Методист / курсы программирования', 'Atrokhov_Arseniy_Methodist_RU'],
};

const P = {
  glyuk: { img: 'home/img/glyuk.jpg', tag: 'solo',
    t: ['«Тридцать билдов Глюка»', 'Thirty Builds of Glyuk'],
    d: ['Браузерная игра на three.js: 30 мини-игр, ~35 минут, бот-автопилот для QA.', 'three.js browser game: 30 mini-games, ~35 minutes, an autopilot bot for QA.'],
    me: ['концепт, арт-дирекция, скоуп, приёмка', 'concept, art direction, scope, acceptance'], ai: ['код и тесты', 'code and tests'], ch: ['плейтесты, автопилот по всем уровням', 'playtests, autopilot through every level'],
    links: [['Играть', 'Play', 'https://condrusarsen.github.io/glyuk/', 1]] },
  playable: { img: 'home/img/playable.jpg', tag: 'solo',
    t: ['Playable Ads Demo', 'Playable Ads Demo'],
    d: ['3 HTML5-плейбла (pin-pull, crowd runner, merge на PixiJS 8), MRAID 2.0, сборки под 5 рекламных сетей и Telegram Mini App.', '3 HTML5 playables (pin-pull, crowd runner, merge on PixiJS 8), MRAID 2.0, builds for 5 ad networks and a Telegram Mini App.'],
    me: ['выбор форматов, геймплей, ТЗ, приёмка', 'formats, gameplay, spec, acceptance'], ai: ['код', 'code'], ch: ['проверка на телефоне, размер одного файла', 'phone checks, single-file size'],
    links: [['Играть', 'Play', 'https://condrusarsen.github.io/playable-ads-demo/', 1], ['Код', 'Code', 'https://github.com/CondrusArsen/playable-ads-demo']] },
  catalog: { img: 'arcade/covers/digit-dash.jpg', tag: 'mixed',
    t: ['80+ браузерных игр и прототипов', '80+ browser games and prototypes'],
    d: ['40+ сделал сам, остальные — с коллегой. Выпуск 45 игр за 10 дней по чек-листу приёмки.', '40+ solo, the rest with a teammate. 45 games shipped in 10 days on an acceptance checklist.'],
    me: ['референс, геймдизайн, арт-дирекция, приёмка', 'reference, design, art direction, acceptance'], ai: ['код и тесты (Vite/TS, three.js)', 'code and tests (Vite/TS, three.js)'], ch: ['vitest, Playwright, плейтесты на телефоне', 'vitest, Playwright, phone playtests'],
    links: [['Каталог', 'Catalogue', 'list/', 1], ['Две полки ↓', 'Two shelves ↓', '#games']] },
  knife: { img: 'home/img/knife.jpg', tag: 'solo',
    t: ['+1 Knife Size Every Cut', '+1 Knife Size Every Cut'],
    d: ['Своя опубликованная Roblox-игра. Запуск → метрики (ноябрь 2026: D1 2,4%, CTR 1,6%) → пивот в новый прототип.', 'My live Roblox game. Launch → metrics (Nov 2026: D1 2.4%, CTR 1.6%) → a pivot to a new prototype.'],
    me: ['концепт, цикл, прогрессия, магазин, арт страницы', 'concept, loop, progression, shop, store art'], ai: ['код по моему ТЗ', 'code from my spec'], ch: ['плейтесты, метрики после запуска', 'playtests, post-launch metrics'],
    links: [['Roblox', 'Roblox', 'https://www.roblox.com/games/102709455340707', 1]] },
  dice: { img: 'home/img/dice.jpg', tag: 'solo',
    t: ['Dice & Dash', 'Dice & Dash'],
    d: ['Опубликован на купленном шаблоне; новое ядро в разработке: бросок решает сервер, «мешок» граней, раунд 90 с на 7 игроков.', 'Published on a purchased template; new core in progress: server-decided rolls, a “bag” of faces, 90-second rounds for 7 players.'],
    me: ['геймдизайн, ТЗ по секундам, ревью', 'design, second-by-second spec, review'], ai: ['код ядра', 'core code'], ch: ['автотесты, плейтесты', 'automated tests, playtests'],
    links: [['Roblox', 'Roblox', 'https://www.roblox.com/games/70861231474704', 1]] },
  lake: { img: 'home/img/lake.jpg', tag: 'team',
    t: ['Fish & Survive: Zombie Lake', 'Fish & Survive: Zombie Lake'],
    d: ['Совместная Roblox-игра в разработке: дневная рыбалка кормит ночную оборону.', 'Co-developed Roblox game in progress: daytime fishing feeds the night defence.'],
    me: ['гипотезы и прототипы, интерфейс, исправления, монетизация', 'hypotheses and prototypes, UI, fixes, monetization'], ai: ['код', 'code'], ch: ['контроль всех механик, плейтесты', 'control of every mechanic, playtests'],
    links: [['Roblox', 'Roblox', 'https://www.roblox.com/games/134519178428493', 1]] },
  deep: { img: 'arcade/covers/deep-contract.jpg', tag: 'team',
    t: ['Deep Contract', 'Deep Contract'],
    d: ['Добыча + tower defence по собственному разбору; сделано вдвоём с коллегой.', 'Mining + tower defence built from my own teardown; made with a teammate.'],
    me: ['разбор, геймдизайн, приёмка', 'teardown, design, acceptance'], ai: ['код (TypeScript)', 'code (TypeScript)'], ch: ['36 автотестов', '36 automated tests'],
    links: [['Играть', 'Play', 'https://condrusarsen.github.io/deep-contract/', 1]] },
  teardowns: { img: 'arcade/td/99-nights-in-the-forest.jpg', tag: 'solo',
    t: ['400+ разборов игр', '400+ game teardowns'],
    d: ['≈150 Roblox, инди-ПК, мобильные и браузерные; ≈180 — по моим записям игровых сессий.', '~150 Roblox, indie PC, mobile and web games; ~180 from my own gameplay recordings.'],
    me: ['запись игры, вопросы, выводы', 'recording, questions, conclusions'], ai: ['расшифровка, OCR, черновик', 'transcript, OCR, draft'], ch: ['проверяю каждый вывод', 'I check every conclusion'],
    links: [['Читать разборы', 'Read teardowns', 'list/', 1]] },
  agent: { txt: 'Telegram · LLM', tag: 'solo',
    t: ['Telegram-агент приёма заявок', 'Telegram order-intake agent'],
    d: ['Tool calling (товар и остатки), поиск по базе знаний (BM25), демо-CRM, голосовые через Whisper.', 'Tool calling (catalog and stock), knowledge-base search (BM25), demo CRM, voice via Whisper.'],
    me: ['сценарии, архитектура, приёмка', 'scenarios, architecture, acceptance'], ai: ['код (Python, aiogram)', 'code (Python, aiogram)'], ch: ['9 тестов с mock-LLM', '9 tests with a mock LLM'],
    links: [['Код', 'Code', 'https://github.com/CondrusArsen/ai-agent-demo', 1]] },
  tpipe: { txt: 'Whisper · OCR · LLM', tag: 'solo',
    t: ['Конвейер разбора видео игр', 'Game video teardown pipeline'],
    d: ['Запись игры → Whisper → OCR → LLM → проверка приватности → HTML-разбор; Chrome-расширение для разборов.', 'Gameplay recording → Whisper → OCR → LLM → privacy check → HTML report; a Chrome extension for teardowns.'],
    me: ['идея, стандарты, приёмка', 'idea, standards, acceptance'], ai: ['код', 'code'], ch: ['сверка выводов с записью', 'conclusions checked against the recording'],
    links: [['Примеры разборов', 'Sample teardowns', 'list/', 1]] },
  schoolbot: { img: 'arcade/proj/g', txt: 'Telegram · Excel', tag: 'solo',
    t: ['School Journal Bot', 'School Journal Bot'],
    d: ['Журнал учителя в Telegram: оценки текстом и голосом, классы, отчёты в Excel.', 'A teacher’s gradebook in Telegram: grades by text and voice, classes, Excel reports.'],
    me: ['задача из своей практики, сценарии', 'a real teaching need, scenarios'], ai: ['код (Python, SQLite)', 'code (Python, SQLite)'], ch: ['проверка на своих классах', 'checked on real classes'],
    links: [['Код', 'Code', 'https://github.com/CondrusArsen/school-journal-bot', 1]] },
  match3: { img: 'arcade/proj/match3.jpg', tag: 'solo',
    t: ['Match-3: кейс по уровням', 'Match-3 level design case'],
    d: ['Сравнил ранние уровни Royal Match и Homescapes; спроектировал препятствие 2×2 с 10 слоями и правила для бустеров.', 'Compared early levels of Royal Match and Homescapes; designed a 10-layer 2×2 obstacle and booster rules.'],
    me: ['анализ и дизайн', 'analysis and design'], ai: ['визуализация', 'visuals'], ch: ['сверка с уровнями игр', 'checked against real levels'],
    links: [['Кейс', 'Case', 'https://github.com/CondrusArsen/match3-game-design-case-study', 1]] },
  featurepack: { img: 'arcade/proj/feature-pack.jpg', tag: 'solo',
    t: ['Roblox Feature Pack', 'Roblox Feature Pack'],
    d: ['Ручной Luau (2025): тестовое по Roblox, переписанное на серверную авторитетность — клики, чекпоинты, DataStore, Rojo, тесты, CI.', 'Hand-written Luau (2025): a Roblox test task reworked for server authority — clicks, checkpoints, DataStore, Rojo, tests, CI.'],
    me: ['исходный код вручную', 'original code by hand'], ai: ['рефакторинг позже', 'later refactor'], ch: ['тесты и CI', 'tests and CI'],
    links: [['Код', 'Code', 'https://github.com/CondrusArsen/roblox-feature-pack', 1]] },
};

const L = (pair) => (lang === 'en' ? pair[1] : pair[0]);
const tagText = { solo: ['Сам', 'Solo'], team: ['С коллегой', 'With a teammate'], mixed: ['Сам и с коллегой', 'Solo + teammate'] };

function card(id) {
  const p = P[id];
  const pic = p.img && !p.img.endsWith('/g') ? `<img loading="lazy" src="${p.img}" alt="">` : `<div class="txtpic">${esc(p.txt || '')}</div>`;
  const links = p.links.map(([ru, en, url, main]) => `<a class="${main ? 'main' : ''}" href="${url}"${url.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${esc(lang === 'en' ? en : ru)}${url.startsWith('http') ? ' ↗' : ''}</a>`).join('');
  return `<article class="card"><div class="pic">${pic}<span class="tag ${p.tag}">${esc(L(tagText[p.tag]))}</span></div><div class="b">
    <h3>${esc(L(p.t))}</h3><p>${esc(L(p.d))}</p>
    <div class="iai"><span><b>${lang === 'en' ? 'Me:' : 'Я:'}</b>${esc(L(p.me))}</span><span><b>${lang === 'en' ? 'AI:' : 'ИИ:'}</b>${esc(L(p.ai))}</span><span><b>${lang === 'en' ? 'Check:' : 'Проверка:'}</b>${esc(L(p.ch))}</span></div>
    <div class="links">${links}</div></div></article>`;
}

function cvFile(code) { return `cv/${CV[code][1]}.pdf`; }

function render() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach((el) => {
    if (!el.dataset.ru) el.dataset.ru = el.innerHTML;
    el.innerHTML = lang === 'en' && T.en[el.dataset.t] ? esc(T.en[el.dataset.t]) : el.dataset.ru;
  });
  $('lang').textContent = lang === 'en' ? 'RU' : 'EN';
  $('nm').textContent = lang === 'en' ? 'Arseni Atrokhov' : 'Арсений Атрохов';
  const r = ROLES.find((x) => x.id === role) || ROLES[0];
  $('roles').innerHTML = ROLES.map((x) => `<button type="button" role="tab" aria-selected="${x.id === r.id}" data-role="${x.id}">${esc(lang === 'en' ? x.en : x.ru)}</button>`).join('');
  $('role-title').textContent = L(r.h);
  $('role-pitch').textContent = L(r.p);
  const cvCode = lang === 'en' ? (r.cvEn || 'V1') : r.cv;
  $('cv-main').href = cvFile(cvCode);
  $('cards').innerHTML = r.order.map(card).join('');
  $('cv-grid').innerHTML = Object.entries(CV).map(([code, [name, file]]) => `<div class="cvc${code === cvCode ? ' on' : ''}"><b>${esc(name)}</b><div><a href="cv/${file}.pdf" target="_blank" rel="noopener">PDF ↓</a><a class="p" href="cv/${file}_plain.pdf" target="_blank" rel="noopener">${lang === 'en' ? 'plain' : 'простая'}</a></div></div>`).join('');
  const url = new URL(location.href);
  url.searchParams.set('role', r.id); if (lang === 'en') url.searchParams.set('lang', 'en'); else url.searchParams.delete('lang');
  if (r.id === 'all') url.searchParams.delete('role');
  history.replaceState(null, '', url);
}

function shelves() {
  const all = [...GAMES, ...VAULT];
  for (const by of ['me', 'team']) {
    $('n-' + by).textContent = all.filter((g) => g.by === by).length;
    const list = all.filter((g) => g.by === by && g.cover && g.play);
    $('strip-' + by).innerHTML = list.map((g) => `<a class="game" href="${g.play}"><img loading="lazy" src="${g.cover}" alt=""><span>${esc(g.title)}</span></a>`).join('');
  }
}

$('roles').addEventListener('click', (e) => { const b = e.target.closest('button[data-role]'); if (b) { role = b.dataset.role; render(); } });
$('lang').addEventListener('click', () => { lang = lang === 'en' ? 'ru' : 'en'; render(); });
render();
shelves();
