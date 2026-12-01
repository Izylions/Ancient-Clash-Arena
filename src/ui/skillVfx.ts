export interface Vec2 {
  x: number;
  y: number;
}

interface ActiveVfx {
  vfxId: string;
  src: Vec2;
  targets: Vec2[];
  elapsed: number;
  duration: number;
  team: 'player' | 'enemy';
  label?: string;
  multicastCount?: number;
}

export class SkillVfxManager {
  private active: ActiveVfx[] = [];

  reset(): void {
    this.active = [];
  }

  trigger(
    vfxId: string,
    src: Vec2,
    targets: Vec2[],
    durationSec: number,
    team: 'player' | 'enemy',
    label?: string,
    multicastCount?: number,
  ): void {
    this.active.push({
      vfxId,
      src: { ...src },
      targets: targets.map((t) => ({ ...t })),
      elapsed: 0,
      duration: Math.max(0.45, durationSec),
      team,
      label,
      multicastCount,
    });
  }

  update(dtSec: number): void {
    for (const fx of this.active) {
      fx.elapsed += dtSec;
    }
    this.active = this.active.filter((fx) => fx.elapsed < fx.duration);
  }

  renderUnderLayer(ctx: CanvasRenderingContext2D, w: number, h: number): void {
    for (const fx of this.active) {
      const p = Math.min(1, fx.elapsed / fx.duration);
      const fade = p > 0.8 ? (1 - p) / 0.2 : Math.min(1, p * 5);

      if (fx.vfxId === 'chronosphere') {
        const cx = fx.team === 'player' ? w * 0.69 : w * 0.31;
        const cy = h * 0.54;
        const rad = Math.min(w, h) * 0.34;
        ctx.save();
        const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, rad);
        grad.addColorStop(0, `rgba(124, 58, 237, ${(0.28 * fade).toFixed(3)})`);
        grad.addColorStop(0.75, `rgba(91, 33, 182, ${(0.36 * fade).toFixed(3)})`);
        grad.addColorStop(1, `rgba(192, 132, 252, ${(0.55 * fade).toFixed(3)})`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (fx.vfxId === 'arena_of_blood') {
        const cx = fx.team === 'player' ? w * 0.67 : w * 0.33;
        const cy = h * 0.55;
        const rx = w * 0.24;
        const ry = h * 0.26;
        ctx.save();
        ctx.globalAlpha = 0.72 * fade;
        ctx.strokeStyle = '#F59E0B';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(185, 28, 28, 0.22)';
        ctx.fill();
        ctx.restore();
      } else if (fx.vfxId === 'black_hole' || fx.vfxId === 'reverse_polarity' || fx.vfxId === 'midnight_pulse') {
        const cx = fx.targets[0]?.x ?? (fx.team === 'player' ? w * 0.68 : w * 0.32);
        const cy = fx.targets.reduce((s, t) => s + t.y, 0) / Math.max(1, fx.targets.length);
        const rad = Math.min(w, h) * 0.28;
        ctx.save();
        const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
        grad.addColorStop(0, `rgba(2, 6, 23, ${(0.9 * fade).toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(109, 40, 217, ${(0.48 * fade).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(109, 40, 217, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (fx.vfxId === 'healing_ward' || fx.vfxId === 'guardian_angel') {
        ctx.save();
        ctx.globalAlpha = 0.4 * fade;
        for (const t of fx.targets) {
          ctx.beginPath();
          ctx.ellipse(t.x, t.y + 18, 28, 10, 0, 0, Math.PI * 2);
          ctx.fillStyle = fx.vfxId === 'healing_ward' ? '#10B981' : '#FBBF24';
          ctx.fill();
        }
        ctx.restore();
      } else if (fx.vfxId === 'macropyre' || fx.vfxId === 'ice_path') {
        const laneY = fx.targets[0]?.y ?? fx.src.y;
        ctx.save();
        ctx.globalAlpha = 0.55 * fade;
        const g = ctx.createLinearGradient(fx.src.x, laneY, w - fx.src.x, laneY);
        g.addColorStop(0, fx.vfxId === 'macropyre' ? '#F97316' : '#38BDF8');
        g.addColorStop(1, fx.vfxId === 'macropyre' ? '#DC2626' : '#E0F2FE');
        ctx.fillStyle = g;
        ctx.fillRect(Math.min(fx.src.x, w * 0.5), laneY - 22, Math.abs(w * 0.85 - fx.src.x), 44);
        ctx.restore();
      }
    }
  }

  renderOverLayer(ctx: CanvasRenderingContext2D, w: number, h: number): void {
    for (const fx of this.active) {
      const p = Math.min(1, fx.elapsed / fx.duration);
      const fade = p > 0.78 ? (1 - p) / 0.22 : Math.min(1, p * 6);
      const tgt = fx.targets[0] ?? { x: fx.team === 'player' ? w * 0.68 : w * 0.32, y: fx.src.y };

      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, fade));

      switch (fx.vfxId) {
        case 'chronosphere': {
          const cx = fx.team === 'player' ? w * 0.69 : w * 0.31;
          const cy = h * 0.54;
          const rad = Math.min(w, h) * 0.34;
          ctx.strokeStyle = '#E9D5FF';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.stroke();

          // Clockwork tick marks + rotating golden hands
          for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * (rad - 8), cy + Math.sin(ang) * (rad - 8));
            ctx.lineTo(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad);
            ctx.strokeStyle = '#FDE68A';
            ctx.lineWidth = i % 3 === 0 ? 3 : 1.5;
            ctx.stroke();
          }
          const hAng = fx.elapsed * 0.8 - Math.PI / 2;
          const mAng = fx.elapsed * 3.4 - Math.PI / 2;
          ctx.strokeStyle = '#FDE047';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(hAng) * (rad * 0.48), cy + Math.sin(hAng) * (rad * 0.48));
          ctx.stroke();
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(mAng) * (rad * 0.78), cy + Math.sin(mAng) * (rad * 0.78));
          ctx.stroke();
          break;
        }

        case 'berserkers_call': {
          for (let i = 0; i < 2; i++) {
            const r = 18 + ((p + i * 0.35) % 1) * 76;
            ctx.beginPath();
            ctx.arc(fx.src.x, fx.src.y, r, 0, Math.PI * 2);
            ctx.strokeStyle = i === 0 ? '#EF4444' : '#FDE047';
            ctx.lineWidth = 3.5;
            ctx.stroke();
          }
          ctx.strokeStyle = '#FB7185';
          ctx.lineWidth = 2.2;
          ctx.setLineDash([6, 4]);
          for (const t of fx.targets) {
            ctx.beginPath();
            ctx.moveTo(fx.src.x, fx.src.y);
            ctx.lineTo(t.x, t.y);
            ctx.stroke();
          }
          ctx.setLineDash([]);
          break;
        }

        case 'counter_helix':
        case 'blade_fury': {
          const isGold = fx.vfxId === 'blade_fury';
          const spinAng = fx.elapsed * (isGold ? 20 : 18);
          const rad = isGold ? 46 : 44;
          for (let k = 0; k < 2; k++) {
            ctx.beginPath();
            ctx.arc(
              fx.src.x,
              fx.src.y,
              rad - k * 8,
              spinAng + k * Math.PI,
              spinAng + k * Math.PI + Math.PI * 1.15,
            );
            ctx.strokeStyle = isGold ? '#FBBF24' : '#EF4444';
            ctx.lineWidth = 6 - k * 2;
            ctx.lineCap = 'round';
            ctx.stroke();
          }
          break;
        }

        case 'culling_blade': {
          const strikeY = tgt.y - (1 - Math.min(1, p * 3)) * 110;
          ctx.strokeStyle = '#DC2626';
          ctx.lineWidth = 9;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(tgt.x - 18, strikeY - 54);
          ctx.lineTo(tgt.x + 12, tgt.y + 8);
          ctx.stroke();
          ctx.strokeStyle = '#FEF08A';
          ctx.lineWidth = 3;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(tgt.x, tgt.y, 12 + p * 38, 0, Math.PI * 2);
          ctx.strokeStyle = '#EF4444';
          ctx.lineWidth = 3;
          ctx.stroke();
          break;
        }

        case 'omnislash': {
          const pts = [fx.src, ...fx.targets];
          ctx.strokeStyle = '#FEF08A';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          pts.forEach((pt, idx) => {
            if (idx === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          });
          ctx.stroke();
          for (const t of fx.targets) {
            ctx.strokeStyle = '#F59E0B';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(t.x - 24, t.y - 22);
            ctx.lineTo(t.x + 24, t.y + 22);
            ctx.moveTo(t.x + 24, t.y - 22);
            ctx.lineTo(t.x - 24, t.y + 22);
            ctx.stroke();
          }
          break;
        }

        case 'laguna_blade': {
          const midX = (fx.src.x + tgt.x) / 2;
          const midY = (fx.src.y + tgt.y) / 2 - 22;
          const qX = (midX + tgt.x) / 2 + Math.sin(fx.elapsed * 45) * 14;
          const qY = (midY + tgt.y) / 2 + Math.cos(fx.elapsed * 45) * 12;
          ctx.strokeStyle = '#F97316';
          ctx.lineWidth = 7;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(fx.src.x, fx.src.y - 10);
          ctx.lineTo(midX, midY);
          ctx.lineTo(qX, qY);
          ctx.lineTo(tgt.x, tgt.y);
          ctx.stroke();
          ctx.strokeStyle = '#FFFBEB';
          ctx.lineWidth = 2.6;
          ctx.stroke();
          break;
        }

        case 'crystal_nova':
        case 'freezing_field':
        case 'frostbite':
        case 'ice_path': {
          for (const t of fx.targets) {
            ctx.strokeStyle = '#BAE6FD';
            ctx.lineWidth = 2.6;
            const r = 18 + p * 26;
            for (let k = 0; k < 6; k++) {
              const a = (k / 6) * Math.PI * 2 + p * 1.4;
              ctx.beginPath();
              ctx.moveTo(t.x, t.y);
              ctx.lineTo(t.x + Math.cos(a) * r, t.y + Math.sin(a) * r);
              ctx.stroke();
            }
          }
          break;
        }

        case 'ravage': {
          for (const t of fx.targets) {
            const tentacleH = Math.sin(Math.min(1, p * 1.4) * Math.PI) * 56;
            ctx.fillStyle = '#0D9488';
            ctx.strokeStyle = '#5EEAD4';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(t.x - 10, t.y + 18);
            ctx.quadraticCurveTo(t.x - 14, t.y - tentacleH, t.x + 2, t.y - tentacleH - 6);
            ctx.quadraticCurveTo(t.x + 12, t.y - tentacleH * 0.5, t.x + 10, t.y + 18);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }
          break;
        }

        case 'black_hole':
        case 'reverse_polarity': {
          const cx = tgt.x;
          const cy = fx.targets.reduce((s, t) => s + t.y, 0) / Math.max(1, fx.targets.length);
          for (let i = 0; i < 6; i++) {
            const a = fx.elapsed * 6 + (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.arc(cx, cy, 18 + i * 7, a, a + 1.4);
            ctx.strokeStyle = i % 2 === 0 ? '#DDD6FE' : '#F59E0B';
            ctx.lineWidth = 2.4;
            ctx.stroke();
          }
          break;
        }

        case 'assassinate': {
          ctx.strokeStyle = '#EF4444';
          ctx.lineWidth = 2;
          ctx.setLineDash([5, 4]);
          ctx.beginPath();
          ctx.moveTo(fx.src.x, fx.src.y - 8);
          ctx.lineTo(tgt.x, tgt.y);
          ctx.stroke();
          ctx.setLineDash([]);
          const r = 22 - p * 8;
          ctx.beginPath();
          ctx.arc(tgt.x, tgt.y, Math.max(10, r), 0, Math.PI * 2);
          ctx.stroke();
          break;
        }

        case 'phantom_strike':
        case 'coup_de_grace': {
          ctx.strokeStyle = '#14B8A6';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(fx.src.x, fx.src.y);
          ctx.lineTo(tgt.x, tgt.y);
          ctx.stroke();
          ctx.strokeStyle = '#F43F5E';
          ctx.lineWidth = 4.5;
          ctx.beginPath();
          ctx.moveTo(tgt.x - 26, tgt.y - 26);
          ctx.lineTo(tgt.x + 26, tgt.y + 26);
          ctx.moveTo(tgt.x + 26, tgt.y - 26);
          ctx.lineTo(tgt.x - 26, tgt.y + 26);
          ctx.stroke();
          break;
        }

        case 'chaos_meteor':
        case 'sun_strike':
        case 'emp':
        case 'tornado': {
          for (const t of fx.targets) {
            if (fx.vfxId === 'sun_strike') {
              ctx.fillStyle = 'rgba(253, 224, 71, 0.55)';
              ctx.fillRect(t.x - 12, 0, 24, t.y + 12);
            } else if (fx.vfxId === 'chaos_meteor') {
              const mx = t.x - 50 * (1 - p);
              const my = t.y - 90 * (1 - p);
              ctx.beginPath();
              ctx.arc(mx, my, 16, 0, Math.PI * 2);
              ctx.fillStyle = '#F97316';
              ctx.fill();
            } else {
              ctx.beginPath();
              ctx.arc(t.x, t.y, 12 + p * 30, 0, Math.PI * 2);
              ctx.strokeStyle = fx.vfxId === 'emp' ? '#E879F9' : '#BAE6FD';
              ctx.lineWidth = 2.5;
              ctx.stroke();
            }
          }
          break;
        }

        case 'reapers_scythe': {
          const drop = Math.min(1, p * 2.4);
          const sy = tgt.y - 68 * (1 - drop);
          ctx.strokeStyle = '#34D399';
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.moveTo(tgt.x + 26, sy - 42);
          ctx.lineTo(tgt.x + 10, sy + 24);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(tgt.x + 26, sy - 42);
          ctx.quadraticCurveTo(tgt.x - 26, sy - 54, tgt.x - 32, sy - 10);
          ctx.stroke();
          break;
        }

        case 'reincarnation': {
          const r = 16 + p * 68;
          ctx.beginPath();
          ctx.arc(fx.src.x, fx.src.y, r, 0, Math.PI * 2);
          ctx.strokeStyle = '#34D399';
          ctx.lineWidth = 4;
          ctx.stroke();
          break;
        }

        case 'multicast': {
          ctx.font = '800 18px Cinzel, serif';
          ctx.textAlign = 'center';
          ctx.fillStyle = '#FDE047';
          ctx.strokeStyle = '#7C2D12';
          ctx.lineWidth = 3;
          const label = `MULTICAST x${fx.multicastCount ?? 2}!`;
          ctx.strokeText(label, fx.src.x, fx.src.y - 46 - p * 18);
          ctx.fillText(label, fx.src.x, fx.src.y - 46 - p * 18);
          break;
        }

        case 'arena_of_blood': {
          const cx = fx.team === 'player' ? w * 0.67 : w * 0.33;
          const cy = h * 0.55;
          const rx = w * 0.24;
          const ry = h * 0.26;
          for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2 + fx.elapsed * 0.5;
            const sx = cx + Math.cos(ang) * rx;
            const sy = cy + Math.sin(ang) * ry;
            ctx.beginPath();
            ctx.moveTo(sx, sy + 8);
            ctx.lineTo(sx, sy - 18);
            ctx.strokeStyle = '#F59E0B';
            ctx.lineWidth = 3;
            ctx.stroke();
          }
          break;
        }

        case 'spear_of_mars':
        case 'laser_beam':
        case 'heat_seeking_missile': {
          for (const t of fx.targets) {
            ctx.strokeStyle =
              fx.vfxId === 'laser_beam' ? '#38BDF8' : fx.vfxId === 'spear_of_mars' ? '#FBBF24' : '#FB7185';
            ctx.lineWidth = fx.vfxId === 'laser_beam' ? 5 : 3.5;
            ctx.beginPath();
            ctx.moveTo(fx.src.x, fx.src.y - 6);
            ctx.lineTo(t.x, t.y);
            ctx.stroke();
          }
          break;
        }

        case 'shallow_grave':
        case 'borrowed_time':
        case 'guardian_angel':
        case 'healing_ward': {
          const color =
            fx.vfxId === 'shallow_grave'
              ? '#F472B6'
              : fx.vfxId === 'borrowed_time'
                ? '#5EEAD4'
                : fx.vfxId === 'healing_ward'
                  ? '#34D399'
                  : '#FDE047';
          for (const t of fx.targets) {
            ctx.beginPath();
            ctx.arc(t.x, t.y, 26 + Math.sin(p * Math.PI) * 8, 0, Math.PI * 2);
            ctx.strokeStyle = color;
            ctx.lineWidth = 3;
            ctx.stroke();
          }
          break;
        }

        default: {
          for (const t of fx.targets) {
            ctx.beginPath();
            ctx.arc(t.x, t.y, 12 + p * 28, 0, Math.PI * 2);
            ctx.strokeStyle = fx.team === 'player' ? '#34D399' : '#FB7185';
            ctx.lineWidth = 2.6;
            ctx.stroke();
          }
          break;
        }
      }

      ctx.restore();
    }
  }
}
