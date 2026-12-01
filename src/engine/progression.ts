import type {
  ActiveSynergy,
  ComputedStats,
  GameRules,
  GearStats,
  PowerSpike,
  Rarity,
  Role,
  SaveState,
  SkillDef,
  UnitDef,
} from '../types/game';
import { computeGearBonusStats, emptyUnitGear } from './gear';

export function getUnitMap(units: readonly UnitDef[]): Map<string, UnitDef> {
  return new Map(units.map((u) => [u.id, u]));
}

export function getUnlockedSkills(unit: UnitDef, level: number, star: number): SkillDef[] {
  return unit.skills.filter((s) => level >= s.unlockLevel && star >= s.unlockStar);
}

export function getAscensionLabel(star: number, subTier = 0): string {
  return `★${Math.max(1, star)}${subTier > 0 ? '+' : ''}`;
}

export function getNextAscensionTarget(
  rarity: Rarity,
  currentStar: number,
  currentSubTier: number,
  rules: GameRules,
): { nextStar: number; nextSubTier: number; copiesNeeded: number } | null {
  const maxSub = rules.progression.maxSubTierByRarity[rarity] ?? 0;
  if (currentStar >= rules.progression.maxStar && currentSubTier >= maxSub) {
    return null;
  }

  let nextStar = currentStar;
  let nextSubTier = currentSubTier;
  if (currentSubTier < maxSub) {
    nextSubTier = currentSubTier + 1;
  } else {
    nextStar = currentStar + 1;
    nextSubTier = 0;
  }

  const key = `${nextStar}.${nextSubTier}`;
  const copiesNeeded =
    rules.progression.copiesToAscendTier[key] ??
    rules.progression.copiesToAscend[String(nextStar)] ??
    2;

  return { nextStar, nextSubTier, copiesNeeded };
}

export function isMaxAscension(
  rarity: Rarity,
  star: number,
  subTier: number,
  rules: GameRules,
): boolean {
  return getNextAscensionTarget(rarity, star, subTier, rules) === null;
}

export function getLevelCap(star: number, rules: GameRules, subTier = 0): number {
  const s = Math.max(1, Math.min(rules.progression.maxStar, Math.floor(star)));
  const sub = Math.max(0, Math.min(1, Math.floor(subTier)));
  const tierKey = `${s}.${sub}`;
  return (
    rules.progression.levelCapByTier[tierKey] ??
    rules.progression.levelCapByStar[String(s)] ??
    rules.progression.maxLevel
  );
}

export function getAscendCost(currentStar: number, rules: GameRules, currentSubTier = 0, rarity: Rarity = 'SR'): number | null {
  const next = getNextAscensionTarget(rarity, currentStar, currentSubTier, rules);
  return next ? next.copiesNeeded : null;
}

export function getLevelUpCost(currentLevel: number, rules: GameRules): { gold: number; xp: number } {
  const lvlIndex = Math.max(0, currentLevel - 1);
  const { baseGold, goldGrowth, baseXp, xpGrowth } = rules.progression.levelUpCost;
  return {
    gold: Math.round(baseGold * Math.pow(goldGrowth, lvlIndex)),
    xp: Math.round(baseXp * Math.pow(xpGrowth, lvlIndex)),
  };
}

export function getPowerSpikeFactor(spike: PowerSpike, level: number, rules: GameRules): number {
  const mod = rules.progression.powerSpikeModifiers[spike];
  if (level <= 35) return mod.early;
  if (level <= 70) return mod.mid;
  return mod.late;
}

export function getResonatingCrystalLevel(state: SaveState): number {
  const levels = Object.values(state.owned)
    .map((o) => o.level)
    .sort((a, b) => b - a);
  if (levels.length === 0) return 1;
  const idx = Math.min(4, levels.length - 1);
  return levels[idx] ?? 1;
}

export function getEffectiveHeroLevel(state: SaveState, unitId: string, rules: GameRules): number {
  const owned = state.owned[unitId];
  if (!owned) return 1;
  if (state.resonatingSlots.includes(unitId)) {
    const crystalLvl = getResonatingCrystalLevel(state);
    return Math.min(rules.progression.maxLevel, Math.max(owned.level, crystalLvl));
  }
  return owned.level;
}

export function toggleResonatingSlot(
  state: SaveState,
  unitId: string,
  slotIndex: number,
  rules: GameRules,
): { ok: boolean; message: string } {
  if (!state.owned[unitId]) {
    return { ok: false, message: 'Unlock hero before placing in Resonating Crystal.' };
  }
  const existingIdx = state.resonatingSlots.indexOf(unitId);
  if (existingIdx !== -1) {
    state.resonatingSlots[existingIdx] = null;
    return { ok: true, message: 'Removed hero from Resonating Crystal.' };
  }
  const targetIdx =
    slotIndex >= 0 && slotIndex < rules.progression.resonatingSlotCount
      ? slotIndex
      : state.resonatingSlots.findIndex((s) => s === null);
  if (targetIdx === -1) {
    return { ok: false, message: 'All Resonating Crystal slots are full. Remove one first.' };
  }
  state.resonatingSlots[targetIdx] = unitId;
  return {
    ok: true,
    message: `Synced hero to Resonating Crystal Lv ${getResonatingCrystalLevel(state)}.`,
  };
}

/**
 * Computes effective unit stats from base stats, level, star tier, sub-tier, power spike, passives, and gear.
 */
export function computeUnitStats(
  unit: UnitDef,
  level: number,
  star: number,
  rules: GameRules,
  subTier = 0,
  gearBonus?: GearStats,
): ComputedStats {
  const clampedLevel = Math.max(1, Math.min(rules.progression.maxLevel, level));
  const clampedStar = Math.max(1, Math.min(rules.progression.maxStar, star));
  const lvlDelta = clampedLevel - 1;
  const growth = rules.progression.levelGrowthPerLevel;
  const baseStarMult = rules.progression.starMultipliers[String(clampedStar)] ?? 1.0;
  const starMult = baseStarMult * (1 + (subTier > 0 ? rules.progression.subTierMultiplierBonus : 0));
  const spikeFactor = getPowerSpikeFactor(unit.powerSpike, clampedLevel, rules);

  let maxHp = unit.stats.hp * (1 + lvlDelta * growth.hp) * starMult * spikeFactor + (gearBonus?.hp ?? 0);
  let atk = unit.stats.atk * (1 + lvlDelta * growth.atk) * starMult * spikeFactor + (gearBonus?.atk ?? 0);
  let def = unit.stats.def * (1 + lvlDelta * growth.def) * (1 + (starMult - 1) * 0.72) + (gearBonus?.def ?? 0);
  let spd = unit.stats.spd * (1 + lvlDelta * growth.spd) * (1 + (clampedStar - 1) * 0.03) + (gearBonus?.spd ?? 0);
  let critChance = unit.stats.critChance + (gearBonus?.critChance ?? 0);
  let critMult = unit.stats.critMult;
  let energyGain = unit.stats.energyGain;
  let evasion = 0;
  let lifesteal = 0;
  let dmgReducePct = 0;
  let reflectPct = 0;
  let healBonusPct = 0;

  let hpPctBonus = 0;
  let atkPctBonus = 0;
  let defPctBonus = 0;
  let spdPctBonus = 0;
  let energyGainPctBonus = 0;

  const unlocked = getUnlockedSkills(unit, clampedLevel, clampedStar);
  for (const skill of unlocked) {
    const mods = skill.statMods;
    if (!mods) continue;
    hpPctBonus += mods.hpPct ?? 0;
    atkPctBonus += mods.atkPct ?? 0;
    defPctBonus += mods.defPct ?? 0;
    spdPctBonus += mods.spdPct ?? 0;
    critChance += mods.critChance ?? 0;
    critMult += mods.critMult ?? 0;
    energyGainPctBonus += mods.energyGainPct ?? 0;
    evasion += mods.evasion ?? 0;
    lifesteal += mods.lifesteal ?? 0;
    dmgReducePct += mods.dmgReducePct ?? 0;
    reflectPct += mods.reflectPct ?? 0;
    healBonusPct += mods.healBonusPct ?? 0;
  }

  maxHp = Math.round(maxHp * (1 + hpPctBonus));
  atk = Math.round(atk * (1 + atkPctBonus));
  def = Math.round(def * (1 + defPctBonus));
  spd = Math.round(spd * (1 + spdPctBonus));
  energyGain = Number((energyGain * (1 + energyGainPctBonus)).toFixed(3));
  critChance = Math.min(0.85, Math.max(0, critChance));
  evasion = Math.min(0.55, Math.max(0, evasion));
  dmgReducePct = Math.min(0.55, Math.max(0, dmgReducePct));

  const combatPower = Math.round(
    maxHp * 0.14 +
      atk * 2.5 +
      def * 2.2 +
      spd * 1.1 +
      critChance * 220 +
      unlocked.length * 65,
  );

  return {
    maxHp,
    atk,
    def,
    spd,
    critChance,
    critMult,
    energyGain,
    evasion,
    lifesteal,
    dmgReducePct,
    reflectPct,
    healBonusPct,
    combatPower,
  };
}

export function evaluateSquadSynergies(
  squadUnits: readonly UnitDef[],
  rules: GameRules,
): ActiveSynergy[] {
  const counts: Record<Role, number> = {
    tank: 0,
    dps: 0,
    healer: 0,
    control: 0,
    aoe: 0,
    support: 0,
  };
  for (const unit of squadUnits) {
    counts[unit.role] += 1;
  }

  const distinctRoles = (Object.values(counts) as number[]).filter((c) => c > 0).length;
  const active: ActiveSynergy[] = [];
  const syn = rules.combat.synergies;

  if (syn.vanguard && counts.tank >= 2) active.push(syn.vanguard);
  if (syn.arcane_tempo && counts.support + counts.control >= 2) active.push(syn.arcane_tempo);
  if (syn.sustaining_grace && counts.healer >= 1 && counts.tank >= 1) active.push(syn.sustaining_grace);
  if (syn.arcane_barrage && counts.aoe >= 2) active.push(syn.arcane_barrage);
  if (syn.precision_core && counts.dps >= 2) active.push(syn.precision_core);
  if (syn.tactical_balance && distinctRoles >= 4) active.push(syn.tactical_balance);

  return active;
}

export function computeSquadPower(
  state: SaveState,
  rules: GameRules,
  units: readonly UnitDef[],
): { totalPower: number; synergies: ActiveSynergy[] } {
  const unitMap = getUnitMap(units);
  const squadDefs: UnitDef[] = [];
  let sum = 0;

  for (const id of state.squad) {
    if (!id) continue;
    const def = unitMap.get(id);
    const owned = state.owned[id];
    if (!def || !owned) continue;
    squadDefs.push(def);
    const effLevel = getEffectiveHeroLevel(state, id, rules);
    const gearBonus = computeGearBonusStats(owned, state.gearInventory, rules);
    sum += computeUnitStats(def, effLevel, owned.star, rules, owned.subTier, gearBonus).combatPower;
  }

  const synergies = evaluateSquadSynergies(squadDefs, rules);
  const synergyFactor = 1 + synergies.length * 0.06;
  return {
    totalPower: Math.round(sum * synergyFactor),
    synergies,
  };
}

export interface ActionResult {
  ok: boolean;
  message: string;
  levelsGained?: number;
  newStar?: number;
  newSubTier?: number;
  refundedGold?: number;
  refundedXp?: number;
}

export function levelUpUnit(
  state: SaveState,
  unitId: string,
  times: number,
  rules: GameRules,
): ActionResult {
  const owned = state.owned[unitId];
  if (!owned) {
    return { ok: false, message: 'Unit is not unlocked yet.' };
  }

  const cap = getLevelCap(owned.star, rules, owned.subTier);
  if (owned.level >= cap) {
    return {
      ok: false,
      message: `Level capped at Lv ${cap} for ${getAscensionLabel(owned.star, owned.subTier)}. Ascend to unlock higher levels.`,
    };
  }

  let gained = 0;
  for (let i = 0; i < times; i++) {
    if (owned.level >= cap) break;
    const cost = getLevelUpCost(owned.level, rules);
    if (state.gold < cost.gold || state.xp < cost.xp) {
      if (gained === 0) {
        return {
          ok: false,
          message: `Need ${cost.gold} Gold and ${cost.xp} XP to reach Lv ${owned.level + 1}.`,
        };
      }
      break;
    }
    state.gold -= cost.gold;
    state.xp -= cost.xp;
    owned.level += 1;
    gained += 1;
  }

  return {
    ok: true,
    message: `Leveled up to Lv ${owned.level}.`,
    levelsGained: gained,
  };
}

export function ascendUnit(
  state: SaveState,
  unitId: string,
  rules: GameRules,
  units?: readonly UnitDef[],
): ActionResult {
  const owned = state.owned[unitId];
  if (!owned) {
    return { ok: false, message: 'Unit is not unlocked yet.' };
  }

  const rarity: Rarity = units?.find((u) => u.id === unitId)?.rarity ?? 'SR';
  const target = getNextAscensionTarget(rarity, owned.star, owned.subTier, rules);
  if (!target) {
    return { ok: false, message: `Unit is already at maximum ${getAscensionLabel(owned.star, owned.subTier)} ascension.` };
  }

  if (owned.copies < target.copiesNeeded) {
    return {
      ok: false,
      message: `Need ${target.copiesNeeded} spare copies (have ${owned.copies}).`,
    };
  }

  owned.copies -= target.copiesNeeded;
  owned.star = target.nextStar;
  owned.subTier = target.nextSubTier;
  const newCap = getLevelCap(owned.star, rules, owned.subTier);
  const label = getAscensionLabel(owned.star, owned.subTier);
  return {
    ok: true,
    message: `Ascended to ${label}! Level cap raised to Lv ${newCap}.`,
    newStar: owned.star,
    newSubTier: owned.subTier,
  };
}

export function resetHeroProgress(
  state: SaveState,
  unitId: string,
  rules: GameRules,
): ActionResult {
  const owned = state.owned[unitId];
  if (!owned) return { ok: false, message: 'Unit is not unlocked.' };

  const hasGear = Object.values(owned.gear ?? {}).some(Boolean);
  if (owned.level <= 1 && !hasGear) {
    return { ok: false, message: 'Hero is already Lv 1 with no gear equipped.' };
  }

  const resetCost = rules.progression.resetHeroCostGold;
  if (state.gold < resetCost) {
    return { ok: false, message: `Need ${resetCost} Gold to reset hero.` };
  }

  let refundedGold = 0;
  let refundedXp = 0;
  for (let lvl = 1; lvl < owned.level; lvl++) {
    const c = getLevelUpCost(lvl, rules);
    refundedGold += c.gold;
    refundedXp += c.xp;
  }

  state.gold = state.gold - resetCost + refundedGold;
  state.xp += refundedXp;
  owned.level = 1;
  owned.gear = emptyUnitGear();

  return {
    ok: true,
    message: `Reset hero to Lv 1! Refunded +${refundedGold.toLocaleString()} Gold, +${refundedXp.toLocaleString()} XP, and unequipped gear.`,
    refundedGold,
    refundedXp,
  };
}
