import type { AfkRewards, GameRules, SaveState, StageDef, UnitDef } from '../types/game';
import { getStoryStageDefinition } from './story';

/**
 * Returns Story Mode stage definition (Ch 1..6 handcrafted, Ch 7+ endlessly scaled).
 */
export function getStageDefinition(
  stageNumber: number,
  rules: GameRules,
  units: readonly UnitDef[],
): StageDef {
  return getStoryStageDefinition(stageNumber, rules, units);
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
