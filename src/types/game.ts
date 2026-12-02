export type Rarity = 'R' | 'SR' | 'SSR' | 'UR';

export type PrimaryAttr = 'str' | 'agi' | 'int' | 'uni';

export type Role = 'tank' | 'dps' | 'healer' | 'control' | 'aoe' | 'support';

export type RangeType = 'melee' | 'ranged';

export type PowerSpike = 'fodder' | 'early' | 'mid' | 'late';

export type SkillKind = 'active' | 'passive' | 'active_upgrade' | 'cast_rider';

export type SkillTarget =
  | 'single_enemy'
  | 'frontline'
  | 'all_enemies'
  | 'random_enemies'
  | 'lowest_hp_enemy'
  | 'highest_atk_enemy'
  | 'self'
  | 'lowest_hp_ally'
  | 'all_allies';

export type SkillTrigger =
  | 'counter_helix'
  | 'multicast'
  | 'shallow_grave'
  | 'borrowed_time'
  | 'reincarnation'
  | 'moon_glaives'
  | 'headshot'
  | 'time_lock'
  | 'mortal_strike'
  | 'fiery_soul'
  | 'heartstopper'
  | 'execute_bonus'
  | 'kill_surge'
  | 'liquid_fire'
  | 'marksmanship';

export interface SkillStatMods {
  hpPct?: number;
  atkPct?: number;
  defPct?: number;
  spdPct?: number;
  critChance?: number;
  critMult?: number;
  energyGainPct?: number;
  evasion?: number;
  lifesteal?: number;
  dmgReducePct?: number;
  reflectPct?: number;
  healBonusPct?: number;
}

export interface AuraMods {
  hpPct?: number;
  atkPct?: number;
  defPct?: number;
  spdPct?: number;
  energyGainPct?: number;
  lifesteal?: number;
  enemySpdPct?: number;
  rangedOnly?: boolean;
}

export interface TimedMod {
  stat: 'atkPct' | 'defPct' | 'spdPct' | 'dmgReducePct' | 'evasion' | 'lifesteal';
  amount: number;
  durationSec: number;
}

export interface SkillDef {
  id: string;
  name: string;
  description: string;
  kind: SkillKind;
  unlockLevel: number;
  unlockStar: number;
  target: SkillTarget;
  targetCount?: number;
  hits?: number;
  atkMult?: number;
  healAtkMult?: number;
  healMaxHpPct?: number;
  shieldMaxHpPct?: number;
  ignoreDefPct?: number;
  stunSec?: number;
  tauntSec?: number;
  energyDrain?: number;
  energyRefund?: number;
  statMods?: SkillStatMods;
  auraMods?: AuraMods;
  buff?: TimedMod;
  debuff?: TimedMod;
  trigger?: SkillTrigger;
  vfxId?: string;
}

export type SilhouetteType =
  | 'creep_soldier'
  | 'creep_mage'
  | 'siege_engine'
  | 'wolf_beast'
  | 'centaur_warrior'
  | 'stone_golem'
  | 'two_headed_mage'
  | 'frost_sorceress'
  | 'berserker_brute'
  | 'voodoo_mystic'
  | 'shadow_priest'
  | 'flame_sorceress'
  | 'twin_dragon'
  | 'death_knight'
  | 'spartan_warlord'
  | 'samurai_blademaster'
  | 'holy_paladin'
  | 'plague_reaper'
  | 'horn_titan'
  | 'leviathan_warden'
  | 'moon_rider'
  | 'marksman_dwarf'
  | 'void_entity'
  | 'chronos_stalker'
  | 'frost_archer'
  | 'phantom_assassin'
  | 'clockwork_artificer'
  | 'arcane_invoker'
  | 'skeleton_king';

export type WeaponType =
  | 'short_blade'
  | 'arcane_orb'
  | 'catapult'
  | 'claws'
  | 'halberd'
  | 'rock_fists'
  | 'club_staff'
  | 'frost_staff'
  | 'great_axe'
  | 'voodoo_totem'
  | 'shadow_wand'
  | 'fire_plume'
  | 'twin_breath'
  | 'runeblade'
  | 'spear_shield'
  | 'katana'
  | 'warhammer'
  | 'scythe'
  | 'shockwave_halberd'
  | 'anchor_blade'
  | 'moon_glaive'
  | 'long_rifle'
  | 'gravity_orb'
  | 'time_mace'
  | 'ice_bow'
  | 'twin_daggers'
  | 'laser_pack'
  | 'tri_orbs'
  | 'greatsword';

export type AuraMotif =
  | 'slate'
  | 'emerald'
  | 'flame'
  | 'frost'
  | 'holy'
  | 'void'
  | 'arcane'
  | 'crimson'
  | 'shadow'
  | 'storm'
  | 'tech'
  | 'nature';

export interface UnitVisualSpec {
  silhouette: SilhouetteType;
  weapon: WeaponType;
  aura: AuraMotif;
  primary: string;
  secondary: string;
  glow: string;
  portraitUrl: string;
  spriteUrl: string;
  modelUrl?: string;
}

export type GearSlot = 'weapon' | 'helm' | 'armor' | 'boots';

export type GearRarity = 'common' | 'rare' | 'epic' | 'mythic';

export interface GearStats {
  hp?: number;
  atk?: number;
  def?: number;
  spd?: number;
  critChance?: number;
}

export interface GearItem {
  id: string;
  name: string;
  slot: GearSlot;
  rarity: GearRarity;
  level: number;
  stats: GearStats;
}

export interface BaseStats {
  hp: number;
  atk: number;
  def: number;
  spd: number;
  critChance: number;
  critMult: number;
  energyGain: number;
}

export interface DotaAttrs {
  str: number;
  agi: number;
  int: number;
  strGain: number;
  agiGain: number;
  intGain: number;
}

export interface UnitDef {
  id: string;
  name: string;
  title: string;
  rarity: Rarity;
  primaryAttr: PrimaryAttr;
  dotaAttrs: DotaAttrs;
  role: Role;
  range: RangeType;
  powerSpike: PowerSpike;
  stats: BaseStats;
  visual: UnitVisualSpec;
  skills: SkillDef[];
}

export interface OwnedUnit {
  unitId: string;
  level: number;
  star: number;
  subTier: number;
  copies: number;
  gear: Record<GearSlot, string | null>;
}

export interface SynergyBonus {
  hpPct?: number;
  atkPct?: number;
  defPct?: number;
  spdPct?: number;
  energyGain?: number;
  healPower?: number;
  skillPower?: number;
  critChance?: number;
  critMult?: number;
}

export interface SynergyDef {
  id: string;
  name: string;
  description: string;
  bonus: SynergyBonus;
}

export interface ExchangeRecipe {
  from: Rarity;
  to: Rarity;
  cost: number;
  output: number;
}

export type ExchangeRecipeKey = 'R_TO_SR' | 'SR_TO_SSR' | 'SSR_TO_UR';

export type ShardShopItem = 'SR' | 'SSR' | 'UR' | 'TICKET';

export interface StageEnemyDef {
  unitId: string;
  level: number;
  star: number;
}

export interface StageDef {
  stage: number;
  name: string;
  zone: string;
  enemies: StageEnemyDef[];
  firstClearGold: number;
  firstClearTickets: number;
  clearGold: number;
  clearXp: number;
  chapter?: number;
  subStage?: number;
  chapterStagesTotal?: number;
  chapterName?: string;
  isBoss?: boolean;
  isMidBoss?: boolean;
  bossUnitId?: string;
}

export interface ChapterGateReq {
  minPrevChapterCleared?: number;
  minRarity?: Rarity;
  minHeroCount?: number;
  minHeroLevel?: number;
  minUrCount?: number;
  label: string;
}

export interface ChapterDef {
  chapter: number;
  name: string;
  subtitle: string;
  themeColor: string;
  startStage: number;
  stageCount: number;
  bossStage: number;
  midBossStage: number;
  bossTitle: string;
  gate: ChapterGateReq | null;
  midReward: { gold: number; xp: number; shards: number; tickets: number };
  completionReward: {
    gold: number;
    xp: number;
    shards: number;
    tickets: number;
    gearRarity: GearRarity;
  };
}

export interface ChapterGateStatus {
  unlocked: boolean;
  reasons: string[];
  progressText: string;
  currentCount: number;
  targetCount: number;
  prevCleared: boolean;
}

export interface StageLootRoll {
  gold: number;
  xp: number;
  shards: number;
  tickets: number;
  gear: GearItem | null;
  isFirstClear: boolean;
  isBossClear: boolean;
}

export interface GameRules {
  version: number;
  storageKey: string;
  squadSize: number;
  frontlineSlots: number[];
  backlineSlots: number[];
  combat: {
    tickMs: number;
    maxDurationSec: number;
    maxEnergy: number;
    energyPerAttack: number;
    energyOnHitTaken: number;
    armorFormulaK: number;
    synergies: Record<string, SynergyDef>;
  };
  progression: {
    maxLevel: number;
    maxStar: number;
    maxSubTierByRarity: Record<Rarity, number>;
    subTierMultiplierBonus: number;
    levelCapByStar: Record<string, number>;
    levelCapByTier: Record<string, number>;
    levelGrowthPerLevel: {
      hp: number;
      atk: number;
      def: number;
      spd: number;
    };
    starMultipliers: Record<string, number>;
    powerSpikeModifiers: Record<PowerSpike, { early: number; mid: number; late: number }>;
    copiesToAscend: Record<string, number>;
    copiesToAscendTier: Record<string, number>;
    resetHeroCostGold: number;
    resonatingSlotCount: number;
    levelUpCost: {
      baseGold: number;
      goldGrowth: number;
      baseXp: number;
      xpGrowth: number;
    };
  };
  summon: {
    ticketCostSingle: number;
    ticketCostTen: number;
    goldPerTicket: number;
    wishlistWeight: number;
    wishlistLimits: {
      SR: number;
      SSR: number;
      UR: number;
    };
    rates: Record<Rarity, number>;
    pity: {
      srOrHigherEvery: number;
      ssrPityThreshold: number;
      urPityThreshold: number;
    };
    overflowShardsByRarity: Record<Rarity, number>;
  };
  gear: {
    maxLevel: number;
    upgradeBaseGold: number;
    upgradeGoldGrowth: number;
    statScalePerLevel: number;
  };
  exchange: {
    ladder: Record<ExchangeRecipeKey, ExchangeRecipe>;
    shardShop: Record<ShardShopItem, number>;
  };
  afk: {
    maxOfflineHours: number;
    baseGoldPerMinute: number;
    goldPerStage: number;
    baseXpPerMinute: number;
    xpPerStage: number;
    ticketEveryMinutesBase: number;
    ticketMinIntervalMinutes: number;
    shardPerHourBase: number;
    shardPerHourPerStage: number;
  };
  starter: {
    ownedUnits: string[];
    squad: string[];
    gold: number;
    xp: number;
    tickets: number;
    shards: number;
  };
  stages: StageDef[];
}

export interface RulesOverrides {
  exchangeLadder?: Partial<Record<ExchangeRecipeKey, Partial<ExchangeRecipe>>>;
  summonRates?: Partial<Record<Rarity, number>>;
  summonPity?: {
    srOrHigherEvery?: number;
    ssrPityThreshold?: number;
    urPityThreshold?: number;
  };
  wishlistWeight?: number;
  resetHeroCostGold?: number;
  subTierMultiplierBonus?: number;
  combat?: {
    armorFormulaK?: number;
    maxDurationSec?: number;
  };
  afk?: {
    maxOfflineHours?: number;
    baseGoldPerMinute?: number;
    baseXpPerMinute?: number;
  };
}

export interface CustomUnitAssets {
  portraitUrl?: string;
  spriteUrl?: string;
}

export interface WishlistConfig {
  SR: string[];
  SSR: string[];
  UR: string[];
}

export interface SaveState {
  version: number;
  gold: number;
  xp: number;
  tickets: number;
  shards: number;
  currentStage: number;
  highestClearedStage: number;
  lastAfkClaimAt: number;
  battleSpeed: 1 | 2;
  autoNextStage: boolean;
  pity: {
    sinceSr: number;
    sinceSsr: number;
    sinceUr: number;
    totalPulls: number;
  };
  owned: Record<string, OwnedUnit>;
  squad: (string | null)[];
  gearInventory: Record<string, GearItem>;
  resonatingSlots: (string | null)[];
  wishlist: WishlistConfig;
  rulesOverrides: RulesOverrides;
  customUnitAssets: Record<string, CustomUnitAssets>;
  claimedChapterRewards: number[];
  claimedSubChapterRewards: string[];
  skipSummonAnim: boolean;
}

export interface ComputedStats {
  maxHp: number;
  atk: number;
  def: number;
  spd: number;
  critChance: number;
  critMult: number;
  energyGain: number;
  evasion: number;
  lifesteal: number;
  dmgReducePct: number;
  reflectPct: number;
  healBonusPct: number;
  combatPower: number;
}

export interface ActiveSynergy {
  id: string;
  name: string;
  description: string;
  bonus: SynergyBonus;
}

export interface ActiveTimedBuff {
  id: string;
  sourceId: string;
  stat: TimedMod['stat'];
  amount: number;
  remainingSec: number;
}

export interface CombatUnit {
  uid: string;
  team: 'player' | 'enemy';
  slot: number;
  isFrontline: boolean;
  unitId: string;
  name: string;
  rarity: Rarity;
  role: Role;
  range: RangeType;
  level: number;
  star: number;
  hp: number;
  maxHp: number;
  shield: number;
  atk: number;
  def: number;
  spd: number;
  critChance: number;
  critMult: number;
  energy: number;
  maxEnergy: number;
  energyGain: number;
  evasion: number;
  lifesteal: number;
  dmgReducePct: number;
  reflectPct: number;
  healBonusPct: number;
  skillPowerBonus: number;
  stunRemainingSec: number;
  frozenRemainingSec: number;
  tauntRemainingSec: number;
  tauntTargetUid: string | null;
  attackCooldownSec: number;
  basicAttackCount: number;
  helixHitCounter: number;
  cullingArmorStacks: number;
  invulnerableSec: number;
  knockupSec: number;
  blinkTargetUid: string | null;
  fierySoulStacks: number;
  reincarnationAvailable: boolean;
  shallowGraveAvailable: boolean;
  borrowedTimeAvailable: boolean;
  unlockedSkills: SkillDef[];
  buffs: ActiveTimedBuff[];
  debuffs: ActiveTimedBuff[];
  damageDealt: number;
  healingDone: number;
  damageTaken: number;
  alive: boolean;
}

export type VfxPrimitiveKind =
  | 'projectile'
  | 'melee_slash'
  | 'aoe_zone'
  | 'cc_status'
  | 'heal_shield'
  | 'floating_text';

export type CombatEventKind =
  | 'attack'
  | 'skill'
  | 'heal'
  | 'shield'
  | 'stun'
  | 'taunt'
  | 'debuff'
  | 'break'
  | 'block'
  | 'miss'
  | 'death'
  | 'revive'
  | 'proc';

export interface CombatEvent {
  tick: number;
  timeSec: number;
  kind: CombatEventKind;
  sourceUid: string;
  sourceName: string;
  sourceTeam: 'player' | 'enemy';
  targetUid?: string;
  targetName?: string;
  targetTeam?: 'player' | 'enemy';
  amount?: number;
  isCrit?: boolean;
  isAoe?: boolean;
  label?: string;
  vfxId?: string;
  targetUids?: string[];
  bounceFromUid?: string;
  durationSec?: number;
  multicastCount?: number;
  debuffStat?: TimedMod['stat'];
  buffStat?: TimedMod['stat'];
  shieldBroken?: boolean;
  blocked?: boolean;
}

export interface BattleResult {
  winner: 'player' | 'enemy' | 'draw';
  durationSec: number;
  ticks: number;
  playerAliveCount: number;
  enemyAliveCount: number;
  playerDamageTotal: number;
  enemyDamageTotal: number;
  units: CombatUnit[];
  events: CombatEvent[];
}

export interface SummonPullResult {
  unit: UnitDef;
  rarity: Rarity;
  status: 'new' | 'copy' | 'overflow_shards';
  shardsGranted: number;
  pityTriggered: 'UR' | 'SSR' | 'SR' | null;
}

export interface AfkRewards {
  elapsedSec: number;
  capped: boolean;
  gold: number;
  xp: number;
  shards: number;
  tickets: number;
}
