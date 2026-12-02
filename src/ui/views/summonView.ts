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
import { createLootIcon } from '../gearIcons';
import { createPortraitContainer, createRarityBadge } from '../unitVisuals';

export interface SummonViewContext {
  state: SaveState;
  rules: GameRules;
  units: readonly UnitDef[];
  onStateChanged: () => void;
}

type TavernTab = 'altar' | 'wishlist' | 'exchange' | 'shop';

const RARITY_SCORE: Record<Rarity, number> = {
  R: 0,
  SR: 1,
  SSR: 2,
  UR: 3,
};

let activeTavernTab: TavernTab = 'altar';
let lastPullResults: SummonPullResult[] = [];

function getHighestRarity(results: readonly SummonPullResult[]): Rarity {
  let best: Rarity = 'R';
  for (const r of results) {
    if (RARITY_SCORE[r.rarity] > RARITY_SCORE[best]) {
      best = r.rarity;
    }
  }
  return best;
}

function createArcaneGenieSvg(casting = false): SVGSVGElement {
  const ns = 'http://www.w3.org/2000/svg';
  const el = (tag: string, attrs: Record<string, string | number>) => {
    const n = document.createElementNS(ns, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
    return n;
  };

  const svg = el('svg', {
    viewBox: '0 0 180 150',
    class: `genie-svg ${casting ? 'casting' : ''}`,
    'aria-hidden': 'true',
  }) as SVGSVGElement;

  const defs = el('defs', {});
  const bodyGrad = el('linearGradient', { id: 'genieBodyGrad', x1: '0%', y1: '0%', x2: '0%', y2: '100%' });
  bodyGrad.appendChild(el('stop', { offset: '0%', 'stop-color': '#38BDF8' }));
  bodyGrad.appendChild(el('stop', { offset: '55%', 'stop-color': '#6366F1' }));
  bodyGrad.appendChild(el('stop', { offset: '100%', 'stop-color': '#1E1B4B', 'stop-opacity': '0.9' }));
  defs.appendChild(bodyGrad);

  const auraGrad = el('radialGradient', { id: 'genieOrbGlow', cx: '50%', cy: '50%', r: '50%' });
  auraGrad.appendChild(el('stop', { offset: '0%', 'stop-color': '#FEF08A', 'stop-opacity': '0.95' }));
  auraGrad.appendChild(el('stop', { offset: '60%', 'stop-color': '#A855F7', 'stop-opacity': '0.45' }));
  auraGrad.appendChild(el('stop', { offset: '100%', 'stop-color': '#6366F1', 'stop-opacity': '0' }));
  defs.appendChild(auraGrad);
  svg.appendChild(defs);

  // Summoning runic circle under lamp
  svg.appendChild(el('ellipse', { cx: 90, cy: 132, rx: 68, ry: 12, fill: 'none', stroke: '#F59E0B', 'stroke-width': 1.6, 'stroke-dasharray': '6 4', 'stroke-opacity': 0.7 }));
  svg.appendChild(el('ellipse', { cx: 90, cy: 132, rx: 48, ry: 8, fill: 'rgba(99,102,241,0.18)', stroke: '#38BDF8', 'stroke-width': 1 }));

  // Golden Astral Lamp
  svg.appendChild(el('path', { d: 'M62 128 Q90 138 118 128 L112 117 Q90 121 68 117 Z', fill: '#B45309', stroke: '#FDE68A', 'stroke-width': 1.6 }));
  svg.appendChild(el('path', { d: 'M116 122 Q132 118 134 110 Q124 116 112 119', fill: '#F59E0B', stroke: '#FEF08A', 'stroke-width': 1.3 }));

  // Swirl mist rising from lamp into Djinn torso
  svg.appendChild(el('path', { d: 'M90 118 C74 106 105 95 75 76 C60 66 56 44 74 36 C86 30 98 30 110 38 C126 48 120 68 104 77 C86 87 104 104 90 118 Z', fill: 'url(#genieBodyGrad)', stroke: '#93C5FD', 'stroke-width': 1.6 }));

  // Djinn Turban + Arcane Gem
  svg.appendChild(el('ellipse', { cx: 90, cy: 25, rx: 16, ry: 11, fill: '#312E81', stroke: '#C7D2FE', 'stroke-width': 1.5 }));
  svg.appendChild(el('path', { d: 'M75 21 Q90 8 105 21 Q98 12 90 15 Q82 12 75 21 Z', fill: '#F59E0B', stroke: '#FEF08A', 'stroke-width': 1.2 }));
  svg.appendChild(el('polygon', { points: '90,11 94,16 90,21 86,16', fill: '#F43F5E', stroke: '#FFE4E6', 'stroke-width': 0.9 }));

  // Luminous eyes
  svg.appendChild(el('circle', { cx: 85, cy: 26, r: 2.1, fill: '#FEF08A' }));
  svg.appendChild(el('circle', { cx: 95, cy: 26, r: 2.1, fill: '#FEF08A' }));

  // Conjuring Hands & Arcane Spell Orb
  svg.appendChild(el('path', { d: 'M64 56 Q44 52 38 40 M116 56 Q136 52 142 40', fill: 'none', stroke: '#7DD3FC', 'stroke-width': 5, 'stroke-linecap': 'round' }));
  svg.appendChild(el('circle', { cx: 36, cy: 38, r: casting ? 16 : 11, fill: 'url(#genieOrbGlow)' }));
  svg.appendChild(el('circle', { cx: 144, cy: 38, r: casting ? 16 : 11, fill: 'url(#genieOrbGlow)' }));
  svg.appendChild(el('circle', { cx: 36, cy: 38, r: 4.5, fill: '#FEF9C3' }));
  svg.appendChild(el('circle', { cx: 144, cy: 38, r: 4.5, fill: '#FEF9C3' }));

  // Orbiting Sparkles
  const sparkles: [number, number, string][] = [
    [22, 70, '#38BDF8'],
    [156, 68, '#F43F5E'],
    [52, 16, '#FDE047'],
    [128, 18, '#A7F3D0'],
  ];
  for (const [cx, cy, color] of sparkles) {
    svg.appendChild(el('circle', { cx, cy, r: 2.6, fill: color }));
  }

  return svg;
}

export function mountSummonView(root: HTMLElement, ctx: SummonViewContext): () => void {
  const { state, rules, units } = ctx;
  const unitMap = new Map(units.map((u) => [u.id, u]));
  const activeTimers = new Set<number>();
  let destroyed = false;
  let altarBurstActive = false;

  const scheduleTimer = (fn: () => void, ms: number): number => {
    const id = window.setTimeout(() => {
      activeTimers.delete(id);
      if (!destroyed) fn();
    }, ms);
    activeTimers.add(id);
    return id;
  };

  const clearAllTimers = () => {
    for (const id of activeTimers) {
      window.clearTimeout(id);
    }
    activeTimers.clear();
  };

  const triggerAltarBurst = () => {
    altarBurstActive = true;
    scheduleTimer(() => {
      altarBurstActive = false;
      render();
    }, 650);
  };

  const openSummonCeremonyModal = (results: SummonPullResult[], allowSummonAgain: boolean) => {
    if (results.length === 0) return;

    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop ceremony-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');

    const card = document.createElement('div');
    card.className = 'modal-card modal-card-wide ceremony-card';

    const closeModal = () => {
      backdrop.remove();
    };

    const highest = getHighestRarity(results);
    let phase: 'casting' | 'cards' = state.skipSummonAnim ? 'cards' : 'casting';
    const flipped = new Set<number>();

    const renderPhase = () => {
      if (destroyed) {
        closeModal();
        return;
      }
      card.replaceChildren();

      if (phase === 'casting') {
        const castStage = document.createElement('div');
        castStage.className = `genie-cast-stage tier-${highest}`;

        const skipTop = document.createElement('button');
        skipTop.type = 'button';
        skipTop.className = 'btn btn-sm genie-skip-btn';
        skipTop.textContent = 'Skip ››';
        skipTop.addEventListener('click', () => {
          phase = 'cards';
          renderPhase();
        });

        const vortex = document.createElement('div');
        vortex.className = `genie-spell-vortex tier-${highest}`;
        vortex.appendChild(createArcaneGenieSvg(true));

        const castTitle = document.createElement('h3');
        castTitle.className = 'genie-cast-label';
        castTitle.textContent =
          highest === 'UR'
            ? 'PRISMATIC ASCENDANCE AWAKENS!'
            : highest === 'SSR'
              ? 'BLAZING MYTHIC SUMMON!'
              : highest === 'SR'
                ? 'ARCANE SPIRIT RESPONDS!'
                : 'SUMMONING FROM THE LAMP...';

        castStage.append(skipTop, vortex, castTitle);
        card.appendChild(castStage);
        return;
      }

      // Phase 2: Pokemon-Style Face-Down Tier-Colored Card Flip Reveal
      const head = document.createElement('div');
      head.className = 'panel-header';
      const title = document.createElement('h3');
      title.style.margin = '0';
      title.textContent =
        results.length === 1 ? 'Mystery Summon Card — Tap to Flip!' : `Mystery Summon Pack (${results.length} Cards)`;
      const legend = document.createElement('div');
      legend.className = 'control-group';
      legend.innerHTML =
        '<span class="badge badge-ssr" style="border-color:#F97316;color:#FED7AA">SSR = Orange</span>' +
        '<span class="badge badge-ur" style="background:#F8FAFC;color:#0F172A;border-color:#E879F9">UR = White Prismatic</span>';
      head.append(title, legend);

      const grid = document.createElement('div');
      grid.className = `flip-cards-grid ${results.length === 1 ? 'single-pull' : ''}`;

      const cardEls: HTMLElement[] = [];

      const updateFooterState = () => {
        if (flipped.size >= results.length) {
          flipAllBtn.style.display = 'none';
        }
      };

      results.forEach((item, idx) => {
        const outer = document.createElement('button');
        outer.type = 'button';
        outer.className = `flip-card tier-${item.rarity} ${flipped.has(idx) ? 'is-flipped' : ''}`;
        outer.setAttribute('aria-label', `Reveal mystery card ${idx + 1}`);

        const inner = document.createElement('div');
        inner.className = 'flip-card-inner';

        // Front-facing mystery card back BEFORE flip
        const back = document.createElement('div');
        back.className = `flip-card-back tier-${item.rarity}`;
        const crest = document.createElement('div');
        crest.className = 'mystery-card-crest';
        crest.innerHTML =
          item.rarity === 'UR'
            ? '<span class="mystery-star">✦</span><span class="mystery-tier">PRISMATIC UR</span>'
            : item.rarity === 'SSR'
              ? '<span class="mystery-star">🔥</span><span class="mystery-tier">ORANGE SSR</span>'
              : item.rarity === 'SR'
                ? '<span class="mystery-star">◈</span><span class="mystery-tier">ARCANE SR</span>'
                : '<span class="mystery-star">✧</span><span class="mystery-tier">TAP FLIP</span>';
        back.appendChild(crest);

        // Revealed Hero Face
        const front = document.createElement('div');
        front.className = `flip-card-front rarity-${item.rarity}`;
        front.appendChild(createPortraitContainer(item.unit, state.customUnitAssets[item.unit.id]));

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
              ? `+${item.shardsGranted} Crystals`
              : '+1 Copy';
        meta.appendChild(tag);

        const nm = document.createElement('div');
        nm.className = 'hero-card-name';
        nm.textContent = item.unit.name;

        front.append(meta, nm);
        inner.append(back, front);
        outer.appendChild(inner);

        outer.addEventListener('click', () => {
          if (flipped.has(idx)) return;
          flipped.add(idx);
          outer.classList.add('is-flipped');
          updateFooterState();
        });

        cardEls.push(outer);
        grid.appendChild(outer);
      });

      const footer = document.createElement('div');
      footer.className = 'modal-actions';
      footer.style.justifyContent = 'space-between';

      const leftBtns = document.createElement('div');
      leftBtns.className = 'control-group';

      const flipAllBtn = document.createElement('button');
      flipAllBtn.type = 'button';
      flipAllBtn.className = 'btn btn-primary';
      flipAllBtn.textContent = 'Flip All Cards';
      flipAllBtn.addEventListener('click', () => {
        let step = 0;
        results.forEach((_, idx) => {
          if (flipped.has(idx)) return;
          scheduleTimer(() => {
            flipped.add(idx);
            cardEls[idx]?.classList.add('is-flipped');
            updateFooterState();
          }, step * 80);
          step += 1;
        });
      });
      leftBtns.appendChild(flipAllBtn);

      if (allowSummonAgain) {
        const pullCount: 1 | 10 = results.length >= 10 ? 10 : 1;
        const cost = pullCount === 10 ? rules.summon.ticketCostTen : rules.summon.ticketCostSingle;
        const againBtn = document.createElement('button');
        againBtn.type = 'button';
        againBtn.className = 'btn btn-arcane';
        againBtn.disabled = state.tickets < cost;
        againBtn.textContent = `Summon ${pullCount}x (${cost} Scrolls)`;
        againBtn.addEventListener('click', () => {
          const out = performSummon(state, pullCount, rules, units);
          if (!out.ok) {
            showToast(out.message, 'error');
            return;
          }
          lastPullResults = out.results;
          ctx.onStateChanged();
          closeModal();
          render();
          openSummonCeremonyModal(out.results, true);
        });
        leftBtns.appendChild(againBtn);
      }

      const doneBtn = document.createElement('button');
      doneBtn.type = 'button';
      doneBtn.className = 'btn btn-emerald';
      doneBtn.textContent = 'Collect & Done';
      doneBtn.addEventListener('click', closeModal);

      footer.append(leftBtns, doneBtn);
      updateFooterState();

      card.append(head, grid, footer);
    };

    renderPhase();
    backdrop.appendChild(card);
    backdrop.addEventListener('click', (ev) => {
      if (ev.target === backdrop && phase === 'cards') {
        closeModal();
      }
    });
    document.body.appendChild(backdrop);

    if (phase === 'casting') {
      scheduleTimer(() => {
        if (phase === 'casting') {
          phase = 'cards';
          renderPhase();
        }
      }, 1250);
    }
  };

  const renderAltarTab = (container: HTMLElement) => {
    const altarCard = document.createElement('section');
    altarCard.className = 'panel altar-hero-panel';

    const head = document.createElement('div');
    head.className = 'panel-header';
    const title = document.createElement('h2');
    title.className = 'panel-title';
    title.textContent = 'Arcane Genie Summon Altar';
    const ticketBadge = document.createElement('span');
    ticketBadge.className = 'badge badge-sr tabular-nums';
    ticketBadge.style.gap = '4px';
    ticketBadge.appendChild(createLootIcon('tickets', 14));
    ticketBadge.appendChild(document.createTextNode(`${state.tickets} Scrolls`));
    head.append(title, ticketBadge);

    // Visual Genie Altar Stage
    const stage = document.createElement('div');
    stage.className = `genie-altar-stage ${altarBurstActive ? 'burst' : ''}`;
    stage.appendChild(createArcaneGenieSvg(altarBurstActive));

    const genieCaption = document.createElement('div');
    genieCaption.className = 'genie-caption';
    genieCaption.textContent = 'Rub the Astral Lamp to conjure Heroes · Tap mystery cards to reveal tier aura!';
    stage.appendChild(genieCaption);

    // Skip Animation Toggle
    const skipRow = document.createElement('label');
    skipRow.className = 'auto-continue-toggle';
    skipRow.style.marginBottom = '10px';
    const skipChk = document.createElement('input');
    skipChk.type = 'checkbox';
    skipChk.checked = state.skipSummonAnim;
    skipChk.addEventListener('change', () => {
      state.skipSummonAnim = skipChk.checked;
      ctx.onStateChanged();
    });
    const skipLbl = document.createElement('span');
    skipLbl.textContent = 'Skip Genie Spell-Cast Animation (jump straight to Card Flip)';
    skipRow.append(skipChk, skipLbl);

    // Summon & Buy Scroll Buttons
    const summonRow = document.createElement('div');
    summonRow.className = 'tavern-action-grid';

    const pull1Btn = document.createElement('button');
    pull1Btn.type = 'button';
    pull1Btn.className = 'btn btn-arcane';
    pull1Btn.disabled = state.tickets < rules.summon.ticketCostSingle;
    pull1Btn.textContent = `Summon 1x (${rules.summon.ticketCostSingle} Scroll)`;
    pull1Btn.addEventListener('click', () => {
      const out = performSummon(state, 1, rules, units);
      if (out.ok) {
        lastPullResults = out.results;
        ctx.onStateChanged();
        render();
        openSummonCeremonyModal(out.results, true);
      } else {
        showToast(out.message, 'error');
      }
    });

    const pull10Btn = document.createElement('button');
    pull10Btn.type = 'button';
    pull10Btn.className = 'btn btn-primary';
    pull10Btn.disabled = state.tickets < rules.summon.ticketCostTen;
    pull10Btn.textContent = `Summon 10x (${rules.summon.ticketCostTen} Scrolls)`;
    pull10Btn.addEventListener('click', () => {
      const out = performSummon(state, 10, rules, units);
      if (out.ok) {
        lastPullResults = out.results;
        ctx.onStateChanged();
        render();
        openSummonCeremonyModal(out.results, true);
      } else {
        showToast(out.message, 'error');
      }
    });

    const buy1Btn = document.createElement('button');
    buy1Btn.type = 'button';
    buy1Btn.className = 'btn btn-sm';
    buy1Btn.disabled = state.gold < rules.summon.goldPerTicket;
    buy1Btn.textContent = `Buy 1 Scroll (${rules.summon.goldPerTicket}G)`;
    buy1Btn.addEventListener('click', () => {
      const res = buyTicketsWithGold(state, 1, rules);
      if (res.ok) {
        ctx.onStateChanged();
        triggerAltarBurst();
      }
      showToast(res.message, res.ok ? 'success' : 'error');
      render();
    });

    const buy5Cost = rules.summon.goldPerTicket * 5;
    const buy5Btn = document.createElement('button');
    buy5Btn.type = 'button';
    buy5Btn.className = 'btn btn-sm';
    buy5Btn.disabled = state.gold < buy5Cost;
    buy5Btn.textContent = `Buy 5 Scrolls (${buy5Cost.toLocaleString()}G)`;
    buy5Btn.addEventListener('click', () => {
      const res = buyTicketsWithGold(state, 5, rules);
      if (res.ok) {
        ctx.onStateChanged();
        triggerAltarBurst();
      }
      showToast(res.message, res.ok ? 'success' : 'error');
      render();
    });

    summonRow.append(pull1Btn, pull10Btn, buy1Btn, buy5Btn);

    // Compact Pity & Rates Box
    const oddsLine = document.createElement('div');
    oddsLine.className = 'control-group';
    oddsLine.style.marginTop = '10px';
    (['R', 'SR', 'SSR', 'UR'] as Rarity[]).forEach((r) => {
      const chip = document.createElement('span');
      chip.className = `badge badge-${r.toLowerCase()} tabular-nums`;
      chip.textContent = `${r} ${(rules.summon.rates[r] * 100).toFixed(1)}%`;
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
      makePityRow('SR+ Pity', state.pity.sinceSr, rules.summon.pity.srOrHigherEvery, '#6366F1'),
      makePityRow('SSR Pity', state.pity.sinceSsr, rules.summon.pity.ssrPityThreshold, '#F97316'),
      makePityRow('UR Pity', state.pity.sinceUr, rules.summon.pity.urPityThreshold, '#F43F5E'),
    );

    altarCard.append(head, stage, skipRow, summonRow, oddsLine, pityWrap);

    if (lastPullResults.length > 0) {
      const resPanel = document.createElement('section');
      resPanel.className = 'panel';
      const rHead = document.createElement('div');
      rHead.className = 'panel-header';
      const rTitle = document.createElement('h3');
      rTitle.className = 'panel-title';
      rTitle.textContent = `Latest Summon (${lastPullResults.length})`;
      const replayBtn = document.createElement('button');
      replayBtn.type = 'button';
      replayBtn.className = 'btn btn-sm btn-primary';
      replayBtn.textContent = 'View Card Reveal';
      replayBtn.addEventListener('click', () => openSummonCeremonyModal(lastPullResults, false));
      rHead.append(rTitle, replayBtn);

      const grid = document.createElement('div');
      grid.className = 'pull-results-grid';
      for (const item of lastPullResults) {
        const card = document.createElement('div');
        card.className = `hero-card rarity-${item.rarity}`;
        card.appendChild(createPortraitContainer(item.unit, state.customUnitAssets[item.unit.id]));
        const meta = document.createElement('div');
        meta.className = 'hero-card-meta';
        meta.appendChild(createRarityBadge(item.rarity));
        const tag = document.createElement('span');
        tag.className = 'badge badge-spike';
        tag.textContent = item.status === 'new' ? 'NEW' : item.status === 'copy' ? '+1' : `+${item.shardsGranted}`;
        meta.appendChild(tag);
        const nm = document.createElement('div');
        nm.className = 'hero-card-name';
        nm.textContent = item.unit.name;
        card.append(meta, nm);
        grid.appendChild(card);
      }
      resPanel.append(rHead, grid);
      container.append(altarCard, resPanel);
    } else {
      container.appendChild(altarCard);
    }
  };

  const renderWishlistTab = (container: HTMLElement) => {
    const panel = document.createElement('section');
    panel.className = 'panel';

    const head = document.createElement('div');
    head.className = 'panel-header';
    const title = document.createElement('h2');
    title.className = 'panel-title';
    title.textContent = `Hero Wishlist · ${Math.round(rules.summon.wishlistWeight * 100)}% Focus`;
    const sub = document.createElement('span');
    sub.className = 'muted';
    sub.textContent = 'Tap hero portrait + name to focus';
    head.append(title, sub);

    // Active summary strip with mini portraits
    const summaryStrip = document.createElement('div');
    summaryStrip.className = 'wishlist-active-strip';
    const allWishIds = [...state.wishlist.UR, ...state.wishlist.SSR, ...state.wishlist.SR];
    if (allWishIds.length === 0) {
      const hint = document.createElement('span');
      hint.className = 'muted';
      hint.textContent = 'No Wishlist slots filled yet — select heroes below to boost their drop weight!';
      summaryStrip.appendChild(hint);
    } else {
      for (const id of allWishIds) {
        const u = unitMap.get(id);
        if (!u) continue;
        const badge = document.createElement('div');
        badge.className = `wishlist-mini-pill rarity-${u.rarity}`;
        badge.appendChild(createPortraitContainer(u, state.customUnitAssets[u.id], 'sm'));
        const nm = document.createElement('span');
        nm.textContent = u.name;
        badge.appendChild(nm);
        summaryStrip.appendChild(badge);
      }
    }

    panel.append(head, summaryStrip);

    (['UR', 'SSR', 'SR'] as const).forEach((rarity) => {
      const limit = rules.summon.wishlistLimits[rarity];
      const chosen = state.wishlist[rarity];

      const sec = document.createElement('div');
      sec.className = 'wishlist-tier-section';

      const sHead = document.createElement('div');
      sHead.className = 'wishlist-tier-head';
      const sLeft = document.createElement('div');
      sLeft.className = 'control-group';
      sLeft.appendChild(createRarityBadge(rarity));
      const sLbl = document.createElement('strong');
      sLbl.textContent = `${rarity} Focus Heroes`;
      sLeft.appendChild(sLbl);
      const countEl = document.createElement('span');
      countEl.className = 'muted tabular-nums';
      countEl.textContent = `${chosen.length} / ${limit} Selected`;
      sHead.append(sLeft, countEl);

      const grid = document.createElement('div');
      grid.className = 'wishlist-portrait-grid';

      for (const u of units.filter((x) => x.rarity === rarity)) {
        const active = chosen.includes(u.id);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `wishlist-hero-card rarity-${u.rarity} ${active ? 'active' : ''}`;

        btn.appendChild(createPortraitContainer(u, state.customUnitAssets[u.id], 'sm'));

        const info = document.createElement('div');
        info.className = 'wishlist-hero-info';
        const nm = document.createElement('strong');
        nm.textContent = u.name;
        const role = document.createElement('span');
        role.className = 'muted';
        role.textContent = `${u.role} · ${u.primaryAttr.toUpperCase()}`;
        info.append(nm, role);

        const check = document.createElement('span');
        check.className = 'wishlist-check';
        check.textContent = active ? '★' : '+';

        btn.append(info, check);
        btn.addEventListener('click', () => {
          if (active) {
            state.wishlist[rarity] = chosen.filter((id) => id !== u.id);
          } else if (chosen.length < limit) {
            state.wishlist[rarity] = [...chosen, u.id];
          } else {
            showToast(`${rarity} Wishlist limit is ${limit}. Deselect one first.`, 'error');
            return;
          }
          ctx.onStateChanged();
          render();
        });
        grid.appendChild(btn);
      }

      sec.append(sHead, grid);
      panel.appendChild(sec);
    });

    container.appendChild(panel);
  };

  const renderExchangeTab = (container: HTMLElement) => {
    const panel = document.createElement('section');
    panel.className = 'panel';

    const head = document.createElement('div');
    head.className = 'panel-header';
    const title = document.createElement('h2');
    title.className = 'panel-title';
    title.textContent = 'Card Exchange Transmuter';
    const sub = document.createElement('span');
    sub.className = 'muted';
    sub.textContent = 'Spare duplicate copies only';
    head.append(title, sub);
    panel.appendChild(head);

    const list = document.createElement('div');
    list.style.display = 'flex';
    list.style.flexDirection = 'column';
    list.style.gap = '10px';

    const recipeKeys: ExchangeRecipeKey[] = ['R_TO_SR', 'SR_TO_SSR', 'SSR_TO_UR'];
    for (const key of recipeKeys) {
      const recipe = rules.exchange.ladder[key];
      const available = getFodderCopiesByRarity(state, recipe.from, units);
      const ready = available >= recipe.cost;
      const pct = Math.min(100, Math.round((available / Math.max(1, recipe.cost)) * 100));

      const card = document.createElement('div');
      card.className = `exchange-upgrade-card ${ready ? 'ready' : ''}`;

      const top = document.createElement('div');
      top.className = 'exchange-flow-row';

      const fromWrap = document.createElement('div');
      fromWrap.className = 'control-group';
      fromWrap.appendChild(createRarityBadge(recipe.from));
      const fromTxt = document.createElement('strong');
      fromTxt.className = 'tabular-nums';
      fromTxt.textContent = `x${recipe.cost}`;
      fromWrap.appendChild(fromTxt);

      const arrow = document.createElement('span');
      arrow.className = 'exchange-arrow';
      arrow.textContent = '➔';

      const toWrap = document.createElement('div');
      toWrap.className = 'control-group';
      toWrap.appendChild(createRarityBadge(recipe.to));
      const toTxt = document.createElement('strong');
      toTxt.textContent = `${recipe.output} Hero`;
      toWrap.appendChild(toTxt);

      const avail = document.createElement('span');
      avail.className = 'muted tabular-nums';
      avail.style.marginLeft = 'auto';
      avail.textContent = `Spare: ${available}/${recipe.cost}`;

      top.append(fromWrap, arrow, toWrap, avail);

      const track = document.createElement('div');
      track.className = 'progress-track';
      const fill = document.createElement('div');
      fill.className = 'progress-fill';
      fill.style.width = `${pct}%`;
      fill.style.background = ready ? '#10B981' : '#6366F1';
      track.appendChild(fill);

      const actionRow = document.createElement('div');
      actionRow.style.display = 'flex';
      actionRow.style.alignItems = 'center';
      actionRow.style.gap = '8px';

      const previewHost = document.createElement('div');
      previewHost.style.flexShrink = '0';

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

      const syncTargetPreview = () => {
        previewHost.replaceChildren();
        const picked = targetSel.value ? unitMap.get(targetSel.value) : undefined;
        if (picked) {
          previewHost.appendChild(createPortraitContainer(picked, state.customUnitAssets[picked.id], 'sm'));
        } else {
          const myst = document.createElement('div');
          myst.className = `mystery-mini-slot badge-${recipe.to.toLowerCase()}`;
          myst.textContent = '?';
          previewHost.appendChild(myst);
        }
      };
      syncTargetPreview();
      targetSel.addEventListener('change', syncTargetPreview);

      const exBtn = document.createElement('button');
      exBtn.type = 'button';
      exBtn.className = `btn btn-sm ${ready ? 'btn-emerald' : ''}`;
      exBtn.textContent = 'Transmute';
      exBtn.disabled = !ready;
      exBtn.addEventListener('click', () => {
        const res = exchangeCards(state, key, rules, units, undefined, targetSel.value || undefined);
        if (res.ok) {
          lastPullResults = res.results;
          ctx.onStateChanged();
          render();
          openSummonCeremonyModal(res.results, false);
        } else {
          showToast(res.message, 'error');
        }
      });

      actionRow.append(previewHost, targetSel, exBtn);
      card.append(top, track, actionRow);
      list.appendChild(card);
    }

    panel.appendChild(list);
    container.appendChild(panel);
  };

  const renderShardShopTab = (container: HTMLElement) => {
    const panel = document.createElement('section');
    panel.className = 'panel';

    const head = document.createElement('div');
    head.className = 'panel-header';
    const title = document.createElement('h2');
    title.className = 'panel-title';
    title.textContent = 'Arcane Crystal Shop';
    const bal = document.createElement('span');
    bal.className = 'badge badge-ur tabular-nums';
    bal.style.gap = '4px';
    bal.appendChild(createLootIcon('shards', 14));
    bal.appendChild(document.createTextNode(`${state.shards.toLocaleString()} Crystals`));
    head.append(title, bal);

    const grid = document.createElement('div');
    grid.className = 'shard-shop-grid';

    const items: { key: ShardShopItem; title: string; sub: string; rarity: 'R' | 'SR' | 'SSR' | 'UR'; iconKind: 'tickets' | 'shards' }[] = [
      { key: 'TICKET', title: 'Summon Scroll', sub: '+1 Arcane Lamp Pull', rarity: 'R', iconKind: 'tickets' },
      { key: 'SR', title: 'SR Hero Soulstone', sub: 'Conjures random SR Hero', rarity: 'SR', iconKind: 'shards' },
      { key: 'SSR', title: 'SSR Hero Soulstone', sub: 'Conjures random SSR Hero', rarity: 'SSR', iconKind: 'shards' },
      { key: 'UR', title: 'UR Sovereign Soulstone', sub: 'Conjures random UR Hero', rarity: 'UR', iconKind: 'shards' },
    ];

    for (const item of items) {
      const cost = rules.exchange.shardShop[item.key];
      const canBuy = state.shards >= cost;
      const card = document.createElement('div');
      card.className = `shop-item-card rarity-${item.rarity}`;

      const iconBox = document.createElement('div');
      iconBox.className = `shop-relic-icon rarity-${item.rarity}`;
      iconBox.appendChild(createLootIcon(item.iconKind, 34));

      const t = document.createElement('strong');
      t.textContent = item.title;
      const s = document.createElement('span');
      s.className = 'muted';
      s.textContent = item.sub;

      const buyBtn = document.createElement('button');
      buyBtn.type = 'button';
      buyBtn.className = `btn btn-sm ${canBuy ? 'btn-primary' : ''}`;
      buyBtn.disabled = !canBuy;
      buyBtn.textContent = `${cost.toLocaleString()} Crystals`;
      buyBtn.addEventListener('click', () => {
        const res = redeemShards(state, item.key, rules, units);
        if (res.ok) {
          if (res.result) {
            lastPullResults = [res.result];
          }
          ctx.onStateChanged();
          showToast(res.message, 'success');
          render();
          if (res.result) {
            openSummonCeremonyModal([res.result], false);
          }
        } else {
          showToast(res.message, 'error');
        }
      });

      card.append(iconBox, t, s, buyBtn);
      grid.appendChild(card);
    }

    panel.append(head, grid);
    container.appendChild(panel);
  };

  const render = () => {
    root.replaceChildren();

    const subNav = document.createElement('div');
    subNav.className = 'subtab-bar';
    const tabs: { id: TavernTab; label: string }[] = [
      { id: 'altar', label: '✦ Altar' },
      { id: 'wishlist', label: '★ Wishlist' },
      { id: 'exchange', label: '⇄ Exchange' },
      { id: 'shop', label: '◈ Shop' },
    ];
    for (const t of tabs) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `subtab-btn ${activeTavernTab === t.id ? 'active' : ''}`;
      btn.textContent = t.label;
      btn.addEventListener('click', () => {
        activeTavernTab = t.id;
        render();
      });
      subNav.appendChild(btn);
    }

    const body = document.createElement('div');
    body.className = 'tavern-body-stack';
    if (activeTavernTab === 'altar') renderAltarTab(body);
    else if (activeTavernTab === 'wishlist') renderWishlistTab(body);
    else if (activeTavernTab === 'exchange') renderExchangeTab(body);
    else renderShardShopTab(body);

    root.append(subNav, body);
  };

  render();
  return () => {
    destroyed = true;
    clearAllTimers();
  };
}
