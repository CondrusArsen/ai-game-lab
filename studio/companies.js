// Персональные ссылки: ?for=<ключ>. Неизвестный ключ тоже работает: ?for=Acme&role=gd → «Игрок 2: Acme».
// role: proto | gd | roblox | ai | qa | edu. games — id из arcade/data.js, по порядку показа.
// td — категории разборов (cat в TEARDOWNS) для станции «Разбор»; иначе берутся из роли.
export const ROLES = {
  proto: {
    ru: 'ИИ-прототипист игр', en: 'AI game prototyper',
    cv: { ru: 'cv/Atrokhov_Arseniy_HTML5_AI_Game_Developer_RU.pdf', en: 'cv/Arseni_Atrokhov_AI_Game_Prototyper_EN.pdf' },
    games: ['digit-dash', 'twelve-second-heist', 'sticky-blob', 'block-express', 'mishmash-run', 'deep-contract'],
    focus: 'build',
  },
  gd: {
    ru: 'Геймдизайнер', en: 'Game designer',
    cv: { ru: 'cv/Atrokhov_Arseniy_Game_Designer_RU.pdf', en: 'cv/Arseni_Atrokhov_AI_Game_Prototyper_EN.pdf' },
    games: ['twelve-second-heist', 'brambleforge', 'sticky-blob', 'deep-contract', 'nox', 'digit-dash'],
    focus: 'teardown',
  },
  roblox: {
    ru: 'Roblox-разработчик', en: 'Roblox developer',
    cv: { ru: 'cv/Atrokhov_Arseniy_Roblox_Developer_RU.pdf', en: 'cv/Arseni_Atrokhov_AI_Game_Prototyper_EN.pdf' },
    games: ['block-express', 'dig-a-monster', 'digit-dash', 'brambleforge', 'twelve-second-heist', 'sugar-siege'],
    focus: 'metrics',
  },
  ai: {
    ru: 'AI-разработчик', en: 'AI developer',
    cv: { ru: 'cv/Atrokhov_Arseniy_AI_Developer_RU.pdf', en: 'cv/Arseni_Atrokhov_AI_Game_Prototyper_EN.pdf' },
    games: ['hot-glass', 'twelve-second-heist', 'block-express', 'lab', 'digit-dash', 'nox'],
    focus: 'agents',
  },
  qa: {
    ru: 'Тестировщик игр и ИИ', en: 'Game and AI QA',
    cv: { ru: 'cv/Atrokhov_Arseniy_QA_RU.pdf', en: 'cv/Arseni_Atrokhov_AI_Game_Prototyper_EN.pdf' },
    games: ['twelve-second-heist', 'digit-dash', 'block-express', 'sticky-blob', 'cube-cutter', 'nox'],
    focus: 'playtest',
  },
  edu: {
    ru: 'Методист курсов программирования', en: 'Coding curriculum designer',
    cv: { ru: 'cv/Atrokhov_Arseniy_Methodist_RU.pdf', en: 'cv/Arseni_Atrokhov_AI_Game_Prototyper_EN.pdf' },
    games: ['nox', 'block-towers', 'twelve-second-heist', 'foggy-woods', 'digit-dash', 'pizza-in-perspective'],
    focus: 'spec',
  },
};

export const COMPANIES = {}; // список компаний не публикуется
