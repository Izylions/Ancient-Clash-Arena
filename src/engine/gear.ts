import type { GameRules, GearItem, GearRarity, GearSlot, GearStats, OwnedUnit, SaveState } from '../types/game';
import { createRng, type SeededRng } from './rng';

export const GEAR_SLOTS: readonly GearSlot[] = ['weapon', 'helm', 'armor', 'boots'];

const GEAR_RARITY_MULT: Record<GearRarity, number> = {
  common: 1.0,
  rare: 1.55,
  epic: 2.35,
  mythic: 3.4,
};

const GEAR_TEMPLATES: Record<GearSlot, { names: Record<GearRarity, string>; base: GearStats }> = {
  weapon: {
    names: {
      common: 'Iron Broadblade',
      rare: 'Phase Blade',
      epic: 'Desolator Edge',
      mythic: 'Divine Rapier Shard',
    },
    base: { atk: 20, critChance: 0.025 },
  },
  helm: {
    names: {
      common: 'Ironwood Helm',
      rare: 'Helm of Dominator',
      epic: 'Hood of Defiance',
      mythic: 'Satanic Crown',
    },
    base: { hp: 165, def: 7 },
  },
  armor: {
    names: {
      common: 'Chainmail Vest',
      rare: 'Vanguard Plate',
      epic: 'Crimson Guard',
      mythic: 'Assault Cuirass',
    },
    base: { hp: 230, def: 11 },
  },
  boots: {
    names: {
      common: 'Boots of Speed',
      rare: 'Power Treads',
      epic: 'Arcane Greaves',
      mythic: 'Boots of Travel',
    },
    base: { spd: 9, atk: 8, hp: 70 },
  },
};

export function emptyUnitGear(): Record<GearSlot, string | null> {
  return { weapon: null, helm: null, armor: null, boots: null };
}

export function createGearItem(
  id: string,
  slot: GearSlot,
  rarity: GearRarity,
  level = 1,
): GearItem {
  const tmpl = GEAR_TEMPLATES[slot];
  const mult = GEAR_RARITY_MULT[rarity];
  return {
    id,
    name: tmpl.names[rarity],
    slot,
    rarity,
    level,
    stats: {
      hp: tmpl.base.hp ? Math.round(tmpl.base.hp * mult) : undefined,
      atk: tmpl.base.atk ? Math.round(tmpl.base.atk * mult) : undefined,
      def: tmpl.base.def ? Math.round(tmpl.base.def * mult) : undefined,
      spd: tmpl.base.spd ? Math.round(tmpl.base.spd * (1 + (mult - 1) * 0.45)) : undefined,
      critChance: tmpl.base.critChance
        ? Number((tmpl.base.critChance * (1 + (mult - 1) * 0.4)).toFixed(3))
        : undefined,
    },
  };
}

export function createStarterGear(): Record<string, GearItem> {
  const items = [
    createGearItem('starter_weapon_rare', 'weapon', 'rare', 1),
    createGearItem('starter_armor_rare', 'armor', 'rare', 1),
    createGearItem('starter_helm_common', 'helm', 'common', 1),
    createGearItem('starter_boots_common', 'boots', 'common', 1),
    createGearItem('starter_weapon_common', 'weapon', 'common', 1),
    createGearItem('starter_armor_common', 'armor', 'common', 1),
  ];
  return Object.fromEntries(items.map((i) => [i.id, i]));
}

export function getScaledGearStats(item: GearItem, rules: GameRules): GearStats {
  const scale = 1 + Math.max(0, item.level - 1) * rules.gear.statScalePerLevel;
  return {
    hp: item.stats.hp ? Math.round(item.stats.hp * scale) : 0,
    atk: item.stats.atk ? Math.round(item.stats.atk * scale) : 0,
    def: item.stats.def ? Math.round(item.stats.def * scale) : 0,
    spd: item.stats.spd ? Math.round(item.stats.spd * (1 + (scale - 1) * 0.4)) : 0,
    critChance: item.stats.critChance ? Number((item.stats.critChance * (1 + (scale - 1) * 0.25)).toFixed(4)) : 0,
  };
}

export function getGearScore(item: GearItem, rules: GameRules): number {
  const st = getScaledGearStats(item, rules);
  return (st.hp ?? 0) * 0.16 + (st.atk ?? 0) * 2.5 + (st.def ?? 0) * 2.2 + (st.spd ?? 0) * 1.4 + (st.critChance ?? 0) * 220;
}

export function computeGearBonusStats(
  owned: OwnedUnit,
  gearInventory: Record<string, GearItem>,
  rules: GameRules,
): Required<GearStats> {
  const total: Required<GearStats> = { hp: 0, atk: 0, def: 0, spd: 0, critChance: 0 };
  for (const slot of GEAR_SLOTS) {
    const gid = owned.gear?.[slot];
    if (!gid) continue;
    const item = gearInventory[gid];
    if (!item) continue;
    const st = getScaledGearStats(item, rules);
    total.hp += st.hp ?? 0;
    total.atk += st.atk ?? 0;
    total.def += st.def ?? 0;
    total.spd += st.spd ?? 0;
    total.critChance += st.critChance ?? 0;
  }
  return total;
}

export function getEquippedOwnerMap(state: SaveState): Map<string, string> {
  const map = new Map<string, string>();
  for (const [unitId, owned] of Object.entries(state.owned)) {
    for (const slot of GEAR_SLOTS) {
      const gid = owned.gear?.[slot];
      if (gid) map.set(gid, unitId);
    }
  }
  return map;
}

export function equipGear(state: SaveState, unitId: string, gearId: string): { ok: boolean; message: string } {
  const owned = state.owned[unitId];
  const item = state.gearInventory[gearId];
  if (!owned || !item) return { ok: false, message: 'Hero or gear piece not found.' };

  // Unequip from previous owner if equipped elsewhere
  for (const other of Object.values(state.owned)) {
    if (other.gear[item.slot] === gearId) {
      other.gear[item.slot] = null;
    }
  }

  owned.gear[item.slot] = gearId;
  return { ok: true, message: `Equipped ${item.name} (${item.slot}).` };
}

export function unequipGear(state: SaveState, unitId: string, slot: GearSlot): { ok: boolean; message: string } {
  const owned = state.owned[unitId];
  if (!owned) return { ok: false, message: 'Hero not found.' };
  if (!owned.gear[slot]) return { ok: false, message: 'Slot is already empty.' };
  owned.gear[slot] = null;
  return { ok: true, message: `Unequipped ${slot} gear.` };
}

export function autoEquipBestGear(
  state: SaveState,
  unitId: string,
  rules: GameRules,
): { ok: boolean; message: string; equippedCount: number } {
  const owned = state.owned[unitId];
  if (!owned) return { ok: false, message: 'Hero not found.', equippedCount: 0 };

  const ownerMap = getEquippedOwnerMap(state);
  let equippedCount = 0;

  for (const slot of GEAR_SLOTS) {
    const currentId = owned.gear[slot];
    const currentItem = currentId ? state.gearInventory[currentId] : undefined;
    const currentScore = currentItem ? getGearScore(currentItem, rules) : -1;

    const candidates = Object.values(state.gearInventory)
      .filter((item) => item.slot === slot && (!ownerMap.has(item.id) || ownerMap.get(item.id) === unitId))
      .sort((a, b) => getGearScore(b, rules) - getGearScore(a, rules));

    const best = candidates[0];
    if (best && getGearScore(best, rules) > currentScore) {
      owned.gear[slot] = best.id;
      ownerMap.set(best.id, unitId);
      equippedCount += 1;
    }
  }

  return {
    ok: equippedCount > 0,
    message: equippedCount > 0 ? `Auto-equipped ${equippedCount} best gear piece(s).` : 'Already wearing best available gear.',
    equippedCount,
  };
}

export function getGearUpgradeCost(level: number, rules: GameRules): number {
  return Math.round(rules.gear.upgradeBaseGold * Math.pow(rules.gear.upgradeGoldGrowth, Math.max(0, level - 1)));
}

export function upgradeGearItem(
  state: SaveState,
  gearId: string,
  rules: GameRules,
): { ok: boolean; message: string } {
  const item = state.gearInventory[gearId];
  if (!item) return { ok: false, message: 'Gear item not found.' };
  if (item.level >= rules.gear.maxLevel) {
    return { ok: false, message: `${item.name} is already at max Lv ${rules.gear.maxLevel}.` };
  }
  const cost = getGearUpgradeCost(item.level, rules);
  if (state.gold < cost) {
    return { ok: false, message: `Need ${cost} Gold to enhance ${item.name}.` };
  }
  state.gold -= cost;
  item.level += 1;
  return { ok: true, message: `Enhanced ${item.name} to Lv ${item.level}!` };
}

export function rollStageGearDrop(
  stage: number,
  rng: SeededRng = createRng(),
  idPrefix = `gear_${Date.now()}`,
): GearItem {
  const slot = rng.pick(GEAR_SLOTS);
  const roll = rng.next();
  let rarity: GearRarity = 'common';
  if (stage >= 12) {
    rarity = roll < 0.18 ? 'mythic' : roll < 0.65 ? 'epic' : 'rare';
  } else if (stage >= 5) {
    rarity = roll < 0.28 ? 'epic' : roll < 0.8 ? 'rare' : 'common';
  } else {
    rarity = roll < 0.35 ? 'rare' : 'common';
  }
  const id = `${idPrefix}_${slot}_${rng.int(100, 999)}`;
  return createGearItem(id, slot, rarity, 1);
}
