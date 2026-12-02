import { describe, expect, it } from 'vitest';
import { HERO_LORE } from '../data/heroLore';
import unitsJson from '../data/units.json';
import { BattleSimulation } from '../engine/combat';
import { emptyUnitGear } from '../engine/gear';
import { createRng } from '../engine/rng';
import { getBaseRules } from '../engine/rulesManager';
import { createInitialSave, validateAndRepairSave } from '../engine/storage';
import {
  STORY_CHAPTERS,
  claimChapterMilestone,
  getChapterForStage,
  getChapterGateStatus,
  getStoryStageDefinition,
  isStageAccessible,
  recommendBestSquad,
  rollStageLoot,
} from '../engine/story';
import { getEffectiveHeroLevel } from '../engine/progression';
import type { UnitDef } from '../types/game';

const units = unitsJson as unknown as UnitDef[];
const rules = getBaseRules();

describe('v1.0.0 Story Mode, Chapters, Gates, Loot, Recommender & Lore', () => {
  it('defines contiguous Story Chapters 1..6 (Ch1=10, Ch2=13) and Endless Ch7+', () => {
    expect(STORY_CHAPTERS).toHaveLength(6);
    expect(STORY_CHAPTERS[0]?.stageCount).toBe(10);
    expect(STORY_CHAPTERS[0]?.bossStage).toBe(10);
    expect(STORY_CHAPTERS[1]?.stageCount).toBe(13);
    expect(STORY_CHAPTERS[1]?.startStage).toBe(11);
    expect(STORY_CHAPTERS[1]?.bossStage).toBe(23);

    for (let i = 1; i < STORY_CHAPTERS.length; i++) {
      const prev = STORY_CHAPTERS[i - 1]!;
      const cur = STORY_CHAPTERS[i]!;
      expect(cur.startStage).toBe(prev.bossStage + 1);
      expect(cur.bossStage).toBe(cur.startStage + cur.stageCount - 1);
    }

    const ch1Boss = getStoryStageDefinition(10, rules, units);
    expect(ch1Boss.chapter).toBe(1);
    expect(ch1Boss.subStage).toBe(10);
    expect(ch1Boss.isBoss).toBe(true);
    expect(ch1Boss.firstClearTickets).toBeGreaterThanOrEqual(4);

    const ch7 = getChapterForStage(85);
    expect(ch7.chapter.chapter).toBe(7);
    expect(ch7.subStage).toBe(2);
  });

  it('lets the fresh Lv1 starter squad clear Stage 1-1 cleanly', () => {
    const state = createInitialSave(rules, units, 1000);
    const stage1 = getStoryStageDefinition(1, rules, units);
    const player = state.squad
      .map((id, slot) => (id ? { unitId: id, level: 1, star: 1, slot } : null))
      .filter((x): x is NonNullable<typeof x> => x !== null);
    const enemy = stage1.enemies.map((e, slot) => ({
      unitId: e.unitId,
      level: e.level,
      star: e.star,
      slot,
    }));

    const sim = new BattleSimulation(player, enemy, units, rules, 1337 + 97);
    const res = sim.runToCompletion();
    expect(res.winner).toBe('player');
  });

  it('enforces Chapter 5 unlock gate (Ch4 cleared + 2 SSR/UR Lv 50+) including Resonating Crystal sync', () => {
    const state = createInitialSave(rules, units, 1000);
    expect(getChapterGateStatus(1, state, units, rules).unlocked).toBe(true);
    expect(getChapterGateStatus(5, state, units, rules).unlocked).toBe(false);

    // Clear Ch4 boss (stage 52) but lack 2 SSR/UR Lv 50+
    state.highestClearedStage = 52;
    state.owned.juggernaut = { unitId: 'juggernaut', level: 55, star: 3, subTier: 0, copies: 0, gear: emptyUnitGear() };
    state.owned.luna = { unitId: 'luna', level: 1, star: 3, subTier: 0, copies: 0, gear: emptyUnitGear() };
    expect(getChapterGateStatus(5, state, units, rules).unlocked).toBe(false);

    // Raise crystal sync level to 50 and slot Luna -> Ch5 unlocks!
    state.owned.axe!.level = 50;
    state.owned.melee_creep!.level = 50;
    state.owned.ogre_magi!.level = 50;
    state.owned.crystal_maiden!.level = 50;
    state.resonatingSlots[0] = 'luna';
    expect(getEffectiveHeroLevel(state, 'luna', rules)).toBe(50);

    const gate5 = getChapterGateStatus(5, state, units, rules);
    expect(gate5.unlocked).toBe(true);
    expect(isStageAccessible(53, state, units, rules).allowed).toBe(true);
  });

  it('rolls randomized stage drops, guarantees Boss Scrolls+Gear, and claims chapter chests once', () => {
    const rng = createRng(2026);
    const s1 = getStoryStageDefinition(1, rules, units);
    const lootA = rollStageLoot(s1, true, rng);
    const lootB = rollStageLoot(s1, true, createRng(9999));
    expect(lootA.gold).toBeGreaterThan(0);
    expect(lootA.xp).toBeGreaterThan(0);
    expect(lootA.gold).not.toBe(lootB.gold);

    const boss = getStoryStageDefinition(10, rules, units);
    const bossLoot = rollStageLoot(boss, true, createRng(55));
    expect(bossLoot.tickets).toBeGreaterThanOrEqual(4);
    expect(bossLoot.shards).toBeGreaterThan(0);
    expect(bossLoot.gear).not.toBeNull();

    const state = createInitialSave(rules, units, 1000);
    state.highestClearedStage = 10;
    const tixBefore = state.tickets;
    const c1 = claimChapterMilestone(state, 1, 'complete', units);
    expect(c1.ok).toBe(true);
    expect(state.tickets).toBe(tixBefore + STORY_CHAPTERS[0]!.completionReward.tickets);
    expect(c1.gear).toBeDefined();

    const c1Dup = claimChapterMilestone(state, 1, 'complete', units);
    expect(c1Dup.ok).toBe(false);
  });

  it('recommends an optimal synergized 5-hero squad placing tanks/melee in frontline', () => {
    const state = createInitialSave(rules, units, 1000);
    state.owned.wraith_king = { unitId: 'wraith_king', level: 40, star: 3, subTier: 0, copies: 0, gear: emptyUnitGear() };
    state.owned.invoker = { unitId: 'invoker', level: 40, star: 3, subTier: 0, copies: 0, gear: emptyUnitGear() };
    state.owned.omniknight = { unitId: 'omniknight', level: 40, star: 3, subTier: 0, copies: 0, gear: emptyUnitGear() };
    state.owned.axe!.level = 40;
    state.owned.drow_ranger = { unitId: 'drow_ranger', level: 40, star: 3, subTier: 0, copies: 0, gear: emptyUnitGear() };

    const stageDef = getStoryStageDefinition(10, rules, units);
    const rec = recommendBestSquad(state, stageDef, rules, units);
    expect(rec.squad.filter(Boolean)).toHaveLength(5);
    expect(rec.totalPower).toBeGreaterThan(0);

    const front0 = units.find((u) => u.id === rec.squad[0]);
    expect(front0?.range).toBe('melee');
  });

  it('provides unique Hero Lore for all 30 units and safely migrates legacy saves', () => {
    expect(units).toHaveLength(30);
    for (const u of units) {
      const lore = HERO_LORE[u.id];
      expect(lore, `Missing lore for ${u.id}`).toBeDefined();
      expect(lore!.realm.length).toBeGreaterThan(3);
      expect(lore!.quote.length).toBeGreaterThan(5);
      expect(lore!.bio.length).toBeGreaterThan(20);
    }

    const migrated = validateAndRepairSave({ version: 1, gold: 500 }, rules, units, 1000);
    expect(migrated.claimedChapterRewards).toEqual([]);
    expect(migrated.claimedSubChapterRewards).toEqual([]);
    expect(migrated.skipSummonAnim).toBe(false);
  });
});
