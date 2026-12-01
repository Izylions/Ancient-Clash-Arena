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
});
