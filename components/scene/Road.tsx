// ============================================================================
// components/scene/Road.tsx
// Đường đất làng dài 100m (z = -10 -> 90), có vũng nước phản chiếu ánh trăng.
// ============================================================================

'use client';

import { useMemo } from 'react';
import { MeshReflectorMaterial } from '@react-three/drei';
import { createDirtRoadTexture } from '@/lib/utils/proceduralTextures';

export default function Road() {
  const { map, normalMap } = useMemo(() => createDirtRoadTexture(2, 30), []);

  return (
    <group>
      {/* Mặt đường đất */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 36]} receiveShadow>
        <planeGeometry args={[4.2, 84]} />
        <meshStandardMaterial
          map={map}
          normalMap={normalMap}
          roughness={0.95}
          metalness={0}
        />
      </mesh>

      {/* Vũng nước mưa phản chiếu trên đường */}
      {[
        [-0.6, 44],
        [0.7, 32],
        [-0.4, 20],
      ].map(([px, pz], idx) => (
        <mesh key={idx} rotation={[-Math.PI / 2, 0, idx * 0.6]} position={[px, -0.01, pz]}>
          <circleGeometry args={[0.7, 16]} />
          <MeshReflectorMaterial
            mirror={0.4}
            blur={[200, 80]}
            resolution={256}
            mixBlur={1}
            mixStrength={25}
            roughness={0.2}
            depthScale={1}
            color="#0a0f14"
            metalness={0.5}
          />
        </mesh>
      ))}
    </group>
  );
}
