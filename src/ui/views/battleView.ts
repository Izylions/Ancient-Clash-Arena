import { calculateAfkRewards, claimAfkRewards, getStageDefinition } from '../../engine/afk';
import { BattleSimulation, type CombatSlotInput } from '../../engine/combat';
import { computeGearBonusStats, rollStageGearDrop } from '../../engine/gear';
import {
  computeSquadPower,
  computeUnitStats,
  getEffectiveHeroLevel,
  getUnitMap,
} from '../../engine/progression';
import { createRng } from '../../engine/rng';
import type { TabId } from '../../main';
import type { CombatUnit, GameRules, GearItem, SaveState, UnitDef } from '../../types/game';
import { Arena2DProRenderer } from '../arena2dProRenderer';
import { Arena3DRenderer } from '../arena3dRenderer';
import { showToast } from '../components/toast';
import { createPortraitContainer } from '../unitVisuals';

export interface BattleViewContext {
  state: SaveState;
  rules: GameRules;
  units: readonly UnitDef[];
  onStateChanged: () => void;
  onNavigateTab?: (tab: TabId) => void;
}

type BattleScreen = 'hub' | 'prep' | 'live';

function formatDuration(totalSec: number): string {
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = Math.floor(totalSec % 60);
  return [hrs, mins, secs].map((n) => String(n).padStart(2, '0')).join(':');
}

function openAfkChestModal(ctx: BattleViewContext, onAfterClaim: () => void): void {
  const { state, rules } = ctx;
  const rewards = calculateAfkRewards(state, Date.now(), rules);

  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');

  const card = document.createElement('div');
  card.className = 'modal-card';

  const heading = document.createElement('h3');
  heading.textContent = 'AFK Bounty Chest';

  const sub = document.createElement('p');
  sub.className = 'muted';
  sub.textContent = `Accumulates up to ${rules.afk.maxOfflineHours}h based on Highest Stage (${Math.max(1, state.highestClearedStage)}). Claim 15m+ chests for bonus gear!`;

  const timerBox = document.createElement('div');
  timerBox.className = 'afk-timer-box';
  const tLbl = document.createElement('span');
  tLbl.className = 'muted';
  tLbl.textContent = 'Elapsed AFK Time';
  const tVal = document.createElement('span');
  tVal.className = 'afk-timer-value';
  tVal.textContent = formatDuration(rewards.elapsedSec) + (rewards.capped ? ' (MAX)' : '');
  timerBox.append(tLbl, tVal);

  const grid = document.createElement('div');
  grid.className = 'afk-loot-grid';
  const addCell = (lbl: string, val: string, cls: string) => {
    const cell = document.createElement('div');
    cell.className = 'afk-loot-cell';
    const l = document.createElement('span');
    l.className = 'label';
    l.textContent = lbl;
    const v = document.createElement('span');
    v.className = `val ${cls}`;
    v.textContent = val;
    cell.append(l, v);
    grid.appendChild(cell);
  };
  addCell('Gold', rewards.gold.toLocaleString(), 'res-gold');
  addCell('Hero XP', rewards.xp.toLocaleString(), 'res-xp');
  addCell('Arcane Shards', rewards.shards.toLocaleString(), 'res-shards');
  addCell('Summon Tickets', rewards.tickets.toLocaleString(), 'res-tickets');

  const actions = document.createElement('div');
  actions.className = 'modal-actions';

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'btn';
  closeBtn.textContent = 'Close';
  closeBtn.addEventListener('click', () => backdrop.remove());

  const claimBtn = document.createElement('button');
  claimBtn.type = 'button';
  claimBtn.className = 'btn btn-primary';
  claimBtn.textContent = 'Claim Rewards';
  claimBtn.disabled =
    rewards.gold === 0 && rewards.xp === 0 && rewards.shards === 0 && rewards.tickets === 0;
  claimBtn.addEventListener('click', () => {
    const claimed = claimAfkRewards(state, Date.now(), rules);
    let gearNote = '';
    if (claimed.elapsedSec >= 900) {
      const bonus = rollStageGearDrop(
        Math.max(1, state.highestClearedStage),
        createRng(Date.now()),
        `afk_${Date.now()}`,
      );
      state.gearInventory[bonus.id] = bonus;
      gearNote = `, +1 ${bonus.name}`;
    }
    ctx.onStateChanged();
    showToast(
      `Claimed AFK: +${claimed.gold}G, +${claimed.xp} XP, +${claimed.shards} Shards, +${claimed.tickets} Tix${gearNote}`,
      'success',
    );
    backdrop.remove();
    onAfterClaim();
  });

  actions.append(closeBtn, claimBtn);
  card.append(heading, sub, timerBox, grid, actions);
  backdrop.appendChild(card);
  backdrop.addEventListener('click', (ev) => {
    if (ev.target === backdrop) backdrop.remove();
  });
  document.body.appendChild(backdrop);
}

export function mountBattleView(root: HTMLElement, ctx: BattleViewContext): () => void {
  const { state, rules, units } = ctx;
  const unitMap = getUnitMap(units);

  let screen: BattleScreen = 'hub';
  let prepSelectedSlot = 0;
  let use3D = false;
  let autoCastPlayer = true;
  let isRunning = false;
  let resultHandled = false;
  let droppedGear: GearItem | null = null;
  let postStatMode: 'damage' | 'heal' | 'taken' = 'damage';
  let sim: BattleSimulation | null = null;

  let dioramaRenderer: Arena2DProRenderer | null = null;
  let renderer2d: Arena2DProRenderer | null = null;
  let renderer3d: Arena3DRenderer | null = null;

  let destroyed = false;
  let rafId = 0;
  let lastFrameMs = 0;
  let accumulatorMs = 0;
  let afkTimerEl: HTMLElement | null = null;

  const buildPlayerTeam = (): CombatSlotInput[] => {
    const team: CombatSlotInput[] = [];
    state.squad.forEach((unitId, slot) => {
      if (!unitId) return;
      const owned = state.owned[unitId];
      if (!owned) return;
      team.push({
        unitId,
        level: getEffectiveHeroLevel(state, unitId, rules),
        star: owned.star,
        subTier: owned.subTier ?? 0,
        gearBonus: computeGearBonusStats(owned, state.gearInventory, rules),
        slot,
      });
    });
    return team;
  };

  const buildEnemyTeam = (stageNum: number): CombatSlotInput[] => {
    const stageDef = getStageDefinition(stageNum, rules, units);
    return stageDef.enemies.map((e, slot) => ({
      unitId: e.unitId,
      level: e.level,
      star: e.star,
      slot,
    }));
  };

  const computeEnemyPower = (stageNum: number): number => {
    const stageDef = getStageDefinition(stageNum, rules, units);
    return stageDef.enemies.reduce((sum, e) => {
      const def = unitMap.get(e.unitId);
      if (!def) return sum;
      return sum + computeUnitStats(def, e.level, e.star, rules).combatPower;
    }, 0);
  };

  const cleanupRenderers = () => {
    dioramaRenderer?.destroy();
    dioramaRenderer = null;
    renderer2d?.destroy();
    renderer2d = null;
    renderer3d?.destroy();
    renderer3d = null;
    afkTimerEl = null;
  };

  let onFrameTick: ((dtSec: number) => void) | null = null;

  const renderHub = () => {
    cleanupRenderers();
    root.replaceChildren();
    const stageDef = getStageDefinition(state.currentStage, rules, units);
    const squadPowerInfo = computeSquadPower(state, rules, units);

    const wrap = document.createElement('div');
    wrap.className = 'campaign-hub-stage';

    const canvas = document.createElement('canvas');
    canvas.className = 'hub-diorama-canvas';
    wrap.appendChild(canvas);
    dioramaRenderer = new Arena2DProRenderer(canvas, units, state.customUnitAssets);

    const playerVisuals = state.squad
      .map((id, slot) => ({ def: id ? unitMap.get(id) : undefined, slot }))
      .filter((x): x is { def: UnitDef; slot: number } => Boolean(x.def));
    const enemyVisuals = stageDef.enemies
      .map((e, slot) => ({ def: unitMap.get(e.unitId), slot }))
      .filter((x): x is { def: UnitDef; slot: number } => Boolean(x.def));

    // Top Floating Stage Banner
    const topBanner = document.createElement('div');
    topBanner.className = 'hub-top-banner';

    const pillRow = document.createElement('div');
    pillRow.className = 'stage-pill-row';

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'btn btn-sm';
    prevBtn.textContent = '‹';
    prevBtn.setAttribute('aria-label', 'Previous Stage');
    prevBtn.disabled = state.currentStage <= 1;
    prevBtn.addEventListener('click', () => {
      if (state.currentStage <= 1) return;
      state.currentStage -= 1;
      ctx.onStateChanged();
      renderHub();
    });

    const titleBox = document.createElement('div');
    titleBox.className = 'stage-title-box';
    const stageTitle = document.createElement('h2');
    stageTitle.className = 'stage-title';
    stageTitle.textContent = `Stage ${stageDef.stage}: ${stageDef.name}`;
    const zoneEl = document.createElement('div');
    zoneEl.className = 'stage-zone tabular-nums';
    zoneEl.textContent = `${stageDef.zone} · Squad Power ${squadPowerInfo.totalPower.toLocaleString()}`;
    titleBox.append(stageTitle, zoneEl);

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'btn btn-sm';
    nextBtn.textContent = '›';
    nextBtn.setAttribute('aria-label', 'Next Stage');
    nextBtn.disabled = state.currentStage > state.highestClearedStage;
    nextBtn.addEventListener('click', () => {
      if (state.currentStage > state.highestClearedStage) return;
      state.currentStage += 1;
      ctx.onStateChanged();
      renderHub();
    });

    pillRow.append(prevBtn, titleBox, nextBtn);

    const synBar = document.createElement('div');
    synBar.className = 'synergy-bar';
    for (const syn of squadPowerInfo.synergies) {
      const chip = document.createElement('span');
      chip.className = 'synergy-chip';
      chip.textContent = syn.name;
      synBar.appendChild(chip);
    }
    topBanner.append(pillRow, synBar);

    // Utility buttons bar placed cleanly above AFK Chest inside bottom CTA stack
    const utilRow = document.createElement('div');
    utilRow.className = 'hub-util-row';

    const fastAfkBtn = document.createElement('button');
    fastAfkBtn.type = 'button';
    fastAfkBtn.className = 'side-util-btn';
    fastAfkBtn.innerHTML = '<span>⚡</span><span>Fast +2h</span>';
    fastAfkBtn.addEventListener('click', () => {
      state.lastAfkClaimAt -= 7200 * 1000;
      ctx.onStateChanged();
      refreshHubAfkTimer();
      showToast('Added +2 hours to AFK Bounty Chest!', 'info');
    });

    const crystalBtn = document.createElement('button');
    crystalBtn.type = 'button';
    crystalBtn.className = 'side-util-btn';
    crystalBtn.innerHTML = '<span>◈</span><span>Crystal</span>';
    crystalBtn.addEventListener('click', () => ctx.onNavigateTab?.('crystal'));

    const formBtn = document.createElement('button');
    formBtn.type = 'button';
    formBtn.className = 'side-util-btn';
    formBtn.innerHTML = '<span>🛡</span><span>Formation</span>';
    formBtn.addEventListener('click', () => {
      screen = 'prep';
      renderPrep();
    });

    const histLink = document.createElement('a');
    histLink.className = 'side-util-btn';
    histLink.href = './versions/';
    histLink.innerHTML = '<span>📜</span><span>History</span>';

    utilRow.append(fastAfkBtn, crystalBtn, formBtn, histLink);

    // Bottom Floating AFK Chest + BEGIN BATTLE CTA
    const bottomCta = document.createElement('div');
    bottomCta.className = 'hub-bottom-cta';

    const chestBtn = document.createElement('button');
    chestBtn.type = 'button';
    chestBtn.className = 'afk-chest-float';
    const chestIcon = document.createElement('span');
    chestIcon.className = 'afk-chest-icon';
    chestIcon.innerHTML =
      '<svg width="28" height="24" viewBox="0 0 28 24" aria-hidden="true"><rect x="2" y="8" width="24" height="14" rx="3" fill="#78350F" stroke="#FDE68A" stroke-width="1.6"/><path d="M2 10 C2 5 6 3 14 3 C22 3 26 5 26 10 Z" fill="#B45309" stroke="#FDE68A" stroke-width="1.6"/><rect x="11" y="9" width="6" height="6" rx="1.5" fill="#FDE047" stroke="#451A03" stroke-width="1"/></svg>';
    const chestMeta = document.createElement('div');
    chestMeta.className = 'afk-chest-meta';
    const chestLbl = document.createElement('span');
    chestLbl.className = 'afk-chest-label';
    chestLbl.textContent = 'AFK Bounty Chest · Tap to Claim';
    afkTimerEl = document.createElement('span');
    afkTimerEl.className = 'afk-chest-timer';
    chestMeta.append(chestLbl, afkTimerEl);
    chestBtn.append(chestIcon, chestMeta);
    chestBtn.addEventListener('click', () => openAfkChestModal(ctx, refreshHubAfkTimer));

    const beginBtn = document.createElement('button');
    beginBtn.type = 'button';
    beginBtn.className = 'btn btn-primary begin-battle-btn';
    beginBtn.textContent = 'BEGIN BATTLE';
    beginBtn.addEventListener('click', () => {
      screen = 'prep';
      renderPrep();
    });

    bottomCta.append(utilRow, chestBtn, beginBtn);
    wrap.append(topBanner, bottomCta);
    root.appendChild(wrap);

    const refreshHubAfkTimer = () => {
      if (!afkTimerEl) return;
      const rew = calculateAfkRewards(state, Date.now(), rules);
      afkTimerEl.textContent = `${formatDuration(rew.elapsedSec)} · +${rew.gold.toLocaleString()}G`;
    };
    refreshHubAfkTimer();

    onFrameTick = (dtSec) => {
      dioramaRenderer?.renderIdleDiorama(playerVisuals, enemyVisuals, dtSec);
    };
  };

  const renderPrep = () => {
    cleanupRenderers();
    root.replaceChildren();
    const stageDef = getStageDefinition(state.currentStage, rules, units);
    const squadPower = computeSquadPower(state, rules, units);
    const enemyPower = computeEnemyPower(state.currentStage);

    const panel = document.createElement('section');
    panel.className = 'panel';

    const head = document.createElement('div');
    head.className = 'panel-header';
    const title = document.createElement('h2');
    title.className = 'panel-title';
    title.textContent = `Prepare · Stage ${stageDef.stage}: ${stageDef.name}`;
    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'btn btn-sm';
    backBtn.textContent = '‹ Campaign';
    backBtn.addEventListener('click', () => {
      screen = 'hub';
      renderHub();
    });
    head.append(title, backBtn);

    const vsBar = document.createElement('div');
    vsBar.className = 'prep-vs-bar tabular-nums';
    const pSide = document.createElement('strong');
    pSide.style.color = '#34D399';
    pSide.textContent = `Radiant PWR ${squadPower.totalPower.toLocaleString()}`;
    const vsTxt = document.createElement('span');
    vsTxt.className = 'vs-pill';
    vsTxt.textContent = 'VS';
    const eSide = document.createElement('strong');
    eSide.style.color = '#FB7185';
    eSide.textContent = `Dire PWR ${enemyPower.toLocaleString()}`;
    vsBar.append(pSide, vsTxt, eSide);

    const enemyLbl = document.createElement('div');
    enemyLbl.className = 'slot-tag';
    enemyLbl.style.marginBottom = '5px';
    enemyLbl.textContent = 'Enemy Lineup';

    const enemyRow = document.createElement('div');
    enemyRow.className = 'enemy-preview-row';
    for (const en of stageDef.enemies) {
      const def = unitMap.get(en.unitId);
      const tile = document.createElement('div');
      tile.className = 'mini-unit-tile';
      if (def) {
        tile.appendChild(createPortraitContainer(def, state.customUnitAssets[def.id], 'sm'));
        const nm = document.createElement('strong');
        nm.textContent = def.name;
        const lv = document.createElement('span');
        lv.className = 'muted tabular-nums';
        lv.style.fontSize = '0.62rem';
        lv.textContent = `Lv ${en.level}`;
        tile.append(nm, lv);
      }
      enemyRow.appendChild(tile);
    }

    const playerLbl = document.createElement('div');
    playerLbl.className = 'slot-tag';
    playerLbl.style.marginBottom = '5px';
    playerLbl.textContent = 'Your 5v5 Formation (Tap slot, then pick hero below)';

    const squadDeck = document.createElement('div');
    squadDeck.className = 'squad-deck';
    state.squad.forEach((unitId, slotIdx) => {
      const isFront = rules.frontlineSlots.includes(slotIdx);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `squad-slot ${isFront ? 'frontline' : 'backline'} ${prepSelectedSlot === slotIdx ? 'selected' : ''}`;

      const tag = document.createElement('span');
      tag.className = 'slot-tag';
      tag.textContent = isFront ? `Front #${slotIdx + 1}` : `Back #${slotIdx + 1}`;
      btn.appendChild(tag);

      const def = unitId ? unitMap.get(unitId) : undefined;
      if (def) {
        btn.appendChild(createPortraitContainer(def, state.customUnitAssets[def.id], 'sm'));
        const nm = document.createElement('strong');
        nm.style.fontSize = '0.64rem';
        nm.textContent = def.name;
        const lv = document.createElement('span');
        lv.className = 'muted tabular-nums';
        lv.style.fontSize = '0.6rem';
        lv.textContent = `Lv ${getEffectiveHeroLevel(state, def.id, rules)}`;
        btn.append(nm, lv);
      } else {
        const empty = document.createElement('span');
        empty.className = 'muted';
        empty.textContent = 'Empty';
        btn.appendChild(empty);
      }

      btn.addEventListener('click', () => {
        prepSelectedSlot = slotIdx;
        renderPrep();
      });
      squadDeck.appendChild(btn);
    });

    const pickerLbl = document.createElement('div');
    pickerLbl.className = 'slot-tag';
    pickerLbl.textContent = `Assign Hero to Slot #${prepSelectedSlot + 1}`;

    const pickerStrip = document.createElement('div');
    pickerStrip.className = 'picker-strip';
    const ownedUnits = Object.keys(state.owned)
      .map((id) => unitMap.get(id))
      .filter((u): u is UnitDef => Boolean(u));
    for (const u of ownedUnits) {
      const chip = document.createElement('button');
      chip.type = 'button';
      const inSlot = state.squad[prepSelectedSlot] === u.id;
      chip.className = `picker-hero-chip ${inSlot ? 'active' : ''}`;
      chip.appendChild(createPortraitContainer(u, state.customUnitAssets[u.id], 'sm'));
      const nm = document.createElement('strong');
      nm.style.whiteSpace = 'nowrap';
      nm.style.overflow = 'hidden';
      nm.style.textOverflow = 'ellipsis';
      nm.style.maxWidth = '100%';
      nm.textContent = u.name;
      const lv = document.createElement('span');
      lv.className = 'muted tabular-nums';
      lv.style.fontSize = '0.6rem';
      lv.textContent = `Lv ${getEffectiveHeroLevel(state, u.id, rules)}`;
      chip.append(nm, lv);
      chip.addEventListener('click', () => {
        const existingIdx = state.squad.indexOf(u.id);
        const displaced = state.squad[prepSelectedSlot] ?? null;
        if (existingIdx !== -1) {
          state.squad[existingIdx] = displaced;
        }
        state.squad[prepSelectedSlot] = u.id;
        ctx.onStateChanged();
        renderPrep();
      });
      pickerStrip.appendChild(chip);
    }

    const ctaRow = document.createElement('div');
    ctaRow.style.display = 'flex';
    ctaRow.style.gap = '8px';
    ctaRow.style.marginTop = '8px';

    const editHeroesBtn = document.createElement('button');
    editHeroesBtn.type = 'button';
    editHeroesBtn.className = 'btn';
    editHeroesBtn.textContent = 'Upgrade Heroes';
    editHeroesBtn.addEventListener('click', () => ctx.onNavigateTab?.('squad'));

    const fightBtn = document.createElement('button');
    fightBtn.type = 'button';
    fightBtn.className = 'btn btn-primary';
    fightBtn.style.flex = '1';
    fightBtn.style.minHeight = '44px';
    fightBtn.style.fontSize = '0.98rem';
    fightBtn.textContent = 'FIGHT!';
    fightBtn.addEventListener('click', () => {
      screen = 'live';
      renderLiveBattle(true);
    });

    ctaRow.append(editHeroesBtn, fightBtn);
    panel.append(head, vsBar, enemyLbl, enemyRow, playerLbl, squadDeck, pickerLbl, pickerStrip, ctaRow);
    root.appendChild(panel);
    onFrameTick = null;
  };

  const renderLiveBattle = (autoStart: boolean) => {
    cleanupRenderers();
    root.replaceChildren();
    const stageDef = getStageDefinition(state.currentStage, rules, units);
    const squadPowerInfo = computeSquadPower(state, rules, units);

    sim = new BattleSimulation(
      buildPlayerTeam(),
      buildEnemyTeam(state.currentStage),
      units,
      rules,
      state.currentStage * 97 + 1337,
    );
    sim.autoCastPlayer = autoCastPlayer;
    isRunning = autoStart;
    resultHandled = false;
    droppedGear = null;
    accumulatorMs = 0;

    const liveWrap = document.createElement('div');
    liveWrap.className = 'battle-live-wrap';

    // Top Battle HUD
    const topHud = document.createElement('div');
    topHud.className = 'battle-top-hud tabular-nums';

    const radCounter = document.createElement('span');
    radCounter.style.color = '#34D399';
    radCounter.style.fontWeight = '800';

    const timerLabel = document.createElement('strong');
    timerLabel.style.color = '#FEF3C7';

    const direCounter = document.createElement('span');
    direCounter.style.color = '#FB7185';
    direCounter.style.fontWeight = '800';

    const rightControls = document.createElement('div');
    rightControls.className = 'control-group';

    const modeBtn = document.createElement('button');
    modeBtn.type = 'button';
    modeBtn.className = 'btn btn-sm';
    modeBtn.textContent = use3D ? '3D' : '2D';

    const retreatBtn = document.createElement('button');
    retreatBtn.type = 'button';
    retreatBtn.className = 'btn btn-sm';
    retreatBtn.textContent = 'Exit';
    retreatBtn.addEventListener('click', () => {
      isRunning = false;
      screen = 'hub';
      renderHub();
    });

    rightControls.append(modeBtn, retreatBtn);
    topHud.append(radCounter, timerLabel, direCounter, rightControls);

    // Arena Stage Container
    const canvasWrap = document.createElement('div');
    canvasWrap.className = 'arena-canvas-wrap';

    // Floating Left Pause Button
    const floatLeft = document.createElement('div');
    floatLeft.className = 'battle-floating-left';
    const pauseBtn = document.createElement('button');
    pauseBtn.type = 'button';
    pauseBtn.className = 'hud-float-btn';
    pauseBtn.textContent = isRunning ? '||' : '▶';
    pauseBtn.title = 'Pause / Resume';
    floatLeft.appendChild(pauseBtn);

    // Floating Right AUTO & Speed Buttons
    const floatRight = document.createElement('div');
    floatRight.className = 'battle-floating-right';

    const autoBtn = document.createElement('button');
    autoBtn.type = 'button';
    autoBtn.className = `hud-float-btn ${autoCastPlayer ? 'auto-on' : ''}`;
    autoBtn.textContent = autoCastPlayer ? 'AUTO' : 'MAN';
    autoBtn.title = 'Toggle Auto Ultimate Cast';

    const speedBtn = document.createElement('button');
    speedBtn.type = 'button';
    speedBtn.className = 'hud-float-btn';
    speedBtn.textContent = `${state.battleSpeed}x`;

    floatRight.append(autoBtn, speedBtn);

    const overlay = document.createElement('div');
    overlay.className = 'arena-overlay';
    overlay.style.display = 'none';

    canvasWrap.append(floatLeft, floatRight, overlay);

    const initArenaRenderer = () => {
      renderer2d?.destroy();
      renderer2d = null;
      renderer3d?.destroy();
      renderer3d = null;
      canvasWrap.querySelector('canvas')?.remove();
      canvasWrap.querySelectorAll('.arena-hud-layer, .arena-fx-layer').forEach((n) => n.remove());

      if (use3D && sim) {
        try {
          renderer3d = new Arena3DRenderer(canvasWrap, units);
          canvasWrap.append(floatLeft, floatRight, overlay);
          void renderer3d.syncRoster(sim);
          modeBtn.textContent = '3D';
          return;
        } catch {
          use3D = false;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.className = 'arena-canvas';
      canvasWrap.prepend(canvas);
      renderer2d = new Arena2DProRenderer(canvas, units, state.customUnitAssets);
      modeBtn.textContent = '2D';
    };

    initArenaRenderer();

    // Bottom 5 Vertical Hero Ultimate Portrait Cards
    const ultDock = document.createElement('div');
    ultDock.className = 'battle-ult-dock';

    const playerUnitsSorted = sim.units
      .filter((u) => u.team === 'player')
      .sort((a, b) => a.slot - b.slot);

    const ultCardRefs = new Map<
      string,
      {
        btn: HTMLButtonElement;
        hpFill: HTMLElement;
        enFill: HTMLElement;
        readyTag: HTMLElement;
        unit: CombatUnit;
      }
    >();

    for (let slot = 0; slot < 5; slot++) {
      const pu = playerUnitsSorted.find((u) => u.slot === slot);
      if (!pu) {
        const spacer = document.createElement('div');
        spacer.className = 'ult-card dead';
        ultDock.appendChild(spacer);
        continue;
      }
      const def = unitMap.get(pu.unitId);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'ult-card';
      card.setAttribute('aria-label', `${pu.name} Ultimate`);

      const lvPill = document.createElement('span');
      lvPill.className = 'ult-lv-pill tabular-nums';
      lvPill.textContent = `Lv${pu.level}`;

      const readyTag = document.createElement('span');
      readyTag.className = 'ult-ready-tag';
      readyTag.textContent = 'ULT';
      readyTag.style.display = 'none';

      card.append(lvPill, readyTag);
      if (def) {
        card.appendChild(createPortraitContainer(def, state.customUnitAssets[def.id]));
      }

      const bars = document.createElement('div');
      bars.className = 'ult-bars';
      const hpTrack = document.createElement('div');
      hpTrack.className = 'ult-bar-track';
      const hpFill = document.createElement('div');
      hpFill.className = 'ult-hp-fill';
      hpTrack.appendChild(hpFill);
      const enTrack = document.createElement('div');
      enTrack.className = 'ult-bar-track';
      const enFill = document.createElement('div');
      enFill.className = 'ult-en-fill';
      enTrack.appendChild(enFill);
      bars.append(hpTrack, enTrack);
      card.appendChild(bars);

      card.addEventListener('click', () => {
        if (!sim || sim.finished) return;
        const evs = sim.triggerManualUlt(pu.uid);
        if (evs.length > 0) {
          renderer2d?.ingestEvents(evs, sim);
          renderer3d?.ingestEvents(evs, sim);
          syncLiveHud();
        }
        if (sim.finished && overlay.style.display === 'none') {
          isRunning = false;
          pauseBtn.textContent = '▶';
          showOutcome();
        }
      });

      ultDock.appendChild(card);
      ultCardRefs.set(pu.uid, { btn: card, hpFill, enFill, readyTag, unit: pu });
    }

    // Synergy strip below Ult cards
    const synBar = document.createElement('div');
    synBar.className = 'synergy-bar';
    for (const syn of squadPowerInfo.synergies) {
      const chip = document.createElement('span');
      chip.className = 'synergy-chip';
      chip.textContent = syn.name;
      synBar.appendChild(chip);
    }

    liveWrap.append(topHud, canvasWrap, ultDock, synBar);
    root.appendChild(liveWrap);

    const syncLiveHud = () => {
      if (!sim) return;
      const pAlive = sim.units.filter((u) => u.team === 'player' && u.alive).length;
      const eAlive = sim.units.filter((u) => u.team === 'enemy' && u.alive).length;
      radCounter.textContent = `Radiant ${pAlive}/5`;
      direCounter.textContent = `Dire ${eAlive}/5`;
      timerLabel.textContent = `S${stageDef.stage} · ${(rules.combat.maxDurationSec - sim.timeSec).toFixed(1)}s`;

      for (const ref of ultCardRefs.values()) {
        const u = ref.unit;
        const hpPct = u.alive ? Math.max(0, Math.min(100, (u.hp / u.maxHp) * 100)) : 0;
        const enPct = u.alive ? Math.max(0, Math.min(100, (u.energy / u.maxEnergy) * 100)) : 0;
        ref.hpFill.style.width = `${hpPct}%`;
        ref.enFill.style.width = `${enPct}%`;
        const isReady = u.alive && u.energy >= u.maxEnergy && u.stunRemainingSec <= 0 && u.frozenRemainingSec <= 0;
        ref.btn.classList.toggle('dead', !u.alive);
        ref.btn.classList.toggle('ult-ready', isReady);
        ref.readyTag.style.display = isReady ? 'inline-block' : 'none';
      }
    };

    const renderPostStatsBox = (container: HTMLElement) => {
      if (!sim) return;
      container.replaceChildren();
      const tabs = document.createElement('div');
      tabs.className = 'control-group';
      tabs.style.marginBottom = '6px';

      (['damage', 'heal', 'taken'] as const).forEach((m) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `btn btn-sm ${postStatMode === m ? 'btn-primary' : ''}`;
        b.textContent = m === 'damage' ? 'Damage' : m === 'heal' ? 'Healing' : 'Taken';
        b.addEventListener('click', () => {
          postStatMode = m;
          renderPostStatsBox(container);
        });
        tabs.appendChild(b);
      });

      const getVal = (u: CombatUnit) =>
        postStatMode === 'damage' ? u.damageDealt : postStatMode === 'heal' ? u.healingDone : u.damageTaken;
      const maxVal = Math.max(1, ...sim.units.map(getVal));
      const list = document.createElement('div');
      list.className = 'telemetry-list';
      for (const u of sim.units) {
        const v = getVal(u);
        const row = document.createElement('div');
        row.className = 'telemetry-row';
        const nm = document.createElement('span');
        nm.textContent = u.name;
        nm.style.color = u.team === 'player' ? '#6EE7B7' : '#FDA4AF';
        nm.style.overflow = 'hidden';
        nm.style.textOverflow = 'ellipsis';
        nm.style.whiteSpace = 'nowrap';
        const track = document.createElement('div');
        track.className = 'telemetry-bar-track';
        const fill = document.createElement('div');
        fill.className = 'telemetry-bar-fill';
        fill.style.width = `${Math.round((v / maxVal) * 100)}%`;
        fill.style.background =
          postStatMode === 'heal' ? '#34D399' : u.team === 'player' ? '#F59E0B' : '#F43F5E';
        track.appendChild(fill);
        const val = document.createElement('span');
        val.className = 'tabular-nums';
        val.style.textAlign = 'right';
        val.textContent = v.toLocaleString();
        row.append(nm, track, val);
        list.appendChild(row);
      }
      container.append(tabs, list);
    };

    const showOutcome = () => {
      if (!sim) return;
      const won = sim.winner === 'player';
      overlay.className = `arena-overlay ${won ? 'win' : 'loss'}`;
      overlay.style.display = 'flex';
      overlay.replaceChildren();

      const heading = document.createElement('h3');
      heading.textContent = won ? 'VICTORY!' : 'DEFEAT';

      const summary = document.createElement('p');
      summary.className = 'muted tabular-nums';
      summary.style.margin = '0';
      summary.style.textAlign = 'center';

      if (won) {
        const isFirst = stageDef.stage > state.highestClearedStage;
        const goldGain = stageDef.clearGold + (isFirst ? stageDef.firstClearGold : 0);
        const xpGain = stageDef.clearXp;
        const tixGain = isFirst ? stageDef.firstClearTickets : 0;
        if (!resultHandled) {
          resultHandled = true;
          state.gold += goldGain;
          state.xp += xpGain;
          state.tickets += tixGain;
          if (stageDef.stage > state.highestClearedStage) {
            state.highestClearedStage = stageDef.stage;
          }
          droppedGear = rollStageGearDrop(
            stageDef.stage,
            createRng(Date.now() + stageDef.stage),
            `drop_s${stageDef.stage}_${Date.now()}`,
          );
          state.gearInventory[droppedGear.id] = droppedGear;
          ctx.onStateChanged();
        }
        summary.textContent = `${sim.timeSec.toFixed(1)}s · +${goldGain}G · +${xpGain}XP${tixGain > 0 ? ` · +${tixGain} Tix` : ''}${droppedGear ? ` · ${droppedGear.name}` : ''}`;
      } else {
        summary.textContent = `Defeated at ${sim.timeSec.toFixed(1)}s · Level heroes, equip gear, or time your Ults!`;
      }

      const statsBox = document.createElement('div');
      statsBox.className = 'post-stats-box';
      renderPostStatsBox(statsBox);

      const btnRow = document.createElement('div');
      btnRow.className = 'control-group';

      const retryBtn = document.createElement('button');
      retryBtn.type = 'button';
      retryBtn.className = 'btn btn-sm';
      retryBtn.textContent = 'Retry';
      retryBtn.addEventListener('click', () => renderLiveBattle(true));

      const hubBtn = document.createElement('button');
      hubBtn.type = 'button';
      hubBtn.className = 'btn btn-sm';
      hubBtn.textContent = 'Campaign';
      hubBtn.addEventListener('click', () => {
        screen = 'hub';
        renderHub();
      });

      btnRow.append(retryBtn, hubBtn);

      if (won) {
        const nextStageBtn = document.createElement('button');
        nextStageBtn.type = 'button';
        nextStageBtn.className = 'btn btn-emerald btn-sm';
        nextStageBtn.textContent = `Next S${stageDef.stage + 1}`;
        nextStageBtn.addEventListener('click', () => {
          state.currentStage += 1;
          ctx.onStateChanged();
          renderLiveBattle(true);
        });
        btnRow.appendChild(nextStageBtn);

        if (state.autoNextStage) {
          window.setTimeout(() => {
            if (destroyed || screen !== 'live') return;
            state.currentStage += 1;
            ctx.onStateChanged();
            renderLiveBattle(true);
          }, 1200);
        }
      }

      overlay.append(heading, summary, statsBox, btnRow);
    };

    pauseBtn.addEventListener('click', () => {
      if (!sim || sim.finished) return;
      isRunning = !isRunning;
      pauseBtn.textContent = isRunning ? '||' : '▶';
    });

    autoBtn.addEventListener('click', () => {
      autoCastPlayer = !autoCastPlayer;
      if (sim) sim.autoCastPlayer = autoCastPlayer;
      autoBtn.classList.toggle('auto-on', autoCastPlayer);
      autoBtn.textContent = autoCastPlayer ? 'AUTO' : 'MAN';
    });

    speedBtn.addEventListener('click', () => {
      state.battleSpeed = state.battleSpeed === 1 ? 2 : 1;
      speedBtn.textContent = `${state.battleSpeed}x`;
      ctx.onStateChanged();
    });

    modeBtn.addEventListener('click', () => {
      use3D = !use3D;
      initArenaRenderer();
    });

    syncLiveHud();

    onFrameTick = (dtSec) => {
      if (!sim) return;
      if (isRunning && !sim.finished) {
        accumulatorMs += dtSec * 1000 * state.battleSpeed;
        while (accumulatorMs >= rules.combat.tickMs && !sim.finished) {
          const evs = sim.stepTick();
          renderer2d?.ingestEvents(evs, sim);
          renderer3d?.ingestEvents(evs, sim);
          accumulatorMs -= rules.combat.tickMs;
        }
        syncLiveHud();
        if (sim.finished) {
          isRunning = false;
          pauseBtn.textContent = '▶';
          showOutcome();
        }
      }
      if (sim.finished && overlay.style.display === 'none') {
        isRunning = false;
        pauseBtn.textContent = '▶';
        showOutcome();
      }
      renderer2d?.render(sim, dtSec);
      renderer3d?.render(sim, dtSec);
    };
  };

  renderHub();

  const afkInterval = window.setInterval(() => {
    if (screen === 'hub' && afkTimerEl) {
      const rew = calculateAfkRewards(state, Date.now(), rules);
      afkTimerEl.textContent = `${formatDuration(rew.elapsedSec)} · +${rew.gold.toLocaleString()}G`;
    }
  }, 1000);

  const frame = (nowMs: number) => {
    if (destroyed) return;
    if (lastFrameMs === 0) lastFrameMs = nowMs;
    const dtSec = Math.min(0.1, (nowMs - lastFrameMs) / 1000);
    lastFrameMs = nowMs;
    onFrameTick?.(dtSec);
    rafId = window.requestAnimationFrame(frame);
  };
  rafId = window.requestAnimationFrame(frame);

  return () => {
    destroyed = true;
    window.cancelAnimationFrame(rafId);
    window.clearInterval(afkInterval);
    cleanupRenderers();
  };
}
