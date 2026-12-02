import type {
  ActiveSynergy,
  ActiveTimedBuff,
  BattleResult,
  CombatEvent,
  CombatUnit,
  GameRules,
  GearStats,
  SkillDef,
  TimedMod,
  UnitDef,
} from '../types/game';
import { computeUnitStats, evaluateSquadSynergies, getUnlockedSkills, getUnitMap } from './progression';
import { createRng, type SeededRng } from './rng';

export interface CombatSlotInput {
  unitId: string;
  level: number;
  star: number;
  slot: number;
  subTier?: number;
  gearBonus?: GearStats;
}

interface TeamAggregateAura {
  hpPct: number;
  atkPct: number;
  defPct: number;
  spdPct: number;
  energyGainPct: number;
  lifesteal: number;
  rangedAtkPct: number;
  rangedSpdPct: number;
  enemySpdPct: number;
  healPowerPct: number;
  skillPowerPct: number;
  critChance: number;
  critMult: number;
}

function emptyTeamAura(): TeamAggregateAura {
  return {
    hpPct: 0,
    atkPct: 0,
    defPct: 0,
    spdPct: 0,
    energyGainPct: 0,
    lifesteal: 0,
    rangedAtkPct: 0,
    rangedSpdPct: 0,
    enemySpdPct: 0,
    healPowerPct: 0,
    skillPowerPct: 0,
    critChance: 0,
    critMult: 0,
  };
}

function collectTeamAuras(
  entries: readonly { def: UnitDef; unlocked: SkillDef[] }[],
  synergies: readonly ActiveSynergy[],
): TeamAggregateAura {
  const agg = emptyTeamAura();

  for (const syn of synergies) {
    agg.hpPct += syn.bonus.hpPct ?? 0;
    agg.atkPct += syn.bonus.atkPct ?? 0;
    agg.defPct += syn.bonus.defPct ?? 0;
    agg.spdPct += syn.bonus.spdPct ?? 0;
    agg.energyGainPct += syn.bonus.energyGain ?? 0;
    agg.healPowerPct += syn.bonus.healPower ?? 0;
    agg.skillPowerPct += syn.bonus.skillPower ?? 0;
    agg.critChance += syn.bonus.critChance ?? 0;
    agg.critMult += syn.bonus.critMult ?? 0;
  }

  for (const entry of entries) {
    for (const skill of entry.unlocked) {
      const aura = skill.auraMods;
      if (!aura) continue;
      if (aura.rangedOnly) {
        agg.rangedAtkPct += aura.atkPct ?? 0;
        agg.rangedSpdPct += aura.spdPct ?? 0;
      } else {
        agg.hpPct += aura.hpPct ?? 0;
        agg.atkPct += aura.atkPct ?? 0;
        agg.defPct += aura.defPct ?? 0;
        agg.spdPct += aura.spdPct ?? 0;
      }
      agg.energyGainPct += aura.energyGainPct ?? 0;
      agg.lifesteal += aura.lifesteal ?? 0;
      agg.enemySpdPct += aura.enemySpdPct ?? 0;
    }
  }

  return agg;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export class BattleSimulation {
  readonly rules: GameRules;
  readonly rng: SeededRng;
  readonly units: CombatUnit[];
  readonly events: CombatEvent[] = [];
  readonly playerSynergies: ActiveSynergy[];
  readonly enemySynergies: ActiveSynergy[];
  autoCastPlayer = true;
  tick = 0;
  timeSec = 0;
  finished = false;
  winner: 'player' | 'enemy' | 'draw' = 'draw';
  private buffSeq = 0;

  constructor(
    playerTeam: readonly CombatSlotInput[],
    enemyTeam: readonly CombatSlotInput[],
    unitsCatalog: readonly UnitDef[],
    rules: GameRules,
    seed: number = 1337,
  ) {
    this.rules = rules;
    this.rng = createRng(seed);
    const unitMap = getUnitMap(unitsCatalog);

    const resolveTeam = (inputs: readonly CombatSlotInput[]) =>
      inputs
        .map((inp) => {
          const def = unitMap.get(inp.unitId);
          if (!def) return null;
          return {
            input: inp,
            def,
            unlocked: getUnlockedSkills(def, inp.level, inp.star),
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

    const pResolved = resolveTeam(playerTeam);
    const eResolved = resolveTeam(enemyTeam);

    this.playerSynergies = evaluateSquadSynergies(
      pResolved.map((x) => x.def),
      rules,
    );
    this.enemySynergies = evaluateSquadSynergies(
      eResolved.map((x) => x.def),
      rules,
    );

    const pAura = collectTeamAuras(pResolved, this.playerSynergies);
    const eAura = collectTeamAuras(eResolved, this.enemySynergies);

    const instantiate = (
      team: 'player' | 'enemy',
      resolved: typeof pResolved,
      allyAura: TeamAggregateAura,
      oppAura: TeamAggregateAura,
    ): CombatUnit[] =>
      resolved.map((entry) => {
        const base = computeUnitStats(
          entry.def,
          entry.input.level,
          entry.input.star,
          rules,
          entry.input.subTier ?? 0,
          entry.input.gearBonus,
        );
        const isRanged = entry.def.range === 'ranged';
        const maxHp = Math.max(1, Math.round(base.maxHp * (1 + allyAura.hpPct)));
        const atk = Math.max(
          1,
          Math.round(base.atk * (1 + allyAura.atkPct + (isRanged ? allyAura.rangedAtkPct : 0))),
        );
        const def = Math.max(0, Math.round(base.def * (1 + allyAura.defPct)));
        const spd = Math.max(
          35,
          Math.round(
            base.spd *
              (1 + allyAura.spdPct + (isRanged ? allyAura.rangedSpdPct : 0) + oppAura.enemySpdPct),
          ),
        );
        const energyGain = Math.max(0.4, base.energyGain * (1 + allyAura.energyGainPct));
        const hasTrigger = (name: string) => entry.unlocked.some((s) => s.trigger === name);
        const initialInterval = this.calcAttackInterval(spd);

        return {
          uid: `${team}_${entry.input.slot}_${entry.def.id}`,
          team,
          slot: entry.input.slot,
          isFrontline: rules.frontlineSlots.includes(entry.input.slot),
          unitId: entry.def.id,
          name: entry.def.name,
          rarity: entry.def.rarity,
          role: entry.def.role,
          range: entry.def.range,
          level: entry.input.level,
          star: entry.input.star,
          hp: maxHp,
          maxHp,
          shield: 0,
          atk,
          def,
          spd,
          critChance: clamp(base.critChance + allyAura.critChance, 0, 0.9),
          critMult: base.critMult + allyAura.critMult,
          energy: 0,
          maxEnergy: rules.combat.maxEnergy,
          energyGain,
          evasion: base.evasion,
          lifesteal: clamp(base.lifesteal + allyAura.lifesteal, 0, 0.65),
          dmgReducePct: base.dmgReducePct,
          reflectPct: base.reflectPct,
          healBonusPct: base.healBonusPct + allyAura.healPowerPct,
          skillPowerBonus: allyAura.skillPowerPct,
          stunRemainingSec: 0,
          frozenRemainingSec: 0,
          tauntRemainingSec: 0,
          tauntTargetUid: null,
          attackCooldownSec: Number((initialInterval * (0.35 + entry.input.slot * 0.08)).toFixed(2)),
          basicAttackCount: 0,
          helixHitCounter: 0,
          cullingArmorStacks: 0,
          invulnerableSec: 0,
          knockupSec: 0,
          blinkTargetUid: null,
          fierySoulStacks: 0,
          reincarnationAvailable: hasTrigger('reincarnation'),
          shallowGraveAvailable: hasTrigger('shallow_grave'),
          borrowedTimeAvailable: hasTrigger('borrowed_time'),
          unlockedSkills: entry.unlocked,
          buffs: [],
          debuffs: [],
          damageDealt: 0,
          healingDone: 0,
          damageTaken: 0,
          alive: true,
        };
      });

    this.units = [
      ...instantiate('player', pResolved, pAura, eAura),
      ...instantiate('enemy', eResolved, eAura, pAura),
    ];

    this.checkOutcome();
  }

  private calcAttackInterval(spd: number): number {
    return clamp(1.6 / Math.max(0.35, spd / 100), 0.42, 2.3);
  }

  private getModSum(unit: CombatUnit, stat: TimedMod['stat']): number {
    let sum = 0;
    for (const b of unit.buffs) if (b.stat === stat) sum += b.amount;
    for (const d of unit.debuffs) if (d.stat === stat) sum += d.amount;
    return sum;
  }

  private getEffectiveAtk(unit: CombatUnit): number {
    const fieryBonus = unit.fierySoulStacks * 0.1;
    const mod = 1 + this.getModSum(unit, 'atkPct') + fieryBonus;
    return Math.max(1, Math.round(unit.atk * Math.max(0.35, mod)));
  }

  private getEffectiveDef(unit: CombatUnit): number {
    const mod = 1 + this.getModSum(unit, 'defPct');
    const armor = unit.def * Math.max(0.2, mod) + unit.cullingArmorStacks * 10;
    return Math.max(0, Math.round(armor));
  }

  private getEffectiveSpd(unit: CombatUnit): number {
    const fieryBonus = unit.fierySoulStacks * 0.14;
    const mod = 1 + this.getModSum(unit, 'spdPct') + fieryBonus;
    return Math.max(30, Math.round(unit.spd * Math.max(0.35, mod)));
  }

  private getEffectiveDmgReduce(unit: CombatUnit): number {
    return clamp(unit.dmgReducePct + this.getModSum(unit, 'dmgReducePct'), 0, 0.7);
  }

  private aliveUnits(team: 'player' | 'enemy'): CombatUnit[] {
    return this.units.filter((u) => u.team === team && u.alive);
  }

  private emit(event: Omit<CombatEvent, 'tick' | 'timeSec'>): void {
    this.events.push({
      tick: this.tick,
      timeSec: Number(this.timeSec.toFixed(1)),
      ...event,
    });
  }

  private gainEnergy(unit: CombatUnit, baseAmount: number): void {
    if (!unit.alive) return;
    unit.energy = clamp(unit.energy + baseAmount * unit.energyGain, 0, unit.maxEnergy);
  }

  private applyBuffOrDebuff(
    target: CombatUnit,
    sourceId: string,
    mod: TimedMod,
    isBuff: boolean,
  ): void {
    const list = isBuff ? target.buffs : target.debuffs;
    const existing = list.find((item) => item.sourceId === sourceId && item.stat === mod.stat);
    if (existing) {
      existing.amount = mod.amount;
      existing.remainingSec = mod.durationSec;
      return;
    }
    this.buffSeq += 1;
    list.push({
      id: `mod_${this.buffSeq}`,
      sourceId,
      stat: mod.stat,
      amount: mod.amount,
      remainingSec: mod.durationSec,
    });
  }

  private selectBasicTarget(attacker: CombatUnit): CombatUnit | null {
    const enemies = this.aliveUnits(attacker.team === 'player' ? 'enemy' : 'player');
    if (enemies.length === 0) return null;

    if (attacker.tauntRemainingSec > 0 && attacker.tauntTargetUid) {
      const taunter = enemies.find((e) => e.uid === attacker.tauntTargetUid);
      if (taunter) return taunter;
    }

    const frontline = enemies.filter((e) => e.isFrontline);
    if (attacker.range === 'melee' && frontline.length > 0) {
      return frontline[0] ?? null;
    }
    if (frontline.length > 0) {
      return frontline[0] ?? null;
    }
    return enemies[0] ?? null;
  }

  private resolveSkillTargets(
    caster: CombatUnit,
    skill: SkillDef,
  ): CombatUnit[] {
    const enemyTeam = caster.team === 'player' ? 'enemy' : 'player';
    const enemies = this.aliveUnits(enemyTeam);
    const allies = this.aliveUnits(caster.team);

    switch (skill.target) {
      case 'self':
        return [caster];
      case 'all_allies':
        return allies;
      case 'lowest_hp_ally': {
        if (allies.length === 0) return [];
        const sorted = [...allies].sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp);
        return sorted[0] ? [sorted[0]] : [];
      }
      case 'all_enemies':
        return enemies;
      case 'frontline': {
        const front = enemies.filter((e) => e.isFrontline);
        return front.length > 0 ? front : enemies.slice(0, 2);
      }
      case 'lowest_hp_enemy': {
        if (enemies.length === 0) return [];
        const sorted = [...enemies].sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp);
        return sorted[0] ? [sorted[0]] : [];
      }
      case 'highest_atk_enemy': {
        if (enemies.length === 0) return [];
        const sorted = [...enemies].sort((a, b) => this.getEffectiveAtk(b) - this.getEffectiveAtk(a));
        return sorted[0] ? [sorted[0]] : [];
      }
      case 'random_enemies': {
        const count = Math.min(enemies.length, skill.targetCount ?? 1);
        const pool = [...enemies];
        const picked: CombatUnit[] = [];
        for (let i = 0; i < count; i++) {
          const idx = this.rng.int(0, pool.length - 1);
          const item = pool.splice(idx, 1)[0];
          if (item) picked.push(item);
        }
        return picked;
      }
      case 'single_enemy':
      default: {
        const t = this.selectBasicTarget(caster);
        return t ? [t] : [];
      }
    }
  }

  private applyHeal(
    healer: CombatUnit,
    target: CombatUnit,
    rawAmount: number,
    label: string,
    vfxId?: string,
  ): void {
    if (!target.alive) return;
    const finalHeal = Math.max(1, Math.round(rawAmount * (1 + healer.healBonusPct)));
    const before = target.hp;
    target.hp = Math.min(target.maxHp, target.hp + finalHeal);
    const healed = target.hp - before;
    healer.healingDone += healed;
    if (healed > 0) {
      this.emit({
        kind: 'heal',
        sourceUid: healer.uid,
        sourceName: healer.name,
        sourceTeam: healer.team,
        targetUid: target.uid,
        targetName: target.name,
        targetTeam: target.team,
        amount: healed,
        label,
        vfxId,
      });
    }
  }

  private tryShallowGrave(victim: CombatUnit): boolean {
    const allies = this.aliveUnits(victim.team);
    const savior = allies.find((a) => a.shallowGraveAvailable);
    if (!savior) return false;
    savior.shallowGraveAvailable = false;
    victim.hp = Math.max(1, Math.round(victim.maxHp * 0.22));
    this.emit({
      kind: 'proc',
      sourceUid: savior.uid,
      sourceName: savior.name,
      sourceTeam: savior.team,
      targetUid: victim.uid,
      targetName: victim.name,
      targetTeam: victim.team,
      amount: victim.hp,
      label: 'Shallow Grave',
      vfxId: 'shallow_grave',
    });
    return true;
  }

  private handleUnitDeath(victim: CombatUnit, killer: CombatUnit): void {
    if (victim.reincarnationAvailable) {
      victim.reincarnationAvailable = false;
      victim.hp = victim.maxHp;
      victim.shield = 0;
      victim.stunRemainingSec = 0;
      victim.frozenRemainingSec = 0;
      this.emit({
        kind: 'revive',
        sourceUid: victim.uid,
        sourceName: victim.name,
        sourceTeam: victim.team,
        targetUid: victim.uid,
        targetName: victim.name,
        targetTeam: victim.team,
        amount: victim.maxHp,
        label: 'Reincarnation',
        vfxId: 'reincarnation',
      });
      const foes = this.aliveUnits(victim.team === 'player' ? 'enemy' : 'player');
      for (const foe of foes) {
        foe.stunRemainingSec = Math.max(foe.stunRemainingSec, 1.6);
        this.emit({
          kind: 'stun',
          sourceUid: victim.uid,
          sourceName: victim.name,
          sourceTeam: victim.team,
          targetUid: foe.uid,
          targetName: foe.name,
          targetTeam: foe.team,
          amount: 1.6,
          label: 'Reincarnation',
          vfxId: 'reincarnation',
        });
        this.applyBuffOrDebuff(
          foe,
          'wk_reincarnation_slow',
          { stat: 'spdPct', amount: -0.25, durationSec: 3 },
          false,
        );
        this.emit({
          kind: 'debuff',
          sourceUid: victim.uid,
          sourceName: victim.name,
          sourceTeam: victim.team,
          targetUid: foe.uid,
          targetName: foe.name,
          targetTeam: foe.team,
          debuffStat: 'spdPct',
          durationSec: 3,
          label: 'SLOW',
          vfxId: 'reincarnation',
        });
      }
      return;
    }

    victim.alive = false;
    victim.hp = 0;
    this.emit({
      kind: 'death',
      sourceUid: killer.uid,
      sourceName: killer.name,
      sourceTeam: killer.team,
      targetUid: victim.uid,
      targetName: victim.name,
      targetTeam: victim.team,
      label: `${victim.name} defeated`,
    });
  }

  private dealDamage(
    attacker: CombatUnit,
    target: CombatUnit,
    rawDamage: number,
    options: {
      ignoreDefPct?: number;
      canEvade?: boolean;
      canCrit?: boolean;
      forceCrit?: boolean;
      allowCounter?: boolean;
      kind: 'attack' | 'skill' | 'proc';
      label: string;
      isAoe?: boolean;
      vfxId?: string;
      bounceFromUid?: string;
    },
  ): number {
    if (!target.alive) return 0;

    if (target.invulnerableSec > 0) {
      this.emit({
        kind: 'miss',
        sourceUid: attacker.uid,
        sourceName: attacker.name,
        sourceTeam: attacker.team,
        targetUid: target.uid,
        targetName: target.name,
        targetTeam: target.team,
        label: 'Invulnerable',
      });
      return 0;
    }

    if (options.canEvade && target.evasion > 0 && this.rng.next() < target.evasion) {
      this.emit({
        kind: 'miss',
        sourceUid: attacker.uid,
        sourceName: attacker.name,
        sourceTeam: attacker.team,
        targetUid: target.uid,
        targetName: target.name,
        targetTeam: target.team,
        label: 'Evaded',
        vfxId: target.unitId === 'phantom_assassin' ? 'blur' : undefined,
      });
      return 0;
    }

    let isCrit = false;
    let dmg = rawDamage;
    if (options.forceCrit || (options.canCrit && this.rng.next() < attacker.critChance)) {
      isCrit = true;
      dmg *= attacker.critMult;
    }

    const effDef = this.getEffectiveDef(target) * (1 - clamp(options.ignoreDefPct ?? 0, 0, 1));
    const k = Math.max(20, this.rules.combat.armorFormulaK);
    const mitigation = clamp(effDef / (effDef + k), 0, 0.75);
    const dmgReduce = this.getEffectiveDmgReduce(target);
    const finalDmg = Math.max(1, Math.round(dmg * (1 - mitigation) * (1 - dmgReduce)));

    const hadShield = target.shield > 0;
    let remaining = finalDmg;
    if (target.shield > 0) {
      const absorbed = Math.min(target.shield, remaining);
      target.shield -= absorbed;
      remaining -= absorbed;
    }

    target.hp = Math.max(0, target.hp - remaining);
    attacker.damageDealt += finalDmg;
    target.damageTaken += remaining;

    const resolvedVfxId =
      attacker.unitId === 'phantom_assassin' && isCrit
        ? options.vfxId ?? 'coup_de_grace'
        : options.vfxId;

    this.emit({
      kind: options.kind,
      sourceUid: attacker.uid,
      sourceName: attacker.name,
      sourceTeam: attacker.team,
      targetUid: target.uid,
      targetName: target.name,
      targetTeam: target.team,
      amount: finalDmg,
      isCrit,
      isAoe: options.isAoe,
      label: options.label,
      vfxId: resolvedVfxId,
      bounceFromUid: options.bounceFromUid,
    });

    if (hadShield && target.shield === 0) {
      const hasAbaddon = this.aliveUnits(target.team).some((u) => u.unitId === 'abaddon');
      this.emit({
        kind: 'break',
        sourceUid: attacker.uid,
        sourceName: attacker.name,
        sourceTeam: attacker.team,
        targetUid: target.uid,
        targetName: target.name,
        targetTeam: target.team,
        label: 'SHIELD BREAK',
        vfxId: hasAbaddon ? 'aphotic_shield_pop' : 'shield_break',
        shieldBroken: true,
      });
    } else if (hadShield && remaining === 0) {
      this.emit({
        kind: 'block',
        sourceUid: attacker.uid,
        sourceName: attacker.name,
        sourceTeam: attacker.team,
        targetUid: target.uid,
        targetName: target.name,
        targetTeam: target.team,
        label: 'BLOCKED',
        blocked: true,
      });
    }

    if (attacker.lifesteal > 0 && remaining > 0 && attacker.alive) {
      const leech = Math.max(1, Math.round(remaining * attacker.lifesteal));
      attacker.hp = Math.min(attacker.maxHp, attacker.hp + leech);
      attacker.healingDone += leech;
      if (leech >= Math.max(12, Math.round(attacker.maxHp * 0.02))) {
        this.emit({
          kind: 'heal',
          sourceUid: attacker.uid,
          sourceName: attacker.name,
          sourceTeam: attacker.team,
          targetUid: attacker.uid,
          targetName: attacker.name,
          targetTeam: attacker.team,
          amount: leech,
          label: 'Lifesteal',
          vfxId: attacker.unitId === 'wraith_king' ? 'vampiric_spirit' : 'feral_bite',
        });
      }
    }

    this.gainEnergy(target, this.rules.combat.energyOnHitTaken);

    // Borrowed Time survival proc
    if (target.hp > 0 && target.borrowedTimeAvailable && target.hp / target.maxHp <= 0.35) {
      target.borrowedTimeAvailable = false;
      const healAmt = Math.round(target.maxHp * 0.32);
      target.hp = Math.min(target.maxHp, target.hp + healAmt);
      target.healingDone += healAmt;
      this.applyBuffOrDebuff(
        target,
        'borrowed_time',
        { stat: 'dmgReducePct', amount: 0.3, durationSec: 4 },
        true,
      );
      this.emit({
        kind: 'proc',
        sourceUid: target.uid,
        sourceName: target.name,
        sourceTeam: target.team,
        targetUid: target.uid,
        targetName: target.name,
        targetTeam: target.team,
        amount: healAmt,
        label: 'Borrowed Time',
        vfxId: 'borrowed_time',
      });
    }

    // Reflect / Deterministic 4-hit Counter Helix (Axe)
    if (options.allowCounter && target.hp > 0) {
      if (target.reflectPct > 0 && attacker.alive) {
        const refDmg = Math.max(1, Math.round(finalDmg * target.reflectPct));
        attacker.hp = Math.max(1, attacker.hp - refDmg);
        target.damageDealt += refDmg;
        const reflectVfx = target.unitId === 'centaur_warrunner' ? 'retaliate' : 'bedrock_shell';
        this.emit({
          kind: 'proc',
          sourceUid: target.uid,
          sourceName: target.name,
          sourceTeam: target.team,
          targetUid: attacker.uid,
          targetName: attacker.name,
          targetTeam: attacker.team,
          amount: refDmg,
          label: target.unitId === 'centaur_warrunner' ? 'Retaliate' : 'Bedrock Shell',
          vfxId: reflectVfx,
        });
      }
      const helix = target.unlockedSkills.find((s) => s.trigger === 'counter_helix');
      if (helix) {
        target.helixHitCounter += 1;
        if (target.helixHitCounter >= 4) {
          target.helixHitCounter = 0;
          const frontline = this.aliveUnits(attacker.team).filter((u) => u.isFrontline);
          const targets = frontline.length > 0 ? frontline : [attacker];
          this.emit({
            kind: 'proc',
            sourceUid: target.uid,
            sourceName: target.name,
            sourceTeam: target.team,
            targetUids: targets.map((t) => t.uid),
            isAoe: true,
            label: 'Counter Helix',
            vfxId: 'counter_helix',
            durationSec: 0.6,
          });
          for (const t of targets) {
            this.dealDamage(target, t, this.getEffectiveAtk(target) * 1.15, {
              ignoreDefPct: 1.0,
              canEvade: false,
              canCrit: false,
              allowCounter: false,
              kind: 'proc',
              label: 'Counter Helix',
              isAoe: true,
              vfxId: 'counter_helix',
            });
          }
        }
      }
    }

    if (target.hp <= 0) {
      if (!this.tryShallowGrave(target)) {
        this.handleUnitDeath(target, attacker);
      }
    }

    return finalDmg;
  }

  private performBasicAttack(attacker: CombatUnit): void {
    const target = this.selectBasicTarget(attacker);
    if (!target) return;

    attacker.basicAttackCount += 1;
    const effAtk = this.getEffectiveAtk(attacker);
    const hasMortalStrike = attacker.unlockedSkills.some((s) => s.trigger === 'mortal_strike');
    const forceCrit = hasMortalStrike && attacker.basicAttackCount % 3 === 0;
    const hasMarksmanship =
      attacker.unlockedSkills.some((s) => s.trigger === 'marksmanship') && this.rng.next() < 0.35;

    this.dealDamage(attacker, target, effAtk, {
      ignoreDefPct: hasMarksmanship ? 1 : 0,
      canEvade: true,
      canCrit: true,
      forceCrit,
      allowCounter: true,
      kind: 'attack',
      label: forceCrit ? 'Mortal Strike' : 'Attack',
      vfxId: forceCrit ? 'mortal_strike' : hasMarksmanship ? 'marksmanship' : undefined,
    });

    // Headshot / Time Lock / Blade Fury / Moon Glaives procs
    if (target.alive) {
      const headshot = attacker.unlockedSkills.some((s) => s.trigger === 'headshot');
      if (headshot && this.rng.next() < 0.28) {
        target.stunRemainingSec = Math.max(target.stunRemainingSec, 0.6);
        this.emit({
          kind: 'stun',
          sourceUid: attacker.uid,
          sourceName: attacker.name,
          sourceTeam: attacker.team,
          targetUid: target.uid,
          targetName: target.name,
          targetTeam: target.team,
          amount: 0.6,
          label: 'HEADSHOT',
          vfxId: 'headshot',
        });
        this.dealDamage(attacker, target, effAtk * 0.55, {
          canEvade: false,
          canCrit: false,
          allowCounter: false,
          kind: 'proc',
          label: 'Headshot',
          vfxId: 'headshot',
        });
      }
      const timeLock = attacker.unlockedSkills.some((s) => s.trigger === 'time_lock');
      if (timeLock && target.alive && this.rng.next() < 0.24) {
        target.stunRemainingSec = Math.max(target.stunRemainingSec, 0.8);
        this.emit({
          kind: 'stun',
          sourceUid: attacker.uid,
          sourceName: attacker.name,
          sourceTeam: attacker.team,
          targetUid: target.uid,
          targetName: target.name,
          targetTeam: target.team,
          amount: 0.8,
          label: 'TIME LOCK',
          vfxId: 'time_lock',
        });
        this.dealDamage(attacker, target, effAtk * 0.75, {
          canEvade: false,
          canCrit: true,
          allowCounter: false,
          kind: 'proc',
          label: 'Time Lock',
          vfxId: 'time_lock',
        });
      }
    }

    if (attacker.unlockedSkills.some((s) => s.id === 'jug_blade_fury') && attacker.basicAttackCount % 3 === 0) {
      const frontline = this.aliveUnits(attacker.team === 'player' ? 'enemy' : 'player').filter((u) => u.isFrontline);
      const spinTargets = frontline.length > 0 ? frontline : [target];
      this.emit({
        kind: 'proc',
        sourceUid: attacker.uid,
        sourceName: attacker.name,
        sourceTeam: attacker.team,
        targetUids: spinTargets.map((t) => t.uid),
        isAoe: true,
        label: 'Blade Fury',
        vfxId: 'blade_fury',
        durationSec: 0.7,
      });
      for (const st of spinTargets) {
        if (!st.alive) continue;
        this.dealDamage(attacker, st, effAtk * 0.65, {
          canEvade: false,
          canCrit: false,
          allowCounter: false,
          kind: 'proc',
          label: 'Blade Fury',
          isAoe: true,
          vfxId: 'blade_fury',
        });
      }
    }

    const glaives = attacker.unlockedSkills.some((s) => s.trigger === 'moon_glaives');
    if (glaives) {
      const others = this.aliveUnits(attacker.team === 'player' ? 'enemy' : 'player').filter(
        (e) => e.uid !== target.uid,
      );
      if (others.length > 0) {
        const bounce = this.rng.pick(others);
        this.dealDamage(attacker, bounce, effAtk * 0.55, {
          canEvade: false,
          canCrit: false,
          allowCounter: false,
          kind: 'proc',
          label: 'Moon Glaives',
          vfxId: 'moon_glaives',
          bounceFromUid: target.uid,
        });
      }
    }

    this.gainEnergy(attacker, this.rules.combat.energyPerAttack);
  }

  private executeSkillEffect(caster: CombatUnit, skill: SkillDef, isPrimary: boolean): void {
    const targets = this.resolveSkillTargets(caster, skill);
    if (targets.length === 0) return;

    const effAtk = this.getEffectiveAtk(caster);
    const skillScale = 1 + caster.skillPowerBonus;
    const isAoe = targets.length > 1 || skill.target === 'all_enemies' || skill.target === 'frontline';
    const vfxId = skill.vfxId ?? skill.id;
    const isChronosphere = skill.id === 'fv_chronosphere' || skill.id === 'fv_claszureme_frenzy';
    const isOmnislash = skill.id === 'jug_omnislash' || skill.id === 'jug_swiftslash';
    const isPhantomStrike = skill.id === 'pa_phantom_strike' || skill.id === 'pa_methodical_kill';
    const isCullingBlade = skill.id === 'axe_culling_blade';
    const isKnockup = skill.id === 'th_ravage' || skill.id === 'inv_tornado';

    // Always emit a cast VFX cue for the battlefield renderer (even pure buff/heal/control skills)
    this.emit({
      kind: isPrimary ? 'skill' : 'proc',
      sourceUid: caster.uid,
      sourceName: caster.name,
      sourceTeam: caster.team,
      targetUid: targets[0]?.uid,
      targetName: targets[0]?.name,
      targetTeam: targets[0]?.team,
      targetUids: targets.map((t) => t.uid),
      isAoe,
      label: skill.name,
      vfxId,
      durationSec: skill.stunSec ?? skill.tauntSec ?? skill.buff?.durationSec ?? 1.1,
      buffStat: skill.buff?.stat,
    });

    if (isOmnislash) {
      caster.invulnerableSec = Math.max(caster.invulnerableSec, 1.2);
      const lastT = targets[targets.length - 1];
      if (lastT) caster.blinkTargetUid = lastT.uid;
    }

    if (isPhantomStrike && targets[0]) {
      caster.blinkTargetUid = targets[0].uid;
    }

    if (isChronosphere) {
      this.applyBuffOrDebuff(
        caster,
        'chronosphere_frenzy',
        { stat: 'spdPct', amount: 0.45, durationSec: 3.0 },
        true,
      );
    }

    if (skill.atkMult && skill.atkMult > 0) {
      const hits = skill.hits ?? 1;
      for (const target of targets) {
        if (!target.alive) continue;
        for (let h = 0; h < hits; h++) {
          let mult = skill.atkMult;
          let ignoreDefPct = skill.ignoreDefPct ?? 0;
          if (isCullingBlade) {
            ignoreDefPct = 1.0;
            if (target.hp / target.maxHp <= 0.35) {
              mult = 2.6;
            }
          } else if (skill.trigger === 'execute_bonus' && target.hp / target.maxHp <= 0.4) {
            mult *= 1.45;
          }
          this.dealDamage(caster, target, effAtk * mult * skillScale, {
            ignoreDefPct,
            canEvade: false,
            canCrit: true,
            allowCounter: false,
            kind: isPrimary ? 'skill' : 'proc',
            label: skill.name,
            isAoe,
            vfxId,
          });
        }
        if (isCullingBlade && !target.alive) {
          caster.energy = clamp(caster.energy + 60, 0, caster.maxEnergy);
          caster.cullingArmorStacks += 1;
          for (const ally of this.aliveUnits(caster.team)) {
            this.applyBuffOrDebuff(
              ally,
              'culling_kill_surge',
              { stat: 'spdPct', amount: 0.2, durationSec: 4.0 },
              true,
            );
          }
        }
        if (target.alive && skill.stunSec) {
          if (isChronosphere) {
            target.frozenRemainingSec = Math.max(target.frozenRemainingSec, skill.stunSec);
          } else {
            target.stunRemainingSec = Math.max(target.stunRemainingSec, skill.stunSec);
          }
          if (isKnockup) {
            target.knockupSec = Math.max(target.knockupSec, 0.65);
          }
          this.emit({
            kind: 'stun',
            sourceUid: caster.uid,
            sourceName: caster.name,
            sourceTeam: caster.team,
            targetUid: target.uid,
            targetName: target.name,
            targetTeam: target.team,
            amount: skill.stunSec,
            label: isChronosphere ? 'CHRONO FREEZE' : skill.name,
            vfxId,
          });
        }
        if (target.alive && skill.tauntSec) {
          target.tauntRemainingSec = Math.max(target.tauntRemainingSec, skill.tauntSec);
          target.tauntTargetUid = caster.uid;
          this.emit({
            kind: 'taunt',
            sourceUid: caster.uid,
            sourceName: caster.name,
            sourceTeam: caster.team,
            targetUid: target.uid,
            targetName: target.name,
            targetTeam: target.team,
            durationSec: skill.tauntSec,
            label: 'TAUNT',
            vfxId,
          });
        }
        if (target.alive && skill.energyDrain) {
          target.energy = Math.max(0, target.energy - skill.energyDrain);
        }
        if (target.alive && skill.debuff) {
          this.applyBuffOrDebuff(target, skill.id, skill.debuff, false);
          this.emit({
            kind: 'debuff',
            sourceUid: caster.uid,
            sourceName: caster.name,
            sourceTeam: caster.team,
            targetUid: target.uid,
            targetName: target.name,
            targetTeam: target.team,
            debuffStat: skill.debuff.stat,
            durationSec: skill.debuff.durationSec,
            label:
              skill.debuff.stat === 'defPct'
                ? 'ARMOR BREAK'
                : skill.debuff.stat === 'atkPct'
                  ? 'WEAKEN'
                  : 'SLOW',
            vfxId,
          });
        }
      }
    } else if (skill.debuff) {
      for (const target of targets) {
        if (!target.alive) continue;
        this.applyBuffOrDebuff(target, skill.id, skill.debuff, false);
        this.emit({
          kind: 'debuff',
          sourceUid: caster.uid,
          sourceName: caster.name,
          sourceTeam: caster.team,
          targetUid: target.uid,
          targetName: target.name,
          targetTeam: target.team,
          debuffStat: skill.debuff.stat,
          durationSec: skill.debuff.durationSec,
          label:
            skill.debuff.stat === 'defPct'
              ? 'ARMOR BREAK'
              : skill.debuff.stat === 'atkPct'
                ? 'WEAKEN'
                : 'SLOW',
          vfxId,
        });
      }
    }

    if (skill.id === 'mars_arena_of_blood') {
      const enemyTeam = caster.team === 'player' ? 'enemy' : 'player';
      const enemies = this.aliveUnits(enemyTeam);
      const front = enemies.filter((e) => e.isFrontline);
      for (const foe of front.length > 0 ? front : enemies.slice(0, 2)) {
        foe.tauntRemainingSec = Math.max(foe.tauntRemainingSec, 2.0);
        foe.tauntTargetUid = caster.uid;
        this.emit({
          kind: 'taunt',
          sourceUid: caster.uid,
          sourceName: caster.name,
          sourceTeam: caster.team,
          targetUid: foe.uid,
          targetName: foe.name,
          targetTeam: foe.team,
          durationSec: 2.0,
          label: 'TAUNT',
          vfxId,
        });
      }
    }

    if (skill.healAtkMult) {
      for (const ally of targets) {
        this.applyHeal(caster, ally, effAtk * skill.healAtkMult, skill.name, vfxId);
      }
    }

    // Dazzle Shadow Wave & Omniknight Purification bonus frontline damage
    if (skill.id === 'dz_shadow_wave' || skill.id === 'omni_purification') {
      const enemyTeam = caster.team === 'player' ? 'enemy' : 'player';
      const enemies = this.aliveUnits(enemyTeam);
      const front = enemies.filter((e) => e.isFrontline);
      const mult = skill.id === 'dz_shadow_wave' ? 1.1 : 1.15;
      for (const foe of front.length > 0 ? front : enemies.slice(0, 2)) {
        if (!foe.alive) continue;
        this.dealDamage(caster, foe, effAtk * mult * skillScale, {
          canEvade: false,
          canCrit: true,
          allowCounter: false,
          kind: 'skill',
          label: skill.name,
          isAoe: true,
          vfxId,
        });
      }
    }
    if (skill.healMaxHpPct) {
      for (const ally of targets) {
        this.applyHeal(caster, ally, ally.maxHp * skill.healMaxHpPct, skill.name, vfxId);
      }
    }
    if (skill.shieldMaxHpPct) {
      const shieldVal = Math.round(caster.maxHp * skill.shieldMaxHpPct);
      for (const ally of targets) {
        if (!ally.alive) continue;
        ally.shield += shieldVal;
        this.emit({
          kind: 'shield',
          sourceUid: caster.uid,
          sourceName: caster.name,
          sourceTeam: caster.team,
          targetUid: ally.uid,
          targetName: ally.name,
          targetTeam: ally.team,
          amount: shieldVal,
          label: skill.name,
          vfxId,
        });
      }
    }
    if (skill.buff) {
      for (const ally of targets) {
        if (!ally.alive) continue;
        this.applyBuffOrDebuff(ally, skill.id, skill.buff, true);
      }
    }
  }

  private performSkillCast(caster: CombatUnit): void {
    const activeUpgrades = caster.unlockedSkills.filter((s) => s.kind === 'active_upgrade');
    const baseActive = caster.unlockedSkills.find((s) => s.kind === 'active');
    const primary = activeUpgrades[activeUpgrades.length - 1] ?? baseActive;

    caster.energy = 0;

    if (primary) {
      this.executeSkillEffect(caster, primary, true);

      // Multicast passive (Ogre Magi: 2x / 3x / 4x)
      if (caster.unlockedSkills.some((s) => s.trigger === 'multicast')) {
        const roll = this.rng.next();
        const multicastCount = roll < 0.05 ? 4 : roll < 0.2 ? 3 : roll < 0.55 ? 2 : 1;
        if (multicastCount > 1) {
          for (let m = 1; m < multicastCount; m++) {
            this.executeSkillEffect(caster, primary, false);
          }
          this.emit({
            kind: 'proc',
            sourceUid: caster.uid,
            sourceName: caster.name,
            sourceTeam: caster.team,
            label: `Multicast x${multicastCount}`,
            vfxId: 'multicast',
            multicastCount,
          });
        }
      }
    }

    for (const rider of caster.unlockedSkills) {
      if (rider.kind === 'cast_rider') {
        this.executeSkillEffect(caster, rider, false);
      }
    }

    // Fiery Soul stacks (Lina)
    if (caster.unlockedSkills.some((s) => s.trigger === 'fiery_soul')) {
      caster.fierySoulStacks = Math.min(3, caster.fierySoulStacks + 1);
      this.emit({
        kind: 'proc',
        sourceUid: caster.uid,
        sourceName: caster.name,
        sourceTeam: caster.team,
        targetUid: caster.uid,
        targetName: caster.name,
        targetTeam: caster.team,
        label: 'Fiery Soul',
        vfxId: 'fiery_soul',
        buffStat: 'spdPct',
      });
    }

    // Time Walk cast heal (Faceless Void)
    if (caster.unitId === 'faceless_void' && caster.unlockedSkills.some((s) => s.id === 'fv_time_walk')) {
      this.emit({
        kind: 'proc',
        sourceUid: caster.uid,
        sourceName: caster.name,
        sourceTeam: caster.team,
        targetUid: caster.uid,
        targetName: caster.name,
        targetTeam: caster.team,
        label: 'Time Walk',
        vfxId: 'time_walk',
      });
      this.applyHeal(caster, caster, caster.maxHp * 0.12, 'Time Walk', 'time_walk');
    }

    // Rearm energy refund (Tinker)
    const rearm = caster.unlockedSkills.find((s) => s.energyRefund && s.energyRefund > 0);
    if (rearm && rearm.energyRefund) {
      caster.energy = clamp(caster.energy + rearm.energyRefund, 0, caster.maxEnergy);
      this.emit({
        kind: 'proc',
        sourceUid: caster.uid,
        sourceName: caster.name,
        sourceTeam: caster.team,
        targetUid: caster.uid,
        targetName: caster.name,
        targetTeam: caster.team,
        amount: rearm.energyRefund,
        label: 'REARM',
        vfxId: 'rearm',
      });
    }
  }

  /**
   * Manually fires a player hero's ultimate when Auto-Cast is OFF and Energy is full.
   */
  triggerManualUlt(uid: string): CombatEvent[] {
    if (this.finished) return [];
    const unit = this.units.find(
      (u) =>
        u.uid === uid &&
        u.team === 'player' &&
        u.alive &&
        u.energy >= u.maxEnergy &&
        u.stunRemainingSec <= 0 &&
        u.frozenRemainingSec <= 0,
    );
    if (!unit) return [];

    const startIdx = this.events.length;
    this.performSkillCast(unit);
    this.checkOutcome();
    return this.events.slice(startIdx);
  }

  private applyPeriodicAuras(dtSec: number): void {
    for (const unit of this.units) {
      if (!unit.alive) continue;
      if (unit.unlockedSkills.some((s) => s.trigger === 'heartstopper')) {
        const enemies = this.aliveUnits(unit.team === 'player' ? 'enemy' : 'player');
        for (const foe of enemies) {
          const drain = Math.max(1, Math.round(foe.maxHp * 0.018 * dtSec));
          foe.hp = Math.max(1, foe.hp - drain);
          unit.damageDealt += drain;
        }
        if (this.tick % 15 === 0 && enemies.length > 0) {
          this.emit({
            kind: 'proc',
            sourceUid: unit.uid,
            sourceName: unit.name,
            sourceTeam: unit.team,
            targetUids: enemies.map((e) => e.uid),
            isAoe: true,
            label: 'Heartstopper',
            vfxId: 'heartstopper',
          });
        }
      }
    }
  }

  private checkOutcome(): void {
    const pAlive = this.aliveUnits('player').length;
    const eAlive = this.aliveUnits('enemy').length;
    if (pAlive === 0 || eAlive === 0) {
      this.finished = true;
      if (pAlive > 0 && eAlive === 0) this.winner = 'player';
      else if (eAlive > 0 && pAlive === 0) this.winner = 'enemy';
      else this.winner = 'draw';
      return;
    }
    if (this.timeSec >= this.rules.combat.maxDurationSec) {
      this.finished = true;
      const pPct =
        this.aliveUnits('player').reduce((s, u) => s + u.hp / u.maxHp, 0) /
        Math.max(1, this.units.filter((u) => u.team === 'player').length);
      const ePct =
        this.aliveUnits('enemy').reduce((s, u) => s + u.hp / u.maxHp, 0) /
        Math.max(1, this.units.filter((u) => u.team === 'enemy').length);
      this.winner = pPct >= ePct ? 'player' : 'enemy';
    }
  }

  /**
   * Advances simulation by exactly one fixed logical tick (rules.combat.tickMs).
   * Returns newly emitted CombatEvents from this tick.
   */
  stepTick(): CombatEvent[] {
    if (this.finished) return [];

    const startIdx = this.events.length;
    const dtSec = this.rules.combat.tickMs / 1000;
    this.tick += 1;
    this.timeSec += dtSec;

    for (const unit of this.units) {
      if (!unit.alive) continue;
      unit.stunRemainingSec = Math.max(0, unit.stunRemainingSec - dtSec);
      unit.frozenRemainingSec = Math.max(0, unit.frozenRemainingSec - dtSec);
      unit.tauntRemainingSec = Math.max(0, unit.tauntRemainingSec - dtSec);
      unit.invulnerableSec = Math.max(0, unit.invulnerableSec - dtSec);
      unit.knockupSec = Math.max(0, unit.knockupSec - dtSec);
      if (unit.invulnerableSec === 0) unit.blinkTargetUid = null;
      if (unit.tauntRemainingSec === 0) unit.tauntTargetUid = null;

      unit.buffs = unit.buffs
        .map((b) => ({ ...b, remainingSec: b.remainingSec - dtSec }))
        .filter((b) => b.remainingSec > 0);
      unit.debuffs = unit.debuffs
        .map((d) => ({ ...d, remainingSec: d.remainingSec - dtSec }))
        .filter((d) => d.remainingSec > 0);
    }

    this.applyPeriodicAuras(dtSec);

    const turnOrder = [...this.units]
      .filter((u) => u.alive)
      .sort((a, b) => this.getEffectiveSpd(b) - this.getEffectiveSpd(a) || a.slot - b.slot);

    for (const unit of turnOrder) {
      if (!unit.alive || unit.frozenRemainingSec > 0 || unit.stunRemainingSec > 0) continue;

      if (unit.energy >= unit.maxEnergy && (unit.team === 'enemy' || this.autoCastPlayer)) {
        this.performSkillCast(unit);
        this.checkOutcome();
        if (this.finished) break;
        continue;
      }

      unit.attackCooldownSec -= dtSec;
      if (unit.attackCooldownSec <= 0) {
        this.performBasicAttack(unit);
        unit.attackCooldownSec = this.calcAttackInterval(this.getEffectiveSpd(unit));
        this.checkOutcome();
        if (this.finished) break;
      }
    }

    this.checkOutcome();
    return this.events.slice(startIdx);
  }

  runToCompletion(): BattleResult {
    const maxTicks = Math.ceil((this.rules.combat.maxDurationSec * 1000) / this.rules.combat.tickMs) + 5;
    while (!this.finished && this.tick < maxTicks) {
      this.stepTick();
    }
    return this.getResult();
  }

  getResult(): BattleResult {
    const playerUnits = this.units.filter((u) => u.team === 'player');
    const enemyUnits = this.units.filter((u) => u.team === 'enemy');
    return {
      winner: this.winner,
      durationSec: Number(this.timeSec.toFixed(1)),
      ticks: this.tick,
      playerAliveCount: playerUnits.filter((u) => u.alive).length,
      enemyAliveCount: enemyUnits.filter((u) => u.alive).length,
      playerDamageTotal: playerUnits.reduce((s, u) => s + u.damageDealt, 0),
      enemyDamageTotal: enemyUnits.reduce((s, u) => s + u.damageDealt, 0),
      units: this.units,
      events: this.events,
    };
  }
}
