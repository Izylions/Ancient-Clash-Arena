import type {
  ExchangeRecipeKey,
  GameRules,
  Rarity,
  SaveState,
  ShardShopItem,
  SummonPullResult,
  UnitDef,
} from '../types/game';
import { emptyUnitGear } from './gear';
import { isMaxAscension } from './progression';
import { createRng, type SeededRng } from './rng';

const RARITY_ORDER: Record<Rarity, number> = {
  R: 0,
  SR: 1,
  SSR: 2,
  UR: 3,
};

function rollRarityByOdds(rates: Record<Rarity, number>, rng: SeededRng): Rarity {
  const roll = rng.next();
  const urCutoff = rates.UR;
  const ssrCutoff = urCutoff + rates.SSR;
  const srCutoff = ssrCutoff + rates.SR;

  if (roll < urCutoff) return 'UR';
  if (roll < ssrCutoff) return 'SSR';
  if (roll < srCutoff) return 'SR';
  return 'R';
}

function rollSrOrHigherByOdds(rates: Record<Rarity, number>, rng: SeededRng): Rarity {
  const pool = rates.SR + rates.SSR + rates.UR;
  if (pool <= 0) return 'SR';
  const roll = rng.next() * pool;
  if (roll < rates.UR) return 'UR';
  if (roll < rates.UR + rates.SSR) return 'SSR';
  return 'SR';
}

export function grantUnitCard(
  state: SaveState,
  unit: UnitDef,
  rules: GameRules,
  pityTriggered: 'UR' | 'SSR' | 'SR' | null = null,
): SummonPullResult {
  const existing = state.owned[unit.id];
  if (!existing) {
    state.owned[unit.id] = {
      unitId: unit.id,
      level: 1,
      star: 1,
      subTier: 0,
      copies: 0,
      gear: emptyUnitGear(),
    };
    return {
      unit,
      rarity: unit.rarity,
      status: 'new',
      shardsGranted: 0,
      pityTriggered,
    };
  }

  if (isMaxAscension(unit.rarity, existing.star, existing.subTier ?? 0, rules)) {
    const shardsGranted = rules.summon.overflowShardsByRarity[unit.rarity];
    state.shards += shardsGranted;
    return {
      unit,
      rarity: unit.rarity,
      status: 'overflow_shards',
      shardsGranted,
      pityTriggered,
    };
  }

  existing.copies += 1;
  return {
    unit,
    rarity: unit.rarity,
    status: 'copy',
    shardsGranted: 0,
    pityTriggered,
  };
}

export interface SummonOutcome {
  ok: boolean;
  message: string;
  results: SummonPullResult[];
}

export function performSummon(
  state: SaveState,
  count: 1 | 10,
  rules: GameRules,
  units: readonly UnitDef[],
  rng: SeededRng = createRng(),
): SummonOutcome {
  const ticketCost = count === 10 ? rules.summon.ticketCostTen : rules.summon.ticketCostSingle;
  if (state.tickets < ticketCost) {
    return {
      ok: false,
      message: `Need ${ticketCost} Summon Ticket${ticketCost > 1 ? 's' : ''}.`,
      results: [],
    };
  }

  const byRarity: Record<Rarity, UnitDef[]> = {
    R: units.filter((u) => u.rarity === 'R'),
    SR: units.filter((u) => u.rarity === 'SR'),
    SSR: units.filter((u) => u.rarity === 'SSR'),
    UR: units.filter((u) => u.rarity === 'UR'),
  };

  state.tickets -= ticketCost;
  const results: SummonPullResult[] = [];
  let batchSawSrPlus = false;

  for (let i = 0; i < count; i++) {
    state.pity.totalPulls += 1;
    state.pity.sinceSr += 1;
    state.pity.sinceSsr += 1;
    state.pity.sinceUr += 1;

    let rarity: Rarity;
    let pityTriggered: 'UR' | 'SSR' | 'SR' | null = null;

    if (state.pity.sinceUr >= rules.summon.pity.urPityThreshold) {
      rarity = 'UR';
      pityTriggered = 'UR';
    } else if (state.pity.sinceSsr >= rules.summon.pity.ssrPityThreshold) {
      rarity = 'SSR';
      pityTriggered = 'SSR';
    } else if (
      state.pity.sinceSr >= rules.summon.pity.srOrHigherEvery ||
      (count === 10 && i === 9 && !batchSawSrPlus)
    ) {
      rarity = rollSrOrHigherByOdds(rules.summon.rates, rng);
      pityTriggered = rarity === 'UR' ? 'UR' : rarity === 'SSR' ? 'SSR' : 'SR';
    } else {
      rarity = rollRarityByOdds(rules.summon.rates, rng);
    }

    if (RARITY_ORDER[rarity] >= RARITY_ORDER.SR) {
      state.pity.sinceSr = 0;
      batchSawSrPlus = true;
    }
    if (RARITY_ORDER[rarity] >= RARITY_ORDER.SSR) {
      state.pity.sinceSsr = 0;
    }
    if (rarity === 'UR') {
      state.pity.sinceUr = 0;
    }

    const pool = byRarity[rarity].length > 0 ? byRarity[rarity] : units;
    let picked: UnitDef;
    if (rarity !== 'R') {
      const wishIds = state.wishlist[rarity] ?? [];
      const wishPool = pool.filter((u) => wishIds.includes(u.id));
      if (wishPool.length > 0 && rng.next() < rules.summon.wishlistWeight) {
        picked = rng.pick(wishPool);
      } else {
        picked = rng.pick(pool);
      }
    } else {
      picked = rng.pick(pool);
    }
    results.push(grantUnitCard(state, picked, rules, pityTriggered));
  }

  return {
    ok: true,
    message: `Summoned ${count} hero card${count > 1 ? 's' : ''}.`,
    results,
  };
}

export function getFodderCopiesByRarity(
  state: SaveState,
  rarity: Rarity,
  units: readonly UnitDef[],
): number {
  const unitMap = new Map(units.map((u) => [u.id, u]));
  let total = 0;
  for (const owned of Object.values(state.owned)) {
    const def = unitMap.get(owned.unitId);
    if (def && def.rarity === rarity) {
      total += Math.max(0, owned.copies);
    }
  }
  return total;
}

export interface ExchangeOutcome {
  ok: boolean;
  message: string;
  results: SummonPullResult[];
}

/**
 * Exchanges spare duplicate copies of lower rarity into higher rarity hero cards.
 * Never consumes the base unlocked unit (owned.copies >= 0 remains intact).
 */
export function exchangeCards(
  state: SaveState,
  recipeKey: ExchangeRecipeKey,
  rules: GameRules,
  units: readonly UnitDef[],
  rng: SeededRng = createRng(),
  targetUnitId?: string,
): ExchangeOutcome {
  const recipe = rules.exchange.ladder[recipeKey];
  const available = getFodderCopiesByRarity(state, recipe.from, units);
  if (available < recipe.cost) {
    return {
      ok: false,
      message: `Need ${recipe.cost} spare ${recipe.from} copies (have ${available}).`,
      results: [],
    };
  }

  const unitMap = new Map(units.map((u) => [u.id, u]));
  const donors = Object.values(state.owned)
    .filter((o) => {
      const def = unitMap.get(o.unitId);
      return def?.rarity === recipe.from && o.copies > 0;
    })
    .sort((a, b) => {
      // Consume non-squad or lower-level copies first, then highest spare copies
      const aInSquad = state.squad.includes(a.unitId) ? 1 : 0;
      const bInSquad = state.squad.includes(b.unitId) ? 1 : 0;
      if (aInSquad !== bInSquad) return aInSquad - bInSquad;
      if (b.copies !== a.copies) return b.copies - a.copies;
      return a.unitId.localeCompare(b.unitId);
    });

  let remainingToDeduct = recipe.cost;
  for (const donor of donors) {
    if (remainingToDeduct <= 0) break;
    const take = Math.min(donor.copies, remainingToDeduct);
    donor.copies -= take;
    remainingToDeduct -= take;
  }

  const targetPool = units.filter((u) => u.rarity === recipe.to);
  const explicitTarget = targetUnitId ? targetPool.find((u) => u.id === targetUnitId) : undefined;
  const results: SummonPullResult[] = [];

  for (let i = 0; i < recipe.output; i++) {
    const granted = explicitTarget ?? rng.pick(targetPool);
    results.push(grantUnitCard(state, granted, rules, null));
  }

  return {
    ok: true,
    message: `Exchanged ${recipe.cost} ${recipe.from} copies for ${recipe.output} ${recipe.to} hero card!`,
    results,
  };
}

export function redeemShards(
  state: SaveState,
  item: ShardShopItem,
  rules: GameRules,
  units: readonly UnitDef[],
  rng: SeededRng = createRng(),
  targetUnitId?: string,
): { ok: boolean; message: string; result?: SummonPullResult } {
  const cost = rules.exchange.shardShop[item];
  if (state.shards < cost) {
    return { ok: false, message: `Need ${cost} Arcane Shards (have ${state.shards}).` };
  }

  state.shards -= cost;
  if (item === 'TICKET') {
    state.tickets += 1;
    return { ok: true, message: 'Redeemed 1 Summon Ticket.' };
  }

  const pool = units.filter((u) => u.rarity === item);
  const explicit = targetUnitId ? pool.find((u) => u.id === targetUnitId) : undefined;
  const chosen = explicit ?? rng.pick(pool);
  const result = grantUnitCard(state, chosen, rules, null);
  return {
    ok: true,
    message: `Crafted ${chosen.name} (${chosen.rarity})!`,
    result,
  };
}

export function buyTicketsWithGold(
  state: SaveState,
  count: number,
  rules: GameRules,
): { ok: boolean; message: string } {
  const qty = Math.max(1, Math.floor(count));
  const totalCost = qty * rules.summon.goldPerTicket;
  if (state.gold < totalCost) {
    return { ok: false, message: `Need ${totalCost} Gold for ${qty} ticket(s).` };
  }
  state.gold -= totalCost;
  state.tickets += qty;
  return { ok: true, message: `Purchased ${qty} Summon Ticket${qty > 1 ? 's' : ''}.` };
}
