import type { GearRarity, GearSlot } from '../types/game';

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag: string, attrs: Record<string, string | number>): SVGElement {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  return node;
}

const GEAR_PALETTES: Record<
  GearRarity,
  { border: string; bg1: string; bg2: string; metal: string; accent: string; glow: string }
> = {
  common: {
    border: '#10B981',
    bg1: '#064E3B',
    bg2: '#0F172A',
    metal: '#CBD5E1',
    accent: '#34D399',
    glow: '#6EE7B7',
  },
  rare: {
    border: '#60A5FA',
    bg1: '#1E3A8A',
    bg2: '#090E1A',
    metal: '#DBEAFE',
    accent: '#38BDF8',
    glow: '#93C5FD',
  },
  epic: {
    border: '#C084FC',
    bg1: '#4C1D95',
    bg2: '#130A24',
    metal: '#F3E8FF',
    accent: '#F59E0B',
    glow: '#E879F9',
  },
  mythic: {
    border: '#FB7185',
    bg1: '#7F1D1D',
    bg2: '#1C0A09',
    metal: '#FEF08A',
    accent: '#F97316',
    glow: '#FDE047',
  },
};

/**
 * Renders a crisp inline SVG emblem icon tailored to both gear slot and rarity tier.
 */
export function createGearIcon(
  slot: GearSlot,
  rarity: GearRarity = 'common',
  size = 46,
): HTMLElement {
  const wrap = document.createElement('div');
  wrap.className = `gear-icon-frame gear-rarity-${rarity}`;
  wrap.style.width = `${size}px`;
  wrap.style.height = `${size}px`;

  const pal = GEAR_PALETTES[rarity];
  const uid = `${slot}_${rarity}`;
  const svg = el('svg', {
    viewBox: '0 0 64 64',
    width: size,
    height: size,
    role: 'img',
    'aria-label': `${rarity} ${slot} icon`,
  }) as SVGSVGElement;

  const defs = el('defs', {});
  const bg = el('radialGradient', { id: `gbg_${uid}`, cx: '50%', cy: '36%', r: '70%' });
  bg.appendChild(el('stop', { offset: '0%', 'stop-color': pal.bg1 }));
  bg.appendChild(el('stop', { offset: '100%', 'stop-color': pal.bg2 }));
  defs.appendChild(bg);
  svg.appendChild(defs);

  svg.appendChild(
    el('rect', {
      x: 2,
      y: 2,
      width: 60,
      height: 60,
      rx: 11,
      fill: `url(#gbg_${uid})`,
      stroke: pal.border,
      'stroke-width': rarity === 'mythic' ? 2.6 : 2,
    }),
  );

  // Corner filigree dots for higher rarities
  if (rarity === 'epic' || rarity === 'mythic') {
    svg.appendChild(
      el('circle', { cx: 32, cy: 32, r: 24, fill: 'none', stroke: pal.glow, 'stroke-opacity': 0.28, 'stroke-width': 1.2, 'stroke-dasharray': '4 3' }),
    );
  }

  switch (slot) {
    case 'weapon': {
      // Blade / Rapier / Scythe silhouette
      if (rarity === 'epic') {
        // Desolator curved scythe-blade
        svg.appendChild(el('path', { d: 'M16 48 L46 18', stroke: '#78350F', 'stroke-width': 4.5, 'stroke-linecap': 'round' }));
        svg.appendChild(el('path', { d: 'M24 14 C42 10 52 22 48 36 C44 25 36 21 24 14 Z', fill: pal.accent, stroke: pal.glow, 'stroke-width': 1.8 }));
      } else {
        // Angled hero sword / Divine Rapier
        svg.appendChild(el('path', { d: 'M18 46 L46 14 L50 18 L22 50 Z', fill: pal.metal, stroke: pal.glow, 'stroke-width': 1.5 }));
        svg.appendChild(el('path', { d: 'M26 38 L46 16', stroke: pal.accent, 'stroke-width': 2, 'stroke-linecap': 'round' }));
        svg.appendChild(el('path', { d: 'M15 39 L27 51', stroke: pal.accent, 'stroke-width': 4, 'stroke-linecap': 'round' }));
        svg.appendChild(el('path', { d: 'M13 51 L19 45', stroke: pal.glow, 'stroke-width': 4, 'stroke-linecap': 'round' }));
      }
      if (rarity === 'mythic') {
        // Radiant wings on guard
        svg.appendChild(el('path', { d: 'M18 35 Q10 26 20 22 M30 49 Q38 56 42 46', fill: 'none', stroke: pal.glow, 'stroke-width': 2.2, 'stroke-linecap': 'round' }));
      }
      break;
    }
    case 'helm': {
      // Dome + visor + horns/crown
      svg.appendChild(el('path', { d: 'M18 36 C18 20 25 14 32 14 C39 14 46 20 46 36 L44 50 L36 45 L32 51 L28 45 L20 50 Z', fill: pal.metal, stroke: pal.border, 'stroke-width': 1.8 }));
      svg.appendChild(el('path', { d: 'M23 32 L32 36 L41 32 L38 38 L26 38 Z', fill: '#0F172A', stroke: pal.accent, 'stroke-width': 1.2 }));
      svg.appendChild(el('path', { d: 'M32 14 L32 35', stroke: pal.accent, 'stroke-width': 2.4 }));
      if (rarity === 'rare' || rarity === 'epic' || rarity === 'mythic') {
        svg.appendChild(el('path', { d: 'M19 26 Q10 17 15 9 M45 26 Q54 17 49 9', fill: 'none', stroke: pal.glow, 'stroke-width': 3, 'stroke-linecap': 'round' }));
      }
      if (rarity === 'mythic') {
        svg.appendChild(el('polygon', { points: '32,7 36,15 28,15', fill: pal.glow }));
      }
      break;
    }
    case 'armor': {
      // Cuirass breastplate + pauldrons
      svg.appendChild(el('path', { d: 'M15 20 L25 14 L32 20 L39 14 L49 20 L52 30 L45 34 L43 51 L21 51 L19 34 L12 30 Z', fill: pal.metal, stroke: pal.border, 'stroke-width': 1.8, 'stroke-linejoin': 'round' }));
      svg.appendChild(el('path', { d: 'M24 27 L32 45 L40 27 Z', fill: pal.accent, 'fill-opacity': 0.85 }));
      svg.appendChild(el('circle', { cx: 32, cy: 31, r: 4, fill: pal.glow }));
      break;
    }
    case 'boots': {
      // Greave / winged battle boot
      svg.appendChild(el('path', { d: 'M23 15 L36 15 L37 36 L49 41 C51 44 51 50 47 50 L21 50 L23 36 Z', fill: pal.metal, stroke: pal.border, 'stroke-width': 1.8, 'stroke-linejoin': 'round' }));
      svg.appendChild(el('path', { d: 'M23 23 L36 23 M21 47 L49 47', stroke: pal.accent, 'stroke-width': 2.6 }));
      if (rarity === 'epic' || rarity === 'mythic') {
        svg.appendChild(el('path', { d: 'M14 23 L24 26 L16 31 L24 34', fill: 'none', stroke: pal.glow, 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
      }
      break;
    }
  }

  wrap.appendChild(svg);
  return wrap;
}

export type LootIconKind = 'gold' | 'xp' | 'shards' | 'tickets' | 'chest';

export function createLootIcon(kind: LootIconKind, size = 20): SVGSVGElement {
  const svg = el('svg', {
    viewBox: '0 0 32 32',
    width: size,
    height: size,
    'aria-hidden': 'true',
  }) as SVGSVGElement;

  switch (kind) {
    case 'gold':
      svg.appendChild(el('circle', { cx: 16, cy: 16, r: 12, fill: '#F59E0B', stroke: '#FEF08A', 'stroke-width': 2 }));
      svg.appendChild(el('circle', { cx: 16, cy: 16, r: 7.5, fill: 'none', stroke: '#B45309', 'stroke-width': 1.6 }));
      svg.appendChild(el('path', { d: 'M16 11 V21 M13 14 H19 M13 18 H19', stroke: '#FEF3C7', 'stroke-width': 1.8, 'stroke-linecap': 'round' }));
      break;
    case 'xp':
      // Cyan Essence Diamond Crystal
      svg.appendChild(el('polygon', { points: '16,3 27,14 16,29 5,14', fill: '#0284C7', stroke: '#BAE6FD', 'stroke-width': 1.8 }));
      svg.appendChild(el('polygon', { points: '16,7 22,14 16,24 10,14', fill: '#38BDF8' }));
      break;
    case 'shards':
      // Crimson-Violet Arcane Shard Crystal
      svg.appendChild(el('polygon', { points: '16,3 25,11 22,27 10,27 7,11', fill: '#9D174D', stroke: '#FDA4AF', 'stroke-width': 1.8 }));
      svg.appendChild(el('polygon', { points: '16,7 21,13 18,23 14,23 11,13', fill: '#F43F5E' }));
      break;
    case 'tickets':
      // Glowing Summon Scroll
      svg.appendChild(el('rect', { x: 7, y: 5, width: 18, height: 22, rx: 3, fill: '#4338CA', stroke: '#C7D2FE', 'stroke-width': 1.8 }));
      svg.appendChild(el('rect', { x: 5, y: 4, width: 22, height: 4, rx: 2, fill: '#F59E0B' }));
      svg.appendChild(el('rect', { x: 5, y: 24, width: 22, height: 4, rx: 2, fill: '#F59E0B' }));
      svg.appendChild(el('polygon', { points: '16,10 18,14 22,14 19,17 20,21 16,18 12,21 13,17 10,14 14,14', fill: '#FDE047' }));
      break;
    case 'chest':
      svg.appendChild(el('rect', { x: 4, y: 11, width: 24, height: 16, rx: 3, fill: '#78350F', stroke: '#FDE68A', 'stroke-width': 1.8 }));
      svg.appendChild(el('path', { d: 'M4 13 C4 7 8 5 16 5 C24 5 28 7 28 13 Z', fill: '#B45309', stroke: '#FDE68A', 'stroke-width': 1.8 }));
      svg.appendChild(el('rect', { x: 13, y: 12, width: 6, height: 7, rx: 1.5, fill: '#FDE047' }));
      break;
  }

  return svg;
}
