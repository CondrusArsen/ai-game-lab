// Тексты рабочего стола. Формулировки — из CareerStudio/CANON.md, цифры — из CLAIMS.md.
export const ME = {
  name: { ru: 'Арсений Атрохов', en: 'Arseni Atrokhov' },
  title: { ru: 'AI-разработчик игр и прототипов', en: 'AI Game Developer & Prototyper' },
  pitch: {
    ru: 'Довожу идею до играбельной сборки за дни: ТЗ и приёмка — мои, код пишут ИИ-агенты.',
    en: 'I take an idea to a playable build in days: I write the spec and sign off, AI agents write the code.',
  },
  status: { ru: 'Открыт к работе · удалённо, Гомель, Минск', en: 'Open to work · remote, Gomel or Minsk' },
  honest: {
    ru: 'Код пишут агенты; я ставлю задачу, ревьюю и проверяю каждую сборку. Luau пишу сам, JS/TS читаю и правлю через ИИ.',
    en: 'Agents write the code; I set the task, review and test every build. I write Luau myself and read/edit JS/TS with AI.',
  },
  photo: 'home/img/me.jpg',
};

export const LINKS = {
  tg: 'https://t.me/qintin',
  mail: 'mailto:arsen123593@gmail.com',
  li: 'https://www.linkedin.com/in/arseni-atrokhov/',
  gh: 'https://github.com/CondrusArsen',
};

export const FACTS = [
  { n: '80+', ru: 'веб-игр и прототипов, 40+ — сам', en: 'browser games and prototypes, 40+ solo' },
  { n: '3', ru: 'Roblox-игры: своя, новое ядро, совместная', en: 'Roblox games: live, new core, co-built' },
  { n: '400+', ru: 'разборов игр, ≈150 — Roblox', en: 'game teardowns, ≈150 Roblox' },
  { n: { ru: '14 тыс.', en: '14K' }, ru: 'человеко-занятий за 6,5 лет преподавания', en: 'student sessions in 6.5 years of teaching' },
  { n: '4', ru: 'месяца по контракту в игровой студии', en: 'months on contract at a game studio' },
];

// Флагманы: одни и те же карточки на сайте, в README и в LinkedIn Featured
export const FLAG = [
  { id: 'glyuk', img: 'home/img/glyuk.jpg', by: 'me', kind: { ru: 'браузер · three.js', en: 'browser · three.js' },
    t: { ru: '«Тридцать билдов Глюка»', en: 'Thirty Builds of Glyuk' },
    d: { ru: '30 мини-игр, ~35 минут, бот-автопилот для QA.', en: '30 mini-games, ~35 minutes, an autopilot bot for QA.' },
    me: { ru: 'концепт, арт-дирекция, приёмка', en: 'concept, art direction, sign-off' },
    play: 'https://condrusarsen.github.io/glyuk/', embed: true },
  { id: 'knife', img: 'home/img/knife.jpg', by: 'me', kind: { ru: 'Roblox · опубликована', en: 'Roblox · live' },
    t: { ru: '+1 Knife Size Every Cut', en: '+1 Knife Size Every Cut' },
    d: { ru: 'Запуск → метрики (D1 2,4%, CTR 1,6%) → решение сменить ядро.', en: 'Launch → metrics (D1 2.4%, CTR 1.6%) → a call to change the core.' },
    me: { ru: 'концепт, цикл, магазин, арт страницы', en: 'concept, loop, shop, store art' },
    play: 'https://www.roblox.com/games/102709455340707' },
  { id: 'lake', img: 'home/img/lake.jpg', by: 'team', kind: { ru: 'Roblox · совместная', en: 'Roblox · co-built' },
    t: { ru: 'Fish & Survive: Zombie Lake', en: 'Fish & Survive: Zombie Lake' },
    d: { ru: 'Дневная рыбалка кормит ночную оборону. В разработке.', en: 'Daytime fishing feeds the night defence. In progress.' },
    me: { ru: 'гипотезы, прототипы, интерфейс, монетизация', en: 'hypotheses, prototypes, UI, monetization' },
    play: 'https://www.roblox.com/games/134519178428493' },
  { id: 'dice', img: 'home/img/dice.jpg', by: 'me', kind: { ru: 'Roblox · новое ядро', en: 'Roblox · new core' },
    t: { ru: 'Dice & Dash', en: 'Dice & Dash' },
    d: { ru: 'Бросок решает сервер, раунд 90 с на 7 игроков. Опубликована как «Crack Eggs, Steal Pets».', en: 'Server-decided rolls, 90-second rounds for 7. Published as “Crack Eggs, Steal Pets”.' },
    me: { ru: 'геймдизайн, ТЗ по секундам, ревью', en: 'design, second-by-second spec, review' },
    play: 'https://www.roblox.com/games/70861231474704' },
  { id: 'playable', img: 'home/img/playable.jpg', by: 'me', kind: { ru: 'HTML5 · реклама', en: 'HTML5 · ads' },
    t: { ru: 'Playable Ads Demo', en: 'Playable Ads Demo' },
    d: { ru: '3 плейбла на PixiJS, MRAID 2.0, сборки под 5 рекламных сетей.', en: '3 PixiJS playables, MRAID 2.0, builds for 5 ad networks.' },
    me: { ru: 'форматы, геймплей, ТЗ, приёмка', en: 'formats, gameplay, spec, sign-off' },
    play: 'https://condrusarsen.github.io/playable-ads-demo/', embed: true },
];

// «О системе»: история версий = путь
export const VERSIONS = [
  { v: '1.0', y: 'до 2020', yen: 'until 2020', ru: ['Математика', 'ГГУ им. Скорины: логика, вероятности — база для баланса и экономики игр.'], en: ['Mathematics', 'Gomel State University: logic and probability — the base for game balance and economy.'] },
  { v: '2.0', y: '2020–2022', ru: ['Учитель математики', 'Полная ставка в школе. Научился объяснять сложное просто.'], en: ['Maths teacher', 'Full-time at a school. Learned to explain hard things simply.'] },
  { v: '3.0', y: '2019–2026', ru: ['Преподаватель программирования', 'Онлайн-школа выкупила моё распределение. ≈14 000 человеко-занятий: Scratch, Roblox Studio, Luau — тысячи чужих скриптов прочитаны и отлажены.'], en: ['Coding instructor', 'An online school bought out my placement. ≈14,000 student sessions: Scratch, Roblox Studio, Luau — thousands of other people’s scripts read and debugged.'] },
  { v: '4.0', y: '2026', ru: ['Игровая студия, контракт', 'Разборы, ТЗ прототипов, сборки с ИИ-агентами, плейтесты, выпуск 45 веб-игр за 10 дней.'], en: ['Game studio, contract', 'Teardowns, prototype specs, builds with AI agents, playtests, 45 web games shipped in 10 days.'] },
  { v: '5.0', y: 'сейчас', yen: 'now', ru: ['AI-разработка игр', 'Свои Roblox- и веб-игры, конвейер разборов, агенты и навыки для Claude Code и Codex.'], en: ['AI game development', 'My own Roblox and web games, a teardown pipeline, agents and skills for Claude Code and Codex.'] },
];

// «Как рождается игра» — пять этапов, у каждого своё действие
export const BUILD = [
  { id: 'td', ru: 'Разбор', en: 'Teardown', h: { ru: 'Сначала — чужая игра', en: 'It starts with someone else’s game' }, p: { ru: 'Что цепляет игрока и где он бросает. Выберите разбор.', en: 'What hooks players and where they quit. Pick a teardown.' } },
  { id: 'spec', ru: 'ТЗ', en: 'Spec', h: { ru: 'ТЗ с галочками', en: 'A spec with checkboxes' }, p: { ru: 'Каждый пункт можно проверить. Отметьте, что уже работает.', en: 'Every item is testable. Tick what already works.' } },
  { id: 'agents', ru: 'Агенты', en: 'Agents', h: { ru: 'Агент написал код. Где ошибка?', en: 'The agent wrote code. Where’s the bug?' }, p: { ru: 'Пункт 2 ТЗ: бросок кубика решает сервер. Найдите строку, которая его нарушает.', en: 'Spec item 2: the server decides the roll. Find the line that breaks it.' } },
  { id: 'test', ru: 'Плейтест', en: 'Playtest', h: { ru: 'Телефон, ПК, ещё раз', en: 'Phone, PC, again' }, p: { ru: 'Автотесты и ручной прогон на 375 px.', en: 'Autotests and a manual run at 375 px.' } },
  { id: 'ship', ru: 'Релиз', en: 'Ship', h: { ru: 'Вышла. Цифры — ваше решение?', en: 'Shipped. The numbers — your call?' }, p: { ru: '+1 Knife Size: D1 2,4%, CTR иконки 1,6%. Что делать дальше?', en: '+1 Knife Size: D1 2.4%, icon CTR 1.6%. What next?' } },
];
export const SPEC = {
  ru: ['Раунд стартует за 3 с после входа', 'Бросок решает сервер, клиент только показывает', 'До 7 игроков в лобби', 'Кнопка «Бросок» видна на телефоне 375 px'],
  en: ['A round starts within 3 s of joining', 'The server decides the roll; the client only shows it', 'Up to 7 players in a lobby', 'The Roll button is visible on a 375 px phone'],
};
export const DIFF = [
  { code: 'local ROUND_TIME = 90' },
  { code: 'Remotes.Roll.OnClientEvent:Connect(showRoll)' },
  { code: 'local face = math.random(1, 6)', bug: true },
  { code: 'DiceUI:Spin(face)' },
];
export const AGENT_LOG = {
  ru: [['me', 'я', 'бросок считается на клиенте — нарушает п.2. Перенеси на сервер'], ['ag', 'агент', 'исправил: сервер шлёт грань, клиент анимирует'], ['ok', 'тесты', '12/12 ✓ · второй агент: замечаний нет']],
  en: [['me', 'me', 'the roll is computed on the client — breaks item 2. Move it to the server'], ['ag', 'agent', 'fixed: the server sends the face, the client animates'], ['ok', 'tests', '12/12 ✓ · second agent: no issues']],
};
export const TESTS = {
  ru: [['ok', 'раунд стартует за 3 с'], ['ok', 'до 7 игроков в лобби'], ['bad', 'телефон 375 px: «Бросок» за краем экрана'], ['mut', 'баг-репорт агенту: шаги, ожидание, скриншот'], ['ok', 'правка, повторный прогон: 12/12']],
  en: [['ok', 'round starts within 3 s'], ['ok', 'up to 7 players in the lobby'], ['bad', '375 px phone: Roll is off-screen'], ['mut', 'bug report to the agent: steps, expected, screenshot'], ['ok', 'fix, re-run: 12/12']],
};
export const QUIZ = {
  ru: [['Перерисовать иконку', 'Иконка поднимет CTR, но D1 2,4% значит: игроки уходят из самой игры.'], ['Добавить ежедневные награды', 'Награды держат тех, кому уже интересно. Здесь интереса нет в первой сессии.'], ['Менять ядро', 'Да. В первой сессии нет причины остаться — я сменил ядро и собрал новый прототип.', 1]],
  en: [['Redraw the icon', 'A new icon lifts CTR, but D1 2.4% means players leave the game itself.'], ['Add daily rewards', 'Rewards keep players who already care. Here nobody cares in session one.'], ['Change the core', 'Yes. Session one gives no reason to stay — I changed the core and built a new prototype.', 1]],
};

export const T = {
  ru: {
    enter: 'Войти', swipe: 'Нажмите, чтобы войти', cv: 'Резюме', write: 'Написать', play: 'Играть', open: 'Открыть',
    apps: { games: 'Игры', build: 'Как рождается игра', td: 'Разборы', chat: 'Сообщения', cv: 'Резюме', about: 'О системе', studio: 'Студия' },
    now: 'сейчас', home: 'Домой', back: 'Назад', newTab: 'В новой вкладке', loading: 'Загружаю…',
    flag: 'Флагманы', shelfMe: 'Сделал сам', shelfTeam: 'Совместно с коллегой', myPart: 'Моё', allGames: 'Весь каталог',
    tdLead: '400+ разборов на своих конвейерах. Здесь — публичная часть.', tdOpen: 'Открыть полный разбор', tdEn: 'на английском',
    cvLead: 'Одна страница под каждую роль. Выберите версию.', download: 'Скачать PDF',
    aboutLead: 'Каждая версия — этап пути. Текущая собрана с ИИ-агентами и проверена вручную.',
    update: 'Доступно обновление: ваша команда', install: 'Установить',
    facts: 'В цифрах', nowMaking: 'Сейчас делаю', hint: 'Тяните окна, жмите иконки',
    step: 'Этап', next: 'Дальше', again: 'Ещё раз', run: 'Запустить тесты', done: 'Сборка готова',
    found: 'Точно. Так и было в реальном проекте:', miss: 'Эта строка в порядке. Ищите, где решает клиент.',
    specDone: 'Все пункты проверяемы — значит, агенту можно отдавать.',
    built: 'Вы прошли путь одной фичи — так я работаю каждый день.', playNow: 'Сыграть в результат',
    typing: 'печатает…', placeholder: 'Выберите ответ ниже',
  },
  en: {
    enter: 'Enter', swipe: 'Click to enter', cv: 'CV', write: 'Message', play: 'Play', open: 'Open',
    apps: { games: 'Games', build: 'How a game is built', td: 'Teardowns', chat: 'Messages', cv: 'CV', about: 'About', studio: 'Studio' },
    now: 'now', home: 'Home', back: 'Back', newTab: 'New tab', loading: 'Loading…',
    flag: 'Flagships', shelfMe: 'Made solo', shelfTeam: 'With a teammate', myPart: 'Mine', allGames: 'Full catalogue',
    tdLead: '400+ teardowns on my own pipelines. This is the public part.', tdOpen: 'Open the full teardown', tdEn: '',
    cvLead: 'One page per role. Pick a version.', download: 'Download PDF',
    aboutLead: 'Each version is a stage. This one was built with AI agents and checked by hand.',
    update: 'Update available: your team', install: 'Install',
    facts: 'In numbers', nowMaking: 'Now building', hint: 'Drag windows, click icons',
    step: 'Step', next: 'Next', again: 'Again', run: 'Run tests', done: 'Build ready',
    found: 'Exactly. That’s how it went in the real project:', miss: 'This line is fine. Look for where the client decides.',
    specDone: 'Every item is testable — it can go to the agent.',
    built: 'You just walked one feature through — that’s my every day.', playNow: 'Play the result',
    typing: 'typing…', placeholder: 'Pick a reply below',
  },
};

// Чат-проводник. a: реплики Арсения, r: варианты ответа (go — узел, app — открыть приложение)
export const CHAT = {
  ru: {
    hi: { a: ['Привет! Я Арсений — делаю игры с ИИ-агентами.', 'Задачу и приёмку держу я, код пишут Claude Code и Codex. С чего начнём?'],
      r: [['Покажи лучшие игры', 'games'], ['Как ты работаешь с ИИ?', 'how'], ['Ты нам подходишь?', 'fit'], ['Контакты', 'contact']] },
    hiFor: { a: ['Привет, {co}! Я Арсений.', 'Под вашу вакансию собрал игры, разборы и резюме «{role}». С чего начнём?'],
      r: [['Игры для {co}', 'games'], ['Как ты работаешь с ИИ?', 'how'], ['Резюме', 'cvgo'], ['Контакты', 'contact']] },
    games: { a: ['Открываю «Игры». Глюк и плейблы запускаются прямо в окне.'], app: 'games', r: [['А как ты их делаешь?', 'how'], ['Честно про код', 'code']] },
    how: { a: ['Пять шагов: разбор → ТЗ → агенты → плейтест → релиз.', 'Лучше один раз пройти самому — там есть баг, который нужно поймать.'], app: 'build', r: [['Честно про код', 'code'], ['Ты нам подходишь?', 'fit']] },
    code: { a: ['Код пишут агенты; я ставлю задачу, ревьюю и проверяю каждую сборку.', 'Luau пишу сам, JS/TS читаю и правлю через ИИ. 6,5 лет преподавания — тысячи чужих скриптов прочитаны и отлажены.'], r: [['Покажи процесс', 'how'], ['Контакты', 'contact']] },
    fit: { a: ['Какую роль закрываете?'], r: [['Прототипист', 'r:proto'], ['Геймдизайнер', 'r:gd'], ['Roblox', 'r:roblox'], ['AI-разработчик', 'r:ai'], ['QA', 'r:qa'], ['Методист', 'r:edu']] },
    cvgo: { a: ['Открываю резюме — версия под вашу роль уже выбрана.'], app: 'cv', r: [['Контакты', 'contact'], ['Покажи игры', 'games']] },
    contact: { a: ['Быстрее всего — Telegram, отвечаю в тот же день. Созвоны с камерой — да, на русском.'], contact: true, r: [['Покажи игры', 'games'], ['О тебе коротко', 'about']] },
    about: { a: ['Математик → учитель → 6,5 лет преподавал программирование → контракт в игровой студии → AI-разработка игр.', 'Вся история — в «О системе».'], app: 'about', r: [['Контакты', 'contact']] },
  },
  en: {
    hi: { a: ['Hi! I’m Arseni — I make games with AI agents.', 'I own the task and sign-off; Claude Code and Codex write the code. Where shall we start?'],
      r: [['Show me your best games', 'games'], ['How do you work with AI?', 'how'], ['Are you a fit for us?', 'fit'], ['Contacts', 'contact']] },
    hiFor: { a: ['Hi, {co}! I’m Arseni.', 'For your role I picked games, teardowns and the “{role}” CV. Where shall we start?'],
      r: [['Games for {co}', 'games'], ['How do you work with AI?', 'how'], ['CV', 'cvgo'], ['Contacts', 'contact']] },
    games: { a: ['Opening Games. Glyuk and the playables run right in the window.'], app: 'games', r: [['How do you make them?', 'how'], ['Honest note on code', 'code']] },
    how: { a: ['Five steps: teardown → spec → agents → playtest → ship.', 'Better to walk it once yourself — there’s a bug to catch.'], app: 'build', r: [['Honest note on code', 'code'], ['Are you a fit?', 'fit']] },
    code: { a: ['Agents write the code; I set the task, review and test every build.', 'I write Luau myself and read/edit JS/TS with AI. 6.5 years of teaching — thousands of other people’s scripts read and debugged.'], r: [['Show the process', 'how'], ['Contacts', 'contact']] },
    fit: { a: ['Which role are you hiring for?'], r: [['Prototyper', 'r:proto'], ['Game designer', 'r:gd'], ['Roblox', 'r:roblox'], ['AI developer', 'r:ai'], ['QA', 'r:qa'], ['EdTech', 'r:edu']] },
    cvgo: { a: ['Opening the CV — the version for your role is selected.'], app: 'cv', r: [['Contacts', 'contact'], ['Show games', 'games']] },
    contact: { a: ['Telegram is fastest, I reply the same day. Video calls in Russian — yes; English — in writing.'], contact: true, r: [['Show games', 'games'], ['About you, briefly', 'about']] },
    about: { a: ['Mathematician → teacher → 6.5 years teaching coding → game studio contract → AI game development.', 'The full story is in About.'], app: 'about', r: [['Contacts', 'contact']] },
  },
};
// ответы на выбор роли
export const FIT = {
  proto: { ru: 'Играбельный прототип — за дни. 80+ браузерных игр (40+ сам), плейблы под 5 рекламных сетей, «Глюк» на three.js.', en: 'A playable prototype in days. 80+ browser games (40+ solo), playables for 5 ad networks, Glyuk on three.js.' },
  gd: { ru: 'Проверяю идею прототипом до документа. Математик, 400+ разборов, решение по метрикам в своей игре.', en: 'I test ideas with a prototype before the doc. Maths graduate, 400+ teardowns, a metrics-driven call in my own game.' },
  roblox: { ru: '3 Roblox-игры, ≈150 разборов Roblox, MCP к Roblox Studio. Каждую сборку проверяю в Studio на телефоне и ПК.', en: '3 Roblox games, ≈150 Roblox teardowns, an MCP bridge to Roblox Studio. I test every build in Studio on phone and PC.' },
  ai: { ru: 'Telegram-агент с tool calling, конвейер разбора видео (Whisper → OCR → LLM), свои агенты и навыки для Claude Code и Codex.', en: 'A Telegram agent with tool calling, a video teardown pipeline (Whisper → OCR → LLM), my own agents and skills for Claude Code and Codex.' },
  qa: { ru: 'Приёмка 45 веб-игр за 10 дней по своему чек-листу, бот-автопилот для 30 мини-игр, слепая проверка ИИ-подбора.', en: 'Acceptance of 45 web games in 10 days on my checklist, an autopilot bot for 30 mini-games, a blind check of AI matching.' },
  edu: { ru: '6,5 лет учил детей программированию, ≈14 000 человеко-занятий, ИИ-ассистент для подготовки уроков.', en: '6.5 years teaching kids to code, ≈14,000 student sessions, an AI assistant for lesson prep.' },
};
