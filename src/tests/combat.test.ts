import { describe, expect, it } from 'vitest';
import unitsJson from '../data/units.json';
import { BattleSimulation } from '../engine/combat';
import { getBaseRules } from '../engine/rulesManager';
import type { UnitDef } from '../types/game';

const units = unitsJson as unknown as UnitDef[];
const rules = getBaseRules();

describe('5v5 Combat Simulation', () => {
  it('runs deterministically to completion with identical results for same seed', () => {
    const pTeam = [
      { unitId: 'axe', level: 20, star: 2, slot: 0 },
      { unitId: 'melee_creep', level: 20, star: 2, slot: 1 },
      { unitId: 'ogre_magi', level: 20, star: 2, slot: 2 },
      { unitId: 'crystal_maiden', level: 20, star: 2, slot: 3 },
      { unitId: 'dazzle', level: 20, star: 2, slot: 4 },
    ];
    const eTeam = [
      { unitId: 'centaur_brute', level: 12, star: 1, slot: 0 },
      { unitId: 'ancient_golem', level: 12, star: 1, slot: 1 },
      { unitId: 'alpha_wolf', level: 12, star: 1, slot: 2 },
      { unitId: 'ranged_creep', level: 12, star: 1, slot: 3 },
      { unitId: 'siege_cart', level: 12, star: 1, slot: 4 },
    ];

    const simA = new BattleSimulation(pTeam, eTeam, units, rules, 2026);
    const simB = new BattleSimulation(pTeam, eTeam, units, rules, 2026);

    const resA = simA.runToCompletion();
    const resB = simB.runToCompletion();

    expect(resA.winner).toBe('player');
    expect(resA.ticks).toBe(resB.ticks);
    expect(resA.playerDamageTotal).toBe(resB.playerDamageTotal);
    expect(resA.events.length).toBe(resB.events.length);
  });

  it('auto-casts unlocked skills when energy reaches 100 and triggers Reincarnation', () => {
    const pTeam = [
      { unitId: 'wraith_king', level: 75, star: 5, slot: 0 },
      { unitId: 'dazzle', level: 45, star: 4, slot: 2 },
    ];
    const eTeam = [
      { unitId: 'phantom_assassin', level: 90, star: 5, slot: 0 },
      { unitId: 'lina', level: 90, star: 5, slot: 2 },
      { unitId: 'sniper', level: 90, star: 5, slot: 3 },
    ];

    const sim = new BattleSimulation(pTeam, eTeam, units, rules, 88);
    const result = sim.runToCompletion();

    const skillEvents = result.events.filter((e) => e.kind === 'skill');
    expect(skillEvents.length).toBeGreaterThan(0);

    const revives = result.events.filter((e) => e.kind === 'revive' && e.label === 'Reincarnation');
    expect(revives.length).toBe(1);
  });

  it('melee attacks target frontline before backline', () => {
    const pTeam = [{ unitId: 'alpha_wolf', level: 10, star: 2, slot: 0 }];
    const eTeam = [
      { unitId: 'melee_creep', level: 10, star: 2, slot: 0 },
      { unitId: 'ranged_creep', level: 10, star: 2, slot: 2 },
    ];

    const sim = new BattleSimulation(pTeam, eTeam, units, rules, 55);
    for (let i = 0; i < 20; i++) {
      sim.stepTick();
    }

    const firstAttack = sim.events.find(
      (e) => e.sourceTeam === 'player' && e.kind === 'attack',
    );
    expect(firstAttack?.targetUid).toContain('melee_creep');
  });

  it('holds player ultimate at 100 energy when autoCastPlayer=false until triggerManualUlt is called', () => {
    const pTeam = [{ unitId: 'lina', level: 20, star: 2, slot: 2 }];
    const eTeam = [{ unitId: 'ancient_golem', level: 40, star: 4, slot: 0 }];
    const sim = new BattleSimulation(pTeam, eTeam, units, rules, 101);
    sim.autoCastPlayer = false;

    const lina = sim.units.find((u) => u.unitId === 'lina')!;
    lina.energy = lina.maxEnergy;
    sim.stepTick();

    // Still at maxEnergy and no skill cast occurred automatically
    expect(lina.energy).toBe(lina.maxEnergy);
    expect(sim.events.some((e) => e.sourceUid === lina.uid && e.kind === 'skill')).toBe(false);

    const castEvents = sim.triggerManualUlt(lina.uid);
    expect(castEvents.some((e) => e.kind === 'skill' && e.vfxId === 'laguna_blade')).toBe(true);
    expect(lina.energy).toBeLessThan(lina.maxEnergy);
  });

  it('triggers Axe deterministic 4-hit Counter Helix and Culling Blade kill reset/armor stack', () => {
    const pTeam = [{ unitId: 'axe', level: 45, star: 4, slot: 0 }];
    const eTeam = [
      { unitId: 'alpha_wolf', level: 35, star: 3, slot: 0 },
      { unitId: 'ancient_golem', level: 45, star: 4, slot: 1 },
    ];
    const sim = new BattleSimulation(pTeam, eTeam, units, rules, 77);
    sim.autoCastPlayer = false;

    const axe = sim.units.find((u) => u.unitId === 'axe')!;
    const golem = sim.units.find((u) => u.unitId === 'ancient_golem')!;
    const wolf = sim.units.find((u) => u.unitId === 'alpha_wolf')!;

    // Step enough ticks for enemy frontline to land 4 hits on Axe
    for (let i = 0; i < 120 && !sim.events.some((e) => e.vfxId === 'counter_helix'); i++) {
      sim.stepTick();
    }
    const helixEv = sim.events.find((e) => e.vfxId === 'counter_helix');
    expect(helixEv).toBeDefined();

    // Prime low-HP golem so Berserker's Call brings it lower and Culling Blade executes cleanly
    wolf.alive = false;
    wolf.hp = 0;
    golem.alive = true;
    golem.hp = Math.round(axe.atk * 1.9);
    axe.energy = axe.maxEnergy;
    sim.triggerManualUlt(axe.uid);
    expect(golem.alive).toBe(false);
    expect(axe.cullingArmorStacks).toBe(1);
    expect(axe.energy).toBe(60);
  });

  it('applies Faceless Void Chronosphere time freeze and Juggernaut Omnislash invulnerability', () => {
    const pTeam = [
      { unitId: 'juggernaut', level: 50, star: 4, slot: 0 },
      { unitId: 'faceless_void', level: 50, star: 4, slot: 1 },
    ];
    const eTeam = [{ unitId: 'ancient_golem', level: 60, star: 5, slot: 0 }];
    const sim = new BattleSimulation(pTeam, eTeam, units, rules, 303);
    sim.autoCastPlayer = false;

    const jugg = sim.units.find((u) => u.unitId === 'juggernaut')!;
    const fv = sim.units.find((u) => u.unitId === 'faceless_void')!;
    const golem = sim.units.find((u) => u.unitId === 'ancient_golem')!;

    jugg.energy = jugg.maxEnergy;
    const jugEvents = sim.triggerManualUlt(jugg.uid);
    expect(jugg.invulnerableSec).toBeGreaterThan(0);
    expect(jugEvents.some((e) => e.vfxId === 'omnislash')).toBe(true);

    golem.energy = 0;
    const prevCd = golem.attackCooldownSec;
    fv.energy = fv.maxEnergy;
    const fvEvents = sim.triggerManualUlt(fv.uid);
    expect(golem.frozenRemainingSec).toBeGreaterThan(0);
    expect(fvEvents.some((e) => e.vfxId === 'chronosphere')).toBe(true);

    // Next tick: frozen enemy cooldown does not advance and it takes zero actions
    sim.stepTick();
    expect(golem.attackCooldownSec).toBe(prevCd);
  });

  it('emits shield break, block, taunt, and debuff events plus Dazzle Shadow Wave dual heal+damage', () => {
    const pTeam = [
      { unitId: 'axe', level: 45, star: 4, slot: 0 },
      { unitId: 'dazzle', level: 45, star: 4, slot: 2 },
    ];
    const eTeam = [{ unitId: 'melee_creep', level: 25, star: 2, slot: 0 }];
    const sim = new BattleSimulation(pTeam, eTeam, units, rules, 505);
    sim.autoCastPlayer = false;

    const axe = sim.units.find((u) => u.unitId === 'axe')!;
    const dazzle = sim.units.find((u) => u.unitId === 'dazzle')!;
    const creep = sim.units.find((u) => u.unitId === 'melee_creep')!;

    axe.hp = Math.round(axe.maxHp * 0.5);
    dazzle.energy = dazzle.maxEnergy;
    const swEvents = sim.triggerManualUlt(dazzle.uid);
    expect(swEvents.some((e) => e.kind === 'heal')).toBe(true);
    expect(swEvents.some((e) => e.kind === 'skill' && e.targetUid === creep.uid)).toBe(true);
    expect(swEvents.some((e) => e.kind === 'debuff' && e.debuffStat === 'defPct')).toBe(true);

    // Taunt + Shield Break check
    axe.energy = axe.maxEnergy;
    const axeEvents = sim.triggerManualUlt(axe.uid);
    expect(axeEvents.some((e) => e.kind === 'taunt' && e.targetUid === creep.uid)).toBe(true);

    creep.shield = 5;
    creep.hp = creep.maxHp;
    for (let i = 0; i < 40 && !sim.events.some((e) => e.kind === 'break'); i++) {
      sim.stepTick();
    }
    expect(sim.events.some((e) => e.kind === 'break' && e.shieldBroken)).toBe(true);
  });
});
