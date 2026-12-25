// ============================================================================
// components/scene/RiceField.tsx
// Ruộng lúa hai bên đường làng, normal map gợn sóng nhẹ theo gió đêm.
// ============================================================================

'use client';

import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { createRiceFieldTexture } from '@/lib/utils/proceduralTextures';

export default function RiceField() {
  const { map, normalMap } = useMemo(() => createRiceFieldTexture(20, 40), []);

  useFrame((_, delta) => {
    normalMap.offset.x += delta * 0.015;
  });

  return (
    <group>
      {/* Ruộng bên trái (tây) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-24, -0.05, 35]} receiveShadow>
        <planeGeometry args={[42, 90]} />
        <meshStandardMaterial
          map={map}
          normalMap={normalMap}
          roughness={0.65}
          metalness={0.05}
        />
      </mesh>

      {/* Ruộng bên phải (đông) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[24, -0.05, 35]} receiveShadow>
        <planeGeometry args={[42, 90]} />
        <meshStandardMaterial
          map={map}
          normalMap={normalMap}
          roughness={0.65}
          metalness={0.05}
        />
      </mesh>
    </group>
  );
}
