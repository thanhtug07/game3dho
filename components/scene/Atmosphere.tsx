// ============================================================================
// components/scene/Atmosphere.tsx
// Sương mù dày (fog 10->80m) + 800 hạt bụi bay lơ lửng + Sparkles đom đóm đêm.
// ============================================================================

'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';

export default function Atmosphere() {
  const pointsRef = useRef<THREE.Points | null>(null);

  const positions = useMemo(() => {
    const count = 800;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 40;
      arr[i * 3 + 1] = 0.2 + Math.random() * 6;
      arr[i * 3 + 2] = -15 + Math.random() * 75;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
    }
  });

  return (
    <group>
      <fogExp2 attach="fog" args={['#0a1218', 0.013]} />
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          color="#c8d0dc"
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </points>

      {/* Đom đóm nhẹ quanh ruộng & ao */}
      <Sparkles
        count={45}
        scale={[30, 3, 55]}
        position={[0, 1.2, 28]}
        size={1.4}
        speed={0.25}
        opacity={0.35}
        color="#d9e6a3"
      />
    </group>
  );
}
