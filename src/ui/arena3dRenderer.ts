import * as THREE from 'three';
import type { BattleSimulation } from '../engine/combat';
import { SKILL_VFX_PRESETS } from '../engine/vfxSystem';
import type { CombatEvent, CombatUnit, UnitDef } from '../types/game';
import { instantiateUnitModel } from './modelLoader';

interface Fighter3DEntry {
  unit: CombatUnit;
  def: UnitDef;
  group: THREE.Group;
  mixer: THREE.AnimationMixer | null;
  clips: Map<string, THREE.AnimationAction>;
  activeClipName: string;
  basePos: THREE.Vector3;
  lungeOffset: number;
  chargeTarget: THREE.Vector3 | null;
  chargeJump: number;
  chargeElapsed: number;
  chargeDuration: number;
  hudEl: HTMLElement;
  hpFill: HTMLElement;
  shieldFill: HTMLElement;
  enFill: HTMLElement;
  statusEl: HTMLElement;
  castEl: HTMLElement;
  castTimer: number;
}

interface Projectile3D {
  mesh: THREE.Mesh;
  from: THREE.Vector3;
  to: THREE.Vector3;
  arcHeight: number;
  progress: number;
}

interface Shockwave3D {
  mesh: THREE.Mesh;
  progress: number;
}

export class Arena3DRenderer {
  private container: HTMLElement;
  private unitMap: Map<string, UnitDef>;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private hudLayer: HTMLDivElement;
  private fxLayer: HTMLDivElement;
  private resizeObserver: ResizeObserver;
  private fighters = new Map<string, Fighter3DEntry>();
  private projectiles: Projectile3D[] = [];
  private shockwaves: Shockwave3D[] = [];
  private width = 760;
  private height = 428;
  private destroyed = false;
  private initEpoch = 0;

  constructor(container: HTMLElement, units: readonly UnitDef[]) {
    this.container = container;
    this.unitMap = new Map(units.map((u) => [u.id, u]));

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#070b14');
    this.scene.fog = new THREE.Fog('#070b14', 16, 30);

    const rect = container.getBoundingClientRect();
    this.width = Math.max(300, rect.width || 760);
    this.height = Math.max(170, rect.height || 428);

    this.camera = new THREE.PerspectiveCamera(40, this.width / this.height, 0.5, 60);
    this.camera.position.set(0, 8.6, 12.2);
    this.camera.lookAt(0, 0.9, 0);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(this.width, this.height);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.className = 'arena-webgl-canvas';

    this.hudLayer = document.createElement('div');
    this.hudLayer.className = 'arena-hud-layer';
    this.fxLayer = document.createElement('div');
    this.fxLayer.className = 'arena-fx-layer';

    this.container.append(this.renderer.domElement, this.hudLayer, this.fxLayer);

    this.buildArenaStage();

    this.resizeObserver = new ResizeObserver(() => this.syncSize());
    this.resizeObserver.observe(this.container);
    this.syncSize();
  }

  private buildArenaStage(): void {
    const hemi = new THREE.HemisphereLight('#c7d2fe', '#1e1b4b', 1.25);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#fde68a', 1.85);
    keyLight.position.set(4, 12, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 28;
    keyLight.shadow.camera.left = -9;
    keyLight.shadow.camera.right = 9;
    keyLight.shadow.camera.top = 7;
    keyLight.shadow.camera.bottom = -7;
    this.scene.add(keyLight);

    const radiantLight = new THREE.PointLight('#10b981', 3.5, 11);
    radiantLight.position.set(-5.5, 2.8, 0);
    const direLight = new THREE.PointLight('#f43f5e', 3.5, 11);
    direLight.position.set(5.5, 2.8, 0);
    this.scene.add(radiantLight, direLight);

    // Obsidian battle platform
    const deck = new THREE.Mesh(
      new THREE.BoxGeometry(15.5, 0.6, 8.8),
      new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.78, metalness: 0.25 }),
    );
    deck.position.y = -0.3;
    deck.receiveShadow = true;
    this.scene.add(deck);

    // Bronze arena trim border
    const border = new THREE.Mesh(
      new THREE.BoxGeometry(15.8, 0.22, 9.1),
      new THREE.MeshStandardMaterial({ color: '#78572a', roughness: 0.4, metalness: 0.7 }),
    );
    border.position.y = -0.46;
    this.scene.add(border);

    // Center river rune strip
    const river = new THREE.Mesh(
      new THREE.PlaneGeometry(1.15, 8.6),
      new THREE.MeshStandardMaterial({
        color: '#0284c7',
        emissive: '#38bdf8',
        emissiveIntensity: 0.55,
        roughness: 0.2,
      }),
    );
    river.rotation.x = -Math.PI / 2;
    river.position.y = 0.01;
    this.scene.add(river);
  }

  private syncSize(): void {
    const rect = this.container.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    this.width = rect.width;
    this.height = rect.height;
    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(this.width, this.height);
  }

  private getSlotWorldPosition(unit: CombatUnit): THREE.Vector3 {
    const sign = unit.team === 'player' ? -1 : 1;
    if (unit.isFrontline) {
      const x = sign * 2.45;
      const z = unit.slot === 0 ? -1.45 : 1.45;
      return new THREE.Vector3(x, 0, z);
    }
    const backIdx = Math.max(0, unit.slot - 2);
    const zSlots = [-2.55, 0.0, 2.55];
    return new THREE.Vector3(sign * 5.05, 0, zSlots[backIdx] ?? 0);
  }

  private clearStageUnits(): void {
    for (const entry of this.fighters.values()) {
      this.scene.remove(entry.group);
      entry.hudEl.remove();
    }
    this.fighters.clear();
    for (const p of this.projectiles) {
      p.mesh.geometry.dispose();
      (p.mesh.material as THREE.Material).dispose();
      this.scene.remove(p.mesh);
    }
    for (const s of this.shockwaves) {
      s.mesh.geometry.dispose();
      (s.mesh.material as THREE.Material).dispose();
      this.scene.remove(s.mesh);
    }
    this.projectiles = [];
    this.shockwaves = [];
    this.fxLayer.replaceChildren();
  }

  async syncRoster(sim: BattleSimulation): Promise<void> {
    this.initEpoch += 1;
    const epoch = this.initEpoch;
    this.clearStageUnits();

    const tasks = sim.units.map(async (unit) => {
      const def = this.unitMap.get(unit.unitId);
      if (!def) return;

      const basePos = this.getSlotWorldPosition(unit);
      const group = new THREE.Group();
      group.position.copy(basePos);

      // Pedestal ring
      const padColor = unit.team === 'player' ? '#10b981' : '#f43f5e';
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.55, 0.72, 24),
        new THREE.MeshBasicMaterial({ color: padColor, side: THREE.DoubleSide }),
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.02;
      group.add(ring);

      const hudEl = document.createElement('div');
      hudEl.className = `hud-unit-plate ${unit.team}`;

      const nameEl = document.createElement('div');
      nameEl.className = 'hud-unit-name';
      nameEl.textContent = unit.name;

      const barWrap = document.createElement('div');
      barWrap.className = 'hud-bars';
      const hpTrack = document.createElement('div');
      hpTrack.className = 'hud-hp-track';
      const hpFill = document.createElement('div');
      hpFill.className = 'hud-hp-fill';
      const shieldFill = document.createElement('div');
      shieldFill.className = 'hud-shield-fill';
      hpTrack.append(hpFill, shieldFill);

      const enTrack = document.createElement('div');
      enTrack.className = 'hud-en-track';
      const enFill = document.createElement('div');
      enFill.className = 'hud-en-fill';
      enTrack.appendChild(enFill);
      barWrap.append(hpTrack, enTrack);

      const statusEl = document.createElement('div');
      statusEl.className = 'hud-status-pill';
      const castEl = document.createElement('div');
      castEl.className = 'hud-cast-pill';

      hudEl.append(castEl, statusEl, barWrap, nameEl);

      const bundle = await instantiateUnitModel(def);
      if (this.destroyed || this.initEpoch !== epoch) {
        return;
      }

      const modelWrap = new THREE.Group();
      modelWrap.add(bundle.root);
      // Exported Blender models face +Z; rotate +PI/2 for player (+X) and -PI/2 for enemy (-X)
      modelWrap.rotation.y = unit.team === 'player' ? Math.PI / 2 : -Math.PI / 2;
      group.add(modelWrap);

      let mixer: THREE.AnimationMixer | null = null;
      const clips = new Map<string, THREE.AnimationAction>();
      if (bundle.animations.length > 0) {
        mixer = new THREE.AnimationMixer(bundle.root);
        for (const clip of bundle.animations) {
          const action = mixer.clipAction(clip);
          clips.set(clip.name, action);
        }
        const idle = clips.get('Idle');
        if (idle) idle.play();
      }

      this.scene.add(group);
      this.hudLayer.appendChild(hudEl);

      this.fighters.set(unit.uid, {
        unit,
        def,
        group,
        mixer,
        clips,
        activeClipName: 'Idle',
        basePos,
        lungeOffset: 0,
        chargeTarget: null,
        chargeJump: 0,
        chargeElapsed: 0,
        chargeDuration: 0.45,
        hudEl,
        hpFill,
        shieldFill,
        enFill,
        statusEl,
        castEl,
        castTimer: 0,
      });
    });

    await Promise.all(tasks);
  }

  private playClip(entry: Fighter3DEntry, clipName: 'Idle' | 'Attack' | 'Hit' | 'Victory'): void {
    if (!entry.mixer) return;
    const next = entry.clips.get(clipName);
    if (!next) return;

    const prev = entry.clips.get(entry.activeClipName);
    if (prev && prev !== next) {
      prev.fadeOut(0.12);
    }
    entry.activeClipName = clipName;
    next.reset();
    if (clipName === 'Attack' || clipName === 'Hit') {
      next.setLoop(THREE.LoopOnce, 1);
      next.clampWhenFinished = false;
      const onFinish = (ev: { action: THREE.AnimationAction }) => {
        if (ev.action === next) {
          entry.mixer?.removeEventListener('finished', onFinish);
          if (entry.unit.alive) {
            this.playClip(entry, 'Idle');
          }
        }
      };
      entry.mixer.addEventListener('finished', onFinish);
    } else {
      next.setLoop(THREE.LoopRepeat, Infinity);
    }
    next.fadeIn(0.1).play();
  }

  private spawnFloatingNumber(worldPos: THREE.Vector3, text: string, toneClass: string): void {
    const projected = worldPos.clone();
    projected.y += 1.95;
    projected.project(this.camera);
    const sx = ((projected.x + 1) * 0.5) * this.width;
    const sy = ((-projected.y + 1) * 0.5) * this.height;

    const el = document.createElement('div');
    el.className = `arena-float-num ${toneClass}`;
    el.textContent = text;
    el.style.left = `${Math.round(sx + (Math.random() - 0.5) * 18)}px`;
    el.style.top = `${Math.round(sy)}px`;
    this.fxLayer.appendChild(el);
    window.setTimeout(() => el.remove(), 820);
  }

  ingestEvents(events: readonly CombatEvent[], sim: BattleSimulation): void {
    const unitMap = new Map(sim.units.map((u) => [u.uid, u]));
    for (const ev of events) {
      const srcEntry = this.fighters.get(ev.sourceUid);
      const tgtEntry = ev.targetUid ? this.fighters.get(ev.targetUid) : undefined;
      const srcUnit = unitMap.get(ev.sourceUid);

      if (srcEntry) {
        if ((ev.kind === 'skill' || ev.kind === 'revive') && ev.label) {
          srcEntry.castEl.textContent = ev.label;
          srcEntry.castTimer = 1.15;
        }
        const preset = ev.vfxId ? SKILL_VFX_PRESETS[ev.vfxId] : undefined;
        const animKind =
          ev.kind === 'attack'
            ? srcUnit?.range === 'melee'
              ? 'melee_charge'
              : 'ranged_shoot'
            : (preset?.animKind ?? 'spell_channel');

        if (ev.kind === 'attack' || ev.kind === 'skill' || ev.kind === 'proc') {
          this.playClip(srcEntry, 'Attack');
          const isEngageAnim =
            animKind === 'melee_charge' ||
            animKind === 'leap_slam' ||
            animKind === 'blink_strike' ||
            animKind === 'spin_advance' ||
            animKind === 'omnislash_chain';
          if (isEngageAnim && tgtEntry && tgtEntry.unit.uid !== srcEntry.unit.uid) {
            const sign = srcEntry.unit.team === 'player' ? -1 : 1;
            srcEntry.chargeTarget = tgtEntry.basePos.clone().add(new THREE.Vector3(sign * 1.05, 0, 0));
            srcEntry.chargeJump = animKind === 'leap_slam' ? 1.55 : animKind === 'melee_charge' ? 0.45 : 0.3;
            srcEntry.chargeElapsed = 0;
            srcEntry.chargeDuration = animKind === 'leap_slam' ? 0.62 : 0.44;
          } else {
            srcEntry.lungeOffset = srcEntry.unit.team === 'player' ? 0.35 : -0.35;
          }
        }
      }

      if (tgtEntry) {
        const preset = ev.vfxId ? SKILL_VFX_PRESETS[ev.vfxId] : undefined;
        const isRangedProj =
          (ev.kind === 'attack' && srcUnit?.range === 'ranged') ||
          ((ev.kind === 'skill' || ev.kind === 'proc') &&
            (preset?.animKind === 'throw_cast' || preset?.animKind === 'beam_fire'));

        if (ev.kind === 'attack' || ev.kind === 'skill') {
          if (srcEntry && isRangedProj && ev.amount === undefined) {
            const proj = new THREE.Mesh(
              new THREE.SphereGeometry(ev.kind === 'skill' ? 0.18 : 0.12, 8, 8),
              new THREE.MeshBasicMaterial({ color: preset?.color ?? srcEntry.def.visual.glow }),
            );
            const from = srcEntry.basePos.clone().add(new THREE.Vector3(0, 1.15, 0));
            const to = tgtEntry.basePos.clone().add(new THREE.Vector3(0, 1.05, 0));
            proj.position.copy(from);
            this.scene.add(proj);
            this.projectiles.push({ mesh: proj, from, to, arcHeight: ev.kind === 'skill' ? 1.2 : 0.6, progress: 0 });
          } else if (ev.kind === 'attack' && srcEntry && srcUnit?.range === 'ranged') {
            const proj = new THREE.Mesh(
              new THREE.SphereGeometry(0.12, 8, 8),
              new THREE.MeshBasicMaterial({ color: srcEntry.def.visual.glow }),
            );
            const from = srcEntry.basePos.clone().add(new THREE.Vector3(0, 1.15, 0));
            const to = tgtEntry.basePos.clone().add(new THREE.Vector3(0, 1.05, 0));
            proj.position.copy(from);
            this.scene.add(proj);
            this.projectiles.push({ mesh: proj, from, to, arcHeight: 0.6, progress: 0 });
          }
          if (tgtEntry.unit.alive) {
            this.playClip(tgtEntry, 'Hit');
          }
        }

        if (ev.isAoe && srcEntry) {
          const ring = new THREE.Mesh(
            new THREE.RingGeometry(0.3, 0.52, 24),
            new THREE.MeshBasicMaterial({
              color: srcEntry.def.visual.glow,
              side: THREE.DoubleSide,
              transparent: true,
              opacity: 0.85,
            }),
          );
          ring.rotation.x = -Math.PI / 2;
          ring.position.copy(tgtEntry.basePos).add(new THREE.Vector3(0, 0.08, 0));
          this.scene.add(ring);
          this.shockwaves.push({ mesh: ring, progress: 0 });
        }

        if (
          ev.kind === 'heal' ||
          ev.kind === 'shield' ||
          ev.kind === 'stun' ||
          ev.kind === 'taunt' ||
          ev.kind === 'debuff' ||
          ev.kind === 'break' ||
          ev.kind === 'block' ||
          ev.kind === 'revive' ||
          ev.vfxId === 'multicast' ||
          ev.vfxId === 'rearm' ||
          (ev.amount && ev.amount > 0)
        ) {
          const text =
            ev.kind === 'heal'
              ? `+${ev.amount}`
              : ev.kind === 'shield'
                ? `SHIELD +${ev.amount}`
                : ev.kind === 'stun'
                  ? `${ev.label === 'CHRONO FREEZE' ? 'CHRONO' : 'STUN'} ${ev.amount?.toFixed(1) ?? ''}s`
                  : ev.kind === 'taunt'
                    ? 'TAUNT!'
                    : ev.kind === 'break'
                      ? 'SHIELD BREAK!'
                      : ev.kind === 'block'
                        ? 'BLOCK'
                        : ev.kind === 'debuff'
                          ? ev.debuffStat === 'defPct'
                            ? 'ARMOR BREAK'
                            : ev.debuffStat === 'spdPct'
                              ? 'SLOW'
                              : (ev.label ?? 'WEAKEN')
                          : ev.kind === 'revive'
                            ? `RESURRECT +${ev.amount}`
                            : ev.vfxId === 'multicast'
                              ? `MULTICAST x${ev.multicastCount ?? 2}!`
                              : ev.vfxId === 'rearm'
                                ? `REARM +${ev.amount ?? 38}`
                                : `-${ev.amount}${ev.isCrit ? ' CRIT!' : ''}`;
          const tone =
            ev.kind === 'heal' || ev.kind === 'revive'
              ? 'heal'
              : ev.kind === 'shield' || ev.kind === 'block' || ev.vfxId === 'rearm'
                ? 'shield'
                : ev.kind === 'stun' || ev.kind === 'taunt' || ev.kind === 'break' || ev.kind === 'debuff'
                  ? 'stun'
                  : ev.isCrit || ev.vfxId === 'multicast'
                    ? 'crit'
                    : 'dmg';
          this.spawnFloatingNumber(tgtEntry.group.position, text, tone);
        } else if (ev.kind === 'miss') {
          this.spawnFloatingNumber(tgtEntry.group.position, 'DODGE', 'miss');
        }
      }
    }

    if (sim.finished) {
      for (const entry of this.fighters.values()) {
        if (entry.unit.alive && entry.unit.team === sim.winner) {
          this.playClip(entry, 'Victory');
        }
      }
    }
  }

  render(sim: BattleSimulation, dtRealSec: number, speedScale = 1): void {
    if (this.destroyed) return;
    const dtScaled = dtRealSec * Math.max(0, speedScale);

    // Update curved projectiles + dispose finished GPU resources
    this.projectiles = this.projectiles.filter((p) => {
      p.progress = Math.min(1, p.progress + dtScaled * 4.5);
      p.mesh.position.lerpVectors(p.from, p.to, p.progress);
      p.mesh.position.y += Math.sin(p.progress * Math.PI) * p.arcHeight;
      if (p.progress >= 1) {
        p.mesh.geometry.dispose();
        (p.mesh.material as THREE.Material).dispose();
        this.scene.remove(p.mesh);
        return false;
      }
      return true;
    });

    // Update AoE shockwaves + dispose finished GPU resources
    this.shockwaves = this.shockwaves.filter((s) => {
      s.progress += dtScaled * 2.4;
      const scale = 1 + s.progress * 3.5;
      s.mesh.scale.set(scale, scale, 1);
      (s.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 1 - s.progress);
      if (s.progress >= 1) {
        s.mesh.geometry.dispose();
        (s.mesh.material as THREE.Material).dispose();
        this.scene.remove(s.mesh);
        return false;
      }
      return true;
    });

    // Update fighter rigs & project HUD plates
    const proj = new THREE.Vector3();
    for (const entry of this.fighters.values()) {
      const u = entry.unit;
      entry.lungeOffset *= Math.max(0, 1 - (dtScaled > 0 ? dtScaled : dtRealSec) * 10);
      if (entry.chargeTarget && dtScaled > 0) {
        entry.chargeElapsed += dtScaled;
        const p = Math.min(1, entry.chargeElapsed / Math.max(0.01, entry.chargeDuration));
        const reach = p < 0.45 ? p / 0.45 : p < 0.65 ? 1 : (1 - p) / 0.35;
        const pos = entry.basePos.clone().lerp(entry.chargeTarget, reach);
        const hop = p < 0.45 ? Math.sin((p / 0.45) * Math.PI) * entry.chargeJump : 0;
        entry.group.position.set(pos.x, pos.y + hop, pos.z);
        if (p >= 1) {
          entry.chargeTarget = null;
        }
      } else {
        entry.group.position.set(entry.basePos.x + entry.lungeOffset, entry.basePos.y, entry.basePos.z);
      }

      if (u.alive) {
        entry.group.visible = true;
        entry.group.scale.setScalar(1);
      } else {
        entry.group.scale.setScalar(0.55);
      }

      if (entry.mixer) {
        entry.mixer.update(dtScaled > 0 ? dtScaled : dtRealSec * 0.5);
      }

      if (!u.alive) {
        entry.hudEl.style.opacity = '0.28';
      } else {
        entry.hudEl.style.opacity = '1';
      }

      const hpPct = Math.max(0, Math.min(100, (u.hp / u.maxHp) * 100));
      const shPct = Math.max(0, Math.min(100, (u.shield / u.maxHp) * 100));
      const enPct = Math.max(0, Math.min(100, (u.energy / u.maxEnergy) * 100));
      entry.hpFill.style.width = `${hpPct.toFixed(1)}%`;
      entry.shieldFill.style.width = `${shPct.toFixed(1)}%`;
      entry.enFill.style.width = `${enPct.toFixed(1)}%`;

      if (u.alive && u.frozenRemainingSec > 0) {
        entry.statusEl.textContent = 'CHRONO';
        entry.statusEl.style.display = 'inline-block';
      } else if (u.alive && u.stunRemainingSec > 0) {
        entry.statusEl.textContent = 'STUN';
        entry.statusEl.style.display = 'inline-block';
      } else if (u.alive && u.tauntRemainingSec > 0) {
        entry.statusEl.textContent = 'TAUNT';
        entry.statusEl.style.display = 'inline-block';
      } else if (u.alive && u.debuffs.some((d) => d.stat === 'defPct' && d.amount < 0)) {
        entry.statusEl.textContent = 'BREAK';
        entry.statusEl.style.display = 'inline-block';
      } else if (u.alive && u.debuffs.some((d) => d.stat === 'spdPct' && d.amount < 0)) {
        entry.statusEl.textContent = 'SLOW';
        entry.statusEl.style.display = 'inline-block';
      } else {
        entry.statusEl.style.display = 'none';
      }

      if (entry.castTimer > 0) {
        entry.castTimer = Math.max(0, entry.castTimer - (dtScaled > 0 ? dtScaled : dtRealSec));
        entry.castEl.style.display = entry.castTimer > 0 ? 'inline-block' : 'none';
      } else {
        entry.castEl.style.display = 'none';
      }

      proj.copy(entry.group.position);
      proj.y += 2.08;
      proj.project(this.camera);
      const sx = ((proj.x + 1) * 0.5) * this.width;
      const sy = ((-proj.y + 1) * 0.5) * this.height;
      entry.hudEl.style.transform = `translate3d(${Math.round(sx)}px, ${Math.round(sy)}px, 0) translate(-50%, -100%)`;
    }

    this.renderer.render(this.scene, this.camera);
  }

  destroy(): void {
    this.destroyed = true;
    this.resizeObserver.disconnect();
    this.clearStageUnits();
    this.renderer.dispose();
    this.renderer.domElement.remove();
    this.hudLayer.remove();
    this.fxLayer.remove();
  }
}
