# Ancient Clash: AFK

An AFK Arena-inspired 5v5 tactical auto-battler with **30 Dota 2-inspired heroes, creeps, and neutral units**, **painted non-blocky 2D character illustrations + WebP portraits**, **authentic Dota 2 signature spell VFX** (Chronosphere time-freeze, Omnislash invulnerable blinks, Berserker's Call + Counter Helix + Culling Blade, Laguna Blade, Black Hole, Ravage, Invoker Orbs), a **9:16 portrait mobile game UI**, Resonating Crystal sync, 4-slot Gear Armory, Wishlist gacha, configurable exchange ladder, and a chronological version comparator (`./versions/`).

## Quick Start

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — start Vite development server
- `npm run typecheck` — run TypeScript compiler checks (`tsc --noEmit`)
- `npm test` — run Vitest automated test suites
- `npm run build` — verify TypeScript and build production bundle into `dist/`
- `npm run snapshot` — capture an immutable build into `public/versions/` for side-by-side comparison

## Character Art & Blender Pipeline

- **Painted 2D Sprites & Portraits (Primary UI + Arena)**:
  - `public/assets/heroes/<id>.webp` (`384x384` transparent cutout sprites)
  - `public/assets/portraits/<id>.webp` (`256x256` upper-body portraits)
  - `public/assets/art/arena_backdrop.webp` (`720x1280` vertical Radiant vs Dire valley backdrop)
  - `scripts/render-painted-heroes.mjs` generates cel-shaded WebP sprites & portraits (preserving existing AI-painted WebP assets unless `--force` is passed).
  - `scripts/process-hero-art.mjs` chroma-keys and crops raw illustration images into WebP sprites & portraits (`node scripts/process-hero-art.mjs <input> <hero_id>`).
- **3D Blender `.glb` Models (Optional Inspect & 3D Toggle)**:
  - `blender/generate_dota_afk_models.py` generates rigged & animated `.glb` assets (`public/assets/models/*.glb`) viewable in the Hero Detail `View 3D Model` modal or `3D` battle toggle.
