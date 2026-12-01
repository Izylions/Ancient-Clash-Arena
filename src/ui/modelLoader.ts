import * as THREE from 'three';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import type { UnitDef } from '../types/game';

export interface LoadedModelBundle {
  root: THREE.Object3D;
  animations: THREE.AnimationClip[];
  fromGlb: boolean;
}

const loader = new GLTFLoader();
const gltfCache = new Map<string, Promise<GLTF | null>>();

export function getUnitModelUrl(unit: UnitDef): string {
  return unit.visual.modelUrl && unit.visual.modelUrl.trim().length > 0
    ? unit.visual.modelUrl
    : `./assets/models/${unit.id}.glb`;
}

export function loadGltfTemplate(url: string): Promise<GLTF | null> {
  const cached = gltfCache.get(url);
  if (cached) return cached;

  const promise = new Promise<GLTF | null>((resolve) => {
    loader.load(
      url,
      (gltf) => resolve(gltf),
      undefined,
      () => resolve(null),
    );
  });
  gltfCache.set(url, promise);
  return promise;
}

/**
 * Clean articulated Three.js fallback rig when a .glb cannot be loaded offline/headless.
 */
export function createProceduralFallbackRig(unit: UnitDef): THREE.Group {
  const group = new THREE.Group();
  const primaryMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(unit.visual.primary),
    roughness: 0.45,
    metalness: 0.35,
  });
  const secondaryMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(unit.visual.secondary),
    roughness: 0.55,
    metalness: 0.25,
  });
  const glowMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(unit.visual.glow),
    emissive: new THREE.Color(unit.visual.glow),
    emissiveIntensity: 0.85,
  });

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.72, 0.34), primaryMat);
  torso.position.y = 1.05;
  torso.castShadow = true;

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), secondaryMat);
  head.position.y = 1.62;
  head.castShadow = true;

  const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.08, 0.65, 8), secondaryMat);
  legL.position.set(-0.15, 0.34, 0);
  const legR = legL.clone();
  legR.position.x = 0.15;

  const weapon = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.95, 0.12), glowMat);
  weapon.position.set(0.42, 1.08, 0.22);
  weapon.rotation.x = 0.55;

  group.add(torso, head, legL, legR, weapon);
  return group;
}

export async function instantiateUnitModel(unit: UnitDef): Promise<LoadedModelBundle> {
  const url = getUnitModelUrl(unit);
  const gltf = await loadGltfTemplate(url);
  if (gltf && gltf.scene) {
    const cloned = cloneSkinned(gltf.scene);
    cloned.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });
    return {
      root: cloned,
      animations: gltf.animations ?? [],
      fromGlb: true,
    };
  }
  return {
    root: createProceduralFallbackRig(unit),
    animations: [],
    fromGlb: false,
  };
}
