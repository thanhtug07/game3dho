// ============================================================================
// components/player/RightHandRig.tsx
// Tay phải: đeo găng đen hở ngón + băng cổ tay đen + cầm đèn pin.
// ============================================================================

'use client';

import * as THREE from 'three';
import HandFingers from './HandFingers';

interface RightHandRigProps {
  skinMat: THREE.Material;
  gloveMat: THREE.Material;
  wristWrapMat: THREE.Material;
  flashlightOn: boolean;
}

export default function RightHandRig({
  skinMat,
  gloveMat,
  wristWrapMat,
  flashlightOn,
}: RightHandRigProps) {
  return (
    <group>
      {/* Cẳng tay */}
      <mesh position={[0.04, -0.09, 0.16]} rotation={[0.45, 0, -0.18]} material={skinMat}>
        <capsuleGeometry args={[0.036, 0.28, 6, 12]} />
      </mesh>

      {/* Băng quấn cổ tay đen */}
      <mesh position={[0.005, -0.015, 0.055]} rotation={[Math.PI / 2 - 0.15, 0, 0]} material={wristWrapMat}>
        <cylinderGeometry args={[0.033, 0.035, 0.055, 16]} />
      </mesh>

      {/* Lòng bàn tay + găng tay đen hở ngón */}
      <mesh position={[0, 0, -0.005]} material={skinMat}>
        <boxGeometry args={[0.068, 0.024, 0.082]} />
      </mesh>
      <mesh position={[0, 0.001, -0.008]} material={gloveMat}>
        <boxGeometry args={[0.071, 0.027, 0.072]} />
      </mesh>

      {/* 5 ngón tay hở đốt đầu */}
      <HandFingers skinMat={skinMat} curl={0.18} />

      {/* Đèn pin */}
      <group position={[-0.01, -0.025, -0.02]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.017, 0.015, 0.15, 12]} />
          <meshPhysicalMaterial color="#1a1a1f" roughness={0.4} metalness={0.8} />
        </mesh>
        <mesh position={[0, 0, -0.08]}>
          <sphereGeometry args={[0.018, 12, 12]} />
          <meshBasicMaterial color={flashlightOn ? '#fff5e0' : '#44444a'} />
        </mesh>
      </group>
    </group>
  );
}
