import baseRulesJson from '../config/rules.json';
import type { ExchangeRecipeKey, GameRules, Rarity, RulesOverrides } from '../types/game';

const RARITIES: readonly Rarity[] = ['R', 'SR', 'SSR', 'UR'];
const RECIPE_KEYS: readonly ExchangeRecipeKey[] = ['R_TO_SR', 'SR_TO_SSR', 'SSR_TO_UR'];

export function getBaseRules(): GameRules {
  return structuredClone(baseRulesJson as unknown as GameRules);
}

function clampInt(value: unknown, fallback: number, min: number, max: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.max(min, Math.min(max, Math.round(value)));
}

function clampFloat(value: unknown, fallback: number, min: number, max: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.max(min, Math.min(max, value));
}

/**
 * Merges base rules.json with sanitized user overrides so balance sliders remain valid.
 */
export function buildEffectiveRules(overrides?: RulesOverrides): GameRules {
  const rules = getBaseRules();
  if (!overrides) return rules;

  if (overrides.exchangeLadder) {
    for (const key of RECIPE_KEYS) {
      const patch = overrides.exchangeLadder[key];
      if (!patch) continue;
      rules.exchange.ladder[key].cost = clampInt(patch.cost, rules.exchange.ladder[key].cost, 1, 9999);
      rules.exchange.ladder[key].output = clampInt(patch.output, rules.exchange.ladder[key].output, 1, 50);
    }
  }

  if (overrides.summonRates) {
    const raw: Record<Rarity, number> = {
      R: clampFloat(overrides.summonRates.R, rules.summon.rates.R, 0, 1),
      SR: clampFloat(overrides.summonRates.SR, rules.summon.rates.SR, 0, 1),
      SSR: clampFloat(overrides.summonRates.SSR, rules.summon.rates.SSR, 0, 1),
      UR: clampFloat(overrides.summonRates.UR, rules.summon.rates.UR, 0, 1),
    };
    const total = RARITIES.reduce((acc, r) => acc + raw[r], 0);
    if (total > 0) {
      for (const r of RARITIES) {
        rules.summon.rates[r] = Number((raw[r] / total).toFixed(6));
      }
    }
  }

  if (overrides.summonPity) {
    rules.summon.pity.srOrHigherEvery = clampInt(
      overrides.summonPity.srOrHigherEvery,
      rules.summon.pity.srOrHigherEvery,
      2,
      50,
    );
    rules.summon.pity.ssrPityThreshold = clampInt(
      overrides.summonPity.ssrPityThreshold,
      rules.summon.pity.ssrPityThreshold,
      5,
      150,
    );
    rules.summon.pity.urPityThreshold = clampInt(
      overrides.summonPity.urPityThreshold,
      rules.summon.pity.urPityThreshold,
      10,
      300,
    );
  }

  if (overrides.combat) {
    rules.combat.armorFormulaK = clampInt(overrides.combat.armorFormulaK, rules.combat.armorFormulaK, 20, 500);
    rules.combat.maxDurationSec = clampInt(overrides.combat.maxDurationSec, rules.combat.maxDurationSec, 20, 300);
  }

  if (overrides.afk) {
    rules.afk.maxOfflineHours = clampFloat(overrides.afk.maxOfflineHours, rules.afk.maxOfflineHours, 1, 72);
    rules.afk.baseGoldPerMinute = clampFloat(overrides.afk.baseGoldPerMinute, rules.afk.baseGoldPerMinute, 5, 5000);
    rules.afk.baseXpPerMinute = clampFloat(overrides.afk.baseXpPerMinute, rules.afk.baseXpPerMinute, 5, 5000);
  }

  if (overrides.wishlistWeight !== undefined) {
    rules.summon.wishlistWeight = clampFloat(overrides.wishlistWeight, rules.summon.wishlistWeight, 0.1, 1.0);
  }
  if (overrides.resetHeroCostGold !== undefined) {
    rules.progression.resetHeroCostGold = clampInt(
      overrides.resetHeroCostGold,
      rules.progression.resetHeroCostGold,
      0,
      100000,
    );
  }
  if (overrides.subTierMultiplierBonus !== undefined) {
    rules.progression.subTierMultiplierBonus = clampFloat(
      overrides.subTierMultiplierBonus,
      rules.progression.subTierMultiplierBonus,
      0,
      0.5,
    );
  }

  return rules;
}

export function exportRulesJson(rules: GameRules): string {
  return JSON.stringify(rules, null, 2);
}
