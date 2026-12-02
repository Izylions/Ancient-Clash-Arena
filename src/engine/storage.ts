import type {
  CustomUnitAssets,
  GameRules,
  GearItem,
  GearSlot,
  OwnedUnit,
  SaveState,
  UnitDef,
  WishlistConfig,
} from '../types/game';
import { createStarterGear, emptyUnitGear, GEAR_SLOTS } from './gear';

export interface StorageLike {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
  removeItem: (key: string) => void;
}

function getDefaultStorage(): StorageLike | null {
  try {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis && globalThis.localStorage) {
      return globalThis.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

export function createInitialSave(
  rules: GameRules,
  units: readonly UnitDef[],
  nowMs: number = Date.now(),
): SaveState {
  const validIds = new Set(units.map((u) => u.id));
  const owned: Record<string, OwnedUnit> = {};

  for (const id of rules.starter.ownedUnits) {
    if (validIds.has(id)) {
      owned[id] = {
        unitId: id,
        level: 1,
        star: 1,
        subTier: 0,
        copies: 0,
        gear: emptyUnitGear(),
      };
    }
  }

  const squad: (string | null)[] = Array.from({ length: rules.squadSize }, (_, idx) => {
    const candidate = rules.starter.squad[idx];
    return candidate && owned[candidate] ? candidate : null;
  });

  const gearInventory = createStarterGear();
  if (owned.axe) {
    owned.axe.gear.weapon = 'starter_weapon_rare';
    owned.axe.gear.armor = 'starter_armor_rare';
  }

  return {
    version: rules.version,
    gold: rules.starter.gold,
    xp: rules.starter.xp,
    tickets: rules.starter.tickets,
    shards: rules.starter.shards,
    currentStage: 1,
    highestClearedStage: 0,
    lastAfkClaimAt: nowMs,
    battleSpeed: 1,
    autoNextStage: false,
    pity: {
      sinceSr: 0,
      sinceSsr: 0,
      sinceUr: 0,
      totalPulls: 0,
    },
    owned,
    squad,
    gearInventory,
    resonatingSlots: Array.from({ length: rules.progression.resonatingSlotCount }, () => null),
    wishlist: { SR: [], SSR: [], UR: [] },
    rulesOverrides: {},
    customUnitAssets: {},
    claimedChapterRewards: [],
    claimedSubChapterRewards: [],
    skipSummonAnim: false,
  };
}

function sanitizeNumber(value: unknown, fallback: number, min = 0): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.max(min, value);
}

export function validateAndRepairSave(
  raw: unknown,
  rules: GameRules,
  units: readonly UnitDef[],
  nowMs: number = Date.now(),
): SaveState {
  const fresh = createInitialSave(rules, units, nowMs);
  if (!raw || typeof raw !== 'object') return fresh;

  const data = raw as Partial<SaveState>;
  const validUnitIds = new Set(units.map((u) => u.id));
  const unitMap = new Map(units.map((u) => [u.id, u]));

  const gearInventory: Record<string, GearItem> = {};
  if (data.gearInventory && typeof data.gearInventory === 'object') {
    for (const [gid, item] of Object.entries(data.gearInventory)) {
      if (!item || typeof item !== 'object') continue;
      if (!GEAR_SLOTS.includes(item.slot)) continue;
      gearInventory[gid] = {
        id: gid,
        name: typeof item.name === 'string' ? item.name : 'Forged Gear',
        slot: item.slot,
        rarity: item.rarity ?? 'common',
        level: Math.max(1, Math.min(rules.gear.maxLevel, Math.floor(sanitizeNumber(item.level, 1, 1)))),
        stats: item.stats && typeof item.stats === 'object' ? item.stats : {},
      };
    }
  }
  if (Object.keys(gearInventory).length === 0) {
    Object.assign(gearInventory, fresh.gearInventory);
  }

  const owned: Record<string, OwnedUnit> = {};
  if (data.owned && typeof data.owned === 'object') {
    for (const [id, entry] of Object.entries(data.owned)) {
      if (!validUnitIds.has(id) || !entry || typeof entry !== 'object') continue;
      const star = Math.max(1, Math.min(rules.progression.maxStar, Math.floor(sanitizeNumber(entry.star, 1, 1))));
      const def = unitMap.get(id);
      const maxSub = def ? rules.progression.maxSubTierByRarity[def.rarity] : 0;
      const subTier = Math.max(0, Math.min(maxSub, Math.floor(sanitizeNumber(entry.subTier, 0, 0))));
      const level = Math.max(1, Math.min(rules.progression.maxLevel, Math.floor(sanitizeNumber(entry.level, 1, 1))));
      const copies = Math.floor(sanitizeNumber(entry.copies, 0, 0));

      const gear = emptyUnitGear();
      if (entry.gear && typeof entry.gear === 'object') {
        for (const slot of GEAR_SLOTS) {
          const gid = (entry.gear as Record<GearSlot, unknown>)[slot];
          if (typeof gid === 'string' && gearInventory[gid] && gearInventory[gid].slot === slot) {
            gear[slot] = gid;
          }
        }
      }

      owned[id] = { unitId: id, level, star, subTier, copies, gear };
    }
  }

  if (Object.keys(owned).length === 0) {
    Object.assign(owned, fresh.owned);
  }

  const seenInSquad = new Set<string>();
  const squad: (string | null)[] = Array.from({ length: rules.squadSize }, (_, idx) => {
    const candidate = Array.isArray(data.squad) ? data.squad[idx] : fresh.squad[idx];
    if (typeof candidate === 'string' && owned[candidate] && !seenInSquad.has(candidate)) {
      seenInSquad.add(candidate);
      return candidate;
    }
    return null;
  });

  if (seenInSquad.size === 0) {
    const fallbackIds = Object.keys(owned).slice(0, rules.squadSize);
    fallbackIds.forEach((id, idx) => {
      squad[idx] = id;
    });
  }

  const seenCrystal = new Set<string>();
  const resonatingSlots: (string | null)[] = Array.from(
    { length: rules.progression.resonatingSlotCount },
    (_, idx) => {
      const candidate = Array.isArray(data.resonatingSlots) ? data.resonatingSlots[idx] : null;
      if (typeof candidate === 'string' && owned[candidate] && !seenCrystal.has(candidate)) {
        seenCrystal.add(candidate);
        return candidate;
      }
      return null;
    },
  );

  const sanitizeWish = (rarity: 'SR' | 'SSR' | 'UR', rawArr: unknown): string[] => {
    if (!Array.isArray(rawArr)) return [];
    const limit = rules.summon.wishlistLimits[rarity];
    const valid = rawArr.filter(
      (id): id is string =>
        typeof id === 'string' && unitMap.get(id)?.rarity === rarity,
    );
    return Array.from(new Set(valid)).slice(0, limit);
  };

  const wishlist: WishlistConfig = {
    SR: sanitizeWish('SR', data.wishlist?.SR),
    SSR: sanitizeWish('SSR', data.wishlist?.SSR),
    UR: sanitizeWish('UR', data.wishlist?.UR),
  };

  const customUnitAssets: Record<string, CustomUnitAssets> = {};
  if (data.customUnitAssets && typeof data.customUnitAssets === 'object') {
    for (const [id, asset] of Object.entries(data.customUnitAssets)) {
      if (!validUnitIds.has(id) || !asset || typeof asset !== 'object') continue;
      customUnitAssets[id] = {
        portraitUrl: typeof asset.portraitUrl === 'string' ? asset.portraitUrl : '',
        spriteUrl: typeof asset.spriteUrl === 'string' ? asset.spriteUrl : '',
      };
    }
  }

  const claimedChapterRewards = Array.isArray(data.claimedChapterRewards)
    ? Array.from(
        new Set(
          data.claimedChapterRewards.filter(
            (n): n is number => typeof n === 'number' && Number.isFinite(n) && n >= 1,
          ).map((n) => Math.floor(n)),
        ),
      )
    : [];

  const claimedSubChapterRewards = Array.isArray(data.claimedSubChapterRewards)
    ? Array.from(
        new Set(
          data.claimedSubChapterRewards.filter(
            (s): s is string => typeof s === 'string' && /^\d+-\d+$/.test(s),
          ),
        ),
      )
    : [];

  return {
    version: rules.version,
    gold: Math.floor(sanitizeNumber(data.gold, fresh.gold, 0)),
    xp: Math.floor(sanitizeNumber(data.xp, fresh.xp, 0)),
    tickets: Math.floor(sanitizeNumber(data.tickets, fresh.tickets, 0)),
    shards: Math.floor(sanitizeNumber(data.shards, fresh.shards, 0)),
    currentStage: Math.max(1, Math.floor(sanitizeNumber(data.currentStage, 1, 1))),
    highestClearedStage: Math.max(0, Math.floor(sanitizeNumber(data.highestClearedStage, 0, 0))),
    lastAfkClaimAt: sanitizeNumber(data.lastAfkClaimAt, nowMs, 0),
    battleSpeed: data.battleSpeed === 2 ? 2 : 1,
    autoNextStage: Boolean(data.autoNextStage),
    pity: {
      sinceSr: Math.floor(sanitizeNumber(data.pity?.sinceSr, 0, 0)),
      sinceSsr: Math.floor(sanitizeNumber(data.pity?.sinceSsr, 0, 0)),
      sinceUr: Math.floor(sanitizeNumber(data.pity?.sinceUr, 0, 0)),
      totalPulls: Math.floor(sanitizeNumber(data.pity?.totalPulls, 0, 0)),
    },
    owned,
    squad,
    gearInventory,
    resonatingSlots,
    wishlist,
    rulesOverrides:
      data.rulesOverrides && typeof data.rulesOverrides === 'object' ? data.rulesOverrides : {},
    customUnitAssets,
    claimedChapterRewards,
    claimedSubChapterRewards,
    skipSummonAnim: Boolean(data.skipSummonAnim),
  };
}

export function loadSaveState(
  rules: GameRules,
  units: readonly UnitDef[],
  storage: StorageLike | null = getDefaultStorage(),
  nowMs: number = Date.now(),
): SaveState {
  if (!storage) {
    return createInitialSave(rules, units, nowMs);
  }
  try {
    const raw = storage.getItem(rules.storageKey);
    if (!raw) return createInitialSave(rules, units, nowMs);
    const parsed = JSON.parse(raw);
    return validateAndRepairSave(parsed, rules, units, nowMs);
  } catch {
    return createInitialSave(rules, units, nowMs);
  }
}

export function saveGameState(
  state: SaveState,
  rules: GameRules,
  storage: StorageLike | null = getDefaultStorage(),
): boolean {
  if (!storage) return false;
  try {
    storage.setItem(rules.storageKey, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function resetSaveState(
  rules: GameRules,
  units: readonly UnitDef[],
  storage: StorageLike | null = getDefaultStorage(),
  nowMs: number = Date.now(),
): SaveState {
  try {
    storage?.removeItem(rules.storageKey);
  } catch {
    // Ignore storage removal errors
  }
  const fresh = createInitialSave(rules, units, nowMs);
  saveGameState(fresh, rules, storage);
  return fresh;
}
