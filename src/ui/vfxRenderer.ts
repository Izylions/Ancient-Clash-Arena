import {
  evalProjectileAngle,
  evalProjectilePos,
  type VfxBeam,
  type VfxGroundZone,
  type VfxProjectile,
  type VfxSlashArc,
  type VfxSystem,
} from '../engine/vfxSystem';
import type { CombatUnit } from '../types/game';

function drawRoundedStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  rot: number,
): void {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = rot + (i * Math.PI) / 4;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function drawGroundZone(ctx: CanvasRenderingContext2D, z: VfxGroundZone, elapsed: number): void {
  if (z.delaySec && z.delaySec > 0) return;
  const p = Math.min(1, z.elapsed / Math.max(0.01, z.duration));
  const fade = p > 0.78 ? (1 - p) / 0.22 : Math.min(1, p * 6);
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, fade));

  if (z.kind === 'chronosphere') {
    const grad = ctx.createRadialGradient(z.x, z.y, 10, z.x, z.y, z.rx);
    grad.addColorStop(0, 'rgba(109, 40, 217, 0.22)');
    grad.addColorStop(0.76, 'rgba(91, 33, 182, 0.36)');
    grad.addColorStop(1, 'rgba(192, 132, 252, 0.65)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(z.x, z.y, z.rx, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#E9D5FF';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(z.x + Math.cos(a) * (z.rx - 9), z.y + Math.sin(a) * (z.rx - 9));
      ctx.lineTo(z.x + Math.cos(a) * z.rx, z.y + Math.sin(a) * z.rx);
      ctx.strokeStyle = '#FDE68A';
      ctx.lineWidth = i % 3 === 0 ? 3.2 : 1.6;
      ctx.stroke();
    }
    const hAng = elapsed * 0.9 - Math.PI / 2;
    const mAng = elapsed * 3.6 - Math.PI / 2;
    ctx.strokeStyle = '#FDE047';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(z.x, z.y);
    ctx.lineTo(z.x + Math.cos(hAng) * (z.rx * 0.48), z.y + Math.sin(hAng) * (z.rx * 0.48));
    ctx.stroke();
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(z.x, z.y);
    ctx.lineTo(z.x + Math.cos(mAng) * (z.rx * 0.78), z.y + Math.sin(mAng) * (z.rx * 0.78));
    ctx.stroke();
  } else if (z.kind === 'black_hole') {
    const grad = ctx.createRadialGradient(z.x, z.y, 6, z.x, z.y, z.rx);
    grad.addColorStop(0, 'rgba(2, 6, 23, 0.94)');
    grad.addColorStop(0.55, 'rgba(109, 40, 217, 0.52)');
    grad.addColorStop(1, 'rgba(109, 40, 217, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(z.x, z.y, z.rx, z.ry, 0, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 6; i++) {
      const a = elapsed * 6.5 + (i * Math.PI) / 3;
      ctx.beginPath();
      ctx.ellipse(z.x, z.y, 16 + i * 11, 10 + i * 7, 0, a, a + 1.5);
      ctx.strokeStyle = i % 2 === 0 ? '#DDD6FE' : '#F59E0B';
      ctx.lineWidth = 2.4;
      ctx.stroke();
    }
  } else if (z.kind === 'arena_of_blood') {
    const grad = ctx.createRadialGradient(z.x, z.y, 12, z.x, z.y, z.rx);
    grad.addColorStop(0, 'rgba(127, 29, 29, 0.14)');
    grad.addColorStop(0.85, 'rgba(185, 28, 28, 0.36)');
    grad.addColorStop(1, 'rgba(245, 158, 11, 0.75)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(z.x, z.y, z.rx, z.ry, 0, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2 + elapsed * 0.4;
      const sx = z.x + Math.cos(ang) * z.rx;
      const sy = z.y + Math.sin(ang) * z.ry;
      ctx.fillStyle = '#B45309';
      ctx.strokeStyle = '#FDE68A';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(sx, sy, 8, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Spear thrusting inward toward arena center
      const inDx = (z.x - sx) * 0.24;
      const inDy = (z.y - sy) * 0.24;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + inDx, sy + inDy);
      ctx.strokeStyle = '#FDE047';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  } else if (z.kind === 'ravage_fissure') {
    for (const t of z.targets) {
      const rise = Math.sin(Math.min(1, p * 1.35) * Math.PI) * 58;
      ctx.fillStyle = '#0F766E';
      ctx.strokeStyle = '#5EEAD4';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(t.x - 11, t.y + 18);
      ctx.quadraticCurveTo(t.x - 15, t.y - rise, t.x + 2, t.y - rise - 7);
      ctx.quadraticCurveTo(t.x + 12, t.y - rise * 0.5, t.x + 10, t.y + 18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  } else if (z.kind === 'frost_nova' || z.kind === 'ice_path') {
    const pts = z.targets.length > 0 ? z.targets : [{ x: z.x, y: z.y }];
    for (const t of pts) {
      const grad = ctx.createRadialGradient(t.x, t.y, 4, t.x, t.y, 40);
      grad.addColorStop(0, 'rgba(186, 230, 253, 0.58)');
      grad.addColorStop(1, 'rgba(2, 132, 199, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(t.x, t.y + 6, 38, 18, 0, 0, Math.PI * 2);
      ctx.fill();

      for (let k = 0; k < 5; k++) {
        const ox = (k - 2) * 11;
        const hSpk = 16 + (k % 2) * 10;
        ctx.fillStyle = k % 2 === 0 ? '#7DD3FC' : '#E0F2FE';
        ctx.beginPath();
        ctx.moveTo(t.x + ox - 5, t.y + 8);
        ctx.lineTo(t.x + ox, t.y + 8 - hSpk * Math.min(1, p * 4));
        ctx.lineTo(t.x + ox + 5, t.y + 8);
        ctx.closePath();
        ctx.fill();
      }
    }
  } else if (z.kind === 'dual_breath') {
    const dir = z.team === 'player' ? 1 : -1;
    const pts = z.targets.length > 0 ? z.targets : [{ x: z.x, y: z.y }];
    for (const t of pts) {
      // Frost mist wave on upper half
      const frost = ctx.createRadialGradient(t.x - dir * 10, t.y - 6, 4, t.x, t.y - 4, 42);
      frost.addColorStop(0, 'rgba(224, 242, 254, 0.72)');
      frost.addColorStop(0.55, 'rgba(14, 165, 233, 0.42)');
      frost.addColorStop(1, 'rgba(14, 165, 233, 0)');
      ctx.fillStyle = frost;
      ctx.beginPath();
      ctx.ellipse(t.x, t.y - 6, 40, 16, -dir * 0.15, 0, Math.PI * 2);
      ctx.fill();

      // Scorching fire cone on lower half
      const fire = ctx.createRadialGradient(t.x, t.y + 8, 4, t.x, t.y + 8, 42);
      fire.addColorStop(0, 'rgba(254, 240, 138, 0.72)');
      fire.addColorStop(0.55, 'rgba(249, 115, 22, 0.48)');
      fire.addColorStop(1, 'rgba(185, 28, 28, 0)');
      ctx.fillStyle = fire;
      ctx.beginPath();
      ctx.ellipse(t.x, t.y + 8, 42, 16, dir * 0.12, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (z.kind === 'flame_ring' || z.kind === 'macropyre') {
    const pts = z.targets.length > 0 ? z.targets : [{ x: z.x, y: z.y }];
    for (const t of pts) {
      const grad = ctx.createRadialGradient(t.x, t.y + 8, 4, t.x, t.y + 8, 46);
      grad.addColorStop(0, 'rgba(253, 224, 71, 0.72)');
      grad.addColorStop(0.55, 'rgba(234, 88, 12, 0.48)');
      grad.addColorStop(1, 'rgba(185, 28, 28, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(t.x, t.y + 10, 44, 19, 0, 0, Math.PI * 2);
      ctx.fill();

      if (z.kind === 'macropyre') {
        for (let k = -2; k <= 2; k++) {
          const flH = 12 + Math.sin(elapsed * 14 + k * 2) * 5;
          ctx.fillStyle = k % 2 === 0 ? '#FEF08A' : '#F97316';
          ctx.beginPath();
          ctx.moveTo(t.x + k * 11 - 4, t.y + 12);
          ctx.lineTo(t.x + k * 11, t.y + 12 - flH);
          ctx.lineTo(t.x + k * 11 + 4, t.y + 12);
          ctx.closePath();
          ctx.fill();
        }
      }
    }
  } else if (z.kind === 'tornado') {
    const pts = z.targets.length > 0 ? z.targets : [{ x: z.x, y: z.y }];
    for (const t of pts) {
      for (let ring = 0; ring < 5; ring++) {
        const yOff = 14 - ring * 14;
        const rad = 10 + ring * 5.5;
        const wobble = Math.sin(elapsed * 16 + ring * 1.4) * 5;
        ctx.beginPath();
        ctx.ellipse(t.x + wobble, t.y + yOff, rad, rad * 0.36, 0, 0, Math.PI * 2);
        ctx.strokeStyle = ring % 2 === 0 ? '#A855F7' : '#E2E8F0';
        ctx.lineWidth = 2.6;
        ctx.stroke();
      }
    }
  } else if (z.kind === 'shrapnel_rain') {
    const pts = z.targets.length > 0 ? z.targets : [{ x: z.x, y: z.y }];
    for (const t of pts) {
      const grad = ctx.createRadialGradient(t.x, t.y + 8, 4, t.x, t.y + 8, 38);
      grad.addColorStop(0, 'rgba(245, 158, 11, 0.36)');
      grad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(t.x, t.y + 8, 36, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FDBA74';
      ctx.lineWidth = 2;
      for (let s = 0; s < 4; s++) {
        const sx = t.x + ((s - 1.5) * 14);
        const drop = ((elapsed * 110 + s * 22) % 44);
        ctx.beginPath();
        ctx.moveTo(sx + 6, t.y - 36 + drop);
        ctx.lineTo(sx, t.y - 26 + drop);
        ctx.stroke();
      }
    }
  } else if (z.kind === 'guardian_sanctuary') {
    const pts = z.targets.length > 0 ? z.targets : [{ x: z.x, y: z.y }];
    for (const t of pts) {
      const grad = ctx.createRadialGradient(t.x, t.y, 4, t.x, t.y, 34);
      grad.addColorStop(0, 'rgba(254, 243, 199, 0.5)');
      grad.addColorStop(0.75, 'rgba(251, 191, 36, 0.25)');
      grad.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(t.x, t.y, 32, 0, Math.PI * 2);
      ctx.fill();
      // Symmetrical angelic wing arcs
      ctx.strokeStyle = '#FEF3C7';
      ctx.lineWidth = 2.4;
      for (const sgn of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(t.x + sgn * 10, t.y - 10, 20, sgn === 1 ? -0.9 : Math.PI - 0.5, sgn === 1 ? 0.5 : Math.PI + 0.9);
        ctx.stroke();
      }
    }
  } else if (z.kind === 'shallow_grave_halo' || z.kind === 'aphotic_dome') {
    const isShield = z.kind === 'aphotic_dome';
    const r = isShield ? 30 : 28;
    const grad = ctx.createRadialGradient(z.x, z.y, 4, z.x, z.y, r);
    grad.addColorStop(0, isShield ? 'rgba(14, 116, 144, 0.24)' : 'rgba(245, 208, 254, 0.28)');
    grad.addColorStop(0.8, isShield ? 'rgba(196, 181, 253, 0.42)' : 'rgba(236, 72, 153, 0.46)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(z.x, z.y, r, 0, Math.PI * 2);
    ctx.fill();
    for (let ring = 0; ring < 2; ring++) {
      ctx.beginPath();
      ctx.ellipse(z.x, z.y, r, r * 0.42, (ring === 0 ? 0.45 : -0.45) + elapsed * (ring === 0 ? 2 : -2), 0, Math.PI * 2);
      ctx.strokeStyle = ring === 0 ? z.accent : z.color;
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }
  } else if (z.kind === 'death_ward_totem' || z.kind === 'healing_ward_totem') {
    const isHeal = z.kind === 'healing_ward_totem';
    const bob = Math.sin(elapsed * 7) * 3;
    ctx.fillStyle = isHeal ? '#059669' : '#581C87';
    ctx.strokeStyle = z.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(z.x - 8, z.y - 26 + bob, 16, 30, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = z.accent;
    ctx.beginPath();
    ctx.arc(z.x, z.y - 16 + bob, 4.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (z.kind === 'rearm_gears') {
    const rot = elapsed * 5.5;
    ctx.strokeStyle = z.accent;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(z.x, z.y, 26, rot, rot + Math.PI * 1.45);
    ctx.stroke();
    ctx.strokeStyle = z.color;
    ctx.beginPath();
    ctx.arc(z.x, z.y, 32, -rot, -rot + Math.PI * 1.2);
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = rot + (i * Math.PI) / 3;
      ctx.fillStyle = '#93C5FD';
      ctx.fillRect(z.x + Math.cos(a) * 26 - 2, z.y + Math.sin(a) * 26 - 2, 4, 4);
    }
  } else if (z.kind === 'retaliate_thorns') {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + p * 0.4;
      ctx.strokeStyle = i % 2 === 0 ? z.color : z.accent;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(z.x + Math.cos(a) * 14, z.y + Math.sin(a) * 14);
      ctx.lineTo(z.x + Math.cos(a) * (28 + p * 14), z.y + Math.sin(a) * (24 + p * 12));
      ctx.stroke();
    }
  } else if (z.kind === 'resurrect_nova') {
    const exp = 0.35 + p * 0.85;
    const rx = z.rx * exp;
    const ry = z.ry * exp;
    const grad = ctx.createRadialGradient(z.x, z.y, 6, z.x, z.y, rx);
    grad.addColorStop(0, 'rgba(103, 232, 249, 0.5)');
    grad.addColorStop(0.7, 'rgba(16, 185, 129, 0.32)');
    grad.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(z.x, z.y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      ctx.strokeStyle = '#67E8F9';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(z.x + Math.cos(a) * 8, z.y + Math.sin(a) * 5);
      ctx.lineTo(z.x + Math.cos(a) * rx * 0.72, z.y + Math.sin(a) * ry * 0.72);
      ctx.stroke();
    }
  } else if (z.kind === 'gust_wave' || z.kind === 'stampede_rush' || z.kind === 'march_lane') {
    const dir = z.team === 'player' ? 1 : -1;
    for (let lane = -2; lane <= 2; lane++) {
      const ly = z.y + lane * 18;
      const lx = z.x + dir * (p - 0.5) * 80;
      const g = ctx.createLinearGradient(lx - dir * 32, ly, lx + dir * 32, ly);
      g.addColorStop(0, 'rgba(255,255,255,0)');
      g.addColorStop(0.5, z.accent);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.strokeStyle = g;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(lx - dir * 28, ly);
      ctx.quadraticCurveTo(lx, ly - 8, lx + dir * 28, ly);
      ctx.stroke();
    }
  } else {
    // Layered glowing rune wave (shockwave / emp_ring / healing_aura / death_pulse / time_dilation / malefice_crush / heartstopper_pulse / eclipse_moon)
    const exp = 0.4 + p * 0.85;
    const rx = z.rx * exp;
    const ry = z.ry * exp;
    const grad = ctx.createRadialGradient(z.x, z.y, 4, z.x, z.y, rx);
    grad.addColorStop(0, 'rgba(255,255,255,0)');
    grad.addColorStop(0.68, `${z.color}48`);
    grad.addColorStop(0.92, `${z.accent}88`);
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(z.x, z.y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();

    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 + elapsed * 3;
      const dx = z.x + Math.cos(a) * rx * 0.78;
      const dy = z.y + Math.sin(a) * ry * 0.78;
      ctx.beginPath();
      ctx.arc(dx, dy, 2.8, 0, Math.PI * 2);
      ctx.fillStyle = z.accent;
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawProjectile(ctx: CanvasRenderingContext2D, p: VfxProjectile): void {
  if (p.delaySec && p.delaySec > 0) return;
  const pos = evalProjectilePos(p);
  const ang = evalProjectileAngle(p);

  if (p.trail.length > 1) {
    for (let i = 1; i < p.trail.length; i++) {
      const prev = p.trail[i - 1]!;
      const cur = p.trail[i]!;
      const ratio = i / p.trail.length;
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(cur.x, cur.y);
      ctx.strokeStyle = p.glow;
      ctx.globalAlpha = ratio * 0.76;
      ctx.lineWidth = Math.max(1.2, p.radius * ratio * 1.15);
      ctx.lineCap = 'round';
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  ctx.save();
  ctx.translate(pos.x, pos.y);
  if (p.kind === 'glaive' || p.kind === 'boulder' || p.kind === 'cask' || p.kind === 'fire_flask' || p.kind === 'meteor') {
    ctx.rotate(p.elapsed * 18);
  } else {
    ctx.rotate(ang);
  }

  switch (p.kind) {
    case 'arrow':
    case 'frost_arrow':
    case 'spear':
    case 'poison_dart': {
      const len = p.kind === 'spear' ? 18 : p.kind === 'poison_dart' ? 11 : 13;
      ctx.strokeStyle = p.glow;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-len, 0);
      ctx.lineTo(len * 0.6, 0);
      ctx.stroke();
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(len, 0);
      ctx.lineTo(len * 0.25, -4.5);
      ctx.lineTo(len * 0.4, 0);
      ctx.lineTo(len * 0.25, 4.5);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'tracer_round': {
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(-18, 0);
      ctx.lineTo(12, 0);
      ctx.stroke();
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(9, 0, 5, 2.5, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'ice_shard':
    case 'dagger': {
      ctx.fillStyle = p.color;
      ctx.strokeStyle = p.glow;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(11, 0);
      ctx.lineTo(0, -4.2);
      ctx.lineTo(-10, 0);
      ctx.lineTo(0, 4.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'fireball':
    case 'fire_flask':
    case 'meteor': {
      const rScale = p.kind === 'meteor' ? 1.55 : 1.35;
      const g = ctx.createRadialGradient(0, 0, 1, 0, 0, p.radius * rScale * 1.3);
      g.addColorStop(0, '#FFFFFF');
      g.addColorStop(0.45, '#FDE047');
      g.addColorStop(1, p.color);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, p.radius * rScale, 0, Math.PI * 2);
      ctx.fill();
      if (p.kind === 'meteor') {
        ctx.fillStyle = '#451A03';
        ctx.beginPath();
        ctx.arc(-2, -1, p.radius * 0.52, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'missile': {
      ctx.fillStyle = '#F97316';
      ctx.beginPath();
      ctx.moveTo(-12, 0);
      ctx.lineTo(-5, -3.5);
      ctx.lineTo(-5, 3.5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#E2E8F0';
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(9, 0);
      ctx.lineTo(-5, -4);
      ctx.lineTo(-5, 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'clockwork_bot': {
      ctx.fillStyle = '#E2E8F0';
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(-6, -5, 12, 10, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#F97316';
      ctx.beginPath();
      ctx.arc(2, 0, 2.3, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'glaive': {
      ctx.fillStyle = p.glow;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, p.radius + 1, 0.2, Math.PI * 1.55);
      ctx.quadraticCurveTo(2, -2, Math.cos(0.2) * (p.radius + 1), Math.sin(0.2) * (p.radius + 1));
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'boulder': {
      ctx.fillStyle = '#64748B';
      ctx.strokeStyle = p.glow;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(8, -2);
      ctx.lineTo(3, -8);
      ctx.lineTo(-6, -5);
      ctx.lineTo(-8, 4);
      ctx.lineTo(2, 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'water_wave':
    case 'shockwave_crest': {
      ctx.strokeStyle = p.glow;
      ctx.fillStyle = p.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, p.radius * 1.4, -Math.PI * 0.5, Math.PI * 0.5);
      ctx.quadraticCurveTo(2, 0, 0, -p.radius * 1.4);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'void_orb':
    case 'elemental_orb':
    case 'mist_coil': {
      ctx.fillStyle = p.kind === 'void_orb' ? '#090D16' : '#FFFFFF';
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'skull':
    case 'cask': {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = p.glow;
      ctx.beginPath();
      ctx.arc(-2, -1, 2.2, 0, Math.PI * 2);
      ctx.arc(2.5, -1, 2.2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    default: {
      const g = ctx.createRadialGradient(0, 0, 1, 0, 0, p.radius * 1.5);
      g.addColorStop(0, '#FFFFFF');
      g.addColorStop(0.5, p.glow);
      g.addColorStop(1, p.color);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.radius * 1.4, p.radius * 0.78, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
  }
  ctx.restore();
}

function drawSlashArc(ctx: CanvasRenderingContext2D, s: VfxSlashArc): void {
  if (s.delaySec && s.delaySec > 0) return;
  const p = Math.min(1, s.elapsed / Math.max(0.01, s.duration));
  const alpha = 1 - p * p;
  ctx.save();
  ctx.translate(s.x, s.y);
  ctx.globalAlpha = alpha;

  if (s.kind === 'spin_helix' || s.kind === 'blade_fury') {
    const spin = s.elapsed * 20;
    for (let k = 0; k < 2; k++) {
      ctx.beginPath();
      ctx.arc(0, 0, s.radius - k * 9, spin + k * Math.PI, spin + k * Math.PI + Math.PI * 1.2);
      ctx.strokeStyle = k === 0 ? s.color : s.glow;
      ctx.lineWidth = 6 - k * 2;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
  } else if (s.kind === 'x_crit' || s.kind === 'twin_blades') {
    const r = s.radius * (0.72 + p * 0.38);
    ctx.strokeStyle = s.kind === 'x_crit' ? '#F43F5E' : s.color;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-r, -r * 0.85);
    ctx.lineTo(r, r * 0.85);
    ctx.moveTo(r, -r * 0.85);
    ctx.lineTo(-r, r * 0.85);
    ctx.stroke();
    ctx.strokeStyle = s.glow;
    ctx.lineWidth = 2;
    ctx.stroke();
  } else if (s.kind === 'claw') {
    ctx.scale(s.facing, 1);
    for (let c = -1; c <= 1; c++) {
      ctx.strokeStyle = c === 0 ? s.glow : s.color;
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, c * 8, s.radius * 0.85, -0.7, 0.7);
      ctx.stroke();
    }
  } else if (s.kind === 'spear_thrust') {
    ctx.scale(s.facing, 1);
    const stretch = s.radius * (0.9 + p * 0.6);
    ctx.strokeStyle = s.color;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-stretch * 0.7, 0);
    ctx.lineTo(stretch * 0.8, 0);
    ctx.stroke();
    ctx.strokeStyle = s.glow;
    ctx.lineWidth = 2.4;
    ctx.stroke();
  } else if (s.kind === 'hammer_slam' || s.kind === 'stone_fist') {
    const r = s.radius * (0.55 + p * 0.65);
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      ctx.strokeStyle = k % 2 === 0 ? s.glow : s.color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r * 0.3, Math.sin(a) * r * 0.3);
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      ctx.stroke();
    }
  } else {
    ctx.scale(s.facing, 1);
    const startA = -Math.PI * 0.65 + p * 0.5;
    const endA = Math.PI * 0.55 + p * 0.35;
    ctx.beginPath();
    ctx.arc(0, 0, s.radius, startA, endA);
    ctx.arc(4, 0, s.radius * 0.68, endA, startA, true);
    ctx.closePath();
    const g = ctx.createRadialGradient(0, 0, s.radius * 0.55, 0, 0, s.radius);
    g.addColorStop(0, `${s.color}55`);
    g.addColorStop(1, s.glow);
    ctx.fillStyle = g;
    ctx.fill();
  }
  ctx.restore();
}

function drawBeam(ctx: CanvasRenderingContext2D, b: VfxBeam): void {
  if (b.delaySec && b.delaySec > 0) return;
  const p = Math.min(1, b.elapsed / Math.max(0.01, b.duration));
  const fade = p > 0.7 ? (1 - p) / 0.3 : 1;
  ctx.save();
  ctx.globalAlpha = fade;

  if (
    b.kind === 'sun_strike_pillar' ||
    b.kind === 'lucent_beam' ||
    b.kind === 'purification_pillar' ||
    b.kind === 'reincarnation_pillar'
  ) {
    const curW = b.width * (1.2 - p * 0.45);
    const grad = ctx.createLinearGradient(b.to.x - curW, 0, b.to.x + curW, 0);
    grad.addColorStop(0, `${b.color}00`);
    grad.addColorStop(0.5, b.coreColor);
    grad.addColorStop(1, `${b.color}00`);
    ctx.fillStyle = grad;
    ctx.fillRect(b.to.x - curW, b.from.y, curW * 2, b.to.y - b.from.y);
  } else if (b.kind === 'laguna_lightning' || b.kind === 'shadow_wave_chain') {
    const mx = (b.from.x + b.to.x) * 0.5 + Math.sin(b.seed + b.elapsed * 42) * 16;
    const my = (b.from.y + b.to.y) * 0.5 - 18 + Math.cos(b.seed + b.elapsed * 38) * 12;
    ctx.strokeStyle = b.color;
    ctx.lineWidth = b.width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(b.from.x, b.from.y);
    ctx.lineTo(mx, my);
    ctx.lineTo(b.to.x, b.to.y);
    ctx.stroke();
    ctx.strokeStyle = b.coreColor;
    ctx.lineWidth = Math.max(1.8, b.width * 0.42);
    ctx.stroke();
  } else {
    ctx.strokeStyle = b.color;
    ctx.lineWidth = b.width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(b.from.x, b.from.y);
    ctx.lineTo(b.to.x, b.to.y);
    ctx.stroke();
    ctx.strokeStyle = b.coreColor;
    ctx.lineWidth = Math.max(1.5, b.width * 0.45);
    ctx.stroke();
  }
  ctx.restore();
}

export function renderVfxGroundLayer(
  ctx: CanvasRenderingContext2D,
  vfx: VfxSystem,
): void {
  for (const z of vfx.zones) {
    drawGroundZone(ctx, z, vfx.elapsedTotal);
  }

  for (const tw of vfx.taunts) {
    const p = Math.min(1, tw.elapsed / Math.max(0.01, tw.duration));
    const fade = p > 0.75 ? (1 - p) / 0.25 : 1;
    ctx.save();
    ctx.globalAlpha = 0.78 * fade;

    const grad = ctx.createLinearGradient(tw.from.x, tw.from.y, tw.to.x, tw.to.y);
    grad.addColorStop(0, 'rgba(239, 68, 68, 0.75)');
    grad.addColorStop(0.5, 'rgba(251, 113, 133, 0.35)');
    grad.addColorStop(1, 'rgba(253, 224, 71, 0.85)');

    ctx.strokeStyle = grad;
    ctx.lineWidth = 3;
    ctx.beginPath();
    const ctrlX = (tw.from.x + tw.to.x) * 0.5;
    const ctrlY = (tw.from.y + tw.to.y) * 0.5 - 24;
    ctx.moveTo(tw.from.x, tw.from.y);
    ctx.quadraticCurveTo(ctrlX, ctrlY, tw.to.x, tw.to.y);
    ctx.stroke();

    const flow = (tw.elapsed * 2.2) % 1;
    const inv = 1 - flow;
    const px = inv * inv * tw.to.x + 2 * inv * flow * ctrlX + flow * flow * tw.from.x;
    const py = inv * inv * tw.to.y + 2 * inv * flow * ctrlY + flow * flow * tw.from.y;
    ctx.fillStyle = '#FCA5A5';
    ctx.beginPath();
    ctx.arc(px, py, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export function renderUnitCcStatus(
  ctx: CanvasRenderingContext2D,
  unit: CombatUnit,
  x: number,
  y: number,
  size: number,
  elapsed: number,
): void {
  if (!unit.alive) return;

  // Shield hexagonal energy shell
  if (unit.shield > 0) {
    ctx.save();
    const pulse = 1 + Math.sin(elapsed * 5) * 0.04;
    const r = size * 0.44 * pulse;
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.88)';
    ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + elapsed * 0.5;
      const hx = x + Math.cos(a) * r;
      const hy = y + Math.sin(a) * r * 0.88;
      if (i === 0) ctx.moveTo(hx, hy);
      else ctx.lineTo(hx, hy);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Chronosphere / Ice Freeze crystal prism
  if (unit.frozenRemainingSec > 0) {
    ctx.save();
    const r = size * 0.42;
    ctx.fillStyle = 'rgba(139, 92, 246, 0.34)';
    ctx.strokeStyle = '#E9D5FF';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.lineTo(x + r * 0.85, y - r * 0.25);
    ctx.lineTo(x + r * 0.65, y + r * 0.8);
    ctx.lineTo(x - r * 0.65, y + r * 0.8);
    ctx.lineTo(x - r * 0.85, y - r * 0.25);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Orbiting Stun Stars
  if (unit.stunRemainingSec > 0 && unit.frozenRemainingSec <= 0) {
    ctx.save();
    const headY = y - size * 0.56 - 14;
    for (let i = 0; i < 3; i++) {
      const a = elapsed * 5 + (i * Math.PI * 2) / 3;
      const sx = x + Math.cos(a) * 16;
      const sy = headY + Math.sin(a) * 4.5;
      drawRoundedStar(ctx, sx, sy, 5, 2, elapsed * 4);
      ctx.fillStyle = '#FDE047';
      ctx.fill();
    }
    ctx.restore();
  }

  // Taunt Aggro Lock-on Crest
  if (unit.tauntRemainingSec > 0) {
    ctx.save();
    const crestY = y - size * 0.56 - 16;
    const pulse = 6 + Math.sin(elapsed * 8) * 1.5;
    ctx.fillStyle = 'rgba(244, 63, 94, 0.9)';
    ctx.strokeStyle = '#FEF08A';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x, crestY - pulse);
    ctx.lineTo(x + pulse * 0.75, crestY);
    ctx.lineTo(x, crestY + pulse);
    ctx.lineTo(x - pulse * 0.75, crestY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Slow / Root frost ground ring & cyan chevron (left shoulder)
  if (unit.debuffs.some((d) => d.stat === 'spdPct' && d.amount < 0)) {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x, y + size * 0.4, size * 0.36, size * 0.11, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.85)';
    ctx.lineWidth = 2;
    ctx.stroke();

    const lx = x - size * 0.34;
    const ly = y - size * 0.28;
    ctx.fillStyle = 'rgba(14, 165, 233, 0.9)';
    ctx.beginPath();
    ctx.moveTo(lx - 5, ly - 3);
    ctx.lineTo(lx + 5, ly - 3);
    ctx.lineTo(lx, ly + 5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Armor Break Cracked Shield Emblem (right shoulder)
  if (unit.debuffs.some((d) => d.stat === 'defPct' && d.amount < 0)) {
    ctx.save();
    const bx = x + size * 0.34;
    const by = y - size * 0.28;
    ctx.fillStyle = 'rgba(244, 63, 94, 0.88)';
    ctx.beginPath();
    ctx.moveTo(bx - 5, by - 6);
    ctx.lineTo(bx + 5, by - 6);
    ctx.lineTo(bx + 4, by + 2);
    ctx.lineTo(bx, by + 6);
    ctx.lineTo(bx - 4, by + 2);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#FFF1F2';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(bx - 2, by - 5);
    ctx.lineTo(bx + 2, by + 3);
    ctx.stroke();
    ctx.restore();
  }

  // Weaken ATK debuff chevron
  if (unit.debuffs.some((d) => d.stat === 'atkPct' && d.amount < 0)) {
    ctx.save();
    const wx = x - size * 0.34;
    const wy = y - size * 0.1;
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(wx - 4, wy - 2);
    ctx.lineTo(wx, wy + 3);
    ctx.lineTo(wx + 4, wy - 2);
    ctx.stroke();
    ctx.restore();
  }

  // Active Buff upward gold chevron
  if (unit.buffs.length > 0) {
    ctx.save();
    const ux = x + size * 0.34;
    const uy = y - size * 0.08 - Math.sin(elapsed * 5) * 2;
    ctx.strokeStyle = '#FDE047';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(ux - 4, uy + 2);
    ctx.lineTo(ux, uy - 3);
    ctx.lineTo(ux + 4, uy + 2);
    ctx.stroke();
    ctx.restore();
  }
}

export function renderVfxForegroundLayer(
  ctx: CanvasRenderingContext2D,
  vfx: VfxSystem,
  canvasWidth = 440,
): void {
  for (const b of vfx.beams) {
    drawBeam(ctx, b);
  }
  for (const s of vfx.slashes) {
    drawSlashArc(ctx, s);
  }
  for (const p of vfx.projectiles) {
    drawProjectile(ctx, p);
  }

  for (const pt of vfx.particles) {
    const ratio = Math.max(0, 1 - pt.life / Math.max(0.01, pt.maxLife));
    ctx.save();
    ctx.globalAlpha = ratio;
    ctx.translate(pt.x, pt.y);
    ctx.rotate(pt.rotation);
    if (pt.shape === 'shard' || pt.shape === 'ice') {
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.moveTo(pt.size * 1.4, 0);
      ctx.lineTo(-pt.size * 0.8, -pt.size * 0.8);
      ctx.lineTo(-pt.size * 0.5, pt.size * 0.9);
      ctx.closePath();
      ctx.fill();
    } else if (pt.shape === 'mote') {
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(0, 0, pt.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(0, 0, pt.size * 0.45, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, pt.size * 1.5, pt.size * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Viewport-clamped tabular-nums Floating Combat Numbers & Callouts
  for (const f of vfx.floaters) {
    const p = f.life / Math.max(0.01, f.maxLife);
    const alpha = p > 0.72 ? Math.max(0, (1 - p) / 0.28) : 1;
    const bounce = p < 0.16 ? 0.8 + (p / 0.16) * 0.35 : 1.0;
    const rise = f.life * 34;
    const fx = Math.max(36, Math.min(canvasWidth - 36, f.x));
    const fy = Math.max(18, f.y - rise);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(fx, fy);
    ctx.scale(f.scale * bounce, f.scale * bounce);
    ctx.font =
      f.kind === 'crit' || f.kind === 'break' || f.kind === 'resurrect' || f.kind === 'multicast'
        ? '900 13px "JetBrains Mono", Inter, monospace'
        : '800 11.5px "JetBrains Mono", Inter, monospace';
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#04070E';
    ctx.lineWidth = 3.2;
    ctx.strokeText(f.text, 0, 0);
    ctx.fillStyle = f.color;
    ctx.fillText(f.text, 0, 0);
    ctx.restore();
  }
}
