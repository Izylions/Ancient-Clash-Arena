import type { BattleSimulation } from '../engine/combat';
import { VfxSystem, type UnitPose, type Vec2 } from '../engine/vfxSystem';
import type { CombatEvent, CombatUnit, CustomUnitAssets, UnitDef } from '../types/game';
import { isSafeAssetUrl } from './unitVisuals';
import {
  renderUnitCcStatus,
  renderVfxForegroundLayer,
  renderVfxGroundLayer,
} from './vfxRenderer';

interface IdleGrindEnemy {
  slot: number;
  def: UnitDef;
  hp: number;
  maxHp: number;
  flash: number;
  enterProgress: number;
}

interface IdleGrindBolt {
  x: number;
  y: number;
  tx: number;
  ty: number;
  t: number;
  dur: number;
  color: string;
}

interface IdleGrindSlash {
  x: number;
  y: number;
  t: number;
  dur: number;
  color: string;
}

interface IdleGrindCoin {
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  t: number;
  dur: number;
  kind: 'gold' | 'xp';
}

interface IdleGrindPopup {
  x: number;
  y: number;
  text: string;
  color: string;
  t: number;
}

export class Arena2DProRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private unitMap: Map<string, UnitDef>;
  private customAssets: Record<string, CustomUnitAssets>;
  private spriteCache = new Map<string, HTMLImageElement | null>();
  private backdropImg: HTMLImageElement;
  readonly vfx = new VfxSystem();
  private resizeObserver: ResizeObserver;
  private width = 440;
  private height = 340;
  private elapsedTotal = 0;

  // Live continuous AFK grind diorama state
  private idleRosterSig = '';
  private idleCooldowns: number[] = [];
  private idleLunges: number[] = [];
  private idleEnemies: IdleGrindEnemy[] = [];
  private idleBolts: IdleGrindBolt[] = [];
  private idleSlashes: IdleGrindSlash[] = [];
  private idleCoins: IdleGrindCoin[] = [];
  private idlePopups: IdleGrindPopup[] = [];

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
    this.vfx.reset();
    this.idleEnemies = [];
    this.idleBolts = [];
    this.idleSlashes = [];
    this.idleCoins = [];
    this.idlePopups = [];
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

  private getUnitVec2 = (u: CombatUnit): Vec2 => {
    const c = this.getSlotCoord(u.team, u.slot, u.isFrontline);
    return { x: c.x, y: c.y };
  };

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

  resetFx(): void {
    this.vfx.reset();
  }

  ingestEvents(events: readonly CombatEvent[], sim: BattleSimulation): void {
    this.vfx.ingestEvents(
      events,
      sim.units,
      this.unitMap,
      this.getUnitVec2,
      { x: this.width, y: this.height },
    );
  }

  private drawBackdrop(ctx: CanvasRenderingContext2D, w: number, h: number): void {
    if (this.backdropImg.complete && this.backdropImg.naturalWidth > 0) {
      const imgW = this.backdropImg.naturalWidth;
      const imgH = this.backdropImg.naturalHeight;
      const scale = Math.max(w / imgW, h / imgH);
      const dw = imgW * scale;
      const dh = imgH * scale;
      ctx.drawImage(this.backdropImg, (w - dw) / 2, (h - dh) / 2, dw, dh);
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
    showBars = true,
    pose?: UnitPose,
  ): void {
    const baseSize = Math.max(48, Math.min(86, Math.min(this.width * 0.19, this.height * 0.25)));
    const size = baseSize * scale;
    const isAlive = fighter ? fighter.alive : true;
    const imp = fighter ? this.vfx.getUnitImpulse(fighter.uid) : undefined;
    const knockLift =
      fighter && fighter.knockupSec > 0 ? Math.sin(fighter.knockupSec * Math.PI) * 28 : 0;
    const jumpLift = pose?.jumpY ?? 0;
    const shadowScale = Math.max(0.55, 1 - jumpLift / 110);
    const breathe = isAlive ? Math.sin(this.elapsedTotal * 3 + x * 0.05) * 0.025 : 0;
    const spinAng = imp && imp.spinTimer > 0 ? imp.spinTimer * 18 : 0;
    const jitter =
      imp && imp.hitStopSec > 0 ? Math.sin(this.elapsedTotal * 120) * 2.5 : 0;
    const drawY = y - knockLift - jumpLift;

    ctx.save();
    if (!isAlive) {
      ctx.globalAlpha = 0.28;
    } else if ((imp && imp.ghostTimer > 0) || (fighter && fighter.invulnerableSec > 0)) {
      ctx.globalAlpha = 0.62;
    }

    // Ground pedestal ring (shrinks smoothly when airborne during leaps)
    ctx.beginPath();
    ctx.ellipse(
      x,
      y + size * 0.42,
      size * 0.34 * shadowScale,
      size * 0.1 * shadowScale,
      0,
      0,
      Math.PI * 2,
    );
    ctx.fillStyle = team === 'player' ? 'rgba(16, 185, 129, 0.25)' : 'rgba(244, 63, 94, 0.25)';
    ctx.fill();
    ctx.strokeStyle = team === 'player' ? '#10B981' : '#F43F5E';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Ult-ready golden ring
    if (fighter && fighter.alive && fighter.energy >= fighter.maxEnergy * 0.95) {
      ctx.beginPath();
      ctx.ellipse(
        x,
        y + size * 0.42,
        size * 0.4 * shadowScale,
        size * 0.13 * shadowScale,
        0,
        0,
        Math.PI * 2,
      );
      ctx.strokeStyle = '#FDE047';
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }

    // Sprite transform with full jump, lean tilt, squash/stretch, and breathing
    ctx.save();
    ctx.translate(x + jitter, drawY);
    const totalTilt = spinAng + (pose?.tiltRad ?? 0);
    if (totalTilt !== 0) ctx.rotate(totalTilt);
    const dir = team === 'player' ? 1 : -1;
    const sx = pose?.scaleX ?? 1;
    const sy = pose?.scaleY ?? 1;
    ctx.scale(dir * sx * (1 - breathe * 0.6), sy * (1 + breathe));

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

    // Hit flash & debuff element tint
    if (imp && imp.hitFlash > 0.05) {
      ctx.beginPath();
      ctx.arc(x, drawY, size * 0.35, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${(imp.hitFlash * 0.52).toFixed(2)})`;
      ctx.fill();
    } else if (imp && imp.debuffTintTimer > 0) {
      const tintColor =
        imp.debuffTintKind === 'slow'
          ? 'rgba(56, 189, 248, 0.24)'
          : imp.debuffTintKind === 'void'
            ? 'rgba(139, 92, 246, 0.24)'
            : imp.debuffTintKind === 'burn'
              ? 'rgba(249, 115, 22, 0.24)'
              : 'rgba(244, 63, 94, 0.24)';
      ctx.beginPath();
      ctx.arc(x, drawY, size * 0.34, 0, Math.PI * 2);
      ctx.fillStyle = tintColor;
      ctx.fill();
    }

    // Layered CC, Shield, Stun Stars, Taunt Crest, Armor Break Emblem
    if (fighter) {
      renderUnitCcStatus(ctx, fighter, x, drawY, size, this.elapsedTotal);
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

      if (imp && imp.castLabel && imp.castLabelTimer > 0) {
        ctx.font = '700 9.5px Inter, sans-serif';
        const tw = ctx.measureText(imp.castLabel).width + 10;
        ctx.fillStyle = 'rgba(11, 17, 32, 0.92)';
        ctx.strokeStyle = '#F59E0B';
        ctx.lineWidth = 1;
        ctx.fillRect(x - tw / 2, hpY - 22, tw, 14);
        ctx.strokeRect(x - tw / 2, hpY - 22, tw, 14);
        ctx.fillStyle = '#FEF08A';
        ctx.textAlign = 'center';
        ctx.fillText(imp.castLabel, x, hpY - 12);
      }
    }

    ctx.restore();
  }

  renderIdleDiorama(
    playerUnits: { def: UnitDef; slot: number }[],
    enemyUnits: { def: UnitDef; slot: number }[],
    dtSec: number,
  ): void {
    const dt = Math.min(0.08, Math.max(0.001, dtSec));
    this.elapsedTotal += dt;
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    ctx.clearRect(0, 0, w, h);
    this.drawBackdrop(ctx, w, h);

    const getDioramaCoord = (team: 'player' | 'enemy', slot: number) => {
      const isPlayer = team === 'player';
      const isFront = slot < 2;
      if (isFront) {
        return {
          x: isPlayer ? w * 0.34 : w * 0.66,
          y: slot === 0 ? h * 0.39 : h * 0.56,
          scale: 0.9,
        };
      }
      const backIdx = Math.max(0, slot - 2);
      const ySlots = [h * 0.31, h * 0.47, h * 0.63];
      return {
        x: isPlayer ? w * 0.14 : w * 0.86,
        y: ySlots[backIdx] ?? h * 0.47,
        scale: 0.8,
      };
    };

    const sig = `${playerUnits.map((p) => p.def.id).join(',')}|${enemyUnits.map((e) => e.def.id).join(',')}`;
    if (sig !== this.idleRosterSig || this.idleEnemies.length === 0) {
      this.idleRosterSig = sig;
      this.idleCooldowns = playerUnits.map((_, i) => 0.25 + i * 0.22);
      this.idleLunges = playerUnits.map(() => 0);
      this.idleEnemies = enemyUnits.map((e, i) => ({
        slot: e.slot,
        def: e.def,
        maxHp: 100,
        hp: 70 + (i % 3) * 15,
        flash: 0,
        enterProgress: 1,
      }));
      this.idleBolts = [];
      this.idleSlashes = [];
      this.idleCoins = [];
      this.idlePopups = [];
    }

    const chestTarget = { x: w * 0.5, y: h * 0.77 };

    // Update hero attacks
    playerUnits.forEach((p, idx) => {
      this.idleLunges[idx] = (this.idleLunges[idx] ?? 0) * Math.exp(-dt * 9);
      this.idleCooldowns[idx] = (this.idleCooldowns[idx] ?? 0.5) - dt;
      if ((this.idleCooldowns[idx] ?? 0) <= 0 && this.idleEnemies.length > 0) {
        this.idleCooldowns[idx] = 0.85 + ((idx * 37) % 45) / 100;
        const target = this.idleEnemies[idx % this.idleEnemies.length]!;
        const pPos = getDioramaCoord('player', p.slot);
        const ePos = getDioramaCoord('enemy', target.slot);
        if (p.def.range === 'melee') {
          this.idleLunges[idx] = Math.min(54, (ePos.x - pPos.x) * 0.48);
          this.idleSlashes.push({
            x: ePos.x - 10,
            y: ePos.y,
            t: 0,
            dur: 0.26,
            color: p.def.visual.glow,
          });
          target.flash = 1;
          target.hp -= 36;
          this.idlePopups.push({
            x: ePos.x + ((idx % 2) * 14 - 7),
            y: ePos.y - 24,
            text: `-${48 + idx * 17}`,
            color: '#FDE68A',
            t: 0,
          });
        } else {
          this.idleLunges[idx] = -8;
          this.idleBolts.push({
            x: pPos.x + 12,
            y: pPos.y - 6,
            tx: ePos.x,
            ty: ePos.y - 4,
            t: 0,
            dur: 0.28,
            color: p.def.visual.glow,
          });
        }
      }
    });

    // Update projectiles
    for (let i = this.idleBolts.length - 1; i >= 0; i--) {
      const b = this.idleBolts[i]!;
      b.t += dt;
      if (b.t >= b.dur) {
        this.idleSlashes.push({ x: b.tx, y: b.ty, t: 0, dur: 0.2, color: b.color });
        const hitIdx = i % Math.max(1, this.idleEnemies.length);
        const en = this.idleEnemies[hitIdx];
        if (en) {
          en.flash = 1;
          en.hp -= 34;
          this.idlePopups.push({
            x: b.tx,
            y: b.ty - 20,
            text: `-${62 + hitIdx * 13}`,
            color: b.color,
            t: 0,
          });
        }
        this.idleBolts.splice(i, 1);
      }
    }

    // Enemy damage, respawn & AFK bounty coin drops flying to chest
    this.idleEnemies.forEach((en, idx) => {
      en.flash *= Math.exp(-dt * 12);
      en.enterProgress = Math.min(1, en.enterProgress + dt * 2.2);
      if (en.hp <= 0) {
        const ePos = getDioramaCoord('enemy', en.slot);
        this.idleCoins.push(
          { sx: ePos.x - 6, sy: ePos.y, tx: chestTarget.x - 14, ty: chestTarget.y, t: 0, dur: 0.72, kind: 'gold' },
          { sx: ePos.x + 8, sy: ePos.y - 6, tx: chestTarget.x + 14, ty: chestTarget.y, t: 0, dur: 0.82, kind: 'xp' },
        );
        this.idlePopups.push({
          x: ePos.x,
          y: ePos.y - 28,
          text: '+Gold · +XP',
          color: '#34D399',
          t: 0,
        });
        en.hp = en.maxHp;
        en.enterProgress = 0;
        const pool = enemyUnits;
        if (pool.length > 0) {
          en.def = pool[(idx + Math.floor(this.elapsedTotal)) % pool.length]!.def;
        }
      }
    });

    // Draw fighters sorted by Y
    const drawList: {
      def: UnitDef;
      team: 'player' | 'enemy';
      x: number;
      y: number;
      scale: number;
      flash: number;
      hpPct: number;
    }[] = [];

    playerUnits.forEach((p, idx) => {
      const c = getDioramaCoord('player', p.slot);
      drawList.push({
        def: p.def,
        team: 'player',
        x: c.x + (this.idleLunges[idx] ?? 0),
        y: c.y,
        scale: c.scale,
        flash: 0,
        hpPct: 1,
      });
    });

    for (const en of this.idleEnemies) {
      const c = getDioramaCoord('enemy', en.slot);
      const slideX = (1 - en.enterProgress) * (w * 0.28);
      drawList.push({
        def: en.def,
        team: 'enemy',
        x: c.x + slideX,
        y: c.y,
        scale: c.scale,
        flash: en.flash,
        hpPct: Math.max(0.08, en.hp / en.maxHp),
      });
    }

    drawList.sort((a, b) => a.y - b.y);
    for (const item of drawList) {
      this.drawSingleHero(ctx, item.def, item.team, item.x, item.y, item.scale, undefined, false);
      if (item.team === 'enemy') {
        const bw = 34;
        const bx = item.x - bw / 2;
        const by = item.y - 32 * item.scale;
        ctx.fillStyle = 'rgba(7,11,20,0.85)';
        ctx.fillRect(bx - 1, by - 1, bw + 2, 5);
        ctx.fillStyle = '#EF4444';
        ctx.fillRect(bx, by, bw * item.hpPct, 3);
        if (item.flash > 0.08) {
          ctx.beginPath();
          ctx.arc(item.x, item.y, 18 * item.scale, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${(item.flash * 0.55).toFixed(2)})`;
          ctx.fill();
        }
      }
    }

    // Draw bolts
    for (const b of this.idleBolts) {
      const u = Math.min(1, b.t / b.dur);
      const cx = b.x + (b.tx - b.x) * u;
      const cy = b.y + (b.ty - b.y) * u - Math.sin(u * Math.PI) * 14;
      const prevU = Math.max(0, u - 0.22);
      const px = b.x + (b.tx - b.x) * prevU;
      const py = b.y + (b.ty - b.y) * prevU - Math.sin(prevU * Math.PI) * 14;
      ctx.save();
      ctx.strokeStyle = b.color;
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(cx, cy);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFBEB';
      ctx.fill();
      ctx.restore();
    }

    // Draw slashes
    for (let i = this.idleSlashes.length - 1; i >= 0; i--) {
      const s = this.idleSlashes[i]!;
      s.t += dt;
      if (s.t >= s.dur) {
        this.idleSlashes.splice(i, 1);
        continue;
      }
      const p = s.t / s.dur;
      ctx.save();
      ctx.globalAlpha = 1 - p;
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 3.5 * (1 - p * 0.5);
      ctx.beginPath();
      ctx.arc(s.x, s.y, 14 + p * 18, -1.1, 1.1);
      ctx.stroke();
      ctx.restore();
    }

    // Draw coins & essence flying to AFK chest
    for (let i = this.idleCoins.length - 1; i >= 0; i--) {
      const c = this.idleCoins[i]!;
      c.t += dt;
      if (c.t >= c.dur) {
        this.idleCoins.splice(i, 1);
        continue;
      }
      const u = c.t / c.dur;
      const ease = 1 - (1 - u) * (1 - u);
      const cx = c.sx + (c.tx - c.sx) * ease;
      const cy = c.sy + (c.ty - c.sy) * ease - Math.sin(u * Math.PI) * 32;
      ctx.save();
      ctx.globalAlpha = u > 0.8 ? (1 - u) * 5 : 0.95;
      ctx.beginPath();
      ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = c.kind === 'gold' ? '#FBBF24' : '#38BDF8';
      ctx.fill();
      ctx.strokeStyle = '#FFFBEB';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
    }

    // Draw damage/loot popups
    for (let i = this.idlePopups.length - 1; i >= 0; i--) {
      const pop = this.idlePopups[i]!;
      pop.t += dt;
      if (pop.t >= 0.72) {
        this.idlePopups.splice(i, 1);
        continue;
      }
      const p = pop.t / 0.72;
      ctx.save();
      ctx.globalAlpha = 1 - p;
      ctx.font = '700 10.5px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#070B14';
      ctx.fillText(pop.text, pop.x + 1, pop.y - p * 18 + 1);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, pop.x, pop.y - p * 18);
      ctx.restore();
    }
  }

  render(sim: BattleSimulation, dtRealSec: number, speedScale = 1): void {
    this.elapsedTotal += dtRealSec * Math.max(0.1, speedScale);
    const unitByUid = new Map(sim.units.map((u) => [u.uid, u]));
    this.vfx.update(dtRealSec, speedScale, (uid) => {
      const u = unitByUid.get(uid);
      return u ? this.getUnitVec2(u) : undefined;
    });

    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    ctx.clearRect(0, 0, w, h);
    ctx.save();

    const shake = this.vfx.getCameraShakeOffset();
    if (shake.x !== 0 || shake.y !== 0) {
      ctx.translate(shake.x, shake.y);
    }

    this.drawBackdrop(ctx, w, h);
    renderVfxGroundLayer(ctx, this.vfx);

    // Draw fading ghost afterimages behind live heroes (Time Walk / Omnislash / PA Blink / Axe Leap)
    const baseSize = Math.max(48, Math.min(86, Math.min(w * 0.19, h * 0.25)));
    for (const ghost of this.vfx.afterimages) {
      const def = this.unitMap.get(ghost.unitId);
      if (!def) continue;
      const img = this.getHeroSprite(def);
      const alpha = Math.max(0, 1 - ghost.life / Math.max(0.01, ghost.maxLife)) * 0.46;
      const gSize = baseSize * 0.94;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(ghost.x, ghost.y - ghost.jumpY);
      if (ghost.tiltRad !== 0) ctx.rotate(ghost.tiltRad);
      ctx.scale(ghost.team === 'player' ? 1 : -1, 1);
      ctx.beginPath();
      ctx.arc(0, 0, gSize * 0.38, 0, Math.PI * 2);
      ctx.fillStyle = `${ghost.color}44`;
      ctx.fill();
      if (img && img.complete && img.naturalWidth > 0) {
        ctx.drawImage(img, -gSize / 2, -gSize / 2, gSize, gSize);
      }
      ctx.restore();
    }

    const placed = sim.units
      .map((unit) => {
        const def = this.unitMap.get(unit.unitId);
        if (!def) return null;
        const coord = this.getSlotCoord(unit.team, unit.slot, unit.isFrontline);
        const imp = this.vfx.getUnitImpulse(unit.uid);
        const pose = this.vfx.getUnitPose(unit.uid);

        let gx = coord.x + pose.offsetX;
        let gy = coord.y + pose.offsetY;
        if (!imp?.anim && unit.blinkTargetUid) {
          const bTarget = unitByUid.get(unit.blinkTargetUid);
          if (bTarget) {
            const bc = this.getSlotCoord(bTarget.team, bTarget.slot, bTarget.isFrontline);
            gx = bc.x + (unit.team === 'player' ? -24 : 24);
            gy = bc.y;
          }
        }
        return { unit, def, coord, pose, gx, gy };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null)
      .sort((a, b) => a.gy - b.gy);

    for (const item of placed) {
      this.drawSingleHero(
        ctx,
        item.def,
        item.unit.team,
        item.gx,
        item.gy,
        item.coord.scale,
        item.unit,
        true,
        item.pose,
      );
    }

    renderVfxForegroundLayer(ctx, this.vfx, w);
    ctx.restore();
  }
}
