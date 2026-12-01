import { describe, expect, it } from 'vitest';
import unitsJson from '../data/units.json';
import { calculateAfkRewards, claimAfkRewards, getStageDefinition } from '../engine/afk';
import { getBaseRules } from '../engine/rulesManager';
import { loadSaveState, resetSaveState, saveGameState, type StorageLike } from '../engine/storage';
import type { UnitDef } from '../types/game';

const units = unitsJson as unknown as UnitDef[];
const rules = getBaseRules();

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => {
      map.set(k, v);
    },
    removeItem: (k) => {
      map.delete(k);
    },
  };
}

describe('AFK Rewards & LocalStorage Persistence', () => {
  it('computes AFK rewards by elapsed time, respects maxOfflineHours cap, and claims cleanly', () => {
    const storage = createMemoryStorage();
    const startMs = 1_000_000;
    const state = loadSaveState(rules, units, storage, startMs);
    state.highestClearedStage = 4;

    const twoHoursLater = startMs + 2 * 3600 * 1000;
    const preview = calculateAfkRewards(state, twoHoursLater, rules);
    expect(preview.capped).toBe(false);
    expect(preview.gold).toBeGreaterThan(0);
    expect(preview.xp).toBeGreaterThan(0);
    expect(preview.shards).toBeGreaterThan(0);
    expect(preview.tickets).toBeGreaterThan(0);

    const twentyHoursLater = startMs + 20 * 3600 * 1000;
    const cappedPreview = calculateAfkRewards(state, twentyHoursLater, rules);
    expect(cappedPreview.capped).toBe(true);
    expect(cappedPreview.elapsedSec).toBe(rules.afk.maxOfflineHours * 3600);

    const goldBefore = state.gold;
    const claimed = claimAfkRewards(state, twentyHoursLater, rules);
    expect(state.gold).toBe(goldBefore + claimed.gold);
    expect(state.lastAfkClaimAt).toBe(twentyHoursLater);

    const immediateAfter = calculateAfkRewards(state, twentyHoursLater, rules);
    expect(immediateAfter.gold).toBe(0);
  });

  it('saves, reloads, recovers from corrupt JSON, and resets safely', () => {
    const storage = createMemoryStorage();
    const state = loadSaveState(rules, units, storage, 5000);
    state.gold = 9876;
    state.currentStage = 7;
    state.highestClearedStage = 6;
    saveGameState(state, rules, storage);

    const reloaded = loadSaveState(rules, units, storage, 6000);
    expect(reloaded.gold).toBe(9876);
    expect(reloaded.currentStage).toBe(7);

    // Corrupt JSON fallback
    storage.setItem(rules.storageKey, '{corrupt_json');
    const recovered = loadSaveState(rules, units, storage, 7000);
    expect(recovered.gold).toBe(rules.starter.gold);
    expect(recovered.currentStage).toBe(1);

    // Safe reset
    state.gold = 55555;
    saveGameState(state, rules, storage);
    const reset = resetSaveState(rules, units, storage, 8000);
    expect(reset.gold).toBe(rules.starter.gold);
    expect(reset.highestClearedStage).toBe(0);
  });

  it('scales stages beyond preset 20 procedurally', () => {
    const stage21 = getStageDefinition(21, rules, units);
    expect(stage21.stage).toBe(21);
    expect(stage21.enemies).toHaveLength(5);
  });
});
