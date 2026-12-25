// ============================================================================
// components/scene/Road.tsx
// TỐI ƯU FPS: Thay MeshReflectorMaterial (tốn 3 render pass/frame) bằng
// meshStandardMaterial bóng ướt để giữ ổn định 60 FPS.
// ============================================================================

'use client';

import { useMemo } from 'react';
import { createDirtRoadTexture } from '@/lib/utils/proceduralTextures';

export default function Road() {
  const { map, normalMap } = useMemo(() => createDirtRoadTexture(2, 30), []);

  return (
    <group>
      {/* Mặt đường đất nện */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 36]} receiveShadow>
        <planeGeometry args={[4.2, 84]} />
        <meshStandardMaterial
          map={map}
          normalMap={normalMap}
          color="#5c4938"
          roughness={0.9}
          metalness={0}
        />
      </mesh>

      {/* Vũng nước mưa bóng ướt (0 extra render pass) */}
      {[
        [-0.6, 44],
        [0.7, 32],
        [-0.4, 20],
      ].map(([px, pz], idx) => (
        <mesh key={idx} rotation={[-Math.PI / 2, 0, idx * 0.6]} position={[px, -0.01, pz]}>
          <circleGeometry args={[0.7, 16]} />
          <meshStandardMaterial color="#0a0f14" roughness={0.12} metalness={0.75} />
        </mesh>
      ))}
    </group>
  );
}
