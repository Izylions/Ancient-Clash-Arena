import type {
  CombatUnit,
  CustomUnitAssets,
  PrimaryAttr,
  Rarity,
  SilhouetteType,
  UnitDef,
  WeaponType,
} from '../types/game';

const SVG_NS = 'http://www.w3.org/2000/svg';

export function isSafeAssetUrl(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('./') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('data:image/')
  ) {
    return trimmed;
  }
  return null;
}

export function formatStars(star: number, subTier = 0): string {
  const clamped = Math.max(1, Math.min(5, Math.floor(star)));
  return '★'.repeat(clamped) + (subTier > 0 ? '+' : '') + '☆'.repeat(5 - clamped);
}

export function createRarityBadge(rarity: Rarity): HTMLElement {
  const span = document.createElement('span');
  span.className = `badge badge-${rarity.toLowerCase()}`;
  span.textContent = rarity;
  return span;
}

export function createRoleBadge(role: string, range: string): HTMLElement {
  const span = document.createElement('span');
  span.className = 'badge badge-role';
  span.textContent = `${role} · ${range}`;
  return span;
}

export function createSpikeBadge(spike: string): HTMLElement {
  const span = document.createElement('span');
  span.className = 'badge badge-spike';
  span.textContent = `${spike} spike`;
  return span;
}

export function createAttrBadge(attr: PrimaryAttr): HTMLElement {
  const span = document.createElement('span');
  span.className = `badge badge-attr attr-${attr}`;
  span.textContent = attr.toUpperCase();
  return span;
}

function svgEl(tag: string, attrs: Record<string, string | number>): SVGElement {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  return el;
}

function getSilhouettePaths(silhouette: SilhouetteType): { body: string; crest: string } {
  switch (silhouette) {
    case 'creep_soldier':
      return {
        body: 'M36 92 L41 50 L48 39 L52 39 L59 50 L64 92 Z M43 29 A8 8 0 1 1 57 29 A8 8 0 1 1 43 29 Z',
        crest: 'M42 23 L50 15 L58 23 L54 27 L46 27 Z',
      };
    case 'creep_mage':
      return {
        body: 'M33 92 L41 44 L50 37 L59 44 L67 92 Z M44 26 L50 13 L56 26 L54 34 L46 34 Z',
        crest: 'M46 16 L50 9 L54 16 Z',
      };
    case 'siege_engine':
      return {
        body: 'M24 76 L32 54 L68 54 L76 76 Z M28 79 A8 8 0 1 1 42 79 A8 8 0 1 1 28 79 Z M58 79 A8 8 0 1 1 72 79 A8 8 0 1 1 58 79 Z',
        crest: 'M36 54 L50 32 L64 54 Z',
      };
    case 'wolf_beast':
      return {
        body: 'M28 90 L35 55 L46 43 L62 47 L72 90 Z M38 38 L34 22 L46 30 L56 30 L66 22 L62 39 L50 45 Z',
        crest: 'M42 37 L50 43 L58 37',
      };
    case 'centaur_warrior':
    case 'horn_titan':
      return {
        body: 'M26 92 L32 62 L68 62 L74 92 Z M39 62 L41 37 L59 37 L61 62 Z M44 28 A7 7 0 1 1 56 28 Z',
        crest: 'M32 23 Q40 12 45 25 M68 23 Q60 12 55 25',
      };
    case 'stone_golem':
    case 'leviathan_warden':
      return {
        body: 'M24 92 L29 44 L40 33 L60 33 L71 44 L76 92 Z M41 24 L59 24 L57 35 L43 35 Z',
        crest: 'M31 44 L39 38 L44 48 M69 44 L61 38 L56 48',
      };
    case 'two_headed_mage':
      return {
        body: 'M28 92 L34 45 L66 45 L72 92 Z M34 32 A7 7 0 1 1 48 32 Z M52 32 A7 7 0 1 1 66 32 Z',
        crest: 'M39 20 L42 13 L45 20 M55 20 L58 13 L61 20',
      };
    case 'twin_dragon':
      return {
        body: 'M20 72 L36 44 L64 44 L80 72 L64 90 L36 90 Z M33 34 L39 18 L47 32 M67 34 L61 18 L53 32',
        crest: 'M20 56 L34 46 M80 56 L66 46',
      };
    case 'frost_sorceress':
    case 'flame_sorceress':
    case 'frost_archer':
      return {
        body: 'M34 92 L41 44 L50 38 L59 44 L66 92 Z M43 27 A7 7 0 1 1 57 27 A7 7 0 1 1 43 27 Z',
        crest: 'M40 22 L50 11 L60 22 L54 26 L46 26 Z',
      };
    case 'samurai_blademaster':
    case 'spartan_warlord':
    case 'holy_paladin':
    case 'death_knight':
    case 'skeleton_king':
      return {
        body: 'M31 92 L36 44 L50 37 L64 44 L69 92 Z M42 26 A8 8 0 1 1 58 26 A8 8 0 1 1 42 26 Z',
        crest: 'M38 19 L44 12 L50 18 L56 12 L62 19 L58 24 L42 24 Z',
      };
    case 'void_entity':
    case 'chronos_stalker':
    case 'arcane_invoker':
      return {
        body: 'M32 92 L39 42 L50 35 L61 42 L68 92 Z M42 25 L50 14 L58 25 L54 34 L46 34 Z',
        crest: 'M29 36 Q50 18 71 36',
      };
    case 'clockwork_artificer':
    case 'marksman_dwarf':
      return {
        body: 'M31 92 L35 50 L65 50 L69 92 Z M40 34 A10 10 0 1 1 60 34 A10 10 0 1 1 40 34 Z',
        crest: 'M38 30 L62 30 M44 26 L48 26 M52 26 L56 26',
      };
    default:
      return {
        body: 'M34 92 L39 45 L61 45 L66 92 Z M43 27 A7 7 0 1 1 57 27 A7 7 0 1 1 43 27 Z',
        crest: 'M40 21 L50 13 L60 21 Z',
      };
  }
}

function getWeaponPath(weapon: WeaponType): string {
  switch (weapon) {
    case 'great_axe':
      return 'M72 22 L72 86 M63 22 Q86 24 84 42 Q74 40 65 36 Z';
    case 'greatsword':
    case 'runeblade':
    case 'katana':
      return 'M74 14 L78 68 L70 68 Z M66 68 L82 68 M74 68 L74 84';
    case 'scythe':
      return 'M74 18 L74 86 M74 18 Q50 14 44 34 Q60 26 74 28 Z';
    case 'warhammer':
    case 'time_mace':
    case 'rock_fists':
      return 'M74 26 L74 86 M62 20 L86 20 L86 34 L62 34 Z';
    case 'ice_bow':
      return 'M74 18 Q88 50 74 82 M74 18 L74 82 M62 50 L86 50';
    case 'long_rifle':
      return 'M54 54 L88 42 L90 46 L56 58 Z';
    case 'twin_daggers':
      return 'M22 34 L34 62 M78 34 L66 62';
    case 'moon_glaive':
      return 'M74 26 A16 16 0 1 1 58 48 A10 10 0 1 0 74 26 Z';
    case 'tri_orbs':
      return 'M24 28 A5 5 0 1 1 24 27.9 Z M50 12 A5 5 0 1 1 50 11.9 Z M76 28 A5 5 0 1 1 76 27.9 Z';
    case 'spear_shield':
    case 'halberd':
    case 'shockwave_halberd':
      return 'M76 14 L76 86 M71 18 L76 8 L81 18 Z M22 46 L36 46 L34 68 L22 64 Z';
    case 'frost_staff':
    case 'voodoo_totem':
    case 'shadow_wand':
    case 'club_staff':
    case 'arcane_orb':
    case 'gravity_orb':
      return 'M75 26 L75 86 M69 22 A6 6 0 1 1 81 22 A6 6 0 1 1 69 22 Z';
    case 'laser_pack':
      return 'M24 44 L36 44 L36 70 L24 70 Z M66 44 L78 44 L78 70 L66 70 Z M78 52 L90 44';
    case 'catapult':
      return 'M22 46 L48 34 L62 42';
    default:
      return 'M72 30 L76 72 M66 68 L80 68';
  }
}

export function buildUnitSvgPortrait(unit: UnitDef): SVGSVGElement {
  const svg = svgEl('svg', {
    viewBox: '0 0 100 100',
    role: 'img',
    'aria-label': `${unit.name} stylized portrait`,
  }) as SVGSVGElement;

  const defs = svgEl('defs', {});
  const gradId = `bg_${unit.id}`;
  const grad = svgEl('radialGradient', { id: gradId, cx: '50%', cy: '38%', r: '65%' });
  grad.appendChild(svgEl('stop', { offset: '0%', 'stop-color': unit.visual.glow, 'stop-opacity': '0.35' }));
  grad.appendChild(svgEl('stop', { offset: '55%', 'stop-color': unit.visual.primary, 'stop-opacity': '0.22' }));
  grad.appendChild(svgEl('stop', { offset: '100%', 'stop-color': '#090E1A', 'stop-opacity': '1' }));
  defs.appendChild(grad);
  svg.appendChild(defs);

  // Backdrop
  svg.appendChild(svgEl('rect', { x: 0, y: 0, width: 100, height: 100, fill: `url(#${gradId})` }));

  // Arcane rune ring
  svg.appendChild(
    svgEl('circle', {
      cx: 50,
      cy: 50,
      r: 39,
      fill: 'none',
      stroke: unit.visual.glow,
      'stroke-width': 1.2,
      'stroke-opacity': 0.36,
      'stroke-dasharray': unit.rarity === 'UR' ? '4 2' : '8 4',
    }),
  );

  // Aura motif accent
  svg.appendChild(
    svgEl('polygon', {
      points: '50,12 86,50 50,88 14,50',
      fill: 'none',
      stroke: unit.visual.secondary,
      'stroke-width': 1.1,
      'stroke-opacity': 0.45,
    }),
  );

  const paths = getSilhouettePaths(unit.visual.silhouette);
  // Hero silhouette
  svg.appendChild(
    svgEl('path', {
      d: paths.body,
      fill: unit.visual.primary,
      stroke: unit.visual.glow,
      'stroke-width': 1.4,
      'stroke-linejoin': 'round',
    }),
  );

  // Crest / helmet / horns
  svg.appendChild(
    svgEl('path', {
      d: paths.crest,
      fill: unit.visual.secondary,
      stroke: unit.visual.glow,
      'stroke-width': 1.2,
      'stroke-linejoin': 'round',
    }),
  );

  // Eyes / visor glow
  svg.appendChild(svgEl('circle', { cx: 46, cy: 27, r: 1.8, fill: '#F8FAFC' }));
  svg.appendChild(svgEl('circle', { cx: 54, cy: 27, r: 1.8, fill: '#F8FAFC' }));

  // Weapon overlay
  svg.appendChild(
    svgEl('path', {
      d: getWeaponPath(unit.visual.weapon),
      fill: unit.visual.glow,
      'fill-opacity': 0.25,
      stroke: unit.visual.glow,
      'stroke-width': 2.2,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    }),
  );

  // Rarity corner trim
  const trimColor =
    unit.rarity === 'UR'
      ? '#F43F5E'
      : unit.rarity === 'SSR'
        ? '#F59E0B'
        : unit.rarity === 'SR'
          ? '#6366F1'
          : '#10B981';

  svg.appendChild(
    svgEl('rect', {
      x: 1.5,
      y: 1.5,
      width: 97,
      height: 97,
      rx: 6,
      fill: 'none',
      stroke: trimColor,
      'stroke-width': unit.rarity === 'UR' ? 2.4 : 1.5,
      'stroke-opacity': 0.85,
    }),
  );

  return svg;
}

export function createPortraitContainer(
  unit: UnitDef,
  customAssets?: CustomUnitAssets,
  sizeClass = '',
): HTMLElement {
  const box = document.createElement('div');
  box.className = `portrait-box ${sizeClass}`.trim();

  const candidateUrl =
    isSafeAssetUrl(customAssets?.portraitUrl) ??
    isSafeAssetUrl(unit.visual.portraitUrl) ??
    `./assets/portraits/${unit.id}.webp`;
  if (candidateUrl) {
    const img = document.createElement('img');
    img.src = candidateUrl;
    img.alt = unit.name;
    img.loading = 'lazy';
    img.addEventListener('error', () => {
      box.replaceChildren(buildUnitSvgPortrait(unit));
    });
    box.appendChild(img);
  } else {
    box.appendChild(buildUnitSvgPortrait(unit));
  }

  return box;
}

export function createFullHeroIllustration(
  unit: UnitDef,
  customAssets?: CustomUnitAssets,
): HTMLElement {
  const wrap = document.createElement('div');
  wrap.className = `hero-full-art rarity-${unit.rarity}`;

  const pedestal = document.createElement('div');
  pedestal.className = 'hero-art-pedestal';
  wrap.appendChild(pedestal);

  const url =
    isSafeAssetUrl(customAssets?.spriteUrl) ??
    isSafeAssetUrl(unit.visual.spriteUrl) ??
    `./assets/heroes/${unit.id}.webp`;

  if (url) {
    const img = document.createElement('img');
    img.src = url;
    img.alt = `${unit.name} full illustration`;
    img.addEventListener('error', () => {
      wrap.replaceChildren(pedestal, buildUnitSvgPortrait(unit));
    });
    wrap.appendChild(img);
  } else {
    wrap.appendChild(buildUnitSvgPortrait(unit));
  }

  return wrap;
}

export interface ArenaFighterVisualState {
  x: number;
  y: number;
  lungeX: number;
  flashAlpha: number;
  castLabel: string | null;
  castLabelTimer: number;
}

export function drawArenaFighter(
  ctx: CanvasRenderingContext2D,
  fighter: CombatUnit,
  unitDef: UnitDef,
  vis: ArenaFighterVisualState,
  spriteImg?: HTMLImageElement | null,
): void {
  const x = vis.x + vis.lungeX;
  const y = vis.y;
  const radius = fighter.isFrontline ? 22 : 19;

  ctx.save();
  if (!fighter.alive) {
    ctx.globalAlpha = 0.25;
  }

  // Team rune pad under feet
  const teamColor = fighter.team === 'player' ? '#10B981' : '#F43F5E';
  ctx.beginPath();
  ctx.ellipse(x, y + radius + 5, radius + 6, 7, 0, 0, Math.PI * 2);
  ctx.fillStyle = fighter.team === 'player' ? 'rgba(16, 185, 129, 0.22)' : 'rgba(244, 63, 94, 0.22)';
  ctx.fill();
  ctx.strokeStyle = teamColor;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Cast-ready energy ring
  if (fighter.alive && fighter.energy >= fighter.maxEnergy * 0.9) {
    ctx.beginPath();
    ctx.arc(x, y, radius + 7, 0, Math.PI * 2);
    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Optional custom sprite image or stylized geometric fighter
  if (spriteImg && spriteImg.complete && spriteImg.naturalWidth > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(spriteImg, x - radius, y - radius, radius * 2, radius * 2);
    ctx.restore();
  } else {
    // Aura glow
    const grad = ctx.createRadialGradient(x, y - 4, 2, x, y, radius + 4);
    grad.addColorStop(0, unitDef.visual.glow);
    grad.addColorStop(0.55, unitDef.visual.primary);
    grad.addColorStop(1, '#0F172A');

    ctx.beginPath();
    if (fighter.range === 'melee') {
      // Angular warrior shield silhouette
      ctx.moveTo(x, y - radius - 2);
      ctx.lineTo(x + radius, y - 4);
      ctx.lineTo(x + radius * 0.72, y + radius);
      ctx.lineTo(x - radius * 0.72, y + radius);
      ctx.lineTo(x - radius, y - 4);
      ctx.closePath();
    } else {
      // Arcane diamond/circle silhouette
      ctx.arc(x, y, radius, 0, Math.PI * 2);
    }
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = unitDef.visual.glow;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Stylized eyes
    const facing = fighter.team === 'player' ? 1 : -1;
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(x + facing * 3 - 4, y - 6, 3, 3);
    ctx.fillRect(x + facing * 3 + 2, y - 6, 3, 3);

    // Weapon emblem line
    ctx.beginPath();
    ctx.strokeStyle = unitDef.visual.glow;
    ctx.lineWidth = 3;
    ctx.moveTo(x + facing * (radius - 2), y + 8);
    ctx.lineTo(x + facing * (radius + 11), y - 12);
    ctx.stroke();
  }

  // Shield ring
  if (fighter.alive && fighter.shield > 0) {
    ctx.beginPath();
    ctx.arc(x, y, radius + 4, 0, Math.PI * 2);
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 2.2;
    ctx.stroke();
  }

  // Hit flash
  if (vis.flashAlpha > 0.02) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${vis.flashAlpha.toFixed(2)})`;
    ctx.fill();
  }

  // Stun / Taunt status icons
  if (fighter.alive && fighter.stunRemainingSec > 0) {
    ctx.fillStyle = '#FDE047';
    ctx.font = 'bold 11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('STUN', x, y - radius - 22);
  } else if (fighter.alive && fighter.tauntRemainingSec > 0) {
    ctx.fillStyle = '#FB7185';
    ctx.font = 'bold 11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TAUNT', x, y - radius - 22);
  }

  // Cast spell banner
  if (fighter.alive && vis.castLabel && vis.castLabelTimer > 0) {
    ctx.font = 'bold 10px Inter, sans-serif';
    const textW = ctx.measureText(vis.castLabel).width + 12;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 1;
    ctx.fillRect(x - textW / 2, y - radius - 36, textW, 15);
    ctx.strokeRect(x - textW / 2, y - radius - 36, textW, 15);
    ctx.fillStyle = '#FDE68A';
    ctx.textAlign = 'center';
    ctx.fillText(vis.castLabel, x, y - radius - 25);
  }

  // Overhead HP & Energy bars
  const barW = 44;
  const barX = x - barW / 2;
  const hpY = y - radius - 14;
  const hpRatio = Math.max(0, Math.min(1, fighter.hp / fighter.maxHp));

  ctx.fillStyle = '#090D16';
  ctx.fillRect(barX - 1, hpY - 1, barW + 2, 11);
  ctx.fillStyle = fighter.team === 'player' ? '#10B981' : '#EF4444';
  ctx.fillRect(barX, hpY, Math.round(barW * hpRatio), 5);

  if (fighter.shield > 0) {
    const shRatio = Math.min(1, fighter.shield / fighter.maxHp);
    ctx.fillStyle = '#38BDF8';
    ctx.fillRect(barX, hpY, Math.round(barW * shRatio), 2);
  }

  // Energy bar
  const enRatio = Math.max(0, Math.min(1, fighter.energy / fighter.maxEnergy));
  ctx.fillStyle = '#F59E0B';
  ctx.fillRect(barX, hpY + 6, Math.round(barW * enRatio), 3);

  // Unit short label below
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 10px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(fighter.name, x, y + radius + 20);

  ctx.restore();
}
