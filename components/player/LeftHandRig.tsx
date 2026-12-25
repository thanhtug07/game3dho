// ============================================================================
// components/player/LeftHandRig.tsx
// Tay trái: để trần da, lòng bàn tay mở xòe 5 ngón như ảnh mẫu.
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
      {/* Cẳng tay */}
      <mesh position={[-0.04, -0.09, 0.16]} rotation={[0.45, 0, 0.18]} material={skinMat}>
        <capsuleGeometry args={[0.036, 0.28, 6, 12]} />
      </mesh>

      {/* Lòng bàn tay */}
      <mesh position={[0, 0, -0.005]} material={skinMat}>
        <boxGeometry args={[0.068, 0.024, 0.082]} />
      </mesh>

      {/* 5 ngón tay xòe tự nhiên */}
      <HandFingers skinMat={skinMat} curl={0.14} mirror />
    </group>
  );
}
