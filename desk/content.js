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
  { n: '4', ru: 'Roblox-игры: 2 опубликованы, 2 в разработке', en: 'Roblox games: 2 live, 2 in progress' },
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
    d: { ru: 'Запуск → метрики (D1 2,4%, CTR 1,6%) → пивот в новый прототип.', en: 'Launch → metrics (D1 2.4%, CTR 1.6%) → a pivot to a new prototype.' },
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
  { id: 'kat', img: 'home/img/kat.jpg', by: 'team', kind: { ru: 'Roblox · прототип', en: 'Roblox · prototype' },
    t: { ru: '«Катапульты»', en: 'Catapults' },
    d: { ru: 'Качаешь силу, взводишь катапульту, летишь и рулишь снарядом через кольца. Обломки чинишь и превращаешь в доход. В разработке.', en: 'Train power, wind the catapult, fly and steer the shot through rings. Wreckage gets repaired into income. In progress.' },
    me: { ru: 'план этапов, конфиги, интерфейс, эффекты, инструменты разработчика', en: 'stage plan, configs, UI, effects, dev tools' },
    play: null },
  { id: 'playable', img: 'home/img/playable.jpg', by: 'me', kind: { ru: 'HTML5 · реклама', en: 'HTML5 · ads' },
    t: { ru: 'Playable Ads Demo', en: 'Playable Ads Demo' },
    d: { ru: '3 плейбла на PixiJS, MRAID 2.0, сборки под 5 рекламных сетей.', en: '3 PixiJS playables, MRAID 2.0, builds for 5 ad networks.' },
    me: { ru: 'форматы, геймплей, ТЗ, приёмка', en: 'formats, gameplay, spec, sign-off' },
    play: 'https://condrusarsen.github.io/playable-ads-demo/', embed: true },
];

// «О системе»: история версий = путь. era — оформление эпохи (обои и шапка), add — что добавилось, tools — значки из desk/img/tools или текст
export const VERSIONS = [
  { v: '0.9', era: 'iron', y: '2016–2018',
    ru: ['Железо', 'Лицей: электромонтёр 4 разряда, слесарь КИПиА. Потом деревообрабатывающее производство: три цеха, ≈50–60 станков — щитки, двигатели, проводка, кабель. Дальше — бригады электриков, в том числе в Гомеле.'],
    en: ['Hardware', 'Vocational school: electrician, grade 4, and instrumentation fitter. Then a woodworking plant: three shops, ≈50–60 machines — panels, motors, wiring, cable. Then electrician crews, including in Gomel.'],
    add: { ru: ['чинить то, что встало', 'читать схемы', 'отвечать за оборудование'], en: ['fix what has stopped', 'read schematics', 'own the equipment'] },
    tools: { ru: ['электрощиты', 'двигатели', 'КИПиА'], en: ['switchboards', 'motors', 'instrumentation'] } },
  { v: '1.0', era: 'math', y: '2017–2021',
    ru: ['Математика', 'ГГУ им. Ф. Скорины, «Математика». Логика и вероятности — база для баланса и экономики игр. Первые курсы — параллельно с работой электриком.'],
    en: ['Mathematics', 'Gomel State University, Mathematics. Logic and probability — the base for game balance and economy. The first years alongside electrician work.'],
    add: { ru: ['вероятности', 'логика', 'расчёт экономики'], en: ['probability', 'logic', 'economy maths'] },
    tools: { ru: ['тетрадь в клетку', 'формулы'], en: ['squared notebook', 'formulas'] } },
  { v: '2.0', era: 'chalk', y: '2020–2022',
    ru: ['Учитель математики', 'Полная ставка в школе. Научился объяснять сложное просто и работать с целым классом.'],
    en: ['Maths teacher', 'Full-time at a school. Learned to explain hard things simply and work with a whole class.'],
    add: { ru: ['объяснять просто', 'работа с группой', 'план урока'], en: ['explain simply', 'work with a group', 'lesson plans'] },
    tools: { ru: ['доска', 'журнал'], en: ['blackboard', 'register'] } },
  { v: '3.0', era: 'blocks', y: '2019–2026',
    ru: ['Преподаватель программирования', 'Онлайн-школа выкупила моё распределение. ≈14 000 человеко-занятий: Scratch, Minecraft, Roblox Studio, App Inventor. Каждый день разбирал и отлаживал код детских проектов. Наставник команд на хакатонах: собрать команду, раздать роли и довести игру целиком — геймдизайн, экономика, монетизация, 3D, скрипты.'],
    en: ['Coding teacher for kids', 'An online school bought out my placement. ≈14,000 student sessions: Scratch, Minecraft, Roblox Studio, App Inventor. Debugged kids’ projects every day. Hackathon team mentor: form the team, assign roles and ship the whole game — design, economy, monetization, 3D, scripts.'],
    add: { ru: ['наставничество', 'отладка чужого кода', 'игра целиком'], en: ['mentoring', 'debugging other people’s code', 'the whole game'] },
    tools: ['robloxstudio', 'lua'] },
  { v: '4.0', era: 'studio', y: '07–10.2026',
    ru: ['Игровая студия, контракт', 'Разборы, ТЗ прототипов, сборки с ИИ-агентами, плейтесты. Выпуск 45 веб-игр за 10 дней вдвоём с коллегой. Chrome-расширение для разборов, которым пользовалась команда.'],
    en: ['Game studio, contract', 'Teardowns, prototype specs, builds with AI agents, playtests. 45 web games shipped in 10 days with a teammate. A Chrome extension for teardowns the team used.'],
    add: { ru: ['разборы', 'прототипы с агентами', 'приёмка'], en: ['teardowns', 'prototypes with agents', 'sign-off'] },
    tools: ['openai', 'googlegemini', 'googlechrome'] },
  { v: '5.1', era: 'now', y: 'сейчас', yen: 'now',
    ru: ['AI-разработка игр', '4 Roblox-игры (2 опубликованы, 2 в разработке с партнёром), 80+ веб-игр, 400+ разборов. Свои агенты и навыки для Claude Code и Codex, Telegram-боты, конвейер разбора видео.'],
    en: ['AI game development', '4 Roblox games (2 live, 2 in progress with a partner), 80+ web games, 400+ teardowns. My own agents and skills for Claude Code and Codex, Telegram bots, a video teardown pipeline.'],
    add: { ru: ['агенты и навыки', 'Telegram-боты', 'MCP к Roblox Studio'], en: ['agents and skills', 'Telegram bots', 'Roblox Studio MCP'] },
    tools: ['claude', 'openai', 'modelcontextprotocol', 'telegram', 'threedotjs'],
    limits: { ru: 'Английский — A2: пишу с переводчиком, созвоны — на русском. JS/TS читаю и правлю через ИИ.', en: 'English A2: I write with a translator; calls in Russian. I read and edit JS/TS with AI.' } },
];

// «Характеристики»: устройство, модули, программы, режим работы — всё из CLAIMS.md §4–5 и универсального CV
export const DEVICE = {
  ru: [['Процессор', 'математик (ГГУ, 2017–2021)'], ['Графика', '80+ игр, 40+ — сам'], ['Память', '400+ разборов игр, ≈150 — Roblox'], ['Сопроцессоры', 'Claude Code, Codex, MCP к Roblox Studio'], ['Питание', 'электромонтёр 4 разряда — железо знаю руками'], ['Связь', 'русский; английский A2 — письменно'], ['Режим', 'удалённо · Гомель · Минск'], ['Мобильность', 'права категории B']],
  en: [['Processor', 'mathematician (GSU, 2017–2021)'], ['Graphics', '80+ games, 40+ solo'], ['Memory', '400+ game teardowns, ≈150 Roblox'], ['Co-processors', 'Claude Code, Codex, Roblox Studio MCP'], ['Power', 'grade 4 electrician — I know hardware by hand'], ['I/O', 'Russian; English A2 — in writing'], ['Mode', 'remote · Gomel · Minsk'], ['Mobility', 'driving licence B']],
};
export const MODULES = {
  ru: ['игровой цикл', 'механики', 'баланс', 'экономика', 'монетизация', 'дизайн уровней', 'онбординг', 'удержание', 'дизайн-документы', 'метрики', 'плейтесты', 'разборы конкурентов'],
  en: ['core loop', 'mechanics', 'balance', 'economy', 'monetization', 'level design', 'onboarding', 'retention', 'design docs', 'metrics', 'playtests', 'competitor teardowns'],
};
// [название, значок] — значок: slug из desk/img/tools (svg), 'tilda' — png, null — только текст
export const SOFT = [
  { ru: 'ИИ и автоматизация', en: 'AI and automation', items: [['Claude Code', 'claude'], ['Codex', 'openai'], ['Gemini', 'googlegemini'], ['ChatGPT', 'openai'], ['n8n', 'n8n'], ['MCP', 'modelcontextprotocol'], ['Whisper', 'openai'], ['NotebookLM', 'notebooklm'], ['Antigravity', null], ['Tesseract OCR', null], ['OpenCV', 'opencv']] },
  { ru: 'Разработка и проверка', en: 'Build and test', items: [['Roblox Studio', 'robloxstudio'], ['Luau', 'lua'], ['Rojo', null], ['Lune', null], ['Git', 'git'], ['Playwright', 'playwright'], ['vitest', 'vitest'], ['VS Code', 'visualstudiocode'], ['GitHub Pages', 'githubpages'], ['SDK Яндекс Игр', null]] },
  { ru: 'Читаю и правлю с ИИ', en: 'Read and edit with AI', items: [['Python', 'python'], ['TypeScript', 'typescript'], ['JavaScript', 'javascript'], ['HTML', 'html5'], ['CSS', 'css'], ['three.js', 'threedotjs'], ['PixiJS', null], ['React', 'react'], ['Vite', 'vite'], ['Electron', 'electron'], ['SQLite', 'sqlite']] },
  { ru: 'Дизайн и контент', en: 'Design and content', items: [['Figma', 'figma'], ['Photoshop', 'adobephotoshop'], ['Blender', 'blender'], ['Canva', 'canva'], ['Gamma', 'gamma'], ['Tilda', 'tilda'], ['OBS', 'obsstudio'], ['ffmpeg', 'ffmpeg']] },
  { ru: 'Таблицы, боты, команда', en: 'Sheets, bots, team', items: [['Excel', 'microsoftexcel'], ['Google Таблицы', 'googlesheets'], ['Google Apps Script', 'googleappsscript'], ['Telegram Mini Apps', 'telegram'], ['Chrome-расширения', 'googlechrome'], ['AutoHotkey', 'autohotkey'], ['Notion', 'notion'], ['Slack', 'slack'], ['Discord', 'discord']] },
];
export const MODE = {
  ru: [['Отзывчивость', 'помогаю коллегам, объясняю, если что-то непонятно'], ['Охлаждение', 'сроки поджимают — остаюсь спокойным и выдержанным'], ['Обратная связь', 'критику воспринимаю как подсказку'], ['Доводка', 'до рабочего результата, а не до «почти»'], ['Обучаемость', 'быстро осваиваю новое: от электрощитов до ИИ-разработки']],
  en: [['Helpfulness', 'I help teammates and explain when something is unclear'], ['Cooling', 'when deadlines get tight I stay calm and steady'], ['Feedback', 'I take criticism as a hint'], ['Finishing', 'to a working result, not “almost”'], ['Learning', 'I pick up new things fast: from switchboards to AI development']],
};
export const PEOPLE = {
  ru: ['наставник команд на хакатонах', 'работа с группами', 'объясняю сложное просто', '≈14 000 человеко-занятий'],
  en: ['hackathon team mentor', 'working with groups', 'explaining hard things simply', '≈14,000 student sessions'],
};

// «Резюме»: редакции. Цвет, три факта и ссылка — у каждой своя
export const EDITIONS = {
  u: { c: '#ff9a62', badge: { ru: 'новая', en: 'new' }, line: { ru: 'Не под одну роль: производство, IT, геймдев', en: 'Not tied to one role: industry, IT, games' },
    f: { ru: [['6,5 лет', 'преподавал программирование'], ['80+', 'браузерных игр, 40+ — сам'], ['4 разряд', 'электромонтёр, ≈50–60 станков']], en: [['6.5 yrs', 'teaching programming'], ['80+', 'browser games, 40+ solo'], ['Grade 4', 'electrician, ≈50–60 machines']] } },
  proto: { c: '#ffd23f', line: { ru: 'Играбельный прототип за дни', en: 'A playable prototype in days' },
    f: { ru: [['80+', 'веб-игр, 40+ — сам'], ['3', 'плейбла под 5 рекламных сетей'], ['30', 'мини-игр в «Глюке»']], en: [['80+', 'web games, 40+ solo'], ['3', 'playables for 5 ad networks'], ['30', 'mini-games in Glyuk']] } },
  gd: { c: '#b49bff', line: { ru: 'Идею проверяю прототипом до документа', en: 'I test ideas with a prototype before the doc' },
    f: { ru: [['400+', 'разборов игр'], ['12', 'модулей геймдизайна'], ['D1', 'решение по метрикам в своей игре']], en: [['400+', 'game teardowns'], ['12', 'game design modules'], ['D1', 'a metrics call in my own game']] } },
  roblox: { c: '#ff6b7f', line: { ru: 'Каждую сборку проверяю в Studio', en: 'I test every build in Studio' },
    f: { ru: [['4', 'Roblox-игры, 2 опубликованы'], ['≈150', 'разборов Roblox'], ['MCP', 'мост к Roblox Studio']], en: [['4', 'Roblox games, 2 live'], ['≈150', 'Roblox teardowns'], ['MCP', 'bridge to Roblox Studio']] } },
  ai: { c: '#7fe7ff', line: { ru: 'Ставлю задачу агентам и принимаю работу', en: 'I brief agents and sign off their work' },
    f: { ru: [['9 мес.', 'каждый день с Claude Code и Codex'], ['7+7', 'своих навыков в двух системах'], ['3', 'Telegram-бота']], en: [['9 mo', 'daily with Claude Code and Codex'], ['7+7', 'own skills in two systems'], ['3', 'Telegram bots']] } },
  qa: { c: '#5ee6a0', line: { ru: 'Ловлю то, что пропустил агент', en: 'I catch what the agent missed' },
    f: { ru: [['45', 'веб-игр проверили и выпустили за 10 дней вдвоём'], ['30', 'мини-игр прогоняет бот-автопилот'], ['25/30', 'слепая проверка офлайн-подбора']], en: [['45', 'web games checked and shipped in 10 days, as a pair'], ['30', 'mini-games run by an autopilot bot'], ['25/30', 'blind check of offline matching']] } },
  edu: { c: '#ff9ad5', line: { ru: 'Объясняю сложное просто', en: 'I explain hard things simply' },
    f: { ru: [['≈14 000', 'человеко-занятий'], ['6,5 лет', 'учил детей программированию'], ['6', 'версий ИИ-ассистента уроков']], en: [['≈14,000', 'student sessions'], ['6.5 yrs', 'teaching kids to code'], ['6', 'versions of a lesson AI assistant']] } },
};
export const ED_ORDER = ['u', 'proto', 'gd', 'roblox', 'ai', 'qa', 'edu'];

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
    apps: { games: 'Игры', build: 'Как рождается игра', td: 'Разборы', chat: 'Сообщения', cv: 'Резюме', about: 'О системе', sys: 'Характеристики', studio: 'Студия' },
    now: 'сейчас', home: 'Домой', back: 'Назад', newTab: 'В новой вкладке', loading: 'Загружаю…',
    flag: 'Флагманы', shelfMe: 'Сделал сам', shelfTeam: 'Совместно с коллегой', myPart: 'Моё', allGames: 'Весь каталог',
    tdLead: '400+ разборов на своих конвейерах. Здесь — публичная часть.', tdOpen: 'Открыть полный разбор', tdEn: 'на английском',
    cvLead: 'Одна система — несколько редакций. Каждая — одна страница под свою задачу.', download: 'Скачать PDF', editions: 'Редакции', copyLink: 'Ссылка на редакцию', copied: 'Скопировано', enPdf: 'English PDF',
    aboutLead: 'Каждая версия — этап пути. Нажмите на версию — увидите, что в ней появилось.', history: 'История версий', added: 'Добавлено', toolsOf: 'Инструменты этапа', limits: 'Известные ограничения', current: 'текущая',
    sysLead: 'Что внутри: навыки, программы и как я работаю.', device: 'Устройство', modules: 'Модули · геймдизайн', soft: 'Установленные программы', mode: 'Режим работы', people: 'Люди', active: 'активен', on: 'вкл',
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
    apps: { games: 'Games', build: 'How a game is built', td: 'Teardowns', chat: 'Messages', cv: 'CV', about: 'About', sys: 'Specs', studio: 'Studio' },
    now: 'now', home: 'Home', back: 'Back', newTab: 'New tab', loading: 'Loading…',
    flag: 'Flagships', shelfMe: 'Made solo', shelfTeam: 'With a teammate', myPart: 'Mine', allGames: 'Full catalogue',
    tdLead: '400+ teardowns on my own pipelines. This is the public part.', tdOpen: 'Open the full teardown', tdEn: '',
    cvLead: 'One system, several editions. Each is one page for its own job.', download: 'Download PDF', editions: 'Editions', copyLink: 'Link to this edition', copied: 'Copied', enPdf: 'English PDF',
    aboutLead: 'Each version is a stage. Click one to see what it added.', history: 'Version history', added: 'Added', toolsOf: 'Tools of this stage', limits: 'Known limitations', current: 'current',
    sysLead: 'What’s inside: skills, software and how I work.', device: 'Device', modules: 'Modules · game design', soft: 'Installed software', mode: 'Operating mode', people: 'People', active: 'active', on: 'on',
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
    hiU: { a: ['Привет! Я Арсений.', 'Если вы пришли с бумажного резюме — здесь вся история: от электрощитов до игр с ИИ-агентами.'],
      r: [['Что ты умеешь?', 'sysgo'], ['Резюме', 'cvgo'], ['Покажи игры', 'games'], ['Контакты', 'contact']] },
    sysgo: { a: ['Открываю «Характеристики»: навыки, программы и как я работаю.'], app: 'sys', r: [['Твой путь', 'about'], ['Контакты', 'contact']] },
    hiFor: { a: ['Привет, {co}! Я Арсений.', 'Под вашу вакансию собрал игры, разборы и резюме «{role}». С чего начнём?'],
      r: [['Игры для {co}', 'games'], ['Как ты работаешь с ИИ?', 'how'], ['Резюме', 'cvgo'], ['Контакты', 'contact']] },
    games: { a: ['Открываю «Игры». Глюк и плейблы запускаются прямо в окне.'], app: 'games', r: [['А как ты их делаешь?', 'how'], ['Честно про код', 'code']] },
    how: { a: ['Пять шагов: разбор → ТЗ → агенты → плейтест → релиз.', 'Лучше один раз пройти самому — там есть баг, который нужно поймать.'], app: 'build', r: [['Честно про код', 'code'], ['Ты нам подходишь?', 'fit']] },
    code: { a: ['Код пишут агенты; я ставлю задачу, ревьюю и проверяю каждую сборку.', 'Luau пишу сам, JS/TS читаю и правлю через ИИ. 6,5 лет преподавания — тысячи чужих скриптов прочитаны и отлажены.'], r: [['Покажи процесс', 'how'], ['Контакты', 'contact']] },
    fit: { a: ['Какую роль закрываете?'], r: [['Прототипист', 'r:proto'], ['Геймдизайнер', 'r:gd'], ['Roblox', 'r:roblox'], ['AI-разработчик', 'r:ai'], ['QA', 'r:qa'], ['Методист', 'r:edu'], ['Другая работа', 'r:u']] },
    cvgo: { a: ['Открываю резюме — версия под вашу роль уже выбрана.'], app: 'cv', r: [['Контакты', 'contact'], ['Покажи игры', 'games']] },
    contact: { a: ['Быстрее всего — Telegram, отвечаю в тот же день. Созвоны с камерой — да, на русском.'], contact: true, r: [['Покажи игры', 'games'], ['О тебе коротко', 'about']] },
    about: { a: ['Электромонтёр → математик → учитель → 6,5 лет преподавал программирование → контракт в игровой студии → AI-разработка игр.', 'Вся история — в «О системе», навыки — в «Характеристиках».'], app: 'about', r: [['Что ты умеешь?', 'sysgo'], ['Контакты', 'contact']] },
  },
  en: {
    hi: { a: ['Hi! I’m Arseni — I make games with AI agents.', 'I own the task and sign-off; Claude Code and Codex write the code. Where shall we start?'],
      r: [['Show me your best games', 'games'], ['How do you work with AI?', 'how'], ['Are you a fit for us?', 'fit'], ['Contacts', 'contact']] },
    hiU: { a: ['Hi! I’m Arseni.', 'If you came from a paper CV — the whole story is here: from switchboards to games built with AI agents.'],
      r: [['What can you do?', 'sysgo'], ['CV', 'cvgo'], ['Show games', 'games'], ['Contacts', 'contact']] },
    sysgo: { a: ['Opening Specs: skills, software and how I work.'], app: 'sys', r: [['Your path', 'about'], ['Contacts', 'contact']] },
    hiFor: { a: ['Hi, {co}! I’m Arseni.', 'For your role I picked games, teardowns and the “{role}” CV. Where shall we start?'],
      r: [['Games for {co}', 'games'], ['How do you work with AI?', 'how'], ['CV', 'cvgo'], ['Contacts', 'contact']] },
    games: { a: ['Opening Games. Glyuk and the playables run right in the window.'], app: 'games', r: [['How do you make them?', 'how'], ['Honest note on code', 'code']] },
    how: { a: ['Five steps: teardown → spec → agents → playtest → ship.', 'Better to walk it once yourself — there’s a bug to catch.'], app: 'build', r: [['Honest note on code', 'code'], ['Are you a fit?', 'fit']] },
    code: { a: ['Agents write the code; I set the task, review and test every build.', 'I write Luau myself and read/edit JS/TS with AI. 6.5 years of teaching — thousands of other people’s scripts read and debugged.'], r: [['Show the process', 'how'], ['Contacts', 'contact']] },
    fit: { a: ['Which role are you hiring for?'], r: [['Prototyper', 'r:proto'], ['Game designer', 'r:gd'], ['Roblox', 'r:roblox'], ['AI developer', 'r:ai'], ['QA', 'r:qa'], ['EdTech', 'r:edu'], ['Other work', 'r:u']] },
    cvgo: { a: ['Opening the CV — the version for your role is selected.'], app: 'cv', r: [['Contacts', 'contact'], ['Show games', 'games']] },
    contact: { a: ['Telegram is fastest, I reply the same day. Video calls in Russian — yes; English — in writing.'], contact: true, r: [['Show games', 'games'], ['About you, briefly', 'about']] },
    about: { a: ['Electrician → mathematician → teacher → 6.5 years teaching coding → game studio contract → AI game development.', 'The full story is in About, skills are in Specs.'], app: 'about', r: [['What can you do?', 'sysgo'], ['Contacts', 'contact']] },
  },
};
// ответы на выбор роли
export const FIT = {
  proto: { ru: 'Играбельный прототип — за дни. 80+ браузерных игр (40+ сам), плейблы под 5 рекламных сетей, «Глюк» на three.js.', en: 'A playable prototype in days. 80+ browser games (40+ solo), playables for 5 ad networks, Glyuk on three.js.' },
  gd: { ru: 'Проверяю идею прототипом до документа. Математик, 400+ разборов, решение по метрикам в своей игре.', en: 'I test ideas with a prototype before the doc. Maths graduate, 400+ teardowns, a metrics-driven call in my own game.' },
  roblox: { ru: '4 Roblox-игры (2 опубликованы), ≈150 разборов Roblox, MCP к Roblox Studio. Каждую сборку проверяю в Studio на телефоне и ПК.', en: '4 Roblox games (2 live), ≈150 Roblox teardowns, an MCP bridge to Roblox Studio. I test every build in Studio on phone and PC.' },
  ai: { ru: 'Telegram-агент с tool calling, боты (журнал учителя с оценками голосом, поиск вакансий), конвейер разбора видео (Whisper → OCR → LLM), свои агенты и навыки для Claude Code и Codex.', en: 'A Telegram agent with tool calling, bots (a teacher’s voice-graded register, a job search bot), a video teardown pipeline (Whisper → OCR → LLM), my own agents and skills for Claude Code and Codex.' },
  qa: { ru: 'Конвейер проверки и выпуска: 45 веб-игр за 10 дней вдвоём с коллегой, бот-автопилот для 30 мини-игр, слепая проверка офлайн-подбора.', en: 'A check-and-release pipeline: 45 web games in 10 days with a colleague, an autopilot bot for 30 mini-games, a blind check of offline matching.' },
  edu: { ru: '6,5 лет учил детей программированию, ≈14 000 человеко-занятий, наставник команд на хакатонах, ИИ-ассистент для подготовки уроков.', en: '6.5 years teaching kids to code, ≈14,000 student sessions, hackathon team mentor, an AI assistant for lesson prep.' },
  u: { ru: 'Быстро осваиваю новое: от электрощитов до ИИ-разработки. Электромонтёр 4 разряда, учитель математики, 6,5 лет преподавал программирование, 80+ игр с ИИ. Ищу постоянную работу — в Гомеле или удалённо.', en: 'I pick up new things fast: from switchboards to AI development. Grade 4 electrician, maths teacher, 6.5 years teaching programming, 80+ games with AI. Looking for a permanent job — in Gomel or remote.' },
};
