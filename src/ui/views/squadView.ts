import { getHeroLore } from '../../data/heroLore';
import { getStageDefinition } from '../../engine/afk';
import {
  autoEquipBestGear,
  computeGearBonusStats,
  equipGear,
  getEquippedOwnerMap,
  getGearUpgradeCost,
  getScaledGearStats,
  unequipGear,
  upgradeGearItem,
} from '../../engine/gear';
import {
  ascendUnit,
  computeUnitStats,
  getAscensionLabel,
  getEffectiveHeroLevel,
  getLevelCap,
  getLevelUpCost,
  getNextAscensionTarget,
  getUnlockedSkills,
  getUnitMap,
  levelUpUnit,
  resetHeroProgress,
} from '../../engine/progression';
import { recommendBestSquad } from '../../engine/story';
import type { TabId } from '../../main';
import type { GameRules, GearSlot, PrimaryAttr, Rarity, SaveState, UnitDef } from '../../types/game';
import { showConfirmModal, showToast } from '../components/toast';
import { createGearIcon, createLootIcon } from '../gearIcons';
import { mountHero3dViewer } from '../hero3dViewer';
import {
  createAttrBadge,
  createFullHeroIllustration,
  createPortraitContainer,
  createRarityBadge,
  createRoleBadge,
  formatStars,
} from '../unitVisuals';

export interface SquadViewContext {
  state: SaveState;
  rules: GameRules;
  units: readonly UnitDef[];
  wideMode: boolean;
  onStateChanged: () => void;
  onNavigateTab?: (tab: TabId) => void;
}

type DetailTab = 'stats' | 'gear' | 'skills';

let selectedSlotIndex = 0;
let inspectedUnitId = 'axe';
let showingDetailMobile = false;
let detailTab: DetailTab = 'stats';
let attrFilter: 'ALL' | PrimaryAttr = 'ALL';
let rarityFilter: 'ALL' | Rarity = 'ALL';
let ownedOnly = false;
let pendingStatGainText: string | null = null;
let levelPulseActive = false;

function openGearSlotModal(
  slot: GearSlot,
  unit: UnitDef,
  ctx: SquadViewContext,
  onDone: () => void,
): void {
  const { state, rules } = ctx;
  const owned = state.owned[unit.id];
  if (!owned) return;

  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');

  const card = document.createElement('div');
  card.className = 'modal-card';

  const heading = document.createElement('h3');
  heading.textContent = `${unit.name} · ${slot.toUpperCase()} Slot`;

  const sub = document.createElement('p');
  sub.className = 'muted';
  sub.textContent = 'Equip or enhance gear for this slot.';

  const list = document.createElement('div');
  list.style.display = 'flex';
  list.style.flexDirection = 'column';
  list.style.gap = '8px';

  const ownerMap = getEquippedOwnerMap(state);
  const currentId = owned.gear[slot];
  const candidates = Object.values(state.gearInventory).filter((g) => g.slot === slot);

  if (candidates.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'muted';
    empty.textContent = 'No gear for this slot yet. Clear Story stages or claim 15m+ AFK chests!';
    list.appendChild(empty);
  } else {
    for (const item of candidates) {
      const st = getScaledGearStats(item, rules);
      const isEquippedHere = currentId === item.id;
      const otherOwner = ownerMap.get(item.id);

      const row = document.createElement('div');
      row.className = `armory-gear-card gear-rarity-${item.rarity}`;

      const iconCol = document.createElement('div');
      iconCol.className = 'armory-icon-col';
      iconCol.appendChild(createGearIcon(item.slot, item.rarity, 44));

      const infoCol = document.createElement('div');
      infoCol.className = 'armory-info-col';

      const top = document.createElement('div');
      top.style.display = 'flex';
      top.style.justifyContent = 'space-between';
      top.style.alignItems = 'center';
      top.style.gap = '6px';
      const title = document.createElement('strong');
      title.style.fontSize = '0.8rem';
      title.textContent = `${item.name} (Lv ${item.level})`;
      const rar = document.createElement('span');
      rar.className = `badge gear-badge-${item.rarity}`;
      rar.textContent = item.rarity.toUpperCase();
      top.append(title, rar);

      const statParts: string[] = [];
      if (st.hp) statParts.push(`+${st.hp} HP`);
      if (st.atk) statParts.push(`+${st.atk} ATK`);
      if (st.def) statParts.push(`+${st.def} DEF`);
      if (st.spd) statParts.push(`+${st.spd} SPD`);
      if (st.critChance) statParts.push(`+${Math.round(st.critChance * 100)}% CRIT`);

      const statsLine = document.createElement('div');
      statsLine.className = 'muted tabular-nums';
      statsLine.textContent =
        statParts.join(' · ') +
        (otherOwner && otherOwner !== unit.id ? ` (On ${otherOwner})` : '');

      const btnRow = document.createElement('div');
      btnRow.className = 'control-group';

      if (isEquippedHere) {
        const unBtn = document.createElement('button');
        unBtn.type = 'button';
        unBtn.className = 'btn btn-sm';
        unBtn.textContent = 'Unequip';
        unBtn.addEventListener('click', () => {
          const res = unequipGear(state, unit.id, slot);
          if (res.ok) ctx.onStateChanged();
          showToast(res.message, 'info');
          backdrop.remove();
          onDone();
        });
        btnRow.appendChild(unBtn);
      } else {
        const eqBtn = document.createElement('button');
        eqBtn.type = 'button';
        eqBtn.className = 'btn btn-emerald btn-sm';
        eqBtn.textContent = 'Equip';
        eqBtn.addEventListener('click', () => {
          const res = equipGear(state, unit.id, item.id);
          if (res.ok) ctx.onStateChanged();
          showToast(res.message, res.ok ? 'success' : 'error');
          backdrop.remove();
          onDone();
        });
        btnRow.appendChild(eqBtn);
      }

      const upCost = getGearUpgradeCost(item.level, rules);
      const upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.className = 'btn btn-primary btn-sm';
      upBtn.disabled = item.level >= rules.gear.maxLevel || state.gold < upCost;
      upBtn.textContent =
        item.level >= rules.gear.maxLevel ? 'Max' : `Enhance (${upCost.toLocaleString()}G)`;
      upBtn.addEventListener('click', () => {
        const res = upgradeGearItem(state, item.id, rules);
        if (res.ok) ctx.onStateChanged();
        showToast(res.message, res.ok ? 'success' : 'error');
        backdrop.remove();
        onDone();
      });
      btnRow.appendChild(upBtn);

      infoCol.append(top, statsLine, btnRow);
      row.append(iconCol, infoCol);
      list.appendChild(row);
    }
  }

  const actions = document.createElement('div');
  actions.className = 'modal-actions';
  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'btn';
  closeBtn.textContent = 'Close';
  closeBtn.addEventListener('click', () => backdrop.remove());
  actions.appendChild(closeBtn);

  card.append(heading, sub, list, actions);
  backdrop.appendChild(card);
  backdrop.addEventListener('click', (ev) => {
    if (ev.target === backdrop) backdrop.remove();
  });
  document.body.appendChild(backdrop);
}

function open3dInspectModal(unit: UnitDef, ctx: SquadViewContext): void {
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');

  const card = document.createElement('div');
  card.className = 'modal-card';

  const heading = document.createElement('h3');
  heading.textContent = `${unit.name} · 3D Model Viewer`;

  const stageHost = document.createElement('div');
  const cleanup3d = mountHero3dViewer(stageHost, unit, ctx.state.customUnitAssets[unit.id]);

  const actions = document.createElement('div');
  actions.className = 'modal-actions';
  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'btn';
  closeBtn.textContent = 'Close';
  const closeAll = () => {
    cleanup3d();
    backdrop.remove();
  };
  closeBtn.addEventListener('click', closeAll);
  actions.appendChild(closeBtn);

  card.append(heading, stageHost, actions);
  backdrop.appendChild(card);
  backdrop.addEventListener('click', (ev) => {
    if (ev.target === backdrop) closeAll();
  });
  document.body.appendChild(backdrop);
}

export function mountSquadView(root: HTMLElement, ctx: SquadViewContext): () => void {
  const { state, rules, units } = ctx;
  const unitMap = getUnitMap(units);

  if (!unitMap.has(inspectedUnitId)) {
    inspectedUnitId = units[0]?.id ?? 'axe';
  }

  const renderDetailSection = (inspected: UnitDef, onRefresh: () => void): HTMLElement => {
    const inspector = document.createElement('section');
    inspector.className = 'panel hero-detail-shell hero-detail-enter';

    const lore = getHeroLore(inspected.id);
    const ownedInspected = state.owned[inspected.id];
    const displayLevel = ownedInspected ? getEffectiveHeroLevel(state, inspected.id, rules) : 1;
    const displayStar = ownedInspected?.star ?? 1;
    const displaySub = ownedInspected?.subTier ?? 0;
    const gearBonus = ownedInspected
      ? computeGearBonusStats(ownedInspected, state.gearInventory, rules)
      : undefined;
    const computed = computeUnitStats(
      inspected,
      displayLevel,
      displayStar,
      rules,
      displaySub,
      gearBonus,
    );
    const unlockedIds = new Set(getUnlockedSkills(inspected, displayLevel, displayStar).map((s) => s.id));

    // Top Navigation Strip inside Hero Page
    const topNav = document.createElement('div');
    topNav.className = 'hero-detail-nav';

    const navLeft = document.createElement('div');
    navLeft.className = 'control-group';
    if (!ctx.wideMode && showingDetailMobile) {
      const backBtn = document.createElement('button');
      backBtn.type = 'button';
      backBtn.className = 'btn btn-sm';
      backBtn.textContent = '‹ Heroes';
      backBtn.addEventListener('click', () => {
        showingDetailMobile = false;
        onRefresh();
      });
      navLeft.appendChild(backBtn);
    }
    const curIdx = units.findIndex((u) => u.id === inspected.id);
    const prevHeroBtn = document.createElement('button');
    prevHeroBtn.type = 'button';
    prevHeroBtn.className = 'btn btn-sm';
    prevHeroBtn.textContent = '◀';
    prevHeroBtn.setAttribute('aria-label', 'Previous hero');
    prevHeroBtn.addEventListener('click', () => {
      const prev = units[(curIdx - 1 + units.length) % units.length]!;
      inspectedUnitId = prev.id;
      pendingStatGainText = null;
      onRefresh();
    });
    const nextHeroBtn = document.createElement('button');
    nextHeroBtn.type = 'button';
    nextHeroBtn.className = 'btn btn-sm';
    nextHeroBtn.textContent = '▶';
    nextHeroBtn.setAttribute('aria-label', 'Next hero');
    nextHeroBtn.addEventListener('click', () => {
      const next = units[(curIdx + 1) % units.length]!;
      inspectedUnitId = next.id;
      pendingStatGainText = null;
      onRefresh();
    });
    navLeft.append(prevHeroBtn, nextHeroBtn);

    const pwrPill = document.createElement('span');
    pwrPill.className = 'power-pill tabular-nums';
    pwrPill.textContent = `PWR ${computed.combatPower.toLocaleString()}`;

    const toggle3dBtn = document.createElement('button');
    toggle3dBtn.type = 'button';
    toggle3dBtn.className = 'btn btn-sm';
    toggle3dBtn.textContent = '3D View';
    toggle3dBtn.addEventListener('click', () => open3dInspectModal(inspected, ctx));

    const navRight = document.createElement('div');
    navRight.className = 'control-group';
    navRight.append(pwrPill, toggle3dBtn);
    topNav.append(navLeft, navRight);

    // Atmospheric Themed Hero Showcase Stage
    const showcase = document.createElement('div');
    showcase.className = `hero-showcase-stage ${levelPulseActive ? 'level-pulse' : ''}`;
    levelPulseActive = false;

    const bgScene = document.createElement('div');
    bgScene.className = 'hero-showcase-bg';
    bgScene.style.backgroundImage = "url('./assets/art/arena_backdrop.webp')";
    bgScene.style.backgroundPosition = 'center';
    bgScene.style.backgroundSize = 'cover';
    const bgOverlay = document.createElement('div');
    bgOverlay.className = 'hero-showcase-tint';
    bgOverlay.style.background = `${lore.backdropTint}`;
    const spotlight = document.createElement('div');
    spotlight.className = 'hero-showcase-spotlight';
    spotlight.style.background = `radial-gradient(circle at 50% 48%, ${lore.accentGlow}44 0%, transparent 66%)`;
    showcase.append(bgScene, bgOverlay, spotlight);

    if (pendingStatGainText) {
      const pop = document.createElement('div');
      pop.className = 'stat-gain-pop';
      pop.textContent = pendingStatGainText;
      showcase.appendChild(pop);
      pendingStatGainText = null;
    }

    const art = createFullHeroIllustration(inspected, state.customUnitAssets[inspected.id]);
    art.classList.add('hero-showcase-art');
    showcase.appendChild(art);

    // Hero Nameplate at Bottom of Showcase
    const nameplate = document.createElement('div');
    nameplate.className = 'hero-showcase-nameplate';
    const nLeft = document.createElement('div');
    const hName = document.createElement('h2');
    hName.className = 'hero-showcase-name';
    hName.textContent = inspected.name;
    const hTitle = document.createElement('div');
    hTitle.className = 'hero-showcase-sub tabular-nums';
    hTitle.textContent = `${inspected.title} · ${lore.realm}`;
    nLeft.append(hName, hTitle);

    const nRight = document.createElement('div');
    nRight.className = 'hero-showcase-badges';
    nRight.append(
      createAttrBadge(inspected.primaryAttr),
      createRarityBadge(inspected.rarity),
      createRoleBadge(inspected.role, inspected.range),
    );
    const starBadge = document.createElement('span');
    starBadge.className = 'star-row';
    starBadge.textContent = ownedInspected ? formatStars(displayStar, displaySub) : 'Locked';
    nRight.appendChild(starBadge);

    nameplate.append(nLeft, nRight);
    showcase.appendChild(nameplate);

    // Clean 3 Sub-Tabs inside Hero Detail
    const subNav = document.createElement('div');
    subNav.className = 'subtab-bar';
    const dTabs: { id: DetailTab; label: string }[] = [
      { id: 'stats', label: 'Stats & Lore' },
      { id: 'gear', label: 'Gear (4)' },
      { id: 'skills', label: `Skills (${unlockedIds.size}/${inspected.skills.length})` },
    ];
    for (const dt of dTabs) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `subtab-btn ${detailTab === dt.id ? 'active' : ''}`;
      btn.textContent = dt.label;
      btn.addEventListener('click', () => {
        detailTab = dt.id;
        onRefresh();
      });
      subNav.appendChild(btn);
    }

    // Tab Body Container
    const tabBody = document.createElement('div');
    tabBody.className = 'hero-detail-body';

    if (detailTab === 'stats') {
      // Dota 2 Primary Attribute Strip
      const attrStrip = document.createElement('div');
      attrStrip.className = 'dota-attr-strip tabular-nums';
      const dotaList: { key: 'str' | 'agi' | 'int'; label: string; base: number; gain: number }[] = [
        { key: 'str', label: 'STR', base: inspected.dotaAttrs.str, gain: inspected.dotaAttrs.strGain },
        { key: 'agi', label: 'AGI', base: inspected.dotaAttrs.agi, gain: inspected.dotaAttrs.agiGain },
        { key: 'int', label: 'INT', base: inspected.dotaAttrs.int, gain: inspected.dotaAttrs.intGain },
      ];
      for (const a of dotaList) {
        const cell = document.createElement('div');
        const isPrim = inspected.primaryAttr === a.key || inspected.primaryAttr === 'uni';
        cell.className = `dota-attr-cell ${isPrim ? 'primary' : ''}`;
        const curVal = Math.round(a.base + (displayLevel - 1) * a.gain * 0.45);
        cell.innerHTML = `<strong>${a.label} ${curVal}</strong><div class="muted" style="font-size:0.64rem">+${a.gain.toFixed(1)}/lv</div>`;
        attrStrip.appendChild(cell);
      }

      // 8-Stat Grid
      const statGrid = document.createElement('div');
      statGrid.className = 'stat-grid tabular-nums';
      const statEntries: [string, string][] = [
        ['Max HP', computed.maxHp.toLocaleString()],
        ['Attack', computed.atk.toLocaleString()],
        ['Armor (DEF)', computed.def.toLocaleString()],
        ['Speed', computed.spd.toLocaleString()],
        ['Crit Rate', `${Math.round(computed.critChance * 100)}%`],
        ['Crit Mult', `${computed.critMult.toFixed(2)}x`],
        ['Energy Rate', `${computed.energyGain.toFixed(2)}x`],
        ['Combat Power', computed.combatPower.toLocaleString()],
      ];
      for (const [k, v] of statEntries) {
        const box = document.createElement('div');
        box.className = 'stat-box';
        const lbl = document.createElement('span');
        lbl.className = 'muted';
        lbl.textContent = k;
        const val = document.createElement('strong');
        val.textContent = v;
        box.append(lbl, val);
        statGrid.appendChild(box);
      }

      // Hero Lore Chronicle Card
      const loreCard = document.createElement('div');
      loreCard.className = 'hero-lore-card';
      const lHead = document.createElement('div');
      lHead.className = 'hero-lore-head';
      lHead.innerHTML = `<span>📜 Hero Lore</span><span class="muted">${lore.realm}</span>`;
      const lQuote = document.createElement('blockquote');
      lQuote.className = 'hero-lore-quote';
      lQuote.textContent = lore.quote;
      const lBio = document.createElement('p');
      lBio.className = 'hero-lore-bio';
      lBio.textContent = lore.bio;
      loreCard.append(lHead, lQuote, lBio);

      // Quick Squad & Refund Utility Row
      const utilRow = document.createElement('div');
      utilRow.className = 'control-group';
      if (ownedInspected) {
        const assignBtn = document.createElement('button');
        assignBtn.type = 'button';
        assignBtn.className = 'btn btn-arcane btn-sm';
        assignBtn.textContent = `Assign Squad Slot #${selectedSlotIndex + 1}`;
        assignBtn.addEventListener('click', () => {
          const currentInSlot = state.squad[selectedSlotIndex];
          const prevSlotOfUnit = state.squad.indexOf(inspected.id);
          if (prevSlotOfUnit !== -1) {
            state.squad[prevSlotOfUnit] = currentInSlot ?? null;
          }
          state.squad[selectedSlotIndex] = inspected.id;
          ctx.onStateChanged();
          showToast(`${inspected.name} assigned to Slot #${selectedSlotIndex + 1}.`, 'success');
          onRefresh();
        });

        const resetCost = rules.progression.resetHeroCostGold;
        const resetHeroBtn = document.createElement('button');
        resetHeroBtn.type = 'button';
        resetHeroBtn.className = 'btn btn-sm';
        resetHeroBtn.textContent = resetCost === 0 ? 'Reset Lv (Free Refund)' : `Reset (${resetCost}G)`;
        resetHeroBtn.disabled =
          ownedInspected.level <= 1 && !Object.values(ownedInspected.gear).some(Boolean);
        resetHeroBtn.addEventListener('click', async () => {
          const ok = await showConfirmModal({
            title: `Reset ${inspected.name}?`,
            body: 'Restores 100% of spent Gold and Level Essence and returns gear to Armory (keeps Stars & Copies).',
            confirmLabel: 'Reset & Refund',
          });
          if (!ok) return;
          const res = resetHeroProgress(state, inspected.id, rules);
          if (res.ok) ctx.onStateChanged();
          showToast(res.message, res.ok ? 'success' : 'error');
          onRefresh();
        });
        utilRow.append(assignBtn, resetHeroBtn);
      }

      tabBody.append(attrStrip, statGrid, loreCard, utilRow);
    } else if (detailTab === 'gear') {
      const gearHead = document.createElement('div');
      gearHead.style.display = 'flex';
      gearHead.style.justifyContent = 'space-between';
      gearHead.style.alignItems = 'center';
      gearHead.style.gap = '8px';
      gearHead.style.marginBottom = '8px';

      const bonusTxt = document.createElement('span');
      bonusTxt.className = 'muted tabular-nums';
      bonusTxt.textContent = gearBonus
        ? `Gear Total: +${gearBonus.hp} HP · +${gearBonus.atk} ATK · +${gearBonus.def} DEF`
        : 'Unlock hero to equip Gear';

      const autoGearBtn = document.createElement('button');
      autoGearBtn.type = 'button';
      autoGearBtn.className = 'btn btn-sm btn-primary';
      autoGearBtn.disabled = !ownedInspected;
      autoGearBtn.textContent = 'Auto-Equip Best';
      autoGearBtn.addEventListener('click', () => {
        const res = autoEquipBestGear(state, inspected.id, rules);
        if (res.ok) ctx.onStateChanged();
        showToast(res.message, res.ok ? 'success' : 'info');
        onRefresh();
      });
      gearHead.append(bonusTxt, autoGearBtn);

      const gearGrid = document.createElement('div');
      gearGrid.className = 'hero-gear-grid';

      const slots: GearSlot[] = ['weapon', 'helm', 'armor', 'boots'];
      for (const slot of slots) {
        const gid = ownedInspected?.gear?.[slot];
        const item = gid ? state.gearInventory[gid] : undefined;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `hero-gear-tile ${item ? `gear-rarity-${item.rarity}` : ''}`;
        btn.disabled = !ownedInspected;

        if (item) {
          btn.appendChild(createGearIcon(slot, item.rarity, 44));
        } else {
          const ghost = document.createElement('div');
          ghost.className = 'gear-empty-icon';
          ghost.textContent = slot.toUpperCase().slice(0, 1);
          btn.appendChild(ghost);
        }

        const meta = document.createElement('div');
        meta.className = 'hero-gear-meta';
        const nm = document.createElement('strong');
        nm.textContent = item ? item.name : `Empty ${slot}`;
        const subLine = document.createElement('span');
        subLine.className = 'muted tabular-nums';
        if (item) {
          const st = getScaledGearStats(item, rules);
          const bits: string[] = [`Lv${item.level}`];
          if (st.atk) bits.push(`+${st.atk} ATK`);
          if (st.hp) bits.push(`+${st.hp} HP`);
          if (st.spd) bits.push(`+${st.spd} SPD`);
          subLine.textContent = bits.join(' · ');
        } else {
          subLine.textContent = '+ Tap to Equip';
        }
        meta.append(nm, subLine);
        btn.appendChild(meta);

        btn.addEventListener('click', () => openGearSlotModal(slot, inspected, ctx, onRefresh));
        gearGrid.appendChild(btn);
      }

      tabBody.append(gearHead, gearGrid);
    } else {
      // Skills Sub-Tab
      const skillList = document.createElement('div');
      skillList.className = 'skill-list';
      inspected.skills.forEach((sk, idx) => {
        const isUnlocked = ownedInspected ? unlockedIds.has(sk.id) : false;
        const item = document.createElement('div');
        item.className = `skill-item ${isUnlocked ? '' : 'locked'}`;
        const sHead = document.createElement('div');
        sHead.className = 'skill-head';
        const sLeft = document.createElement('div');
        sLeft.className = 'control-group';
        const keyBadge = document.createElement('span');
        keyBadge.className = 'badge badge-sr';
        keyBadge.textContent = idx === inspected.skills.length - 1 ? 'ULT' : `S${idx + 1}`;
        const sName = document.createElement('span');
        sName.className = 'skill-name';
        sName.textContent = sk.name;
        sLeft.append(keyBadge, sName);

        const sStatus = document.createElement('span');
        sStatus.className = isUnlocked ? 'badge badge-r' : 'badge badge-spike';
        sStatus.textContent = isUnlocked ? 'Unlocked' : `Lv ${sk.unlockLevel} · ★${sk.unlockStar}`;
        sHead.append(sLeft, sStatus);

        const sDesc = document.createElement('p');
        sDesc.className = 'skill-desc';
        sDesc.textContent = sk.description;
        item.append(sHead, sDesc);
        skillList.appendChild(item);
      });
      tabBody.appendChild(skillList);
    }

    // Dedicated Bottom-Center Level Up & Ascend Dock
    const levelDock = document.createElement('div');
    levelDock.className = 'hero-levelup-dock';

    if (ownedInspected) {
      const cap = getLevelCap(ownedInspected.star, rules, ownedInspected.subTier);
      const lvlCost = getLevelUpCost(ownedInspected.level, rules);
      const nextAsc = getNextAscensionTarget(
        inspected.rarity,
        ownedInspected.star,
        ownedInspected.subTier,
        rules,
      );
      const canGold = state.gold >= lvlCost.gold;
      const canXp = state.xp >= lvlCost.xp;
      const isSynced = displayLevel > ownedInspected.level;

      const topInfo = document.createElement('div');
      topInfo.className = 'level-dock-info tabular-nums';
      const lvLabel = document.createElement('strong');
      lvLabel.textContent = isSynced
        ? `Crystal Sync Lv ${displayLevel} (Base Lv ${ownedInspected.level}/${cap})`
        : `Hero Lv ${ownedInspected.level} / ${cap} · ${getAscensionLabel(ownedInspected.star, ownedInspected.subTier)}`;

      const costWrap = document.createElement('div');
      costWrap.className = 'control-group';
      const gCostEl = document.createElement('span');
      gCostEl.className = `dock-cost-pill ${canGold ? 'ok' : 'short'}`;
      gCostEl.appendChild(createLootIcon('gold', 13));
      gCostEl.appendChild(document.createTextNode(`${lvlCost.gold.toLocaleString()}`));

      const xCostEl = document.createElement('span');
      xCostEl.className = `dock-cost-pill ${canXp ? 'ok' : 'short'}`;
      xCostEl.appendChild(createLootIcon('xp', 13));
      xCostEl.appendChild(document.createTextNode(`${lvlCost.xp.toLocaleString()}`));
      costWrap.append(gCostEl, xCostEl);
      topInfo.append(lvLabel, costWrap);

      const ctaCenterRow = document.createElement('div');
      ctaCenterRow.className = 'level-dock-buttons';

      const handleLevel = (times: number) => {
        const before = computeUnitStats(
          inspected,
          ownedInspected.level,
          ownedInspected.star,
          rules,
          ownedInspected.subTier,
          gearBonus,
        );
        const res = levelUpUnit(state, inspected.id, times, rules);
        if (res.ok) {
          const after = computeUnitStats(
            inspected,
            ownedInspected.level,
            ownedInspected.star,
            rules,
            ownedInspected.subTier,
            gearBonus,
          );
          pendingStatGainText = `+${after.maxHp - before.maxHp} HP · +${after.atk - before.atk} ATK · +${after.def - before.def} DEF`;
          levelPulseActive = true;
          ctx.onStateChanged();
        }
        showToast(res.message, res.ok ? 'success' : 'error');
        onRefresh();
      };

      const lvl5Btn = document.createElement('button');
      lvl5Btn.type = 'button';
      lvl5Btn.className = 'btn btn-sm';
      lvl5Btn.textContent = '+5 Lv';
      lvl5Btn.disabled = ownedInspected.level >= cap;
      lvl5Btn.addEventListener('click', () => handleLevel(5));

      const mainLvlBtn = document.createElement('button');
      mainLvlBtn.type = 'button';
      mainLvlBtn.className = 'btn btn-emerald hero-main-lvl-btn';
      mainLvlBtn.disabled = ownedInspected.level >= cap || !canGold || !canXp;
      mainLvlBtn.textContent =
        ownedInspected.level >= cap ? `CAP Lv ${cap}` : 'LEVEL UP +1';
      mainLvlBtn.addEventListener('click', () => handleLevel(1));

      const ascendBtn = document.createElement('button');
      ascendBtn.type = 'button';
      const canAsc = Boolean(nextAsc && ownedInspected.copies >= nextAsc.copiesNeeded);
      ascendBtn.className = `btn btn-sm ${canAsc ? 'btn-primary' : ''}`;
      ascendBtn.disabled = !canAsc;
      ascendBtn.textContent = nextAsc
        ? `★ ${ownedInspected.copies}/${nextAsc.copiesNeeded}`
        : 'MAX ★';
      ascendBtn.title = nextAsc
        ? `Ascend to ${getAscensionLabel(nextAsc.nextStar, nextAsc.nextSubTier)}`
        : 'Maximum Ascension Reached';
      ascendBtn.addEventListener('click', () => {
        const res = ascendUnit(state, inspected.id, rules, units);
        if (res.ok) {
          levelPulseActive = true;
          ctx.onStateChanged();
        }
        showToast(res.message, res.ok ? 'success' : 'error');
        onRefresh();
      });

      ctaCenterRow.append(lvl5Btn, mainLvlBtn, ascendBtn);
      levelDock.append(topInfo, ctaCenterRow);
    } else {
      const lockInfo = document.createElement('div');
      lockInfo.className = 'muted';
      lockInfo.textContent = `${inspected.name} is locked — summon in Arcane Genie Altar or craft in Card Exchange!`;
      const goTavern = document.createElement('button');
      goTavern.type = 'button';
      goTavern.className = 'btn btn-primary hero-main-lvl-btn';
      goTavern.textContent = 'Go to Tavern';
      goTavern.addEventListener('click', () => ctx.onNavigateTab?.('summon'));
      levelDock.append(lockInfo, goTavern);
    }

    inspector.append(topNav, showcase, subNav, tabBody, levelDock);
    return inspector;
  };

  const render = () => {
    root.replaceChildren();
    const inspectedDef = unitMap.get(inspectedUnitId) ?? units[0]!;

    if (!ctx.wideMode && showingDetailMobile) {
      root.appendChild(renderDetailSection(inspectedDef, render));
      return;
    }

    // Active 5v5 Formation Strip + Quick Recommended Squad
    const deckPanel = document.createElement('section');
    deckPanel.className = 'panel';
    const deckHeader = document.createElement('div');
    deckHeader.className = 'panel-header';
    const deckTitle = document.createElement('h2');
    deckTitle.className = 'panel-title';
    deckTitle.textContent = '5v5 Active Formation';

    const recBtn = document.createElement('button');
    recBtn.type = 'button';
    recBtn.className = 'btn btn-sm btn-arcane';
    recBtn.textContent = '★ Recommended Squad';
    recBtn.addEventListener('click', () => {
      const stageDef = getStageDefinition(state.currentStage, rules, units);
      const rec = recommendBestSquad(state, stageDef, rules, units);
      state.squad = rec.squad;
      ctx.onStateChanged();
      showToast(rec.reason, 'success');
      render();
    });
    deckHeader.append(deckTitle, recBtn);

    const deckGrid = document.createElement('div');
    deckGrid.className = 'squad-deck';
    state.squad.forEach((unitId, idx) => {
      const isFront = rules.frontlineSlots.includes(idx);
      const slotBtn = document.createElement('button');
      slotBtn.type = 'button';
      slotBtn.className = `squad-slot ${isFront ? 'frontline' : 'backline'} ${selectedSlotIndex === idx ? 'selected' : ''}`;
      const tag = document.createElement('span');
      tag.className = 'slot-tag';
      tag.textContent = isFront ? `F${idx + 1}` : `B${idx + 1}`;
      slotBtn.appendChild(tag);

      const def = unitId ? unitMap.get(unitId) : undefined;
      if (def) {
        slotBtn.appendChild(createPortraitContainer(def, state.customUnitAssets[def.id], 'sm'));
        const nm = document.createElement('strong');
        nm.style.fontSize = '0.62rem';
        nm.textContent = def.name;
        slotBtn.appendChild(nm);
      } else {
        const empty = document.createElement('span');
        empty.className = 'muted';
        empty.textContent = 'Empty';
        slotBtn.appendChild(empty);
      }
      slotBtn.addEventListener('click', () => {
        selectedSlotIndex = idx;
        if (unitId) inspectedUnitId = unitId;
        render();
      });
      deckGrid.appendChild(slotBtn);
    });
    deckPanel.append(deckHeader, deckGrid);

    const layout = document.createElement('div');
    layout.className = 'roster-layout';

    const rosterPanel = document.createElement('section');
    rosterPanel.className = 'panel';
    const rosterHead = document.createElement('div');
    rosterHead.className = 'panel-header';
    const rosterTitle = document.createElement('h2');
    rosterTitle.className = 'panel-title';
    rosterTitle.textContent = `Hero Gallery (${Object.keys(state.owned).length}/${units.length})`;
    const ownedBtn = document.createElement('button');
    ownedBtn.type = 'button';
    ownedBtn.className = ownedOnly ? 'btn btn-sm btn-emerald' : 'btn btn-sm';
    ownedBtn.textContent = ownedOnly ? 'Owned Only' : 'All 30';
    ownedBtn.addEventListener('click', () => {
      ownedOnly = !ownedOnly;
      render();
    });
    rosterHead.append(rosterTitle, ownedBtn);

    const filterBar = document.createElement('div');
    filterBar.className = 'filter-bar';

    // Clean Rarity Filter Pills
    const rarRow = document.createElement('div');
    rarRow.className = 'attr-filter-pills';
    (['ALL', 'UR', 'SSR', 'SR', 'R'] as const).forEach((r) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `attr-pill-btn ${rarityFilter === r ? 'active' : ''}`;
      btn.textContent = r === 'ALL' ? 'ALL TIERS' : r;
      btn.addEventListener('click', () => {
        rarityFilter = r;
        render();
      });
      rarRow.appendChild(btn);
    });

    const attrRow = document.createElement('div');
    attrRow.className = 'attr-filter-pills';
    (['ALL', 'str', 'agi', 'int', 'uni'] as const).forEach((attr) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `attr-pill-btn ${attrFilter === attr ? 'active' : ''}`;
      btn.textContent = attr === 'ALL' ? 'ALL ATTR' : attr.toUpperCase();
      btn.addEventListener('click', () => {
        attrFilter = attr;
        render();
      });
      attrRow.appendChild(btn);
    });

    filterBar.append(rarRow, attrRow);

    const filteredUnits = units.filter((u) => {
      if (attrFilter !== 'ALL' && u.primaryAttr !== attrFilter) return false;
      if (rarityFilter !== 'ALL' && u.rarity !== rarityFilter) return false;
      if (ownedOnly && !state.owned[u.id]) return false;
      return true;
    });

    const activeSquadSet = new Set(state.squad.filter((id): id is string => Boolean(id)));
    const heroGrid = document.createElement('div');
    heroGrid.className = 'hero-grid';
    for (const u of filteredUnits) {
      const owned = state.owned[u.id];
      const inSquad = activeSquadSet.has(u.id);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `hero-card rarity-${u.rarity} ${inspectedUnitId === u.id ? 'selected' : ''} ${owned ? '' : 'locked'}`;
      if (inSquad) {
        const tag = document.createElement('span');
        tag.className = 'squad-ribbon';
        tag.textContent = 'SQUAD';
        card.appendChild(tag);
      }
      card.appendChild(createPortraitContainer(u, state.customUnitAssets[u.id]));

      const topRow = document.createElement('div');
      topRow.className = 'hero-card-meta';
      topRow.append(createRarityBadge(u.rarity), createAttrBadge(u.primaryAttr));

      const nameEl = document.createElement('div');
      nameEl.className = 'hero-card-name';
      nameEl.textContent = u.name;

      const bottomRow = document.createElement('div');
      bottomRow.className = 'hero-card-meta tabular-nums';
      if (owned) {
        const effLv = getEffectiveHeroLevel(state, u.id, rules);
        const lvSpan = document.createElement('span');
        lvSpan.textContent = `Lv${effLv}`;
        const starSpan = document.createElement('span');
        starSpan.className = 'star-row';
        starSpan.textContent = formatStars(owned.star, owned.subTier);
        bottomRow.append(lvSpan, starSpan);
      } else {
        const lockSpan = document.createElement('span');
        lockSpan.className = 'muted';
        lockSpan.textContent = 'Locked';
        bottomRow.appendChild(lockSpan);
      }

      card.append(topRow, nameEl, bottomRow);
      card.addEventListener('click', () => {
        inspectedUnitId = u.id;
        pendingStatGainText = null;
        if (!ctx.wideMode) showingDetailMobile = true;
        render();
      });
      heroGrid.appendChild(card);
    }

    rosterPanel.append(rosterHead, filterBar, heroGrid);
    layout.appendChild(rosterPanel);

    if (ctx.wideMode) {
      layout.appendChild(renderDetailSection(inspectedDef, render));
    }

    root.append(deckPanel, layout);
  };

  render();
  return () => {};
}
