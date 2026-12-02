import {
  equipGear,
  getEquippedOwnerMap,
  getGearScore,
  getGearUpgradeCost,
  getScaledGearStats,
  upgradeGearItem,
} from '../../engine/gear';
import { getResonatingCrystalLevel, getUnitMap, toggleResonatingSlot } from '../../engine/progression';
import type { GameRules, GearRarity, GearSlot, SaveState, UnitDef } from '../../types/game';
import { showToast } from '../components/toast';
import { createGearIcon } from '../gearIcons';
import { createPortraitContainer } from '../unitVisuals';

export interface CrystalViewContext {
  state: SaveState;
  rules: GameRules;
  units: readonly UnitDef[];
  onStateChanged: () => void;
}

type CrystalTab = 'crystal' | 'armory';

const RARITY_RANK: Record<GearRarity, number> = {
  common: 0,
  rare: 1,
  epic: 2,
  mythic: 3,
};

let activeCrystalTab: CrystalTab = 'crystal';
let armorySlotFilter: 'all' | GearSlot = 'all';
let armorySort: 'power' | 'rarity' = 'power';

function openHeroPickerForCrystal(
  slotIdx: number,
  crystalLevel: number,
  ctx: CrystalViewContext,
  units: readonly UnitDef[],
  onDone: () => void,
): void {
  const { state, rules } = ctx;
  const unitMap = getUnitMap(units);

  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');

  const card = document.createElement('div');
  card.className = 'modal-card';

  const heading = document.createElement('h3');
  heading.textContent = `Crystal Slot #${slotIdx + 1} · Sync Lv ${crystalLevel}`;

  const sub = document.createElement('p');
  sub.className = 'muted';
  sub.textContent = 'Select any owned hero below to boost their battle level to match the Resonating Crystal.';

  const list = document.createElement('div');
  list.className = 'hero-picker-grid';

  const candidates = Object.values(state.owned)
    .map((o) => ({ owned: o, def: unitMap.get(o.unitId) }))
    .filter((x): x is { owned: typeof x.owned; def: UnitDef } => Boolean(x.def))
    .sort((a, b) => a.owned.level - b.owned.level);

  for (const { owned, def } of candidates) {
    const alreadyInSlot = state.resonatingSlots.includes(def.id);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `picker-modal-hero ${alreadyInSlot ? 'active' : ''}`;
    btn.appendChild(createPortraitContainer(def, state.customUnitAssets[def.id], 'sm'));
    const info = document.createElement('div');
    info.className = 'picker-modal-meta';
    const nm = document.createElement('strong');
    nm.textContent = def.name;
    const lv = document.createElement('span');
    lv.className = 'muted tabular-nums';
    lv.textContent = alreadyInSlot
      ? 'Already Synced'
      : `Lv ${owned.level} ➔ Lv ${Math.max(owned.level, crystalLevel)}`;
    info.append(nm, lv);
    btn.appendChild(info);

    btn.addEventListener('click', () => {
      if (alreadyInSlot) {
        showToast(`${def.name} is already placed in Resonating Crystal.`, 'info');
        return;
      }
      const res = toggleResonatingSlot(state, def.id, slotIdx, rules);
      if (res.ok) ctx.onStateChanged();
      showToast(res.message, res.ok ? 'success' : 'error');
      backdrop.remove();
      onDone();
    });
    list.appendChild(btn);
  }

  const actions = document.createElement('div');
  actions.className = 'modal-actions';
  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'btn';
  closeBtn.textContent = 'Cancel';
  closeBtn.addEventListener('click', () => backdrop.remove());
  actions.appendChild(closeBtn);

  card.append(heading, sub, list, actions);
  backdrop.appendChild(card);
  backdrop.addEventListener('click', (ev) => {
    if (ev.target === backdrop) backdrop.remove();
  });
  document.body.appendChild(backdrop);
}

function openEquipHeroModal(
  gearId: string,
  ctx: CrystalViewContext,
  units: readonly UnitDef[],
  onDone: () => void,
): void {
  const { state } = ctx;
  const item = state.gearInventory[gearId];
  if (!item) return;
  const unitMap = getUnitMap(units);

  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');

  const card = document.createElement('div');
  card.className = 'modal-card';

  const head = document.createElement('div');
  head.style.display = 'flex';
  head.style.alignItems = 'center';
  head.style.gap = '10px';
  head.style.marginBottom = '10px';
  head.appendChild(createGearIcon(item.slot, item.rarity, 42));
  const titleWrap = document.createElement('div');
  const h3 = document.createElement('h3');
  h3.style.margin = '0';
  h3.textContent = `Equip ${item.name}`;
  const sub = document.createElement('div');
  sub.className = 'muted';
  sub.textContent = `${item.slot.toUpperCase()} Lv ${item.level} · Choose hero`;
  titleWrap.append(h3, sub);
  head.appendChild(titleWrap);

  const list = document.createElement('div');
  list.className = 'hero-picker-grid';

  const ownedList = Object.values(state.owned)
    .map((o) => ({ owned: o, def: unitMap.get(o.unitId) }))
    .filter((x): x is { owned: typeof x.owned; def: UnitDef } => Boolean(x.def))
    .sort((a, b) => b.owned.level - a.owned.level);

  for (const { owned, def } of ownedList) {
    const equippedId = owned.gear[item.slot];
    const currentItem = equippedId ? state.gearInventory[equippedId] : undefined;
    const isWearingThis = equippedId === item.id;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `picker-modal-hero ${isWearingThis ? 'active' : ''}`;
    btn.appendChild(createPortraitContainer(def, state.customUnitAssets[def.id], 'sm'));
    const info = document.createElement('div');
    info.className = 'picker-modal-meta';
    const nm = document.createElement('strong');
    nm.textContent = def.name;
    const status = document.createElement('span');
    status.className = 'muted';
    status.textContent = isWearingThis
      ? 'Currently Equipped'
      : currentItem
        ? `Replaces ${currentItem.name}`
        : `Empty ${item.slot}`;
    info.append(nm, status);
    btn.appendChild(info);

    btn.addEventListener('click', () => {
      const res = equipGear(state, def.id, item.id);
      if (res.ok) ctx.onStateChanged();
      showToast(res.message, res.ok ? 'success' : 'error');
      backdrop.remove();
      onDone();
    });
    list.appendChild(btn);
  }

  const actions = document.createElement('div');
  actions.className = 'modal-actions';
  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'btn';
  closeBtn.textContent = 'Close';
  closeBtn.addEventListener('click', () => backdrop.remove());
  actions.appendChild(closeBtn);

  card.append(head, list, actions);
  backdrop.appendChild(card);
  backdrop.addEventListener('click', (ev) => {
    if (ev.target === backdrop) backdrop.remove();
  });
  document.body.appendChild(backdrop);
}

export function mountCrystalView(root: HTMLElement, ctx: CrystalViewContext): () => void {
  const { state, rules, units } = ctx;
  const unitMap = getUnitMap(units);

  const renderCrystalTab = (container: HTMLElement) => {
    const crystalLevel = getResonatingCrystalLevel(state);
    const ownedSorted = Object.values(state.owned)
      .sort((a, b) => b.level - a.level || b.star - a.star)
      .slice(0, 5);

    const panel = document.createElement('section');
    panel.className = 'panel';

    const coreBanner = document.createElement('div');
    coreBanner.className = 'crystal-core-banner';
    coreBanner.innerHTML = `
      <div class="crystal-orb-emblem">◈</div>
      <div class="crystal-core-text">
        <span class="muted">Resonating Crystal Core</span>
        <strong class="crystal-lv-big tabular-nums">Sync Lv ${crystalLevel}</strong>
        <span class="muted tabular-nums">${state.resonatingSlots.filter(Boolean).length}/${rules.progression.resonatingSlotCount} Hero Slots Active</span>
      </div>
    `;

    const keepersLbl = document.createElement('div');
    keepersLbl.className = 'slot-tag';
    keepersLbl.style.margin = '8px 0 5px';
    keepersLbl.textContent = 'Top 5 Crystal Keepers (5th Highest Sets Sync Level)';

    const keeperRow = document.createElement('div');
    keeperRow.className = 'squad-deck';
    for (let i = 0; i < 5; i++) {
      const k = ownedSorted[i];
      const def = k ? unitMap.get(k.unitId) : undefined;
      const card = document.createElement('div');
      card.className = `squad-slot ${i === 4 ? 'selected frontline' : 'backline'}`;
      const tag = document.createElement('span');
      tag.className = 'slot-tag';
      tag.textContent = i === 4 ? 'Sync Core' : `Keeper #${i + 1}`;
      card.appendChild(tag);
      if (k && def) {
        card.appendChild(createPortraitContainer(def, state.customUnitAssets[def.id], 'sm'));
        const nm = document.createElement('strong');
        nm.style.fontSize = '0.64rem';
        nm.textContent = def.name;
        const lv = document.createElement('span');
        lv.className = 'badge badge-ssr tabular-nums';
        lv.textContent = `Lv ${k.level}`;
        card.append(nm, lv);
      }
      keeperRow.appendChild(card);
    }

    const slotsLbl = document.createElement('div');
    slotsLbl.className = 'slot-tag';
    slotsLbl.style.margin = '10px 0 5px';
    slotsLbl.textContent = 'Crystal Blessings (Tap Empty Slot to Sync Hero · Tap Hero to Unsync)';

    const crystalDeck = document.createElement('div');
    crystalDeck.className = 'crystal-deck';
    state.resonatingSlots.forEach((slotUnitId, cIdx) => {
      const cBtn = document.createElement('button');
      cBtn.type = 'button';
      cBtn.className = `crystal-slot ${slotUnitId ? 'filled' : ''}`;
      const uDef = slotUnitId ? unitMap.get(slotUnitId) : undefined;
      if (uDef) {
        cBtn.appendChild(createPortraitContainer(uDef, state.customUnitAssets[uDef.id], 'sm'));
        const nm = document.createElement('strong');
        nm.style.fontSize = '0.64rem';
        nm.textContent = uDef.name;
        const lv = document.createElement('span');
        lv.className = 'badge badge-r tabular-nums';
        lv.textContent = `Lv ${crystalLevel}`;
        cBtn.append(nm, lv);
        cBtn.addEventListener('click', () => {
          const res = toggleResonatingSlot(state, uDef.id, cIdx, rules);
          if (res.ok) ctx.onStateChanged();
          showToast(res.message, 'info');
          render();
        });
      } else {
        const tag = document.createElement('span');
        tag.className = 'slot-tag';
        tag.textContent = `Slot #${cIdx + 1}`;
        const plus = document.createElement('span');
        plus.style.fontSize = '1.2rem';
        plus.style.color = '#38BDF8';
        plus.textContent = '+';
        const addLbl = document.createElement('span');
        addLbl.className = 'muted';
        addLbl.style.fontSize = '0.62rem';
        addLbl.textContent = 'Sync Hero';
        cBtn.append(tag, plus, addLbl);
        cBtn.addEventListener('click', () => {
          openHeroPickerForCrystal(cIdx, crystalLevel, ctx, units, render);
        });
      }
      crystalDeck.appendChild(cBtn);
    });

    panel.append(coreBanner, keepersLbl, keeperRow, slotsLbl, crystalDeck);
    container.appendChild(panel);
  };

  const renderArmoryTab = (container: HTMLElement) => {
    const armoryPanel = document.createElement('section');
    armoryPanel.className = 'panel';

    const allGear = Object.values(state.gearInventory);
    const armHead = document.createElement('div');
    armHead.className = 'panel-header';
    const armTitle = document.createElement('h2');
    armTitle.className = 'panel-title';
    armTitle.textContent = `Gear Armory (${allGear.length} Pieces)`;

    const sortBtn = document.createElement('button');
    sortBtn.type = 'button';
    sortBtn.className = 'btn btn-sm';
    sortBtn.textContent = armorySort === 'power' ? 'Sort: Power' : 'Sort: Rarity';
    sortBtn.addEventListener('click', () => {
      armorySort = armorySort === 'power' ? 'rarity' : 'power';
      render();
    });
    armHead.append(armTitle, sortBtn);

    // Slot Filter Pills
    const filterRow = document.createElement('div');
    filterRow.className = 'attr-filter-pills';
    filterRow.style.marginBottom = '10px';
    (['all', 'weapon', 'helm', 'armor', 'boots'] as const).forEach((s) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `attr-pill-btn ${armorySlotFilter === s ? 'active' : ''}`;
      btn.textContent = s === 'all' ? 'ALL SLOTS' : s.toUpperCase();
      btn.addEventListener('click', () => {
        armorySlotFilter = s;
        render();
      });
      filterRow.appendChild(btn);
    });

    const filtered = allGear
      .filter((g) => armorySlotFilter === 'all' || g.slot === armorySlotFilter)
      .sort((a, b) => {
        if (armorySort === 'rarity') {
          const rDiff = RARITY_RANK[b.rarity] - RARITY_RANK[a.rarity];
          if (rDiff !== 0) return rDiff;
        }
        return getGearScore(b, rules) - getGearScore(a, rules);
      });

    const owners = getEquippedOwnerMap(state);
    const armList = document.createElement('div');
    armList.className = 'armory-grid';

    if (filtered.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'muted';
      empty.textContent = 'No gear matches this slot yet. Clear Story stages or claim AFK chests!';
      armList.appendChild(empty);
    }

    for (const item of filtered) {
      const st = getScaledGearStats(item, rules);
      const ownerId = owners.get(item.id);
      const ownerDef = ownerId ? unitMap.get(ownerId) : undefined;

      const card = document.createElement('div');
      card.className = `armory-gear-card gear-rarity-${item.rarity}`;

      const iconCol = document.createElement('div');
      iconCol.className = 'armory-icon-col';
      iconCol.appendChild(createGearIcon(item.slot, item.rarity, 52));
      const lvPill = document.createElement('span');
      lvPill.className = 'armory-lv-pill tabular-nums';
      lvPill.textContent = `Lv ${item.level}`;
      iconCol.appendChild(lvPill);

      const infoCol = document.createElement('div');
      infoCol.className = 'armory-info-col';

      const topLine = document.createElement('div');
      topLine.className = 'armory-top-line';
      const nameEl = document.createElement('strong');
      nameEl.textContent = item.name;
      const rarBadge = document.createElement('span');
      rarBadge.className = `badge gear-badge-${item.rarity}`;
      rarBadge.textContent = `${item.rarity.toUpperCase()} · ${item.slot.toUpperCase()}`;
      topLine.append(nameEl, rarBadge);

      const statRow = document.createElement('div');
      statRow.className = 'armory-stat-chips tabular-nums';
      const pushChip = (txt: string) => {
        const sp = document.createElement('span');
        sp.className = 'gear-stat-chip';
        sp.textContent = txt;
        statRow.appendChild(sp);
      };
      if (st.hp) pushChip(`+${st.hp} HP`);
      if (st.atk) pushChip(`+${st.atk} ATK`);
      if (st.def) pushChip(`+${st.def} DEF`);
      if (st.spd) pushChip(`+${st.spd} SPD`);
      if (st.critChance) pushChip(`+${Math.round(st.critChance * 100)}% CRIT`);

      const ownerLine = document.createElement('div');
      ownerLine.className = 'armory-owner-line';
      if (ownerDef) {
        ownerLine.appendChild(createPortraitContainer(ownerDef, state.customUnitAssets[ownerDef.id], 'sm'));
        const oTxt = document.createElement('span');
        oTxt.textContent = `Equipped on ${ownerDef.name}`;
        ownerLine.appendChild(oTxt);
      } else {
        const oTxt = document.createElement('span');
        oTxt.className = 'muted';
        oTxt.textContent = 'Available in Armory Bag';
        ownerLine.appendChild(oTxt);
      }

      const btnRow = document.createElement('div');
      btnRow.className = 'control-group';

      const eqBtn = document.createElement('button');
      eqBtn.type = 'button';
      eqBtn.className = 'btn btn-sm btn-emerald';
      eqBtn.textContent = ownerDef ? 'Swap Hero' : 'Equip Hero';
      eqBtn.addEventListener('click', () => openEquipHeroModal(item.id, ctx, units, render));

      const upCost = getGearUpgradeCost(item.level, rules);
      const upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.className = 'btn btn-primary btn-sm';
      upBtn.disabled = item.level >= rules.gear.maxLevel || state.gold < upCost;
      upBtn.textContent =
        item.level >= rules.gear.maxLevel ? 'Max Lv' : `Enhance (${upCost.toLocaleString()}G)`;
      upBtn.addEventListener('click', () => {
        const res = upgradeGearItem(state, item.id, rules);
        if (res.ok) ctx.onStateChanged();
        showToast(res.message, res.ok ? 'success' : 'error');
        render();
      });

      btnRow.append(eqBtn, upBtn);
      infoCol.append(topLine, statRow, ownerLine, btnRow);
      card.append(iconCol, infoCol);
      armList.appendChild(card);
    }

    armoryPanel.append(armHead, filterRow, armList);
    container.appendChild(armoryPanel);
  };

  const render = () => {
    root.replaceChildren();

    const subNav = document.createElement('div');
    subNav.className = 'subtab-bar';
    const tabs: { id: CrystalTab; label: string }[] = [
      { id: 'crystal', label: '◈ Resonating Crystal' },
      { id: 'armory', label: `⚔ Gear Armory (${Object.keys(state.gearInventory).length})` },
    ];
    for (const t of tabs) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `subtab-btn ${activeCrystalTab === t.id ? 'active' : ''}`;
      btn.textContent = t.label;
      btn.addEventListener('click', () => {
        activeCrystalTab = t.id;
        render();
      });
      subNav.appendChild(btn);
    }

    const body = document.createElement('div');
    if (activeCrystalTab === 'crystal') {
      renderCrystalTab(body);
    } else {
      renderArmoryTab(body);
    }

    root.append(subNav, body);
  };

  render();
  return () => {};
}
