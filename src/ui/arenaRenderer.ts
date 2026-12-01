import type { BattleSimulation } from '../engine/combat';
import type { CombatEvent, CombatUnit, CustomUnitAssets, UnitDef } from '../types/game';
import { drawArenaFighter, isSafeAssetUrl, type ArenaFighterVisualState } from './unitVisuals';

interface ProjectileFx {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  progress: number;
  color: string;
  radius: number;
}

interface FloatingTextFx {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

interface AoeRingFx {
  x: number;
  y: number;
  color: string;
  progress: number;
}

export class ArenaRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private unitMap: Map<string, UnitDef>;
  private customAssets: Record<string, CustomUnitAssets>;
  private spriteCache = new Map<string, HTMLImageElement | null>();
  private fighterVis = new Map<string, ArenaFighterVisualState>();
  private projectiles: ProjectileFx[] = [];
  private floatingTexts: FloatingTextFx[] = [];
  private aoeRings: AoeRingFx[] = [];
  private resizeObserver: ResizeObserver;
  private width = 640;
  private height = 360;

  constructor(
    canvas: HTMLCanvasElement,
    units: readonly UnitDef[],
    customAssets: Record<string, CustomUnitAssets>,
  ) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Could not initialize 2D canvas context');
    }
    this.ctx = context;
    this.unitMap = new Map(units.map((u) => [u.id, u]));
    this.customAssets = customAssets;

    this.resizeObserver = new ResizeObserver(() => this.syncSize());
    this.resizeObserver.observe(canvas);
    this.syncSize();
  }

  destroy(): void {
    this.resizeObserver.disconnect();
  }

  private syncSize(): void {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = rect.width;
    this.height = rect.height;
    this.canvas.width = Math.round(rect.width * dpr);
    this.canvas.height = Math.round(rect.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  private getSlotPosition(unit: CombatUnit): { x: number; y: number } {
    const w = this.width;
    const h = this.height;
    const isPlayer = unit.team === 'player';

    // Frontline slots (0, 1) closer to river; Backline slots (2, 3, 4) further back
    if (unit.isFrontline) {
      const x = isPlayer ? w * 0.37 : w * 0.63;
      const y = unit.slot === 0 ? h * 0.36 : h * 0.68;
      return { x, y };
    }

    const backIdx = Math.max(0, unit.slot - 2);
    const x = isPlayer ? w * 0.16 : w * 0.84;
    const ySlots = [h * 0.24, h * 0.52, h * 0.8];
    const y = ySlots[backIdx] ?? h * 0.52;
    return { x, y };
  }

  private getSpriteImage(unitDef: UnitDef): HTMLImageElement | null {
    const url =
      isSafeAssetUrl(this.customAssets[unitDef.id]?.spriteUrl) ??
      isSafeAssetUrl(unitDef.visual.spriteUrl);
    if (!url) return null;

    if (this.spriteCache.has(url)) {
      return this.spriteCache.get(url) ?? null;
    }

    const img = new Image();
    img.src = url;
    this.spriteCache.set(url, img);
    img.addEventListener('error', () => {
      this.spriteCache.set(url, null);
    });
    return img;
  }

  resetFx(): void {
    this.fighterVis.clear();
    this.projectiles = [];
    this.floatingTexts = [];
    this.aoeRings = [];
  }

  ingestEvents(events: readonly CombatEvent[], sim: BattleSimulation): void {
    const unitByUid = new Map(sim.units.map((u) => [u.uid, u]));

    for (const ev of events) {
      const src = unitByUid.get(ev.sourceUid);
      const tgt = ev.targetUid ? unitByUid.get(ev.targetUid) : undefined;
      if (!src) continue;

      const srcPos = this.getSlotPosition(src);
      const srcVis = this.ensureVis(src);

      if (ev.kind === 'skill' && ev.label) {
        srcVis.castLabel = ev.label;
        srcVis.castLabelTimer = 1.1;
      }

      if (ev.kind === 'attack' || ev.kind === 'skill' || ev.kind === 'proc') {
        srcVis.lungeX = src.team === 'player' ? 14 : -14;
      }

      if (tgt) {
        const tgtPos = this.getSlotPosition(tgt);
        const tgtVis = this.ensureVis(tgt);

        if (ev.kind === 'attack' || ev.kind === 'skill') {
          if (src.range === 'ranged' || ev.kind === 'skill') {
            const def = this.unitMap.get(src.unitId);
            this.projectiles.push({
              x1: srcPos.x,
              y1: srcPos.y,
              x2: tgtPos.x,
              y2: tgtPos.y,
              progress: 0,
              color: def?.visual.glow ?? '#38BDF8',
              radius: ev.kind === 'skill' ? 6 : 4,
            });
          }
          tgtVis.flashAlpha = 0.72;
        }

        if (ev.isAoe) {
          const def = this.unitMap.get(src.unitId);
          this.aoeRings.push({
            x: tgtPos.x,
            y: tgtPos.y,
            color: def?.visual.glow ?? '#F59E0B',
            progress: 0,
          });
        }

        if (ev.amount && ev.amount > 0) {
          const prefix =
            ev.kind === 'heal'
              ? '+'
              : ev.kind === 'shield'
                ? 'SHD +'
                : ev.kind === 'stun'
                  ? 'STUN '
                  : ev.kind === 'revive'
                    ? 'REVIVE +'
                    : '-';
          const color =
            ev.kind === 'heal'
              ? '#34D399'
              : ev.kind === 'shield'
                ? '#38BDF8'
                : ev.kind === 'stun'
                  ? '#FDE047'
                  : ev.kind === 'revive'
                    ? '#A7F3D0'
                    : ev.isCrit
                      ? '#FBBF24'
                      : '#F8FAFC';
          const text =
            ev.kind === 'stun'
              ? `STUN ${ev.amount.toFixed(1)}s`
              : `${prefix}${ev.amount}${ev.isCrit ? '!' : ''}`;

          this.floatingTexts.push({
            x: tgtPos.x + (Math.random() - 0.5) * 18,
            y: tgtPos.y - 28,
            text,
            color,
            life: 0,
            maxLife: 0.75,
          });
        } else if (ev.kind === 'miss') {
          this.floatingTexts.push({
            x: tgtPos.x,
            y: tgtPos.y - 26,
            text: 'MISS',
            color: '#94A3B8',
            life: 0,
            maxLife: 0.65,
          });
        }
      }
    }
  }

  private ensureVis(unit: CombatUnit): ArenaFighterVisualState {
    let vis = this.fighterVis.get(unit.uid);
    const pos = this.getSlotPosition(unit);
    if (!vis) {
      vis = {
        x: pos.x,
        y: pos.y,
        lungeX: 0,
        flashAlpha: 0,
        castLabel: null,
        castLabelTimer: 0,
      };
      this.fighterVis.set(unit.uid, vis);
    } else {
      vis.x = pos.x;
      vis.y = pos.y;
    }
    return vis;
  }

  render(sim: BattleSimulation, dtRealSec: number): void {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    ctx.clearRect(0, 0, w, h);

    // Arena dark stone terrain
    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, '#071318');
    bgGrad.addColorStop(0.5, '#0B1120');
    bgGrad.addColorStop(1, '#1A0B14');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle tactical grid lines
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.06)';
    ctx.lineWidth = 1;
    for (let gx = 40; gx < w; gx += 48) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, h);
      ctx.stroke();
    }
    for (let gy = 40; gy < h; gy += 48) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(w, gy);
      ctx.stroke();
    }

    // Center River seam
    const riverGrad = ctx.createLinearGradient(w * 0.45, 0, w * 0.55, 0);
    riverGrad.addColorStop(0, 'rgba(14, 165, 233, 0)');
    riverGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.18)');
    riverGrad.addColorStop(1, 'rgba(14, 165, 233, 0)');
    ctx.fillStyle = riverGrad;
    ctx.fillRect(w * 0.44, 0, w * 0.12, h);

    // Side labels & timer HUD
    ctx.font = '700 11px Inter, sans-serif';
    ctx.fillStyle = '#34D399';
    ctx.textAlign = 'left';
    ctx.fillText('RADIANT SQUAD', 12, 18);

    ctx.fillStyle = '#FB7185';
    ctx.textAlign = 'right';
    ctx.fillText('DIRE DEFENDERS', w - 12, 18);

    ctx.fillStyle = '#E2E8F0';
    ctx.textAlign = 'center';
    ctx.fillText(`${sim.timeSec.toFixed(1)}s / ${sim.rules.combat.maxDurationSec}s`, w / 2, 18);

    // Draw AoE rings
    this.aoeRings = this.aoeRings.filter((r) => r.progress < 1);
    for (const ring of this.aoeRings) {
      ring.progress += dtRealSec * 2.5;
      const rad = 14 + ring.progress * 38;
      ctx.beginPath();
      ctx.arc(ring.x, ring.y, rad, 0, Math.PI * 2);
      ctx.strokeStyle = ring.color;
      ctx.globalAlpha = Math.max(0, 1 - ring.progress);
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // Draw units
    for (const unit of sim.units) {
      const def = this.unitMap.get(unit.unitId);
      if (!def) continue;
      const vis = this.ensureVis(unit);
      vis.lungeX *= Math.max(0, 1 - dtRealSec * 12);
      vis.flashAlpha *= Math.max(0, 1 - dtRealSec * 10);
      if (vis.castLabelTimer > 0) {
        vis.castLabelTimer = Math.max(0, vis.castLabelTimer - dtRealSec);
        if (vis.castLabelTimer === 0) vis.castLabel = null;
      }

      const spriteImg = this.getSpriteImage(def);
      drawArenaFighter(ctx, unit, def, vis, spriteImg);
    }

    // Draw projectiles
    this.projectiles = this.projectiles.filter((p) => p.progress < 1);
    for (const p of this.projectiles) {
      p.progress = Math.min(1, p.progress + dtRealSec * 4.5);
      const px = p.x1 + (p.x2 - p.x1) * p.progress;
      const py = p.y1 + (p.y2 - p.y1) * p.progress;
      ctx.beginPath();
      ctx.arc(px, py, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    }

    // Draw floating combat numbers
    this.floatingTexts = this.floatingTexts.filter((f) => f.life < f.maxLife);
    for (const f of this.floatingTexts) {
      f.life += dtRealSec;
      const alpha = Math.max(0, 1 - f.life / f.maxLife);
      const rise = f.life * 32;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = '800 12px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#090D16';
      ctx.fillText(f.text, f.x + 1, f.y - rise + 1);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y - rise);
      ctx.restore();
    }
  }
}
