import { calculateAfkRewards, claimAfkRewards, getStageDefinition } from '../../engine/afk';
import { BattleSimulation, type CombatSlotInput } from '../../engine/combat';
import { computeSquadPower } from '../../engine/progression';
import type { GameRules, SaveState, UnitDef } from '../../types/game';
import { ArenaRenderer } from '../arenaRenderer';
import { showToast } from '../components/toast';

export interface BattleViewContext {
  state: SaveState;
  rules: GameRules;
  units: readonly UnitDef[];
  onStateChanged: () => void;
}

function formatDuration(totalSec: number): string {
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = Math.floor(totalSec % 60);
  return [hrs, mins, secs].map((n) => String(n).padStart(2, '0')).join(':');
}

export function mountBattleView(root: HTMLElement, ctx: BattleViewContext): () => void {
  const { state, rules, units } = ctx;
  const stageDef = getStageDefinition(state.currentStage, rules, units);
  const squadPowerInfo = computeSquadPower(state, rules, units);

  const buildPlayerTeam = (): CombatSlotInput[] => {
    const team: CombatSlotInput[] = [];
    state.squad.forEach((unitId, slot) => {
      if (!unitId) return;
      const owned = state.owned[unitId];
      if (!owned) return;
      team.push({ unitId, level: owned.level, star: owned.star, slot });
    });
    return team;
  };

  const buildEnemyTeam = (): CombatSlotInput[] =>
    stageDef.enemies.map((e, slot) => ({
      unitId: e.unitId,
      level: e.level,
      star: e.star,
      slot,
    }));

  let sim = new BattleSimulation(
    buildPlayerTeam(),
    buildEnemyTeam(),
    units,
    rules,
    state.currentStage * 97 + 1337,
  );
  let isRunning = false;
  let resultHandled = false;
  let lastFrameMs = 0;
  let accumulatorMs = 0;
  let rafId = 0;
  let destroyed = false;

  const grid = document.createElement('div');
  grid.className = 'battle-grid';

  // Left Column: 5v5 Arena Panel
  const arenaPanel = document.createElement('section');
  arenaPanel.className = 'panel';

  const stageBar = document.createElement('div');
  stageBar.className = 'arena-stage-bar';

  const stageNav = document.createElement('div');
  stageNav.className = 'stage-nav-group';

  const prevStageBtn = document.createElement('button');
  prevStageBtn.type = 'button';
  prevStageBtn.className = 'btn btn-sm';
  prevStageBtn.textContent = '< Prev';
  prevStageBtn.disabled = state.currentStage <= 1;

  const stageTitleWrap = document.createElement('div');
  const stageTitle = document.createElement('h2');
  stageTitle.className = 'stage-title';
  stageTitle.textContent = `Stage ${stageDef.stage}: ${stageDef.name}`;
  const stageZone = document.createElement('span');
  stageZone.className = 'stage-zone';
  stageZone.textContent = `${stageDef.zone} · Squad Power ${squadPowerInfo.totalPower.toLocaleString()}`;
  stageTitleWrap.append(stageTitle, stageZone);

  const nextStageBtn = document.createElement('button');
  nextStageBtn.type = 'button';
  nextStageBtn.className = 'btn btn-sm';
  nextStageBtn.textContent = 'Next >';
  nextStageBtn.disabled = state.currentStage > state.highestClearedStage;

  stageNav.append(prevStageBtn, stageTitleWrap, nextStageBtn);
  stageBar.appendChild(stageNav);

  const canvasWrap = document.createElement('div');
  canvasWrap.className = 'arena-canvas-wrap';
  const canvas = document.createElement('canvas');
  canvas.className = 'arena-canvas';
  canvasWrap.appendChild(canvas);

  const overlay = document.createElement('div');
  overlay.className = 'arena-overlay';
  overlay.style.display = 'none';
  canvasWrap.appendChild(overlay);

  const controls = document.createElement('div');
  controls.className = 'arena-controls';

  const leftBtns = document.createElement('div');
  leftBtns.className = 'control-group';

  const fightBtn = document.createElement('button');
  fightBtn.type = 'button';
  fightBtn.className = 'btn btn-emerald';
  fightBtn.textContent = 'Start 5v5 Fight';

  const retryBtn = document.createElement('button');
  retryBtn.type = 'button';
  retryBtn.className = 'btn';
  retryBtn.textContent = 'Retry';

  const speedBtn = document.createElement('button');
  speedBtn.type = 'button';
  speedBtn.className = 'btn';
  speedBtn.textContent = `Speed: ${state.battleSpeed}x`;

  leftBtns.append(fightBtn, retryBtn, speedBtn);

  const rightBtns = document.createElement('div');
  rightBtns.className = 'control-group';

  const autoNextLabel = document.createElement('label');
  autoNextLabel.style.display = 'inline-flex';
  autoNextLabel.style.alignItems = 'center';
  autoNextLabel.style.gap = '6px';
  autoNextLabel.style.fontSize = '0.82rem';
  const autoNextCheck = document.createElement('input');
  autoNextCheck.type = 'checkbox';
  autoNextCheck.checked = state.autoNextStage;
  autoNextLabel.append(autoNextCheck, document.createTextNode('Auto-Next Stage'));
  rightBtns.appendChild(autoNextLabel);

  controls.append(leftBtns, rightBtns);

  const synergyBar = document.createElement('div');
  synergyBar.className = 'synergy-bar';
  if (squadPowerInfo.synergies.length === 0) {
    const emptySyn = document.createElement('span');
    emptySyn.className = 'muted';
    emptySyn.textContent = 'No team synergies active yet — mix roles in Squad & Roster.';
    synergyBar.appendChild(emptySyn);
  } else {
    for (const syn of squadPowerInfo.synergies) {
      const chip = document.createElement('span');
      chip.className = 'synergy-chip';
      chip.title = syn.description;
      chip.textContent = syn.name;
      synergyBar.appendChild(chip);
    }
  }

  arenaPanel.append(stageBar, canvasWrap, controls, synergyBar);

  // Right Column: AFK Chest + Combat Telemetry
  const sideCol = document.createElement('div');
  sideCol.style.display = 'flex';
  sideCol.style.flexDirection = 'column';
  sideCol.style.gap = '14px';

  // AFK Chest Panel
  const afkPanel = document.createElement('section');
  afkPanel.className = 'panel afk-chest-card';

  const afkHead = document.createElement('div');
  afkHead.className = 'panel-header';
  const afkTitle = document.createElement('h2');
  afkTitle.className = 'panel-title';
  afkTitle.textContent = 'AFK Bounty Chest';
  const afkCapTag = document.createElement('span');
  afkCapTag.className = 'badge badge-ssr';
  afkCapTag.textContent = `Cap ${rules.afk.maxOfflineHours}h`;
  afkHead.append(afkTitle, afkCapTag);

  const timerBox = document.createElement('div');
  timerBox.className = 'afk-timer-box';
  const timerLabel = document.createElement('span');
  timerLabel.className = 'muted';
  timerLabel.textContent = 'Elapsed AFK Time';
  const timerValue = document.createElement('span');
  timerValue.className = 'afk-timer-value';
  timerBox.append(timerLabel, timerValue);

  const lootGrid = document.createElement('div');
  lootGrid.className = 'afk-loot-grid';
  const makeLootCell = (label: string, colorClass: string) => {
    const cell = document.createElement('div');
    cell.className = 'afk-loot-cell';
    const lbl = document.createElement('span');
    lbl.className = 'label';
    lbl.textContent = label;
    const val = document.createElement('span');
    val.className = `val ${colorClass}`;
    val.textContent = '0';
    cell.append(lbl, val);
    return { cell, val };
  };
  const goldCell = makeLootCell('Gold', 'res-gold');
  const xpCell = makeLootCell('Hero XP', 'res-xp');
  const shardCell = makeLootCell('Arcane Shards', 'res-shards');
  const ticketCell = makeLootCell('Summon Tickets', 'res-tickets');
  lootGrid.append(goldCell.cell, xpCell.cell, shardCell.cell, ticketCell.cell);

  const claimAfkBtn = document.createElement('button');
  claimAfkBtn.type = 'button';
  claimAfkBtn.className = 'btn btn-primary';
  claimAfkBtn.textContent = 'Claim AFK Rewards';

  afkPanel.append(afkHead, timerBox, lootGrid, claimAfkBtn);

  // Combat Telemetry + Log Panel
  const telemetryPanel = document.createElement('section');
  telemetryPanel.className = 'panel';

  const teleHead = document.createElement('div');
  teleHead.className = 'panel-header';
  const teleTitle = document.createElement('h2');
  teleTitle.className = 'panel-title';
  teleTitle.textContent = 'Battle Telemetry';
  const teleSub = document.createElement('span');
  teleSub.className = 'muted';
  teleSub.textContent = 'Damage Dealt';
  teleHead.append(teleTitle, teleSub);

  const teleList = document.createElement('div');
  teleList.className = 'telemetry-list';

  const logBox = document.createElement('div');
  logBox.className = 'combat-log-box';
  logBox.style.marginTop = '10px';

  telemetryPanel.append(teleHead, teleList, logBox);
  sideCol.append(afkPanel, telemetryPanel);
  grid.append(arenaPanel, sideCol);
  root.replaceChildren(grid);

  const renderer = new ArenaRenderer(canvas, units, state.customUnitAssets);

  const refreshAfkUi = () => {
    const rewards = calculateAfkRewards(state, Date.now(), rules);
    timerValue.textContent = formatDuration(rewards.elapsedSec) + (rewards.capped ? ' (MAX)' : '');
    goldCell.val.textContent = rewards.gold.toLocaleString();
    xpCell.val.textContent = rewards.xp.toLocaleString();
    shardCell.val.textContent = rewards.shards.toLocaleString();
    ticketCell.val.textContent = rewards.tickets.toLocaleString();
    claimAfkBtn.disabled = rewards.gold === 0 && rewards.xp === 0 && rewards.shards === 0 && rewards.tickets === 0;
  };

  const refreshTelemetry = () => {
    const maxDmg = Math.max(1, ...sim.units.map((u) => u.damageDealt));
    teleList.replaceChildren(
      ...sim.units.map((u) => {
        const row = document.createElement('div');
        row.className = 'telemetry-row';
        const name = document.createElement('span');
        name.textContent = u.name;
        name.style.color = u.team === 'player' ? '#6EE7B7' : '#FDA4AF';
        name.style.whiteSpace = 'nowrap';
        name.style.overflow = 'hidden';
        name.style.textOverflow = 'ellipsis';

        const track = document.createElement('div');
        track.className = 'telemetry-bar-track';
        const fill = document.createElement('div');
        fill.className = 'telemetry-bar-fill';
        fill.style.width = `${Math.round((u.damageDealt / maxDmg) * 100)}%`;
        fill.style.background = u.team === 'player' ? '#10B981' : '#F43F5E';
        track.appendChild(fill);

        const val = document.createElement('span');
        val.className = 'tabular-nums';
        val.style.textAlign = 'right';
        val.textContent = u.damageDealt.toLocaleString();
        row.append(name, track, val);
        return row;
      }),
    );

    const recent = sim.events.slice(-14).reverse();
    logBox.replaceChildren(
      ...recent.map((ev) => {
        const line = document.createElement('div');
        line.className = 'tabular-nums';
        const timeSpan = `[${ev.timeSec.toFixed(1)}s] `;
        const detail =
          ev.kind === 'heal'
            ? `${ev.sourceName} healed ${ev.targetName ?? 'ally'} for +${ev.amount ?? 0}`
            : ev.kind === 'shield'
              ? `${ev.sourceName} shielded ${ev.targetName ?? 'ally'} (+${ev.amount ?? 0})`
              : ev.kind === 'death'
                ? `${ev.targetName ?? 'Unit'} defeated!`
                : ev.kind === 'revive'
                  ? `${ev.sourceName} triggered ${ev.label ?? 'Revive'}!`
                  : ev.kind === 'stun'
                    ? `${ev.sourceName} stunned ${ev.targetName ?? 'target'} (${ev.amount?.toFixed(1)}s)`
                    : `${ev.sourceName} ${ev.label ?? 'hit'} ${ev.targetName ?? ''} (${ev.amount ?? 0}${ev.isCrit ? ' CRIT' : ''})`;
        line.textContent = timeSpan + detail;
        line.style.color = ev.sourceTeam === 'player' ? '#CBD5E1' : '#FCA5A5';
        return line;
      }),
    );
  };

  const showOutcomeOverlay = () => {
    const won = sim.winner === 'player';
    overlay.className = `arena-overlay ${won ? 'win' : 'loss'}`;
    overlay.style.display = 'flex';
    overlay.replaceChildren();

    const heading = document.createElement('h3');
    heading.textContent = won ? 'RADIANT VICTORY' : 'DIRE PREVAILED';

    const summary = document.createElement('p');
    summary.className = 'muted tabular-nums';

    if (won) {
      const isFirstClear = stageDef.stage > state.highestClearedStage;
      const goldGain = stageDef.clearGold + (isFirstClear ? stageDef.firstClearGold : 0);
      const xpGain = stageDef.clearXp;
      const ticketGain = isFirstClear ? stageDef.firstClearTickets : 0;

      if (!resultHandled) {
        resultHandled = true;
        state.gold += goldGain;
        state.xp += xpGain;
        state.tickets += ticketGain;
        if (stageDef.stage > state.highestClearedStage) {
          state.highestClearedStage = stageDef.stage;
        }
        ctx.onStateChanged();
      }
      summary.textContent = `Cleared in ${sim.timeSec.toFixed(1)}s · +${goldGain} Gold · +${xpGain} XP${ticketGain > 0 ? ` · +${ticketGain} Tickets (First Clear!)` : ''}`;
    } else {
      summary.textContent = `Battle ended at ${sim.timeSec.toFixed(1)}s · Level up heroes or adjust frontline/backline roles.`;
    }

    const btnRow = document.createElement('div');
    btnRow.className = 'control-group';

    const againBtn = document.createElement('button');
    againBtn.type = 'button';
    againBtn.className = 'btn';
    againBtn.textContent = 'Fight Again';
    againBtn.addEventListener('click', () => resetBattle(true));
    btnRow.appendChild(againBtn);

    if (won) {
      const advanceBtn = document.createElement('button');
      advanceBtn.type = 'button';
      advanceBtn.className = 'btn btn-emerald';
      advanceBtn.textContent = `Next: Stage ${stageDef.stage + 1}`;
      advanceBtn.addEventListener('click', () => {
        state.currentStage += 1;
        ctx.onStateChanged();
        mountBattleView(root, ctx);
      });
      btnRow.appendChild(advanceBtn);

      if (state.autoNextStage) {
        window.setTimeout(() => {
          if (destroyed) return;
          state.currentStage += 1;
          ctx.onStateChanged();
          mountBattleView(root, ctx);
        }, 1200);
      }
    }

    overlay.append(heading, summary, btnRow);
  };

  const resetBattle = (autoStart = false) => {
    sim = new BattleSimulation(
      buildPlayerTeam(),
      buildEnemyTeam(),
      units,
      rules,
      state.currentStage * 97 + Math.floor(Date.now() % 10000),
    );
    resultHandled = false;
    isRunning = autoStart;
    accumulatorMs = 0;
    overlay.style.display = 'none';
    fightBtn.textContent = isRunning ? 'Pause' : 'Start 5v5 Fight';
    renderer.resetFx();
    refreshTelemetry();
  };

  fightBtn.addEventListener('click', () => {
    if (sim.finished) {
      resetBattle(true);
      return;
    }
    isRunning = !isRunning;
    fightBtn.textContent = isRunning ? 'Pause' : 'Resume';
  });

  retryBtn.addEventListener('click', () => resetBattle(true));

  speedBtn.addEventListener('click', () => {
    state.battleSpeed = state.battleSpeed === 1 ? 2 : 1;
    speedBtn.textContent = `Speed: ${state.battleSpeed}x`;
    ctx.onStateChanged();
  });

  autoNextCheck.addEventListener('change', () => {
    state.autoNextStage = autoNextCheck.checked;
    ctx.onStateChanged();
  });

  prevStageBtn.addEventListener('click', () => {
    if (state.currentStage <= 1) return;
    state.currentStage -= 1;
    ctx.onStateChanged();
    mountBattleView(root, ctx);
  });

  nextStageBtn.addEventListener('click', () => {
    if (state.currentStage > state.highestClearedStage) return;
    state.currentStage += 1;
    ctx.onStateChanged();
    mountBattleView(root, ctx);
  });

  claimAfkBtn.addEventListener('click', () => {
    const claimed = claimAfkRewards(state, Date.now(), rules);
    ctx.onStateChanged();
    refreshAfkUi();
    showToast(
      `Claimed AFK Bounty: +${claimed.gold} Gold, +${claimed.xp} XP, +${claimed.shards} Shards, +${claimed.tickets} Tickets`,
      'success',
    );
  });

  refreshAfkUi();
  refreshTelemetry();
  const afkInterval = window.setInterval(refreshAfkUi, 1000);

  const frame = (nowMs: number) => {
    if (destroyed) return;
    if (lastFrameMs === 0) lastFrameMs = nowMs;
    const dtMs = Math.min(100, nowMs - lastFrameMs);
    lastFrameMs = nowMs;

    if (isRunning && !sim.finished) {
      accumulatorMs += dtMs * state.battleSpeed;
      while (accumulatorMs >= rules.combat.tickMs && !sim.finished) {
        const events = sim.stepTick();
        renderer.ingestEvents(events, sim);
        accumulatorMs -= rules.combat.tickMs;
      }
      if (sim.events.length > 0) {
        refreshTelemetry();
      }
      if (sim.finished) {
        isRunning = false;
        fightBtn.textContent = 'Fight Again';
        showOutcomeOverlay();
      }
    }

    renderer.render(sim, dtMs / 1000);
    rafId = window.requestAnimationFrame(frame);
  };

  rafId = window.requestAnimationFrame(frame);

  return () => {
    destroyed = true;
    window.cancelAnimationFrame(rafId);
    window.clearInterval(afkInterval);
    renderer.destroy();
  };
}
