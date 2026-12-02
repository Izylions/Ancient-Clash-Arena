# Changelog

All notable chronological releases of **Ancient Clash: AFK** are documented in this file.  
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/).

Live side-by-side comparison archive (once pushed to GitHub Pages):  
`https://izylions.github.io/Ancient-Clash-Arena/versions/`

---

## [1.0.0] - 2026-12-01 — Story Mode Progression, Live AFK Campaign, Tavern Genie & Major UI Overhaul

- **Git Tag**: `v1.0.0`

### Added & Upgraded
- **Story Mode Chapters, Bosses & Unlock Gates (`src/engine/story.ts`)**: Structured 6 handcrafted Story Chapters (`1-1` to `6-16`, plus Endless Ch 7+) with escalating minion waves, Mid-Chapter Elites, Final Chapter Bosses awarding Summon Scrolls & Gear, random stage drops (Gold, Essence, Crystals, Gear, Scrolls), claimable Mid/Completion Chapter Chests, and rarity/level Unlock Gates (e.g., Chapter 5 requires Chapter 4 Boss cleared + 2 SSR/UR heroes at Lv 50+).
- **Full-Screen Live AFK Grind Campaign & 5s Auto-Continue (`src/ui/views/battleView.ts`, `src/ui/arena2dProRenderer.ts`)**: Continuous live hero-vs-creep skirmish powering the AFK Bounty Chest with flying Gold & Essence orbs, interactive Story Map modal, 1-click **Recommended Squad** builder in Prepare/Heroes, and toggleable **5-second Auto-Continue countdown** on Victory.
- **Tavern Overhaul (`src/ui/views/summonView.ts`)**: Segmented sub-tabs (`Altar`, `Wishlist`, `Exchange`, `Shop`), animated SVG **Arcane Genie** lamp spell-cast ceremony (with `Skip Animation` toggle), **Pokemon-style 3D card flip reveal** with tier-colored backs (`SSR` blazing orange, `UR` white prismatic), Portrait + Name Wishlist cards, and upgraded Alchemy Exchange & Shard Shop.
- **Resonating Crystal & Gear Armory (`src/ui/views/crystalView.ts`, `src/ui/gearIcons.ts`)**: Clean Crystal Core display + visual Portrait Hero Picker modal, plus **16 custom SVG Gear Icons** across all 4 slots and 4 rarities.
- **Heroes Gallery & Showcase Overhaul (`src/ui/views/squadView.ts`, `src/data/heroLore.ts`)**: Unique Dota-inspired lore, quotes & themed backdrops for all 30 units, smooth entrance transitions, `Stats & Lore` | `Gear` | `Skills` tabs, and a sticky **Bottom-Center `LEVEL UP` / `+5` / `ASCEND` dock**.

---

## [0.4.0] - 2026-12-01 — Hero Action Choreography & 22/30 Painted Art

- **Playable Snapshot**: `./versions/v0.4.0/index.html`
- Added 9-mode hero choreography (`melee_charge`, `leap_slam`, `blink_strike`, `omnislash_chain`, `spin_advance`, `throw_cast`, `beam_fire`, `spell_channel`, `ranged_shoot`), ghost afterimages, landing-synced shockwaves, and 22/30 AI-painted Dota 2 hero sprites.

---

## [0.3.5] - 2026-12-01 — Complete 30-Unit / 111-Skill Dota 2 VFX System

- **Playable Snapshot**: `./versions/v0.3.5/index.html`
- Complete 6-primitive VFX engine (`projectile`, `melee_slash`, `aoe_zone`, `cc_status`, `heal_shield`, `floating_text`) covering all 30 units and 111 skills referencing `dota2.com/heroes`.

---

## [0.3.0] - 2026-12-01 — AFK Arena Mobile UI, Dota 2 Art & Signature VFX

- **Git Tag**: `v0.3.0`
- **Playable Snapshot**: `./versions/v0.3.0/index.html`

### Added & Upgraded
- **Non-Blocky 2D Character Art (30 Units + Arena Backdrop)**: 9 AI-painted hero/creep WebP pairs + `arena_backdrop.webp` alongside 21 cel-shaded curved-Bezier 2D WebP sprites & portraits (`scripts/render-painted-heroes.mjs`, `scripts/process-hero-art.mjs`), plus optional Steam Blender `.glb` 3D pipeline (`blender/generate_dota_afk_models.py`).
- **Authentic Dota 2 Attributes, Stats & Signature Spell VFX**: Added `primaryAttr` (`STR`/`AGI`/`INT`/`UNI`) and `dotaAttrs` across all 30 units (`src/data/units.json`), deterministic 4-hit Axe `Counter Helix` + `Culling Blade` reset, Faceless Void `Chronosphere` time-freeze (`frozenRemainingSec`), Juggernaut `Omnislash` invulnerability & blinks, Ogre `Multicast x2/x3/x4`, and dedicated 2D spell VFX renderer (`src/ui/skillVfx.ts`, `src/ui/arena2dProRenderer.ts`).
- **AFK Arena 9:16 Mobile Game Console & Progression**: Centered mobile portrait shell (plus optional Desktop Wide mode in Config), 5-tab bottom dock (`Tavern`, `Crystal`, `Campaign`, `Heroes`, `Config`), Campaign Hub idle diorama + floating glowing AFK Chest, Pre-Battle Formation sheet, Live 5v5 Battle HUD with `AUTO`/`MAN` & 5 interactive Bottom Hero Ultimate Portrait Cards, Resonating Crystal + 4-slot Gear Armory (`src/ui/views/crystalView.ts`, `src/engine/gear.ts`), Hero Detail with free Lv Reset, and Weighted Wishlist gacha (`src/engine/gacha.ts`).

### Verification Metrics
- Typecheck: `tsc --noEmit` (0 errors)
- Unit Tests: `28 passed` across 6 Vitest files (`roster.test.ts`, `combat.test.ts`, `gearCrystal.test.ts`, `gacha.test.ts`, `progression.test.ts`, `afkStorage.test.ts`)
- Browser E2E: `0` console/page/network errors and `0` horizontal overflow on mobile (`390x844`) & desktop (`1280x800`)
- Milestone Screenshots: `public/versions/v0.3.0/screenshots/` (`campaign-hub-mobile.png`, `victory-battle-mobile.png`)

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
