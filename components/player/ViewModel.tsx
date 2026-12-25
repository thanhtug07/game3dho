// ============================================================================
// components/player/ViewModel.tsx
// 2 tay first-person + đèn pin đồng bộ theo camera space.
// ============================================================================

'use client';

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore } from '@/lib/store/useGameStore';

export default function ViewModel() {
  const groupRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const { camera } = useThree();

  const flashlightOn = useGameStore((s) => s.flashlightOn);
  const phase = useGameStore((s) => s.phase);
  const isExamining = useGameStore((s) => s.examiningId !== null);

  useFrame((state, delta) => {
    const g = groupRef.current;
    const rArm = rightArmRef.current;
    const lArm = leftArmRef.current;
    if (!g || !rArm || !lArm) return;

    // Đồng bộ ViewModel theo camera
    g.position.copy(camera.position);
    g.quaternion.copy(camera.quaternion);

    const t = state.clock.elapsedTime;
    const bobY = Math.sin(t * 2.2) * 0.004;
    const bobX = Math.cos(t * 1.1) * 0.002;

    const targetRightY = flashlightOn ? -0.24 + bobY : -0.38 + bobY;
    const targetRightX = 0.24 + bobX;
    const targetLeftY = isExamining ? -0.22 + bobY : -0.34 - bobY;

    const k = 1 - Math.exp(-10 * delta);
    rArm.position.x = THREE.MathUtils.lerp(rArm.position.x, targetRightX, k);
    rArm.position.y = THREE.MathUtils.lerp(rArm.position.y, targetRightY, k);
    lArm.position.y = THREE.MathUtils.lerp(lArm.position.y, targetLeftY, k);
  });

  if (phase !== 'playing') return null;

  return (
    <group ref={groupRef}>
      {/* Tay phải cầm đèn pin */}
      <group ref={rightArmRef} position={[0.24, -0.24, -0.45]}>
        {/* Cánh tay áo */}
        <mesh position={[0.04, -0.1, 0.14]} rotation={[0.4, 0, -0.15]}>
          <capsuleGeometry args={[0.038, 0.24, 6, 12]} />
          <meshPhysicalMaterial color="#3a3a45" roughness={0.9} sheen={0.3} />
        </mesh>
        {/* Bàn tay */}
        <mesh position={[0, 0, 0.02]}>
          <boxGeometry args={[0.065, 0.032, 0.09]} />
          <meshPhysicalMaterial color="#c9a080" roughness={0.7} sheen={0.2} sheenColor="#a05040" />
        </mesh>
        {/* Thân đèn pin */}
        <mesh position={[0, 0.02, -0.04]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.018, 0.016, 0.15, 12]} />
          <meshPhysicalMaterial color="#1a1a1f" roughness={0.4} metalness={0.8} />
        </mesh>
        {/* Đầu kính đèn pin */}
        <mesh position={[0, 0.02, -0.12]}>
          <sphereGeometry args={[0.019, 12, 12]} />
          <meshBasicMaterial color={flashlightOn ? '#fff5e0' : '#44444a'} />
        </mesh>
      </group>

      {/* Tay trái */}
      <group ref={leftArmRef} position={[-0.28, -0.34, -0.42]}>
        <mesh position={[-0.04, -0.1, 0.14]} rotation={[0.4, 0, 0.15]}>
          <capsuleGeometry args={[0.038, 0.24, 6, 12]} />
          <meshPhysicalMaterial color="#3a3a45" roughness={0.9} sheen={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.02]}>
          <boxGeometry args={[0.065, 0.032, 0.09]} />
          <meshPhysicalMaterial color="#c9a080" roughness={0.7} sheen={0.2} sheenColor="#a05040" />
        </mesh>
      </group>
    </group>
  );
}
