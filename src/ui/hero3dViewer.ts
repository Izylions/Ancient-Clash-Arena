import * as THREE from 'three';
import type { CustomUnitAssets, UnitDef } from '../types/game';
import { instantiateUnitModel } from './modelLoader';
import { createPortraitContainer } from './unitVisuals';

export function mountHero3dViewer(
  container: HTMLElement,
  unit: UnitDef,
  customAssets?: CustomUnitAssets,
): () => void {
  container.replaceChildren();
  const stage = document.createElement('div');
  stage.className = 'hero-3d-stage';
  container.appendChild(stage);

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    container.replaceChildren(createPortraitContainer(unit, customAssets, 'lg'));
    return () => {};
  }

  const width = Math.max(200, stage.clientWidth || 240);
  const height = Math.max(200, stage.clientHeight || 220);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 30);
  camera.position.set(0, 1.45, 3.65);
  camera.lookAt(0, 0.92, 0);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = true;
  stage.appendChild(renderer.domElement);

  const hemi = new THREE.HemisphereLight('#e0e7ff', '#1e1b4b', 1.3);
  const key = new THREE.DirectionalLight('#fde68a', 2.0);
  key.position.set(2.5, 4.2, 3.2);
  const rim = new THREE.PointLight(unit.visual.glow, 4.0, 9);
  rim.position.set(-2.0, 2.2, -1.8);
  scene.add(hemi, key, rim);

  // Obsidian pedestal
  const ped = new THREE.Mesh(
    new THREE.CylinderGeometry(0.75, 0.88, 0.14, 24),
    new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.4, metalness: 0.7 }),
  );
  ped.position.y = -0.07;
  const trimRing = new THREE.Mesh(
    new THREE.RingGeometry(0.68, 0.77, 28),
    new THREE.MeshBasicMaterial({ color: unit.visual.glow, side: THREE.DoubleSide }),
  );
  trimRing.rotation.x = -Math.PI / 2;
  trimRing.position.y = 0.005;
  scene.add(ped, trimRing);

  const modelPivot = new THREE.Group();
  scene.add(modelPivot);

  let mixer: THREE.AnimationMixer | null = null;
  const clips = new Map<string, THREE.AnimationAction>();
  let activeClipName = 'Idle';
  let destroyed = false;
  let rafId = 0;
  let dragging = false;
  let lastX = 0;
  let autoSpin = true;

  const playClip = (name: 'Idle' | 'Attack' | 'Victory') => {
    if (!mixer) return;
    const next = clips.get(name);
    if (!next) return;
    const prev = clips.get(activeClipName);
    if (prev && prev !== next) prev.fadeOut(0.15);
    activeClipName = name;
    next.reset();
    if (name === 'Attack') {
      next.setLoop(THREE.LoopOnce, 1);
      const onDone = (ev: { action: THREE.AnimationAction }) => {
        if (ev.action === next) {
          mixer?.removeEventListener('finished', onDone);
          playClip('Idle');
        }
      };
      mixer.addEventListener('finished', onDone);
    } else {
      next.setLoop(THREE.LoopRepeat, Infinity);
    }
    next.fadeIn(0.1).play();
  };

  // Animation control pills
  const controls = document.createElement('div');
  controls.className = 'hero-3d-controls';
  (['Idle', 'Attack', 'Victory'] as const).forEach((clipName) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-sm';
    btn.textContent = clipName;
    btn.addEventListener('click', () => playClip(clipName));
    controls.appendChild(btn);
  });
  container.appendChild(controls);

  const onPointerUp = () => {
    dragging = false;
  };
  stage.addEventListener('pointerdown', (e) => {
    dragging = true;
    autoSpin = false;
    lastX = e.clientX;
  });
  window.addEventListener('pointerup', onPointerUp);
  stage.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    modelPivot.rotation.y += dx * 0.015;
  });

  instantiateUnitModel(unit).then((bundle) => {
    if (destroyed) return;
    modelPivot.add(bundle.root);
    if (bundle.animations.length > 0) {
      mixer = new THREE.AnimationMixer(bundle.root);
      for (const c of bundle.animations) {
        clips.set(c.name, mixer.clipAction(c));
      }
      playClip('Idle');
    }
  });

  const resizeObserver = new ResizeObserver(() => {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (w <= 0 || h <= 0) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
  resizeObserver.observe(stage);

  let prevMs = performance.now();
  const loop = (now: number) => {
    if (destroyed) return;
    const dt = Math.min(0.08, (now - prevMs) / 1000);
    prevMs = now;
    if (autoSpin) {
      modelPivot.rotation.y += dt * 0.45;
    }
    if (mixer) mixer.update(dt);
    renderer.render(scene, camera);
    rafId = window.requestAnimationFrame(loop);
  };
  rafId = window.requestAnimationFrame(loop);

  return () => {
    destroyed = true;
    window.cancelAnimationFrame(rafId);
    window.removeEventListener('pointerup', onPointerUp);
    resizeObserver.disconnect();
    renderer.dispose();
  };
}
