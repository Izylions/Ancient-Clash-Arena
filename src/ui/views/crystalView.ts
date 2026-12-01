import { getGearUpgradeCost, getEquippedOwnerMap, getScaledGearStats, upgradeGearItem } from '../../engine/gear';
import { getResonatingCrystalLevel, getUnitMap, toggleResonatingSlot } from '../../engine/progression';
import type { GameRules, SaveState, UnitDef } from '../../types/game';
import { showToast } from '../components/toast';
import { createPortraitContainer } from '../unitVisuals';

export interface CrystalViewContext {
  state: SaveState;
  rules: GameRules;
  units: readonly UnitDef[];
  onStateChanged: () => void;
}

let selectedHeroToSync = '';

export function mountCrystalView(root: HTMLElement, ctx: CrystalViewContext): () => void {
  const { state, rules, units } = ctx;
  const unitMap = getUnitMap(units);

  const render = () => {
    root.replaceChildren();
    const crystalLevel = getResonatingCrystalLevel(state);

    // Top 5 Highest Level Crystal Keepers
    const ownedSorted = Object.values(state.owned)
      .sort((a, b) => b.level - a.level || b.star - a.star)
      .slice(0, 5);

    const crystalPanel = document.createElement('section');
    crystalPanel.className = 'panel';

    const head = document.createElement('div');
    head.className = 'panel-header';
    const title = document.createElement('h2');
    title.className = 'panel-title';
    title.textContent = `Resonating Crystal · Sync Lv ${crystalLevel}`;
    const sub = document.createElement('span');
    sub.className = 'badge badge-r tabular-nums';
    sub.textContent = `${state.resonatingSlots.filter(Boolean).length}/${rules.progression.resonatingSlotCount} Synced`;
    head.append(title, sub);

    const desc = document.createElement('p');
    desc.className = 'muted';
    desc.style.margin = '0 0 8px';
    desc.textContent = 'Your 5 highest-level Crystal Keepers automatically share Lv ' + crystalLevel + ' with heroes slotted below.';

    const keeperRow = document.createElement('div');
    keeperRow.className = 'squad-deck';
    for (let i = 0; i < 5; i++) {
      const k = ownedSorted[i];
      const def = k ? unitMap.get(k.unitId) : undefined;
      const card = document.createElement('div');
      card.className = 'squad-slot frontline';
      const tag = document.createElement('span');
      tag.className = 'slot-tag';
      tag.textContent = i === 4 ? 'Sync Core' : `Keeper #${i + 1}`;
      card.appendChild(tag);
      if (k && def) {
        card.appendChild(createPortraitContainer(def, state.customUnitAssets[def.id], 'sm'));
        const nm = document.createElement('strong');
        nm.style.fontSize = '0.67rem';
        nm.textContent = def.name;
        const lv = document.createElement('span');
        lv.className = 'badge badge-ssr tabular-nums';
        lv.textContent = `Lv ${k.level}`;
        card.append(nm, lv);
      }
      keeperRow.appendChild(card);
    }

    // Hero Selector for Crystal Slots
    const ownedList = Object.keys(state.owned)
      .map((id) => unitMap.get(id))
      .filter((u): u is UnitDef => Boolean(u));
    if (!selectedHeroToSync || !state.owned[selectedHeroToSync]) {
      selectedHeroToSync =
        ownedList.find((u) => !state.resonatingSlots.includes(u.id))?.id ?? ownedList[0]?.id ?? '';
    }

    const pickRow = document.createElement('div');
    pickRow.className = 'control-group';
    pickRow.style.marginBottom = '10px';
    const pickSel = document.createElement('select');
    pickSel.className = 'filter-select';
    pickSel.style.flex = '1';
    pickSel.setAttribute('aria-label', 'Select hero to place in Resonating Crystal');
    for (const u of ownedList) {
      const opt = document.createElement('option');
      opt.value = u.id;
      opt.textContent = `${u.name} (Base Lv ${state.owned[u.id]?.level ?? 1})`;
      opt.selected = u.id === selectedHeroToSync;
      pickSel.appendChild(opt);
    }
    pickSel.addEventListener('change', () => {
      selectedHeroToSync = pickSel.value;
      render();
    });
    pickRow.appendChild(pickSel);

    const crystalDeck = document.createElement('div');
    crystalDeck.className = 'crystal-deck';
    state.resonatingSlots.forEach((slotUnitId, cIdx) => {
      const cBtn = document.createElement('button');
      cBtn.type = 'button';
      cBtn.className = 'crystal-slot';
      const uDef = slotUnitId ? unitMap.get(slotUnitId) : undefined;
      if (uDef) {
        cBtn.appendChild(createPortraitContainer(uDef, state.customUnitAssets[uDef.id], 'sm'));
        const nm = document.createElement('strong');
        nm.style.fontSize = '0.67rem';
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
        const addLbl = document.createElement('span');
        addLbl.className = 'muted';
        addLbl.style.fontSize = '0.65rem';
        addLbl.textContent = selectedHeroToSync ? `+ Sync` : 'Empty';
        cBtn.append(tag, addLbl);
        cBtn.addEventListener('click', () => {
          if (!selectedHeroToSync) return;
          const res = toggleResonatingSlot(state, selectedHeroToSync, cIdx, rules);
          if (res.ok) ctx.onStateChanged();
          showToast(res.message, res.ok ? 'success' : 'error');
          render();
        });
      }
      crystalDeck.appendChild(cBtn);
    });

    crystalPanel.append(head, desc, keeperRow, pickRow, crystalDeck);

    // Gear Armory Section
    const armoryPanel = document.createElement('section');
    armoryPanel.className = 'panel';
    const armHead = document.createElement('div');
    armHead.className = 'panel-header';
    const armTitle = document.createElement('h2');
    armTitle.className = 'panel-title';
    const allGear = Object.values(state.gearInventory);
    armTitle.textContent = `Gear Armory (${allGear.length} Items)`;
    const armSub = document.createElement('span');
    armSub.className = 'muted';
    armSub.textContent = 'Equip in Heroes';
    armHead.append(armTitle, armSub);

    const armList = document.createElement('div');
    armList.style.display = 'flex';
    armList.style.flexDirection = 'column';
    armList.style.gap = '7px';

    const owners = getEquippedOwnerMap(state);
    for (const item of allGear) {
      const st = getScaledGearStats(item, rules);
      const ownerId = owners.get(item.id);
      const ownerDef = ownerId ? unitMap.get(ownerId) : undefined;
      const row = document.createElement('div');
      row.className = 'exchange-card';

      const top = document.createElement('div');
      top.style.display = 'flex';
      top.style.justifyContent = 'space-between';
      top.style.alignItems = 'center';
      const left = document.createElement('strong');
      left.style.fontSize = '0.8rem';
      left.textContent = `${item.name} · ${item.slot.toUpperCase()} Lv ${item.level}/${rules.gear.maxLevel}`;
      const badge = document.createElement('span');
      badge.className = 'badge badge-ssr';
      badge.textContent = item.rarity.toUpperCase();
      top.append(left, badge);

      const parts: string[] = [];
      if (st.hp) parts.push(`+${st.hp} HP`);
      if (st.atk) parts.push(`+${st.atk} ATK`);
      if (st.def) parts.push(`+${st.def} DEF`);
      if (st.spd) parts.push(`+${st.spd} SPD`);
      if (st.critChance) parts.push(`+${Math.round(st.critChance * 100)}% CRIT`);
      if (ownerDef) parts.push(`On ${ownerDef.name}`);

      const bottom = document.createElement('div');
      bottom.style.display = 'flex';
      bottom.style.justifyContent = 'space-between';
      bottom.style.alignItems = 'center';
      bottom.style.gap = '8px';

      const meta = document.createElement('span');
      meta.className = 'muted tabular-nums';
      meta.textContent = parts.join(' · ');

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
        render();
      });

      bottom.append(meta, upBtn);
      row.append(top, bottom);
      armList.appendChild(row);
    }

    armoryPanel.append(armHead, armList);
    root.append(crystalPanel, armoryPanel);
  };

  render();
  return () => {};
}
