# Ancient Clash: AFK

A responsive web and mobile 5v5 tactical auto-battler inspired by Dota 2 heroes, lane creeps, and neutral camps. Built for short daily sessions (5–30 minutes) with zero paywalls, transparent gacha odds + pity, deterministic 5v5 combat, and data-driven configuration.

## Features

- **30-Unit Roster (`src/data/units.json`)**:
  - **R (6)**: Melee Creep, Ranged Creep, Siege Cart, Alpha Wolf, Centaur Brute, Ancient Golem (2–3 skills).
  - **SR (10)**: Ogre Magi, Crystal Maiden, Axe, Centaur Warrunner, Witch Doctor, Dazzle, Lina, Jakiro, Abaddon, Mars (4 skills).
  - **SSR (8)**: Juggernaut, Omniknight, Necrophos, Magnus, Tidehunter, Luna, Sniper, Enigma (4–5 skills).
  - **UR (6)**: Faceless Void, Drow Ranger, Phantom Assassin, Tinker, Invoker, Wraith King (5 skills).
- **Tactical Balance**: Higher-star and well-synergized SR/SSR squads can defeat lower-star or uncoordinated UR lineups via role synergies, frontline/backline placement, and Level/Star skill unlocks (`★1` to `★5`).
- **Deterministic 5v5 Auto-Battle**: Tick-based simulation (`100ms` steps), `1x`/`2x` speed toggle, energy gauges, auto-cast abilities, stuns, taunts, shields, heals, lifesteal, and Reincarnation.
- **AFK Bounty Chest & Local Persistence**: Offline/elapsed-time Gold, Hero XP, Arcane Shards, and Summon Ticket accrual (up to 12h cap by default), 1-click Claim, and automatic `localStorage` save/load with safe reset.
- **Summon, Pity & Exchange Ladder**: Clear odds (`R 60% / SR 28% / SSR 9.5% / UR 2.5%`), pity tracking (`SR+ /10`, `SSR /30`, `UR /80`), max-star overflow shard conversion, and configurable card exchange (`100 R -> 1 SR`, `10 SR -> 1 SSR`, `10 SSR -> 1 UR` default).
- **Resilient Unit Artwork**: Every unit renders distinct SVG portraits and Canvas silhouettes/weapons/auras via `src/ui/unitVisuals.ts`, with optional custom `portraitUrl` / `spriteUrl` overrides and automatic fallback.

## Project Structure

```text
ancient-clash-afk/
├── .github/workflows/deploy.yml   # Automated GitHub Pages deployment
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts                 # Configured with base: './' for GitHub Pages
└── src/
    ├── config/rules.json          # Tunable balance, pull rates, exchange ladder, stages
    ├── data/units.json            # All 30 units, base stats, visual specs, skills
    ├── types/game.ts              # Strict TypeScript domain models
    ├── engine/                    # Pure headless simulation, gacha, AFK, progression, storage
    ├── ui/                        # Dark slate/charcoal UI, Canvas renderer, unitVisuals, 4 tabs
    └── tests/                     # Vitest unit suites
```

## Run Locally

```bash
npm install
npm run dev
```

Run typechecks, unit tests, and production build:

```bash
npm run typecheck
npm test
npm run build
```

## Tuning Balance & Custom Artwork

- Edit [`src/config/rules.json`](src/config/rules.json) to adjust pull rates, pity thresholds, exchange ratios, armor formula `K`, AFK reward rates, or campaign stages.
- Edit [`src/data/units.json`](src/data/units.json) to tune any unit's base stats, `unlockLevel`/`unlockStar` thresholds, or add custom `portraitUrl` / `spriteUrl` paths.
- You can also test balance presets (`Standard 100/10/10` or `Quick Test 10/5/5`), `+1h AFK Time`, and custom unit image URLs directly inside the **Balance / Config** tab and export `rules.json`.

## Deploy to GitHub Pages

1. Push this repository to GitHub with `main` as your default branch.
2. In your GitHub repository settings, go to **Settings -> Pages** and set **Source** to **GitHub Actions**.
3. Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs `npm run typecheck`, `npm test`, `npm run build`, and deploys `dist/` to GitHub Pages.
4. For manual static hosting, build with `npm run build` and upload the `dist/` directory (`vite.config.ts` uses `base: './'`).

## Version History & Side-by-Side Comparison

- **Changelog**: [`CHANGELOG.md`](CHANGELOG.md)
- **Git Baseline Tag**: `v0.1.0` (frozen branch `archive/v0.1.0`, commit `5e046a6`)
- **Live Comparator & Timeline**: `./versions/` (hosted at `https://izylions.github.io/Ancient-Clash-Arena/versions/`)
- **Playable Frozen `v0.1.0`**: `./versions/v0.1.0/` (hosted at `https://izylions.github.io/Ancient-Clash-Arena/versions/v0.1.0/`)

Archive future milestones after running `npm run build`:

```bash
npm run snapshot -- v0.2.0 "Release Title" "Summary of UI and gameplay updates"
```
