// Content for the 3D market and the list page. Add a game = add one entry.
export const SECTIONS=["New releases", "Puzzle", "Arcade & runners", "Strategy & roguelite", "Stealth, story & physics"];
export const GAMES=[
 {
  "id": "block-express",
  "title": "Block Express: Race the Sunset",
  "section": "New releases",
  "blurb": "Blocky train builder: chop trees, break rocks, craft rails and lay the track before the engine catches up. Endless world, 8 locomotives, two-player mode.",
  "how": "Designed by me, built with AI coding agents (Claude, Codex) from my spec; I playtested and directed every iteration. Endless procedural world in five biomes, depot upgrades and a co-op mode on one keyboard.",
  "orient": "land",
  "play": "games/block-express/",
  "teardown": null,
  "video": "arcade/loops/block-express.mp4",
  "earlier": null,
  "tags": [
   "Co-op",
   "Endless"
  ],
  "cover": "arcade/covers/block-express.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "dig-a-monster",
  "title": "Dig a Monster",
  "section": "New releases",
  "blurb": "Dig up a blocky graveyard at night, stitch a monster from 40 parts and defend the castle from pitchfork villagers.",
  "how": "Designed by me, built with AI coding agents (Claude, Codex) from my spec; I playtested and directed every iteration. Stealth digging by night, crafting and tower defence by day.",
  "orient": "land",
  "play": "games/dig-a-monster/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Crafting",
   "Defence"
  ],
  "cover": "arcade/covers/dig-a-monster.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "twelve-second-heist",
  "title": "12-Second Heist",
  "section": "New releases",
  "blurb": "Time-loop heist puzzle: every 12-second run becomes a copy of you that repeats its moves. 40 vaults, guards, lasers and keys.",
  "how": "Designed by me, built with AI coding agents (Claude, Codex) from my spec; I playtested and directed every iteration. Deterministic replay of every past loop, so the puzzle is solved by a crew of your own echoes.",
  "orient": "land",
  "play": "games/twelve-second-heist/",
  "teardown": null,
  "video": "arcade/loops/twelve-second-heist.mp4",
  "earlier": null,
  "tags": [
   "Time loop",
   "40 levels"
  ],
  "cover": "arcade/covers/twelve-second-heist.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "breaking-storm",
  "title": "Breaking Storm Live",
  "section": "New releases",
  "blurb": "You run the camera at a tiny TV station: keep the reporter, the twister and the flying cows in frame to win viewers.",
  "how": "Designed by me, built with AI coding agents (Claude, Codex) from my spec; I playtested and directed every iteration. The score is literally what your camera sees on air; comic-book art, two-player mode.",
  "orient": "land",
  "play": "games/breaking-storm/",
  "teardown": null,
  "video": "arcade/loops/breaking-storm.mp4",
  "earlier": null,
  "tags": [
   "Camera",
   "2 players"
  ],
  "cover": "arcade/covers/breaking-storm.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "foggy-woods",
  "title": "Foggy Woods: Call the Dog",
  "section": "New releases",
  "blurb": "Mushroom hunting in the fog: call your dog, tell his bark from a mimicking wisp, cook dishes and fill orders.",
  "how": "Designed by me, built with AI coding agents (Claude, Codex) from my spec; I playtested and directed every iteration. Six in-game weeks of seasons, a dog companion that sniffs out truffles and an audio-pattern mimic to see through.",
  "orient": "land",
  "play": "games/foggy-woods/",
  "teardown": null,
  "video": "arcade/loops/foggy-woods.mp4",
  "earlier": null,
  "tags": [
   "Cozy",
   "Seasons"
  ],
  "cover": "arcade/covers/foggy-woods.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "nox",
  "title": "Nox",
  "section": "New releases",
  "blurb": "Light-and-shadow puzzle: move the sun so the shadows of houses and trees build a path home for a scrap of night. 25 yards, 5 chapters.",
  "how": "Designed by me, built with AI coding agents (Claude, Codex) from my spec; I playtested and directed every iteration. New edition of Nochka: Shadow Road, rebuilt with chapters and daily puzzles.",
  "orient": "land",
  "play": "games/nox/",
  "teardown": null,
  "video": null,
  "earlier": {
   "title": "Nochka: Shadow Road",
   "url": "games/nochka/"
  },
  "tags": [
   "Puzzle",
   "RU / EN"
  ],
  "cover": "arcade/covers/nox.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "block-towers",
  "title": "Impossible Delivery: Block Towers",
  "section": "New releases",
  "blurb": "Optical-illusion puzzle: turn an impossible tower until the walkways line up. If it looks connected, it is connected.",
  "how": "Designed by me, built with AI coding agents (Claude, Codex) from my spec; I playtested and directed every iteration. Blocky new edition of Impossible Delivery.",
  "orient": "land",
  "play": "games/block-towers/",
  "teardown": null,
  "video": "arcade/loops/block-towers.mp4",
  "earlier": {
   "title": "Impossible Delivery",
   "url": "games/impossible/"
  },
  "tags": [
   "Illusion",
   "RU / EN"
  ],
  "cover": "arcade/covers/block-towers.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "blot-ink-ghost",
  "title": "Blot: The Ink Ghost",
  "section": "New releases",
  "blurb": "You are a living ink blot haunting a house: chain scares on the night inspectors and stay out of their flashlight beams.",
  "how": "Designed by me, built with AI coding agents (Claude, Codex) from my spec; I playtested and directed every iteration. New edition of Blot with 90 stars to collect.",
  "orient": "land",
  "play": "games/blot-ink-ghost/",
  "teardown": null,
  "video": "arcade/loops/blot-ink-ghost.mp4",
  "earlier": {
   "title": "Blot (first build)",
   "url": "games/blot/"
  },
  "tags": [
   "Stealth"
  ],
  "cover": "arcade/covers/blot-ink-ghost.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "cube-cutter",
  "title": "Cube Cutter: Knife Flip",
  "section": "New releases",
  "blurb": "One-thumb knife toy: every tap flips the blade. Slice through everything and stop before the red studs.",
  "how": "Designed by me, built with AI coding agents (Claude, Codex) from my spec; I playtested and directed every iteration. New edition of Flip & Slice.",
  "orient": "land",
  "play": "games/cube-cutter/",
  "teardown": null,
  "video": "arcade/loops/cube-cutter.mp4",
  "earlier": {
   "title": "Flip & Slice",
   "url": "games/flip-and-slice/"
  },
  "tags": [
   "One thumb"
  ],
  "cover": "arcade/covers/cube-cutter.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "sticky-blob",
  "title": "Sticky Blob Descent",
  "section": "Puzzle",
  "blurb": "Aim sticky jelly blobs, fuse equal numbers, open the floor locks, and the whole board drops one chamber deeper.",
  "how": "Adaptation of Blob Merge 3D from my teardown, rebuilt as a descending chamber puzzle.",
  "orient": "port",
  "play": "games/sticky-blob/",
  "teardown": "teardowns/sticky-blob-descent-reference.html",
  "video": null,
  "earlier": null,
  "tags": [
   "Merge",
   "Physics"
  ],
  "cover": "arcade/covers/sticky-blob.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "late",
  "title": "Late Again!",
  "section": "Puzzle",
  "blurb": "Time-loop puzzle: play one family morning as each member in turn while your earlier takes repeat beside you.",
  "how": "Designed by me, built with AI coding agents (Claude, Codex) from my spec; I playtested and directed every iteration. Images generated for the project, sound synthesized in code.",
  "orient": "land",
  "play": "games/late/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "3D",
   "RU / EN"
  ],
  "cover": "arcade/covers/late.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "pizza-in-perspective",
  "title": "Pizza in Perspective",
  "section": "Puzzle",
  "blurb": "Hand-drawn perspective puzzle: line two roofs up on screen, then walk across a bridge that exists only from your viewpoint.",
  "how": "Designed by me, built with AI coding agents (Claude, Codex) from my spec; I playtested and directed every iteration.",
  "orient": "land",
  "play": "games/pizza-in-perspective/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Perspective"
  ],
  "cover": "arcade/covers/pizza-in-perspective.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "cut-and-waddle",
  "title": "Cut & Waddle",
  "section": "Puzzle",
  "blurb": "Rope-cutting physics puzzle: get every penguin chick out of the frozen harbour. 60 classic rooms, 30 rescue rooms, a VS race.",
  "how": "Co-created with a teammate: we designed it together and built it with AI coding agents; I directed, playtested and tuned it.",
  "orient": "land",
  "play": "games/cut-and-waddle/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Physics",
   "90 rooms"
  ],
  "cover": "arcade/covers/cut-and-waddle.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "sugar-siege",
  "title": "Sugar Siege",
  "section": "Arcade & runners",
  "blurb": "3D runner: grow a jelly worm, carry TNT to a candy castle gate, then fund and rebuild a city behind it.",
  "how": "Adaptation: I wrote a teardown of Gummy Worm Go!, then a design spec of what to keep, change and add. AI agents wrote the code; I playtested and directed.",
  "orient": "port",
  "play": "games/sugar-siege/",
  "teardown": "teardowns/sugar-siege-reference.html",
  "video": null,
  "earlier": null,
  "tags": [
   "3D runner"
  ],
  "cover": "arcade/covers/sugar-siege.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "digit-dash",
  "title": "Digit Dash",
  "section": "Arcade & runners",
  "blurb": "3D number runner: swallow smaller numbers, avoid bigger ones, ram the wall staircase for cash. 40 authored layouts plus endless remixes.",
  "how": "Adaptation of Number Master from my teardown. Route bots play all 40 layouts to check every one is beatable.",
  "orient": "port",
  "play": "games/digit-dash/",
  "teardown": "teardowns/digit-dash-reference.html",
  "video": null,
  "earlier": null,
  "tags": [
   "3D runner",
   "40 levels"
  ],
  "cover": "arcade/covers/digit-dash.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "mishmash-run",
  "title": "Mishmash Run",
  "section": "Arcade & runners",
  "blurb": "Crowd runner into a merge auto-battler: steer hybrid creatures through gates, fuse twins on a 5×3 board, fight bosses.",
  "how": "Adaptation of Brainrot Run: Merge Battle from my teardown; a greedy-merge bot checks the balance.",
  "orient": "port",
  "play": "games/mishmash-run/",
  "teardown": "teardowns/mishmash-run-reference.html",
  "video": null,
  "earlier": null,
  "tags": [
   "Runner",
   "Merge"
  ],
  "cover": "arcade/covers/mishmash-run.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "crater-crew",
  "title": "Crater Crew",
  "section": "Arcade & runners",
  "blurb": "Merge drill-bots, drop the whole crew into a moon crater and build a night colony from what they dig up.",
  "how": "Co-created with a teammate: we designed it together and built it with AI coding agents; I directed, playtested and tuned it. Merge board, one-thumb steering through portals and hazards, and a voxel colony meta-map.",
  "orient": "port",
  "play": "games/crater-crew/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Merge",
   "Dig"
  ],
  "cover": "arcade/covers/crater-crew.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "choco-curl",
  "title": "Choco Curl",
  "section": "Arcade & runners",
  "blurb": "Hold to scrape a chocolate curl, let it roll through wafer walls, then launch it up the layer cake.",
  "how": "Co-created with a teammate: we designed it together and built it with AI coding agents; I directed, playtested and tuned it. One-button runner: the curl grows while you hold and becomes the projectile when you let go.",
  "orient": "land",
  "play": "games/choco-curl/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "3D runner",
   "One thumb"
  ],
  "cover": "arcade/covers/choco-curl.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "serpent-clash",
  "title": "Serpent Clash",
  "section": "Arcade & runners",
  "blurb": "Grow a serpent through safe food and risky body bites, then face the boss when the 80-second hunt ends. Twelve bosses.",
  "how": "Co-created with a teammate: we designed it together and built it with AI coding agents; I directed, playtested and tuned it.",
  "orient": "port",
  "play": "games/serpent-clash/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Arcade",
   "12 bosses"
  ],
  "cover": "arcade/covers/serpent-clash.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "deep-contract",
  "title": "Deep Contract",
  "section": "Strategy & roguelite",
  "blurb": "Mining management and tower defence roguelite: mine by day, defend the platform at night, choose when to evacuate.",
  "how": "Adaptation of Drill Core (PC) from my teardown, rebuilt for phones. Own repository with design notes.",
  "orient": "land",
  "play": "https://condrusarsen.github.io/deep-contract/",
  "teardown": "teardowns/drill-core.html",
  "video": null,
  "earlier": null,
  "tags": [
   "Roguelite",
   "Tower defence"
  ],
  "cover": "arcade/covers/deep-contract.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "brambleforge",
  "title": "Brambleforge",
  "section": "Strategy & roguelite",
  "blurb": "Merge auto-battler with spinning forest guardians, a 13-step tutorial and a camp meta-game between fights.",
  "how": "Adaptation of Spinner Merge from my teardown; 120 bot progression runs to battle 51 tune the curve.",
  "orient": "port",
  "play": "games/brambleforge/",
  "teardown": "teardowns/brambleforge-reference.html",
  "video": null,
  "earlier": null,
  "tags": [
   "Merge",
   "Auto-battler"
  ],
  "cover": "arcade/covers/brambleforge.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "nederus",
  "title": "I Don't Fight",
  "section": "Stealth, story & physics",
  "blurb": "Physics brawler where you never punch: slow time, swap the speeds of flying things and let the thugs knock themselves out.",
  "how": "Designed by me, built with AI coding agents (Claude, Codex) from my spec; I playtested and directed every iteration.",
  "orient": "land",
  "play": "games/nederus/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Physics",
   "3D"
  ],
  "cover": "arcade/covers/nederus.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "dead-air",
  "title": "Dead Air: Night Shift",
  "section": "Stealth, story & physics",
  "blurb": "Two-character platformer for desktop: eight rooms, one player with a helper or two players on one keyboard.",
  "how": "Designed by me, built with AI coding agents (Claude, Codex) from my spec; I playtested and directed every iteration.",
  "orient": "port",
  "play": "games/dead-air/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Co-op",
   "Platformer"
  ],
  "cover": "arcade/covers/dead-air.jpg",
  "platforms": "Desktop",
  "by": "me"
 },
 {
  "id": "hot-glass",
  "title": "Hot Glass",
  "section": "Stealth, story & physics",
  "blurb": "A glassblower's day: blow, spin and reheat a physically simulated glass bubble to match five orders.",
  "how": "Designed by me, built with AI coding agents (Claude, Codex) from my spec; I playtested and directed every iteration. WebGL2; all art and sound generated in code, no third-party assets.",
  "orient": "port",
  "play": "games/hot-glass/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Simulation",
   "WebGL2"
  ],
  "cover": "arcade/covers/hot-glass.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "silk-until-dawn",
  "title": "Silk Until Dawn",
  "section": "Stealth, story & physics",
  "blurb": "One night as a garden spider: string silk with Verlet physics, catch moths at the lantern, eat before dawn.",
  "how": "Designed by me, built with AI coding agents (Claude, Codex) from my spec; I playtested and directed every iteration. Procedural art and synthesized audio.",
  "orient": "port",
  "play": "games/silk-until-dawn/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Physics"
  ],
  "cover": "arcade/covers/silk-until-dawn.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "lab",
  "title": "Life Lab",
  "section": "Stealth, story & physics",
  "blurb": "Character-animation sandbox: tap the ground and the felt courier walks there.",
  "how": "Designed by me, built with AI coding agents (Claude, Codex) from my spec; I playtested and directed every iteration.",
  "orient": "land",
  "play": "games/lab/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Tech demo"
  ],
  "cover": "arcade/covers/lab.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 }
];
export const PROJECTS=[
 {
  "id": "soap-cutting",
  "zone": "Roblox",
  "title": "SoapCutting / +1 Knife Size Every Cut",
  "blurb": "My own published Roblox pet project: knife throw, soap mining, foam-wave escape and raft progression. A new cutting and onboarding redesign is in progress.",
  "how": "Initiated and built with AI coding tools. My work: game loop, progression, UI, implementation direction, scripts and playtesting. The published build and the new redesign are separate stages.",
  "links": [
   [
    "Play on Roblox",
    "https://www.roblox.com/games/102709455340707"
   ],
   [
    "Development case",
    "https://github.com/CondrusArsen/CondrusArsen/tree/main/projects/soap-cutting"
   ]
  ],
  "gallery": []
 },
 {
  "id": "zombie-lake",
  "zone": "Roblox",
  "title": "Fish & Survive: Zombie Lake",
  "blurb": "Ongoing collaborative Roblox survival game: fishing by day, zombie defence at night, classes and progression; separate lobby and match places.",
  "how": "Co-developed with a partner from scratch with AI coding agents: ideas came from my partner; I turned them into hypotheses and prototypes, built them with AI, redesigned the UI, fixed bugs, set up monetization and controlled every mechanic. Source remains private.",
  "links": [
   [
    "View on Roblox",
    "https://www.roblox.com/games/134519178428493"
   ]
  ],
  "gallery": []
 },
 {
  "id": "ai-agent-demo",
  "zone": "Tools",
  "title": "AI Agent Demo",
  "blurb": "Locally run Telegram agent demo: catalogue validation, tool calling, knowledge-base search and order capture.",
  "how": "AI-assisted development under my direction. Uses a demo CSV catalogue and JSON CRM; instructions and mocked logic tests are in the repository. Runs on my computer while the process is active.",
  "links": [
   [
    "Code and setup",
    "https://github.com/CondrusArsen/ai-agent-demo"
   ]
  ],
  "gallery": []
 },
 {
  "id": "arcane",
  "zone": "Roblox",
  "title": "Arcane Orchard RPG",
  "blurb": "Co-op Roblox magic RPG: 7 spells, server-authoritative shop and economy, data-driven enemy AI, Rojo + CI toolchain.",
  "how": "AI-assisted refactor under my direction; the NPC system is my hand-written code.",
  "img": "arcane",
  "video": "arcade/loops/arcane.mp4",
  "links": [
   [
    "Code on GitHub",
    "https://github.com/CondrusArsen/arcane-orchard-rpg"
   ]
  ],
  "gallery": [
   {
    "src": "arcade/proj/g/arcane/00.mp4",
    "cap": "Co-op gameplay",
    "type": "video"
   },
   {
    "src": "arcade/proj/g/arcane/01.jpg",
    "cap": "World overview",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/arcane/02.jpg",
    "cap": "Skills UI",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/arcane/03.jpg",
    "cap": "Server-authoritative shop",
    "type": "img"
   }
  ]
 },
 {
  "id": "feature-pack",
  "zone": "Roblox",
  "title": "Roblox Feature Pack",
  "blurb": "Roblox fundamentals test: pressure plate, GUI clicker with saves, kill parts and checkpoints, tweening. Strict Luau, unit tests, CI.",
  "how": "The original 2025 submission is Luau I wrote by hand in Studio (tag original-2025); later refactored with AI.",
  "img": "feature-pack",
  "video": "arcade/loops/feature-pack.mp4",
  "links": [
   [
    "Code on GitHub",
    "https://github.com/CondrusArsen/roblox-feature-pack"
   ],
   [
    "Hand-written original",
    "https://github.com/CondrusArsen/roblox-feature-pack/tree/original-2025"
   ]
  ],
  "gallery": [
   {
    "src": "arcade/proj/g/feature-pack/00.jpg",
    "cap": "Overview",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/feature-pack/01.mp4",
    "cap": "Task 1: pressure plate",
    "type": "video"
   },
   {
    "src": "arcade/proj/g/feature-pack/02.mp4",
    "cap": "Task 2: GUI clicker with saves",
    "type": "video"
   },
   {
    "src": "arcade/proj/g/feature-pack/03.mp4",
    "cap": "Task 3: kill parts and checkpoints",
    "type": "video"
   },
   {
    "src": "arcade/proj/g/feature-pack/04.mp4",
    "cap": "Task 4: tweening",
    "type": "video"
   }
  ]
 },
 {
  "id": "match3",
  "zone": "Game design",
  "title": "Match-3 Design Case Study",
  "blurb": "Three design documents for a casual F2P match-3: the first 200 levels of two hit games compared, a 2×2 ten-layer obstacle with booster rules, and a collection event concept.",
  "how": "Analysis and design by me; visuals explored with AI. Documents in Russian.",
  "img": "match3",
  "orient": "port",
  "links": [
   [
    "Case study on GitHub",
    "https://github.com/CondrusArsen/match3-game-design-case-study"
   ]
  ],
  "gallery": [
   {
    "src": "arcade/proj/g/match3/00.jpg",
    "cap": "Early game: Royal Match vs Homescapes · page 1/8",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/match3/01.jpg",
    "cap": "Early game: Royal Match vs Homescapes · page 2/8",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/match3/02.jpg",
    "cap": "Early game: Royal Match vs Homescapes · page 3/8",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/match3/03.jpg",
    "cap": "Early game: Royal Match vs Homescapes · page 4/8",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/match3/04.jpg",
    "cap": "Early game: Royal Match vs Homescapes · page 5/8",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/match3/05.jpg",
    "cap": "Early game: Royal Match vs Homescapes · page 6/8",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/match3/06.jpg",
    "cap": "Early game: Royal Match vs Homescapes · page 7/8",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/match3/07.jpg",
    "cap": "Early game: Royal Match vs Homescapes · page 8/8",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/match3/08.jpg",
    "cap": "2×2 ten-layer element · page 1/3",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/match3/09.jpg",
    "cap": "2×2 ten-layer element · page 2/3",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/match3/10.jpg",
    "cap": "2×2 ten-layer element · page 3/3",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/match3/11.jpg",
    "cap": "Collection event: Atmospheric Evenings · page 1/4",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/match3/12.jpg",
    "cap": "Collection event: Atmospheric Evenings · page 2/4",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/match3/13.jpg",
    "cap": "Collection event: Atmospheric Evenings · page 3/4",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/match3/14.jpg",
    "cap": "Collection event: Atmospheric Evenings · page 4/4",
    "type": "img"
   }
  ]
 },
 {
  "id": "blackjack",
  "zone": "UI/UX",
  "title": "Blackjack Mobile Game UI",
  "blurb": "Small freelance order: full Figma screen flow for a casino-style mobile mini-game, from menu to coin shop.",
  "how": "Designed by hand in Figma.",
  "img": "blackjack",
  "orient": "port",
  "links": [
   [
    "Screens on GitHub",
    "https://github.com/CondrusArsen/blackjack-mobile-game-ui"
   ]
  ],
  "gallery": [
   {
    "src": "arcade/proj/g/blackjack/00.jpg",
    "cap": "Main menu",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/blackjack/01.jpg",
    "cap": "Level 1 table",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/blackjack/02.jpg",
    "cap": "Win screen",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/blackjack/03.jpg",
    "cap": "Coin shop",
    "type": "img"
   }
  ]
 },
 {
  "id": "amongus",
  "zone": "UI/UX",
  "title": "Among Us Story Quiz UI",
  "blurb": "Small freelance order: mobile fan-quiz UI with level progression, lives, feedback screens and a shop.",
  "how": "Designed by hand in Figma.",
  "img": "amongus",
  "orient": "port",
  "links": [
   [
    "Screens on GitHub",
    "https://github.com/CondrusArsen/among-us-story-mobile-quiz-ui"
   ]
  ],
  "gallery": [
   {
    "src": "arcade/proj/g/amongus/00.jpg",
    "cap": "Main screen",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/amongus/01.jpg",
    "cap": "Question",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/amongus/02.jpg",
    "cap": "Correct answer",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/amongus/03.jpg",
    "cap": "Shop",
    "type": "img"
   }
  ]
 },
 {
  "id": "school-bot",
  "zone": "Tools",
  "title": "School Journal Bot",
  "blurb": "Telegram bot for class teachers: classes, students, grades by voice or text, reports and Excel export. Python, aiogram, SQLite.",
  "how": "Built with AI for my own teaching work.",
  "img": null,
  "links": [
   [
    "Code on GitHub",
    "https://github.com/CondrusArsen/school-journal-bot"
   ]
  ],
  "gallery": []
 },
 {
  "id": "movies",
  "zone": "Tools",
  "title": "Mini Movie Journal",
  "blurb": "Personal film and series catalog: search, genre filters, sorting, details pages and a saved light/dark theme. Vanilla JS.",
  "how": "Learning project, polished with AI.",
  "img": "movies",
  "links": [],
  "gallery": [
   {
    "src": "arcade/proj/g/movies/00.jpg",
    "cap": "Home",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/movies/01.jpg",
    "cap": "Catalog with filters",
    "type": "img"
   },
   {
    "src": "arcade/proj/g/movies/02.jpg",
    "cap": "Details page",
    "type": "img"
   }
  ],
  "app": "apps/movies/"
 }
];
export const TEARDOWNS=[{"id": "99-nights-in-the-forest", "cat": "Roblox", "title": "99 Nights in the Forest", "sub": "The survival leader of its genre and one of Roblox's biggest hits (28.9B visits, ~293K online). A co-op survival-craft with a 'based on a true story' hook: four children went missing and you have 99 nights to unravel ", "url": "teardowns/roblox/99-nights-in-the-forest.html", "thumb": "arcade/td/99-nights-in-the-forest.jpg"}, {"id": "doors", "cat": "Roblox", "title": "DOORS", "sub": "A co-op horror walker — the genre benchmark on Roblox (7.58B visits). The loop: advance door by door through a procedural hotel, search rooms (gold, keys, items) and react to monsters — hide in a closet / under a bed, ru", "url": "teardowns/roblox/doors.html", "thumb": "arcade/td/doors.jpg"}, {"id": "dead-rails", "cat": "Roblox", "title": "Dead Rails", "sub": "Co-op survival on rails: stoke the steam engine and get as far as you can across the zombie Wild West. A party starts at a train station; players loot western towns for gold ($50 a bar) and items, sell them, buy coal and", "url": "teardowns/roblox/dead-rails.html", "thumb": "arcade/td/dead-rails.jpg"}, {"id": "catch-a-brainrot", "cat": "Roblox", "title": "Catch a Brainrot", "sub": "An open-world creature-collection RPG: choose a starter at the Rot Lab, explore World One, enter turn-based battles, lower a wild brainrot's HP and throw a Rotbox with a visible catch chance. Captured creatures fill Team", "url": "teardowns/roblox/catch-a-brainrot.html", "thumb": "arcade/td/catch-a-brainrot.jpg"}, {"id": "anime-card-farm", "cat": "Roblox", "title": "Anime Card Farm", "sub": "An anime-card gacha collector wearing a cozy \"card factory\" mask. You buy packs off a conveyor, wait out a timer, open a card, place it on your plot where it drips $/sec, then sell the box and buy a better pack. Undernea", "url": "teardowns/roblox/anime-card-farm.html", "thumb": "arcade/td/anime-card-farm.jpg"}, {"id": "natural-disaster-survival", "cat": "Roblox", "title": "Natural Disaster Survival", "sub": "A Roblox legend and the benchmark round-based survival game: built in 2008 and still live (4.4B visits, updated in 2026). One rule: every round is a random map and a random disaster. You are teleported onto an arena, the", "url": "teardowns/roblox/natural-disaster-survival.html", "thumb": "arcade/td/natural-disaster-survival.jpg"}, {"id": "creatures-of-sonaria", "cat": "Roblox", "title": "Creatures of Sonaria", "sub": "A huge creature-survival MMO live since 2020 (2.16B visits, ~36K online). You play as a creature (kaiju/beast): pick a starter, customize its coat and survive by managing stats — Health / Stamina / Food / Water / Oxygen ", "url": "teardowns/roblox/creatures-of-sonaria.html", "thumb": "arcade/td/creatures-of-sonaria.jpg"}, {"id": "final-swarm-skills", "cat": "Roblox", "title": "Final Swarm", "sub": "A survivors-roguelite (bullet-heaven) on Roblox: stand in the crowd, auto-fire, survive escalating waves and level up mid-run. Enter a world, mow down hundreds of enemies, each kill drops XP -> level-up with a 1-of-3 pic", "url": "teardowns/roblox/final-swarm-skills.html", "thumb": "arcade/td/final-swarm-skills.jpg"}, {"id": "those-who-remain", "cat": "Roblox", "title": "Those Who Remain", "sub": "Co-op round survival against waves of the infected: shoot to survive, and survive to earn what you survive with next. Up to 8 players per server hold off escalating infected waves on maps (Ranch / District / Skyscraper).", "url": "teardowns/roblox/those-who-remain.html", "thumb": "arcade/td/those-who-remain.jpg"}, {"id": "riot-city-prison-escape", "cat": "Roblox", "title": "Riot City Prison Escape", "sub": "A two-sided crime sandbox: the prisoner escapes prison, robs houses and the bank, works toward 30+ vehicles and 18 guns, tunes vehicles, and evades pursuit; the police role hunts criminals and interrupts robberies. The c", "url": "teardowns/roblox/riot-city-prison-escape.html", "thumb": "arcade/td/riot-city-prison-escape.jpg"}, {"id": "airport-tycoon", "cat": "Roblox", "title": "Airport Tycoon", "sub": "The first 52 minutes of a fast-rising tycoon: purchase order, prices, upgrade tree, rebirth, HUD and feedback for every interaction, plus what to take into development.", "url": "teardowns/roblox/airport-tycoon.html", "thumb": "arcade/td/airport-tycoon.jpg"}, {"id": "mega-mansion-tycoon", "cat": "Roblox", "title": "Mega Mansion Tycoon", "sub": "The first 24 minutes of a 1.4B-visit tycoon: player path, exact purchase order, economy, vehicles, retention, menus and an implementation spec.", "url": "teardowns/roblox/mega-mansion-tycoon.html", "thumb": "arcade/td/mega-mansion-tycoon.jpg"}, {"id": "garden-cleaner-evolution", "cat": "Roblox", "title": "Garden Cleaner Evolution", "sub": "A leaf-sweeping cleaner with progression through tool evolution. You collect leaves (by clicking leaves), dump them at the Sell Bin for cash, clear each area to 100% — and earn a key + reward and the next, bigger area (E", "url": "teardowns/roblox/garden-cleaner-evolution.html", "thumb": "arcade/td/garden-cleaner-evolution.jpg"}, {"id": "speed-monkey-escape", "cat": "Roblox", "title": "Monkey Escape", "sub": "An incremental runner in the “+1 speed per step” mold. The active loop is clearing obby stages for wins (Wins) and levels; speed (WalkSpeed) meanwhile builds mostly passively — treadmills accelerate it on their own and e", "url": "teardowns/roblox/speed-monkey-escape.html", "thumb": "arcade/td/speed-monkey-escape.jpg"}, {"id": "backrooms", "cat": "Roblox", "title": "Backrooms", "sub": "The game is branded as the Backrooms (liminal horror — yellow halls, monsters), but mechanically it is an RNG collector / progression shooter. The loop, straight from its own update log: 'survive, explore, escape the lev", "url": "teardowns/roblox/backrooms.html", "thumb": "arcade/td/backrooms.jpg"}, {"id": "speed-keyboard-escape", "cat": "Roblox", "title": "+1 Speed Keyboard Escape", "sub": "A satisfaction-driven incremental runner: you sprint across a world built from giant candy-and-chocolate keyboard keys, and every step adds +1 to your speed. Speed is the single master stat — the higher it is, the faster", "url": "teardowns/roblox/speed-keyboard-escape.html", "thumb": "arcade/td/speed-keyboard-escape.jpg"}, {"id": "survive-zombie-arena", "cat": "Roblox", "title": "Survive Zombie Arena", "sub": "A co-op wave-survival arena: up to 25 players drop from a spaceship onto one shared arena, fight escalating waves of zombies, and between waves spend earned Credits on weapons, upgrades and defensive builds. This is the ", "url": "teardowns/roblox/survive-zombie-arena.html", "thumb": "arcade/td/survive-zombie-arena.jpg"}, {"id": "drill-core", "cat": "Reference games", "title": "Drill Core", "sub": "A mining platform that faces two ways. By day you spend worker time and worker lives digging down for coal, iron and swarmlit; by night the same platform becomes a turret-lined bottleneck against a swarm coming down the ", "url": "teardowns/drill-core.html", "thumb": "arcade/td/drill-core.jpg"}, {"id": "shogun-showdown", "cat": "Reference games", "title": "Shogun Showdown", "sub": "A turn-based roguelite fought on a single row of cells. Moving, turning around, waiting and loading an attack tile into a queue each cost one turn, and enemies announce their next action in the same tile language. The de", "url": "teardowns/shogun-showdown.html", "thumb": "arcade/td/shogun-showdown.jpg"}, {"id": "sugar-siege-reference", "cat": "Reference games", "title": "Gummy Worm Go!", "sub": "A soft body becomes a hard-earned route into a candy city.", "url": "teardowns/sugar-siege-reference.html", "thumb": "arcade/td/sugar-siege-reference.jpg"}, {"id": "mishmash-run-reference", "cat": "Reference games", "title": "Brainrot Run: Merge Battle", "sub": "A ten-second crowd run decides how many free Tier-1 brawlers arrive at a 5×3 board. The game is what happens next: compressing that crowd into fewer, stronger meme units before one tap on FIGHT, then spending the reward ", "url": "teardowns/mishmash-run-reference.html", "thumb": "arcade/td/mishmash-run-reference.jpg"}, {"id": "digit-dash-reference", "cat": "Reference games", "title": "Number Master: Run and merge", "sub": "You are the number. Everything on the road is a number too — blue if you can swallow it, red if it can swallow you — and every swallow, every gate and every upgrade moves that line.", "url": "teardowns/digit-dash-reference.html", "thumb": "arcade/td/digit-dash-reference.jpg"}, {"id": "sticky-blob-descent-reference", "cat": "Reference games", "title": "Blob Merge 3D", "sub": "Every shot leaves a sticky body behind. You aim numbered jelly blobs from a fixed launcher, they cling where they land, equal neighbours fuse into double value — and the number you build is the key to the chamber floor.", "url": "teardowns/sticky-blob-descent-reference.html", "thumb": "arcade/td/sticky-blob-descent-reference.jpg"}, {"id": "brambleforge-reference", "cat": "Reference games", "title": "Spinner Merge", "sub": "A merge board that is also a team sheet. The player buys cheap spinners at a price that climbs ×1.5 with every tap, fuses identical pairs into fewer, stronger tops on a 5×3 grid, then presses FIGHT and watches physics de", "url": "teardowns/brambleforge-reference.html", "thumb": "arcade/td/brambleforge-reference.jpg"}, {"id": "apex-run-highway-race", "cat": "Action & shooters", "title": "Apex Run: Highway Race", "sub": "An observed, text-first reconstruction of the playable loop and its connected systems.", "url": "teardowns/web/apex-run-highway-race.html", "thumb": "arcade/td/apex-run-highway-race.jpg"}, {"id": "car-soccer", "cat": "Action & shooters", "title": "Car Soccer", "sub": "A browser-native car-ball physics toy that wins through immediate freeplay, then branches into ranked bot challenges, car handling presets, training maps, deep settings, and a creator-funded arena-ad marketplace.", "url": "teardowns/web/car-soccer.html", "thumb": "arcade/td/car-soccer.jpg"}, {"id": "claude-of-tanks", "cat": "Action & shooters", "title": "Claude of Tanks", "sub": "A feature-rich browser armored-combat simulator that pairs a massive vehicle library with unusually explicit ballistic, armor, module and crew feedback. Its differentiator is not merely “tanks in a browser”; it is a lear", "url": "teardowns/web/claude-of-tanks.html", "thumb": "arcade/td/claude-of-tanks.jpg"}, {"id": "coro-solto-treta-suprema", "cat": "Action & shooters", "title": "CORO SOLTO: Treta Suprema", "sub": "A zero-install Counter-Strike-shaped arena FPS that replaces military seriousness with Brazilian faction satire, a huge character roster, loud local flavor, and unusually explicit creator infrastructure.", "url": "teardowns/web/coro-solto-treta-suprema.html", "thumb": "arcade/td/coro-solto-treta-suprema.jpg"}, {"id": "mecha-royale", "cat": "Action & shooters", "title": "Mecha Royale", "sub": "A browser battle royale where the durable body is a configurable mech, the vulnerable second life is its pilot, and the social promise is several friends operating one war machine.", "url": "teardowns/web/mecha-royale.html", "thumb": "arcade/td/mecha-royale.jpg"}, {"id": "mini-racer", "cat": "Action & shooters", "title": "Mini Racer", "sub": "A Reddit-native, top-down time-attack racer that turns a few seconds of driving into a precise competitive conversation: beat the medal, beat your ghost, move up the board, challenge another player, retry.", "url": "teardowns/web/mini-racer.html", "thumb": "arcade/td/mini-racer.jpg"}, {"id": "neon-mayhem", "cat": "Action & shooters", "title": "Neon Mayhem", "sub": "A compact 1980s crime-sandbox fantasy whose strongest trick is not scale alone, but the way one readable city supports driving, police heat, jobs, races, aviation, failure, recovery and persistent progress without leavin", "url": "teardowns/web/neon-mayhem.html", "thumb": "arcade/td/neon-mayhem.jpg"}, {"id": "ringbreaker", "cat": "Action & shooters", "title": "Ringbreaker", "sub": "A compact survival-action game built around one charged dash: use impact physics and loose balls to break concentric rings before they collapse inward.", "url": "teardowns/web/ringbreaker.html", "thumb": "arcade/td/ringbreaker.jpg"}, {"id": "wind-and-tanks", "cat": "Action & shooters", "title": "Wind & Tanks", "sub": "A browser artillery sandbox with an excellent “read the wind, commit the shot, watch the terrain change” core—and a beta reliability failure that prevents the recorded CPU match from reaching its promised payoff.", "url": "teardowns/web/wind-and-tanks.html", "thumb": "arcade/td/wind-and-tanks.jpg"}, {"id": "afterhours", "cat": "Action & shooters", "title": "AFTERHOURS", "sub": "An observed, text-first reconstruction of the playable loop and its connected systems.", "url": "teardowns/web/afterhours.html", "thumb": "arcade/td/afterhours.jpg"}, {"id": "ashfall-sector", "cat": "Strategy & sim", "title": "Ashfall Sector", "sub": "A compact browser RTS with a second identity: the same economy, fog-of-war and counter system can be operated by humans or exposed to AI agents, while public match records turn each battle into inspectable evaluation dat", "url": "teardowns/web/ashfall-sector.html", "thumb": "arcade/td/ashfall-sector.jpg"}, {"id": "divinestead", "cat": "Strategy & sim", "title": "Divinestead", "sub": "A chill, day-based incremental strategy game that turns an Age-of-Mythology-style settlement into a readable chain of adjacent buildings, passive income, job assignments, automatic expeditions, offerings, and permanent b", "url": "teardowns/web/divinestead.html", "thumb": "arcade/td/divinestead.jpg"}, {"id": "eurasia-hauler-crossroads-trucking", "cat": "Strategy & sim", "title": "Eurasia Hauler: Crossroads Trucking", "sub": "A map-first logistics tycoon where profitability depends on chaining loaded and empty legs, truck class, fuel, tolls, deadlines, wear, depots, financing, and simulated time.", "url": "teardowns/web/eurasia-hauler-crossroads-trucking.html", "thumb": "arcade/td/eurasia-hauler-crossroads-trucking.jpg"}, {"id": "grid-town", "cat": "Strategy & sim", "title": "Grid Town", "sub": "A real-time power-grid strategy simulation where generation timing, spatial reach, operating economics, town growth, reliability, and pollution all compete on the same map.", "url": "teardowns/web/grid-town.html", "thumb": "arcade/td/grid-town.jpg"}, {"id": "ringhold", "cat": "Strategy & sim", "title": "Ringhold", "sub": "A compact node-control RTS where every line is both a supply chain and an invasion route. The build is strategically legible, unusually complete for a browser release, and held back chiefly by a first-minute interaction ", "url": "teardowns/web/ringhold.html", "thumb": "arcade/td/ringhold.jpg"}, {"id": "mini-moto", "cat": "Strategy & sim", "title": "Mini Moto", "sub": "A miniature motocross management sandbox whose best trick is changing the player’s role without changing the world: watch eight autonomous riders, tune their behavior, shape the circuit, follow a favorite, then seize the", "url": "teardowns/web/mini-moto.html", "thumb": "arcade/td/mini-moto.jpg"}, {"id": "for-the-fame", "cat": "Strategy & sim", "title": "For The Fame", "sub": "A preparation-first autobattler: the player constructs a 3×3 item machine, then reads the automated fight as a test of placement, timing, and synergy.", "url": "teardowns/web/for-the-fame.html", "thumb": "arcade/td/for-the-fame.jpg"}, {"id": "ribat", "cat": "Strategy & sim", "title": "Ribat", "sub": "A reconstruction-grade analysis of a pre-alpha browser MMO that compresses character building, equipment mastery, territorial politics, and material risk into a click-driven isometric world.", "url": "teardowns/web/ribat.html", "thumb": "arcade/td/ribat.jpg"}, {"id": "atom-by-atom", "cat": "Puzzle & word", "title": "Atom By Atom", "sub": "An observed, text-first reconstruction of the playable loop and its connected systems.", "url": "teardowns/web/atom-by-atom.html", "thumb": "arcade/td/atom-by-atom.jpg"}, {"id": "block-burner", "cat": "Puzzle & word", "title": "Block Burner", "sub": "A browser-first competitive stacker with unusually legible tactical pressure—and a first-session teaching gap around matching, attacks and powerup causality.", "url": "teardowns/web/block-burner.html", "thumb": "arcade/td/block-burner.jpg"}, {"id": "endless-barkery", "cat": "Puzzle & word", "title": "Endless Barkery", "sub": "A one-minute polyomino score attack in which spatial efficiency is complicated by valuable regions, penalty cells, rotation, and a limited piece swap.", "url": "teardowns/web/endless-barkery.html", "thumb": "arcade/td/endless-barkery.jpg"}, {"id": "enprise-gg", "cat": "Puzzle & word", "title": "Enprise.gg", "sub": "A chess-puzzle roguelike where every capture steals a movement rule, every move changes the next move-set, and losing becomes a legible lesson rather than a dead end.", "url": "teardowns/web/enprise-gg.html", "thumb": "arcade/td/enprise-gg.jpg"}, {"id": "expandagram", "cat": "Puzzle & word", "title": "Expandagram", "sub": "A one-minute word hunt built around ordered-letter constraints—remarkably teachable, instantly replayable, and one dictionary dispute away from losing trust.", "url": "teardowns/web/expandagram.html", "thumb": "arcade/td/expandagram.jpg"}, {"id": "induction", "cat": "Puzzle & word", "title": "Induction", "sub": "An elegant Black Box deduction system wrapped in a tactile Victorian notebook—rich enough for long-term mastery, but currently asking a first-time player to learn the entire instrument before hearing a clean note.", "url": "teardowns/web/induction.html", "thumb": "arcade/td/induction.jpg"}, {"id": "noomo", "cat": "Puzzle & word", "title": "Noomo", "sub": "A minimalist reverse-prediction word game: give a language model a prompt, then infer the ten continuations it produced from lengths, prefixes, and your own model of language.", "url": "teardowns/web/noomo.html", "thumb": "arcade/td/noomo.jpg"}, {"id": "save-the-toys", "cat": "Puzzle & word", "title": "Save The Toys", "sub": "A portrait-first rescue puzzler where drag-matching three identical toys turns a descending shelf into a deadline—and every short run feeds a toy-castle construction meta.", "url": "teardowns/web/save-the-toys.html", "thumb": "arcade/td/save-the-toys.jpg"}, {"id": "the-urinal-game", "cat": "Puzzle & word", "title": "The Urinal Game", "sub": "A 36-scenario social-choice quiz where one click selects a urinal, immediate poll bars reveal what other players chose, a punchline interprets the decision, and the full pattern resolves into a shareable behavioural arch", "url": "teardowns/web/the-urinal-game.html", "thumb": "arcade/td/the-urinal-game.jpg"}, {"id": "read-the-terms", "cat": "Puzzle & word", "title": "Read the Terms", "sub": "A hostile Terms of Service document disguised as a Windows XP installer: scrolling is policed, comprehension is tested, and the boring legal text becomes the obstacle course.", "url": "teardowns/web/read-the-terms.html", "thumb": "arcade/td/read-the-terms.jpg"}, {"id": "90to90", "cat": "Idle & casual", "title": "90to90", "sub": "A habit contract turns one honest daily check-in into a visible shield layer—then converts that earned identity into power inside a compact wave-survival arena.", "url": "teardowns/web/90to90.html", "thumb": "arcade/td/90to90.jpg"}, {"id": "breakaway", "cat": "Idle & casual", "title": "BREAKAWAY", "sub": "A cycling incremental that turns familiar idle numbers into a moving road: manual pedalling bootstraps automation, training cycles reset short-term gains for multipliers, and the rider visibly advances through terrain.", "url": "teardowns/web/breakaway.html", "thumb": "arcade/td/breakaway.jpg"}, {"id": "what-a-wish", "cat": "Idle & casual", "title": "What A Wish", "sub": "An active incremental game where stamina-limited bubble popping earns Faith, Faith expands a constellation of upgrades, and a parallel wish list tries to turn optimisation into human-scale generosity.", "url": "teardowns/web/what-a-wish.html", "thumb": "arcade/td/what-a-wish.jpg"}, {"id": "paperroute", "cat": "Idle & casual", "title": "PaperRoute", "sub": "An auto-forward newspaper-delivery score run that combines left/right targeting, sprint/brake timing, route reading, streaks, hazards, lives, subscriber retention, and a seven-day campaign.", "url": "teardowns/web/paperroute.html", "thumb": "arcade/td/paperroute.jpg"}, {"id": "falcon-hunt", "cat": "Idle & casual", "title": "Falcon Hunt", "sub": "A forty-second side-scrolling hunt that turns real falconry knowledge into an approachable score chase: catch species-appropriate quarry, avoid predators and human infrastructure, preserve lives, and return to the glove.", "url": "teardowns/web/falcon-hunt.html", "thumb": "arcade/td/falcon-hunt.jpg"}, {"id": "beat-the-couch", "cat": "Idle & casual", "title": "Beat the Couch", "sub": "A text-first reconstruction of recorded play, a dated game card, and official rules where cited.", "url": "teardowns/web/beat-the-couch.html", "thumb": "arcade/td/beat-the-couch.jpg"}, {"id": "quip", "cat": "Idle & casual", "title": "Quip", "sub": "A high-energy promise of skill duels and real stakes whose observed browser funnel stops at a coming-soon gate—while token acquisition routes are already live.", "url": "teardowns/web/quip.html", "thumb": "arcade/td/quip.jpg"}, {"id": "h-o-l-e", "cat": "Idle & casual", "title": "H.O.L.E.", "sub": "A persistent multiplayer voxel excavation world where a simple dig–sell–upgrade loop gains meaning because tunnels, graves, objects, profiles, and the planetary total remain after each shift.", "url": "teardowns/web/h-o-l-e.html", "thumb": "arcade/td/h-o-l-e.jpg"}, {"id": "blister-online", "cat": "RPG, roguelike & adventure", "title": "Blister Online", "sub": "A persistent browser survival RPG where low-poly wilderness, hostile absurdism, skill grinding, summon collecting, construction, towns, factories, quests, factions, and completion tracking compete to become the next reas", "url": "teardowns/web/blister-online.html", "thumb": "arcade/td/blister-online.jpg"}, {"id": "cook-the-dungeon", "cat": "RPG, roguelike & adventure", "title": "Cook the Dungeon", "sub": "A first-person roguelike deckbuilder whose unique economy links exact lethal damage to monster ingredients, cooking, limited portions, and later combat choices.", "url": "teardowns/web/cook-the-dungeon.html", "thumb": "arcade/td/cook-the-dungeon.jpg"}, {"id": "overworld", "cat": "RPG, roguelike & adventure", "title": "Overworld", "sub": "A traditional roguelike compressed into a touch-first, portrait browser game: readable one-tap turns, tiny stories, environmental rules, and a large discovery meta.", "url": "teardowns/web/overworld.html", "thumb": "arcade/td/overworld.jpg"}, {"id": "no-name-squish-game", "cat": "RPG, roguelike & adventure", "title": "No Name Squish Game", "sub": "A cozy third-person village adventure where tiny errands, eccentric neighbors and a suspicious former resident turn domestic play into a linked mystery.", "url": "teardowns/web/no-name-squish-game.html", "thumb": "arcade/td/no-name-squish-game.jpg"}, {"id": "robot-wants-kitty-html5-remaster", "cat": "RPG, roguelike & adventure", "title": "Robot Wants Kitty — HTML5 Remaster", "sub": "An authorised HTML5 reconstruction of the compact 2010 Flash metroidvania: the robot begins deliberately obsolete, and every power-up rewrites which parts of one dense hazard map are traversable.", "url": "teardowns/web/robot-wants-kitty-html5-remaster.html", "thumb": "arcade/td/robot-wants-kitty-html5-remaster.jpg"}, {"id": "grid", "cat": "RPG, roguelike & adventure", "title": "GRID", "sub": "A terminal-native multiplayer hacking fantasy whose systemic promise is unusually legible—and whose first-run credential gate currently stands between the player and every meaningful payoff.", "url": "teardowns/web/grid.html", "thumb": "arcade/td/grid.jpg"}, {"id": "cenit", "cat": "Experiments & spaces", "title": "Cenit", "sub": "A playable patch of Río de la Plata sky where time itself is the camera control, patience is the difficulty curve, and every saved view can become a field-note collectible.", "url": "teardowns/web/cenit.html", "thumb": "arcade/td/cenit.jpg"}, {"id": "museum-of-cc0", "cat": "Experiments & spaces", "title": "Museum of CC0", "sub": "A walkable web gallery that converts public-domain art into spatial browsing: enter a central hall, choose an artist doorway, approach a work, read its interpretation, and continue to the museum source.", "url": "teardowns/web/museum-of-cc0.html", "thumb": "arcade/td/museum-of-cc0.jpg"}, {"id": "the-endless-museum", "cat": "Experiments & spaces", "title": "The Endless Museum", "sub": "A navigable 3D interpretation of Wikipedia in which an article becomes a room, its outgoing links become labelled doorways, selected facts become exhibits, and the encyclopaedia's graph becomes both a free-exploration sp", "url": "teardowns/web/the-endless-museum.html", "thumb": "arcade/td/the-endless-museum.jpg"}];
export const VAULT_SECTIONS=["Vault · Physics & drawing puzzles", "Vault · Arcade & duels", "Vault · Stunts & sports", "Vault · Story & choice", "Vault · Craft, sim & idle"];
export const VAULT=[
 {
  "id": "band-bandit",
  "title": "Band Bandit",
  "section": "Vault · Physics & drawing puzzles",
  "blurb": "A raccoon burglar raids a sleeping house: pull rubber bands off the pegs in the right order, then squeeze things till they pop.",
  "how": "Co-created with a teammate. Night falls, the house is asleep, and a raccoon in a bandit mask switches on his headlamp. Rubber bands are stretched over brass pegs on every board in the house. Tap a band and it snaps into his sack, but only if nothing lies on top of it: read the crossings, find the band on the roof of the pile and work your way down. Pull the wrong one and it twangs, catches under the band that holds it, and waits for you to put",
  "genre": "Untangle puzzle",
  "orient": "land",
  "play": "games/band-bandit/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Untangle puzzle",
   "5 min sessions"
  ],
  "cover": "arcade/covers/band-bandit.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "bubblewreck",
  "title": "Bubblewreck",
  "section": "Vault · Physics & drawing puzzles",
  "blurb": "Hold to blow a bubble, let go to lift it — link your stack to the chain before the air runs out.",
  "how": "Co-created with a teammate. Helmut the hermit crab lives in an old brass diving helmet, and he has one job: raise the treasure of the sunken liner Marigold. Every hatch is chained shut. Bubbles that touch the chain — or touch a bubble that does — push on its padlock. Bring the lock to zero and the chain snaps: +7 air, and your whole stack floats up into the next chamber.",
  "genre": "Puzzle",
  "orient": "land",
  "play": "games/bubblewreck/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Puzzle",
   "5 min sessions"
  ],
  "cover": "arcade/covers/bubblewreck.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "clay-fix",
  "title": "Clay Fix!",
  "section": "Vault · Physics & drawing puzzles",
  "blurb": "Read the little clay trouble. Roll out the missing fix with your finger.",
  "how": "Co-created with a teammate. A plasticine drawing puzzler. Every picture in the clay town has one small trouble: an astronaut without a helmet, a kitten stuck up a tree, a hoop with no ball. Work out what is missing, roll it out with your finger where it helps, and watch your lumpy clay rope set into the real thing.",
  "genre": "Drawing puzzle",
  "orient": "land",
  "play": "games/clay-fix/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Drawing puzzle",
   "3 min sessions"
  ],
  "cover": "arcade/covers/clay-fix.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "dig-and-bloom",
  "title": "Dig & Bloom",
  "section": "Vault · Physics & drawing puzzles",
  "blurb": "Dig the soil, wake the sleepy seeds and fill Clover's wheelbarrow.",
  "how": "Co-created with a teammate. A storm flattened Bramble Hollow. Help Clover the hedgehog replant it one barrow at a time.",
  "genre": "Puzzle",
  "orient": "land",
  "play": "games/dig-and-bloom/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Puzzle",
   "4 min sessions"
  ],
  "cover": "arcade/covers/dig-and-bloom.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "glub-glub",
  "title": "Glub Glub",
  "section": "Vault · Physics & drawing puzzles",
  "blurb": "Draw a line, it turns solid: lead the water home so every stranded fish in its jar can swim again.",
  "how": "Co-created with a teammate. Low tide left the cove's fish in empty glass jars. You are Inky, a little squid whose ink sets hard: draw one or two lines and they become real bridges, cradles, shields and falling tools.",
  "genre": "Physics puzzle",
  "orient": "land",
  "play": "games/glub-glub/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Physics puzzle",
   "3 min sessions"
  ],
  "cover": "arcade/covers/glub-glub.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "houseplant-heist",
  "title": "Houseplant Heist",
  "section": "Vault · Physics & drawing puzzles",
  "blurb": "Just a houseplant. Until you look away — then its vine grows, hooks around trouble and snatches the prize.",
  "how": "Co-created with a teammate. A sneaky houseplant in a pot grows one long vine through a seaside town, from sunset to sunrise. Stick your own suction hooks anywhere you like, wrap the vine around them and bend your route past lasers, freeze rays, fans, saws, guard dogs and people who look the wrong way at the wrong time — then snatch, rescue or prank.",
  "genre": "Route puzzle",
  "orient": "land",
  "play": "games/houseplant-heist/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Route puzzle",
   "3 min sessions"
  ],
  "cover": "arcade/covers/houseplant-heist.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "moon-buddies",
  "title": "Moon Buddies",
  "section": "Vault · Physics & drawing puzzles",
  "blurb": "Draw bridges of solid light. Let them fall, and help two little astronauts bump helmets.",
  "how": "Pip and Lu got separated on a cosy moon base. Drag to draw with light; lift your finger and it sets into a real bar that falls, tips and rolls. Build cradles, ramps, hooks over posts and weights for seesaws so the two astronauts meet. Yellow cargo moves, violet force fields block your light.",
  "genre": "Physics puzzle",
  "orient": "land",
  "play": "games/moon-buddies/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Physics puzzle",
   "5 min sessions"
  ],
  "cover": "arcade/covers/moon-buddies.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "moonshot-marshal",
  "title": "Moonshot Marshal",
  "section": "Vault · Physics & drawing puzzles",
  "blurb": "One ricochet starts a chain. Keep the moon-sheep safe.",
  "how": "A space-western physics puzzle: a sheepdog marshal stops alien rustlers with one well-planned shot at a time. Bank bolts off moon rock, drop loads, blow fuel barrels and lob plasma grenades across 108 boards, then take on Missions, a Computer Duel, the Daily Remix and the endless Meteor Shower.",
  "genre": "Physics puzzle",
  "orient": "land",
  "play": "games/moonshot-marshal/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Physics puzzle",
   "3 min sessions"
  ],
  "cover": "arcade/covers/moonshot-marshal.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "snip-snap",
  "title": "Snip Snap",
  "section": "Vault · Physics & drawing puzzles",
  "blurb": "Draw one stroke with living scissors: snip the moth bandits, drop what they stand on, keep the lambkins safe.",
  "how": "The Patchwork Realm is overrun by moth bandits. You are Snip, a pair of living tailor's shears: press, drag a chalk line, let go — everything the line crosses is cut.",
  "genre": "Physics puzzle",
  "orient": "land",
  "play": "games/snip-snap/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Physics puzzle",
   "15 min sessions"
  ],
  "cover": "arcade/covers/snip-snap.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "spell-and-smash",
  "title": "Spell & Smash",
  "section": "Vault · Physics & drawing puzzles",
  "blurb": "Draw a spell, it turns solid and falls: smash the grinning Gourdlins, keep the sleepy Moonkins safe. Less paint, more stars.",
  "how": "Co-created with a teammate. Draw a spell with one finger and let go: it sets into solid moon-candy and falls. Use it to smash every grinning Gourdlin and keep every sleepy Moonkin in one piece. A touch, a hard fall, spikes or a blast will crack one.",
  "genre": "Physics puzzle",
  "orient": "land",
  "play": "games/spell-and-smash/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Physics puzzle",
   "3 min sessions"
  ],
  "cover": "arcade/covers/spell-and-smash.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "wind-up-agent",
  "title": "Wind-Up Agent",
  "section": "Vault · Physics & drawing puzzles",
  "blurb": "A tin spy, one cork and a shelf full of trouble. Knock the right toy and keep the plush friends safe.",
  "how": "Co-created with a teammate. Midnight in the toy shop. The clockwork goons have taken the plush toys hostage, and you are the Wind-Up Agent, bolted to your display stand with a tool in your hand.",
  "genre": "Physics Puzzle",
  "orient": "land",
  "play": "games/wind-up-agent/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Physics Puzzle",
   "5 min sessions"
  ],
  "cover": "arcade/covers/wind-up-agent.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "bone-domino",
  "title": "Bone Domino",
  "section": "Vault · Physics & drawing puzzles",
  "blurb": "Night at a natural-history museum: lay a domino chain through the halls, hit every floor switch and keep the falls away from fragile exhibits.",
  "how": "Co-created with a teammate and built with AI coding agents; I directed, playtested and tuned it.",
  "genre": "Domino puzzle",
  "orient": "land",
  "play": "games/bone-domino/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "3D",
   "Physics"
  ],
  "cover": "arcade/covers/bone-domino.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "captains-bottle",
  "title": "Captain's Bottle",
  "section": "Vault · Physics & drawing puzzles",
  "blurb": "A pirate ship inside a bottle: fire a tiny mortar and break every tin pirate on each deck.",
  "how": "Co-created with a teammate and built with AI coding agents; I directed, playtested and tuned it.",
  "genre": "Physics shooter",
  "orient": "land",
  "play": "games/captains-bottle/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "3D",
   "Physics"
  ],
  "cover": "arcade/covers/captains-bottle.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "ink-library",
  "title": "Ink Library",
  "section": "Vault · Physics & drawing puzzles",
  "blurb": "Draw a stroke, let it fall: splat every inkblot in a magic library without waking the sleeping owlets. 200 levels plus endless remix.",
  "how": "Standalone prototype: designed by me and built with AI coding agents from my spec, then playtested and tuned.",
  "genre": "Drawing puzzle",
  "orient": "land",
  "play": "games/ink-library/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Drawing",
   "200 levels"
  ],
  "cover": "arcade/covers/ink-library.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "lantern-bandit",
  "title": "Lantern Bandit",
  "section": "Vault · Physics & drawing puzzles",
  "blurb": "A raccoon thief untangles rubber bands of light over a night city: free the bands in the right order, collect keys, open lockboxes.",
  "how": "Co-created with a teammate and built with AI coding agents; I directed, playtested and tuned it.",
  "genre": "Untangle puzzle",
  "orient": "land",
  "play": "games/lantern-bandit/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Untangle",
   "Puzzle"
  ],
  "cover": "arcade/covers/lantern-bandit.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "ice-workshop",
  "title": "Ice Workshop",
  "section": "Vault · Physics & drawing puzzles",
  "blurb": "Cut the shadows, keep the fireflies safe and bring the light back to a frozen workshop.",
  "how": "Co-created with a teammate and built with AI coding agents; I directed, playtested and tuned it.",
  "genre": "Cutting puzzle",
  "orient": "land",
  "play": "games/ice-workshop/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Cutting",
   "Puzzle"
  ],
  "cover": "arcade/covers/ice-workshop.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "weave-and-roll",
  "title": "Weave & Roll",
  "section": "Vault · Physics & drawing puzzles",
  "blurb": "Hold to wind cloth into a roll and let go to smash felt blocks: bigger roll, more power. A textile runner-puzzle.",
  "how": "Standalone prototype: designed by me and built with AI coding agents from my spec, then playtested and tuned.",
  "genre": "Rolling puzzle",
  "orient": "port",
  "play": "games/weave-and-roll/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "One thumb"
  ],
  "cover": "arcade/covers/weave-and-roll.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "big-top-brawl",
  "title": "Big Top Brawl",
  "section": "Vault · Arcade & duels",
  "blurb": "Pull back, let fly, land the headshot — then finish them under the spotlight.",
  "how": "A one-thumb circus duel. Trade single throws with a rival performer across the fairground: read the distance, pull back to set power and angle, and correct from where your last throw landed.",
  "genre": "Duel",
  "orient": "land",
  "play": "games/big-top-brawl/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Duel",
   "4 min sessions"
  ],
  "cover": "arcade/covers/big-top-brawl.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "blot-shot",
  "title": "Blot Shot",
  "section": "Vault · Arcade & duels",
  "blurb": "Time each tap to the spin: your paint blaster flies on its own recoil.",
  "how": "Co-created with a teammate. A tumbling paint blaster has no wings — only its kick. Every shot pushes it the opposite way, so tap when the barrel swings back and down, wait when it doesn't, and save your paint for the next hill.",
  "genre": "Recoil arcade",
  "orient": "land",
  "play": "games/blot-shot/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Recoil arcade",
   "3 min sessions"
  ],
  "cover": "arcade/covers/blot-shot.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "floe-high",
  "title": "Floe High",
  "section": "Vault · Arcade & duels",
  "blurb": "Time the edge. Keep the floe. Climb through eleven skies.",
  "how": "Co-created with a teammate. Pebble the penguin rides drifting ice floes onto a tower rising out of a sunset sea. Tap when the edges line up: whatever hangs over breaks off and falls, and the next floe is that much smaller. Miss completely and the climb is over. Five clean seams in a row make the ice grow back a little.",
  "genre": "Timing arcade",
  "orient": "land",
  "play": "games/floe-high/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Timing arcade",
   "3 min sessions"
  ],
  "cover": "arcade/covers/floe-high.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "gulp-and-boom",
  "title": "Gulp & Boom",
  "section": "Vault · Arcade & duels",
  "blurb": "Swallow a bazaar in twenty seconds, then spit it at the colossus before he stomps your pit.",
  "how": "Co-created with a teammate. You are Grit, a hungry antlion pit on the caravan route. Hold and drag to steer: anything that fits slides down your sand funnel, every bite fills the ring, and a full ring widens the pit so bigger loot becomes food — darts, chili peppers, cactus balls, pots, bombs, boomerangs, shields, cannons, magic lamps, powder kegs, festival rockets.",
  "genre": "Arcade",
  "orient": "land",
  "play": "games/gulp-and-boom/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Arcade",
   "4 min sessions"
  ],
  "cover": "arcade/covers/gulp-and-boom.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "icing-joust",
  "title": "Icing Joust",
  "section": "Vault · Arcade & duels",
  "blurb": "Pipe a cart out of icing, joust it into trouble — then rebuild your way to victory.",
  "how": "Co-created with a teammate. Your piping bag holds a limited line of icing. Draw it through your cookie wheels and your gingerbread knight to build a cart — every bead is a real physical piece, so the shape decides what holds together, what tips over and where your lance meets the rival.",
  "genre": "Physics Duel",
  "orient": "land",
  "play": "games/icing-joust/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Physics Duel",
   "4 min sessions"
  ],
  "cover": "arcade/covers/icing-joust.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "loop-and-snip",
  "title": "Loop & Snip",
  "section": "Vault · Arcade & duels",
  "blurb": "Loop out to knit the hoop your colour — but your loose strand is your one weak spot.",
  "how": "Co-created with a teammate. You are a little yarn ball on an embroidery hoop. Drag anywhere to steer: leave your knitted patch and a strand unspools behind you; loop back home and everything you circled is knitted in your colour — rivals' patches too.",
  "genre": "Territory io",
  "orient": "land",
  "play": "games/loop-and-snip/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Territory io",
   "5 min sessions"
  ],
  "cover": "arcade/covers/loop-and-snip.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "mawsters",
  "title": "MAWSTERS",
  "section": "Vault · Arcade & duels",
  "blurb": "You are a hungry monster under a toy town. Swallow what fits your maw, grow, gulp smaller monsters — in two minutes.",
  "how": "Drag to steer a toothy maw through ten toy worlds. Anything that fits tips over and falls in; every few bites the maw grows and the next class of things becomes food — benches, cars, houses, towers, and smaller rival monsters. Bigger maws hunt you, equal ones stand off.",
  "genre": "Arcade",
  "orient": "land",
  "play": "games/mawsters/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Arcade",
   "2 min sessions"
  ],
  "cover": "arcade/covers/mawsters.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "molten-mole",
  "title": "Molten Mole",
  "section": "Vault · Arcade & duels",
  "blurb": "Roll a steam cart under bouncing magma blobs. Blast them apart — then dodge the pieces.",
  "how": "Co-created with a teammate. The volcano above the mole village is spitting living magma blobs. Bramble the mole rides a brass steam cart along the mine rail and fires a stream of hot rivets straight up.",
  "genre": "Cannon arcade",
  "orient": "land",
  "play": "games/molten-mole/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Cannon arcade",
   "3 min sessions"
  ],
  "cover": "arcade/covers/molten-mole.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "tick-and-toll",
  "title": "Tick & Toll",
  "section": "Vault · Arcade & duels",
  "blurb": "Turn the clock tower under a wind-up ball. Bounce safe, or fall three gaps and smash the next dial.",
  "how": "Co-created with a teammate. Tick is a little wind-up ball dropping through a giant clock tower to ring the bell at the bottom. You never jump: drag to turn the tower and choose what Tick lands on next.",
  "genre": "Tower arcade",
  "orient": "land",
  "play": "games/tick-and-toll/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Tower arcade",
   "3 min sessions"
  ],
  "cover": "arcade/covers/tick-and-toll.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "walrus-wallop",
  "title": "Walrus Wallop",
  "section": "Vault · Arcade & duels",
  "blurb": "Stop the needle. Slap the seal. Rule the ice.",
  "how": "Co-created with a teammate. A young walrus takes on every pinniped of the North in a table-slapping championship. Tap when the brass needle swings into the green: the closer to the centre, the harder the wet, wobbly slap. Survive your rival's reply, knock them into the penguin crowd and climb from a sunny ice floe to the Aurora Crown.",
  "genre": "Timing duel",
  "orient": "land",
  "play": "games/walrus-wallop/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Timing duel",
   "8 min sessions"
  ],
  "cover": "arcade/covers/walrus-wallop.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "whittle-and-roll",
  "title": "Whittle & Roll",
  "section": "Vault · Arcade & duels",
  "blurb": "Hold to carve a curl of wood, let go to roll it through walls, then launch it up the finish board.",
  "how": "Co-created with a teammate. One finger, one blade. Hold to shave a curl off the log: the longer you hold, the bigger the roll. Let go and the roll tumbles ahead to smash brick walls, jam saws and drop through hoops while you keep carving.",
  "genre": "Arcade",
  "orient": "land",
  "play": "games/whittle-and-roll/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Arcade",
   "3 min sessions"
  ],
  "cover": "arcade/covers/whittle-and-roll.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "mouse-heist",
  "title": "Мышиное дело · Mouse Heist",
  "section": "Vault · Arcade & duels",
  "blurb": "Банда из четырёх мышей выносит из квартиры пять кило сыра. Впитывай узоры ковров, отвлекай кота горохом, не попадись Пете.",
  "how": "Хозяйка ушла в гости на вечер, в кладовке лежит «Голландский», пять килограммов. Бабуля собрала банду: Жора вскрывает замки, Очкарик взламывает технику, Бантик заводит игрушки-приманки, Пончик таскает тяжёлое.",
  "genre": "Stealth heist",
  "orient": "land",
  "play": "games/mouse-heist/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Stealth heist",
   "4 min sessions",
   "Co-op"
  ],
  "cover": "arcade/covers/mouse-heist.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "orbit-slap",
  "title": "Orbit Slap",
  "section": "Vault · Arcade & duels",
  "blurb": "Space air hockey: swing a mitten around the core, bend rocks toward the right receiver and protect the shields.",
  "how": "Co-created with a teammate and built with AI coding agents; I directed, playtested and tuned it.",
  "genre": "Orbit arcade",
  "orient": "land",
  "play": "games/orbit-slap/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Arcade"
  ],
  "cover": "arcade/covers/orbit-slap.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "catapult-siege",
  "title": "Catapult Siege",
  "section": "Vault · Arcade & duels",
  "blurb": "Knight duel across a moat: aim the catapult, crack stones, knock out timber supports and bring the enemy walls down first.",
  "how": "Standalone prototype: designed by me and built with AI coding agents from my spec, then playtested and tuned.",
  "genre": "Artillery duel",
  "orient": "land",
  "play": "games/catapult-siege/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "3D",
   "Duel"
  ],
  "cover": "arcade/covers/catapult-siege.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "manhole-munch",
  "title": "Manhole Munch",
  "section": "Vault · Arcade & duels",
  "blurb": "Steer a hungry manhole through a city crossroads and swallow everything that fits, growing for two minutes.",
  "how": "Standalone prototype: designed by me and built with AI coding agents from my spec, then playtested and tuned.",
  "genre": "Grow arcade",
  "orient": "land",
  "play": "games/manhole-munch/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "3D",
   "Io-style"
  ],
  "cover": "arcade/covers/manhole-munch.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "bone-horde",
  "title": "Bone Horde",
  "section": "Vault · Arcade & duels",
  "blurb": "Survive until dawn: raise and lead a growing skeleton horde against waves of villagers.",
  "how": "Co-created with a teammate and built with AI coding agents; I directed, playtested and tuned it.",
  "genre": "Horde survival",
  "orient": "land",
  "play": "games/bone-horde/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "3D",
   "Survival",
   "EN / RU"
  ],
  "cover": "arcade/covers/bone-horde.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "neon-slice",
  "title": "Neon Slice",
  "section": "Vault · Arcade & duels",
  "blurb": "Cube Cutter retold as a neon night market: the same one-thumb knife flip, new districts and obstacles.",
  "how": "A visual reimagining of my Cube Cutter, built to test how far a new setting can carry the same core.",
  "genre": "Knife flip",
  "orient": "land",
  "play": "games/neon-slice/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "One thumb",
   "Reskin"
  ],
  "cover": "arcade/covers/neon-slice.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "deepbite",
  "title": "Deepbite",
  "section": "Vault · Arcade & duels",
  "blurb": "Serpent Clash moved to the deep sea: twelve depths, each guarded by its own leviathan.",
  "how": "A visual reimagining of my Serpent Clash with new bosses and an underwater palette.",
  "genre": "Arcade",
  "orient": "port",
  "play": "games/deepbite/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Arcade",
   "Reskin"
  ],
  "cover": "arcade/covers/deepbite.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "dunk-odyssey",
  "title": "Dunk Odyssey",
  "section": "Vault · Stunts & sports",
  "blurb": "Hold to flip, release to land. Slam the golden apple through seven painted myths.",
  "how": "Co-created with a teammate. A one-finger stunt career inside a living Greek vase. Leap from crates, drums and flying Pegasi: hold to spin, let go to land feet-first, and slam the golden apple through the laurel hoop.",
  "genre": "Stunt sports",
  "orient": "land",
  "play": "games/dunk-odyssey/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Stunt sports",
   "3 min sessions"
  ],
  "cover": "arcade/covers/dunk-odyssey.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "flip-and-stick",
  "title": "Flip & Stick",
  "section": "Vault · Stunts & sports",
  "blurb": "Hold, jump, tuck, open up — and stick the landing on your feet.",
  "how": "Kip the rookie stunt performer takes a stunt tour across ten 3D stunt sets: a stunt school, a city park, a snowy peak, rooftops, a funhouse, a factory, a pirate ship, a palm island, a haunted manor and a moon base.",
  "genre": "Stunt",
  "orient": "land",
  "play": "games/flip-and-stick/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Stunt",
   "3 min sessions"
  ],
  "cover": "arcade/covers/flip-and-stick.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "par-avion",
  "title": "Par Avion",
  "section": "Vault · Stunts & sports",
  "blurb": "Time a swing, golf around a tiny planet, airmail yourself to the next one.",
  "how": "Co-created with a teammate. An airmail golf tour across three tiny poster planets. Stop the needle on the postal-scale dial to launch, watch the golden route line arc over the curved horizon, and see what your ball meets on the way: lighthouses, leaning towers, basalt organs, steam vents, crystal spires and bounce caps.",
  "genre": "Golf launcher",
  "orient": "land",
  "play": "games/par-avion/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Golf launcher",
   "5 min sessions"
  ],
  "cover": "arcade/covers/par-avion.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "midnight-garage",
  "title": "Midnight Garage RC",
  "section": "Vault · Stunts & sports",
  "blurb": "Night RC-car racing through a garage: drift the corners, hit the boost pads, win four laps.",
  "how": "Standalone prototype: designed by me and built with AI coding agents from my spec, then playtested and tuned.",
  "genre": "RC racing",
  "orient": "land",
  "play": "games/midnight-garage/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "3D",
   "Racing"
  ],
  "cover": "arcade/covers/midnight-garage.jpg",
  "platforms": "Desktop",
  "by": "me"
 },
 {
  "id": "tormentone",
  "title": "Tormentone",
  "section": "Vault · Stunts & sports",
  "blurb": "Riccione, 1977. You are a catchy summer song: sling yourself in one ear and out the other and chain the whole resort into one chorus.",
  "how": "Standalone prototype: designed by me and built with AI coding agents from my spec, then playtested and tuned.",
  "genre": "Music slingshot",
  "orient": "land",
  "play": "games/tormentone/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Slingshot",
   "RU"
  ],
  "cover": "arcade/covers/tormentone.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "hunch-theatre",
  "title": "Hunch Theatre",
  "section": "Vault · Story & choice",
  "blurb": "A detective play on a paper stage: pick one of two props, watch the scene turn.",
  "how": "Co-created with a teammate. A comic detective anthology performed by cut-paper puppets in a little toy theatre. Inspector Hunch and Wisp, a paper moth with a lantern, solve 48 cases in six acts.",
  "genre": "Choice puzzle",
  "orient": "land",
  "play": "games/hunch-theatre/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Choice puzzle",
   "4 min sessions"
  ],
  "cover": "arcade/covers/hunch-theatre.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "nose-for-trouble",
  "title": "Nose for Trouble",
  "section": "Vault · Story & choice",
  "blurb": "A claymation life of tall tales: pick the fib the listener will believe — every lie stretches Milo's nose.",
  "how": "Co-created with a teammate. Milo is five when a fussy pocket fairy catches him lying about his report card and curses him: every lie pulls his plasticine nose a little longer. So he decides to become the best liar in the world.",
  "genre": "Narrative puzzle",
  "orient": "land",
  "play": "games/nose-for-trouble/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Narrative puzzle",
   "5 min sessions"
  ],
  "cover": "arcade/covers/nose-for-trouble.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "plot-twist",
  "title": "Plot Twist!",
  "section": "Vault · Story & choice",
  "blurb": "Dottie is in trouble on every page of her comic. Ink the one item that saves her!",
  "how": "Co-created with a teammate. Dottie is the fearless heroine of a pulpy adventure comic, and you are her artist. Every page drops her into a cartoon peril: a pan on fire, a frozen lake, a mummy, a gorgon, a runaway cart. Two items wait at the bottom of the page. Ink one into the panel and watch the story play out.",
  "genre": "Choice puzzle",
  "orient": "land",
  "play": "games/plot-twist/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Choice puzzle",
   "4 min sessions"
  ],
  "cover": "arcade/covers/plot-twist.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "do-not-enter",
  "title": "Do Not Enter!",
  "section": "Vault · Story & choice",
  "blurb": "A Christmas-comedy home defence: in three nights find household items, set 18 traps and hold the house until the police arrive.",
  "how": "Co-created with a teammate and built with AI coding agents; I directed, playtested and tuned it.",
  "genre": "Home defence",
  "orient": "land",
  "play": "games/do-not-enter/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Traps",
   "RU / EN"
  ],
  "cover": "arcade/covers/do-not-enter.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "one-grown-up",
  "title": "One Grown-Up",
  "section": "Vault · Story & choice",
  "blurb": "Co-op comedy: three fifth-graders in one of Dad's coats pretend to be an adult. Legs, arms and head are different players.",
  "how": "Co-created with a teammate and built with AI coding agents; I directed, playtested and tuned it.",
  "genre": "Co-op comedy",
  "orient": "land",
  "play": "games/one-grown-up/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Co-op",
   "RU"
  ],
  "cover": "arcade/covers/one-grown-up.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "panic-key",
  "title": "Panic Key",
  "section": "Vault · Story & choice",
  "blurb": "Turn-based stealth puzzle: you are a living key. Slip under doors, hide behind crates, stay out of each door's line of sight and lock the cowardly one with your teeth.",
  "how": "Standalone prototype: designed by me and built with AI coding agents from my spec, then playtested and tuned.",
  "genre": "Stealth puzzle",
  "orient": "land",
  "play": "games/panic-key/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Turn-based",
   "RU"
  ],
  "cover": "arcade/covers/panic-key.jpg",
  "platforms": "Desktop",
  "by": "me"
 },
 {
  "id": "dot-doesnt-nap",
  "title": "Dot Doesn't Nap",
  "section": "Vault · Story & choice",
  "blurb": "A nursery noir: nap time at a kindergarten, and Dot has other plans. Sneak past the grown-ups and get back to your mat before anyone notices.",
  "how": "Co-created with a teammate and built with AI coding agents; I directed, playtested and tuned it.",
  "genre": "Stealth",
  "orient": "land",
  "play": "games/dot-doesnt-nap/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Stealth"
  ],
  "cover": "arcade/covers/dot-doesnt-nap.jpg",
  "platforms": "Desktop",
  "by": "team"
 },
 {
  "id": "prop-star",
  "title": "Prop Star",
  "section": "Vault · Story & choice",
  "blurb": "You are an actor dressed as a prop on a film set: blend in where you fit and freeze whenever the director looks your way.",
  "how": "Co-created with a teammate and built with AI coding agents; I directed, playtested and tuned it.",
  "genre": "Prop hunt",
  "orient": "land",
  "play": "games/prop-star/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Hide & seek",
   "2 players"
  ],
  "cover": "arcade/covers/prop-star.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "the-cleaner",
  "title": "The Cleaner: Lessons",
  "section": "Vault · Story & choice",
  "blurb": "A PS1-style co-op story about a quiet cleaner and his young apprentice: sneak through the building, pick locks and cover each other. Solo with an AI partner, or two players on one keyboard or by link.",
  "how": "Standalone prototype: designed by me and built with AI coding agents from my spec, then playtested and tuned.",
  "genre": "Co-op stealth",
  "orient": "land",
  "play": "games/the-cleaner/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Co-op",
   "PS1 style",
   "RU"
  ],
  "cover": "arcade/covers/the-cleaner.jpg",
  "platforms": "Desktop",
  "by": "me"
 },
 {
  "id": "anomaly",
  "title": "I Am the Anomaly",
  "section": "Vault · Story & choice",
  "blurb": "The first 3D take on the ink-ghost idea: prank plush inspectors in a dollhouse until they flee.",
  "how": "Early 3D prototype of the idea that later became Blot: The Ink Ghost.",
  "genre": "Stealth",
  "orient": "land",
  "play": "games/anomaly/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "3D",
   "Stealth"
  ],
  "cover": "arcade/covers/anomaly.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "bust-stop",
  "title": "Bust Stop",
  "section": "Vault · Craft, sim & idle",
  "blurb": "Read the client's clue, sculpt their bust from clay or ice — then stretch it as silly as you dare.",
  "how": "A clay caricature booth at the end of a sunset pier. Every day a tourist pins up a clue — a child's crayon drawing, a photo or a riddle note — and you squeeze, carve, spray, dress up and plump a bust on a rod. Ice orders for the yacht club, VIP guests with a bonus, a gift every couple of days and a gallery of everything you made.",
  "genre": "Sculpting",
  "orient": "land",
  "play": "games/bust-stop/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Sculpting",
   "20 min sessions"
  ],
  "cover": "arcade/covers/bust-stop.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "dr-pips-pantry-clinic",
  "title": "Dr. Pip's Pantry Clinic",
  "section": "Vault · Craft, sim & idle",
  "blurb": "A mouse surgeon's midnight clinic: pick the right tool, then pop, cut, deliver and stitch cute fruit patients and furnish your clinic room by room.",
  "how": "In the top shelf of a night pantry, Dr. Pip treats sick fruit and vegetables one tiny tool at a time.",
  "genre": "Surgery",
  "orient": "land",
  "play": "games/dr-pips-pantry-clinic/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Surgery",
   "15 min sessions"
  ],
  "cover": "arcade/covers/dr-pips-pantry-clinic.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "haggle-hollow",
  "title": "Haggle Hollow",
  "section": "Vault · Craft, sim & idle",
  "blurb": "One more toy, or take the deal? Read the trader's mood before they walk away.",
  "how": "Co-created with a teammate. Forest kids climb up to Hazel the squirrel's treehouse to swap fidget toys. Put a toy on your side of the crate, watch the counter-offer, read the trader's mood, and ask for one more or take the deal before they walk away.",
  "genre": "Toy Bargaining",
  "orient": "land",
  "play": "games/haggle-hollow/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Toy Bargaining",
   "6 min sessions"
  ],
  "cover": "arcade/covers/haggle-hollow.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "midnight-munch",
  "title": "Midnight Munch",
  "section": "Vault · Craft, sim & idle",
  "blurb": "Lantern ants carry the whole night home, one bite at a time.",
  "how": "While the humans sleep, your colony of glowing lantern ants eats everything left behind — a moonlit picnic, a garden of glowing mushrooms, a beach under a shining tide and a midnight kitchen. Watch them bite chunks off watermelons, burgers, sandcastles and even an airliner, and carry every piece home to the nest.",
  "genre": "Idle colony",
  "orient": "land",
  "play": "games/midnight-munch/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Idle colony",
   "5 min sessions"
  ],
  "cover": "arcade/covers/midnight-munch.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "pocket-quarry",
  "title": "Pocket Quarry",
  "section": "Vault · Craft, sim & idle",
  "blurb": "Merge drills, drop the whole swarm through breakable rock, and build a voxel village with what it digs up.",
  "how": "Merge two diggers into a stronger one, then press DROP and steer the falling swarm with one thumb. Green gates copy your diggers; TNT, rockets, saws and presses eat them. Reach the dock to load the ship, crack the Ultra Vault for a bonus, and dig deeper on bonus runs.",
  "genre": "Merge & dig",
  "orient": "land",
  "play": "games/pocket-quarry/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "Merge & dig",
   "5 min sessions"
  ],
  "cover": "arcade/covers/pocket-quarry.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 },
 {
  "id": "foam-patrol",
  "title": "Foam Patrol",
  "section": "Vault · Craft, sim & idle",
  "blurb": "A little cleaning robot sprays foam and scrubs rooms clean. Drag to roll, hold to spray.",
  "how": "Co-created with a teammate and built with AI coding agents; I directed, playtested and tuned it.",
  "genre": "Cleaning sim",
  "orient": "land",
  "play": "games/foam-patrol/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "3D",
   "Cleaning"
  ],
  "cover": "arcade/covers/foam-patrol.jpg",
  "platforms": "Phone · Desktop",
  "by": "team"
 },
 {
  "id": "hexhold",
  "title": "Hexhold: Day & Night",
  "section": "Vault · Craft, sim & idle",
  "blurb": "Build on a hex island by day, hold it against raiders by night.",
  "how": "Standalone prototype: designed by me and built with AI coding agents from my spec, then playtested and tuned.",
  "genre": "Build & defend",
  "orient": "land",
  "play": "games/hexhold/",
  "teardown": null,
  "video": null,
  "earlier": null,
  "tags": [
   "3D",
   "Strategy",
   "EN / RU"
  ],
  "cover": "arcade/covers/hexhold.jpg",
  "platforms": "Phone · Desktop",
  "by": "me"
 }
];
export const STATS=[[String(GAMES.length + VAULT.length),"browser games & prototypes"],[String(TEARDOWNS.length),"public game teardowns"],[String(PROJECTS.filter(p => p.zone === "Roblox").length),"Roblox project cases"]];
export const LINKS={linkedin:"https://www.linkedin.com/in/arseni-atrokhov/",github:"https://github.com/CondrusArsen",repo:"https://github.com/CondrusArsen/ai-game-lab"};
