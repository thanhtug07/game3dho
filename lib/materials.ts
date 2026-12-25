// ============================================================================
// lib/materials.ts
// 8 preset MeshPhysicalMaterial (tương đương Principled BSDF của Blender).
// ============================================================================

import * as THREE from 'three';

export function createPhysicalMaterials() {
  return {
    woodLim: new THREE.MeshPhysicalMaterial({
      color: '#3a2416',
      roughness: 0.65,
      metalness: 0,
      clearcoat: 0.3,
      clearcoatRoughness: 0.4,
      envMapIntensity: 0.6,
    }),
    brickBatTrang: new THREE.MeshPhysicalMaterial({
      color: '#6b3a2a',
      roughness: 0.85,
      metalness: 0,
      clearcoat: 0.1,
      clearcoatRoughness: 0.8,
      envMapIntensity: 0.4,
    }),
    plasterOld: new THREE.MeshPhysicalMaterial({
      color: '#c9b896',
      roughness: 0.92,
      metalness: 0,
      envMapIntensity: 0.3,
    }),
    roofTile: new THREE.MeshPhysicalMaterial({
      color: '#4a2b24',
      roughness: 0.8,
      metalness: 0,
      clearcoat: 0.15,
      clearcoatRoughness: 0.6,
      envMapIntensity: 0.5,
    }),
    water: new THREE.MeshPhysicalMaterial({
      color: '#0a0a0f',
      roughness: 0.05,
      metalness: 0,
      transmission: 0.9,
      thickness: 2,
      ior: 1.33,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.2,
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: '#c0c8d0',
      roughness: 0.05,
      metalness: 0,
      transmission: 0.95,
      thickness: 0.5,
      ior: 1.5,
      envMapIntensity: 1.0,
    }),
    fabric: new THREE.MeshPhysicalMaterial({
      color: '#b69b67',
      roughness: 0.9,
      metalness: 0,
      sheen: 0.5,
      sheenColor: new THREE.Color('#a0a090'),
      sheenRoughness: 0.8,
      envMapIntensity: 0.3,
    }),
    moss: new THREE.MeshPhysicalMaterial({
      color: '#3a5a2a',
      roughness: 0.95,
      metalness: 0,
      sheen: 0.3,
      sheenColor: new THREE.Color('#6a8a4a'),
      sheenRoughness: 0.9,
      envMapIntensity: 0.2,
    }),
  };
}
