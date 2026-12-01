import type { AfkRewards, GameRules, SaveState, StageDef, StageEnemyDef, UnitDef } from '../types/game';

/**
 * Returns stage definition for 1..20 or procedurally scales stages beyond 20.
 */
export function getStageDefinition(
  stageNumber: number,
  rules: GameRules,
  units: readonly UnitDef[],
): StageDef {
  const clamped = Math.max(1, Math.floor(stageNumber));
  const preset = rules.stages.find((s) => s.stage === clamped);
  if (preset) return preset;

  const extra = clamped - rules.stages.length;
  const baseStage = rules.stages[(clamped - 1) % rules.stages.length] ?? rules.stages[0];
  const poolIds = units.filter((u) => u.rarity !== 'R').map((u) => u.id);
  const enemies: StageEnemyDef[] = (baseStage?.enemies ?? []).map((e, idx) => ({
    unitId: poolIds[(clamped + idx) % poolIds.length] ?? e.unitId,
    level: Math.min(rules.progression.maxLevel, 95 + Math.floor(extra / 2)),
    star: rules.progression.maxStar,
  }));

  return {
    stage: clamped,
    name: `Ancient Endless Wave ${extra}`,
    zone: 'Endless Sanctum',
    enemies,
    firstClearGold: 8000 + extra * 900,
    firstClearTickets: 5,
    clearGold: 1800 + extra * 180,
    clearXp: 1350 + extra * 140,
  };
}

export function calculateAfkRewards(
  state: SaveState,
  nowMs: number,
  rules: GameRules,
): AfkRewards {
  const maxSeconds = rules.afk.maxOfflineHours * 3600;
  const rawElapsedSec = Math.max(0, Math.floor((nowMs - state.lastAfkClaimAt) / 1000));
  const capped = rawElapsedSec >= maxSeconds;
  const elapsedSec = Math.min(rawElapsedSec, maxSeconds);
  const elapsedMinutes = elapsedSec / 60;
  const elapsedHours = elapsedSec / 3600;
  const stageScale = Math.max(1, state.highestClearedStage + 1);

  const goldPerMinute = rules.afk.baseGoldPerMinute + (stageScale - 1) * rules.afk.goldPerStage;
  const xpPerMinute = rules.afk.baseXpPerMinute + (stageScale - 1) * rules.afk.xpPerStage;
  const ticketInterval = Math.max(
    rules.afk.ticketMinIntervalMinutes,
    rules.afk.ticketEveryMinutesBase - Math.floor(stageScale * 0.7),
  );
  const shardPerHour = rules.afk.shardPerHourBase + (stageScale - 1) * rules.afk.shardPerHourPerStage;

  return {
    elapsedSec,
    capped,
    gold: Math.floor(elapsedMinutes * goldPerMinute),
    xp: Math.floor(elapsedMinutes * xpPerMinute),
    shards: Math.floor(elapsedHours * shardPerHour),
    tickets: Math.floor(elapsedMinutes / ticketInterval),
  };
}

export function claimAfkRewards(
  state: SaveState,
  nowMs: number,
  rules: GameRules,
): AfkRewards {
  const rewards = calculateAfkRewards(state, nowMs, rules);
  state.gold += rewards.gold;
  state.xp += rewards.xp;
  state.shards += rewards.shards;
  state.tickets += rewards.tickets;
  state.lastAfkClaimAt = nowMs;
  return rewards;
}
