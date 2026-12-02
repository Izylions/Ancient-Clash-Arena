import { describe, expect, it } from 'vitest';
import unitsJson from '../data/units.json';
import { BattleSimulation } from '../engine/combat';
import { getBaseRules } from '../engine/rulesManager';
import { evalProjectilePos, SKILL_VFX_PRESETS, UNIT_BASIC_ATTACK_VFX, VfxSystem } from '../engine/vfxSystem';
import type { CombatEvent, CombatUnit, UnitDef } from '../types/game';

const units = unitsJson as unknown as UnitDef[];
const rules = getBaseRules();
const unitMap = new Map(units.map((u) => [u.id, u]));

describe('Combat VFX & Trajectory System', () => {
  it('computes curved projectile trajectories, spawns arrival impacts, and expires to zero active objects', () => {
    const pTeam = [{ unitId: 'drow_ranger', level: 30, star: 3, slot: 2 }];
    const eTeam = [{ unitId: 'ancient_golem', level: 30, star: 3, slot: 0 }];
    const sim = new BattleSimulation(pTeam, eTeam, units, rules, 42);

    const posMap = new Map<string, { x: number; y: number }>();
    const drow = sim.units.find((u) => u.unitId === 'drow_ranger')!;
    const golem = sim.units.find((u) => u.unitId === 'ancient_golem')!;
    posMap.set(drow.uid, { x: 80, y: 200 });
    posMap.set(golem.uid, { x: 320, y: 200 });

    const vfx = new VfxSystem();
    const atkEv: CombatEvent = {
      tick: 1,
      timeSec: 0.1,
      kind: 'attack',
      sourceUid: drow.uid,
      sourceName: drow.name,
      sourceTeam: 'player',
      targetUid: golem.uid,
      targetName: golem.name,
      targetTeam: 'enemy',
      amount: 120,
      label: 'Attack',
    };

    vfx.ingestEvents([atkEv], sim.units, unitMap, (u) => posMap.get(u.uid)!, { x: 440, y: 340 });
    expect(vfx.projectiles.length).toBe(1);
    const proj = vfx.projectiles[0]!;
    expect(proj.kind).toBe('frost_arrow');
    expect(proj.arcHeight).toBeGreaterThan(0);

    // Advance halfway: mid-flight position arcs upward (y < baseline 190)
    vfx.update(proj.duration * 0.5, 1, (uid) => posMap.get(uid));
    expect(vfx.projectiles.length).toBe(1);
    const mid = evalProjectilePos(vfx.projectiles[0]!);
    expect(mid.y).toBeLessThan(190);
    expect(vfx.projectiles[0]!.trail.length).toBeGreaterThan(1);

    // Advance past arrival: projectile removes cleanly and triggers impact particle burst
    vfx.update(proj.duration * 0.6, 1, (uid) => posMap.get(uid));
    expect(vfx.projectiles.length).toBe(0);
    expect(vfx.particles.length).toBeGreaterThan(0);

    // Advance 3s: all particles & floaters expire completely (zero lingering leaks)
    vfx.update(3.0, 1);
    const counts = vfx.getActiveCounts();
    expect(counts.projectiles).toBe(0);
    expect(counts.particles).toBe(0);
    expect(counts.floaters).toBe(0);
    expect(counts.slashes).toBe(0);
  });

  it('scales projectile & particle lifetimes at 2x speed twice as fast as 1x speed', () => {
    const pTeam = [{ unitId: 'lina', level: 20, star: 2, slot: 2 }];
    const eTeam = [{ unitId: 'melee_creep', level: 20, star: 2, slot: 0 }];
    const sim = new BattleSimulation(pTeam, eTeam, units, rules, 12);
    const lina = sim.units.find((u) => u.unitId === 'lina')!;
    const creep = sim.units.find((u) => u.unitId === 'melee_creep')!;

    const getPos = (u: CombatUnit) =>
      u.team === 'player' ? { x: 70, y: 180 } : { x: 320, y: 180 };

    const ev: CombatEvent = {
      tick: 1,
      timeSec: 0.1,
      kind: 'attack',
      sourceUid: lina.uid,
      sourceName: lina.name,
      sourceTeam: 'player',
      targetUid: creep.uid,
      targetName: creep.name,
      targetTeam: 'enemy',
      amount: 100,
    };

    const vfx1x = new VfxSystem();
    vfx1x.ingestEvents([ev], sim.units, unitMap, getPos, { x: 400, y: 300 });
    vfx1x.update(0.16, 1);

    const vfx2x = new VfxSystem();
    vfx2x.ingestEvents([ev], sim.units, unitMap, getPos, { x: 400, y: 300 });
    vfx2x.update(0.08, 2);

    expect(vfx1x.projectiles[0]!.elapsed).toBeCloseTo(vfx2x.projectiles[0]!.elapsed, 5);
  });

  it('caps particle/projectile/floater pools and handles CC, break, block, heal, crit, and melee dash impulses', () => {
    const pTeam = [
      { unitId: 'axe', level: 50, star: 4, slot: 0 },
      { unitId: 'dazzle', level: 50, star: 4, slot: 2 },
    ];
    const eTeam = [{ unitId: 'ancient_golem', level: 50, star: 4, slot: 0 }];
    const sim = new BattleSimulation(pTeam, eTeam, units, rules, 99);
    const axe = sim.units.find((u) => u.unitId === 'axe')!;
    const dazzle = sim.units.find((u) => u.unitId === 'dazzle')!;
    const golem = sim.units.find((u) => u.unitId === 'ancient_golem')!;

    const getPos = (u: CombatUnit) =>
      u.team === 'player' ? { x: 140, y: 160 } : { x: 260, y: 160 };

    const vfx = new VfxSystem();
    const spam: CombatEvent[] = [];
    for (let i = 0; i < 80; i++) {
      spam.push({
        tick: i,
        timeSec: i * 0.1,
        kind: 'attack',
        sourceUid: axe.uid,
        sourceName: axe.name,
        sourceTeam: 'player',
        targetUid: golem.uid,
        targetName: golem.name,
        targetTeam: 'enemy',
        amount: 250,
        isCrit: i % 2 === 0,
      });
    }
    spam.push(
      {
        tick: 81,
        timeSec: 8.1,
        kind: 'taunt',
        sourceUid: axe.uid,
        sourceName: axe.name,
        sourceTeam: 'player',
        targetUid: golem.uid,
        targetName: golem.name,
        targetTeam: 'enemy',
        durationSec: 2.6,
        label: 'TAUNT',
      },
      {
        tick: 82,
        timeSec: 8.2,
        kind: 'debuff',
        sourceUid: dazzle.uid,
        sourceName: dazzle.name,
        sourceTeam: 'player',
        targetUid: golem.uid,
        targetName: golem.name,
        targetTeam: 'enemy',
        debuffStat: 'defPct',
        durationSec: 4,
        label: 'ARMOR BREAK',
      },
      {
        tick: 83,
        timeSec: 8.3,
        kind: 'break',
        sourceUid: axe.uid,
        sourceName: axe.name,
        sourceTeam: 'player',
        targetUid: golem.uid,
        targetName: golem.name,
        targetTeam: 'enemy',
        label: 'SHIELD BREAK',
        shieldBroken: true,
      },
      {
        tick: 84,
        timeSec: 8.4,
        kind: 'block',
        sourceUid: golem.uid,
        sourceName: golem.name,
        sourceTeam: 'enemy',
        targetUid: axe.uid,
        targetName: axe.name,
        targetTeam: 'player',
        label: 'BLOCKED',
        blocked: true,
      },
    );

    vfx.ingestEvents(spam, sim.units, unitMap, getPos, { x: 400, y: 300 });
    const counts = vfx.getActiveCounts();
    expect(counts.slashes).toBeLessThanOrEqual(32);
    expect(counts.particles).toBeLessThanOrEqual(240);
    expect(counts.floaters).toBeLessThanOrEqual(48);
    expect(counts.taunts).toBe(1);
    expect(vfx.getUnitImpulse(axe.uid)!.dashX).toBeGreaterThan(0);
    expect(vfx.getUnitImpulse(golem.uid)!.debuffTintTimer).toBeGreaterThan(0);
    expect(vfx.floaters.some((f) => f.text === 'SHIELD BREAK!')).toBe(true);
    expect(vfx.floaters.some((f) => f.text === 'ARMOR BREAK')).toBe(true);
    expect(vfx.floaters.some((f) => f.text === 'BLOCK')).toBe(true);
  });

  it('maps every single one of the 30 units and all skill vfxIds with zero gaps', () => {
    expect(units).toHaveLength(30);
    for (const u of units) {
      expect(UNIT_BASIC_ATTACK_VFX[u.id]).toBeDefined();
      for (const sk of u.skills) {
        expect(sk.vfxId).toBeTruthy();
        expect(SKILL_VFX_PRESETS[sk.vfxId!]).toBeDefined();
      }
    }
  });

  it('spawns animated VFX for all 30 units and all skill vfxIds and drains cleanly to zero', () => {
    const vfx = new VfxSystem();
    for (const u of units) {
      const enemyId = u.id === 'ancient_golem' ? 'melee_creep' : 'ancient_golem';
      const sim = new BattleSimulation(
        [{ unitId: u.id, level: 80, star: 5, slot: u.range === 'melee' ? 0 : 2 }],
        [{ unitId: enemyId, level: 80, star: 5, slot: 0 }],
        units,
        rules,
        42,
      );
      const src = sim.units.find((x) => x.team === 'player')!;
      const tgt = sim.units.find((x) => x.team === 'enemy')!;
      const getPos = (cu: CombatUnit) =>
        cu.team === 'player' ? { x: 100, y: 170 } : { x: 310, y: 170 };

      vfx.reset();
      vfx.ingestEvents(
        [
          {
            tick: 1,
            timeSec: 0.1,
            kind: 'attack',
            sourceUid: src.uid,
            sourceName: src.name,
            sourceTeam: 'player',
            targetUid: tgt.uid,
            targetName: tgt.name,
            targetTeam: 'enemy',
            amount: 100,
            label: 'Attack',
          },
        ],
        sim.units,
        unitMap,
        getPos,
        { x: 440, y: 340 },
      );

      for (const sk of u.skills) {
        vfx.ingestEvents(
          [
            {
              tick: 2,
              timeSec: 0.2,
              kind: 'skill',
              sourceUid: src.uid,
              sourceName: src.name,
              sourceTeam: 'player',
              targetUid: tgt.uid,
              targetName: tgt.name,
              targetTeam: 'enemy',
              targetUids: [tgt.uid],
              isAoe: sk.target === 'all_enemies' || sk.target === 'frontline',
              label: sk.name,
              vfxId: sk.vfxId,
              durationSec: 1.0,
            },
          ],
          sim.units,
          unitMap,
          getPos,
          { x: 440, y: 340 },
        );
      }

      const active = vfx.getActiveCounts();
      const total =
        active.projectiles +
        active.slashes +
        active.zones +
        active.beams +
        active.particles +
        active.floaters;
      expect(total).toBeGreaterThan(0);

      // Advance 6s at 2x speed (3s * 2x) -> everything drains to zero
      vfx.update(3.0, 2);
      const after = vfx.getActiveCounts();
      expect(after.projectiles).toBe(0);
      expect(after.slashes).toBe(0);
      expect(after.zones).toBe(0);
      expect(after.beams).toBe(0);
      expect(after.taunts).toBe(0);
      expect(after.particles).toBe(0);
      expect(after.floaters).toBe(0);
    }
  });

  it('ingests full 5v5 multi-tier battles across R, SR, SSR, and UR squads without errors or leaks', () => {
    const squads = [
      [
        { unitId: 'melee_creep', level: 30, star: 3, slot: 0 },
        { unitId: 'centaur_brute', level: 30, star: 3, slot: 1 },
        { unitId: 'ranged_creep', level: 30, star: 3, slot: 2 },
        { unitId: 'siege_cart', level: 30, star: 3, slot: 3 },
        { unitId: 'alpha_wolf', level: 30, star: 3, slot: 4 },
      ],
      [
        { unitId: 'axe', level: 55, star: 4, slot: 0 },
        { unitId: 'mars', level: 55, star: 4, slot: 1 },
        { unitId: 'dazzle', level: 55, star: 4, slot: 2 },
        { unitId: 'lina', level: 55, star: 4, slot: 3 },
        { unitId: 'jakiro', level: 55, star: 4, slot: 4 },
      ],
      [
        { unitId: 'tidehunter', level: 70, star: 5, slot: 0 },
        { unitId: 'juggernaut', level: 70, star: 5, slot: 1 },
        { unitId: 'necrophos', level: 70, star: 5, slot: 2 },
        { unitId: 'luna', level: 70, star: 5, slot: 3 },
        { unitId: 'enigma', level: 70, star: 5, slot: 4 },
      ],
      [
        { unitId: 'wraith_king', level: 80, star: 5, slot: 0 },
        { unitId: 'faceless_void', level: 80, star: 5, slot: 1 },
        { unitId: 'drow_ranger', level: 80, star: 5, slot: 2 },
        { unitId: 'tinker', level: 80, star: 5, slot: 3 },
        { unitId: 'invoker', level: 80, star: 5, slot: 4 },
      ],
    ];

    for (let i = 0; i < squads.length; i++) {
      const pTeam = squads[i]!;
      const eTeam = squads[(i + 1) % squads.length]!;
      const sim = new BattleSimulation(pTeam, eTeam, units, rules, 100 + i);
      const vfx = new VfxSystem();
      const getPos = (u: CombatUnit) =>
        u.team === 'player'
          ? { x: u.isFrontline ? 150 : 80, y: 100 + u.slot * 45 }
          : { x: u.isFrontline ? 290 : 360, y: 100 + u.slot * 45 };

      while (!sim.finished) {
        const evs = sim.stepTick();
        vfx.ingestEvents(evs, sim.units, unitMap, getPos, { x: 440, y: 340 });
        vfx.update(rules.combat.tickMs / 1000, 1, (uid) => {
          const cu = sim.units.find((x) => x.uid === uid);
          return cu ? getPos(cu) : undefined;
        });
      }

      // Post-battle settle
      vfx.update(5.0, 1);
      const counts = vfx.getActiveCounts();
      expect(counts.projectiles).toBe(0);
      expect(counts.slashes).toBe(0);
      expect(counts.zones).toBe(0);
      expect(counts.beams).toBe(0);
      expect(counts.taunts).toBe(0);
      expect(counts.particles).toBe(0);
      expect(counts.floaters).toBe(0);
      expect(counts.afterimages).toBe(0);
    }
  });

  it('assigns explicit animKind to every skill preset and enforces melee charge vs ranged projectile logic', () => {
    for (const preset of Object.values(SKILL_VFX_PRESETS)) {
      expect(preset.animKind).toBeTruthy();
    }

    const pTeam = [
      { unitId: 'axe', level: 50, star: 4, slot: 0 },
      { unitId: 'mars', level: 50, star: 4, slot: 1 },
      { unitId: 'lina', level: 50, star: 4, slot: 2 },
    ];
    const eTeam = [
      { unitId: 'ancient_golem', level: 50, star: 4, slot: 0 },
      { unitId: 'melee_creep', level: 50, star: 4, slot: 1 },
    ];
    const sim = new BattleSimulation(pTeam, eTeam, units, rules, 77);
    const axe = sim.units.find((u) => u.unitId === 'axe')!;
    const mars = sim.units.find((u) => u.unitId === 'mars')!;
    const lina = sim.units.find((u) => u.unitId === 'lina')!;
    const golem = sim.units.find((u) => u.unitId === 'ancient_golem')!;
    const getPos = (u: CombatUnit) =>
      u.team === 'player' ? { x: u.isFrontline ? 150 : 75, y: 170 } : { x: 290, y: 170 };

    // 1. Melee basic attack: Axe charges physically forward without spawning projectiles
    const vfx = new VfxSystem();
    vfx.ingestEvents(
      [
        {
          tick: 1,
          timeSec: 0.1,
          kind: 'attack',
          sourceUid: axe.uid,
          sourceName: axe.name,
          sourceTeam: 'player',
          targetUid: golem.uid,
          targetName: golem.name,
          targetTeam: 'enemy',
          amount: 95,
          label: 'Attack',
        },
      ],
      sim.units,
      unitMap,
      getPos,
      { x: 440, y: 340 },
    );
    expect(vfx.projectiles).toHaveLength(0);
    vfx.update(0.2, 1);
    const axeMeleePose = vfx.getUnitPose(axe.uid);
    expect(axeMeleePose.offsetX).toBeGreaterThan(80);
    expect(vfx.slashes).toHaveLength(1);

    // 2. Ranged basic attack: Lina shoots from afar with projectile, triggers hitFlash on projectile arrival
    vfx.reset();
    vfx.ingestEvents(
      [
        {
          tick: 2,
          timeSec: 0.2,
          kind: 'attack',
          sourceUid: lina.uid,
          sourceName: lina.name,
          sourceTeam: 'player',
          targetUid: golem.uid,
          targetName: golem.name,
          targetTeam: 'enemy',
          amount: 110,
          label: 'Attack',
        },
      ],
      sim.units,
      unitMap,
      getPos,
      { x: 440, y: 340 },
    );
    expect(vfx.projectiles).toHaveLength(1);
    vfx.update(0.16, 1);
    expect(Math.abs(vfx.getUnitPose(lina.uid).offsetX)).toBeLessThan(20);
    // Advance in realistic frames up to arrival frame (duration 0.32s)
    for (let i = 0; i < 6 && vfx.projectiles.length > 0; i++) {
      vfx.update(0.04, 1);
    }
    expect(vfx.projectiles).toHaveLength(0);
    expect(vfx.getUnitImpulse(golem.uid)!.hitFlash).toBeGreaterThan(0.4);

    // 3. Axe Berserker's Call: jumps in airborne leap arc & centers shockwave on enemy frontline
    vfx.reset();
    vfx.ingestEvents(
      [
        {
          tick: 3,
          timeSec: 0.3,
          kind: 'skill',
          sourceUid: axe.uid,
          sourceName: axe.name,
          sourceTeam: 'player',
          targetUid: golem.uid,
          targetName: golem.name,
          targetTeam: 'enemy',
          targetUids: [golem.uid],
          isAoe: true,
          label: "Berserker's Call",
          vfxId: 'berserkers_call',
        },
      ],
      sim.units,
      unitMap,
      getPos,
      { x: 440, y: 340 },
    );
    vfx.update(0.14, 1);
    const callPose = vfx.getUnitPose(axe.uid);
    expect(callPose.jumpY).toBeGreaterThan(20);
    expect(callPose.isAirborne).toBe(true);
    expect(vfx.zones[0]!.x).toBe(290); // Enemy frontline, not Axe's home tile (150)

    // 4. Mars Spear of Mars (throw_cast) vs Arena of Blood (leap_slam)
    vfx.reset();
    vfx.ingestEvents(
      [
        {
          tick: 4,
          timeSec: 0.4,
          kind: 'skill',
          sourceUid: mars.uid,
          sourceName: mars.name,
          sourceTeam: 'player',
          targetUid: golem.uid,
          targetName: golem.name,
          targetTeam: 'enemy',
          targetUids: [golem.uid],
          label: 'Spear of Mars',
          vfxId: 'spear_of_mars',
        },
      ],
      sim.units,
      unitMap,
      getPos,
      { x: 440, y: 340 },
    );
    expect(vfx.getUnitImpulse(mars.uid)!.anim?.kind).toBe('throw_cast');
    expect(vfx.projectiles[0]!.kind).toBe('spear');
  });

  it('runs Void Time Walk afterimages, Juggernaut Omnislash waypoints, Tinker Laser hit-reaction & 2x sync settle', () => {
    const pTeam = [
      { unitId: 'faceless_void', level: 80, star: 5, slot: 0 },
      { unitId: 'juggernaut', level: 80, star: 5, slot: 1 },
      { unitId: 'tinker', level: 80, star: 5, slot: 2 },
    ];
    const eTeam = [
      { unitId: 'ancient_golem', level: 80, star: 5, slot: 0 },
      { unitId: 'centaur_brute', level: 80, star: 5, slot: 1 },
    ];
    const sim = new BattleSimulation(pTeam, eTeam, units, rules, 88);
    const fv = sim.units.find((u) => u.unitId === 'faceless_void')!;
    const jugg = sim.units.find((u) => u.unitId === 'juggernaut')!;
    const tinker = sim.units.find((u) => u.unitId === 'tinker')!;
    const golem = sim.units.find((u) => u.unitId === 'ancient_golem')!;
    const brute = sim.units.find((u) => u.unitId === 'centaur_brute')!;
    const getPos = (u: CombatUnit) =>
      u.team === 'player'
        ? { x: u.isFrontline ? 150 : 75, y: 120 + u.slot * 45 }
        : { x: 290, y: 120 + u.slot * 45 };

    const vfx = new VfxSystem();
    vfx.ingestEvents(
      [
        {
          tick: 1,
          timeSec: 0.1,
          kind: 'proc',
          sourceUid: fv.uid,
          sourceName: fv.name,
          sourceTeam: 'player',
          targetUid: fv.uid,
          label: 'Time Walk',
          vfxId: 'time_walk',
        },
        {
          tick: 2,
          timeSec: 0.2,
          kind: 'skill',
          sourceUid: jugg.uid,
          sourceName: jugg.name,
          sourceTeam: 'player',
          targetUid: golem.uid,
          targetUids: [golem.uid, brute.uid],
          label: 'Omnislash',
          vfxId: 'omnislash',
        },
        {
          tick: 3,
          timeSec: 0.3,
          kind: 'proc',
          sourceUid: tinker.uid,
          sourceName: tinker.name,
          sourceTeam: 'player',
          targetUid: brute.uid,
          targetUids: [brute.uid],
          label: 'Laser Beam',
          vfxId: 'laser_beam',
        },
      ],
      sim.units,
      unitMap,
      getPos,
      { x: 440, y: 340 },
    );

    expect(vfx.getUnitImpulse(tinker.uid)!.anim?.kind).toBe('beam_fire');
    expect(vfx.getUnitImpulse(brute.uid)!.hitFlash).toBeGreaterThanOrEqual(0.9);
    expect(vfx.getUnitImpulse(brute.uid)!.recoilX).toBeGreaterThan(0);

    // Step in small 2x frames so afterimages spawn along Void Time Walk + Omnislash paths
    for (let i = 0; i < 6; i++) {
      vfx.update(0.03, 2);
    }
    expect(vfx.afterimages.length).toBeGreaterThan(0);

    // Settle completely -> zero lingering ghosts or offsets
    vfx.update(3.0, 2);
    expect(vfx.getActiveCounts().afterimages).toBe(0);
    expect(vfx.getUnitPose(fv.uid).offsetX).toBe(0);
    expect(vfx.getUnitPose(jugg.uid).offsetX).toBe(0);
    expect(vfx.getUnitPose(tinker.uid).offsetX).toBe(0);
  });
});
