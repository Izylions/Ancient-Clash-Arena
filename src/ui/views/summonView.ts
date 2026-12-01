import {
  buyTicketsWithGold,
  exchangeCards,
  getFodderCopiesByRarity,
  performSummon,
  redeemShards,
} from '../../engine/gacha';
import type {
  ExchangeRecipeKey,
  GameRules,
  Rarity,
  SaveState,
  ShardShopItem,
  SummonPullResult,
  UnitDef,
} from '../../types/game';
import { showToast } from '../components/toast';
import { createPortraitContainer, createRarityBadge } from '../unitVisuals';

export interface SummonViewContext {
  state: SaveState;
  rules: GameRules;
  units: readonly UnitDef[];
  onStateChanged: () => void;
}

let lastPullResults: SummonPullResult[] = [];

export function mountSummonView(root: HTMLElement, ctx: SummonViewContext): () => void {
  const { state, rules, units } = ctx;

  const render = () => {
    root.replaceChildren();
    const layout = document.createElement('div');
    layout.className = 'summon-layout';

    // Left: Summon Altar
    const summonPanel = document.createElement('section');
    summonPanel.className = 'panel';

    const head = document.createElement('div');
    head.className = 'panel-header';
    const title = document.createElement('h2');
    title.className = 'panel-title';
    title.textContent = 'Ancient Summon Altar';
    const ticketBadge = document.createElement('span');
    ticketBadge.className = 'badge badge-sr tabular-nums';
    ticketBadge.textContent = `Tickets: ${state.tickets}`;
    head.append(title, ticketBadge);

    const oddsLine = document.createElement('div');
    oddsLine.className = 'control-group';
    oddsLine.style.marginBottom = '10px';
    (['R', 'SR', 'SSR', 'UR'] as Rarity[]).forEach((r) => {
      const chip = document.createElement('span');
      chip.className = `badge badge-${r.toLowerCase()} tabular-nums`;
      chip.textContent = `${r}: ${(rules.summon.rates[r] * 100).toFixed(1)}%`;
      oddsLine.appendChild(chip);
    });

    const pityWrap = document.createElement('div');
    pityWrap.className = 'pity-bar-wrap';

    const makePityRow = (label: string, current: number, max: number, color: string) => {
      const row = document.createElement('div');
      row.className = 'progress-row tabular-nums';
      const top = document.createElement('div');
      top.style.display = 'flex';
      top.style.justifyContent = 'space-between';
      const l = document.createElement('span');
      l.textContent = label;
      const v = document.createElement('span');
      v.textContent = `${current} / ${max}`;
      top.append(l, v);
      const track = document.createElement('div');
      track.className = 'progress-track';
      const fill = document.createElement('div');
      fill.className = 'progress-fill';
      fill.style.width = `${Math.min(100, Math.round((current / Math.max(1, max)) * 100))}%`;
      fill.style.background = color;
      track.appendChild(fill);
      row.append(top, track);
      return row;
    };

    pityWrap.append(
      makePityRow('SR+ Guarantee Pity', state.pity.sinceSr, rules.summon.pity.srOrHigherEvery, '#6366F1'),
      makePityRow('SSR Guarantee Pity', state.pity.sinceSsr, rules.summon.pity.ssrPityThreshold, '#F59E0B'),
      makePityRow('UR Guarantee Pity', state.pity.sinceUr, rules.summon.pity.urPityThreshold, '#F43F5E'),
    );

    const btnRow = document.createElement('div');
    btnRow.className = 'control-group';

    const pull1Btn = document.createElement('button');
    pull1Btn.type = 'button';
    pull1Btn.className = 'btn btn-arcane';
    pull1Btn.textContent = `Summon 1x (${rules.summon.ticketCostSingle} Ticket)`;
    pull1Btn.disabled = state.tickets < rules.summon.ticketCostSingle;
    pull1Btn.addEventListener('click', () => {
      const out = performSummon(state, 1, rules, units);
      if (out.ok) {
        lastPullResults = out.results;
        ctx.onStateChanged();
      }
      showToast(out.message, out.ok ? 'success' : 'error');
      render();
    });

    const pull10Btn = document.createElement('button');
    pull10Btn.type = 'button';
    pull10Btn.className = 'btn btn-primary';
    pull10Btn.textContent = `Summon 10x (${rules.summon.ticketCostTen} Tickets)`;
    pull10Btn.disabled = state.tickets < rules.summon.ticketCostTen;
    pull10Btn.addEventListener('click', () => {
      const out = performSummon(state, 10, rules, units);
      if (out.ok) {
        lastPullResults = out.results;
        ctx.onStateChanged();
      }
      showToast(out.message, out.ok ? 'success' : 'error');
      render();
    });

    const buyTicketBtn = document.createElement('button');
    buyTicketBtn.type = 'button';
    buyTicketBtn.className = 'btn';
    buyTicketBtn.textContent = `Buy 1 Ticket (${rules.summon.goldPerTicket}G)`;
    buyTicketBtn.disabled = state.gold < rules.summon.goldPerTicket;
    buyTicketBtn.addEventListener('click', () => {
      const res = buyTicketsWithGold(state, 1, rules);
      if (res.ok) ctx.onStateChanged();
      showToast(res.message, res.ok ? 'success' : 'error');
      render();
    });

    btnRow.append(pull1Btn, pull10Btn, buyTicketBtn);

    const resultsHeading = document.createElement('h3');
    resultsHeading.className = 'panel-title';
    resultsHeading.style.marginTop = '16px';
    resultsHeading.textContent =
      lastPullResults.length > 0 ? 'Latest Summon Results' : 'Pull Results Appear Here';

    const resultsGrid = document.createElement('div');
    resultsGrid.className = 'pull-results-grid';

    for (const item of lastPullResults) {
      const card = document.createElement('div');
      card.className = `hero-card rarity-${item.rarity}`;
      card.appendChild(createPortraitContainer(item.unit, state.customUnitAssets[item.unit.id]));

      const meta = document.createElement('div');
      meta.className = 'hero-card-meta';
      meta.appendChild(createRarityBadge(item.rarity));

      const tag = document.createElement('span');
      tag.className =
        item.status === 'new'
          ? 'badge badge-r'
          : item.status === 'overflow_shards'
            ? 'badge badge-ur'
            : 'badge badge-spike';
      tag.textContent =
        item.status === 'new'
          ? 'NEW'
          : item.status === 'overflow_shards'
            ? `+${item.shardsGranted} Shards`
            : '+1 Copy';
      meta.appendChild(tag);

      const name = document.createElement('div');
      name.className = 'hero-card-name';
      name.textContent = item.unit.name;

      card.append(meta, name);
      resultsGrid.appendChild(card);
    }

    summonPanel.append(head, oddsLine, pityWrap, btnRow, resultsHeading, resultsGrid);

    // Right: Card Exchange Ladder & Arcane Shard Shop
    const rightCol = document.createElement('div');
    rightCol.style.display = 'flex';
    rightCol.style.flexDirection = 'column';
    rightCol.style.gap = '14px';

    const exchangePanel = document.createElement('section');
    exchangePanel.className = 'panel';

    const exHead = document.createElement('div');
    exHead.className = 'panel-header';
    const exTitle = document.createElement('h2');
    exTitle.className = 'panel-title';
    exTitle.textContent = 'Card Exchange Ladder';
    const exSub = document.createElement('span');
    exSub.className = 'muted';
    exSub.textContent = 'Uses spare copies only (never base hero)';
    exHead.append(exTitle, exSub);

    const recipesList = document.createElement('div');
    recipesList.style.display = 'flex';
    recipesList.style.flexDirection = 'column';
    recipesList.style.gap = '10px';

    const recipeKeys: ExchangeRecipeKey[] = ['R_TO_SR', 'SR_TO_SSR', 'SSR_TO_UR'];
    for (const key of recipeKeys) {
      const recipe = rules.exchange.ladder[key];
      const available = getFodderCopiesByRarity(state, recipe.from, units);
      const card = document.createElement('div');
      card.className = 'exchange-card';

      const top = document.createElement('div');
      top.style.display = 'flex';
      top.style.justifyContent = 'space-between';
      top.style.alignItems = 'center';

      const label = document.createElement('strong');
      label.className = 'tabular-nums';
      label.textContent = `${recipe.cost} ${recipe.from} Copies -> ${recipe.output} ${recipe.to} Hero`;

      const avail = document.createElement('span');
      avail.className = 'muted tabular-nums';
      avail.textContent = `Spare: ${available}/${recipe.cost}`;
      top.append(label, avail);

      const actionRow = document.createElement('div');
      actionRow.style.display = 'flex';
      actionRow.style.gap = '8px';

      const targetSel = document.createElement('select');
      targetSel.className = 'filter-select';
      targetSel.style.flex = '1';
      targetSel.setAttribute('aria-label', `Target ${recipe.to} hero`);
      const randOpt = document.createElement('option');
      randOpt.value = '';
      randOpt.textContent = `Random ${recipe.to} Hero`;
      targetSel.appendChild(randOpt);
      for (const candidate of units.filter((u) => u.rarity === recipe.to)) {
        const opt = document.createElement('option');
        opt.value = candidate.id;
        opt.textContent = candidate.name;
        targetSel.appendChild(opt);
      }

      const exBtn = document.createElement('button');
      exBtn.type = 'button';
      exBtn.className = 'btn btn-emerald btn-sm';
      exBtn.textContent = 'Exchange';
      exBtn.disabled = available < recipe.cost;
      exBtn.addEventListener('click', () => {
        const res = exchangeCards(state, key, rules, units, undefined, targetSel.value || undefined);
        if (res.ok) {
          lastPullResults = res.results;
          ctx.onStateChanged();
        }
        showToast(res.message, res.ok ? 'success' : 'error');
        render();
      });

      actionRow.append(targetSel, exBtn);
      card.append(top, actionRow);
      recipesList.appendChild(card);
    }

    exchangePanel.append(exHead, recipesList);

    // Shard Shop
    const shardPanel = document.createElement('section');
    shardPanel.className = 'panel';

    const shHead = document.createElement('div');
    shHead.className = 'panel-header';
    const shTitle = document.createElement('h2');
    shTitle.className = 'panel-title';
    shTitle.textContent = 'Arcane Shard Shop';
    const shBal = document.createElement('span');
    shBal.className = 'badge badge-ur tabular-nums';
    shBal.textContent = `Shards: ${state.shards.toLocaleString()}`;
    shHead.append(shTitle, shBal);

    const shopGrid = document.createElement('div');
    shopGrid.style.display = 'grid';
    shopGrid.style.gridTemplateColumns = 'repeat(2, 1fr)';
    shopGrid.style.gap = '8px';

    const shopItems: { key: ShardShopItem; label: string }[] = [
      { key: 'TICKET', label: '1 Summon Ticket' },
      { key: 'SR', label: 'Random SR Hero' },
      { key: 'SSR', label: 'Random SSR Hero' },
      { key: 'UR', label: 'Random UR Hero' },
    ];

    for (const item of shopItems) {
      const cost = rules.exchange.shardShop[item.key];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn';
      btn.style.flexDirection = 'column';
      btn.style.padding = '10px';
      btn.disabled = state.shards < cost;

      const t = document.createElement('span');
      t.textContent = item.label;
      const c = document.createElement('span');
      c.className = 'muted tabular-nums';
      c.textContent = `${cost.toLocaleString()} Shards`;
      btn.append(t, c);

      btn.addEventListener('click', () => {
        const res = redeemShards(state, item.key, rules, units);
        if (res.ok) {
          if (res.result) lastPullResults = [res.result];
          ctx.onStateChanged();
        }
        showToast(res.message, res.ok ? 'success' : 'error');
        render();
      });
      shopGrid.appendChild(btn);
    }

    shardPanel.append(shHead, shopGrid);
    rightCol.append(exchangePanel, shardPanel);
    layout.append(summonPanel, rightCol);
    root.appendChild(layout);
  };

  render();
  return () => {};
}
