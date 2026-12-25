// ============================================================================
// components/player/LeftHandRig.tsx
// Tay trái giải phẫu: để trần da, cẳng tay thuôn + bàn tay bo tròn + 5 ngón xòe.
// ============================================================================

'use client';

import * as THREE from 'three';
import HandFingers from './HandFingers';

interface LeftHandRigProps {
  skinMat: THREE.Material;
}

export default function LeftHandRig({ skinMat }: LeftHandRigProps) {
  return (
    <group>
      {/* Cẳng tay thuôn */}
      <mesh position={[0, 0, 0.21]} rotation={[Math.PI / 2, 0, 0]} material={skinMat}>
        <cylinderGeometry args={[0.03, 0.044, 0.36, 16]} />
      </mesh>
      {/* Khuỷu tay bo tròn */}
      <mesh position={[0, 0, 0.39]} material={skinMat}>
        <sphereGeometry args={[0.044, 14, 14]} />
      </mesh>

      {/* Lòng bàn tay giải phẫu bo tròn */}
      <mesh position={[0, 0, -0.01]} scale={[1, 0.38, 1.2]} material={skinMat}>
        <sphereGeometry args={[0.036, 16, 14]} />
      </mesh>

      {/* 5 ngón tay xòe tự nhiên */}
      <HandFingers skinMat={skinMat} curl={0.14} mirror />
    </group>
  );
}
