import unitsJson from './data/units.json';
import { buildEffectiveRules } from './engine/rulesManager';
import { loadSaveState, resetSaveState, saveGameState } from './engine/storage';
import type { GameRules, SaveState, UnitDef } from './types/game';
import './ui/styles.css';
import { mountBattleView } from './ui/views/battleView';
import { mountConfigView } from './ui/views/configView';
import { mountSquadView } from './ui/views/squadView';
import { mountSummonView } from './ui/views/summonView';

type TabId = 'battle' | 'squad' | 'summon' | 'config';

const TABS: { id: TabId; label: string; shortLabel: string; icon: string }[] = [
  { id: 'battle', label: 'Battle / AFK', shortLabel: 'Battle', icon: '⚔' },
  { id: 'squad', label: 'Squad & Roster', shortLabel: 'Squad', icon: '🛡' },
  { id: 'summon', label: 'Summon & Exchange', shortLabel: 'Summon', icon: '✦' },
  { id: 'config', label: 'Balance / Config', shortLabel: 'Config', icon: '⚙' },
];

const units = unitsJson as unknown as UnitDef[];
let rules: GameRules = buildEffectiveRules();
let state: SaveState = loadSaveState(rules, units);
rules = buildEffectiveRules(state.rulesOverrides);

let activeTab: TabId = 'battle';
let cleanupView: (() => void) | null = null;

const appRoot = document.getElementById('app');
if (!appRoot) {
  throw new Error('Missing #app mount root');
}

const shell = document.createElement('div');
shell.className = 'app-shell';

// Top Header
const topHeader = document.createElement('header');
topHeader.className = 'top-header';
const headerInner = document.createElement('div');
headerInner.className = 'header-inner';

const brandBlock = document.createElement('div');
brandBlock.className = 'brand-block';
const crest = document.createElement('div');
crest.className = 'brand-crest';
crest.textContent = 'AC';
const titleWrap = document.createElement('div');
const titleEl = document.createElement('h1');
titleEl.className = 'brand-title';
titleEl.textContent = 'Ancient Clash: AFK';
const subEl = document.createElement('span');
subEl.className = 'brand-sub';
subEl.textContent = '5v5 Tactical Auto-Battler · 30 Dota-Inspired Units';
titleWrap.append(titleEl, subEl);
brandBlock.append(crest, titleWrap);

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
const ticketsPill = makeResPill('Tickets', 'res-tickets');
const shardsPill = makeResPill('Shards', 'res-shards');
const stagePill = makeResPill('Stage', '');
const saveBadge = document.createElement('span');
saveBadge.className = 'save-indicator';
saveBadge.textContent = 'Saved';

const historyLink = document.createElement('a');
historyLink.className = 'history-link';
historyLink.href = './versions/';
historyLink.textContent = 'History · v0.1.0';
historyLink.title = 'Open Chronological Version History & Side-by-Side Comparator';

resourceStrip.append(
  goldPill.pill,
  xpPill.pill,
  ticketsPill.pill,
  shardsPill.pill,
  stagePill.pill,
  saveBadge,
  historyLink,
);
headerInner.append(brandBlock, resourceStrip);
topHeader.appendChild(headerInner);

// Desktop Nav
const desktopNav = document.createElement('nav');
desktopNav.className = 'desktop-nav';
desktopNav.setAttribute('aria-label', 'Primary navigation');
const desktopNavInner = document.createElement('div');
desktopNavInner.className = 'desktop-nav-inner';
desktopNav.appendChild(desktopNavInner);

// Mobile Bottom Nav
const mobileNav = document.createElement('nav');
mobileNav.className = 'mobile-nav';
mobileNav.setAttribute('aria-label', 'Mobile navigation');

const desktopBtns = new Map<TabId, HTMLButtonElement>();
const mobileBtns = new Map<TabId, HTMLButtonElement>();

for (const tab of TABS) {
  const dBtn = document.createElement('button');
  dBtn.type = 'button';
  dBtn.className = 'nav-tab';
  dBtn.textContent = tab.label;
  dBtn.addEventListener('click', () => switchTab(tab.id));
  desktopNavInner.appendChild(dBtn);
  desktopBtns.set(tab.id, dBtn);

  const mBtn = document.createElement('button');
  mBtn.type = 'button';
  mBtn.className = 'mobile-nav-btn';
  const icon = document.createElement('span');
  icon.className = 'mobile-nav-icon';
  icon.textContent = tab.icon;
  const txt = document.createElement('span');
  txt.textContent = tab.shortLabel;
  mBtn.append(icon, txt);
  mBtn.addEventListener('click', () => switchTab(tab.id));
  mobileNav.appendChild(mBtn);
  mobileBtns.set(tab.id, mBtn);
}

const mainEl = document.createElement('main');
mainEl.className = 'main-content';

shell.append(topHeader, desktopNav, mainEl, mobileNav);
appRoot.replaceChildren(shell);

function refreshHeader(): void {
  goldPill.val.textContent = state.gold.toLocaleString();
  xpPill.val.textContent = state.xp.toLocaleString();
  ticketsPill.val.textContent = state.tickets.toLocaleString();
  shardsPill.val.textContent = state.shards.toLocaleString();
  stagePill.val.textContent = `${state.currentStage}`;

  for (const tab of TABS) {
    desktopBtns.get(tab.id)?.classList.toggle('active', activeTab === tab.id);
    mobileBtns.get(tab.id)?.classList.toggle('active', activeTab === tab.id);
  }
}

function persistState(): void {
  const ok = saveGameState(state, rules);
  saveBadge.textContent = ok ? 'Saved' : 'Unsaved';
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
      });
      break;
    case 'squad':
      cleanupView = mountSquadView(mainEl, {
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
