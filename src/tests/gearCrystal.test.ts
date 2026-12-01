import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import unitsJson from '../data/units.json';
import { performSummon } from '../engine/gacha';
import {
  autoEquipBestGear,
  computeGearBonusStats,
  createGearItem,
  upgradeGearItem,
} from '../engine/gear';
import {
  computeUnitStats,
  getEffectiveHeroLevel,
  getResonatingCrystalLevel,
  levelUpUnit,
  resetHeroProgress,
  toggleResonatingSlot,
} from '../engine/progression';
import { createRng } from '../engine/rng';
import { buildEffectiveRules, getBaseRules } from '../engine/rulesManager';
import { createInitialSave, validateAndRepairSave } from '../engine/storage';
import type { UnitDef } from '../types/game';

const units = unitsJson as unknown as UnitDef[];
const rules = getBaseRules();

describe('Gear, Resonating Crystal, Hero Reset, Wishlist, v1 Migration & 30 .glb Models', () => {
  it('equips, auto-equips, upgrades 4 gear slots and boosts unit stats', () => {
    const state = createInitialSave(rules, units, 1000);
    state.gold = 50000;
    state.gearInventory.mythic_boots = createGearItem('mythic_boots', 'boots', 'mythic', 1);

    const axe = units.find((u) => u.id === 'axe')!;
    const beforeBonus = computeGearBonusStats(state.owned.axe!, state.gearInventory, rules);
    const beforeStats = computeUnitStats(axe, 1, 1, rules, 0, beforeBonus);

    const eq = autoEquipBestGear(state, 'axe', rules);
    expect(eq.ok).toBe(true);
    expect(state.owned.axe!.gear.boots).toBe('mythic_boots');

    const up = upgradeGearItem(state, 'mythic_boots', rules);
    expect(up.ok).toBe(true);
    expect(state.gearInventory.mythic_boots!.level).toBe(2);

    const afterBonus = computeGearBonusStats(state.owned.axe!, state.gearInventory, rules);
    const afterStats = computeUnitStats(axe, 1, 1, rules, 0, afterBonus);
    expect(afterStats.spd).toBeGreaterThan(beforeStats.spd);
    expect(afterStats.maxHp).toBeGreaterThan(beforeStats.maxHp);
  });

  it('syncs hero level to 5th highest owned hero via Resonating Crystal', () => {
    const state = createInitialSave(rules, units, 1000);
    state.owned.axe!.level = 25;
    state.owned.melee_creep!.level = 22;
    state.owned.ogre_magi!.level = 20;
    state.owned.crystal_maiden!.level = 18;
    state.owned.dazzle!.level = 15;
    state.owned.ranged_creep!.level = 1;

    expect(getResonatingCrystalLevel(state)).toBe(15);

    const res = toggleResonatingSlot(state, 'ranged_creep', 0, rules);
    expect(res.ok).toBe(true);
    expect(getEffectiveHeroLevel(state, 'ranged_creep', rules)).toBe(15);
  });

  it('resets hero level with 100% Gold and XP refund', () => {
    const state = createInitialSave(rules, units, 1000);
    state.gold = 5000;
    state.xp = 5000;
    const startGold = state.gold;
    const startXp = state.xp;

    levelUpUnit(state, 'axe', 5, rules);
    expect(state.owned.axe!.level).toBe(6);
    expect(state.gold).toBeLessThan(startGold);
    expect(state.xp).toBeLessThan(startXp);

    const reset = resetHeroProgress(state, 'axe', rules);
    expect(reset.ok).toBe(true);
    expect(state.owned.axe!.level).toBe(1);
    expect(state.gold).toBe(startGold);
    expect(state.xp).toBe(startXp);
    expect(state.owned.axe!.gear.weapon).toBeNull();
  });

  it('biases SR/SSR/UR pulls toward Wishlist heroes', () => {
    const srRules = buildEffectiveRules({
      summonRates: { R: 0, SR: 1, SSR: 0, UR: 0 },
      summonPity: { srOrHigherEvery: 100, ssrPityThreshold: 200, urPityThreshold: 300 },
      wishlistWeight: 0.85,
    });
    const state = createInitialSave(srRules, units, 1000);
    state.tickets = 100;
    state.wishlist.SR = ['lina'];

    let linaHits = 0;
    const rng = createRng(12345);
    for (let i = 0; i < 4; i++) {
      const res = performSummon(state, 10, srRules, units, rng);
      linaHits += res.results.filter((r) => r.unit.id === 'lina').length;
    }
    // Without wishlist expected ~4/40; with 85% wishlist weight expected ~34/40
    expect(linaHits).toBeGreaterThan(22);
  });

  it('migrates v1 save JSON cleanly without losing owned heroes or resources', () => {
    const legacyV1 = {
      version: 1,
      gold: 4321,
      xp: 987,
      tickets: 12,
      shards: 250,
      currentStage: 4,
      highestClearedStage: 3,
      lastAfkClaimAt: 1000,
      battleSpeed: 2,
      autoNextStage: true,
      pity: { sinceSr: 3, sinceSsr: 11, sinceUr: 22, totalPulls: 22 },
      owned: {
        axe: { unitId: 'axe', level: 14, star: 2, copies: 1 },
      },
      squad: ['axe', null, null, null, null],
    };

    const migrated = validateAndRepairSave(legacyV1, rules, units, 5000);
    expect(migrated.gold).toBe(4321);
    expect(migrated.owned.axe?.level).toBe(14);
    expect(migrated.owned.axe?.subTier).toBe(0);
    expect(migrated.owned.axe?.gear.weapon).toBeNull();
    expect(Object.keys(migrated.gearInventory).length).toBeGreaterThan(0);
    expect(migrated.resonatingSlots).toHaveLength(rules.progression.resonatingSlotCount);
  });

  it('verifies all 30 Blender .glb model files exist and are non-empty', () => {
    const modelsDir = path.resolve(process.cwd(), 'public', 'assets', 'models');
    for (const u of units) {
      const filePath = path.join(modelsDir, `${u.id}.glb`);
      expect(fs.existsSync(filePath), `Missing .glb for ${u.id}`).toBe(true);
      const stat = fs.statSync(filePath);
      expect(stat.size).toBeGreaterThan(4096);
    }
  });
});
