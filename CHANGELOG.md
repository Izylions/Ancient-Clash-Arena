# Changelog

All notable chronological releases of **Ancient Clash: AFK** are documented in this file.  
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/).

Live side-by-side comparison archive (once pushed to GitHub Pages):  
`https://izylions.github.io/Ancient-Clash-Arena/versions/`

---

## [0.1.0] - 2026-12-01 — First Playable Baseline

- **Git Tag**: `v0.1.0` (`archive/v0.1.0` branch)
- **Commit**: `5e046a6`
- **Playable Snapshot**: `./versions/v0.1.0/index.html`

### Added
- Data-driven 30-unit roster (`src/data/units.json`): 6 R creeps/neutrals, 10 SR early-game heroes, 8 SSR mid-game cores, 6 UR late-game carries with explicit `unlockLevel` / `unlockStar` skill thresholds.
- Tunable game balance config (`src/config/rules.json`): 6 squad synergies, star/level scaling (`★1`–`★5`), summon odds + pity (`10`/`30`/`80`), `★5` overflow shard conversion, and editable `100 R -> 1 SR`, `10 SR -> 1 SSR`, `10 SSR -> 1 UR` exchange ladder.
- Deterministic 100ms-tick 5v5 Canvas auto-battler (`src/engine/combat.ts`, `src/ui/arenaRenderer.ts`) with frontline/backline targeting, `1x`/`2x` speed toggle, telemetry bars, and combat log.
- AFK Bounty Chest (`12h` cap, 1-click Claim) and automatic `localStorage` save/load + safe reset (`src/engine/storage.ts`).
- 30 distinct hero SVG portraits & Canvas silhouettes (`src/ui/unitVisuals.ts`) with optional custom URL overrides and fallback.
- Responsive dark-slate UI across 4 tabs (**Battle / AFK**, **Squad & Roster**, **Summon & Exchange**, **Balance / Config**) for desktop and mobile (`390px+`).

### Baseline Verification Metrics
- Typecheck: `tsc --noEmit` (0 errors)
- Unit Tests: `18 passed` across 5 Vitest files
- Bundle: `130.55 kB` JS / `15.31 kB` CSS
- Baseline Screenshots: `public/versions/v0.1.0/screenshots/` (`desktop-battle.png`, `mobile-squad.png`, `mobile-config.png`)

---

## How to Archive Future Versions (`v0.2.0`+)

1. Update gameplay/UI and verify tests & build:
   ```bash
   npm run typecheck && npm test && npm run build
   ```
2. Freeze a playable snapshot into `public/versions/<version>/` and update `public/versions/versions.json`:
   ```bash
   npm run snapshot -- v0.2.0 "Short Release Title" "Summary of UI and gameplay updates"
   ```
3. Update `CHANGELOG.md` and `package.json` version, commit, and create an annotated Git tag:
   ```bash
   git add .
   git commit -m "chore(release): v0.2.0 - Short Release Title"
   git tag -a v0.2.0 -m "v0.2.0: Short Release Title"
   git push origin main v0.2.0
   ```
