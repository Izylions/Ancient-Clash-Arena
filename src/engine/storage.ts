import type { CustomUnitAssets, GameRules, OwnedUnit, SaveState, UnitDef } from '../types/game';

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
      owned[id] = { unitId: id, level: 1, star: 1, copies: 0 };
    }
  }

  const squad: (string | null)[] = Array.from({ length: rules.squadSize }, (_, idx) => {
    const candidate = rules.starter.squad[idx];
    return candidate && owned[candidate] ? candidate : null;
  });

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
    rulesOverrides: {},
    customUnitAssets: {},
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

  const owned: Record<string, OwnedUnit> = {};
  if (data.owned && typeof data.owned === 'object') {
    for (const [id, entry] of Object.entries(data.owned)) {
      if (!validUnitIds.has(id) || !entry || typeof entry !== 'object') continue;
      const star = Math.max(1, Math.min(rules.progression.maxStar, Math.floor(sanitizeNumber(entry.star, 1, 1))));
      const level = Math.max(1, Math.min(rules.progression.maxLevel, Math.floor(sanitizeNumber(entry.level, 1, 1))));
      const copies = Math.floor(sanitizeNumber(entry.copies, 0, 0));
      owned[id] = { unitId: id, level, star, copies };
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
    rulesOverrides:
      data.rulesOverrides && typeof data.rulesOverrides === 'object' ? data.rulesOverrides : {},
    customUnitAssets,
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
