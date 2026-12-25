// ============================================================================
// lib/wind/windSystem.ts
// Singleton quản lý gió: hướng, cường độ cơ bản, gió giật, giảm trong nhà.
// ============================================================================

import * as THREE from 'three';

function isIndoor(pos: THREE.Vector3): boolean {
  return pos.x > -4.2 && pos.x < 4.2 && pos.z > -5.5 && pos.z < 5.5;
}

export const windSystem = {
  direction: new THREE.Vector2(1, 0.3).normalize(),
  baseStrength: 0.45,
  gustStrength: 0.25,
  time: 0,

  update(delta: number) {
    this.time += delta;
    this.gustStrength =
      0.25 + 0.15 * Math.sin(this.time * 0.35) + 0.1 * Math.sin(this.time * 0.9);
  },

  getStrength(worldPos: THREE.Vector3): number {
    const indoorFactor = isIndoor(worldPos) ? 0.1 : 1.0;
    return (this.baseStrength + this.gustStrength) * indoorFactor;
  },
};
