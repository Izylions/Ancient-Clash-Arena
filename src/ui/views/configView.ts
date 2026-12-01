import { buildEffectiveRules, exportRulesJson } from '../../engine/rulesManager';
import type { GameRules, SaveState, UnitDef } from '../../types/game';
import { showConfirmModal, showToast } from '../components/toast';
import { createPortraitContainer } from '../unitVisuals';

export interface ConfigViewContext {
  state: SaveState;
  rules: GameRules;
  units: readonly UnitDef[];
  onRulesChanged: () => void;
  onStateChanged: () => void;
  onResetSave: () => void;
}

export function mountConfigView(root: HTMLElement, ctx: ConfigViewContext): () => void {
  let selectedCustomUnitId = ctx.units[0]?.id ?? 'axe';

  const render = () => {
    const { state, units } = ctx;
    const rules = buildEffectiveRules(state.rulesOverrides);
    ctx.rules = rules;
    root.replaceChildren();

    const grid = document.createElement('div');
    grid.className = 'config-grid';

    // 1. Exchange & Summon Balance Panel
    const balancePanel = document.createElement('section');
    balancePanel.className = 'panel';

    const balHead = document.createElement('div');
    balHead.className = 'panel-header';
    const balTitle = document.createElement('h2');
    balTitle.className = 'panel-title';
    balTitle.textContent = 'Exchange & Pull Balance';
    balHead.appendChild(balTitle);

    const presetRow = document.createElement('div');
    presetRow.className = 'control-group';
    presetRow.style.marginBottom = '12px';

    const stdPresetBtn = document.createElement('button');
    stdPresetBtn.type = 'button';
    stdPresetBtn.className = 'btn btn-sm';
    stdPresetBtn.textContent = 'Preset: Standard (100/10/10)';
    stdPresetBtn.addEventListener('click', () => {
      state.rulesOverrides.exchangeLadder = {
        R_TO_SR: { cost: 100 },
        SR_TO_SSR: { cost: 10 },
        SSR_TO_UR: { cost: 10 },
      };
      ctx.onRulesChanged();
      showToast('Applied Standard 100/10/10 exchange preset.', 'success');
      render();
    });

    const quickPresetBtn = document.createElement('button');
    quickPresetBtn.type = 'button';
    quickPresetBtn.className = 'btn btn-sm btn-arcane';
    quickPresetBtn.textContent = 'Preset: Quick Test (10/5/5)';
    quickPresetBtn.addEventListener('click', () => {
      state.rulesOverrides.exchangeLadder = {
        R_TO_SR: { cost: 10 },
        SR_TO_SSR: { cost: 5 },
        SSR_TO_UR: { cost: 5 },
      };
      ctx.onRulesChanged();
      showToast('Applied Quick Test 10/5/5 exchange preset.', 'success');
      render();
    });

    presetRow.append(stdPresetBtn, quickPresetBtn);

    const makeNumRow = (label: string, value: number, step: number, min: number, max: number) => {
      const row = document.createElement('label');
      row.className = 'form-row';
      const lbl = document.createElement('span');
      lbl.textContent = label;
      const input = document.createElement('input');
      input.type = 'number';
      input.className = 'num-input';
      input.value = String(value);
      input.step = String(step);
      input.min = String(min);
      input.max = String(max);
      row.append(lbl, input);
      return { row, input };
    };

    const rToSr = makeNumRow('R -> SR Cost (copies)', rules.exchange.ladder.R_TO_SR.cost, 1, 1, 9999);
    const srToSsr = makeNumRow('SR -> SSR Cost (copies)', rules.exchange.ladder.SR_TO_SSR.cost, 1, 1, 9999);
    const ssrToUr = makeNumRow('SSR -> UR Cost (copies)', rules.exchange.ladder.SSR_TO_UR.cost, 1, 1, 9999);

    const rateR = makeNumRow('Pull Rate R (%)', Number((rules.summon.rates.R * 100).toFixed(1)), 0.5, 0, 100);
    const rateSr = makeNumRow('Pull Rate SR (%)', Number((rules.summon.rates.SR * 100).toFixed(1)), 0.5, 0, 100);
    const rateSsr = makeNumRow('Pull Rate SSR (%)', Number((rules.summon.rates.SSR * 100).toFixed(1)), 0.5, 0, 100);
    const rateUr = makeNumRow('Pull Rate UR (%)', Number((rules.summon.rates.UR * 100).toFixed(1)), 0.5, 0, 100);
    const urPity = makeNumRow('UR Hard Pity (pulls)', rules.summon.pity.urPityThreshold, 1, 10, 300);

    const applyBalanceBtn = document.createElement('button');
    applyBalanceBtn.type = 'button';
    applyBalanceBtn.className = 'btn btn-emerald';
    applyBalanceBtn.textContent = 'Apply Balance Changes';
    applyBalanceBtn.addEventListener('click', () => {
      state.rulesOverrides.exchangeLadder = {
        R_TO_SR: { cost: Number(rToSr.input.value) },
        SR_TO_SSR: { cost: Number(srToSsr.input.value) },
        SSR_TO_UR: { cost: Number(ssrToUr.input.value) },
      };
      state.rulesOverrides.summonRates = {
        R: Math.max(0, Number(rateR.input.value)) / 100,
        SR: Math.max(0, Number(rateSr.input.value)) / 100,
        SSR: Math.max(0, Number(rateSsr.input.value)) / 100,
        UR: Math.max(0, Number(rateUr.input.value)) / 100,
      };
      state.rulesOverrides.summonPity = {
        ...state.rulesOverrides.summonPity,
        urPityThreshold: Number(urPity.input.value),
      };
      ctx.onRulesChanged();
      showToast('Balance rules updated and normalized.', 'success');
      render();
    });

    balancePanel.append(
      balHead,
      presetRow,
      rToSr.row,
      srToSsr.row,
      ssrToUr.row,
      rateR.row,
      rateSr.row,
      rateSsr.row,
      rateUr.row,
      urPity.row,
      applyBalanceBtn,
    );

    // 2. Combat, AFK & Save Management Panel
    const sysPanel = document.createElement('section');
    sysPanel.className = 'panel';

    const sysHead = document.createElement('div');
    sysHead.className = 'panel-header';
    const sysTitle = document.createElement('h2');
    sysTitle.className = 'panel-title';
    sysTitle.textContent = 'Combat, AFK & Save Management';
    sysHead.appendChild(sysTitle);

    const armorK = makeNumRow('Armor Formula K', rules.combat.armorFormulaK, 5, 20, 500);
    const maxHours = makeNumRow('Max Offline AFK (hrs)', rules.afk.maxOfflineHours, 1, 1, 72);
    const goldRate = makeNumRow('Base AFK Gold / Min', rules.afk.baseGoldPerMinute, 2, 5, 5000);

    const applySysBtn = document.createElement('button');
    applySysBtn.type = 'button';
    applySysBtn.className = 'btn btn-emerald';
    applySysBtn.textContent = 'Save Combat / AFK Tuning';
    applySysBtn.addEventListener('click', () => {
      state.rulesOverrides.combat = {
        ...state.rulesOverrides.combat,
        armorFormulaK: Number(armorK.input.value),
      };
      state.rulesOverrides.afk = {
        ...state.rulesOverrides.afk,
        maxOfflineHours: Number(maxHours.input.value),
        baseGoldPerMinute: Number(goldRate.input.value),
      };
      ctx.onRulesChanged();
      showToast('Combat and AFK parameters saved.', 'success');
      render();
    });

    const utilGroup = document.createElement('div');
    utilGroup.className = 'control-group';
    utilGroup.style.marginTop = '12px';

    const simAfkBtn = document.createElement('button');
    simAfkBtn.type = 'button';
    simAfkBtn.className = 'btn btn-primary btn-sm';
    simAfkBtn.textContent = 'Test Helper: +1h AFK Time';
    simAfkBtn.addEventListener('click', () => {
      state.lastAfkClaimAt -= 3600 * 1000;
      ctx.onStateChanged();
      showToast('Added +1 hour to AFK Bounty Chest timer.', 'info');
    });

    const exportBtn = document.createElement('button');
    exportBtn.type = 'button';
    exportBtn.className = 'btn btn-sm';
    exportBtn.textContent = 'Export rules.json';
    exportBtn.addEventListener('click', () => {
      const blob = new Blob([exportRulesJson(rules)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'rules.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Downloaded rules.json', 'success');
    });

    const resetRulesBtn = document.createElement('button');
    resetRulesBtn.type = 'button';
    resetRulesBtn.className = 'btn btn-sm';
    resetRulesBtn.textContent = 'Reset Rules to Default';
    resetRulesBtn.addEventListener('click', async () => {
      const ok = await showConfirmModal({
        title: 'Reset Balance Rules?',
        body: 'This restores exchange rates, summon odds, and combat/AFK tuning back to src/config/rules.json defaults.',
        confirmLabel: 'Reset Rules',
      });
      if (!ok) return;
      state.rulesOverrides = {};
      ctx.onRulesChanged();
      showToast('Balance rules restored to defaults.', 'success');
      render();
    });

    const resetSaveBtn = document.createElement('button');
    resetSaveBtn.type = 'button';
    resetSaveBtn.className = 'btn btn-danger btn-sm';
    resetSaveBtn.textContent = 'Reset Save Data';
    resetSaveBtn.addEventListener('click', async () => {
      const ok = await showConfirmModal({
        title: 'Reset All Save Progress?',
        body: 'This clears localStorage progress (heroes, stages, currency, and pity counters) and starts a fresh campaign.',
        confirmLabel: 'Delete & Reset Save',
        danger: true,
      });
      if (!ok) return;
      ctx.onResetSave();
      showToast('Save data reset to fresh campaign.', 'info');
      render();
    });

    utilGroup.append(simAfkBtn, exportBtn, resetRulesBtn, resetSaveBtn);
    sysPanel.append(sysHead, armorK.row, maxHours.row, goldRate.row, applySysBtn, utilGroup);

    // 3. Custom Unit Portrait / Sprite Overrides Panel (spans full width)
    const artPanel = document.createElement('section');
    artPanel.className = 'panel';
    artPanel.style.gridColumn = '1 / -1';

    const artHead = document.createElement('div');
    artHead.className = 'panel-header';
    const artTitle = document.createElement('h2');
    artTitle.className = 'panel-title';
    artTitle.textContent = 'Custom Unit Artwork Overrides (Optional URL / Local Path)';
    const artSub = document.createElement('span');
    artSub.className = 'muted';
    artSub.textContent = 'Leave blank for built-in SVG/Canvas art; broken URLs fall back automatically.';
    artHead.append(artTitle, artSub);

    const artBody = document.createElement('div');
    artBody.style.display = 'flex';
    artBody.style.flexWrap = 'wrap';
    artBody.style.gap = '14px';
    artBody.style.alignItems = 'center';

    const selectedUnit = units.find((u) => u.id === selectedCustomUnitId) ?? units[0]!;
    const currentAsset = state.customUnitAssets[selectedUnit.id] ?? { portraitUrl: '', spriteUrl: '' };

    const preview = createPortraitContainer(selectedUnit, currentAsset, 'lg');

    const formCol = document.createElement('div');
    formCol.style.flex = '1';
    formCol.style.minWidth = '240px';

    const unitSel = document.createElement('select');
    unitSel.className = 'filter-select';
    unitSel.style.width = '100%';
    unitSel.style.marginBottom = '8px';
    for (const u of units) {
      const opt = document.createElement('option');
      opt.value = u.id;
      opt.textContent = `${u.name} (${u.rarity})`;
      opt.selected = u.id === selectedUnit.id;
      unitSel.appendChild(opt);
    }
    unitSel.addEventListener('change', () => {
      selectedCustomUnitId = unitSel.value;
      render();
    });

    const portraitInput = document.createElement('input');
    portraitInput.type = 'text';
    portraitInput.className = 'text-input';
    portraitInput.placeholder = 'Portrait URL (https://... or ./assets/axe.png)';
    portraitInput.value = currentAsset.portraitUrl ?? '';
    portraitInput.style.marginBottom = '8px';

    const spriteInput = document.createElement('input');
    spriteInput.type = 'text';
    spriteInput.className = 'text-input';
    spriteInput.placeholder = 'Arena Sprite URL (optional)';
    spriteInput.value = currentAsset.spriteUrl ?? '';
    spriteInput.style.marginBottom = '8px';

    const artBtns = document.createElement('div');
    artBtns.className = 'control-group';

    const saveArtBtn = document.createElement('button');
    saveArtBtn.type = 'button';
    saveArtBtn.className = 'btn btn-emerald btn-sm';
    saveArtBtn.textContent = 'Save Unit Art';
    saveArtBtn.addEventListener('click', () => {
      state.customUnitAssets[selectedUnit.id] = {
        portraitUrl: portraitInput.value.trim(),
        spriteUrl: spriteInput.value.trim(),
      };
      ctx.onStateChanged();
      showToast(`Updated custom art for ${selectedUnit.name}.`, 'success');
      render();
    });

    const clearArtBtn = document.createElement('button');
    clearArtBtn.type = 'button';
    clearArtBtn.className = 'btn btn-sm';
    clearArtBtn.textContent = 'Use Built-in SVG';
    clearArtBtn.addEventListener('click', () => {
      delete state.customUnitAssets[selectedUnit.id];
      ctx.onStateChanged();
      showToast(`Restored built-in SVG art for ${selectedUnit.name}.`, 'info');
      render();
    });

    artBtns.append(saveArtBtn, clearArtBtn);
    formCol.append(unitSel, portraitInput, spriteInput, artBtns);
    artBody.append(preview, formCol);
    artPanel.append(artHead, artBody);

    grid.append(balancePanel, sysPanel, artPanel);
    root.appendChild(grid);
  };

  render();
  return () => {};
}
