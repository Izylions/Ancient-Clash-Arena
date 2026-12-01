import { describe, expect, it } from 'vitest';
import unitsJson from '../data/units.json';
import { BattleSimulation } from '../engine/combat';
import {
  ascendUnit,
  computeUnitStats,
  evaluateSquadSynergies,
  getLevelCap,
  getUnlockedSkills,
  levelUpUnit,
} from '../engine/progression';
import { getBaseRules } from '../engine/rulesManager';
import { createInitialSave } from '../engine/storage';
import type { UnitDef } from '../types/game';

const units = unitsJson as unknown as UnitDef[];
const rules = getBaseRules();

describe('Progression, Star Tiers & Tactical Balance', () => {
  it('enforces level cap by star + sub-tier and raises cap after ascension', () => {
    const state = createInitialSave(rules, units, 1000);
    state.gold = 9999999;
    state.xp = 9999999;
    state.owned.axe!.copies = 3;

    const cap1 = getLevelCap(1, rules, 0);
    expect(cap1).toBe(30);

    levelUpUnit(state, 'axe', 50, rules);
    expect(state.owned.axe!.level).toBe(30);

    const blocked = levelUpUnit(state, 'axe', 1, rules);
    expect(blocked.ok).toBe(false);

    // ★1 -> ★1+ (subTier 1)
    const ascPlus = ascendUnit(state, 'axe', rules, units);
    expect(ascPlus.ok).toBe(true);
    expect(state.owned.axe!.star).toBe(1);
    expect(state.owned.axe!.subTier).toBe(1);
    expect(getLevelCap(1, rules, 1)).toBe(40);

    // ★1+ -> ★2
    const asc2 = ascendUnit(state, 'axe', rules, units);
    expect(asc2.ok).toBe(true);
    expect(state.owned.axe!.star).toBe(2);
    expect(state.owned.axe!.subTier).toBe(0);
    expect(getLevelCap(2, rules, 0)).toBe(50);

    const afterAsc = levelUpUnit(state, 'axe', 5, rules);
    expect(afterAsc.ok).toBe(true);
    expect(state.owned.axe!.level).toBe(35);
  });

  it('unlocks skills at explicit Level and Star thresholds', () => {
    const axe = units.find((u) => u.id === 'axe')!;
    expect(getUnlockedSkills(axe, 1, 1)).toHaveLength(1);
    expect(getUnlockedSkills(axe, 10, 1)).toHaveLength(1); // needs star 2
    expect(getUnlockedSkills(axe, 10, 2)).toHaveLength(2);
    expect(getUnlockedSkills(axe, 40, 4)).toHaveLength(4);
  });

  it('computes active squad synergies cleanly', () => {
    const pick = (ids: string[]) => ids.map((id) => units.find((u) => u.id === id)!);
    const syn = evaluateSquadSynergies(
      pick(['axe', 'centaur_warrunner', 'dazzle', 'crystal_maiden', 'lina']),
      rules,
    );
    const synIds = new Set(syn.map((s) => s.id));
    expect(synIds.has('vanguard')).toBe(true);
    expect(synIds.has('sustaining_grace')).toBe(true);
    expect(synIds.has('tactical_balance')).toBe(true);
  });

  it('allows higher-star synergized SR/SSR squad to defeat lower-star unsynergized UR squad', () => {
    // Synergized SR/SSR ★4 Lv55 (2 tanks + healer + support + dps)
    const srSsrTeam = [
      { unitId: 'axe', level: 55, star: 4, slot: 0 },
      { unitId: 'tidehunter', level: 55, star: 4, slot: 1 },
      { unitId: 'dazzle', level: 55, star: 4, slot: 2 },
      { unitId: 'crystal_maiden', level: 55, star: 4, slot: 3 },
      { unitId: 'juggernaut', level: 55, star: 4, slot: 4 },
    ];

    // Unsynergized UR ★2 Lv45 (heavy carries, no healer, lower stars)
    const urTeam = [
      { unitId: 'faceless_void', level: 45, star: 2, slot: 0 },
      { unitId: 'phantom_assassin', level: 45, star: 2, slot: 1 },
      { unitId: 'drow_ranger', level: 45, star: 2, slot: 2 },
      { unitId: 'tinker', level: 45, star: 2, slot: 3 },
      { unitId: 'invoker', level: 45, star: 2, slot: 4 },
    ];

    const sim = new BattleSimulation(srSsrTeam, urTeam, units, rules, 42);
    const result = sim.runToCompletion();
    expect(result.winner).toBe('player');

    // Also verify stats scale meaningfully with star
    const axe = units.find((u) => u.id === 'axe')!;
    const s1 = computeUnitStats(axe, 30, 1, rules);
    const s4 = computeUnitStats(axe, 55, 4, rules);
    expect(s4.maxHp).toBeGreaterThan(s1.maxHp * 2);
  });
});
