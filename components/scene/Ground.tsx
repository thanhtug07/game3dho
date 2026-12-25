// ============================================================================
// components/scene/Ground.tsx
// Nền sân gạch bát tràng: plane 30×30 m, xoay nằm ngang, material chuẩn với
// CanvasTexture (createBrickTexture). Roughness cao (0.9) để trông thô, không bóng.
// ============================================================================

'use client';

import { useMemo } from 'react';
import { createBrickTexture } from '@/lib/utils/proceduralTextures';

export function Ground() {
  const tex = useMemo(() => createBrickTexture(512), []);

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[30, 30]} />
      <meshStandardMaterial map={tex} roughness={0.9} metalness={0} />
    </mesh>
  );
}
