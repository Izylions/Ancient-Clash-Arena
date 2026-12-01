import { describe, expect, it } from 'vitest';
import unitsJson from '../data/units.json';
import { exchangeCards, getFodderCopiesByRarity, performSummon } from '../engine/gacha';
import { emptyUnitGear } from '../engine/gear';
import { createRng } from '../engine/rng';
import { buildEffectiveRules, getBaseRules } from '../engine/rulesManager';
import { createInitialSave } from '../engine/storage';
import type { UnitDef } from '../types/game';

const units = unitsJson as unknown as UnitDef[];
const rules = getBaseRules();

describe('Gacha, Pity, Overflow & Card Exchange Ladder', () => {
  it('sums base pull rates to 1.0', () => {
    const sum =
      rules.summon.rates.R +
      rules.summon.rates.SR +
      rules.summon.rates.SSR +
      rules.summon.rates.UR;
    expect(sum).toBeCloseTo(1.0, 5);
  });

  it('guarantees SR+ within 10 pulls, SSR at 30, and UR at 80', () => {
    const state = createInitialSave(rules, units, 1000);
    state.tickets = 200;
    const rng = createRng(777);

    const ten = performSummon(state, 10, rules, units, rng);
    expect(ten.ok).toBe(true);
    expect(ten.results.some((r) => r.rarity !== 'R')).toBe(true);

    // Force UR pity threshold check
    state.pity.sinceUr = rules.summon.pity.urPityThreshold - 1;
    const urPull = performSummon(state, 1, rules, units, rng);
    expect(urPull.results[0]?.rarity).toBe('UR');
    expect(urPull.results[0]?.pityTriggered).toBe('UR');
    expect(state.pity.sinceUr).toBe(0);

    // Force SSR pity threshold check
    state.pity.sinceSsr = rules.summon.pity.ssrPityThreshold - 1;
    state.pity.sinceUr = 5;
    const ssrPull = performSummon(state, 1, rules, units, rng);
    expect(ssrPull.results[0]?.rarity).toBe('SSR');
    expect(ssrPull.results[0]?.pityTriggered).toBe('SSR');
    expect(state.pity.sinceSsr).toBe(0);
  });

  it('converts duplicate cards above ★5 max star into Arcane Shards', () => {
    const customRules = buildEffectiveRules({
      summonRates: { R: 1, SR: 0, SSR: 0, UR: 0 },
      summonPity: { srOrHigherEvery: 50, ssrPityThreshold: 100, urPityThreshold: 200 },
    });
    const state = createInitialSave(customRules, units, 1000);
    for (const u of units.filter((x) => x.rarity === 'R')) {
      state.owned[u.id] = {
        unitId: u.id,
        level: 100,
        star: 5,
        subTier: 0,
        copies: 0,
        gear: emptyUnitGear(),
      };
    }
    const shardsBefore = state.shards;
    const pull = performSummon(state, 1, customRules, units, createRng(12));
    expect(pull.results[0]?.status).toBe('overflow_shards');
    expect(state.shards).toBe(shardsBefore + customRules.summon.overflowShardsByRarity.R);
  });

  it('exchanges 100 R -> 1 SR, 10 SR -> 1 SSR, 10 SSR -> 1 UR without deleting base owned units', () => {
    const state = createInitialSave(rules, units, 1000);
    state.owned.melee_creep = {
      unitId: 'melee_creep',
      level: 10,
      star: 1,
      subTier: 0,
      copies: 60,
      gear: emptyUnitGear(),
    };
    state.owned.ranged_creep = {
      unitId: 'ranged_creep',
      level: 5,
      star: 1,
      subTier: 0,
      copies: 40,
      gear: emptyUnitGear(),
    };

    expect(getFodderCopiesByRarity(state, 'R', units)).toBe(100);

    const rToSr = exchangeCards(state, 'R_TO_SR', rules, units, createRng(99), 'lina');
    expect(rToSr.ok).toBe(true);
    expect(getFodderCopiesByRarity(state, 'R', units)).toBe(0);
    expect(state.owned.melee_creep).toBeDefined();
    expect(state.owned.ranged_creep).toBeDefined();
    expect(state.owned.lina).toBeDefined();

    // Test SR -> SSR (10)
    state.owned.lina!.copies = 10;
    const srToSsr = exchangeCards(state, 'SR_TO_SSR', rules, units, createRng(99), 'enigma');
    expect(srToSsr.ok).toBe(true);
    expect(state.owned.lina!.copies).toBe(0);
    expect(state.owned.enigma).toBeDefined();

    // Test SSR -> UR (10)
    state.owned.enigma!.copies = 10;
    const ssrToUr = exchangeCards(state, 'SSR_TO_UR', rules, units, createRng(99), 'wraith_king');
    expect(ssrToUr.ok).toBe(true);
    expect(state.owned.wraith_king).toBeDefined();
  });

  it('respects editable custom exchange rates from rulesOverrides', () => {
    const quickRules = buildEffectiveRules({
      exchangeLadder: { R_TO_SR: { cost: 10 } },
    });
    const state = createInitialSave(quickRules, units, 1000);
    state.owned.ranged_creep!.copies = 10;

    const ex = exchangeCards(state, 'R_TO_SR', quickRules, units, createRng(5));
    expect(ex.ok).toBe(true);
    expect(state.owned.ranged_creep!.copies).toBe(0);
  });
});
