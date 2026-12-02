import unitsJson from './data/units.json';
import { computeSquadPower } from './engine/progression';
import { buildEffectiveRules } from './engine/rulesManager';
import { loadSaveState, resetSaveState, saveGameState } from './engine/storage';
import { getChapterForStage } from './engine/story';
import type { GameRules, SaveState, UnitDef } from './types/game';
import './ui/styles.css';
import { mountBattleView } from './ui/views/battleView';
import { mountConfigView } from './ui/views/configView';
import { mountCrystalView } from './ui/views/crystalView';
import { mountSquadView } from './ui/views/squadView';
import { mountSummonView } from './ui/views/summonView';

export type TabId = 'summon' | 'crystal' | 'battle' | 'squad' | 'config';

const TABS: { id: TabId; label: string; icon: string; center?: boolean }[] = [
  { id: 'summon', label: 'Tavern', icon: '✦' },
  { id: 'crystal', label: 'Crystal', icon: '◈' },
  { id: 'battle', label: 'Campaign', icon: '⚔', center: true },
  { id: 'squad', label: 'Heroes', icon: '🛡' },
  { id: 'config', label: 'Config', icon: '⚙' },
];

const WIDE_MODE_KEY = 'ancient_clash_wide_ui';
const units = unitsJson as unknown as UnitDef[];
let rules: GameRules = buildEffectiveRules();
let state: SaveState = loadSaveState(rules, units);
rules = buildEffectiveRules(state.rulesOverrides);

let activeTab: TabId = 'battle';
let cleanupView: (() => void) | null = null;
let wideMode = window.localStorage.getItem(WIDE_MODE_KEY) === '1';

const appRoot = document.getElementById('app');
if (!appRoot) {
  throw new Error('Missing #app mount root');
}

const shell = document.createElement('div');
const syncShellClass = () => {
  shell.className = `app-shell mobile-frame ${wideMode ? 'wide-mode' : ''}`.trim();
};
syncShellClass();

// Compact AFK Arena Mobile Top Header
const topHeader = document.createElement('header');
topHeader.className = 'mobile-top-bar';

const profileRow = document.createElement('div');
profileRow.className = 'top-profile-row';

const commanderBadge = document.createElement('div');
commanderBadge.className = 'commander-badge';
const crest = document.createElement('div');
crest.className = 'brand-crest';
crest.textContent = 'AC';
const metaWrap = document.createElement('div');
metaWrap.className = 'commander-meta';
const titleEl = document.createElement('h1');
titleEl.className = 'brand-title';
titleEl.textContent = 'Ancient Clash: AFK';
const subEl = document.createElement('span');
subEl.className = 'commander-sub tabular-nums';
subEl.textContent = 'Commander Lv 1 · Stage 1';
metaWrap.append(titleEl, subEl);
commanderBadge.append(crest, metaWrap);

const powerPill = document.createElement('div');
powerPill.className = 'power-pill';
powerPill.textContent = 'PWR 0';

profileRow.append(commanderBadge, powerPill);

const resourceStrip = document.createElement('div');
resourceStrip.className = 'resource-strip';

const makeResPill = (label: string, valClass: string) => {
  const pill = document.createElement('div');
  pill.className = 'res-pill';
  const lbl = document.createElement('span');
  lbl.className = 'res-label';
  lbl.textContent = label;
  const val = document.createElement('span');
  val.className = `res-value ${valClass}`;
  val.textContent = '0';
  pill.append(lbl, val);
  return { pill, val };
};

const goldPill = makeResPill('Gold', 'res-gold');
const xpPill = makeResPill('XP', 'res-xp');
const ticketsPill = makeResPill('Tix', 'res-tickets');
const shardsPill = makeResPill('Shd', 'res-shards');

resourceStrip.append(goldPill.pill, xpPill.pill, ticketsPill.pill, shardsPill.pill);
topHeader.append(profileRow, resourceStrip);

const mainEl = document.createElement('main');
mainEl.className = 'main-content';

// Ornate 5-Tab Bottom Dock
const mobileDock = document.createElement('nav');
mobileDock.className = 'mobile-dock';
mobileDock.setAttribute('aria-label', 'Primary mobile navigation');

const dockBtns = new Map<TabId, HTMLButtonElement>();
for (const tab of TABS) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `mobile-dock-btn ${tab.center ? 'center-tab' : ''}`.trim();
  const icon = document.createElement('span');
  icon.className = 'dock-icon';
  icon.textContent = tab.icon;
  const lbl = document.createElement('span');
  lbl.textContent = tab.label;
  btn.append(icon, lbl);
  btn.addEventListener('click', () => switchTab(tab.id));
  mobileDock.appendChild(btn);
  dockBtns.set(tab.id, btn);
}

shell.append(topHeader, mainEl, mobileDock);
appRoot.replaceChildren(shell);

function formatCompact(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 10_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toLocaleString();
}

function refreshHeader(): void {
  const power = computeSquadPower(state, rules, units).totalPower;
  const cmdLv = Math.max(1, state.highestClearedStage + 1);
  const { chapter, subStage } = getChapterForStage(state.currentStage);
  subEl.textContent = `Cmd Lv ${cmdLv} · Ch ${chapter.chapter}-${subStage}`;
  powerPill.textContent = `PWR ${power.toLocaleString()}`;
  goldPill.val.textContent = formatCompact(state.gold);
  xpPill.val.textContent = formatCompact(state.xp);
  ticketsPill.val.textContent = formatCompact(state.tickets);
  shardsPill.val.textContent = formatCompact(state.shards);

  for (const tab of TABS) {
    dockBtns.get(tab.id)?.classList.toggle('active', activeTab === tab.id);
  }
}

function persistState(): void {
  saveGameState(state, rules);
  refreshHeader();
}

function renderActiveView(): void {
  if (cleanupView) {
    cleanupView();
    cleanupView = null;
  }
  refreshHeader();

  switch (activeTab) {
    case 'battle':
      cleanupView = mountBattleView(mainEl, {
        state,
        rules,
        units,
        onStateChanged: persistState,
        onNavigateTab: switchTab,
      });
      break;
    case 'squad':
      cleanupView = mountSquadView(mainEl, {
        state,
        rules,
        units,
        wideMode,
        onStateChanged: persistState,
        onNavigateTab: switchTab,
      });
      break;
    case 'crystal':
      cleanupView = mountCrystalView(mainEl, {
        state,
        rules,
        units,
        onStateChanged: persistState,
      });
      break;
    case 'summon':
      cleanupView = mountSummonView(mainEl, {
        state,
        rules,
        units,
        onStateChanged: persistState,
      });
      break;
    case 'config':
      cleanupView = mountConfigView(mainEl, {
        state,
        rules,
        units,
        wideMode,
        onToggleWideMode: () => {
          wideMode = !wideMode;
          window.localStorage.setItem(WIDE_MODE_KEY, wideMode ? '1' : '0');
          syncShellClass();
          renderActiveView();
        },
        onRulesChanged: () => {
          rules = buildEffectiveRules(state.rulesOverrides);
          persistState();
        },
        onStateChanged: persistState,
        onResetSave: () => {
          state = resetSaveState(rules, units);
          rules = buildEffectiveRules(state.rulesOverrides);
          persistState();
          renderActiveView();
        },
      });
      break;
  }
}

function switchTab(tab: TabId): void {
  if (activeTab === tab) return;
  activeTab = tab;
  renderActiveView();
}

renderActiveView();
