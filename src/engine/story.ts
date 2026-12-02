import type {
  ActiveSynergy,
  ChapterDef,
  ChapterGateStatus,
  GameRules,
  GearItem,
  Rarity,
  SaveState,
  StageDef,
  StageEnemyDef,
  StageLootRoll,
  UnitDef,
} from '../types/game';
import { computeGearBonusStats, createGearItem, rollStageGearDrop } from './gear';
import {
  computeUnitStats,
  evaluateSquadSynergies,
  getEffectiveHeroLevel,
  getUnitMap,
} from './progression';
import { createRng, type SeededRng } from './rng';

const RARITY_RANK: Record<Rarity, number> = {
  R: 0,
  SR: 1,
  SSR: 2,
  UR: 3,
};

export const STORY_CHAPTERS: readonly ChapterDef[] = [
  {
    chapter: 1,
    name: 'Radiant Frontier',
    subtitle: 'Safe Lane Outskirts & Jungle Camps',
    themeColor: '#10B981',
    startStage: 1,
    stageCount: 10,
    midBossStage: 5,
    bossStage: 10,
    bossTitle: 'Granite & Horn Vanguard',
    gate: null,
    midReward: { gold: 400, xp: 300, shards: 30, tickets: 1 },
    completionReward: { gold: 1500, xp: 1000, shards: 120, tickets: 5, gearRarity: 'rare' },
  },
  {
    chapter: 2,
    name: 'Shattered Riverlands',
    subtitle: 'Runed Crossings & Early Warbands',
    themeColor: '#38BDF8',
    startStage: 11,
    stageCount: 13,
    midBossStage: 17,
    bossStage: 23,
    bossTitle: 'First Son & Frostfire Syndicate',
    gate: {
      minPrevChapterCleared: 1,
      minRarity: 'SR',
      minHeroCount: 2,
      minHeroLevel: 12,
      label: 'Clear Ch 1 & raise 2+ SR/SSR/UR heroes to Lv 12+',
    },
    midReward: { gold: 900, xp: 650, shards: 55, tickets: 2 },
    completionReward: { gold: 2800, xp: 1800, shards: 180, tickets: 6, gearRarity: 'epic' },
  },
  {
    chapter: 3,
    name: 'Dire Outer Bastion',
    subtitle: 'Plague Outposts & Abyssal Guard',
    themeColor: '#818CF8',
    startStage: 24,
    stageCount: 14,
    midBossStage: 30,
    bossStage: 37,
    bossTitle: 'Abyssal Leviathan Siege Line',
    gate: {
      minPrevChapterCleared: 2,
      minRarity: 'SR',
      minHeroCount: 3,
      minHeroLevel: 25,
      label: 'Clear Ch 2 & raise 3+ SR/SSR/UR heroes to Lv 25+',
    },
    midReward: { gold: 1600, xp: 1200, shards: 85, tickets: 2 },
    completionReward: { gold: 4500, xp: 3200, shards: 260, tickets: 8, gearRarity: 'epic' },
  },
  {
    chapter: 4,
    name: 'Silvermoon Sanctum',
    subtitle: 'Celestial Shrines & Keen Foundries',
    themeColor: '#F59E0B',
    startStage: 38,
    stageCount: 15,
    midBossStage: 45,
    bossStage: 52,
    bossTitle: 'Singularity High Council',
    gate: {
      minPrevChapterCleared: 3,
      minRarity: 'SSR',
      minHeroCount: 1,
      minHeroLevel: 35,
      label: 'Clear Ch 3 & raise 1+ SSR/UR hero to Lv 35+',
    },
    midReward: { gold: 2600, xp: 1900, shards: 120, tickets: 3 },
    completionReward: { gold: 7000, xp: 5000, shards: 350, tickets: 10, gearRarity: 'epic' },
  },
  {
    chapter: 5,
    name: 'Chrono Rift & Veiled Spire',
    subtitle: 'Timelock Caverns & Assassin Cloisters',
    themeColor: '#F97316',
    startStage: 53,
    stageCount: 15,
    midBossStage: 60,
    bossStage: 67,
    bossTitle: 'Claszureme & Veiled Sisters',
    gate: {
      minPrevChapterCleared: 4,
      minRarity: 'SSR',
      minHeroCount: 2,
      minHeroLevel: 50,
      label: 'Clear Ch 4 & raise 2+ SSR/UR heroes to Lv 50+',
    },
    midReward: { gold: 4000, xp: 3000, shards: 175, tickets: 3 },
    completionReward: { gold: 10500, xp: 7500, shards: 500, tickets: 10, gearRarity: 'mythic' },
  },
  {
    chapter: 6,
    name: 'Throne of Twin Ancients',
    subtitle: 'Bone Bastion & Ancient Sanctum Core',
    themeColor: '#F43F5E',
    startStage: 68,
    stageCount: 16,
    midBossStage: 75,
    bossStage: 83,
    bossTitle: 'Sovereigns of the Ancient Core',
    gate: {
      minPrevChapterCleared: 5,
      minRarity: 'SSR',
      minHeroCount: 3,
      minHeroLevel: 65,
      minUrCount: 1,
      label: 'Clear Ch 5, raise 3+ SSR/UR Lv 65+ & 1+ UR Lv 65+',
    },
    midReward: { gold: 6000, xp: 4500, shards: 240, tickets: 4 },
    completionReward: { gold: 16000, xp: 12000, shards: 800, tickets: 15, gearRarity: 'mythic' },
  },
];

export function getChapterByNumber(chapterNum: number): ChapterDef {
  const num = Math.max(1, Math.floor(chapterNum));
  const preset = STORY_CHAPTERS.find((c) => c.chapter === num);
  if (preset) return preset;

  const extra = num - STORY_CHAPTERS.length;
  const stageCount = 15;
  const startStage = 84 + (extra - 1) * stageCount;
  const bossStage = startStage + stageCount - 1;
  const midBossStage = startStage + 7;
  const reqLv = Math.min(140, 65 + extra * 10);
  return {
    chapter: num,
    name: `Endless Sanctum Tier ${extra}`,
    subtitle: 'Infinite Ascended Trials',
    themeColor: '#E879F9',
    startStage,
    stageCount,
    midBossStage,
    bossStage,
    bossTitle: `Endless Warden Cohort ${extra}`,
    gate: {
      minPrevChapterCleared: num - 1,
      minRarity: 'SSR',
      minHeroCount: 3,
      minHeroLevel: reqLv,
      minUrCount: 1,
      label: `Clear Ch ${num - 1} & raise 3+ SSR/UR (1+ UR) to Lv ${reqLv}+`,
    },
    midReward: {
      gold: 6000 + extra * 1800,
      xp: 4500 + extra * 1300,
      shards: 240 + extra * 60,
      tickets: 4,
    },
    completionReward: {
      gold: 16000 + extra * 4500,
      xp: 12000 + extra * 3200,
      shards: 800 + extra * 180,
      tickets: 15,
      gearRarity: 'mythic',
    },
  };
}

export function getChapterForStage(stageNumber: number): {
  chapter: ChapterDef;
  subStage: number;
  isBoss: boolean;
  isMidBoss: boolean;
} {
  const stage = Math.max(1, Math.floor(stageNumber));
  for (const ch of STORY_CHAPTERS) {
    if (stage >= ch.startStage && stage <= ch.bossStage) {
      return {
        chapter: ch,
        subStage: stage - ch.startStage + 1,
        isBoss: stage === ch.bossStage,
        isMidBoss: stage === ch.midBossStage,
      };
    }
  }
  const extraOffset = stage - 84;
  const extraIdx = Math.floor(extraOffset / 15);
  const ch = getChapterByNumber(STORY_CHAPTERS.length + 1 + extraIdx);
  return {
    chapter: ch,
    subStage: stage - ch.startStage + 1,
    isBoss: stage === ch.bossStage,
    isMidBoss: stage === ch.midBossStage,
  };
}

const CHAPTER_POOLS: Record<
  number,
  {
    front: string[];
    back: string[];
    midBoss: string[];
    boss: string[];
    names: string[];
    zone: string;
    lvRange: [number, number];
    starRange: [number, number];
    ticketsBoss: number;
  }
> = {
  1: {
    front: ['melee_creep', 'alpha_wolf', 'centaur_brute', 'ancient_golem'],
    back: ['ranged_creep', 'siege_cart', 'alpha_wolf', 'ranged_creep'],
    midBoss: ['ancient_golem', 'centaur_brute', 'alpha_wolf', 'ranged_creep', 'siege_cart'],
    boss: ['ancient_golem', 'centaur_warrunner', 'alpha_wolf', 'ranged_creep', 'siege_cart'],
    names: [
      'Safe Lane Patrol',
      'Outpost Scouts',
      'Bramblewood Wolves',
      'Jungle Trail Ambush',
      'Ancient Camp Guardian',
      'Centaur Clearing',
      'Stonehide Barricade',
      'Siege Convoy',
      'Outskirts Forward Gate',
      'Granite & Horn Vanguard',
    ],
    zone: 'Radiant Frontier',
    lvRange: [1, 14],
    starRange: [1, 2],
    ticketsBoss: 4,
  },
  2: {
    front: ['centaur_brute', 'ancient_golem', 'axe', 'centaur_warrunner', 'abaddon'],
    back: ['ogre_magi', 'crystal_maiden', 'witch_doctor', 'dazzle', 'lina', 'jakiro'],
    midBoss: ['axe', 'centaur_warrunner', 'lina', 'crystal_maiden', 'witch_doctor'],
    boss: ['mars', 'axe', 'lina', 'jakiro', 'dazzle'],
    names: [
      'River Shallow Crossing',
      'Ogre Two-Headed Watch',
      'Icewrack Frost Drift',
      'Voodoo Mire',
      'Red Mist Skirmishers',
      'Twin-Flame Escort',
      'River Bounty Guardian',
      'Shadow Ward Bastion',
      'Horned Arena Scouts',
      'Shattered Tollbridge',
      'Mistveil Garrison',
      'Crimson Vanguard Gate',
      'First Son & Frostfire',
    ],
    zone: 'Shattered Riverlands',
    lvRange: [14, 30],
    starRange: [1, 2],
    ticketsBoss: 5,
  },
  3: {
    front: ['axe', 'centaur_warrunner', 'abaddon', 'mars', 'tidehunter'],
    back: ['lina', 'jakiro', 'witch_doctor', 'dazzle', 'necrophos', 'sniper'],
    midBoss: ['abaddon', 'mars', 'necrophos', 'jakiro', 'dazzle'],
    boss: ['tidehunter', 'juggernaut', 'necrophos', 'omniknight', 'sniper'],
    names: [
      'Dire Tier-2 Ruins',
      'Plaguebearer Advance',
      'Avernus Dreadwall',
      'Roshan Pit Threshold',
      'Keen Lookout Tower',
      'Blighted Orchard',
      'Abyssal Watchpost',
      'Juggernaut Shrine Steps',
      'Witch Doctor Altar',
      'Ashfire Siege Line',
      'Cursed Armory Yard',
      'Sunken Leviathan Gate',
      'Dire Command Keep',
      'Abyssal Leviathan Line',
    ],
    zone: 'Dire Outer Bastion',
    lvRange: [30, 46],
    starRange: [2, 3],
    ticketsBoss: 6,
  },
  4: {
    front: ['tidehunter', 'magnus', 'omniknight', 'mars', 'abaddon'],
    back: ['luna', 'sniper', 'necrophos', 'enigma', 'jakiro', 'lina'],
    midBoss: ['magnus', 'omniknight', 'luna', 'sniper', 'enigma'],
    boss: ['enigma', 'magnus', 'luna', 'omniknight', 'sniper'],
    names: [
      'Silvermoon Gate',
      'Moonwell Courtyard',
      'Omniscience Nave',
      'Polarity Conduit',
      'Eclipse Watchtower',
      'Sniper Spire Perch',
      'Arcane Rot Cloister',
      'Astral Singularity Arch',
      'Glaive Sentinel Hall',
      'Purist Inner Wall',
      'Horned Shockwave Bridge',
      'Gravity Rift Promenade',
      'Radiant Moon Sanctum',
      'High Council Antechamber',
      'Singularity High Council',
    ],
    zone: 'Silvermoon Sanctum',
    lvRange: [46, 64],
    starRange: [3, 3],
    ticketsBoss: 7,
  },
  5: {
    front: ['faceless_void', 'wraith_king', 'tidehunter', 'magnus', 'abaddon'],
    back: ['phantom_assassin', 'drow_ranger', 'tinker', 'enigma', 'luna', 'necrophos'],
    midBoss: ['wraith_king', 'magnus', 'tinker', 'drow_ranger', 'omniknight'],
    boss: ['faceless_void', 'phantom_assassin', 'drow_ranger', 'enigma', 'omniknight'],
    names: [
      'Claszureme Perimeter',
      'Veiled Cloister Gate',
      'Frost Arrow Rampart',
      'Keen Clockwork Vault',
      'Stasis Bubble Chamber',
      'Shadow Blade Corridor',
      'Void Harvester Bridge',
      'Chronosphere Crucible',
      'Silver Fang Barracks',
      'Tinker Missile Foundry',
      'Twilight Rift Stairs',
      'Blur Assassin Spire',
      'Black Hole Observatory',
      'Timelock Inner Gate',
      'Claszureme & Veiled Sisters',
    ],
    zone: 'Chrono Rift Spire',
    lvRange: [64, 84],
    starRange: [3, 4],
    ticketsBoss: 8,
  },
  6: {
    front: ['wraith_king', 'faceless_void', 'tidehunter', 'mars', 'omniknight'],
    back: ['invoker', 'phantom_assassin', 'drow_ranger', 'tinker', 'enigma', 'luna'],
    midBoss: ['wraith_king', 'mars', 'invoker', 'tinker', 'omniknight'],
    boss: ['wraith_king', 'invoker', 'faceless_void', 'phantom_assassin', 'drow_ranger'],
    names: [
      'Bone Throne Steps',
      'Quas Wex Exort Seal',
      'Undying Legion Guard',
      'Tinker Siege Bastion',
      'Sanctum Vault Gate',
      'Cataclysm Walk',
      'Keen Orbital Battery',
      'Twin Ancients Threshold',
      'Chrono Execution Hall',
      'Veiled Crown Guard',
      'Reincarnation Crypt',
      'Sun Strike Plaza',
      'Void & Drow Phalanx',
      'Invoker Arcane Spire',
      'Inner Sanctum Throne',
      'Sovereigns of the Core',
    ],
    zone: 'Ancient Sanctum Core',
    lvRange: [84, 112],
    starRange: [4, 5],
    ticketsBoss: 10,
  },
};

export function getStoryStageDefinition(
  stageNumber: number,
  rules: GameRules,
  units: readonly UnitDef[],
): StageDef {
  const clamped = Math.max(1, Math.floor(stageNumber));
  const { chapter, subStage, isBoss, isMidBoss } = getChapterForStage(clamped);
  const ratio = chapter.stageCount > 1 ? (subStage - 1) / (chapter.stageCount - 1) : 1;

  const pool = CHAPTER_POOLS[chapter.chapter];
  let enemies: StageEnemyDef[];
  let name: string;
  let zone = chapter.name;
  let lv: number;
  let star: number;
  let firstClearTickets = 0;

  if (pool) {
    const [minLv, maxLv] = pool.lvRange;
    const [minStar, maxStar] = pool.starRange;
    lv = Math.max(1, Math.min(rules.progression.maxLevel, Math.round(minLv + (maxLv - minLv) * ratio)));
    star = Math.max(1, Math.min(rules.progression.maxStar, Math.round(minStar + (maxStar - minStar) * ratio)));
    name = pool.names[subStage - 1] ?? `${chapter.name} ${subStage}`;
    zone = pool.zone;

    if (isBoss) {
      enemies = pool.boss.map((unitId, idx) => ({
        unitId,
        level: Math.min(rules.progression.maxLevel, lv + (idx === 0 ? 2 : 0)),
        star: Math.min(rules.progression.maxStar, Math.max(star, minStar + 1)),
      }));
      firstClearTickets = pool.ticketsBoss;
    } else if (isMidBoss) {
      enemies = pool.midBoss.map((unitId) => ({
        unitId,
        level: lv,
        star,
      }));
      firstClearTickets = Math.max(1, Math.floor(pool.ticketsBoss / 3));
    } else {
      const f0 = pool.front[(clamped + 0) % pool.front.length]!;
      const f1 = pool.front[(clamped + 1) % pool.front.length]!;
      const b0 = pool.back[(clamped + 0) % pool.back.length]!;
      const b1 = pool.back[(clamped + 2) % pool.back.length]!;
      const b2 = pool.back[(clamped + 3) % pool.back.length]!;
      enemies = [f0, f1, b0, b1, b2].map((unitId) => ({
        unitId,
        level: lv,
        star,
      }));
      firstClearTickets = subStage % 3 === 0 ? 1 : 0;
    }
  } else {
    const extra = clamped - 83;
    const nonCreepPool = units.filter((u) => u.rarity !== 'R').map((u) => u.id);
    lv = Math.min(rules.progression.maxLevel, 108 + Math.floor(extra * 0.6));
    star = rules.progression.maxStar;
    name = isBoss
      ? chapter.bossTitle
      : isMidBoss
        ? `Sanctum Warden ${chapter.chapter}-${subStage}`
        : `Endless Wave ${chapter.chapter}-${subStage}`;
    enemies = Array.from({ length: 5 }, (_, idx) => ({
      unitId: nonCreepPool[(clamped * 3 + idx * 5) % nonCreepPool.length] ?? 'wraith_king',
      level: lv,
      star,
    }));
    firstClearTickets = isBoss ? 10 : isMidBoss ? 3 : 1;
  }

  const clearGold = Math.round(90 * Math.pow(1.06, clamped - 1));
  const clearXp = Math.round(65 * Math.pow(1.058, clamped - 1));
  const bossBonusMult = isBoss ? 2.8 : isMidBoss ? 1.8 : 1;
  const firstClearGold = Math.round(clearGold * 2.5 * bossBonusMult);

  return {
    stage: clamped,
    name,
    zone,
    enemies,
    firstClearGold,
    firstClearTickets,
    clearGold,
    clearXp,
    chapter: chapter.chapter,
    subStage,
    chapterStagesTotal: chapter.stageCount,
    chapterName: chapter.name,
    isBoss,
    isMidBoss,
    bossUnitId: isBoss || isMidBoss ? enemies[0]?.unitId : undefined,
  };
}

export function getChapterGateStatus(
  chapterNum: number,
  state: SaveState,
  units: readonly UnitDef[],
  rules: GameRules,
): ChapterGateStatus {
  const ch = getChapterByNumber(chapterNum);
  const gate = ch.gate;
  if (!gate) {
    return {
      unlocked: true,
      reasons: [],
      progressText: 'Unlocked',
      currentCount: 1,
      targetCount: 1,
      prevCleared: true,
    };
  }

  const reasons: string[] = [];
  let prevCleared = true;
  if (gate.minPrevChapterCleared) {
    const prevCh = getChapterByNumber(gate.minPrevChapterCleared);
    if (state.highestClearedStage < prevCh.bossStage) {
      prevCleared = false;
      reasons.push(`Clear Chapter ${prevCh.chapter} Boss (${prevCh.chapter}-${prevCh.stageCount})`);
    }
  }

  const unitMap = getUnitMap(units);
  const minRank = gate.minRarity ? RARITY_RANK[gate.minRarity] : 0;
  const minLv = gate.minHeroLevel ?? 1;
  const targetCount = gate.minHeroCount ?? 0;

  let qualifyingCount = 0;
  let urQualifyingCount = 0;

  for (const [id] of Object.entries(state.owned)) {
    const def = unitMap.get(id);
    if (!def) continue;
    const effLv = getEffectiveHeroLevel(state, id, rules);
    if (effLv >= minLv && RARITY_RANK[def.rarity] >= minRank) {
      qualifyingCount += 1;
    }
    if (effLv >= minLv && def.rarity === 'UR') {
      urQualifyingCount += 1;
    }
  }

  if (targetCount > 0 && qualifyingCount < targetCount) {
    const rarityLbl = gate.minRarity === 'SSR' ? 'SSR/UR' : `${gate.minRarity}+`;
    reasons.push(`Need ${targetCount} ${rarityLbl} heroes at Lv ${minLv}+ (${qualifyingCount}/${targetCount})`);
  }

  if (gate.minUrCount && urQualifyingCount < gate.minUrCount) {
    reasons.push(`Need ${gate.minUrCount} UR hero at Lv ${minLv}+ (${urQualifyingCount}/${gate.minUrCount})`);
  }

  const progressText = targetCount > 0
    ? `${Math.min(qualifyingCount, targetCount)}/${targetCount} ${gate.minRarity === 'SSR' ? 'SSR+' : gate.minRarity ?? ''} Lv ${minLv}+`
    : prevCleared
      ? 'Unlocked'
      : `Clear Ch ${gate.minPrevChapterCleared}`;

  return {
    unlocked: reasons.length === 0,
    reasons,
    progressText,
    currentCount: qualifyingCount,
    targetCount,
    prevCleared,
  };
}

export function isStageAccessible(
  stageNum: number,
  state: SaveState,
  units: readonly UnitDef[],
  rules: GameRules,
): { allowed: boolean; reason?: string; gate?: ChapterGateStatus } {
  const target = Math.max(1, Math.floor(stageNum));
  if (target > state.highestClearedStage + 1) {
    return {
      allowed: false,
      reason: `Clear Stage ${target - 1} first.`,
    };
  }
  const { chapter } = getChapterForStage(target);
  const gate = getChapterGateStatus(chapter.chapter, state, units, rules);
  if (!gate.unlocked) {
    return {
      allowed: false,
      reason: gate.reasons.join(' · '),
      gate,
    };
  }
  return { allowed: true, gate };
}

export function rollStageLoot(
  stageDef: StageDef,
  isFirstClear: boolean,
  rng: SeededRng = createRng(),
): StageLootRoll {
  const chNum = stageDef.chapter ?? 1;
  const goldJitter = 0.85 + rng.next() * 0.35;
  const xpJitter = 0.85 + rng.next() * 0.35;

  const gold = Math.round(
    stageDef.clearGold * goldJitter + (isFirstClear ? stageDef.firstClearGold : 0),
  );
  const xp = Math.round(
    stageDef.clearXp * xpJitter * (isFirstClear ? 1.45 : 1),
  );

  let shards = 0;
  if (stageDef.isBoss) {
    shards = Math.round((22 + chNum * 16) * (0.85 + rng.next() * 0.3));
  } else if (stageDef.isMidBoss) {
    shards = Math.round((12 + chNum * 8) * (0.85 + rng.next() * 0.3));
  } else if (rng.next() < 0.72) {
    shards = Math.max(4, Math.round((4 + chNum * 3) * (0.8 + rng.next() * 0.45)));
  }

  let tickets = isFirstClear ? stageDef.firstClearTickets : 0;
  if (!isFirstClear && stageDef.isBoss && rng.next() < 0.35) {
    tickets += 1;
  } else if (isFirstClear && tickets === 0 && rng.next() < 0.22) {
    tickets += 1;
  }

  let gear: GearItem | null = null;
  const gearChance = stageDef.isBoss || stageDef.isMidBoss ? 1.0 : 0.48;
  if (rng.next() < gearChance) {
    const tierBoost = stageDef.isBoss ? stageDef.stage + 5 : stageDef.stage;
    gear = rollStageGearDrop(
      tierBoost,
      rng,
      `drop_s${stageDef.stage}_${Math.floor(rng.next() * 100000)}`,
    );
  }

  return {
    gold,
    xp,
    shards,
    tickets,
    gear,
    isFirstClear,
    isBossClear: Boolean(stageDef.isBoss),
  };
}

export function claimChapterMilestone(
  state: SaveState,
  chapterNum: number,
  kind: 'mid' | 'complete',
  units: readonly UnitDef[],
): { ok: boolean; message: string; gear?: GearItem | null } {
  const ch = getChapterByNumber(chapterNum);
  const milestoneStage = kind === 'mid' ? ch.midBossStage : ch.bossStage;
  const key = `${ch.chapter}-${ch.midBossStage - ch.startStage + 1}`;

  if (state.highestClearedStage < milestoneStage) {
    return { ok: false, message: `Defeat Stage ${ch.chapter}-${milestoneStage - ch.startStage + 1} first.` };
  }

  if (kind === 'mid') {
    if (state.claimedSubChapterRewards.includes(key)) {
      return { ok: false, message: 'Mid-Chapter chest already claimed.' };
    }
    state.claimedSubChapterRewards.push(key);
    state.gold += ch.midReward.gold;
    state.xp += ch.midReward.xp;
    state.shards += ch.midReward.shards;
    state.tickets += ch.midReward.tickets;
    return {
      ok: true,
      message: `Claimed Ch.${ch.chapter} Mid-Chest: +${ch.midReward.gold}G, +${ch.midReward.xp} Essence, +${ch.midReward.tickets} Scroll(s)!`,
    };
  }

  if (state.claimedChapterRewards.includes(ch.chapter)) {
    return { ok: false, message: `Chapter ${ch.chapter} completion chest already claimed.` };
  }

  state.claimedChapterRewards.push(ch.chapter);
  state.gold += ch.completionReward.gold;
  state.xp += ch.completionReward.xp;
  state.shards += ch.completionReward.shards;
  state.tickets += ch.completionReward.tickets;

  const slots = ['weapon', 'helm', 'armor', 'boots'] as const;
  const chosenSlot = slots[(ch.chapter + units.length) % slots.length]!;
  const gear = createGearItem(
    `ch${ch.chapter}_reward_${Date.now()}`,
    chosenSlot,
    ch.completionReward.gearRarity,
    1,
  );
  state.gearInventory[gear.id] = gear;

  return {
    ok: true,
    message: `Chapter ${ch.chapter} Cleared! +${ch.completionReward.tickets} Summon Scrolls, +${ch.completionReward.gold}G & ${gear.name}!`,
    gear,
  };
}

export function recommendBestSquad(
  state: SaveState,
  stageDef: StageDef,
  rules: GameRules,
  units: readonly UnitDef[],
): {
  squad: (string | null)[];
  totalPower: number;
  synergies: ActiveSynergy[];
  reason: string;
} {
  const unitMap = getUnitMap(units);
  const candidates = Object.values(state.owned)
    .map((owned) => {
      const def = unitMap.get(owned.unitId);
      if (!def) return null;
      const effLv = getEffectiveHeroLevel(state, owned.unitId, rules);
      const gearBonus = computeGearBonusStats(owned, state.gearInventory, rules);
      const stats = computeUnitStats(def, effLv, owned.star, rules, owned.subTier, gearBonus);
      return { def, owned, stats };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
    .sort((a, b) => b.stats.combatPower - a.stats.combatPower);

  if (candidates.length === 0) {
    return {
      squad: Array.from({ length: rules.squadSize }, () => null),
      totalPower: 0,
      synergies: [],
      reason: 'No owned heroes available.',
    };
  }

  const pickSize = Math.min(rules.squadSize, candidates.length);
  const topPool = [...candidates.slice(0, 10)];
  const ensureRole = (role: string) => {
    const match = candidates.find((c) => c.def.role === role);
    if (match && !topPool.some((p) => p.def.id === match.def.id)) {
      topPool.push(match);
    }
  };
  ensureRole('tank');
  ensureRole('healer');

  const n = Math.min(12, topPool.length);
  const pool = topPool.slice(0, n);

  let bestScore = -1;
  let bestCombo = pool.slice(0, pickSize);
  let bestSynergies: ActiveSynergy[] = [];
  let bestPower = 0;

  const current: typeof pool = [];
  const evalCombo = (combo: typeof pool) => {
    const defs = combo.map((c) => c.def);
    const synergies = evaluateSquadSynergies(defs, rules);
    const baseSum = combo.reduce((sum, c) => sum + c.stats.combatPower, 0);
    const synMult = 1 + synergies.length * 0.06;
    const totalPower = Math.round(baseSum * synMult);

    const tanks = combo.filter((c) => c.def.role === 'tank' || c.def.range === 'melee').length;
    const healers = combo.filter((c) => c.def.role === 'healer').length;
    const ranged = combo.filter((c) => c.def.range === 'ranged').length;
    const isBoss = Boolean(stageDef.isBoss || stageDef.isMidBoss);

    let roleBonus = 1.0;
    if (tanks >= 1) roleBonus += 0.08;
    if (tanks >= 2) roleBonus += 0.04;
    if (healers >= 1) roleBonus += isBoss ? 0.12 : 0.07;
    if (ranged >= 2 && tanks >= 1) roleBonus += 0.05;

    const score = totalPower * roleBonus;
    if (score > bestScore) {
      bestScore = score;
      bestCombo = [...combo];
      bestSynergies = synergies;
      bestPower = totalPower;
    }
  };

  const backtrack = (start: number) => {
    if (current.length === pickSize) {
      evalCombo(current);
      return;
    }
    for (let i = start; i <= n - (pickSize - current.length); i++) {
      current.push(pool[i]!);
      backtrack(i + 1);
      current.pop();
    }
  };
  backtrack(0);

  // Order slots: Frontline [0, 1] favor Tank + Melee + MaxHP; Backline [2, 3, 4] favor Ranged/Healer/Caster
  const sortedForSlots = [...bestCombo].sort((a, b) => {
    const aFrontScore =
      (a.def.role === 'tank' ? 3 : a.def.range === 'melee' ? 2 : 0) * 100000 + a.stats.maxHp;
    const bFrontScore =
      (b.def.role === 'tank' ? 3 : b.def.range === 'melee' ? 2 : 0) * 100000 + b.stats.maxHp;
    return bFrontScore - aFrontScore;
  });

  const squad: (string | null)[] = Array.from({ length: rules.squadSize }, (_, idx) => {
    return sortedForSlots[idx]?.def.id ?? null;
  });

  const synText = bestSynergies.length > 0
    ? `${bestSynergies.length} synerg${bestSynergies.length > 1 ? 'ies' : 'y'} (${bestSynergies.map((s) => s.name).slice(0, 2).join(', ')})`
    : 'Highest Combat Power';

  return {
    squad,
    totalPower: bestPower,
    synergies: bestSynergies,
    reason: `Optimized for ${stageDef.name}: ${synText} · PWR ${bestPower.toLocaleString()}`,
  };
}
