import type { BattleSimulation } from '../engine/combat';
import type { CombatEvent, CombatUnit, CustomUnitAssets, UnitDef } from '../types/game';
import { SkillVfxManager } from './skillVfx';
import { isSafeAssetUrl } from './unitVisuals';

interface SpriteMotionState {
  x: number;
  y: number;
  offsetX: number;
  offsetY: number;
  flashAlpha: number;
  spinTimer: number;
  castLabel: string | null;
  castLabelTimer: number;
}

interface FloatingNum {
  x: number;
  y: number;
  text: string;
  color: string;
  isCrit: boolean;
  life: number;
  maxLife: number;
}

interface ProjectileTrail {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  progress: number;
  color: string;
  radius: number;
}

const HEAVY_ULT_VFX = new Set([
  'chronosphere',
  'ravage',
  'black_hole',
  'reverse_polarity',
  'culling_blade',
  'laguna_blade',
  'reincarnation',
  'chaos_meteor',
  'sun_strike',
  'reapers_scythe',
]);

export class Arena2DProRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private unitMap: Map<string, UnitDef>;
  private customAssets: Record<string, CustomUnitAssets>;
  private spriteCache = new Map<string, HTMLImageElement | null>();
  private backdropImg: HTMLImageElement;
  private motions = new Map<string, SpriteMotionState>();
  private projectiles: ProjectileTrail[] = [];
  private floatingNums: FloatingNum[] = [];
  private vfx = new SkillVfxManager();
  private resizeObserver: ResizeObserver;
  private width = 440;
  private height = 340;
  private elapsedTotal = 0;
  private shakeTimer = 0;

  constructor(
    canvas: HTMLCanvasElement,
    units: readonly UnitDef[],
    customAssets: Record<string, CustomUnitAssets>,
  ) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Could not initialize 2D arena context');
    }
    this.ctx = context;
    this.unitMap = new Map(units.map((u) => [u.id, u]));
    this.customAssets = customAssets;

    this.backdropImg = new Image();
    this.backdropImg.src = './assets/art/arena_backdrop.webp';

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

  private getSlotCoord(
    team: 'player' | 'enemy',
    slot: number,
    isFrontline: boolean,
  ): { x: number; y: number; scale: number } {
    const w = this.width;
    const h = this.height;
    const isPlayer = team === 'player';

    if (isFrontline) {
      const x = isPlayer ? w * 0.37 : w * 0.63;
      const y = slot === 0 ? h * 0.44 : h * 0.72;
      return { x, y, scale: 1.0 };
    }

    const backIdx = Math.max(0, slot - 2);
    const x = isPlayer ? w * 0.17 : w * 0.83;
    const ySlots = [h * 0.36, h * 0.58, h * 0.8];
    const y = ySlots[backIdx] ?? h * 0.58;
    return { x, y, scale: 0.88 };
  }

  private getHeroSprite(def: UnitDef): HTMLImageElement | null {
    const url =
      isSafeAssetUrl(this.customAssets[def.id]?.spriteUrl) ??
      isSafeAssetUrl(def.visual.spriteUrl) ??
      `./assets/heroes/${def.id}.webp`;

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

  private ensureMotion(unit: CombatUnit): SpriteMotionState {
    const pos = this.getSlotCoord(unit.team, unit.slot, unit.isFrontline);
    let m = this.motions.get(unit.uid);
    if (!m) {
      m = {
        x: pos.x,
        y: pos.y,
        offsetX: 0,
        offsetY: 0,
        flashAlpha: 0,
        spinTimer: 0,
        castLabel: null,
        castLabelTimer: 0,
      };
      this.motions.set(unit.uid, m);
    } else {
      m.x = pos.x;
      m.y = pos.y;
    }
    return m;
  }

  resetFx(): void {
    this.motions.clear();
    this.projectiles = [];
    this.floatingNums = [];
    this.vfx.reset();
    this.shakeTimer = 0;
  }

  ingestEvents(events: readonly CombatEvent[], sim: BattleSimulation): void {
    const byUid = new Map(sim.units.map((u) => [u.uid, u]));

    for (const ev of events) {
      const src = byUid.get(ev.sourceUid);
      if (!src) continue;
      const srcCoord = this.getSlotCoord(src.team, src.slot, src.isFrontline);
      const srcMot = this.ensureMotion(src);

      if (ev.vfxId && (ev.kind === 'skill' || ev.kind === 'revive' || ev.vfxId === 'counter_helix' || ev.vfxId === 'blade_fury' || ev.vfxId === 'multicast' || ev.vfxId === 'shallow_grave' || ev.vfxId === 'borrowed_time')) {
        const targetVecs = (ev.targetUids && ev.targetUids.length > 0
          ? ev.targetUids
          : ev.targetUid
            ? [ev.targetUid]
            : []
        )
          .map((uid) => byUid.get(uid))
          .filter((u): u is CombatUnit => Boolean(u))
          .map((u) => {
            const c = this.getSlotCoord(u.team, u.slot, u.isFrontline);
            return { x: c.x, y: c.y };
          });

        this.vfx.trigger(
          ev.vfxId,
          { x: srcCoord.x, y: srcCoord.y },
          targetVecs.length > 0 ? targetVecs : [{ x: srcCoord.x, y: srcCoord.y }],
          ev.durationSec ?? 0.9,
          src.team,
          ev.label,
          ev.multicastCount,
        );

        if (HEAVY_ULT_VFX.has(ev.vfxId)) {
          this.shakeTimer = 0.22;
        }
        if (ev.vfxId === 'counter_helix' || ev.vfxId === 'blade_fury') {
          srcMot.spinTimer = 0.55;
        }
      }

      if ((ev.kind === 'skill' || ev.vfxId === 'multicast') && ev.label) {
        srcMot.castLabel = ev.label;
        srcMot.castLabelTimer = 1.25;
      }

      if (ev.kind === 'attack' || ev.kind === 'skill' || ev.kind === 'proc') {
        const tgtForDash = ev.targetUid ? byUid.get(ev.targetUid) : undefined;
        if (src.range === 'melee' && tgtForDash && tgtForDash.team !== src.team) {
          const tc = this.getSlotCoord(tgtForDash.team, tgtForDash.slot, tgtForDash.isFrontline);
          srcMot.offsetX = (tc.x - srcCoord.x) * 0.34;
          srcMot.offsetY = (tc.y - srcCoord.y) * 0.24;
        } else {
          srcMot.offsetX = src.team === 'player' ? 14 : -14;
        }
      }

      const tgt = ev.targetUid ? byUid.get(ev.targetUid) : undefined;
      if (tgt) {
        const tgtCoord = this.getSlotCoord(tgt.team, tgt.slot, tgt.isFrontline);
        const tgtMot = this.ensureMotion(tgt);

        if (ev.kind === 'attack' && src.range === 'ranged') {
          const def = this.unitMap.get(src.unitId);
          this.projectiles.push({
            x1: srcCoord.x,
            y1: srcCoord.y - 10,
            x2: tgtCoord.x,
            y2: tgtCoord.y - 10,
            progress: 0,
            color: def?.visual.glow ?? '#38BDF8',
            radius: 4.5,
          });
        }

        if (ev.kind === 'attack' || ev.kind === 'skill') {
          tgtMot.flashAlpha = 0.72;
        }

        if (ev.amount && ev.amount > 0) {
          const isHeal = ev.kind === 'heal';
          const isShield = ev.kind === 'shield';
          const isStun = ev.kind === 'stun';
          const isRevive = ev.kind === 'revive';
          const text = isStun
            ? ev.label === 'CHRONO FREEZE'
              ? `CHRONO ${ev.amount.toFixed(1)}s`
              : `STUN ${ev.amount.toFixed(1)}s`
            : isHeal
              ? `+${ev.amount}`
              : isShield
                ? `SHD +${ev.amount}`
                : isRevive
                  ? `REVIVE +${ev.amount}`
                  : `-${ev.amount}${ev.isCrit ? '!' : ''}`;

          const color = isHeal
            ? '#34D399'
            : isShield
              ? '#38BDF8'
              : isStun
                ? ev.label === 'CHRONO FREEZE'
                  ? '#E9D5FF'
                  : '#FDE047'
                : isRevive
                  ? '#6EE7B7'
                  : ev.isCrit
                    ? '#FBBF24'
                    : '#F8FAFC';

          this.floatingNums.push({
            x: tgtCoord.x + (Math.random() - 0.5) * 18,
            y: tgtCoord.y - 34,
            text,
            color,
            isCrit: Boolean(ev.isCrit),
            life: 0,
            maxLife: 0.85,
          });
        } else if (ev.kind === 'miss') {
          this.floatingNums.push({
            x: tgtCoord.x,
            y: tgtCoord.y - 34,
            text: ev.label === 'Invulnerable' ? 'INVULN' : 'DODGE',
            color: ev.label === 'Invulnerable' ? '#FDE047' : '#CBD5E1',
            isCrit: false,
            life: 0,
            maxLife: 0.7,
          });
        }
      }
    }
  }

  private drawBackdrop(ctx: CanvasRenderingContext2D, w: number, h: number): void {
    if (this.backdropImg.complete && this.backdropImg.naturalWidth > 0) {
      const imgW = this.backdropImg.naturalWidth;
      const imgH = this.backdropImg.naturalHeight;
      const scale = Math.max(w / imgW, h / imgH);
      const dw = imgW * scale;
      const dh = imgH * scale;
      ctx.drawImage(this.backdropImg, (w - dw) / 2, (h - dh) / 2, dw, dh);
      // Soft battle readability vignette
      const vig = ctx.createLinearGradient(0, 0, 0, h);
      vig.addColorStop(0, 'rgba(6, 10, 20, 0.35)');
      vig.addColorStop(0.5, 'rgba(6, 10, 20, 0.12)');
      vig.addColorStop(1, 'rgba(6, 10, 20, 0.48)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);
    } else {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#091820');
      grad.addColorStop(0.5, '#0B1324');
      grad.addColorStop(1, '#220E18');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }
  }

  private drawSingleHero(
    ctx: CanvasRenderingContext2D,
    def: UnitDef,
    team: 'player' | 'enemy',
    x: number,
    y: number,
    scale: number,
    fighter?: CombatUnit,
    mot?: SpriteMotionState,
    showBars = true,
  ): void {
    const baseSize = Math.max(48, Math.min(86, Math.min(this.width * 0.19, this.height * 0.25)));
    const size = baseSize * scale;
    const isAlive = fighter ? fighter.alive : true;
    const knockLift = fighter && fighter.knockupSec > 0 ? Math.sin(fighter.knockupSec * Math.PI) * 28 : 0;
    const breathe = isAlive ? Math.sin(this.elapsedTotal * 3 + x * 0.05) * 0.025 : 0;
    const spinAng = mot && mot.spinTimer > 0 ? mot.spinTimer * 18 : 0;
    const drawY = y - knockLift;

    ctx.save();
    if (!isAlive) ctx.globalAlpha = 0.28;

    // Ground pedestal ring
    ctx.beginPath();
    ctx.ellipse(x, y + size * 0.42, size * 0.34, size * 0.1, 0, 0, Math.PI * 2);
    ctx.fillStyle = team === 'player' ? 'rgba(16, 185, 129, 0.25)' : 'rgba(244, 63, 94, 0.25)';
    ctx.fill();
    ctx.strokeStyle = team === 'player' ? '#10B981' : '#F43F5E';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Ult-ready golden ring
    if (fighter && fighter.alive && fighter.energy >= fighter.maxEnergy * 0.95) {
      ctx.beginPath();
      ctx.ellipse(x, y + size * 0.42, size * 0.4, size * 0.13, 0, 0, Math.PI * 2);
      ctx.strokeStyle = '#FDE047';
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }

    // Sprite transform
    ctx.save();
    ctx.translate(x, drawY);
    if (spinAng > 0) ctx.rotate(spinAng);
    const dir = team === 'player' ? 1 : -1;
    ctx.scale(dir * (1 - breathe * 0.6), 1 + breathe);

    const img = this.getHeroSprite(def);
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.drawImage(img, -size / 2, -size / 2, size, size);
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.32, 0, Math.PI * 2);
      ctx.fillStyle = def.visual.primary;
      ctx.fill();
      ctx.strokeStyle = def.visual.glow;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.restore();

    // Invoker orbiting Quas/Wex/Exort orbs
    if (def.id === 'invoker' && isAlive) {
      const orbColors = ['#38BDF8', '#A855F7', '#F97316'];
      for (let i = 0; i < 3; i++) {
        const ang = this.elapsedTotal * 3 + (i * Math.PI * 2) / 3;
        const ox = x + Math.cos(ang) * (size * 0.38);
        const oy = drawY - size * 0.18 + Math.sin(ang) * 9;
        ctx.beginPath();
        ctx.arc(ox, oy, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = orbColors[i]!;
        ctx.fill();
      }
    }

    // Frozen Chronosphere violet stasis aura
    if (fighter && fighter.alive && fighter.frozenRemainingSec > 0) {
      ctx.beginPath();
      ctx.arc(x, drawY, size * 0.42, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(139, 92, 246, 0.32)';
      ctx.fill();
      ctx.strokeStyle = '#E9D5FF';
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }

    // Hit flash
    if (mot && mot.flashAlpha > 0.05) {
      ctx.beginPath();
      ctx.arc(x, drawY, size * 0.35, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${(mot.flashAlpha * 0.55).toFixed(2)})`;
      ctx.fill();
    }

    // Shield bubble
    if (fighter && fighter.alive && fighter.shield > 0) {
      ctx.beginPath();
      ctx.arc(x, drawY, size * 0.44, 0, Math.PI * 2);
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    if (showBars && fighter && fighter.alive) {
      const barW = 46;
      const barX = x - barW / 2;
      const hpY = drawY - size * 0.5 - 10;
      ctx.fillStyle = '#070B14';
      ctx.fillRect(barX - 1, hpY - 1, barW + 2, 10);
      ctx.fillStyle = team === 'player' ? '#10B981' : '#EF4444';
      ctx.fillRect(barX, hpY, Math.round(barW * Math.max(0, Math.min(1, fighter.hp / fighter.maxHp))), 4.5);
      if (fighter.shield > 0) {
        ctx.fillStyle = '#38BDF8';
        ctx.fillRect(barX, hpY, Math.round(barW * Math.min(1, fighter.shield / fighter.maxHp)), 2);
      }
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(barX, hpY + 5.5, Math.round(barW * Math.max(0, Math.min(1, fighter.energy / fighter.maxEnergy))), 2.5);

      // Status pill
      const statusTxt =
        fighter.frozenRemainingSec > 0
          ? 'CHRONO'
          : fighter.invulnerableSec > 0
            ? 'OMNI'
            : fighter.stunRemainingSec > 0
              ? 'STUN'
              : fighter.tauntRemainingSec > 0
                ? 'TAUNT'
                : null;
      if (statusTxt) {
        ctx.font = '800 9px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = statusTxt === 'CHRONO' ? '#E9D5FF' : statusTxt === 'TAUNT' ? '#FDA4AF' : '#FDE047';
        ctx.fillText(statusTxt, x, hpY - 5);
      }

      if (mot && mot.castLabel && mot.castLabelTimer > 0) {
        ctx.font = '700 9.5px Inter, sans-serif';
        const tw = ctx.measureText(mot.castLabel).width + 10;
        ctx.fillStyle = 'rgba(11, 17, 32, 0.92)';
        ctx.strokeStyle = '#F59E0B';
        ctx.lineWidth = 1;
        ctx.fillRect(x - tw / 2, hpY - 22, tw, 14);
        ctx.strokeRect(x - tw / 2, hpY - 22, tw, 14);
        ctx.fillStyle = '#FEF08A';
        ctx.textAlign = 'center';
        ctx.fillText(mot.castLabel, x, hpY - 12);
      }
    }

    ctx.restore();
  }

  renderIdleDiorama(
    playerUnits: { def: UnitDef; slot: number }[],
    enemyUnits: { def: UnitDef; slot: number }[],
    dtSec: number,
  ): void {
    this.elapsedTotal += dtSec;
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    ctx.clearRect(0, 0, w, h);
    this.drawBackdrop(ctx, w, h);

    // Compact center valley coordinates so all 10 heroes stay clear above Campaign Hub UI dock/chest
    const getDioramaCoord = (team: 'player' | 'enemy', slot: number) => {
      const isPlayer = team === 'player';
      const isFront = slot < 2;
      if (isFront) {
        return {
          x: isPlayer ? w * 0.37 : w * 0.63,
          y: slot === 0 ? h * 0.37 : h * 0.56,
          scale: 0.9,
        };
      }
      const backIdx = Math.max(0, slot - 2);
      const ySlots = [h * 0.29, h * 0.46, h * 0.63];
      return {
        x: isPlayer ? w * 0.16 : w * 0.84,
        y: ySlots[backIdx] ?? h * 0.46,
        scale: 0.8,
      };
    };

    const drawList: { def: UnitDef; team: 'player' | 'enemy'; x: number; y: number; scale: number }[] = [];
    for (const p of playerUnits) {
      const c = getDioramaCoord('player', p.slot);
      drawList.push({ def: p.def, team: 'player', x: c.x, y: c.y, scale: c.scale });
    }
    for (const e of enemyUnits) {
      const c = getDioramaCoord('enemy', e.slot);
      drawList.push({ def: e.def, team: 'enemy', x: c.x, y: c.y, scale: c.scale });
    }
    drawList.sort((a, b) => a.y - b.y);
    for (const item of drawList) {
      this.drawSingleHero(ctx, item.def, item.team, item.x, item.y, item.scale, undefined, undefined, false);
    }
  }

  render(sim: BattleSimulation, dtRealSec: number): void {
    this.elapsedTotal += dtRealSec;
    this.vfx.update(dtRealSec);
    if (this.shakeTimer > 0) {
      this.shakeTimer = Math.max(0, this.shakeTimer - dtRealSec);
    }

    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    ctx.clearRect(0, 0, w, h);
    ctx.save();

    if (this.shakeTimer > 0) {
      const mag = (this.shakeTimer / 0.22) * 4;
      ctx.translate(Math.sin(this.elapsedTotal * 70) * mag, Math.cos(this.elapsedTotal * 65) * mag * 0.6);
    }

    this.drawBackdrop(ctx, w, h);
    this.vfx.renderUnderLayer(ctx, w, h);

    const sorted = [...sim.units].sort((a, b) => {
      const ya = this.getSlotCoord(a.team, a.slot, a.isFrontline).y;
      const yb = this.getSlotCoord(b.team, b.slot, b.isFrontline).y;
      return ya - yb;
    });

    for (const unit of sorted) {
      const def = this.unitMap.get(unit.unitId);
      if (!def) continue;
      const coord = this.getSlotCoord(unit.team, unit.slot, unit.isFrontline);
      const mot = this.ensureMotion(unit);
      mot.offsetX *= Math.max(0, 1 - dtRealSec * 9);
      mot.offsetY *= Math.max(0, 1 - dtRealSec * 9);
      mot.flashAlpha *= Math.max(0, 1 - dtRealSec * 10);
      mot.spinTimer = Math.max(0, mot.spinTimer - dtRealSec);
      if (mot.castLabelTimer > 0) {
        mot.castLabelTimer = Math.max(0, mot.castLabelTimer - dtRealSec);
        if (mot.castLabelTimer === 0) mot.castLabel = null;
      }

      let x = coord.x + mot.offsetX;
      let y = coord.y + mot.offsetY;
      if (unit.blinkTargetUid) {
        const bTarget = sim.units.find((u) => u.uid === unit.blinkTargetUid);
        if (bTarget) {
          const bc = this.getSlotCoord(bTarget.team, bTarget.slot, bTarget.isFrontline);
          x = bc.x + (unit.team === 'player' ? -24 : 24);
          y = bc.y;
        }
      }

      this.drawSingleHero(ctx, def, unit.team, x, y, coord.scale, unit, mot, true);
    }

    this.vfx.renderOverLayer(ctx, w, h);

    // Projectiles
    this.projectiles = this.projectiles.filter((p) => p.progress < 1);
    for (const p of this.projectiles) {
      p.progress = Math.min(1, p.progress + dtRealSec * 4.8);
      const px = p.x1 + (p.x2 - p.x1) * p.progress;
      const py = p.y1 + (p.y2 - p.y1) * p.progress;
      ctx.beginPath();
      ctx.arc(px, py, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    }

    // Floating Damage / Heal / Dodge
    this.floatingNums = this.floatingNums.filter((f) => f.life < f.maxLife);
    for (const f of this.floatingNums) {
      f.life += dtRealSec;
      const alpha = Math.max(0, 1 - f.life / f.maxLife);
      const rise = f.life * 34;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = f.isCrit ? '900 15px Inter, sans-serif' : '800 12.5px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.strokeStyle = '#04070E';
      ctx.lineWidth = 3;
      ctx.strokeText(f.text, f.x, f.y - rise);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y - rise);
      ctx.restore();
    }

    ctx.restore();
  }
}
