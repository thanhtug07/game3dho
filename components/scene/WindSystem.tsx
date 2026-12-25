// ============================================================================
// components/scene/WindSystem.tsx
// Cập nhật windSystem mỗi frame.
// ============================================================================

'use client';

import { useFrame } from '@react-three/fiber';
import { windSystem } from '@/lib/wind/windSystem';

export default function WindSystem() {
  useFrame((_, delta) => {
    windSystem.update(Math.min(delta, 0.1));
  });

  return null;
}
