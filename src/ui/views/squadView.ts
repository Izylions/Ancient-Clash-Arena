import {
  ascendUnit,
  computeSquadPower,
  computeUnitStats,
  getAscendCost,
  getLevelCap,
  getLevelUpCost,
  getUnlockedSkills,
  getUnitMap,
  levelUpUnit,
} from '../../engine/progression';
import type { GameRules, Rarity, Role, SaveState, UnitDef } from '../../types/game';
import { showToast } from '../components/toast';
import {
  createPortraitContainer,
  createRarityBadge,
  createRoleBadge,
  createSpikeBadge,
  formatStars,
} from '../unitVisuals';

export interface SquadViewContext {
  state: SaveState;
  rules: GameRules;
  units: readonly UnitDef[];
  onStateChanged: () => void;
}

let selectedSlotIndex = 0;
let inspectedUnitId = 'axe';
let rarityFilter: 'ALL' | Rarity = 'ALL';
let roleFilter: 'ALL' | Role = 'ALL';
let ownedOnly = false;

export function mountSquadView(root: HTMLElement, ctx: SquadViewContext): () => void {
  const { state, rules, units } = ctx;
  const unitMap = getUnitMap(units);

  if (!unitMap.has(inspectedUnitId)) {
    inspectedUnitId = units[0]?.id ?? 'axe';
  }

  const render = () => {
    root.replaceChildren();
    const squadInfo = computeSquadPower(state, rules, units);

    // Top Squad Formation Panel
    const deckPanel = document.createElement('section');
    deckPanel.className = 'panel';
    deckPanel.style.marginBottom = '14px';

    const deckHeader = document.createElement('div');
    deckHeader.className = 'panel-header';
    const deckTitle = document.createElement('h2');
    deckTitle.className = 'panel-title';
    deckTitle.textContent = '5v5 Active Formation (Frontline 1–2 · Backline 3–5)';
    const powerTag = document.createElement('span');
    powerTag.className = 'badge badge-ssr tabular-nums';
    powerTag.textContent = `Squad Power ${squadInfo.totalPower.toLocaleString()}`;
    deckHeader.append(deckTitle, powerTag);

    const deckGrid = document.createElement('div');
    deckGrid.className = 'squad-deck';

    state.squad.forEach((unitId, idx) => {
      const isFront = rules.frontlineSlots.includes(idx);
      const slotBtn = document.createElement('button');
      slotBtn.type = 'button';
      slotBtn.className = `squad-slot ${isFront ? 'frontline' : 'backline'} ${selectedSlotIndex === idx ? 'selected' : ''}`;

      const tag = document.createElement('span');
      tag.className = 'slot-tag';
      tag.textContent = isFront ? `Frontline #${idx + 1}` : `Backline #${idx + 1}`;
      slotBtn.appendChild(tag);

      const def = unitId ? unitMap.get(unitId) : undefined;
      const owned = unitId ? state.owned[unitId] : undefined;
      if (def && owned) {
        slotBtn.appendChild(createPortraitContainer(def, state.customUnitAssets[def.id], 'sm'));
        const name = document.createElement('strong');
        name.style.fontSize = '0.8rem';
        name.textContent = def.name;
        const meta = document.createElement('span');
        meta.className = 'muted tabular-nums';
        meta.style.fontSize = '0.72rem';
        meta.textContent = `Lv ${owned.level} · ★${owned.star}`;
        slotBtn.append(name, meta);
      } else {
        const empty = document.createElement('span');
        empty.className = 'muted';
        empty.textContent = 'Empty Slot';
        slotBtn.appendChild(empty);
      }

      slotBtn.addEventListener('click', () => {
        selectedSlotIndex = idx;
        if (unitId) inspectedUnitId = unitId;
        render();
      });

      deckGrid.appendChild(slotBtn);
    });

    const synBar = document.createElement('div');
    synBar.className = 'synergy-bar';
    if (squadInfo.synergies.length === 0) {
      const hint = document.createElement('span');
      hint.className = 'muted';
      hint.textContent = 'Tip: Pair 2 Tanks, Tank + Healer, or 4+ distinct roles to unlock squad synergies.';
      synBar.appendChild(hint);
    } else {
      for (const s of squadInfo.synergies) {
        const chip = document.createElement('span');
        chip.className = 'synergy-chip';
        chip.textContent = `${s.name}: ${s.description}`;
        synBar.appendChild(chip);
      }
    }

    deckPanel.append(deckHeader, deckGrid, synBar);

    // Lower Layout: Left Roster Grid + Right Hero Inspector
    const layout = document.createElement('div');
    layout.className = 'roster-layout';

    const rosterPanel = document.createElement('section');
    rosterPanel.className = 'panel';

    const rosterHead = document.createElement('div');
    rosterHead.className = 'panel-header';
    const rosterTitle = document.createElement('h2');
    rosterTitle.className = 'panel-title';
    const ownedCount = Object.keys(state.owned).length;
    rosterTitle.textContent = `Hero Roster (${ownedCount}/${units.length} Unlocked)`;
    rosterHead.appendChild(rosterTitle);

    const filterBar = document.createElement('div');
    filterBar.className = 'filter-bar';

    const raritySel = document.createElement('select');
    raritySel.className = 'filter-select';
    raritySel.setAttribute('aria-label', 'Filter by rarity');
    (['ALL', 'R', 'SR', 'SSR', 'UR'] as const).forEach((r) => {
      const opt = document.createElement('option');
      opt.value = r;
      opt.textContent = r === 'ALL' ? 'All Rarities' : `Rarity: ${r}`;
      opt.selected = rarityFilter === r;
      raritySel.appendChild(opt);
    });
    raritySel.addEventListener('change', () => {
      rarityFilter = raritySel.value as 'ALL' | Rarity;
      render();
    });

    const roleSel = document.createElement('select');
    roleSel.className = 'filter-select';
    roleSel.setAttribute('aria-label', 'Filter by role');
    (['ALL', 'tank', 'dps', 'healer', 'control', 'aoe', 'support'] as const).forEach((r) => {
      const opt = document.createElement('option');
      opt.value = r;
      opt.textContent = r === 'ALL' ? 'All Roles' : `Role: ${r.toUpperCase()}`;
      opt.selected = roleFilter === r;
      roleSel.appendChild(opt);
    });
    roleSel.addEventListener('change', () => {
      roleFilter = roleSel.value as 'ALL' | Role;
      render();
    });

    const ownedBtn = document.createElement('button');
    ownedBtn.type = 'button';
    ownedBtn.className = ownedOnly ? 'btn btn-sm btn-emerald' : 'btn btn-sm';
    ownedBtn.textContent = ownedOnly ? 'Showing: Owned Only' : 'Showing: All 30 Heroes';
    ownedBtn.addEventListener('click', () => {
      ownedOnly = !ownedOnly;
      render();
    });

    filterBar.append(raritySel, roleSel, ownedBtn);

    const filteredUnits = units.filter((u) => {
      if (rarityFilter !== 'ALL' && u.rarity !== rarityFilter) return false;
      if (roleFilter !== 'ALL' && u.role !== roleFilter) return false;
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
      topRow.appendChild(createRarityBadge(u.rarity));
      if (state.squad.includes(u.id)) {
        const inTeam = document.createElement('span');
        inTeam.className = 'badge badge-r';
        inTeam.textContent = 'IN SQUAD';
        topRow.appendChild(inTeam);
      }

      const nameEl = document.createElement('div');
      nameEl.className = 'hero-card-name';
      nameEl.textContent = u.name;

      const bottomRow = document.createElement('div');
      bottomRow.className = 'hero-card-meta tabular-nums';
      if (owned) {
        const lvSpan = document.createElement('span');
        lvSpan.textContent = `Lv ${owned.level}`;
        const starSpan = document.createElement('span');
        starSpan.className = 'star-row';
        starSpan.textContent = formatStars(owned.star);
        bottomRow.append(lvSpan, starSpan);
      } else {
        const lockSpan = document.createElement('span');
        lockSpan.className = 'muted';
        lockSpan.textContent = `${u.role} · Locked`;
        bottomRow.appendChild(lockSpan);
      }

      card.append(topRow, nameEl, bottomRow);
      card.addEventListener('click', () => {
        inspectedUnitId = u.id;
        render();
      });
      heroGrid.appendChild(card);
    }

    rosterPanel.append(rosterHead, filterBar, heroGrid);

    // Inspector Panel
    const inspector = document.createElement('section');
    inspector.className = 'panel';

    const inspected = unitMap.get(inspectedUnitId) ?? units[0]!;
    const ownedInspected = state.owned[inspected.id];
    const displayLevel = ownedInspected?.level ?? 1;
    const displayStar = ownedInspected?.star ?? 1;
    const computed = computeUnitStats(inspected, displayLevel, displayStar, rules);
    const unlockedIds = new Set(getUnlockedSkills(inspected, displayLevel, displayStar).map((s) => s.id));

    const head = document.createElement('div');
    head.className = 'inspector-head';
    head.appendChild(createPortraitContainer(inspected, state.customUnitAssets[inspected.id], 'lg'));

    const infoCol = document.createElement('div');
    const titleEl = document.createElement('h2');
    titleEl.className = 'panel-title';
    titleEl.textContent = inspected.name;
    const subEl = document.createElement('div');
    subEl.className = 'muted';
    subEl.textContent = inspected.title;

    const badgeRow = document.createElement('div');
    badgeRow.style.display = 'flex';
    badgeRow.style.flexWrap = 'wrap';
    badgeRow.style.gap = '6px';
    badgeRow.style.marginTop = '6px';
    badgeRow.append(
      createRarityBadge(inspected.rarity),
      createRoleBadge(inspected.role, inspected.range),
      createSpikeBadge(inspected.powerSpike),
    );

    const starLine = document.createElement('div');
    starLine.className = 'star-row tabular-nums';
    starLine.style.marginTop = '6px';
    starLine.textContent = ownedInspected
      ? `${formatStars(ownedInspected.star)} · Lv ${ownedInspected.level}/${getLevelCap(ownedInspected.star, rules)} · Copies: ${ownedInspected.copies}`
      : 'Not unlocked yet (Summon or Exchange to recruit)';

    infoCol.append(titleEl, subEl, badgeRow, starLine);
    head.appendChild(infoCol);

    // Action Buttons (Assign to Slot, Level Up +1/+5, Ascend)
    const actionBar = document.createElement('div');
    actionBar.className = 'control-group';
    actionBar.style.marginBottom = '10px';

    if (ownedInspected) {
      const assignBtn = document.createElement('button');
      assignBtn.type = 'button';
      assignBtn.className = 'btn btn-arcane';
      assignBtn.textContent = `Assign to Slot #${selectedSlotIndex + 1}`;
      assignBtn.addEventListener('click', () => {
        const currentInSlot = state.squad[selectedSlotIndex];
        const prevSlotOfUnit = state.squad.indexOf(inspected.id);
        if (prevSlotOfUnit !== -1) {
          state.squad[prevSlotOfUnit] = currentInSlot ?? null;
        }
        state.squad[selectedSlotIndex] = inspected.id;
        ctx.onStateChanged();
        showToast(`${inspected.name} assigned to Slot #${selectedSlotIndex + 1}.`, 'success');
        render();
      });

      const lvlCost = getLevelUpCost(ownedInspected.level, rules);
      const lvl1Btn = document.createElement('button');
      lvl1Btn.type = 'button';
      lvl1Btn.className = 'btn btn-emerald';
      lvl1Btn.textContent = `Level +1 (${lvlCost.gold}G / ${lvlCost.xp}XP)`;
      lvl1Btn.addEventListener('click', () => {
        const res = levelUpUnit(state, inspected.id, 1, rules);
        showToast(res.message, res.ok ? 'success' : 'error');
        if (res.ok) ctx.onStateChanged();
        render();
      });

      const lvl5Btn = document.createElement('button');
      lvl5Btn.type = 'button';
      lvl5Btn.className = 'btn';
      lvl5Btn.textContent = 'Level +5';
      lvl5Btn.addEventListener('click', () => {
        const res = levelUpUnit(state, inspected.id, 5, rules);
        showToast(res.message, res.ok ? 'success' : 'error');
        if (res.ok) ctx.onStateChanged();
        render();
      });

      const ascendNeed = getAscendCost(ownedInspected.star, rules);
      const ascendBtn = document.createElement('button');
      ascendBtn.type = 'button';
      ascendBtn.className = 'btn btn-primary';
      ascendBtn.textContent =
        ascendNeed === null
          ? 'Max ★5'
          : `Ascend ★${ownedInspected.star + 1} (${ownedInspected.copies}/${ascendNeed} copies)`;
      ascendBtn.disabled = ascendNeed === null || ownedInspected.copies < ascendNeed;
      ascendBtn.addEventListener('click', () => {
        const res = ascendUnit(state, inspected.id, rules);
        showToast(res.message, res.ok ? 'success' : 'error');
        if (res.ok) ctx.onStateChanged();
        render();
      });

      actionBar.append(assignBtn, lvl1Btn, lvl5Btn, ascendBtn);
    }

    // Stat Grid
    const statGrid = document.createElement('div');
    statGrid.className = 'stat-grid tabular-nums';
    const statEntries: [string, string][] = [
      ['HP', computed.maxHp.toLocaleString()],
      ['ATK', computed.atk.toLocaleString()],
      ['DEF', computed.def.toLocaleString()],
      ['SPD', computed.spd.toLocaleString()],
      ['Crit Rate', `${Math.round(computed.critChance * 100)}%`],
      ['Crit Mult', `${computed.critMult.toFixed(2)}x`],
      ['Energy Gain', `${computed.energyGain.toFixed(2)}x`],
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

    // Skills List
    const skillHeader = document.createElement('h3');
    skillHeader.className = 'panel-title';
    skillHeader.style.marginTop = '12px';
    skillHeader.textContent = `Skills (${unlockedIds.size}/${inspected.skills.length} Unlocked)`;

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
      sStatus.textContent = isUnlocked
        ? 'Unlocked'
        : `Unlock: Lv ${sk.unlockLevel} · ★${sk.unlockStar}`;
      sHead.append(sName, sStatus);

      const sDesc = document.createElement('p');
      sDesc.className = 'skill-desc';
      sDesc.textContent = sk.description;

      item.append(sHead, sDesc);
      skillList.appendChild(item);
    }

    inspector.append(head, actionBar, statGrid, skillHeader, skillList);
    layout.append(rosterPanel, inspector);
    root.append(deckPanel, layout);
  };

  render();
  return () => {};
}
