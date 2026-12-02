import type { CombatEvent, CombatUnit, UnitDef, VfxPrimitiveKind } from '../types/game';

export interface Vec2 {
  x: number;
  y: number;
}

export type ProjectileVisualKind =
  | 'arrow'
  | 'frost_arrow'
  | 'fireball'
  | 'ice_shard'
  | 'missile'
  | 'glaive'
  | 'dagger'
  | 'skull'
  | 'bolt'
  | 'boulder'
  | 'spear'
  | 'cask'
  | 'tracer_round'
  | 'fire_flask'
  | 'poison_dart'
  | 'void_orb'
  | 'water_wave'
  | 'clockwork_bot'
  | 'meteor'
  | 'elemental_orb'
  | 'mist_coil'
  | 'shockwave_crest';

export interface VfxProjectile {
  id: number;
  kind: ProjectileVisualKind;
  start: Vec2;
  target: Vec2;
  targetUid?: string;
  homing: boolean;
  arcHeight: number;
  color: string;
  glow: string;
  radius: number;
  elapsed: number;
  duration: number;
  delaySec?: number;
  trail: Vec2[];
  isSkill: boolean;
}

export type SlashVisualKind =
  | 'katana'
  | 'great_axe'
  | 'claw'
  | 'shield_bash'
  | 'spin_helix'
  | 'blade_fury'
  | 'x_crit'
  | 'scythe_cleave'
  | 'spear_thrust'
  | 'hammer_slam'
  | 'twin_blades'
  | 'stone_fist'
  | 'anchor_sweep'
  | 'void_mace';

export interface VfxSlashArc {
  id: number;
  x: number;
  y: number;
  facing: 1 | -1;
  kind: SlashVisualKind;
  color: string;
  glow: string;
  radius: number;
  elapsed: number;
  duration: number;
  delaySec?: number;
}

export type GroundZoneKind =
  | 'chronosphere'
  | 'black_hole'
  | 'arena_of_blood'
  | 'flame_ring'
  | 'frost_nova'
  | 'macropyre'
  | 'ice_path'
  | 'healing_aura'
  | 'ravage_fissure'
  | 'emp_ring'
  | 'eclipse_moon'
  | 'shockwave'
  | 'dual_breath'
  | 'tornado'
  | 'shrapnel_rain'
  | 'guardian_sanctuary'
  | 'death_pulse'
  | 'gust_wave'
  | 'stampede_rush'
  | 'rearm_gears'
  | 'time_dilation'
  | 'death_ward_totem'
  | 'healing_ward_totem'
  | 'malefice_crush'
  | 'shallow_grave_halo'
  | 'aphotic_dome'
  | 'march_lane'
  | 'retaliate_thorns'
  | 'heartstopper_pulse'
  | 'resurrect_nova';

export interface VfxGroundZone {
  id: number;
  x: number;
  y: number;
  rx: number;
  ry: number;
  kind: GroundZoneKind;
  color: string;
  accent: string;
  elapsed: number;
  duration: number;
  delaySec?: number;
  team: 'player' | 'enemy';
  targets: Vec2[];
}

export type BeamVisualKind =
  | 'laguna_lightning'
  | 'laser_beam'
  | 'shadow_wave_chain'
  | 'omnislash_streak'
  | 'sun_strike_pillar'
  | 'lucent_beam'
  | 'purification_pillar'
  | 'shadow_blink'
  | 'time_walk_streak'
  | 'death_ward_bolt'
  | 'reincarnation_pillar';

export interface VfxBeam {
  id: number;
  from: Vec2;
  to: Vec2;
  kind: BeamVisualKind;
  color: string;
  coreColor: string;
  width: number;
  elapsed: number;
  duration: number;
  delaySec?: number;
  seed: number;
}

export interface VfxTauntWave {
  id: number;
  fromUid: string;
  toUid: string;
  from: Vec2;
  to: Vec2;
  elapsed: number;
  duration: number;
}

export type ParticleShape = 'spark' | 'shard' | 'mote' | 'ice' | 'smoke';

export interface VfxParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  size: number;
  shape: ParticleShape;
  color: string;
  rotation: number;
  vRot: number;
  life: number;
  maxLife: number;
}

export type FloatingCalloutKind =
  | 'dmg'
  | 'crit'
  | 'heal'
  | 'shield'
  | 'block'
  | 'stun'
  | 'taunt'
  | 'debuff'
  | 'break'
  | 'miss'
  | 'chrono'
  | 'buff'
  | 'resurrect'
  | 'save'
  | 'multicast';

export interface VfxFloatingNumber {
  x: number;
  y: number;
  text: string;
  kind: FloatingCalloutKind;
  color: string;
  life: number;
  maxLife: number;
  scale: number;
}

export type DebuffTintKind = 'armor' | 'slow' | 'void' | 'burn';

export type HeroAnimKind =
  | 'melee_charge'
  | 'leap_slam'
  | 'blink_strike'
  | 'omnislash_chain'
  | 'spin_advance'
  | 'throw_cast'
  | 'spell_channel'
  | 'beam_fire'
  | 'ranged_shoot';

export interface UnitAnimTrack {
  kind: HeroAnimKind;
  unitId: string;
  team: 'player' | 'enemy';
  origin: Vec2;
  target: Vec2;
  waypoints?: Vec2[];
  facing: 1 | -1;
  jumpHeight: number;
  elapsed: number;
  duration: number;
  color: string;
  afterimageInterval?: number;
  afterimageAccum?: number;
}

export interface VfxAfterimage {
  unitId: string;
  team: 'player' | 'enemy';
  x: number;
  y: number;
  jumpY: number;
  tiltRad: number;
  color: string;
  life: number;
  maxLife: number;
}

export interface UnitPose {
  offsetX: number;
  offsetY: number;
  jumpY: number;
  tiltRad: number;
  scaleX: number;
  scaleY: number;
  isAirborne: boolean;
}

export interface UnitMotionImpulse {
  dashX: number;
  dashY: number;
  recoilX: number;
  recoilY: number;
  hitFlash: number;
  hitSquash: number;
  hitStopSec: number;
  spinTimer: number;
  ghostTimer: number;
  castLabel: string | null;
  castLabelTimer: number;
  debuffTintTimer: number;
  debuffTintKind: DebuffTintKind;
  anim: UnitAnimTrack | null;
}

export interface BasicAttackVfxPreset {
  mode: 'melee' | 'ranged';
  slashKind?: SlashVisualKind;
  projectileKind?: ProjectileVisualKind;
  color: string;
  glow: string;
  arcHeight?: number;
  duration?: number;
  radius?: number;
  impactShape?: ParticleShape;
}

export type SkillVfxDelivery =
  | 'slash'
  | 'spin'
  | 'projectile'
  | 'multi_projectile'
  | 'bounce_cask'
  | 'glaive_bounce'
  | 'death_ward'
  | 'march_machines'
  | 'chaos_meteor'
  | 'assassinate'
  | 'zone'
  | 'beam_targets'
  | 'sky_pillars'
  | 'omnislash'
  | 'shadow_blink'
  | 'time_walk'
  | 'heal_aura'
  | 'shield_shell'
  | 'shield_pop'
  | 'buff_aura'
  | 'multicast'
  | 'rearm'
  | 'reincarnation'
  | 'reflect';

export interface SkillVfxPreset {
  id: string;
  primitives: VfxPrimitiveKind[];
  delivery: SkillVfxDelivery;
  animKind?: HeroAnimKind;
  color: string;
  accent: string;
  projectileKind?: ProjectileVisualKind;
  slashKind?: SlashVisualKind;
  zoneKind?: GroundZoneKind;
  beamKind?: BeamVisualKind;
  arcHeight?: number;
  duration?: number;
  shake?: boolean;
  callout?: string;
}

export const UNIT_BASIC_ATTACK_VFX: Record<string, BasicAttackVfxPreset> = {
  // R Tier (6)
  melee_creep: { mode: 'melee', slashKind: 'shield_bash', color: '#10B981', glow: '#6EE7B7', impactShape: 'spark' },
  ranged_creep: { mode: 'ranged', projectileKind: 'bolt', color: '#38BDF8', glow: '#BAE6FD', arcHeight: 18, duration: 0.28, radius: 5.5, impactShape: 'spark' },
  siege_cart: { mode: 'ranged', projectileKind: 'boulder', color: '#D97706', glow: '#FDE047', arcHeight: 74, duration: 0.46, radius: 9, impactShape: 'shard' },
  alpha_wolf: { mode: 'melee', slashKind: 'claw', color: '#F87171', glow: '#FECACA', impactShape: 'spark' },
  centaur_brute: { mode: 'melee', slashKind: 'great_axe', color: '#059669', glow: '#6EE7B7', impactShape: 'shard' },
  ancient_golem: { mode: 'melee', slashKind: 'stone_fist', color: '#64748B', glow: '#6EE7B7', impactShape: 'shard' },

  // SR Tier (10)
  ogre_magi: { mode: 'melee', slashKind: 'hammer_slam', color: '#6366F1', glow: '#FDBA74', impactShape: 'spark' },
  crystal_maiden: { mode: 'ranged', projectileKind: 'ice_shard', color: '#38BDF8', glow: '#E0F2FE', arcHeight: 22, duration: 0.3, radius: 6, impactShape: 'ice' },
  axe: { mode: 'melee', slashKind: 'great_axe', color: '#DC2626', glow: '#FCA5A5', impactShape: 'spark' },
  centaur_warrunner: { mode: 'melee', slashKind: 'great_axe', color: '#4F46E5', glow: '#FCA5A5', impactShape: 'shard' },
  witch_doctor: { mode: 'ranged', projectileKind: 'poison_dart', color: '#A855F7', glow: '#6EE7B7', arcHeight: 26, duration: 0.32, radius: 6, impactShape: 'spark' },
  dazzle: { mode: 'ranged', projectileKind: 'poison_dart', color: '#EC4899', glow: '#F9A8D4', arcHeight: 20, duration: 0.3, radius: 5.5, impactShape: 'mote' },
  lina: { mode: 'ranged', projectileKind: 'fireball', color: '#F97316', glow: '#FEF08A', arcHeight: 26, duration: 0.32, radius: 7, impactShape: 'spark' },
  jakiro: { mode: 'ranged', projectileKind: 'fireball', color: '#0EA5E9', glow: '#FDBA74', arcHeight: 28, duration: 0.33, radius: 7, impactShape: 'ice' },
  abaddon: { mode: 'melee', slashKind: 'scythe_cleave', color: '#0D9488', glow: '#5EEAD4', impactShape: 'spark' },
  mars: { mode: 'melee', slashKind: 'spear_thrust', color: '#B91C1C', glow: '#FDE047', impactShape: 'spark' },

  // SSR Tier (8)
  juggernaut: { mode: 'melee', slashKind: 'katana', color: '#F59E0B', glow: '#FEF08A', impactShape: 'spark' },
  omniknight: { mode: 'melee', slashKind: 'hammer_slam', color: '#FBBF24', glow: '#FEF3C7', impactShape: 'mote' },
  necrophos: { mode: 'ranged', projectileKind: 'skull', color: '#10B981', glow: '#A7F3D0', arcHeight: 28, duration: 0.36, radius: 7, impactShape: 'smoke' },
  magnus: { mode: 'melee', slashKind: 'spear_thrust', color: '#D97706', glow: '#FCD34D', impactShape: 'shard' },
  tidehunter: { mode: 'melee', slashKind: 'anchor_sweep', color: '#0F766E', glow: '#5EEAD4', impactShape: 'shard' },
  luna: { mode: 'ranged', projectileKind: 'glaive', color: '#93C5FD', glow: '#F8FAFC', arcHeight: 20, duration: 0.26, radius: 8, impactShape: 'spark' },
  sniper: { mode: 'ranged', projectileKind: 'tracer_round', color: '#FDE047', glow: '#FFFFFF', arcHeight: 0, duration: 0.16, radius: 4, impactShape: 'spark' },
  enigma: { mode: 'ranged', projectileKind: 'void_orb', color: '#8B5CF6', glow: '#DDD6FE', arcHeight: 24, duration: 0.32, radius: 7, impactShape: 'smoke' },

  // UR Tier (6)
  faceless_void: { mode: 'melee', slashKind: 'void_mace', color: '#8B5CF6', glow: '#E9D5FF', impactShape: 'spark' },
  drow_ranger: { mode: 'ranged', projectileKind: 'frost_arrow', color: '#38BDF8', glow: '#E0F2FE', arcHeight: 16, duration: 0.26, radius: 6, impactShape: 'ice' },
  phantom_assassin: { mode: 'melee', slashKind: 'twin_blades', color: '#14B8A6', glow: '#CCFBF1', impactShape: 'spark' },
  tinker: { mode: 'ranged', projectileKind: 'bolt', color: '#F59E0B', glow: '#7DD3FC', arcHeight: 16, duration: 0.26, radius: 5.5, impactShape: 'spark' },
  invoker: { mode: 'ranged', projectileKind: 'elemental_orb', color: '#A855F7', glow: '#FDE047', arcHeight: 22, duration: 0.3, radius: 6.5, impactShape: 'spark' },
  wraith_king: { mode: 'melee', slashKind: 'scythe_cleave', color: '#10B981', glow: '#A7F3D0', impactShape: 'spark' },
};

export const SKILL_VFX_PRESETS: Record<string, SkillVfxPreset> = {
  // === R TIER ===
  shield_bash: { id: 'shield_bash', primitives: ['melee_slash', 'heal_shield', 'floating_text'], delivery: 'slash', animKind: 'melee_charge', color: '#10B981', accent: '#38BDF8', slashKind: 'shield_bash', duration: 0.35 },
  armor_drill: { id: 'armor_drill', primitives: ['heal_shield'], delivery: 'buff_aura', animKind: 'spell_channel', color: '#10B981', accent: '#34D399' },
  mana_bolt: { id: 'mana_bolt', primitives: ['projectile', 'floating_text'], delivery: 'multi_projectile', animKind: 'throw_cast', color: '#38BDF8', accent: '#E0F2FE', projectileKind: 'bolt', arcHeight: 18, duration: 0.26 },
  focus_aura: { id: 'focus_aura', primitives: ['heal_shield'], delivery: 'buff_aura', animKind: 'spell_channel', color: '#38BDF8', accent: '#BAE6FD' },
  siege_volley: { id: 'siege_volley', primitives: ['projectile', 'aoe_zone', 'floating_text'], delivery: 'multi_projectile', animKind: 'throw_cast', color: '#D97706', accent: '#FDE047', projectileKind: 'boulder', arcHeight: 74, duration: 0.46 },
  fortified_hull: { id: 'fortified_hull', primitives: ['heal_shield'], delivery: 'buff_aura', animKind: 'spell_channel', color: '#64748B', accent: '#F59E0B' },
  feral_bite: { id: 'feral_bite', primitives: ['melee_slash', 'heal_shield', 'floating_text'], delivery: 'slash', animKind: 'leap_slam', color: '#EF4444', accent: '#FCA5A5', slashKind: 'claw', duration: 0.34 },
  pack_aura: { id: 'pack_aura', primitives: ['heal_shield', 'floating_text'], delivery: 'buff_aura', animKind: 'spell_channel', color: '#F87171', accent: '#FDE047' },
  critical_fangs: { id: 'critical_fangs', primitives: ['melee_slash'], delivery: 'slash', animKind: 'melee_charge', color: '#F43F5E', accent: '#FEF08A', slashKind: 'claw' },
  war_stomp: { id: 'war_stomp', primitives: ['melee_slash', 'aoe_zone', 'cc_status'], delivery: 'zone', animKind: 'leap_slam', color: '#10B981', accent: '#FDE047', zoneKind: 'shockwave', duration: 0.72 },
  cloak_aura: { id: 'cloak_aura', primitives: ['heal_shield'], delivery: 'buff_aura', animKind: 'spell_channel', color: '#059669', accent: '#34D399' },
  boulder_toss: { id: 'boulder_toss', primitives: ['projectile', 'cc_status', 'floating_text'], delivery: 'projectile', animKind: 'throw_cast', color: '#94A3B8', accent: '#6EE7B7', projectileKind: 'boulder', arcHeight: 68, duration: 0.44 },
  granite_aura: { id: 'granite_aura', primitives: ['heal_shield'], delivery: 'buff_aura', animKind: 'spell_channel', color: '#475569', accent: '#6EE7B7' },
  bedrock_shell: { id: 'bedrock_shell', primitives: ['heal_shield', 'floating_text'], delivery: 'reflect', animKind: 'spell_channel', color: '#64748B', accent: '#6EE7B7', zoneKind: 'retaliate_thorns', duration: 0.45 },

  // === SR TIER ===
  fireblast: { id: 'fireblast', primitives: ['projectile', 'cc_status', 'floating_text'], delivery: 'projectile', animKind: 'throw_cast', color: '#F97316', accent: '#FEF08A', projectileKind: 'fireball', arcHeight: 30, duration: 0.32 },
  bloodlust: { id: 'bloodlust', primitives: ['heal_shield', 'floating_text'], delivery: 'buff_aura', animKind: 'spell_channel', color: '#EF4444', accent: '#FBBF24', callout: 'BLOODLUST!' },
  ignite: { id: 'ignite', primitives: ['projectile', 'cc_status'], delivery: 'multi_projectile', animKind: 'throw_cast', color: '#EA580C', accent: '#FDE047', projectileKind: 'fire_flask', arcHeight: 48, duration: 0.36 },
  multicast: { id: 'multicast', primitives: ['heal_shield', 'floating_text'], delivery: 'multicast', animKind: 'spell_channel', color: '#F59E0B', accent: '#FEF08A' },

  crystal_nova: { id: 'crystal_nova', primitives: ['aoe_zone', 'cc_status', 'floating_text'], delivery: 'zone', animKind: 'spell_channel', color: '#0284C7', accent: '#BAE6FD', zoneKind: 'frost_nova', duration: 0.95 },
  arcane_aura: { id: 'arcane_aura', primitives: ['heal_shield'], delivery: 'buff_aura', animKind: 'spell_channel', color: '#38BDF8', accent: '#BAE6FD' },
  frostbite: { id: 'frostbite', primitives: ['aoe_zone', 'cc_status'], delivery: 'zone', animKind: 'spell_channel', color: '#38BDF8', accent: '#E0F2FE', zoneKind: 'frost_nova', duration: 0.9 },
  freezing_field: { id: 'freezing_field', primitives: ['aoe_zone', 'cc_status', 'floating_text'], delivery: 'zone', animKind: 'spell_channel', color: '#0284C7', accent: '#E0F2FE', zoneKind: 'frost_nova', duration: 1.05, shake: true },

  berserkers_call: { id: 'berserkers_call', primitives: ['aoe_zone', 'cc_status', 'floating_text'], delivery: 'zone', animKind: 'leap_slam', color: '#EF4444', accent: '#FEF08A', zoneKind: 'shockwave', duration: 0.78 },
  counter_helix: { id: 'counter_helix', primitives: ['melee_slash', 'aoe_zone', 'floating_text'], delivery: 'spin', animKind: 'spin_advance', color: '#EF4444', accent: '#FCA5A5', slashKind: 'spin_helix', duration: 0.56 },
  battle_hunger: { id: 'battle_hunger', primitives: ['cc_status', 'heal_shield'], delivery: 'buff_aura', animKind: 'spell_channel', color: '#DC2626', accent: '#FCA5A5' },
  culling_blade: { id: 'culling_blade', primitives: ['melee_slash', 'floating_text'], delivery: 'slash', animKind: 'leap_slam', color: '#DC2626', accent: '#FEF08A', slashKind: 'great_axe', duration: 0.45, shake: true },

  hoof_stomp: { id: 'hoof_stomp', primitives: ['aoe_zone', 'cc_status', 'floating_text'], delivery: 'zone', animKind: 'leap_slam', color: '#F59E0B', accent: '#FEF08A', zoneKind: 'shockwave', duration: 0.76 },
  retaliate: { id: 'retaliate', primitives: ['aoe_zone', 'floating_text'], delivery: 'reflect', animKind: 'spell_channel', color: '#EF4444', accent: '#FBBF24', zoneKind: 'retaliate_thorns', duration: 0.45 },
  double_edge: { id: 'double_edge', primitives: ['melee_slash', 'floating_text'], delivery: 'slash', animKind: 'melee_charge', color: '#DC2626', accent: '#818CF8', slashKind: 'great_axe', duration: 0.42 },
  stampede: { id: 'stampede', primitives: ['aoe_zone', 'heal_shield', 'floating_text'], delivery: 'zone', animKind: 'leap_slam', color: '#4F46E5', accent: '#FBBF24', zoneKind: 'stampede_rush', duration: 0.85, callout: 'STAMPEDE!' },

  paralyzing_cask: { id: 'paralyzing_cask', primitives: ['projectile', 'cc_status'], delivery: 'bounce_cask', animKind: 'throw_cast', color: '#A855F7', accent: '#6EE7B7', projectileKind: 'cask', arcHeight: 54, duration: 0.34 },
  voodoo_restoration: { id: 'voodoo_restoration', primitives: ['aoe_zone', 'heal_shield', 'floating_text'], delivery: 'heal_aura', animKind: 'spell_channel', color: '#10B981', accent: '#A7F3D0', zoneKind: 'healing_aura', duration: 0.95 },
  maledict: { id: 'maledict', primitives: ['cc_status'], delivery: 'zone', animKind: 'spell_channel', color: '#7C3AED', accent: '#DDD6FE', zoneKind: 'malefice_crush', duration: 0.65 },
  death_ward: { id: 'death_ward', primitives: ['aoe_zone', 'projectile', 'floating_text'], delivery: 'death_ward', animKind: 'spell_channel', color: '#A855F7', accent: '#FDE047', projectileKind: 'bolt', zoneKind: 'death_ward_totem', arcHeight: 16, duration: 0.28 },

  shadow_wave: { id: 'shadow_wave', primitives: ['heal_shield', 'floating_text'], delivery: 'beam_targets', animKind: 'spell_channel', color: '#EC4899', accent: '#FFF1F2', beamKind: 'shadow_wave_chain', duration: 0.48 },
  bad_juju: { id: 'bad_juju', primitives: ['heal_shield'], delivery: 'buff_aura', animKind: 'spell_channel', color: '#EC4899', accent: '#C4B5FD' },
  poison_touch: { id: 'poison_touch', primitives: ['projectile', 'cc_status', 'floating_text'], delivery: 'multi_projectile', animKind: 'throw_cast', color: '#4ADE80', accent: '#C026D3', projectileKind: 'poison_dart', arcHeight: 18, duration: 0.28 },
  shallow_grave: { id: 'shallow_grave', primitives: ['heal_shield', 'floating_text'], delivery: 'zone', animKind: 'spell_channel', color: '#EC4899', accent: '#F5D0FE', zoneKind: 'shallow_grave_halo', duration: 1.0, callout: 'SAVE!' },

  laguna_blade: { id: 'laguna_blade', primitives: ['floating_text'], delivery: 'beam_targets', animKind: 'beam_fire', color: '#F97316', accent: '#FFFBEB', beamKind: 'laguna_lightning', duration: 0.48, shake: true },
  dragon_slave: { id: 'dragon_slave', primitives: ['aoe_zone', 'floating_text'], delivery: 'zone', animKind: 'spell_channel', color: '#F97316', accent: '#FDE047', zoneKind: 'flame_ring', duration: 0.9 },
  fiery_soul: { id: 'fiery_soul', primitives: ['heal_shield', 'floating_text'], delivery: 'buff_aura', animKind: 'spell_channel', color: '#FB923C', accent: '#FEF08A' },

  dual_breath: { id: 'dual_breath', primitives: ['aoe_zone', 'cc_status'], delivery: 'zone', animKind: 'spell_channel', color: '#0EA5E9', accent: '#F97316', zoneKind: 'dual_breath', duration: 0.95 },
  ice_path: { id: 'ice_path', primitives: ['aoe_zone', 'cc_status'], delivery: 'zone', animKind: 'spell_channel', color: '#0EA5E9', accent: '#E0F2FE', zoneKind: 'ice_path', duration: 1.0 },
  liquid_fire: { id: 'liquid_fire', primitives: ['cc_status'], delivery: 'zone', animKind: 'spell_channel', color: '#EA580C', accent: '#FDE047', zoneKind: 'flame_ring', duration: 0.7 },
  macropyre: { id: 'macropyre', primitives: ['aoe_zone', 'floating_text'], delivery: 'zone', animKind: 'spell_channel', color: '#EA580C', accent: '#FDE047', zoneKind: 'macropyre', duration: 1.15 },

  aphotic_shield: { id: 'aphotic_shield', primitives: ['heal_shield', 'floating_text'], delivery: 'shield_shell', animKind: 'spell_channel', color: '#0E7490', accent: '#C4B5FD', zoneKind: 'aphotic_dome', duration: 0.9 },
  aphotic_shield_pop: { id: 'aphotic_shield_pop', primitives: ['aoe_zone', 'cc_status', 'floating_text'], delivery: 'shield_pop', animKind: 'spell_channel', color: '#2DD4BF', accent: '#E0F2FE', zoneKind: 'shockwave', duration: 0.65 },
  shield_break: { id: 'shield_break', primitives: ['cc_status', 'floating_text'], delivery: 'shield_pop', animKind: 'spell_channel', color: '#38BDF8', accent: '#BAE6FD', zoneKind: 'shockwave', duration: 0.55 },
  mist_coil: { id: 'mist_coil', primitives: ['projectile', 'heal_shield', 'floating_text'], delivery: 'projectile', animKind: 'throw_cast', color: '#14B8A6', accent: '#A7F3D0', projectileKind: 'mist_coil', arcHeight: 36, duration: 0.34 },
  curse_of_avernus: { id: 'curse_of_avernus', primitives: ['heal_shield'], delivery: 'buff_aura', animKind: 'spell_channel', color: '#0D9488', accent: '#5EEAD4' },
  borrowed_time: { id: 'borrowed_time', primitives: ['heal_shield', 'floating_text'], delivery: 'heal_aura', animKind: 'spell_channel', color: '#14B8A6', accent: '#A5F3FC', zoneKind: 'aphotic_dome', duration: 1.0, callout: 'BORROWED TIME!' },

  spear_of_mars: { id: 'spear_of_mars', primitives: ['projectile', 'cc_status', 'floating_text'], delivery: 'projectile', animKind: 'throw_cast', color: '#F59E0B', accent: '#FEF08A', projectileKind: 'spear', arcHeight: 14, duration: 0.28 },
  bulwark: { id: 'bulwark', primitives: ['heal_shield'], delivery: 'buff_aura', animKind: 'spell_channel', color: '#B91C1C', accent: '#FBBF24' },
  gods_rebuke: { id: 'gods_rebuke', primitives: ['melee_slash', 'floating_text'], delivery: 'slash', animKind: 'melee_charge', color: '#DC2626', accent: '#FDE047', slashKind: 'shield_bash', duration: 0.42 },
  arena_of_blood: { id: 'arena_of_blood', primitives: ['aoe_zone', 'cc_status', 'heal_shield'], delivery: 'zone', animKind: 'leap_slam', color: '#B91C1C', accent: '#F59E0B', zoneKind: 'arena_of_blood', duration: 2.0 },

  // === SSR TIER ===
  omnislash: { id: 'omnislash', primitives: ['melee_slash', 'floating_text'], delivery: 'omnislash', animKind: 'omnislash_chain', color: '#F59E0B', accent: '#FEF08A', slashKind: 'katana', beamKind: 'omnislash_streak', duration: 0.68 },
  blade_dance: { id: 'blade_dance', primitives: ['melee_slash'], delivery: 'slash', animKind: 'melee_charge', color: '#F59E0B', accent: '#FEF08A', slashKind: 'katana' },
  healing_ward: { id: 'healing_ward', primitives: ['aoe_zone', 'heal_shield', 'floating_text'], delivery: 'heal_aura', animKind: 'spell_channel', color: '#10B981', accent: '#A7F3D0', zoneKind: 'healing_ward_totem', duration: 1.1 },
  blade_fury: { id: 'blade_fury', primitives: ['melee_slash', 'aoe_zone', 'floating_text'], delivery: 'spin', animKind: 'spin_advance', color: '#FBBF24', accent: '#FEF08A', slashKind: 'blade_fury', duration: 0.6 },

  purification: { id: 'purification', primitives: ['heal_shield', 'aoe_zone', 'floating_text'], delivery: 'sky_pillars', animKind: 'spell_channel', color: '#FBBF24', accent: '#FFFFFF', beamKind: 'purification_pillar', zoneKind: 'healing_aura', duration: 0.6 },
  heavenly_grace: { id: 'heavenly_grace', primitives: ['heal_shield', 'floating_text'], delivery: 'buff_aura', animKind: 'spell_channel', color: '#FBBF24', accent: '#FEF3C7', callout: 'GRACE!' },
  degen_aura: { id: 'degen_aura', primitives: ['cc_status'], delivery: 'zone', animKind: 'spell_channel', color: '#F59E0B', accent: '#FEF3C7', zoneKind: 'healing_aura', duration: 0.7 },
  guardian_angel: { id: 'guardian_angel', primitives: ['aoe_zone', 'heal_shield', 'floating_text'], delivery: 'zone', animKind: 'spell_channel', color: '#FBBF24', accent: '#FEF3C7', zoneKind: 'guardian_sanctuary', duration: 1.05 },

  death_pulse: { id: 'death_pulse', primitives: ['projectile', 'aoe_zone', 'heal_shield', 'floating_text'], delivery: 'zone', animKind: 'spell_channel', color: '#84CC16', accent: '#BEF264', zoneKind: 'death_pulse', duration: 0.9 },
  heartstopper: { id: 'heartstopper', primitives: ['aoe_zone'], delivery: 'zone', animKind: 'spell_channel', color: '#059669', accent: '#6EE7B7', zoneKind: 'heartstopper_pulse', duration: 0.75 },
  ghost_shroud: { id: 'ghost_shroud', primitives: ['heal_shield'], delivery: 'heal_aura', animKind: 'spell_channel', color: '#84CC16', accent: '#A7F3D0', zoneKind: 'heartstopper_pulse', duration: 0.7 },
  reapers_scythe: { id: 'reapers_scythe', primitives: ['melee_slash', 'cc_status', 'floating_text'], delivery: 'slash', animKind: 'spell_channel', color: '#4ADE80', accent: '#FDE047', slashKind: 'scythe_cleave', duration: 0.48, shake: true },

  reverse_polarity: { id: 'reverse_polarity', primitives: ['aoe_zone', 'cc_status', 'floating_text'], delivery: 'zone', animKind: 'leap_slam', color: '#7C3AED', accent: '#FDE047', zoneKind: 'black_hole', duration: 1.6, shake: true },
  empower: { id: 'empower', primitives: ['heal_shield'], delivery: 'buff_aura', animKind: 'spell_channel', color: '#D97706', accent: '#FCD34D' },
  shockwave: { id: 'shockwave', primitives: ['projectile', 'aoe_zone', 'floating_text'], delivery: 'projectile', animKind: 'throw_cast', color: '#8B5CF6', accent: '#FCD34D', projectileKind: 'shockwave_crest', arcHeight: 6, duration: 0.34 },

  ravage: { id: 'ravage', primitives: ['aoe_zone', 'cc_status', 'floating_text'], delivery: 'zone', animKind: 'leap_slam', color: '#0D9488', accent: '#5EEAD4', zoneKind: 'ravage_fissure', duration: 1.05, shake: true },
  kraken_shell: { id: 'kraken_shell', primitives: ['heal_shield'], delivery: 'buff_aura', animKind: 'spell_channel', color: '#0F766E', accent: '#5EEAD4' },
  anchor_smash: { id: 'anchor_smash', primitives: ['melee_slash', 'aoe_zone', 'cc_status'], delivery: 'slash', animKind: 'spin_advance', color: '#0F766E', accent: '#5EEAD4', slashKind: 'anchor_sweep', duration: 0.42 },
  gush: { id: 'gush', primitives: ['projectile', 'cc_status', 'floating_text'], delivery: 'projectile', animKind: 'throw_cast', color: '#0284C7', accent: '#5EEAD4', projectileKind: 'water_wave', arcHeight: 16, duration: 0.3 },

  eclipse: { id: 'eclipse', primitives: ['aoe_zone', 'floating_text'], delivery: 'sky_pillars', animKind: 'beam_fire', color: '#60A5FA', accent: '#FFFFFF', beamKind: 'lucent_beam', duration: 0.62 },
  lunar_blessing: { id: 'lunar_blessing', primitives: ['heal_shield'], delivery: 'buff_aura', animKind: 'spell_channel', color: '#60A5FA', accent: '#FDE68A' },
  moon_glaives: { id: 'moon_glaives', primitives: ['projectile', 'floating_text'], delivery: 'glaive_bounce', animKind: 'throw_cast', color: '#93C5FD', accent: '#F8FAFC', projectileKind: 'glaive', arcHeight: 22, duration: 0.28 },
  lucent_beam: { id: 'lucent_beam', primitives: ['cc_status', 'floating_text'], delivery: 'sky_pillars', animKind: 'beam_fire', color: '#60A5FA', accent: '#FFFFFF', beamKind: 'lucent_beam', duration: 0.56 },

  assassinate: { id: 'assassinate', primitives: ['projectile', 'aoe_zone', 'floating_text'], delivery: 'assassinate', animKind: 'beam_fire', color: '#EF4444', accent: '#FEF08A', projectileKind: 'tracer_round', zoneKind: 'malefice_crush', arcHeight: 0, duration: 0.18 },
  headshot: { id: 'headshot', primitives: ['cc_status', 'floating_text'], delivery: 'projectile', animKind: 'beam_fire', color: '#FDE047', accent: '#FFFFFF', projectileKind: 'tracer_round', arcHeight: 0, duration: 0.16 },
  shrapnel: { id: 'shrapnel', primitives: ['aoe_zone', 'cc_status'], delivery: 'zone', animKind: 'throw_cast', color: '#F59E0B', accent: '#FDBA74', zoneKind: 'shrapnel_rain', duration: 1.0 },
  take_aim: { id: 'take_aim', primitives: ['heal_shield'], delivery: 'buff_aura', animKind: 'spell_channel', color: '#F59E0B', accent: '#FDE047' },

  black_hole: { id: 'black_hole', primitives: ['aoe_zone', 'cc_status', 'floating_text'], delivery: 'zone', animKind: 'spell_channel', color: '#6D28D9', accent: '#DDD6FE', zoneKind: 'black_hole', duration: 2.0, shake: true },
  midnight_pulse: { id: 'midnight_pulse', primitives: ['aoe_zone', 'floating_text'], delivery: 'zone', animKind: 'spell_channel', color: '#5B21B6', accent: '#C4B5FD', zoneKind: 'black_hole', duration: 1.0 },
  malefice: { id: 'malefice', primitives: ['aoe_zone', 'cc_status'], delivery: 'zone', animKind: 'spell_channel', color: '#7C3AED', accent: '#DDD6FE', zoneKind: 'malefice_crush', duration: 0.85 },
  demonic_conversion: { id: 'demonic_conversion', primitives: ['aoe_zone', 'heal_shield'], delivery: 'buff_aura', animKind: 'spell_channel', color: '#8B5CF6', accent: '#DDD6FE' },

  // === UR TIER ===
  chronosphere: { id: 'chronosphere', primitives: ['aoe_zone', 'cc_status', 'floating_text'], delivery: 'zone', animKind: 'leap_slam', color: '#7C3AED', accent: '#FDE68A', zoneKind: 'chronosphere', duration: 2.5, shake: true },
  time_lock: { id: 'time_lock', primitives: ['melee_slash', 'cc_status', 'floating_text'], delivery: 'slash', animKind: 'melee_charge', color: '#8B5CF6', accent: '#E9D5FF', slashKind: 'void_mace', duration: 0.38 },
  time_walk: { id: 'time_walk', primitives: ['heal_shield', 'floating_text'], delivery: 'time_walk', animKind: 'blink_strike', color: '#8B5CF6', accent: '#6EE7B7', beamKind: 'time_walk_streak', duration: 0.42 },
  time_dilation: { id: 'time_dilation', primitives: ['aoe_zone', 'cc_status', 'floating_text'], delivery: 'zone', animKind: 'spell_channel', color: '#6D28D9', accent: '#C4B5FD', zoneKind: 'time_dilation', duration: 0.95 },

  multishot: { id: 'multishot', primitives: ['projectile', 'cc_status', 'floating_text'], delivery: 'multi_projectile', animKind: 'throw_cast', color: '#38BDF8', accent: '#E0F2FE', projectileKind: 'frost_arrow', arcHeight: 16, duration: 0.26 },
  precision_aura: { id: 'precision_aura', primitives: ['heal_shield'], delivery: 'buff_aura', animKind: 'spell_channel', color: '#38BDF8', accent: '#BAE6FD' },
  gust: { id: 'gust', primitives: ['aoe_zone', 'cc_status', 'floating_text'], delivery: 'zone', animKind: 'spell_channel', color: '#38BDF8', accent: '#E0F2FE', zoneKind: 'gust_wave', duration: 0.78 },
  marksmanship: { id: 'marksmanship', primitives: ['projectile', 'cc_status'], delivery: 'projectile', animKind: 'throw_cast', color: '#7DD3FC', accent: '#FFFFFF', projectileKind: 'frost_arrow', arcHeight: 8, duration: 0.22 },

  phantom_strike: { id: 'phantom_strike', primitives: ['melee_slash', 'heal_shield', 'floating_text'], delivery: 'shadow_blink', animKind: 'blink_strike', color: '#14B8A6', accent: '#FDA4AF', slashKind: 'twin_blades', beamKind: 'shadow_blink', duration: 0.4 },
  blur: { id: 'blur', primitives: ['heal_shield', 'floating_text'], delivery: 'buff_aura', animKind: 'spell_channel', color: '#0F766E', accent: '#99F6E4' },
  coup_de_grace: { id: 'coup_de_grace', primitives: ['melee_slash', 'floating_text'], delivery: 'slash', animKind: 'melee_charge', color: '#F43F5E', accent: '#FEF08A', slashKind: 'x_crit', duration: 0.42, shake: true },
  stifling_dagger: { id: 'stifling_dagger', primitives: ['projectile', 'cc_status', 'floating_text'], delivery: 'projectile', animKind: 'throw_cast', color: '#14B8A6', accent: '#CCFBF1', projectileKind: 'dagger', arcHeight: 14, duration: 0.26 },

  heat_seeking_missile: { id: 'heat_seeking_missile', primitives: ['projectile', 'floating_text'], delivery: 'multi_projectile', animKind: 'throw_cast', color: '#F97316', accent: '#FEF08A', projectileKind: 'missile', arcHeight: 60, duration: 0.38 },
  laser_beam: { id: 'laser_beam', primitives: ['cc_status', 'floating_text'], delivery: 'beam_targets', animKind: 'beam_fire', color: '#38BDF8', accent: '#FFFBEB', beamKind: 'laser_beam', duration: 0.46 },
  defense_matrix: { id: 'defense_matrix', primitives: ['heal_shield', 'floating_text'], delivery: 'shield_shell', animKind: 'spell_channel', color: '#38BDF8', accent: '#FDE047', zoneKind: 'aphotic_dome', duration: 0.85 },
  march_machines: { id: 'march_machines', primitives: ['projectile', 'aoe_zone', 'floating_text'], delivery: 'march_machines', animKind: 'spell_channel', color: '#F59E0B', accent: '#7DD3FC', projectileKind: 'clockwork_bot', zoneKind: 'march_lane', arcHeight: 8, duration: 0.42 },
  rearm: { id: 'rearm', primitives: ['aoe_zone', 'heal_shield', 'floating_text'], delivery: 'rearm', animKind: 'spell_channel', color: '#6366F1', accent: '#93C5FD', zoneKind: 'rearm_gears', duration: 0.72 },

  chaos_meteor: { id: 'chaos_meteor', primitives: ['projectile', 'aoe_zone', 'floating_text'], delivery: 'chaos_meteor', animKind: 'spell_channel', color: '#EA580C', accent: '#FDE047', projectileKind: 'meteor', zoneKind: 'flame_ring', arcHeight: 88, duration: 0.48, shake: true },
  tornado: { id: 'tornado', primitives: ['aoe_zone', 'cc_status', 'floating_text'], delivery: 'zone', animKind: 'spell_channel', color: '#6D28D9', accent: '#E2E8F0', zoneKind: 'tornado', duration: 0.92 },
  emp: { id: 'emp', primitives: ['aoe_zone', 'cc_status', 'floating_text'], delivery: 'zone', animKind: 'spell_channel', color: '#A855F7', accent: '#E9D5FF', zoneKind: 'emp_ring', duration: 0.85 },
  alacrity: { id: 'alacrity', primitives: ['heal_shield', 'floating_text'], delivery: 'buff_aura', animKind: 'spell_channel', color: '#EC4899', accent: '#F5D0FE', callout: 'ALACRITY!' },
  sun_strike: { id: 'sun_strike', primitives: ['aoe_zone', 'floating_text'], delivery: 'sky_pillars', animKind: 'spell_channel', color: '#F97316', accent: '#FFFFFF', beamKind: 'sun_strike_pillar', duration: 0.62, shake: true },

  wraithfire_blast: { id: 'wraithfire_blast', primitives: ['projectile', 'cc_status', 'floating_text'], delivery: 'projectile', animKind: 'throw_cast', color: '#10B981', accent: '#67E8F9', projectileKind: 'skull', arcHeight: 28, duration: 0.34 },
  vampiric_spirit: { id: 'vampiric_spirit', primitives: ['heal_shield', 'floating_text'], delivery: 'buff_aura', animKind: 'spell_channel', color: '#10B981', accent: '#6EE7B7' },
  mortal_strike: { id: 'mortal_strike', primitives: ['melee_slash', 'floating_text'], delivery: 'slash', animKind: 'melee_charge', color: '#34D399', accent: '#EF4444', slashKind: 'scythe_cleave', duration: 0.38 },
  bone_guard: { id: 'bone_guard', primitives: ['heal_shield'], delivery: 'buff_aura', animKind: 'spell_channel', color: '#34D399', accent: '#A7F3D0' },
  reincarnation: { id: 'reincarnation', primitives: ['aoe_zone', 'cc_status', 'heal_shield', 'floating_text'], delivery: 'reincarnation', animKind: 'spell_channel', color: '#10B981', accent: '#67E8F9', beamKind: 'reincarnation_pillar', zoneKind: 'resurrect_nova', duration: 1.15, shake: true },
};

const STANDALONE_PROC_WITH_AMOUNT = new Set([
  'retaliate',
  'bedrock_shell',
  'headshot',
  'time_lock',
  'moon_glaives',
  'shallow_grave',
  'borrowed_time',
  'rearm',
]);

const MAX_PROJECTILES = 48;
const MAX_SLASHES = 32;
const MAX_ZONES = 24;
const MAX_BEAMS = 24;
const MAX_TAUNTS = 16;
const MAX_PARTICLES = 240;
const MAX_FLOATERS = 48;
const MAX_AFTERIMAGES = 32;

const HERO_ANIM_DURATIONS: Record<HeroAnimKind, number> = {
  melee_charge: 0.44,
  leap_slam: 0.62,
  blink_strike: 0.54,
  omnislash_chain: 0.68,
  spin_advance: 0.58,
  throw_cast: 0.36,
  beam_fire: 0.38,
  spell_channel: 0.52,
  ranged_shoot: 0.28,
};

const HERO_ANIM_JUMP_HEIGHT: Record<HeroAnimKind, number> = {
  melee_charge: 12,
  leap_slam: 46,
  blink_strike: 8,
  omnislash_chain: 12,
  spin_advance: 10,
  throw_cast: 6,
  beam_fire: 0,
  spell_channel: 18,
  ranged_shoot: 0,
};

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function evalProjectilePos(p: VfxProjectile): Vec2 {
  const t = clamp(p.elapsed / Math.max(0.001, p.duration), 0, 1);
  const inv = 1 - t;
  const ctrlX = (p.start.x + p.target.x) * 0.5;
  const ctrlY = (p.start.y + p.target.y) * 0.5 - p.arcHeight;
  return {
    x: inv * inv * p.start.x + 2 * inv * t * ctrlX + t * t * p.target.x,
    y: inv * inv * p.start.y + 2 * inv * t * ctrlY + t * t * p.target.y,
  };
}

export function evalProjectileAngle(p: VfxProjectile): number {
  const t = clamp(p.elapsed / Math.max(0.001, p.duration), 0, 1);
  const ctrlX = (p.start.x + p.target.x) * 0.5;
  const ctrlY = (p.start.y + p.target.y) * 0.5 - p.arcHeight;
  const dx = 2 * (1 - t) * (ctrlX - p.start.x) + 2 * t * (p.target.x - ctrlX);
  const dy = 2 * (1 - t) * (ctrlY - p.start.y) + 2 * t * (p.target.y - ctrlY);
  return Math.atan2(dy, dx);
}

export class VfxSystem {
  projectiles: VfxProjectile[] = [];
  slashes: VfxSlashArc[] = [];
  zones: VfxGroundZone[] = [];
  beams: VfxBeam[] = [];
  taunts: VfxTauntWave[] = [];
  particles: VfxParticle[] = [];
  floaters: VfxFloatingNumber[] = [];
  afterimages: VfxAfterimage[] = [];
  impulses = new Map<string, UnitMotionImpulse>();
  shakeTimer = 0;
  shakeStrength = 0;
  elapsedTotal = 0;
  private seq = 1;

  reset(): void {
    this.projectiles = [];
    this.slashes = [];
    this.zones = [];
    this.beams = [];
    this.taunts = [];
    this.particles = [];
    this.floaters = [];
    this.afterimages = [];
    this.impulses.clear();
    this.shakeTimer = 0;
    this.shakeStrength = 0;
  }

  getActiveCounts(): {
    projectiles: number;
    slashes: number;
    zones: number;
    beams: number;
    taunts: number;
    particles: number;
    floaters: number;
    afterimages: number;
  } {
    return {
      projectiles: this.projectiles.length,
      slashes: this.slashes.length,
      zones: this.zones.length,
      beams: this.beams.length,
      taunts: this.taunts.length,
      particles: this.particles.length,
      floaters: this.floaters.length,
      afterimages: this.afterimages.length,
    };
  }

  ensureImpulse(uid: string): UnitMotionImpulse {
    let imp = this.impulses.get(uid);
    if (!imp) {
      imp = {
        dashX: 0,
        dashY: 0,
        recoilX: 0,
        recoilY: 0,
        hitFlash: 0,
        hitSquash: 0,
        hitStopSec: 0,
        spinTimer: 0,
        ghostTimer: 0,
        castLabel: null,
        castLabelTimer: 0,
        debuffTintTimer: 0,
        debuffTintKind: 'armor',
        anim: null,
      };
      this.impulses.set(uid, imp);
    }
    return imp;
  }

  getUnitImpulse(uid: string): UnitMotionImpulse | undefined {
    return this.impulses.get(uid);
  }

  startHeroAnim(
    src: CombatUnit,
    kind: HeroAnimKind,
    origin: Vec2,
    rawTarget: Vec2,
    color: string,
    waypoints?: Vec2[],
  ): void {
    const imp = this.ensureImpulse(src.uid);
    const facing: 1 | -1 = src.team === 'player' ? 1 : -1;
    const sameSpot = Math.hypot(rawTarget.x - origin.x, rawTarget.y - origin.y) < 12;

    let engageTarget: Vec2;
    if (kind === 'blink_strike') {
      engageTarget = sameSpot
        ? { x: origin.x + facing * 64, y: origin.y }
        : { x: rawTarget.x + facing * 18, y: rawTarget.y };
    } else if (kind === 'melee_charge' || kind === 'leap_slam' || kind === 'spin_advance') {
      engageTarget = sameSpot
        ? { x: origin.x + facing * 52, y: origin.y }
        : { x: rawTarget.x - facing * 28, y: rawTarget.y };
    } else {
      engageTarget = { ...rawTarget };
    }

    const leavesGhosts =
      kind === 'leap_slam' || kind === 'blink_strike' || kind === 'omnislash_chain';

    imp.anim = {
      kind,
      unitId: src.unitId,
      team: src.team,
      origin: { ...origin },
      target: engageTarget,
      waypoints: waypoints && waypoints.length > 0 ? waypoints.map((w) => ({ ...w })) : undefined,
      facing,
      jumpHeight: HERO_ANIM_JUMP_HEIGHT[kind],
      elapsed: 0,
      duration: HERO_ANIM_DURATIONS[kind],
      color,
      afterimageInterval: leavesGhosts ? 0.055 : undefined,
      afterimageAccum: 0,
    };
  }

  getUnitPose(uid: string): UnitPose {
    const imp = this.impulses.get(uid);
    if (!imp) {
      return { offsetX: 0, offsetY: 0, jumpY: 0, tiltRad: 0, scaleX: 1, scaleY: 1, isAirborne: false };
    }

    let offsetX = 0;
    let offsetY = 0;
    let jumpY = 0;
    let tiltRad = 0;
    let scaleX = 1;
    let scaleY = 1;

    const anim = imp.anim;
    if (anim && anim.elapsed < anim.duration) {
      const p = clamp(anim.elapsed / Math.max(0.01, anim.duration), 0, 1);
      const facing = anim.facing;
      const dx = anim.target.x - anim.origin.x;
      const dy = anim.target.y - anim.origin.y;

      switch (anim.kind) {
        case 'melee_charge': {
          if (p < 0.34) {
            const t = p / 0.34;
            const e = 1 - (1 - t) * (1 - t);
            offsetX = dx * e;
            offsetY = dy * e;
            jumpY = Math.sin(t * Math.PI) * anim.jumpHeight;
            tiltRad = 0.24 * facing * e;
            scaleX = 1.08;
            scaleY = 0.94;
          } else if (p < 0.58) {
            offsetX = dx;
            offsetY = dy;
            tiltRad = 0.34 * facing;
            scaleX = 1.15;
            scaleY = 0.88;
          } else {
            const t = (p - 0.58) / 0.42;
            const e = t * t * (3 - 2 * t);
            offsetX = dx * (1 - e);
            offsetY = dy * (1 - e);
            jumpY = Math.sin(t * Math.PI) * (anim.jumpHeight * 0.7);
            tiltRad = 0.18 * facing * (1 - e);
            scaleX = 1 + 0.06 * (1 - e);
            scaleY = 1 - 0.05 * (1 - e);
          }
          break;
        }
        case 'leap_slam': {
          if (p < 0.44) {
            const t = p / 0.44;
            offsetX = dx * t;
            offsetY = dy * t;
            jumpY = Math.sin(t * Math.PI) * anim.jumpHeight;
            tiltRad = Math.sin(t * Math.PI) * 0.3 * facing;
            scaleX = 0.94;
            scaleY = 1.12;
          } else if (p < 0.68) {
            offsetX = dx;
            offsetY = dy;
            tiltRad = 0.18 * facing;
            scaleX = 1.24;
            scaleY = 0.78;
          } else {
            const t = (p - 0.68) / 0.32;
            const e = 1 - (1 - t) * (1 - t);
            offsetX = dx * (1 - t);
            offsetY = dy * (1 - t);
            jumpY = Math.sin(t * Math.PI) * (anim.jumpHeight * 0.52);
            tiltRad = 0.12 * facing * (1 - t);
            scaleX = 1 + 0.06 * (1 - e);
            scaleY = 1 - 0.04 * (1 - e);
          }
          break;
        }
        case 'blink_strike': {
          if (p < 0.14) {
            const t = p / 0.14;
            scaleX = 1 - 0.3 * t;
            scaleY = 1 + 0.25 * t;
            tiltRad = -0.16 * facing;
          } else if (p < 0.68) {
            offsetX = dx;
            offsetY = dy;
            tiltRad = 0.32 * facing;
            scaleX = 1.12;
            scaleY = 0.92;
          } else {
            const t = (p - 0.68) / 0.32;
            offsetX = dx * (1 - t);
            offsetY = dy * (1 - t);
            jumpY = Math.sin(t * Math.PI) * 10;
          }
          break;
        }
        case 'omnislash_chain': {
          const wps = anim.waypoints && anim.waypoints.length > 0 ? anim.waypoints : [anim.target];
          if (p < 0.85) {
            const seg = p / 0.85;
            const idx = Math.min(wps.length - 1, Math.floor(seg * wps.length));
            const wp = wps[idx]!;
            offsetX = wp.x - anim.origin.x - facing * 22;
            offsetY = wp.y - anim.origin.y;
            jumpY = 8;
            tiltRad = (idx % 2 === 0 ? 1 : -1) * 0.28 * facing;
            scaleX = 1.1;
            scaleY = 0.94;
          } else {
            const t = (p - 0.85) / 0.15;
            const last = wps[wps.length - 1]!;
            const lx = last.x - anim.origin.x - facing * 22;
            const ly = last.y - anim.origin.y;
            offsetX = lx * (1 - t);
            offsetY = ly * (1 - t);
            jumpY = Math.sin(t * Math.PI) * 12;
          }
          break;
        }
        case 'spin_advance': {
          if (p < 0.3) {
            const t = p / 0.3;
            offsetX = dx * 0.68 * t;
            offsetY = dy * 0.68 * t;
            jumpY = Math.sin(t * Math.PI) * anim.jumpHeight;
          } else if (p < 0.72) {
            offsetX = dx * 0.68;
            offsetY = dy * 0.68;
            scaleX = 1.08;
            scaleY = 0.95;
          } else {
            const t = (p - 0.72) / 0.28;
            offsetX = dx * 0.68 * (1 - t);
            offsetY = dy * 0.68 * (1 - t);
          }
          break;
        }
        case 'throw_cast': {
          if (p < 0.35) {
            const t = p / 0.35;
            offsetX = -12 * facing * t;
            tiltRad = -0.22 * facing * t;
            scaleX = 0.92;
            scaleY = 1.08;
          } else if (p < 0.68) {
            const t = (p - 0.35) / 0.33;
            offsetX = (-12 + 30 * t) * facing;
            tiltRad = (-0.22 + 0.48 * t) * facing;
            jumpY = Math.sin(t * Math.PI) * anim.jumpHeight;
            scaleX = 1.14;
            scaleY = 0.9;
          } else {
            const t = (p - 0.68) / 0.32;
            offsetX = 18 * facing * (1 - t);
            tiltRad = 0.26 * facing * (1 - t);
          }
          break;
        }
        case 'beam_fire': {
          if (p < 0.25) {
            const t = p / 0.25;
            offsetX = 10 * facing * t;
            tiltRad = 0.14 * facing * t;
          } else if (p < 0.65) {
            const t = (p - 0.25) / 0.4;
            offsetX = (10 - 24 * t) * facing;
            tiltRad = (0.14 - 0.3 * t) * facing;
            scaleX = 1.12;
            scaleY = 0.92;
          } else {
            const t = (p - 0.65) / 0.35;
            offsetX = -14 * facing * (1 - t);
            tiltRad = -0.16 * facing * (1 - t);
          }
          break;
        }
        case 'spell_channel': {
          const wave = Math.sin(p * Math.PI);
          offsetX = wave * 12 * facing;
          jumpY = wave * anim.jumpHeight;
          tiltRad = (p < 0.45 ? -0.12 : 0.16) * facing;
          scaleX = 1 + wave * 0.12;
          scaleY = 1 + wave * 0.12;
          break;
        }
        case 'ranged_shoot': {
          if (p < 0.3) {
            const t = p / 0.3;
            offsetX = -6 * facing * t;
            tiltRad = -0.08 * facing * t;
          } else if (p < 0.65) {
            const t = (p - 0.3) / 0.35;
            offsetX = (-6 + 14 * t) * facing;
            tiltRad = (-0.08 + 0.16 * t) * facing;
            scaleX = 1.06;
            scaleY = 0.95;
          } else {
            const t = (p - 0.65) / 0.35;
            offsetX = 8 * facing * (1 - t);
            tiltRad = 0.08 * facing * (1 - t);
          }
          break;
        }
      }
    }

    offsetX += imp.recoilX;
    offsetY += imp.recoilY;
    scaleX += imp.hitSquash;
    scaleY -= imp.hitSquash * 0.75;
    if (Math.abs(imp.recoilX) > 1) {
      tiltRad -= Math.sign(imp.recoilX) * 0.16;
    }

    return {
      offsetX,
      offsetY,
      jumpY,
      tiltRad,
      scaleX: clamp(scaleX, 0.72, 1.32),
      scaleY: clamp(scaleY, 0.72, 1.32),
      isAirborne: jumpY > 4,
    };
  }

  getCameraShakeOffset(): Vec2 {
    if (this.shakeTimer <= 0) return { x: 0, y: 0 };
    const mag = Math.min(1, this.shakeTimer / 0.24) * this.shakeStrength;
    return {
      x: Math.sin(this.elapsedTotal * 72) * mag,
      y: Math.cos(this.elapsedTotal * 65) * mag * 0.65,
    };
  }

  private nextRand(): number {
    this.seq = (this.seq * 1664525 + 1013904223) >>> 0;
    return (this.seq & 0xffffff) / 0x1000000;
  }

  private pushCapped<T>(arr: T[], item: T, cap: number): void {
    if (arr.length >= cap) {
      arr.shift();
    }
    arr.push(item);
  }

  spawnImpactBurst(pos: Vec2, color: string, shape: ParticleShape = 'spark', count = 9): void {
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + this.nextRand() * 0.5;
      const spd = 45 + this.nextRand() * 115;
      this.pushCapped(
        this.particles,
        {
          x: pos.x,
          y: pos.y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 20,
          gravity: shape === 'shard' ? 240 : shape === 'smoke' ? -15 : 60,
          size: 2.5 + this.nextRand() * 3.5,
          shape,
          color,
          rotation: this.nextRand() * Math.PI * 2,
          vRot: (this.nextRand() - 0.5) * 14,
          life: 0,
          maxLife: 0.28 + this.nextRand() * 0.24,
        },
        MAX_PARTICLES,
      );
    }
  }

  spawnRisingMotes(pos: Vec2, color: string, count = 8): void {
    for (let i = 0; i < count; i++) {
      this.pushCapped(
        this.particles,
        {
          x: pos.x + (this.nextRand() - 0.5) * 34,
          y: pos.y + 12 + (this.nextRand() - 0.5) * 14,
          vx: (this.nextRand() - 0.5) * 16,
          vy: -36 - this.nextRand() * 36,
          gravity: -12,
          size: 2.6 + this.nextRand() * 2.5,
          shape: 'mote',
          color,
          rotation: 0,
          vRot: 0,
          life: 0,
          maxLife: 0.55 + this.nextRand() * 0.35,
        },
        MAX_PARTICLES,
      );
    }
  }

  spawnFloater(pos: Vec2, text: string, kind: FloatingCalloutKind, color: string, scale = 1): void {
    this.pushCapped(
      this.floaters,
      {
        x: pos.x + (this.nextRand() - 0.5) * 18,
        y: pos.y - 32,
        text,
        kind,
        color,
        life: 0,
        maxLife: kind === 'crit' || kind === 'break' || kind === 'resurrect' ? 0.96 : 0.78,
        scale,
      },
      MAX_FLOATERS,
    );
  }

  private triggerSkillPreset(
    preset: SkillVfxPreset,
    ev: CombatEvent,
    src: CombatUnit,
    srcPos: Vec2,
    facing: 1 | -1,
    targetUnits: readonly CombatUnit[],
    targetPositions: readonly Vec2[],
    primaryTgtPos: Vec2,
    arenaSize: Vec2,
    byUid: ReadonlyMap<string, CombatUnit>,
    getUnitPos: (u: CombatUnit) => Vec2,
  ): void {
    const w = arenaSize.x;
    const h = arenaSize.y;
    const srcImp = this.ensureImpulse(src.uid);

    if (preset.shake) {
      this.shakeTimer = 0.24;
      this.shakeStrength = 5.5;
    }

    const animKind: HeroAnimKind = preset.animKind ?? 'spell_channel';
    const avgTargetPos: Vec2 =
      targetPositions.length > 0
        ? {
            x: targetPositions.reduce((s, p) => s + p.x, 0) / targetPositions.length,
            y: targetPositions.reduce((s, p) => s + p.y, 0) / targetPositions.length,
          }
        : primaryTgtPos;
    const isArenaZone =
      preset.zoneKind === 'chronosphere' ||
      preset.zoneKind === 'arena_of_blood' ||
      preset.zoneKind === 'black_hole';
    const leapLandPos: Vec2 = isArenaZone
      ? { x: src.team === 'player' ? w * 0.66 : w * 0.34, y: h * 0.54 }
      : avgTargetPos;

    if (animKind === 'omnislash_chain') {
      this.startHeroAnim(src, 'omnislash_chain', srcPos, primaryTgtPos, preset.color, [
        ...targetPositions,
      ]);
    } else if (animKind === 'leap_slam') {
      this.startHeroAnim(src, 'leap_slam', srcPos, leapLandPos, preset.color);
    } else if (preset.id === 'time_walk') {
      this.startHeroAnim(
        src,
        'blink_strike',
        srcPos,
        { x: srcPos.x + facing * 64, y: srcPos.y },
        preset.color,
      );
    } else {
      this.startHeroAnim(src, animKind, srcPos, primaryTgtPos, preset.color);
    }

    switch (preset.delivery) {
      case 'spin': {
        srcImp.spinTimer = 0.6;
        const spinCenter = animKind === 'spin_advance' ? { x: srcPos.x + (primaryTgtPos.x - srcPos.x) * 0.5, y: srcPos.y + (primaryTgtPos.y - srcPos.y) * 0.5 } : srcPos;
        this.pushCapped(
          this.slashes,
          {
            id: ++this.seq,
            x: spinCenter.x,
            y: spinCenter.y,
            facing,
            kind: preset.slashKind ?? 'spin_helix',
            color: preset.color,
            glow: preset.accent,
            radius: 48,
            elapsed: 0,
            duration: preset.duration ?? 0.56,
            delaySec: 0.1,
          },
          MAX_SLASHES,
        );
        this.spawnImpactBurst(spinCenter, preset.accent, 'spark', 12);
        break;
      }

      case 'slash': {
        srcImp.dashX = clamp((primaryTgtPos.x - srcPos.x) * 0.42, -56, 56);
        srcImp.dashY = clamp((primaryTgtPos.y - srcPos.y) * 0.26, -30, 30);
        this.pushCapped(
          this.slashes,
          {
            id: ++this.seq,
            x: primaryTgtPos.x,
            y: primaryTgtPos.y,
            facing,
            kind: preset.slashKind ?? 'great_axe',
            color: preset.color,
            glow: preset.accent,
            radius: preset.shake ? 46 : 36,
            elapsed: 0,
            duration: preset.duration ?? 0.42,
            delaySec: animKind === 'leap_slam' ? 0.18 : 0.12,
          },
          MAX_SLASHES,
        );
        if (preset.id === 'anchor_smash') {
          this.pushCapped(
            this.zones,
            {
              id: ++this.seq,
              x: srcPos.x + (primaryTgtPos.x - srcPos.x) * 0.55,
              y: srcPos.y + 8,
              rx: 74,
              ry: 38,
              kind: 'shockwave',
              color: preset.color,
              accent: preset.accent,
              elapsed: 0,
              duration: 0.62,
              delaySec: 0.12,
              team: src.team,
              targets: [...targetPositions],
            },
            MAX_ZONES,
          );
        }
        this.spawnImpactBurst(primaryTgtPos, preset.accent, 'spark', 10);
        break;
      }

      case 'projectile':
      case 'multi_projectile': {
        const list =
          preset.delivery === 'multi_projectile' && targetUnits.length > 0
            ? targetUnits
            : targetUnits.slice(0, 1);
        const count =
          preset.id === 'mana_bolt' && list.length === 1
            ? 2
            : list.length;
        for (let i = 0; i < count; i++) {
          const tu = list[i % list.length]!;
          const tp = targetPositions[i % targetPositions.length] ?? primaryTgtPos;
          const fanOffset = count > 1 ? (i - (count - 1) * 0.5) * 10 : 0;
          this.pushCapped(
            this.projectiles,
            {
              id: ++this.seq,
              kind: preset.projectileKind ?? 'bolt',
              start: { x: srcPos.x + facing * 10, y: srcPos.y - 10 },
              target: { ...tp },
              targetUid: tu.uid,
              homing: true,
              arcHeight: (preset.arcHeight ?? 24) + fanOffset,
              color: preset.color,
              glow: preset.accent,
              radius: preset.projectileKind === 'boulder' ? 9 : 6.5,
              elapsed: 0,
              duration: preset.duration ?? 0.32,
              delaySec: i * 0.055,
              trail: [{ x: srcPos.x + facing * 10, y: srcPos.y - 10 }],
              isSkill: true,
            },
            MAX_PROJECTILES,
          );
        }
        break;
      }

      case 'bounce_cask': {
        let prevPos = { x: srcPos.x + facing * 10, y: srcPos.y - 12 };
        for (let i = 0; i < targetUnits.length; i++) {
          const tu = targetUnits[i]!;
          const tp = targetPositions[i] ?? primaryTgtPos;
          this.pushCapped(
            this.projectiles,
            {
              id: ++this.seq,
              kind: 'cask',
              start: { ...prevPos },
              target: { ...tp },
              targetUid: tu.uid,
              homing: true,
              arcHeight: 54,
              color: preset.color,
              glow: preset.accent,
              radius: 8,
              elapsed: 0,
              duration: 0.3,
              delaySec: i * 0.16,
              trail: [{ ...prevPos }],
              isSkill: true,
            },
            MAX_PROJECTILES,
          );
          prevPos = { ...tp };
        }
        break;
      }

      case 'glaive_bounce': {
        const bounceFrom = ev.bounceFromUid ? byUid.get(ev.bounceFromUid) : undefined;
        const startPos = bounceFrom ? getUnitPos(bounceFrom) : srcPos;
        const tu = targetUnits[0];
        this.pushCapped(
          this.projectiles,
          {
            id: ++this.seq,
            kind: 'glaive',
            start: { ...startPos },
            target: { ...primaryTgtPos },
            targetUid: tu?.uid,
            homing: true,
            arcHeight: 24,
            color: preset.color,
            glow: preset.accent,
            radius: 8,
            elapsed: 0,
            duration: 0.28,
            trail: [{ ...startPos }],
            isSkill: true,
          },
          MAX_PROJECTILES,
        );
        break;
      }

      case 'death_ward': {
        const wardPos = { x: srcPos.x + facing * 28, y: srcPos.y - 4 };
        this.pushCapped(
          this.zones,
          {
            id: ++this.seq,
            x: wardPos.x,
            y: wardPos.y,
            rx: 26,
            ry: 14,
            kind: 'death_ward_totem',
            color: preset.color,
            accent: preset.accent,
            elapsed: 0,
            duration: 0.85,
            team: src.team,
            targets: [...targetPositions],
          },
          MAX_ZONES,
        );
        for (let i = 0; i < Math.max(1, targetUnits.length); i++) {
          const tu = targetUnits[i];
          const tp = targetPositions[i] ?? primaryTgtPos;
          this.pushCapped(
            this.projectiles,
            {
              id: ++this.seq,
              kind: 'bolt',
              start: { x: wardPos.x, y: wardPos.y - 18 },
              target: { ...tp },
              targetUid: tu?.uid,
              homing: true,
              arcHeight: 16,
              color: preset.color,
              glow: preset.accent,
              radius: 6,
              elapsed: 0,
              duration: 0.24,
              delaySec: i * 0.09,
              trail: [{ x: wardPos.x, y: wardPos.y - 18 }],
              isSkill: true,
            },
            MAX_PROJECTILES,
          );
        }
        break;
      }

      case 'march_machines': {
        const laneX = src.team === 'player' ? w * 0.64 : w * 0.36;
        this.pushCapped(
          this.zones,
          {
            id: ++this.seq,
            x: laneX,
            y: h * 0.54,
            rx: w * 0.22,
            ry: h * 0.26,
            kind: 'march_lane',
            color: preset.color,
            accent: preset.accent,
            elapsed: 0,
            duration: 0.9,
            team: src.team,
            targets: [...targetPositions],
          },
          MAX_ZONES,
        );
        const count = Math.max(4, targetPositions.length + 2);
        for (let i = 0; i < count; i++) {
          const tp = targetPositions[i % Math.max(1, targetPositions.length)] ?? primaryTgtPos;
          const tu = targetUnits[i % Math.max(1, targetUnits.length)];
          const startY = h * (0.28 + ((i % 4) * 0.16));
          this.pushCapped(
            this.projectiles,
            {
              id: ++this.seq,
              kind: 'clockwork_bot',
              start: { x: srcPos.x + facing * 14, y: startY },
              target: { ...tp },
              targetUid: tu?.uid,
              homing: true,
              arcHeight: 8,
              color: preset.color,
              glow: preset.accent,
              radius: 6.5,
              elapsed: 0,
              duration: 0.42,
              delaySec: i * 0.06,
              trail: [{ x: srcPos.x + facing * 14, y: startY }],
              isSkill: true,
            },
            MAX_PROJECTILES,
          );
        }
        break;
      }

      case 'chaos_meteor': {
        this.pushCapped(
          this.projectiles,
          {
            id: ++this.seq,
            kind: 'meteor',
            start: { x: primaryTgtPos.x - facing * 90, y: 12 },
            target: { ...primaryTgtPos },
            targetUid: targetUnits[0]?.uid,
            homing: false,
            arcHeight: 28,
            color: preset.color,
            glow: preset.accent,
            radius: 13,
            elapsed: 0,
            duration: 0.42,
            trail: [{ x: primaryTgtPos.x - facing * 90, y: 12 }],
            isSkill: true,
          },
          MAX_PROJECTILES,
        );
        this.pushCapped(
          this.zones,
          {
            id: ++this.seq,
            x: primaryTgtPos.x,
            y: primaryTgtPos.y,
            rx: 82,
            ry: 50,
            kind: 'flame_ring',
            color: preset.color,
            accent: preset.accent,
            elapsed: 0,
            duration: 1.05,
            delaySec: 0.28,
            team: src.team,
            targets: [...targetPositions],
          },
          MAX_ZONES,
        );
        break;
      }

      case 'assassinate': {
        this.pushCapped(
          this.zones,
          {
            id: ++this.seq,
            x: primaryTgtPos.x,
            y: primaryTgtPos.y,
            rx: 28,
            ry: 28,
            kind: 'malefice_crush',
            color: '#EF4444',
            accent: '#FEF08A',
            elapsed: 0,
            duration: 0.36,
            team: src.team,
            targets: [primaryTgtPos],
          },
          MAX_ZONES,
        );
        this.pushCapped(
          this.projectiles,
          {
            id: ++this.seq,
            kind: 'tracer_round',
            start: { x: srcPos.x + facing * 14, y: srcPos.y - 8 },
            target: { ...primaryTgtPos },
            targetUid: targetUnits[0]?.uid,
            homing: true,
            arcHeight: 0,
            color: preset.color,
            glow: preset.accent,
            radius: 5,
            elapsed: 0,
            duration: 0.18,
            trail: [{ x: srcPos.x + facing * 14, y: srcPos.y - 8 }],
            isSkill: true,
          },
          MAX_PROJECTILES,
        );
        break;
      }

      case 'beam_targets': {
        for (let i = 0; i < targetPositions.length; i++) {
          const tp = targetPositions[i]!;
          const tu = targetUnits[i];
          this.pushCapped(
            this.beams,
            {
              id: ++this.seq,
              from: { x: srcPos.x, y: srcPos.y - 8 },
              to: { x: tp.x, y: tp.y - 6 },
              kind: preset.beamKind ?? 'laser_beam',
              color: preset.color,
              coreColor: preset.accent,
              width: preset.id === 'laguna_blade' ? 7 : 4.5,
              elapsed: 0,
              duration: preset.duration ?? 0.48,
              seed: this.seq,
            },
            MAX_BEAMS,
          );
          if (tu && tu.team !== src.team) {
            const tgtImp = this.ensureImpulse(tu.uid);
            tgtImp.hitFlash = 1.0;
            tgtImp.recoilX = facing * 14;
            tgtImp.hitSquash = 0.22;
            tgtImp.hitStopSec = 0.09;
          }
          this.spawnImpactBurst(tp, preset.accent, 'spark', 12);
        }
        break;
      }

      case 'sky_pillars': {
        for (let i = 0; i < targetPositions.length; i++) {
          const tp = targetPositions[i]!;
          this.pushCapped(
            this.beams,
            {
              id: ++this.seq,
              from: { x: tp.x, y: 0 },
              to: { x: tp.x, y: tp.y + 8 },
              kind: preset.beamKind ?? 'lucent_beam',
              color: preset.color,
              coreColor: preset.accent,
              width: preset.beamKind === 'sun_strike_pillar' ? 20 : 12,
              elapsed: 0,
              duration: preset.duration ?? 0.56,
              delaySec: i * 0.06,
              seed: this.seq,
            },
            MAX_BEAMS,
          );
          if (preset.id === 'purification') {
            this.pushCapped(
              this.zones,
              {
                id: ++this.seq,
                x: tp.x,
                y: tp.y + 6,
                rx: 54,
                ry: 28,
                kind: 'shockwave',
                color: preset.color,
                accent: preset.accent,
                elapsed: 0,
                duration: 0.55,
                delaySec: i * 0.06,
                team: src.team,
                targets: [tp],
              },
              MAX_ZONES,
            );
          }
          this.spawnImpactBurst(tp, preset.color, 'spark', 8);
        }
        break;
      }

      case 'omnislash': {
        srcImp.ghostTimer = 0.85;
        let prev = { ...srcPos };
        for (let i = 0; i < targetPositions.length; i++) {
          const tp = targetPositions[i]!;
          const dly = i * 0.085;
          this.pushCapped(
            this.beams,
            {
              id: ++this.seq,
              from: prev,
              to: tp,
              kind: 'omnislash_streak',
              color: preset.color,
              coreColor: preset.accent,
              width: 4.5,
              elapsed: 0,
              duration: 0.45,
              delaySec: dly,
              seed: this.seq,
            },
            MAX_BEAMS,
          );
          this.pushCapped(
            this.slashes,
            {
              id: ++this.seq,
              x: tp.x,
              y: tp.y,
              facing,
              kind: 'katana',
              color: preset.color,
              glow: preset.accent,
              radius: 36,
              elapsed: 0,
              duration: 0.34,
              delaySec: dly,
            },
            MAX_SLASHES,
          );
          prev = { ...tp };
        }
        break;
      }

      case 'shadow_blink': {
        srcImp.ghostTimer = 0.45;
        this.pushCapped(
          this.beams,
          {
            id: ++this.seq,
            from: { ...srcPos },
            to: { ...primaryTgtPos },
            kind: 'shadow_blink',
            color: preset.color,
            coreColor: preset.accent,
            width: 6,
            elapsed: 0,
            duration: 0.38,
            seed: this.seq,
          },
          MAX_BEAMS,
        );
        this.pushCapped(
          this.slashes,
          {
            id: ++this.seq,
            x: primaryTgtPos.x,
            y: primaryTgtPos.y,
            facing,
            kind: 'twin_blades',
            color: preset.color,
            glow: preset.accent,
            radius: 38,
            elapsed: 0,
            duration: 0.36,
          },
          MAX_SLASHES,
        );
        break;
      }

      case 'time_walk': {
        srcImp.ghostTimer = 0.45;
        this.pushCapped(
          this.beams,
          {
            id: ++this.seq,
            from: { ...srcPos },
            to: { x: srcPos.x + facing * 64, y: srcPos.y },
            kind: 'time_walk_streak',
            color: preset.color,
            coreColor: preset.accent,
            width: 8,
            elapsed: 0,
            duration: 0.44,
            seed: this.seq,
          },
          MAX_BEAMS,
        );
        this.spawnRisingMotes({ x: srcPos.x + facing * 36, y: srcPos.y }, '#6EE7B7', 10);
        break;
      }

      case 'heal_aura':
      case 'shield_shell': {
        const cx = targetPositions[0]?.x ?? srcPos.x;
        const cy = targetPositions[0]?.y ?? srcPos.y;
        this.pushCapped(
          this.zones,
          {
            id: ++this.seq,
            x: cx,
            y: cy,
            rx: 46,
            ry: 22,
            kind: preset.zoneKind ?? 'healing_aura',
            color: preset.color,
            accent: preset.accent,
            elapsed: 0,
            duration: preset.duration ?? 0.95,
            team: src.team,
            targets: [...targetPositions],
          },
          MAX_ZONES,
        );
        for (const tp of targetPositions) {
          this.spawnRisingMotes(tp, preset.accent, 7);
        }
        if (preset.callout) {
          this.spawnFloater(
            { x: cx, y: cy },
            preset.callout,
            preset.id === 'shallow_grave' ? 'save' : 'buff',
            preset.accent,
            1.1,
          );
        }
        break;
      }

      case 'shield_pop': {
        this.pushCapped(
          this.zones,
          {
            id: ++this.seq,
            x: primaryTgtPos.x,
            y: primaryTgtPos.y,
            rx: 56,
            ry: 32,
            kind: 'shockwave',
            color: preset.color,
            accent: preset.accent,
            elapsed: 0,
            duration: 0.55,
            team: src.team,
            targets: [...targetPositions],
          },
          MAX_ZONES,
        );
        this.spawnImpactBurst(primaryTgtPos, preset.accent, 'shard', 14);
        break;
      }

      case 'buff_aura': {
        for (const tp of targetPositions.length > 0 ? targetPositions : [srcPos]) {
          this.spawnRisingMotes(tp, preset.accent, 7);
        }
        if (preset.callout) {
          this.spawnFloater(srcPos, preset.callout, 'buff', preset.accent, 1.08);
        }
        break;
      }

      case 'multicast': {
        this.spawnFloater(srcPos, `MULTICAST x${ev.multicastCount ?? 2}!`, 'multicast', '#FDE047', 1.25);
        this.spawnRisingMotes(srcPos, '#F59E0B', 10);
        break;
      }

      case 'rearm': {
        this.pushCapped(
          this.zones,
          {
            id: ++this.seq,
            x: srcPos.x,
            y: srcPos.y,
            rx: 42,
            ry: 42,
            kind: 'rearm_gears',
            color: preset.color,
            accent: preset.accent,
            elapsed: 0,
            duration: preset.duration ?? 0.72,
            team: src.team,
            targets: [srcPos],
          },
          MAX_ZONES,
        );
        this.spawnRisingMotes(srcPos, '#7DD3FC', 10);
        this.spawnFloater(srcPos, `REARM +${ev.amount ?? 38}`, 'buff', '#7DD3FC', 1.1);
        break;
      }

      case 'reincarnation': {
        this.pushCapped(
          this.beams,
          {
            id: ++this.seq,
            from: { x: srcPos.x, y: 0 },
            to: { x: srcPos.x, y: srcPos.y + 8 },
            kind: 'reincarnation_pillar',
            color: preset.color,
            coreColor: preset.accent,
            width: 24,
            elapsed: 0,
            duration: 0.9,
            seed: this.seq,
          },
          MAX_BEAMS,
        );
        this.pushCapped(
          this.zones,
          {
            id: ++this.seq,
            x: srcPos.x,
            y: srcPos.y + 8,
            rx: w * 0.28,
            ry: h * 0.26,
            kind: 'resurrect_nova',
            color: preset.color,
            accent: preset.accent,
            elapsed: 0,
            duration: preset.duration ?? 1.15,
            team: src.team,
            targets: [...targetPositions],
          },
          MAX_ZONES,
        );
        this.spawnRisingMotes(srcPos, '#6EE7B7', 18);
        break;
      }

      case 'reflect': {
        this.pushCapped(
          this.zones,
          {
            id: ++this.seq,
            x: srcPos.x,
            y: srcPos.y,
            rx: 34,
            ry: 22,
            kind: 'retaliate_thorns',
            color: preset.color,
            accent: preset.accent,
            elapsed: 0,
            duration: 0.45,
            team: src.team,
            targets: [primaryTgtPos],
          },
          MAX_ZONES,
        );
        this.spawnImpactBurst(primaryTgtPos, preset.accent, 'shard', 6);
        break;
      }

      case 'zone':
      default: {
        const zKind = preset.zoneKind ?? 'shockwave';
        const isTeamCentered =
          zKind === 'stampede_rush' ||
          zKind === 'guardian_sanctuary' ||
          zKind === 'healing_aura' ||
          zKind === 'death_pulse' ||
          zKind === 'heartstopper_pulse';
        const isLeapSlamZone =
          animKind === 'leap_slam' &&
          (zKind === 'shockwave' ||
            zKind === 'ravage_fissure' ||
            zKind === 'chronosphere' ||
            zKind === 'arena_of_blood' ||
            zKind === 'black_hole');
        const cx = isArenaZone
          ? src.team === 'player'
            ? w * 0.68
            : w * 0.32
          : isLeapSlamZone
            ? leapLandPos.x
            : isTeamCentered
              ? srcPos.x
              : primaryTgtPos.x;
        const cy = isArenaZone
          ? h * 0.54
          : isLeapSlamZone
            ? leapLandPos.y + 6
            : isTeamCentered
              ? srcPos.y + 4
              : primaryTgtPos.y;
        const rx =
          zKind === 'chronosphere'
            ? Math.min(w, h) * 0.34
            : zKind === 'black_hole' || zKind === 'ravage_fissure'
              ? w * 0.28
              : zKind === 'arena_of_blood'
                ? w * 0.24
                : 72;
        const ry =
          zKind === 'chronosphere'
            ? Math.min(w, h) * 0.34
            : zKind === 'black_hole' || zKind === 'ravage_fissure' || zKind === 'arena_of_blood'
              ? h * 0.26
              : 44;

        this.pushCapped(
          this.zones,
          {
            id: ++this.seq,
            x: cx,
            y: cy,
            rx,
            ry,
            kind: zKind,
            color: preset.color,
            accent: preset.accent,
            elapsed: 0,
            duration: ev.durationSec ?? preset.duration ?? 0.9,
            delaySec: animKind === 'leap_slam' ? 0.16 : 0,
            team: src.team,
            targets: [...targetPositions],
          },
          MAX_ZONES,
        );

        if (zKind === 'shallow_grave_halo') {
          this.pushCapped(
            this.beams,
            {
              id: ++this.seq,
              from: { x: cx, y: 0 },
              to: { x: cx, y: cy + 8 },
              kind: 'reincarnation_pillar',
              color: '#EC4899',
              coreColor: '#FFF1F2',
              width: 14,
              elapsed: 0,
              duration: 0.72,
              seed: this.seq,
            },
            MAX_BEAMS,
          );
        } else if (zKind === 'death_pulse' && targetUnits[0]?.team !== src.team) {
          for (let i = 0; i < targetUnits.length; i++) {
            const tu = targetUnits[i]!;
            const tp = targetPositions[i] ?? primaryTgtPos;
            this.pushCapped(
              this.projectiles,
              {
                id: ++this.seq,
                kind: 'skull',
                start: { x: srcPos.x + facing * 8, y: srcPos.y - 8 },
                target: { ...tp },
                targetUid: tu.uid,
                homing: true,
                arcHeight: 24,
                color: preset.color,
                glow: preset.accent,
                radius: 6.5,
                elapsed: 0,
                duration: 0.34,
                delaySec: i * 0.04,
                trail: [{ x: srcPos.x + facing * 8, y: srcPos.y - 8 }],
                isSkill: true,
              },
              MAX_PROJECTILES,
            );
          }
        }

        const shape: ParticleShape =
          zKind === 'frost_nova' || zKind === 'ice_path' || zKind === 'gust_wave'
            ? 'ice'
            : zKind === 'black_hole'
              ? 'smoke'
              : 'spark';
        for (const tp of targetPositions) {
          this.spawnImpactBurst(tp, preset.accent, shape, 6);
        }
        if (preset.callout) {
          this.spawnFloater(
            { x: cx, y: cy },
            preset.callout,
            zKind === 'shallow_grave_halo' ? 'save' : 'buff',
            preset.accent,
            1.1,
          );
        }
        break;
      }
    }
  }

  ingestEvents(
    events: readonly CombatEvent[],
    units: readonly CombatUnit[],
    unitMap: ReadonlyMap<string, UnitDef>,
    getUnitPos: (u: CombatUnit) => Vec2,
    arenaSize: Vec2,
  ): void {
    const byUid = new Map(units.map((u) => [u.uid, u]));

    for (const ev of events) {
      const src = byUid.get(ev.sourceUid);
      if (!src) continue;
      const srcDef = unitMap.get(src.unitId);
      const srcPos = getUnitPos(src);
      const srcImp = this.ensureImpulse(src.uid);
      const facing: 1 | -1 = src.team === 'player' ? 1 : -1;

      const targetUids =
        ev.targetUids && ev.targetUids.length > 0
          ? ev.targetUids
          : ev.targetUid
            ? [ev.targetUid]
            : [];
      const targetUnits = targetUids
        .map((id) => byUid.get(id))
        .filter((u): u is CombatUnit => Boolean(u));
      const targetPositions = targetUnits.map((u) => getUnitPos(u));
      const primaryTgt = targetUnits[0];
      const primaryTgtPos = targetPositions[0] ?? { x: srcPos.x + facing * 64, y: srcPos.y };

      // 1. Skill & Signature Proc Preset Dispatch
      if (
        ev.vfxId &&
        (ev.kind === 'skill' || ev.kind === 'proc' || ev.kind === 'revive' || ev.kind === 'break')
      ) {
        if (ev.label && (ev.kind === 'skill' || ev.kind === 'revive')) {
          srcImp.castLabel = ev.label;
          srcImp.castLabelTimer = 1.25;
        }
        const preset = SKILL_VFX_PRESETS[ev.vfxId];
        if (preset) {
          const isEnemyChainDash =
            ev.vfxId === 'shadow_wave' && ev.targetTeam && ev.targetTeam !== src.team;
          const shouldTrigger =
            ev.amount === undefined ||
            ev.kind === 'revive' ||
            ev.kind === 'break' ||
            STANDALONE_PROC_WITH_AMOUNT.has(ev.vfxId) ||
            Boolean(isEnemyChainDash);
          if (shouldTrigger) {
            this.triggerSkillPreset(
              preset,
              ev,
              src,
              srcPos,
              facing,
              targetUnits,
              targetPositions,
              primaryTgtPos,
              arenaSize,
              byUid,
              getUnitPos,
            );
          }
        }
      }

      // 2. Basic Attacks -> Unit-specific Melee Charge/Slash OR Ranged Shoot + Curved Projectile
      if (ev.kind === 'attack' && primaryTgt) {
        const atkPreset = UNIT_BASIC_ATTACK_VFX[src.unitId] ?? {
          mode: src.range,
          color: srcDef?.visual.primary ?? '#38BDF8',
          glow: srcDef?.visual.glow ?? '#BAE6FD',
        };
        if (src.range === 'melee' || atkPreset.mode === 'melee') {
          this.startHeroAnim(src, 'melee_charge', srcPos, primaryTgtPos, atkPreset.color);
          srcImp.dashX = clamp((primaryTgtPos.x - srcPos.x) * 0.36, -54, 54);
          srcImp.dashY = clamp((primaryTgtPos.y - srcPos.y) * 0.24, -28, 28);
          this.pushCapped(
            this.slashes,
            {
              id: ++this.seq,
              x: primaryTgtPos.x,
              y: primaryTgtPos.y,
              facing,
              kind:
                ev.vfxId === 'mortal_strike'
                  ? 'scythe_cleave'
                  : ev.isCrit && src.unitId === 'phantom_assassin'
                    ? 'x_crit'
                    : (atkPreset.slashKind ?? 'shield_bash'),
              color: atkPreset.color,
              glow: ev.isCrit ? '#FDE047' : atkPreset.glow,
              radius: ev.vfxId === 'mortal_strike' ? 38 : ev.isCrit ? 34 : 26,
              elapsed: 0,
              duration: ev.isCrit ? 0.32 : 0.24,
              delaySec: 0.11,
            },
            MAX_SLASHES,
          );
          const tgtImp = this.ensureImpulse(primaryTgt.uid);
          tgtImp.recoilX = facing * (ev.isCrit ? 12 : 7);
          tgtImp.hitFlash = 0.82;
          tgtImp.hitSquash = ev.isCrit ? 0.22 : 0.12;
          if (ev.isCrit) {
            tgtImp.hitStopSec = 0.08;
            srcImp.hitStopSec = 0.06;
          }
          this.spawnImpactBurst(
            primaryTgtPos,
            ev.isCrit ? '#FDE047' : atkPreset.glow,
            atkPreset.impactShape ?? 'spark',
            ev.isCrit ? 11 : 6,
          );
        } else {
          this.startHeroAnim(src, 'ranged_shoot', srcPos, primaryTgtPos, atkPreset.color);
          let color = atkPreset.color;
          let glow = atkPreset.glow;
          if (src.unitId === 'jakiro') {
            const isFire = this.seq % 2 === 0;
            color = isFire ? '#F97316' : '#38BDF8';
            glow = isFire ? '#FEF08A' : '#E0F2FE';
          } else if (src.unitId === 'invoker') {
            const mode = this.seq % 3;
            color = mode === 0 ? '#38BDF8' : mode === 1 ? '#A855F7' : '#F97316';
            glow = '#FFFBEB';
          }
          const isMarksmanship = ev.vfxId === 'marksmanship';
          if (isMarksmanship) {
            color = '#7DD3FC';
            glow = '#FFFFFF';
          }
          this.pushCapped(
            this.projectiles,
            {
              id: ++this.seq,
              kind: atkPreset.projectileKind ?? 'bolt',
              start: { x: srcPos.x + facing * 12, y: srcPos.y - 10 },
              target: { ...primaryTgtPos },
              targetUid: primaryTgt.uid,
              homing: true,
              arcHeight: atkPreset.arcHeight ?? 20,
              color,
              glow,
              radius: atkPreset.radius ?? 5.5,
              elapsed: 0,
              duration: atkPreset.duration ?? 0.3,
              trail: [{ x: srcPos.x + facing * 12, y: srcPos.y - 10 }],
              isSkill: false,
            },
            MAX_PROJECTILES,
          );
          if (isMarksmanship) {
            this.spawnFloater(primaryTgtPos, 'PIERCE!', 'crit', '#7DD3FC', 1.05);
          }
        }
      }

      // 3. CC, Taunt, Break, Block, Debuff, Heal, Shield, Revive & Floating Combat Numbers
      if (ev.kind === 'taunt' && primaryTgt) {
        this.pushCapped(
          this.taunts,
          {
            id: ++this.seq,
            fromUid: src.uid,
            toUid: primaryTgt.uid,
            from: { ...srcPos },
            to: { ...primaryTgtPos },
            elapsed: 0,
            duration: Math.min(2.0, ev.durationSec ?? 1.4),
          },
          MAX_TAUNTS,
        );
        this.spawnFloater(primaryTgtPos, 'TAUNT!', 'taunt', '#FB7185', 1.08);
      } else if (ev.kind === 'break' && primaryTgt) {
        this.spawnImpactBurst(primaryTgtPos, '#38BDF8', 'shard', 12);
        this.spawnFloater(primaryTgtPos, 'SHIELD BREAK!', 'break', '#38BDF8', 1.15);
      } else if (ev.kind === 'block' && primaryTgt) {
        this.spawnFloater(primaryTgtPos, 'BLOCK', 'block', '#93C5FD', 0.95);
      } else if (ev.kind === 'debuff' && primaryTgt) {
        const tgtImp = this.ensureImpulse(primaryTgt.uid);
        tgtImp.debuffTintTimer = 1.4;
        if (ev.debuffStat === 'defPct') {
          tgtImp.debuffTintKind = 'armor';
          this.spawnImpactBurst(primaryTgtPos, '#FB7185', 'shard', 8);
          this.spawnFloater(primaryTgtPos, 'ARMOR BREAK', 'break', '#FB7185', 1.0);
        } else if (ev.debuffStat === 'spdPct') {
          tgtImp.debuffTintKind = 'slow';
          this.spawnImpactBurst(primaryTgtPos, '#7DD3FC', 'ice', 6);
          this.spawnFloater(primaryTgtPos, 'SLOW', 'debuff', '#7DD3FC', 0.94);
        } else {
          tgtImp.debuffTintKind = 'void';
          this.spawnFloater(primaryTgtPos, ev.label ?? 'WEAKEN', 'debuff', '#C084FC', 0.94);
        }
      } else if (ev.kind === 'heal' && primaryTgt && ev.amount) {
        this.spawnRisingMotes(primaryTgtPos, '#34D399', 8);
        this.spawnFloater(primaryTgtPos, `+${ev.amount}`, 'heal', '#34D399', 1.0);
      } else if (ev.kind === 'shield' && primaryTgt && ev.amount) {
        this.spawnRisingMotes(primaryTgtPos, '#38BDF8', 6);
        this.spawnFloater(primaryTgtPos, `SHIELD +${ev.amount}`, 'shield', '#38BDF8', 0.96);
      } else if (ev.kind === 'revive' && primaryTgt && ev.amount) {
        this.spawnRisingMotes(primaryTgtPos, '#6EE7B7', 16);
        this.spawnFloater(primaryTgtPos, `RESURRECT +${ev.amount}`, 'resurrect', '#6EE7B7', 1.24);
      } else if (ev.kind === 'stun' && primaryTgt && ev.amount) {
        const isChrono = ev.label === 'CHRONO FREEZE';
        this.spawnImpactBurst(
          primaryTgtPos,
          isChrono ? '#E9D5FF' : '#FDE047',
          isChrono ? 'ice' : 'spark',
          7,
        );
        this.spawnFloater(
          primaryTgtPos,
          isChrono
            ? `CHRONO ${ev.amount.toFixed(1)}s`
            : `${ev.label === 'HEADSHOT' || ev.label === 'TIME LOCK' ? ev.label : 'STUN'} ${ev.amount.toFixed(1)}s`,
          isChrono ? 'chrono' : 'stun',
          isChrono ? '#E9D5FF' : '#FDE047',
          1.05,
        );
      } else if (ev.kind === 'miss' && primaryTgt) {
        if (ev.vfxId === 'blur') {
          const tgtImp = this.ensureImpulse(primaryTgt.uid);
          tgtImp.ghostTimer = 0.4;
          this.spawnImpactBurst(primaryTgtPos, '#14B8A6', 'smoke', 7);
        }
        this.spawnFloater(
          primaryTgtPos,
          ev.label === 'Invulnerable' ? 'INVULN' : 'DODGE',
          'miss',
          ev.label === 'Invulnerable' ? '#FDE047' : '#CBD5E1',
          0.95,
        );
      } else if ((ev.kind === 'attack' || ev.kind === 'skill' || ev.kind === 'proc') && ev.amount && primaryTgt) {
        if (ev.vfxId !== 'rearm') {
          const tgtImp = this.ensureImpulse(primaryTgt.uid);
          tgtImp.hitFlash = 0.7;
          this.spawnFloater(
            primaryTgtPos,
            `-${ev.amount}${ev.isCrit ? ' CRIT!' : ''}`,
            ev.isCrit ? 'crit' : 'dmg',
            ev.isCrit ? '#FBBF24' : '#F8FAFC',
            ev.isCrit ? 1.24 : 1.0,
          );
        }
      }
    }
  }

  update(
    dtRealSec: number,
    speedScale = 1,
    getUnitPosByUid?: (uid: string) => Vec2 | undefined,
  ): void {
    const dt = Math.max(0, dtRealSec) * Math.max(0, speedScale);
    if (dt === 0) return;

    this.elapsedTotal += dt;
    if (this.shakeTimer > 0) this.shakeTimer = Math.max(0, this.shakeTimer - dt);

    // Update projectiles with delay support, homing, tapered trail, and arrival explosion
    const activeProj: VfxProjectile[] = [];
    for (const p of this.projectiles) {
      let effDt = dt;
      if (p.delaySec && p.delaySec > 0) {
        if (effDt <= p.delaySec) {
          p.delaySec -= effDt;
          activeProj.push(p);
          continue;
        }
        effDt -= p.delaySec;
        p.delaySec = 0;
      }
      if (p.homing && p.targetUid && getUnitPosByUid) {
        const liveTarget = getUnitPosByUid(p.targetUid);
        if (liveTarget) {
          p.target = { ...liveTarget };
        }
      }
      p.elapsed += effDt;
      const curPos = evalProjectilePos(p);
      p.trail.push(curPos);
      if (p.trail.length > 9) p.trail.shift();

      if (p.elapsed >= p.duration) {
        const impactShape: ParticleShape =
          p.kind === 'frost_arrow' || p.kind === 'ice_shard'
            ? 'ice'
            : p.kind === 'boulder' || p.kind === 'water_wave'
              ? 'shard'
              : 'spark';
        this.spawnImpactBurst(p.target, p.glow, impactShape, p.isSkill ? 10 : 6);
        if (p.targetUid) {
          const tgtImp = this.ensureImpulse(p.targetUid);
          tgtImp.hitFlash = Math.max(tgtImp.hitFlash, 0.8);
          tgtImp.recoilX = (p.target.x >= p.start.x ? 1 : -1) * (p.isSkill ? 12 : 7);
          tgtImp.hitSquash = Math.max(tgtImp.hitSquash, p.isSkill ? 0.18 : 0.11);
        }
      } else {
        activeProj.push(p);
      }
    }
    this.projectiles = activeProj;

    for (const s of this.slashes) {
      let effDt = dt;
      if (s.delaySec && s.delaySec > 0) {
        if (effDt <= s.delaySec) {
          s.delaySec -= effDt;
          continue;
        }
        effDt -= s.delaySec;
        s.delaySec = 0;
      }
      s.elapsed += effDt;
    }
    this.slashes = this.slashes.filter((s) => s.elapsed < s.duration);

    for (const z of this.zones) {
      let effDt = dt;
      if (z.delaySec && z.delaySec > 0) {
        if (effDt <= z.delaySec) {
          z.delaySec -= effDt;
          continue;
        }
        effDt -= z.delaySec;
        z.delaySec = 0;
      }
      z.elapsed += effDt;
    }
    this.zones = this.zones.filter((z) => z.elapsed < z.duration);

    for (const b of this.beams) {
      let effDt = dt;
      if (b.delaySec && b.delaySec > 0) {
        if (effDt <= b.delaySec) {
          b.delaySec -= effDt;
          continue;
        }
        effDt -= b.delaySec;
        b.delaySec = 0;
      }
      b.elapsed += effDt;
    }
    this.beams = this.beams.filter((b) => b.elapsed < b.duration);

    for (const tw of this.taunts) {
      tw.elapsed += dt;
      if (getUnitPosByUid) {
        const f = getUnitPosByUid(tw.fromUid);
        const t = getUnitPosByUid(tw.toUid);
        if (f) tw.from = { ...f };
        if (t) tw.to = { ...t };
      }
    }
    this.taunts = this.taunts.filter((tw) => tw.elapsed < tw.duration);

    for (const pt of this.particles) {
      pt.life += dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vy += pt.gravity * dt;
      pt.rotation += pt.vRot * dt;
    }
    this.particles = this.particles.filter((pt) => pt.life < pt.maxLife);

    for (const f of this.floaters) f.life += dt;
    this.floaters = this.floaters.filter((f) => f.life < f.maxLife);

    for (const a of this.afterimages) a.life += dt;
    this.afterimages = this.afterimages.filter((a) => a.life < a.maxLife);

    for (const [uid, imp] of this.impulses.entries()) {
      imp.dashX *= Math.exp(-dt * 11);
      imp.dashY *= Math.exp(-dt * 11);
      imp.recoilX *= Math.exp(-dt * 12);
      imp.recoilY *= Math.exp(-dt * 12);
      imp.hitFlash *= Math.exp(-dt * 10);
      imp.hitSquash *= Math.exp(-dt * 12);
      if (imp.hitFlash < 0.005) imp.hitFlash = 0;
      if (imp.hitSquash < 0.005) imp.hitSquash = 0;
      if (Math.abs(imp.recoilX) < 0.05) imp.recoilX = 0;
      if (Math.abs(imp.recoilY) < 0.05) imp.recoilY = 0;
      imp.hitStopSec = Math.max(0, imp.hitStopSec - dt);
      imp.spinTimer = Math.max(0, imp.spinTimer - dt);
      imp.ghostTimer = Math.max(0, imp.ghostTimer - dt);
      imp.debuffTintTimer = Math.max(0, imp.debuffTintTimer - dt);
      if (imp.castLabelTimer > 0) {
        imp.castLabelTimer = Math.max(0, imp.castLabelTimer - dt);
        if (imp.castLabelTimer === 0) imp.castLabel = null;
      }
      if (imp.anim) {
        imp.anim.elapsed += dt;
        if (imp.anim.afterimageInterval) {
          imp.anim.afterimageAccum = (imp.anim.afterimageAccum ?? 0) + dt;
          if (imp.anim.afterimageAccum >= imp.anim.afterimageInterval && imp.anim.elapsed < imp.anim.duration) {
            imp.anim.afterimageAccum = 0;
            const pose = this.getUnitPose(uid);
            this.pushCapped(
              this.afterimages,
              {
                unitId: imp.anim.unitId,
                team: imp.anim.team,
                x: imp.anim.origin.x + pose.offsetX,
                y: imp.anim.origin.y + pose.offsetY,
                jumpY: pose.jumpY,
                tiltRad: pose.tiltRad,
                color: imp.anim.color,
                life: 0,
                maxLife: 0.24,
              },
              MAX_AFTERIMAGES,
            );
          }
        }
        if (imp.anim.elapsed >= imp.anim.duration) {
          imp.anim = null;
        }
      }
    }
  }
}
