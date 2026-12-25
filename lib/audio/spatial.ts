// ============================================================================
// lib/audio/spatial.ts
// Spatial audio helper: cập nhật vị trí listener bằng Howler.pos(x, y, z)
// và tính suy giảm âm lượng theo khoảng cách (inverse, maxDistance = 10m).
// ============================================================================

import { Howler } from 'howler';

export function updateListenerPosition(x: number, y: number, z: number) {
  try {
    if (typeof Howler?.pos === 'function') {
      Howler.pos(x, y, z);
    }
  } catch {
    // Bỏ qua nếu trình duyệt chưa hỗ trợ spatial Howler
  }
}

export function computeSpatialGain(
  listenerPos: [number, number, number],
  sourcePos: [number, number, number],
  maxDistance = 10,
  refDistance = 1,
  rolloffFactor = 1.5,
): number {
  const dx = listenerPos[0] - sourcePos[0];
  const dy = listenerPos[1] - sourcePos[1];
  const dz = listenerPos[2] - sourcePos[2];
  const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
  if (dist >= maxDistance) return 0;
  const clamped = Math.max(refDistance, dist);
  return refDistance / (refDistance + rolloffFactor * (clamped - refDistance));
}
