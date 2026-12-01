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
import type { GameRules, GearSlot, PrimaryAttr, Rarity, SaveState, UnitDef } from '../../types/game';
import { showConfirmModal, showToast } from '../components/toast';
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
}

let selectedSlotIndex = 0;
let inspectedUnitId = 'axe';
let showingDetailMobile = false;
let attrFilter: 'ALL' | PrimaryAttr = 'ALL';
let rarityFilter: 'ALL' | Rarity = 'ALL';
let ownedOnly = false;
let pendingStatGainText: string | null = null;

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
  heading.textContent = `${unit.name} · ${slot.toUpperCase()} Gear`;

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
    empty.textContent = 'No gear for this slot yet. Clear campaign stages or claim 15m+ AFK chests!';
    list.appendChild(empty);
  } else {
    for (const item of candidates) {
      const st = getScaledGearStats(item, rules);
      const isEquippedHere = currentId === item.id;
      const otherOwner = ownerMap.get(item.id);
      const row = document.createElement('div');
      row.className = 'exchange-card';

      const top = document.createElement('div');
      top.style.display = 'flex';
      top.style.justifyContent = 'space-between';
      top.style.alignItems = 'center';
      const title = document.createElement('strong');
      title.textContent = `${item.name} (Lv ${item.level}/${rules.gear.maxLevel})`;
      const rar = document.createElement('span');
      rar.className = 'badge badge-ssr';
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
        item.level >= rules.gear.maxLevel ? 'Max Level' : `Enhance (${upCost.toLocaleString()}G)`;
      upBtn.addEventListener('click', () => {
        const res = upgradeGearItem(state, item.id, rules);
        if (res.ok) ctx.onStateChanged();
        showToast(res.message, res.ok ? 'success' : 'error');
        backdrop.remove();
        onDone();
      });
      btnRow.appendChild(upBtn);

      row.append(top, statsLine, btnRow);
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
    inspector.className = 'panel';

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

    const detHeader = document.createElement('div');
    detHeader.className = 'panel-header';

    const leftHead = document.createElement('div');
    if (!ctx.wideMode && showingDetailMobile) {
      const backBtn = document.createElement('button');
      backBtn.type = 'button';
      backBtn.className = 'btn btn-sm';
      backBtn.style.marginBottom = '6px';
      backBtn.textContent = '‹ Back to Heroes';
      backBtn.addEventListener('click', () => {
        showingDetailMobile = false;
        onRefresh();
      });
      leftHead.appendChild(backBtn);
    }

    const titleEl = document.createElement('h2');
    titleEl.className = 'panel-title';
    titleEl.textContent = inspected.name;
    const subEl = document.createElement('div');
    subEl.className = 'muted tabular-nums';
    subEl.textContent = `${inspected.title} · ${
      ownedInspected
        ? `${getAscensionLabel(displayStar, displaySub)} · Lv ${displayLevel}/${getLevelCap(displayStar, rules, displaySub)} · Copies: ${ownedInspected.copies}`
        : 'Locked'
    }`;
    leftHead.append(titleEl, subEl);

    const badgeRow = document.createElement('div');
    badgeRow.className = 'control-group';
    badgeRow.append(
      createAttrBadge(inspected.primaryAttr),
      createRarityBadge(inspected.rarity),
      createRoleBadge(inspected.role, inspected.range),
    );
    detHeader.append(leftHead, badgeRow);

    // Painted 2D Hero Illustration Flanked by 4 Gear Slots
    const stageGearWrap = document.createElement('div');
    stageGearWrap.className = 'hero-stage-gear-wrap';

    const leftGearCol = document.createElement('div');
    leftGearCol.className = 'gear-col';
    const rightGearCol = document.createElement('div');
    rightGearCol.className = 'gear-col';

    const makeGearSlotBtn = (slot: GearSlot) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const gid = ownedInspected?.gear?.[slot];
      const item = gid ? state.gearInventory[gid] : undefined;
      btn.className = `gear-slot-card ${item ? `gear-${item.rarity}` : ''}`;
      btn.disabled = !ownedInspected;

      const sLbl = document.createElement('span');
      sLbl.className = 'slot-tag';
      sLbl.textContent = slot;

      const nameLbl = document.createElement('strong');
      nameLbl.textContent = item ? item.name : 'Empty';
      const lvLbl = document.createElement('span');
      lvLbl.className = 'muted tabular-nums';
      lvLbl.textContent = item ? `Lv ${item.level}` : '+ Equip';

      btn.append(sLbl, nameLbl, lvLbl);
      btn.addEventListener('click', () => openGearSlotModal(slot, inspected, ctx, onRefresh));
      return btn;
    };

    leftGearCol.append(makeGearSlotBtn('weapon'), makeGearSlotBtn('helm'));
    rightGearCol.append(makeGearSlotBtn('armor'), makeGearSlotBtn('boots'));

    const artWrap = document.createElement('div');
    artWrap.className = 'hero-art-stage';
    if (pendingStatGainText) {
      const pop = document.createElement('div');
      pop.className = 'stat-gain-pop';
      pop.textContent = pendingStatGainText;
      artWrap.appendChild(pop);
      pendingStatGainText = null;
    }

    artWrap.appendChild(createFullHeroIllustration(inspected, state.customUnitAssets[inspected.id]));

    const toggle3dBtn = document.createElement('button');
    toggle3dBtn.type = 'button';
    toggle3dBtn.className = 'btn btn-sm';
    toggle3dBtn.textContent = 'View 3D Model';
    toggle3dBtn.addEventListener('click', () => open3dInspectModal(inspected, ctx));
    artWrap.appendChild(toggle3dBtn);

    stageGearWrap.append(leftGearCol, artWrap, rightGearCol);

    // Authentic Dota 2 Primary Attribute Strip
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

    // Actions Bar
    const actionBar = document.createElement('div');
    actionBar.className = 'control-group';
    actionBar.style.marginBottom = '8px';

    if (ownedInspected) {
      const assignBtn = document.createElement('button');
      assignBtn.type = 'button';
      assignBtn.className = 'btn btn-arcane btn-sm';
      assignBtn.textContent = `Assign Slot #${selectedSlotIndex + 1}`;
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

      const autoGearBtn = document.createElement('button');
      autoGearBtn.type = 'button';
      autoGearBtn.className = 'btn btn-sm';
      autoGearBtn.textContent = 'Auto-Equip';
      autoGearBtn.addEventListener('click', () => {
        const res = autoEquipBestGear(state, inspected.id, rules);
        if (res.ok) ctx.onStateChanged();
        showToast(res.message, res.ok ? 'success' : 'info');
        onRefresh();
      });

      const lvlCost = getLevelUpCost(ownedInspected.level, rules);
      const lvl1Btn = document.createElement('button');
      lvl1Btn.type = 'button';
      lvl1Btn.className = 'btn btn-emerald btn-sm';
      lvl1Btn.textContent = `Lv +1 (${lvlCost.gold}G/${lvlCost.xp}XP)`;
      lvl1Btn.addEventListener('click', () => {
        const before = computeUnitStats(
          inspected,
          ownedInspected.level,
          ownedInspected.star,
          rules,
          ownedInspected.subTier,
          gearBonus,
        );
        const res = levelUpUnit(state, inspected.id, 1, rules);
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
          ctx.onStateChanged();
        }
        showToast(res.message, res.ok ? 'success' : 'error');
        onRefresh();
      });

      const lvl5Btn = document.createElement('button');
      lvl5Btn.type = 'button';
      lvl5Btn.className = 'btn btn-sm';
      lvl5Btn.textContent = 'Lv +5';
      lvl5Btn.addEventListener('click', () => {
        const before = computeUnitStats(
          inspected,
          ownedInspected.level,
          ownedInspected.star,
          rules,
          ownedInspected.subTier,
          gearBonus,
        );
        const res = levelUpUnit(state, inspected.id, 5, rules);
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
          ctx.onStateChanged();
        }
        showToast(res.message, res.ok ? 'success' : 'error');
        onRefresh();
      });

      const nextAsc = getNextAscensionTarget(
        inspected.rarity,
        ownedInspected.star,
        ownedInspected.subTier,
        rules,
      );
      const ascendBtn = document.createElement('button');
      ascendBtn.type = 'button';
      ascendBtn.className = 'btn btn-primary btn-sm';
      ascendBtn.textContent = nextAsc
        ? `Ascend ${getAscensionLabel(nextAsc.nextStar, nextAsc.nextSubTier)} (${ownedInspected.copies}/${nextAsc.copiesNeeded})`
        : `Max ${getAscensionLabel(ownedInspected.star, ownedInspected.subTier)}`;
      ascendBtn.disabled = !nextAsc || ownedInspected.copies < nextAsc.copiesNeeded;
      ascendBtn.addEventListener('click', () => {
        const res = ascendUnit(state, inspected.id, rules, units);
        if (res.ok) ctx.onStateChanged();
        showToast(res.message, res.ok ? 'success' : 'error');
        onRefresh();
      });

      const resetCost = rules.progression.resetHeroCostGold;
      const resetHeroBtn = document.createElement('button');
      resetHeroBtn.type = 'button';
      resetHeroBtn.className = 'btn btn-sm';
      resetHeroBtn.textContent = resetCost === 0 ? 'Reset Lv (Free)' : `Reset (${resetCost}G)`;
      resetHeroBtn.disabled =
        ownedInspected.level <= 1 && !Object.values(ownedInspected.gear).some(Boolean);
      resetHeroBtn.addEventListener('click', async () => {
        const ok = await showConfirmModal({
          title: `Reset ${inspected.name}?`,
          body: 'Restores 100% of spent Gold and Hero XP and unequips gear back to inventory (keeps Stars & Copies).',
          confirmLabel: 'Reset & Refund',
        });
        if (!ok) return;
        const res = resetHeroProgress(state, inspected.id, rules);
        if (res.ok) ctx.onStateChanged();
        showToast(res.message, res.ok ? 'success' : 'error');
        onRefresh();
      });

      actionBar.append(assignBtn, autoGearBtn, lvl1Btn, lvl5Btn, ascendBtn, resetHeroBtn);
    }

    // Combat Stats Grid
    const statGrid = document.createElement('div');
    statGrid.className = 'stat-grid tabular-nums';
    const statEntries: [string, string][] = [
      ['HP', computed.maxHp.toLocaleString()],
      ['ATK', computed.atk.toLocaleString()],
      ['DEF', computed.def.toLocaleString()],
      ['SPD', computed.spd.toLocaleString()],
      ['Crit Rate', `${Math.round(computed.critChance * 100)}%`],
      ['Crit Mult', `${computed.critMult.toFixed(2)}x`],
      ['Energy', `${computed.energyGain.toFixed(2)}x`],
      ['Power', computed.combatPower.toLocaleString()],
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

    const skillHeader = document.createElement('h3');
    skillHeader.className = 'panel-title';
    skillHeader.style.marginTop = '10px';
    skillHeader.textContent = `Dota 2 Skills (${unlockedIds.size}/${inspected.skills.length})`;

    const skillList = document.createElement('div');
    skillList.className = 'skill-list';
    for (const sk of inspected.skills) {
      const isUnlocked = ownedInspected ? unlockedIds.has(sk.id) : false;
      const item = document.createElement('div');
      item.className = `skill-item ${isUnlocked ? '' : 'locked'}`;
      const sHead = document.createElement('div');
      sHead.className = 'skill-head';
      const sName = document.createElement('span');
      sName.className = 'skill-name';
      sName.textContent = sk.name;
      const sStatus = document.createElement('span');
      sStatus.className = isUnlocked ? 'badge badge-r' : 'badge badge-spike';
      sStatus.textContent = isUnlocked ? 'Unlocked' : `Lv ${sk.unlockLevel} · ★${sk.unlockStar}`;
      sHead.append(sName, sStatus);
      const sDesc = document.createElement('p');
      sDesc.className = 'skill-desc';
      sDesc.textContent = sk.description;
      item.append(sHead, sDesc);
      skillList.appendChild(item);
    }

    inspector.append(detHeader, stageGearWrap, attrStrip, actionBar, statGrid, skillHeader, skillList);
    return inspector;
  };

  const render = () => {
    root.replaceChildren();
    const inspectedDef = unitMap.get(inspectedUnitId) ?? units[0]!;

    if (!ctx.wideMode && showingDetailMobile) {
      root.appendChild(renderDetailSection(inspectedDef, render));
      return;
    }

    // Active 5v5 Formation Strip
    const deckPanel = document.createElement('section');
    deckPanel.className = 'panel';
    const deckHeader = document.createElement('div');
    deckHeader.className = 'panel-header';
    const deckTitle = document.createElement('h2');
    deckTitle.className = 'panel-title';
    deckTitle.textContent = '5v5 Active Formation';
    deckHeader.appendChild(deckTitle);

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
    rosterTitle.textContent = `Hero Roster (${Object.keys(state.owned).length}/${units.length})`;
    rosterHead.appendChild(rosterTitle);

    const filterBar = document.createElement('div');
    filterBar.className = 'filter-bar';

    const attrRow = document.createElement('div');
    attrRow.className = 'attr-filter-pills';
    (['ALL', 'str', 'agi', 'int', 'uni'] as const).forEach((attr) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `attr-pill-btn ${attrFilter === attr ? 'active' : ''}`;
      btn.textContent = attr === 'ALL' ? 'ALL' : attr.toUpperCase();
      btn.addEventListener('click', () => {
        attrFilter = attr;
        render();
      });
      attrRow.appendChild(btn);
    });

    const raritySel = document.createElement('select');
    raritySel.className = 'filter-select';
    raritySel.setAttribute('aria-label', 'Filter by rarity');
    (['ALL', 'R', 'SR', 'SSR', 'UR'] as const).forEach((r) => {
      const opt = document.createElement('option');
      opt.value = r;
      opt.textContent = r === 'ALL' ? 'All Rarities' : r;
      opt.selected = rarityFilter === r;
      raritySel.appendChild(opt);
    });
    raritySel.addEventListener('change', () => {
      rarityFilter = raritySel.value as 'ALL' | Rarity;
      render();
    });

    const ownedBtn = document.createElement('button');
    ownedBtn.type = 'button';
    ownedBtn.className = ownedOnly ? 'btn btn-sm btn-emerald' : 'btn btn-sm';
    ownedBtn.textContent = ownedOnly ? 'Owned Only' : 'All 30';
    ownedBtn.addEventListener('click', () => {
      ownedOnly = !ownedOnly;
      render();
    });

    filterBar.append(attrRow, raritySel, ownedBtn);

    const filteredUnits = units.filter((u) => {
      if (attrFilter !== 'ALL' && u.primaryAttr !== attrFilter) return false;
      if (rarityFilter !== 'ALL' && u.rarity !== rarityFilter) return false;
      if (ownedOnly && !state.owned[u.id]) return false;
      return true;
    });

    const heroGrid = document.createElement('div');
    heroGrid.className = 'hero-grid';
    for (const u of filteredUnits) {
      const owned = state.owned[u.id];
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `hero-card rarity-${u.rarity} ${inspectedUnitId === u.id ? 'selected' : ''} ${owned ? '' : 'locked'}`;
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
