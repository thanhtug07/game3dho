// ============================================================================
// components/scene/Pond.tsx
// Ao nhỏ 8x6m bên đường làng: dùng custom GLSL WaterShader + bèo nổi.
// ============================================================================

'use client';

import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { createWaterShaderMaterial } from '@/lib/shaders/waterShader';

const LILY_PADS: [number, number, number][] = [
  [-2.2, 0.02, -1.4],
  [-1.6, 0.02, -1.1],
  [1.8, 0.02, 1.3],
  [2.4, 0.02, 0.9],
  [0.2, 0.02, -1.8],
];

export default function Pond() {
  const waterMat = useMemo(() => createWaterShaderMaterial(), []);

  useFrame((_, delta) => {
    waterMat.uniforms.uTime.value += delta;
  });

  return (
    <group position={[10, -0.02, 38]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} material={waterMat}>
        <planeGeometry args={[8, 6, 32, 32]} />
      </mesh>
      {/* Bèo nổi trên mặt ao */}
      {LILY_PADS.map((p, idx) => (
        <mesh key={idx} position={p} rotation={[-Math.PI / 2, 0, idx * 0.9]}>
          <circleGeometry args={[0.22 + (idx % 2) * 0.08, 12]} />
          <meshStandardMaterial color="#1f331c" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}
