import type {
  ActiveSynergy,
  ComputedStats,
  GameRules,
  PowerSpike,
  Role,
  SaveState,
  SkillDef,
  UnitDef,
} from '../types/game';

export function getUnitMap(units: readonly UnitDef[]): Map<string, UnitDef> {
  return new Map(units.map((u) => [u.id, u]));
}

export function getUnlockedSkills(unit: UnitDef, level: number, star: number): SkillDef[] {
  return unit.skills.filter((s) => level >= s.unlockLevel && star >= s.unlockStar);
}

export function getLevelCap(star: number, rules: GameRules): number {
  const key = String(Math.max(1, Math.min(rules.progression.maxStar, Math.floor(star))));
  return rules.progression.levelCapByStar[key] ?? rules.progression.maxLevel;
}

export function getAscendCost(currentStar: number, rules: GameRules): number | null {
  if (currentStar >= rules.progression.maxStar) return null;
  const nextStarKey = String(currentStar + 1);
  return rules.progression.copiesToAscend[nextStarKey] ?? null;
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

/**
 * Computes effective unit stats from base stats, level, star tier, power spike, and passive skills.
 */
export function computeUnitStats(
  unit: UnitDef,
  level: number,
  star: number,
  rules: GameRules,
): ComputedStats {
  const clampedLevel = Math.max(1, Math.min(rules.progression.maxLevel, level));
  const clampedStar = Math.max(1, Math.min(rules.progression.maxStar, star));
  const lvlDelta = clampedLevel - 1;
  const growth = rules.progression.levelGrowthPerLevel;
  const starMult = rules.progression.starMultipliers[String(clampedStar)] ?? 1.0;
  const spikeFactor = getPowerSpikeFactor(unit.powerSpike, clampedLevel, rules);

  let maxHp = unit.stats.hp * (1 + lvlDelta * growth.hp) * starMult * spikeFactor;
  let atk = unit.stats.atk * (1 + lvlDelta * growth.atk) * starMult * spikeFactor;
  let def = unit.stats.def * (1 + lvlDelta * growth.def) * (1 + (starMult - 1) * 0.72);
  let spd = unit.stats.spd * (1 + lvlDelta * growth.spd) * (1 + (clampedStar - 1) * 0.03);
  let critChance = unit.stats.critChance;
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
    sum += computeUnitStats(def, owned.level, owned.star, rules).combatPower;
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

  const cap = getLevelCap(owned.star, rules);
  if (owned.level >= cap) {
    return {
      ok: false,
      message:
        owned.star >= rules.progression.maxStar
          ? 'Unit is already at maximum level.'
          : `Level capped at Lv ${cap} for ★${owned.star}. Ascend to unlock higher levels.`,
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
): ActionResult {
  const owned = state.owned[unitId];
  if (!owned) {
    return { ok: false, message: 'Unit is not unlocked yet.' };
  }

  const requiredCopies = getAscendCost(owned.star, rules);
  if (requiredCopies === null) {
    return { ok: false, message: 'Unit is already at ★5 max star.' };
  }

  if (owned.copies < requiredCopies) {
    return {
      ok: false,
      message: `Need ${requiredCopies} spare copies (have ${owned.copies}).`,
    };
  }

  owned.copies -= requiredCopies;
  owned.star += 1;
  const newCap = getLevelCap(owned.star, rules);
  return {
    ok: true,
    message: `Ascended to ★${owned.star}! Level cap raised to Lv ${newCap}.`,
    newStar: owned.star,
  };
}
