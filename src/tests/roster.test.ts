import fs from 'node:fs';
import path from 'node:path';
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

  it('validates Dota 2 primary attributes, dotaAttrs, and all 2D WebP sprite/portrait/backdrop assets on disk', () => {
    const validAttrs = new Set(['str', 'agi', 'int', 'uni']);
    const publicDir = path.resolve(process.cwd(), 'public');

    const backdropPath = path.join(publicDir, 'assets', 'art', 'arena_backdrop.webp');
    expect(fs.existsSync(backdropPath)).toBe(true);
    expect(fs.statSync(backdropPath).size).toBeGreaterThan(1024);

    for (const u of units) {
      expect(validAttrs.has(u.primaryAttr)).toBe(true);
      expect(u.dotaAttrs.str).toBeGreaterThan(0);
      expect(u.dotaAttrs.agi).toBeGreaterThan(0);
      expect(u.dotaAttrs.int).toBeGreaterThanOrEqual(0);
      expect(u.visual.portraitUrl).toBe(`./assets/portraits/${u.id}.webp`);
      expect(u.visual.spriteUrl).toBe(`./assets/heroes/${u.id}.webp`);

      const heroFile = path.join(publicDir, 'assets', 'heroes', `${u.id}.webp`);
      const portFile = path.join(publicDir, 'assets', 'portraits', `${u.id}.webp`);
      expect(fs.existsSync(heroFile)).toBe(true);
      expect(fs.existsSync(portFile)).toBe(true);
      expect(fs.statSync(heroFile).size).toBeGreaterThan(1024);
      expect(fs.statSync(portFile).size).toBeGreaterThan(1024);
    }
  });
});
