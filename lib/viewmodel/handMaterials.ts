// ============================================================================
// lib/viewmodel/handMaterials.ts
// Realistic PBR materials for first-person human hands: skin (pores, veins,
// undertone variation, sheen), fingernails (glossy keratin), woven tactical
// fingerless glove, wrist wrap, and dark detective jacket sleeve.
// ============================================================================

import * as THREE from 'three';
import { createGlovePBR, createSkinPBR } from '@/lib/utils/proceduralTextures';

export function createHandMaterials() {
  const skinPBR = createSkinPBR(256);
  const glovePBR = createGlovePBR(256);

  const skin = new THREE.MeshPhysicalMaterial({
    map: skinPBR.map,
    normalMap: skinPBR.normalMap,
    normalScale: new THREE.Vector2(0.55, 0.55),
    roughnessMap: skinPBR.roughnessMap,
    roughness: 0.62,
    metalness: 0,
    sheen: 0.32,
    sheenColor: new THREE.Color('#b86852'),
    sheenRoughness: 0.68,
    clearcoat: 0.08,
    clearcoatRoughness: 0.55,
  });

  const nail = new THREE.MeshPhysicalMaterial({
    color: '#e6c8b8',
    roughness: 0.24,
    metalness: 0,
    clearcoat: 0.65,
    clearcoatRoughness: 0.2,
  });

  const glove = new THREE.MeshPhysicalMaterial({
    map: glovePBR.map,
    normalMap: glovePBR.normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughnessMap: glovePBR.roughnessMap,
    roughness: 0.86,
    metalness: 0.04,
    sheen: 0.25,
    sheenColor: new THREE.Color('#34363d'),
    sheenRoughness: 0.78,
  });

  const wristWrap = new THREE.MeshPhysicalMaterial({
    map: glovePBR.map,
    normalMap: glovePBR.normalMap,
    normalScale: new THREE.Vector2(0.7, 0.7),
    color: '#1b1b20',
    roughness: 0.9,
    metalness: 0,
    sheen: 0.18,
  });

  const sleeve = new THREE.MeshPhysicalMaterial({
    color: '#1d2128',
    roughness: 0.92,
    metalness: 0,
    sheen: 0.35,
    sheenColor: new THREE.Color('#323a46'),
    sheenRoughness: 0.85,
  });

  return { skin, nail, glove, wristWrap, sleeve };
}
