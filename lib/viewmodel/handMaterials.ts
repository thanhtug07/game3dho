// ============================================================================
// lib/viewmodel/handMaterials.ts
// Vật liệu da (MeshPhysicalMaterial + sheen subsurface), găng đen hở ngón & băng cổ tay.
// ============================================================================

import * as THREE from 'three';

export function createHandMaterials() {
  const skin = new THREE.MeshPhysicalMaterial({
    color: '#d9a07c',
    roughness: 0.58,
    metalness: 0,
    sheen: 0.25,
    sheenColor: new THREE.Color('#a55a45'),
    sheenRoughness: 0.7,
    clearcoat: 0.05,
  });

  const glove = new THREE.MeshPhysicalMaterial({
    color: '#17171a',
    roughness: 0.85,
    metalness: 0.05,
    sheen: 0.2,
    sheenColor: new THREE.Color('#2a2a2f'),
  });

  const wristWrap = new THREE.MeshPhysicalMaterial({
    color: '#121215',
    roughness: 0.9,
    metalness: 0,
    sheen: 0.15,
  });

  return { skin, glove, wristWrap };
}
