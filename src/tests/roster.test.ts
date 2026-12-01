import { describe, expect, it } from 'vitest';
import unitsJson from '../data/units.json';
import type { UnitDef } from '../types/game';

const units = unitsJson as unknown as UnitDef[];

describe('30-Unit Roster Integrity', () => {
  it('contains exactly 30 units with exact rarity distribution', () => {
    expect(units).toHaveLength(30);
    expect(units.filter((u) => u.rarity === 'R')).toHaveLength(6);
    expect(units.filter((u) => u.rarity === 'SR')).toHaveLength(10);
    expect(units.filter((u) => u.rarity === 'SSR')).toHaveLength(8);
    expect(units.filter((u) => u.rarity === 'UR')).toHaveLength(6);
  });

  it('includes every named hero and creep from the specification', () => {
    const names = new Set(units.map((u) => u.name));
    const expected = [
      'Melee Creep',
      'Ranged Creep',
      'Siege Cart',
      'Alpha Wolf',
      'Centaur Brute',
      'Ancient Golem',
      'Ogre Magi',
      'Crystal Maiden',
      'Axe',
      'Centaur Warrunner',
      'Witch Doctor',
      'Dazzle',
      'Lina',
      'Jakiro',
      'Abaddon',
      'Mars',
      'Juggernaut',
      'Omniknight',
      'Necrophos',
      'Magnus',
      'Tidehunter',
      'Luna',
      'Sniper',
      'Enigma',
      'Faceless Void',
      'Drow Ranger',
      'Phantom Assassin',
      'Tinker',
      'Invoker',
      'Wraith King',
    ];
    for (const name of expected) {
      expect(names.has(name)).toBe(true);
    }
  });

  it('validates unique IDs, stats, roles, ranges, power spikes, and skill thresholds', () => {
    const ids = new Set<string>();
    const validRoles = new Set(['tank', 'dps', 'healer', 'control', 'aoe', 'support']);
    const validRanges = new Set(['melee', 'ranged']);
    const validSpikes = new Set(['fodder', 'early', 'mid', 'late']);

    for (const u of units) {
      expect(ids.has(u.id)).toBe(false);
      ids.add(u.id);

      expect(validRoles.has(u.role)).toBe(true);
      expect(validRanges.has(u.range)).toBe(true);
      expect(validSpikes.has(u.powerSpike)).toBe(true);

      expect(u.stats.hp).toBeGreaterThan(0);
      expect(u.stats.atk).toBeGreaterThan(0);
      expect(u.stats.def).toBeGreaterThanOrEqual(0);
      expect(u.stats.spd).toBeGreaterThan(0);
      expect(u.stats.energyGain).toBeGreaterThan(0);

      if (u.rarity === 'R') {
        expect(u.skills.length).toBeGreaterThanOrEqual(2);
        expect(u.skills.length).toBeLessThanOrEqual(3);
      } else if (u.rarity === 'SR') {
        expect(u.skills.length).toBeLessThanOrEqual(4);
      } else if (u.rarity === 'SSR') {
        expect(u.skills.length).toBeGreaterThanOrEqual(4);
        expect(u.skills.length).toBeLessThanOrEqual(5);
      } else {
        expect(u.skills.length).toBe(5);
      }

      for (const sk of u.skills) {
        expect(sk.unlockLevel).toBeGreaterThanOrEqual(1);
        expect(sk.unlockStar).toBeGreaterThanOrEqual(1);
        expect(sk.unlockStar).toBeLessThanOrEqual(5);
      }
    }
  });
});
