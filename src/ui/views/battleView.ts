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
import {
  STORY_CHAPTERS,
  claimChapterMilestone,
  getChapterByNumber,
  getChapterForStage,
  getChapterGateStatus,
  isStageAccessible,
  recommendBestSquad,
  rollStageLoot,
} from '../../engine/story';
import type { TabId } from '../../main';
import type { CombatUnit, GameRules, StageLootRoll, SaveState, UnitDef } from '../../types/game';
import { Arena2DProRenderer } from '../arena2dProRenderer';
import { Arena3DRenderer } from '../arena3dRenderer';
import { showToast } from '../components/toast';
import { createGearIcon, createLootIcon, type LootIconKind } from '../gearIcons';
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

function makeLootChip(kind: LootIconKind, text: string, colorClass = ''): HTMLElement {
  const chip = document.createElement('span');
  chip.className = `loot-chip tabular-nums ${colorClass}`.trim();
  chip.appendChild(createLootIcon(kind, 16));
  const lbl = document.createElement('span');
  lbl.textContent = text;
  chip.appendChild(lbl);
  return chip;
}

function hasClaimableChapterChest(state: SaveState): boolean {
  for (const ch of STORY_CHAPTERS) {
    const midKey = `${ch.chapter}-${ch.midBossStage - ch.startStage + 1}`;
    if (
      state.highestClearedStage >= ch.midBossStage &&
      !state.claimedSubChapterRewards.includes(midKey)
    ) {
      return true;
    }
    if (
      state.highestClearedStage >= ch.bossStage &&
      !state.claimedChapterRewards.includes(ch.chapter)
    ) {
      return true;
    }
  }
  return false;
}

function openAfkChestModal(ctx: BattleViewContext, onAfterClaim: () => void): void {
  const { state, rules } = ctx;
  const rewards = calculateAfkRewards(state, Date.now(), rules);
  const stageScale = Math.max(1, state.highestClearedStage + 1);
  const goldPerMin = Math.round(rules.afk.baseGoldPerMinute + (stageScale - 1) * rules.afk.goldPerStage);
  const xpPerMin = Math.round(rules.afk.baseXpPerMinute + (stageScale - 1) * rules.afk.xpPerStage);
  const shardsPerHr = Math.round(rules.afk.shardPerHourBase + (stageScale - 1) * rules.afk.shardPerHourPerStage);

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
  sub.textContent = `Idle skirmish generates +${goldPerMin}G/min, +${xpPerMin} Essence/min, +${shardsPerHr} Crystals/hr (up to ${rules.afk.maxOfflineHours}h). Claim 15m+ chests for bonus Gear!`;

  const timerBox = document.createElement('div');
  timerBox.className = 'afk-timer-box';
  const tLbl = document.createElement('span');
  tLbl.className = 'muted';
  tLbl.textContent = 'Accumulated Time';
  const tVal = document.createElement('span');
  tVal.className = 'afk-timer-value';
  tVal.textContent = formatDuration(rewards.elapsedSec) + (rewards.capped ? ' (MAX)' : '');
  timerBox.append(tLbl, tVal);

  const grid = document.createElement('div');
  grid.className = 'afk-loot-grid';
  const addCell = (kind: LootIconKind, lbl: string, val: string, cls: string) => {
    const cell = document.createElement('div');
    cell.className = 'afk-loot-cell';
    const top = document.createElement('div');
    top.style.display = 'flex';
    top.style.alignItems = 'center';
    top.style.gap = '6px';
    top.appendChild(createLootIcon(kind, 18));
    const l = document.createElement('span');
    l.className = 'label';
    l.textContent = lbl;
    top.appendChild(l);
    const v = document.createElement('span');
    v.className = `val ${cls}`;
    v.textContent = val;
    cell.append(top, v);
    grid.appendChild(cell);
  };
  addCell('gold', 'Gold', rewards.gold.toLocaleString(), 'res-gold');
  addCell('xp', 'Level Essence', rewards.xp.toLocaleString(), 'res-xp');
  addCell('shards', 'Arcane Crystals', rewards.shards.toLocaleString(), 'res-shards');
  addCell('tickets', 'Summon Scrolls', rewards.tickets.toLocaleString(), 'res-tickets');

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
  claimBtn.textContent = 'Claim All';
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
      `Claimed AFK: +${claimed.gold}G, +${claimed.xp} Essence, +${claimed.shards} Crystals, +${claimed.tickets} Scroll(s)${gearNote}`,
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

function openChapterMapModal(
  ctx: BattleViewContext,
  onSelectStage: () => void,
): void {
  const { state, rules, units } = ctx;
  const activeInfo = getChapterForStage(state.currentStage);
  let inspectChapter = activeInfo.chapter.chapter;

  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');

  const card = document.createElement('div');
  card.className = 'modal-card modal-card-wide';

  const renderModal = () => {
    card.replaceChildren();
    const ch = getChapterByNumber(inspectChapter);
    const gate = getChapterGateStatus(ch.chapter, state, units, rules);

    const head = document.createElement('div');
    head.className = 'panel-header';
    const heading = document.createElement('h3');
    heading.style.margin = '0';
    heading.textContent = 'Story Mode · World Map';
    const closeTop = document.createElement('button');
    closeTop.type = 'button';
    closeTop.className = 'btn btn-sm';
    closeTop.textContent = '✕';
    closeTop.setAttribute('aria-label', 'Close map');
    closeTop.addEventListener('click', () => backdrop.remove());
    head.append(heading, closeTop);

    // Chapter tabs 1..6 (plus ch 7+ if unlocked/current)
    const maxTabChapter = Math.max(STORY_CHAPTERS.length, activeInfo.chapter.chapter);
    const chTabs = document.createElement('div');
    chTabs.className = 'chapter-tab-strip';
    for (let cNum = 1; cNum <= maxTabChapter; cNum++) {
      const cDef = getChapterByNumber(cNum);
      const cGate = getChapterGateStatus(cNum, state, units, rules);
      const midKey = `${cDef.chapter}-${cDef.midBossStage - cDef.startStage + 1}`;
      const hasChest =
        (state.highestClearedStage >= cDef.midBossStage &&
          !state.claimedSubChapterRewards.includes(midKey)) ||
        (state.highestClearedStage >= cDef.bossStage &&
          !state.claimedChapterRewards.includes(cDef.chapter));

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `chapter-pill-btn ${inspectChapter === cNum ? 'active' : ''} ${cGate.unlocked ? '' : 'locked'}`;
      btn.textContent = cGate.unlocked ? `Ch ${cNum}` : `🔒 Ch ${cNum}`;
      if (hasChest) {
        const dot = document.createElement('span');
        dot.className = 'notif-dot';
        btn.appendChild(dot);
      }
      btn.addEventListener('click', () => {
        inspectChapter = cNum;
        renderModal();
      });
      chTabs.appendChild(btn);
    }

    // Chapter banner
    const banner = document.createElement('div');
    banner.className = 'chapter-banner-box';
    banner.style.borderColor = ch.themeColor;
    const bTitle = document.createElement('strong');
    bTitle.style.color = '#FEF3C7';
    bTitle.textContent = `Chapter ${ch.chapter}: ${ch.name} (${ch.stageCount} Stages)`;
    const bSub = document.createElement('div');
    bSub.className = 'muted';
    bSub.textContent = `${ch.subtitle} · Final Boss: ${ch.bossTitle} (+${ch.completionReward.tickets} Scrolls)`;
    banner.append(bTitle, bSub);

    if (!gate.unlocked && ch.gate) {
      const gateAlert = document.createElement('div');
      gateAlert.className = 'chapter-gate-alert';
      const gHead = document.createElement('strong');
      gHead.textContent = `Unlock Requirement: ${ch.gate.label}`;
      const gReasons = document.createElement('div');
      gReasons.className = 'muted tabular-nums';
      gReasons.textContent = gate.reasons.join(' · ');
      gateAlert.append(gHead, gReasons);
      banner.appendChild(gateAlert);
    }

    // Sub-stage node grid
    const nodeGrid = document.createElement('div');
    nodeGrid.className = 'chapter-stage-grid';
    for (let s = ch.startStage; s <= ch.bossStage; s++) {
      const sub = s - ch.startStage + 1;
      const isBoss = s === ch.bossStage;
      const isMid = s === ch.midBossStage;
      const cleared = s <= state.highestClearedStage;
      const isCurrent = s === state.currentStage;
      const access = isStageAccessible(s, state, units, rules);

      const node = document.createElement('button');
      node.type = 'button';
      node.className = `stage-node-btn ${cleared ? 'cleared' : ''} ${isCurrent ? 'current' : ''} ${isBoss ? 'boss' : isMid ? 'midboss' : ''}`;
      node.disabled = !access.allowed && !cleared;
      node.innerHTML = `<span class="node-num">${ch.chapter}-${sub}</span><span class="node-tag">${isBoss ? '👑 BOSS' : isMid ? '⚔ ELITE' : cleared ? '✓' : access.allowed ? '▶' : '🔒'}</span>`;
      node.addEventListener('click', () => {
        if (!access.allowed && !cleared) {
          showToast(access.reason ?? 'Stage locked.', 'error');
          return;
        }
        state.currentStage = s;
        ctx.onStateChanged();
        backdrop.remove();
        onSelectStage();
      });
      nodeGrid.appendChild(node);
    }

    // Chapter Milestone Chests (Mid-Chapter + Final Boss Completion)
    const milestones = document.createElement('div');
    milestones.className = 'chapter-milestones';

    const midSubNum = ch.midBossStage - ch.startStage + 1;
    const midKey = `${ch.chapter}-${midSubNum}`;
    const midCleared = state.highestClearedStage >= ch.midBossStage;
    const midClaimed = state.claimedSubChapterRewards.includes(midKey);

    const makeMilestoneCard = (
      titleTxt: string,
      rewardTxt: string,
      unlocked: boolean,
      claimed: boolean,
      kind: 'mid' | 'complete',
    ) => {
      const box = document.createElement('div');
      box.className = `milestone-card ${unlocked && !claimed ? 'ready' : ''}`;
      const info = document.createElement('div');
      const t = document.createElement('strong');
      t.style.fontSize = '0.78rem';
      t.textContent = titleTxt;
      const r = document.createElement('div');
      r.className = 'muted tabular-nums';
      r.textContent = rewardTxt;
      info.append(t, r);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn btn-sm ${claimed ? '' : unlocked ? 'btn-primary' : ''}`;
      btn.disabled = !unlocked || claimed;
      btn.textContent = claimed ? 'Claimed ✓' : unlocked ? 'Claim Chest' : 'Locked';
      btn.addEventListener('click', () => {
        const res = claimChapterMilestone(state, ch.chapter, kind, units);
        if (res.ok) ctx.onStateChanged();
        showToast(res.message, res.ok ? 'success' : 'error');
        renderModal();
        onSelectStage();
      });
      box.append(info, btn);
      return box;
    };

    milestones.append(
      makeMilestoneCard(
        `Sub-Chapter Chest (${ch.chapter}-${midSubNum})`,
        `+${ch.midReward.gold}G · +${ch.midReward.xp} XP · +${ch.midReward.tickets} Scroll(s)`,
        midCleared,
        midClaimed,
        'mid',
      ),
      makeMilestoneCard(
        `Chapter ${ch.chapter} Boss Clear Chest`,
        `+${ch.completionReward.tickets} Scrolls · +${ch.completionReward.gold}G · ${ch.completionReward.gearRarity.toUpperCase()} Gear`,
        state.highestClearedStage >= ch.bossStage,
        state.claimedChapterRewards.includes(ch.chapter),
        'complete',
      ),
    );

    card.append(head, chTabs, banner, nodeGrid, milestones);
  };

  renderModal();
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
  let lastLootRoll: StageLootRoll | null = null;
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
  let autoContinueIntervalId: number | null = null;

  const clearAutoContinue = () => {
    if (autoContinueIntervalId !== null) {
      window.clearInterval(autoContinueIntervalId);
      autoContinueIntervalId = null;
    }
  };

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
    clearAutoContinue();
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
    const chInfo = getChapterForStage(stageDef.stage);
    const gate = getChapterGateStatus(chInfo.chapter.chapter, state, units, rules);
    const access = isStageAccessible(stageDef.stage, state, units, rules);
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

    // Top Floating Story Banner
    const topBanner = document.createElement('div');
    topBanner.className = 'hub-top-banner';

    const storyHeadRow = document.createElement('div');
    storyHeadRow.className = 'story-chapter-bar';

    const chBadge = document.createElement('span');
    chBadge.className = 'story-chapter-pill';
    chBadge.style.borderColor = chInfo.chapter.themeColor;
    chBadge.textContent = `Chapter ${chInfo.chapter.chapter} · ${chInfo.chapter.name}`;

    const mapBtn = document.createElement('button');
    mapBtn.type = 'button';
    mapBtn.className = 'btn btn-sm btn-primary story-map-btn';
    mapBtn.textContent = 'Story Map';
    if (hasClaimableChapterChest(state)) {
      const dot = document.createElement('span');
      dot.className = 'notif-dot';
      mapBtn.appendChild(dot);
    }
    mapBtn.addEventListener('click', () => openChapterMapModal(ctx, renderHub));

    storyHeadRow.append(chBadge, mapBtn);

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
    titleBox.className = `stage-title-box ${stageDef.isBoss ? 'boss-stage' : ''}`;
    const stageTitle = document.createElement('h2');
    stageTitle.className = 'stage-title';
    stageTitle.textContent = `${chInfo.chapter.chapter}-${chInfo.subStage}: ${stageDef.name}${stageDef.isBoss ? ' [BOSS]' : stageDef.isMidBoss ? ' [ELITE]' : ''}`;
    const zoneEl = document.createElement('div');
    zoneEl.className = 'stage-zone tabular-nums';
    zoneEl.textContent = `Stage ${chInfo.subStage}/${chInfo.chapter.stageCount} · Squad PWR ${squadPowerInfo.totalPower.toLocaleString()}${stageDef.isBoss ? ` · Boss Scroll x${stageDef.firstClearTickets}` : ''}`;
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

    // Sub-stage progress pips across current Chapter
    const pipStrip = document.createElement('div');
    pipStrip.className = 'chapter-pip-strip';
    for (let s = chInfo.chapter.startStage; s <= chInfo.chapter.bossStage; s++) {
      const pip = document.createElement('span');
      const isBoss = s === chInfo.chapter.bossStage;
      const isMid = s === chInfo.chapter.midBossStage;
      const isClear = s <= state.highestClearedStage;
      const isCur = s === stageDef.stage;
      pip.className = `chapter-pip ${isClear ? 'cleared' : ''} ${isCur ? 'current' : ''} ${isBoss ? 'boss' : isMid ? 'midboss' : ''}`;
      pip.title = `${chInfo.chapter.chapter}-${s - chInfo.chapter.startStage + 1}`;
      pipStrip.appendChild(pip);
    }

    const synBar = document.createElement('div');
    synBar.className = 'synergy-bar';
    for (const syn of squadPowerInfo.synergies) {
      const chip = document.createElement('span');
      chip.className = 'synergy-chip';
      chip.textContent = syn.name;
      synBar.appendChild(chip);
    }

    topBanner.append(storyHeadRow, pillRow, pipStrip, synBar);

    // Chapter Unlock Gate banner if locked
    if (!gate.unlocked && chInfo.chapter.gate) {
      const gateCard = document.createElement('div');
      gateCard.className = 'hub-gate-card';
      const gTitle = document.createElement('strong');
      gTitle.textContent = `🔒 Chapter ${chInfo.chapter.chapter} Locked`;
      const gDesc = document.createElement('div');
      gDesc.className = 'muted tabular-nums';
      gDesc.textContent = gate.reasons.join(' · ');
      const gBtns = document.createElement('div');
      gBtns.className = 'control-group';

      const chestQuick = document.createElement('button');
      chestQuick.type = 'button';
      chestQuick.className = 'btn btn-sm btn-primary';
      chestQuick.textContent = 'AFK Chest';
      chestQuick.addEventListener('click', () => openAfkChestModal(ctx, renderHub));

      const tavernQuick = document.createElement('button');
      tavernQuick.type = 'button';
      tavernQuick.className = 'btn btn-sm btn-arcane';
      tavernQuick.textContent = 'Tavern';
      tavernQuick.addEventListener('click', () => ctx.onNavigateTab?.('summon'));

      const heroQuick = document.createElement('button');
      heroQuick.type = 'button';
      heroQuick.className = 'btn btn-sm btn-emerald';
      heroQuick.textContent = 'Heroes';
      heroQuick.addEventListener('click', () => ctx.onNavigateTab?.('squad'));

      gBtns.append(chestQuick, tavernQuick, heroQuick);
      gateCard.append(gTitle, gDesc, gBtns);
      topBanner.appendChild(gateCard);
    }

    // Bottom Utility Bar + Live AFK Bounty Chest + BEGIN BATTLE CTA
    const bottomCta = document.createElement('div');
    bottomCta.className = 'hub-bottom-cta';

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
    histLink.innerHTML = '<span>📜</span><span>Versions</span>';

    utilRow.append(fastAfkBtn, crystalBtn, formBtn, histLink);

    const chestBtn = document.createElement('button');
    chestBtn.type = 'button';
    chestBtn.className = 'afk-chest-float';
    const chestIcon = document.createElement('span');
    chestIcon.className = 'afk-chest-icon';
    chestIcon.appendChild(createLootIcon('chest', 28));
    const chestMeta = document.createElement('div');
    chestMeta.className = 'afk-chest-meta';
    const chestLbl = document.createElement('span');
    chestLbl.className = 'afk-chest-label';
    chestLbl.textContent = 'AFK Bounty Chest · Live Grind';
    afkTimerEl = document.createElement('span');
    afkTimerEl.className = 'afk-chest-timer';
    chestMeta.append(chestLbl, afkTimerEl);
    chestBtn.append(chestIcon, chestMeta);
    chestBtn.addEventListener('click', () => openAfkChestModal(ctx, refreshHubAfkTimer));

    const beginBtn = document.createElement('button');
    beginBtn.type = 'button';
    beginBtn.className = `btn ${stageDef.isBoss ? 'btn-danger' : 'btn-primary'} begin-battle-btn`;
    beginBtn.textContent = !access.allowed
      ? `LOCKED · ${gate.progressText}`
      : stageDef.isBoss
        ? `CHALLENGE BOSS (${chInfo.chapter.chapter}-${chInfo.subStage})`
        : `BEGIN BATTLE (${chInfo.chapter.chapter}-${chInfo.subStage})`;
    beginBtn.addEventListener('click', () => {
      if (!access.allowed) {
        showToast(access.reason ?? 'Meet Chapter unlock requirements first.', 'error');
        return;
      }
      screen = 'prep';
      renderPrep();
    });

    bottomCta.append(utilRow, chestBtn, beginBtn);
    wrap.append(topBanner, bottomCta);
    root.appendChild(wrap);

    const refreshHubAfkTimer = () => {
      if (!afkTimerEl) return;
      const rew = calculateAfkRewards(state, Date.now(), rules);
      afkTimerEl.textContent = `${formatDuration(rew.elapsedSec)} · +${rew.gold.toLocaleString()}G · +${rew.xp.toLocaleString()} XP`;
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
    const chInfo = getChapterForStage(stageDef.stage);
    const squadPower = computeSquadPower(state, rules, units);
    const enemyPower = computeEnemyPower(state.currentStage);

    const panel = document.createElement('section');
    panel.className = 'panel';

    const head = document.createElement('div');
    head.className = 'panel-header';
    const title = document.createElement('h2');
    title.className = 'panel-title';
    title.textContent = `Prepare · Ch ${chInfo.chapter.chapter}-${chInfo.subStage}: ${stageDef.name}`;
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
    vsTxt.textContent = stageDef.isBoss ? 'BOSS' : 'VS';
    const eSide = document.createElement('strong');
    eSide.style.color = '#FB7185';
    eSide.textContent = `Dire PWR ${enemyPower.toLocaleString()}`;
    vsBar.append(pSide, vsTxt, eSide);

    // Stage Rewards Preview Strip
    const dropStrip = document.createElement('div');
    dropStrip.className = 'prep-drops-row';
    dropStrip.append(
      makeLootChip('gold', `~${stageDef.clearGold}+G`, 'res-gold'),
      makeLootChip('xp', `~${stageDef.clearXp}+ Essence`, 'res-xp'),
      makeLootChip('shards', stageDef.isBoss ? 'Crystals Guaranteed' : 'Random Crystals', 'res-shards'),
    );
    if (stageDef.firstClearTickets > 0 && stageDef.stage > state.highestClearedStage) {
      dropStrip.appendChild(
        makeLootChip('tickets', `+${stageDef.firstClearTickets} Scrolls!`, 'res-tickets'),
      );
    }

    const enemyLbl = document.createElement('div');
    enemyLbl.className = 'slot-tag';
    enemyLbl.style.marginBottom = '5px';
    enemyLbl.textContent = stageDef.isBoss ? 'Chapter Boss Formation' : 'Enemy Lineup';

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

    // Player header + Recommended Squad button!
    const playerHeadRow = document.createElement('div');
    playerHeadRow.style.display = 'flex';
    playerHeadRow.style.justifyContent = 'space-between';
    playerHeadRow.style.alignItems = 'center';
    playerHeadRow.style.gap = '8px';
    playerHeadRow.style.marginBottom = '5px';

    const playerLbl = document.createElement('div');
    playerLbl.className = 'slot-tag';
    playerLbl.textContent = 'Your 5v5 Formation';

    const recBtn = document.createElement('button');
    recBtn.type = 'button';
    recBtn.className = 'btn btn-sm btn-arcane';
    recBtn.textContent = '★ Recommended Squad';
    recBtn.addEventListener('click', () => {
      const rec = recommendBestSquad(state, stageDef, rules, units);
      state.squad = rec.squad;
      ctx.onStateChanged();
      showToast(rec.reason, 'success');
      renderPrep();
    });
    playerHeadRow.append(playerLbl, recBtn);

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

    const synBar = document.createElement('div');
    synBar.className = 'synergy-bar';
    synBar.style.marginBottom = '8px';
    for (const syn of squadPower.synergies) {
      const chip = document.createElement('span');
      chip.className = 'synergy-chip';
      chip.textContent = syn.name;
      synBar.appendChild(chip);
    }

    const pickerLbl = document.createElement('div');
    pickerLbl.className = 'slot-tag';
    pickerLbl.textContent = `Tap Hero to Assign Slot #${prepSelectedSlot + 1}`;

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

    // Auto-continue 5s option + Launch CTA
    const autoRow = document.createElement('label');
    autoRow.className = 'auto-continue-toggle';
    const autoCheck = document.createElement('input');
    autoCheck.type = 'checkbox';
    autoCheck.checked = state.autoNextStage;
    autoCheck.addEventListener('change', () => {
      state.autoNextStage = autoCheck.checked;
      ctx.onStateChanged();
    });
    const autoTxt = document.createElement('span');
    autoTxt.textContent = 'Auto-Continue Next Stage (5s AFK countdown on win)';
    autoRow.append(autoCheck, autoTxt);

    const ctaRow = document.createElement('div');
    ctaRow.style.display = 'flex';
    ctaRow.style.gap = '8px';
    ctaRow.style.marginTop = '8px';

    const editHeroesBtn = document.createElement('button');
    editHeroesBtn.type = 'button';
    editHeroesBtn.className = 'btn';
    editHeroesBtn.textContent = 'Heroes';
    editHeroesBtn.addEventListener('click', () => ctx.onNavigateTab?.('squad'));

    const fightBtn = document.createElement('button');
    fightBtn.type = 'button';
    fightBtn.className = 'btn btn-primary';
    fightBtn.style.flex = '1';
    fightBtn.style.minHeight = '44px';
    fightBtn.style.fontSize = '0.98rem';
    fightBtn.textContent = stageDef.isBoss ? 'CHALLENGE BOSS!' : 'FIGHT!';
    fightBtn.addEventListener('click', () => {
      const acc = isStageAccessible(state.currentStage, state, units, rules);
      if (!acc.allowed) {
        showToast(acc.reason ?? 'Stage locked by Chapter Gate.', 'error');
        return;
      }
      screen = 'live';
      renderLiveBattle(true);
    });

    ctaRow.append(editHeroesBtn, fightBtn);
    panel.append(
      head,
      vsBar,
      dropStrip,
      enemyLbl,
      enemyRow,
      playerHeadRow,
      squadDeck,
      synBar,
      pickerLbl,
      pickerStrip,
      autoRow,
      ctaRow,
    );
    root.appendChild(panel);
    onFrameTick = null;
  };

  const renderLiveBattle = (autoStart: boolean) => {
    cleanupRenderers();
    root.replaceChildren();
    const stageDef = getStageDefinition(state.currentStage, rules, units);
    const chInfo = getChapterForStage(stageDef.stage);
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
    lastLootRoll = null;
    accumulatorMs = 0;

    const liveWrap = document.createElement('div');
    liveWrap.className = 'battle-live-wrap';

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

    const autoNextBtn = document.createElement('button');
    autoNextBtn.type = 'button';
    autoNextBtn.className = `btn btn-sm ${state.autoNextStage ? 'btn-emerald' : ''}`;
    autoNextBtn.textContent = state.autoNextStage ? '5s Auto: ON' : '5s Auto: OFF';
    autoNextBtn.addEventListener('click', () => {
      state.autoNextStage = !state.autoNextStage;
      autoNextBtn.className = `btn btn-sm ${state.autoNextStage ? 'btn-emerald' : ''}`;
      autoNextBtn.textContent = state.autoNextStage ? '5s Auto: ON' : '5s Auto: OFF';
      ctx.onStateChanged();
    });

    const modeBtn = document.createElement('button');
    modeBtn.type = 'button';
    modeBtn.className = 'btn btn-sm';
    modeBtn.textContent = use3D ? '3D' : '2D';

    const retreatBtn = document.createElement('button');
    retreatBtn.type = 'button';
    retreatBtn.className = 'btn btn-sm';
    retreatBtn.textContent = 'Exit';
    retreatBtn.addEventListener('click', () => {
      clearAutoContinue();
      isRunning = false;
      screen = 'hub';
      renderHub();
    });

    rightControls.append(autoNextBtn, modeBtn, retreatBtn);
    topHud.append(radCounter, timerLabel, direCounter, rightControls);

    const canvasWrap = document.createElement('div');
    canvasWrap.className = 'arena-canvas-wrap';

    const floatLeft = document.createElement('div');
    floatLeft.className = 'battle-floating-left';
    const pauseBtn = document.createElement('button');
    pauseBtn.type = 'button';
    pauseBtn.className = 'hud-float-btn';
    pauseBtn.textContent = isRunning ? '||' : '▶';
    pauseBtn.title = 'Pause / Resume';
    floatLeft.appendChild(pauseBtn);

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
      timerLabel.textContent = `Ch ${chInfo.chapter.chapter}-${chInfo.subStage} · ${(rules.combat.maxDurationSec - sim.timeSec).toFixed(1)}s`;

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
      clearAutoContinue();
      const won = sim.winner === 'player';
      overlay.className = `arena-overlay ${won ? 'win' : 'loss'}`;
      overlay.style.display = 'flex';
      overlay.replaceChildren();

      const heading = document.createElement('h3');
      heading.textContent = won
        ? stageDef.isBoss
          ? `CHAPTER ${chInfo.chapter.chapter} BOSS DEFEATED!`
          : 'VICTORY!'
        : 'DEFEAT';

      const subTime = document.createElement('div');
      subTime.className = 'muted tabular-nums';
      subTime.textContent = won
        ? `Ch ${chInfo.chapter.chapter}-${chInfo.subStage} cleared in ${sim.timeSec.toFixed(1)}s`
        : `Defeated at ${sim.timeSec.toFixed(1)}s — collect AFK Chest, upgrade Heroes, or try Recommended Squad!`;

      overlay.append(heading, subTime);

      if (won) {
        const isFirst = stageDef.stage > state.highestClearedStage;
        if (!resultHandled) {
          resultHandled = true;
          lastLootRoll = rollStageLoot(stageDef, isFirst, createRng(Date.now() + stageDef.stage));
          state.gold += lastLootRoll.gold;
          state.xp += lastLootRoll.xp;
          state.shards += lastLootRoll.shards;
          state.tickets += lastLootRoll.tickets;
          if (lastLootRoll.gear) {
            state.gearInventory[lastLootRoll.gear.id] = lastLootRoll.gear;
          }
          if (stageDef.stage > state.highestClearedStage) {
            state.highestClearedStage = stageDef.stage;
          }
          ctx.onStateChanged();
        }

        if (lastLootRoll) {
          const lootBox = document.createElement('div');
          lootBox.className = 'outcome-loot-row';
          lootBox.append(
            makeLootChip('gold', `+${lastLootRoll.gold.toLocaleString()}G`, 'res-gold'),
            makeLootChip('xp', `+${lastLootRoll.xp.toLocaleString()} Essence`, 'res-xp'),
          );
          if (lastLootRoll.shards > 0) {
            lootBox.appendChild(makeLootChip('shards', `+${lastLootRoll.shards} Crystals`, 'res-shards'));
          }
          if (lastLootRoll.tickets > 0) {
            lootBox.appendChild(makeLootChip('tickets', `+${lastLootRoll.tickets} Scroll${lastLootRoll.tickets > 1 ? 's' : ''}`, 'res-tickets'));
          }
          if (lastLootRoll.gear) {
            const gChip = document.createElement('span');
            gChip.className = 'loot-chip';
            gChip.appendChild(createGearIcon(lastLootRoll.gear.slot, lastLootRoll.gear.rarity, 20));
            const gLbl = document.createElement('span');
            gLbl.textContent = lastLootRoll.gear.name;
            gChip.appendChild(gLbl);
            lootBox.appendChild(gChip);
          }
          overlay.appendChild(lootBox);
        }

        if (hasClaimableChapterChest(state)) {
          const chestNote = document.createElement('div');
          chestNote.className = 'chapter-chest-notice';
          chestNote.textContent = '★ Story Milestone Chest unlocked! Claim it in Story Map.';
          overlay.appendChild(chestNote);
        }
      }

      const nextStageNum = stageDef.stage + 1;
      const nextAccess = won ? isStageAccessible(nextStageNum, state, units, rules) : null;
      const nextChInfo = getChapterForStage(nextStageNum);

      // 5-second Auto-Continue banner or Chapter Lock notice
      if (won && nextAccess && !nextAccess.allowed) {
        const lockBox = document.createElement('div');
        lockBox.className = 'hub-gate-card';
        const lTitle = document.createElement('strong');
        lTitle.textContent = `Chapter ${nextChInfo.chapter.chapter} Gate Reached`;
        const lDesc = document.createElement('div');
        lDesc.className = 'muted tabular-nums';
        lDesc.textContent = `${nextAccess.reason ?? 'Raise stronger heroes to unlock next chapter.'} (Auto-Continue paused)`;
        const lBtns = document.createElement('div');
        lBtns.className = 'control-group';

        const tavBtn = document.createElement('button');
        tavBtn.type = 'button';
        tavBtn.className = 'btn btn-sm btn-arcane';
        tavBtn.textContent = 'Summon Heroes';
        tavBtn.addEventListener('click', () => {
          clearAutoContinue();
          ctx.onNavigateTab?.('summon');
        });
        const heroBtn = document.createElement('button');
        heroBtn.type = 'button';
        heroBtn.className = 'btn btn-sm btn-emerald';
        heroBtn.textContent = 'Level Heroes';
        heroBtn.addEventListener('click', () => {
          clearAutoContinue();
          ctx.onNavigateTab?.('squad');
        });
        lBtns.append(tavBtn, heroBtn);
        lockBox.append(lTitle, lDesc, lBtns);
        overlay.appendChild(lockBox);
      } else if (won && state.autoNextStage && nextAccess?.allowed) {
        const autoBanner = document.createElement('div');
        autoBanner.className = 'auto-countdown-box';

        let remainingSec = 5;
        const cdRow = document.createElement('div');
        cdRow.style.display = 'flex';
        cdRow.style.justifyContent = 'space-between';
        cdRow.style.alignItems = 'center';
        cdRow.style.gap = '8px';

        const cdText = document.createElement('strong');
        cdText.className = 'tabular-nums';
        cdText.textContent = `Auto-continuing to Ch ${nextChInfo.chapter.chapter}-${nextChInfo.subStage} in ${remainingSec}s...`;

        const cancelCdBtn = document.createElement('button');
        cancelCdBtn.type = 'button';
        cancelCdBtn.className = 'btn btn-sm';
        cancelCdBtn.textContent = 'Cancel';
        cancelCdBtn.addEventListener('click', () => {
          clearAutoContinue();
          autoBanner.remove();
        });
        cdRow.append(cdText, cancelCdBtn);

        const barTrack = document.createElement('div');
        barTrack.className = 'progress-track';
        const barFill = document.createElement('div');
        barFill.className = 'progress-fill';
        barFill.style.width = '100%';
        barFill.style.background = '#10B981';
        barFill.style.transition = 'width 0.9s linear';
        barTrack.appendChild(barFill);

        autoBanner.append(cdRow, barTrack);
        overlay.appendChild(autoBanner);

        autoContinueIntervalId = window.setInterval(() => {
          if (destroyed || screen !== 'live') {
            clearAutoContinue();
            return;
          }
          remainingSec -= 1;
          barFill.style.width = `${Math.max(0, (remainingSec / 5) * 100)}%`;
          if (remainingSec <= 0) {
            clearAutoContinue();
            state.currentStage = nextStageNum;
            ctx.onStateChanged();
            renderLiveBattle(true);
            return;
          }
          cdText.textContent = `Auto-continuing to Ch ${nextChInfo.chapter.chapter}-${nextChInfo.subStage} in ${remainingSec}s...`;
        }, 1000);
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
      retryBtn.addEventListener('click', () => {
        clearAutoContinue();
        renderLiveBattle(true);
      });

      const hubBtn = document.createElement('button');
      hubBtn.type = 'button';
      hubBtn.className = 'btn btn-sm';
      hubBtn.textContent = 'Campaign';
      hubBtn.addEventListener('click', () => {
        clearAutoContinue();
        screen = 'hub';
        renderHub();
      });

      btnRow.append(retryBtn, hubBtn);

      if (!won) {
        const prepBtn = document.createElement('button');
        prepBtn.type = 'button';
        prepBtn.className = 'btn btn-arcane btn-sm';
        prepBtn.textContent = 'Recommended Squad';
        prepBtn.addEventListener('click', () => {
          const rec = recommendBestSquad(state, stageDef, rules, units);
          state.squad = rec.squad;
          ctx.onStateChanged();
          showToast(rec.reason, 'success');
          screen = 'prep';
          renderPrep();
        });
        btnRow.appendChild(prepBtn);
      } else if (nextAccess?.allowed) {
        const nextStageBtn = document.createElement('button');
        nextStageBtn.type = 'button';
        nextStageBtn.className = 'btn btn-emerald btn-sm';
        nextStageBtn.textContent = `Next (${nextChInfo.chapter.chapter}-${nextChInfo.subStage})`;
        nextStageBtn.addEventListener('click', () => {
          clearAutoContinue();
          state.currentStage = nextStageNum;
          ctx.onStateChanged();
          renderLiveBattle(true);
        });
        btnRow.appendChild(nextStageBtn);
      }

      overlay.append(statsBox, btnRow);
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
      const vfxSpeed = isRunning ? state.battleSpeed : sim.finished ? 1 : 0;
      renderer2d?.render(sim, dtSec, vfxSpeed);
      renderer3d?.render(sim, dtSec, vfxSpeed);
    };
  };

  renderHub();

  const afkInterval = window.setInterval(() => {
    if (screen === 'hub' && afkTimerEl) {
      const rew = calculateAfkRewards(state, Date.now(), rules);
      afkTimerEl.textContent = `${formatDuration(rew.elapsedSec)} · +${rew.gold.toLocaleString()}G · +${rew.xp.toLocaleString()} XP`;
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
    clearAutoContinue();
    window.cancelAnimationFrame(rafId);
    window.clearInterval(afkInterval);
    cleanupRenderers();
  };
}
