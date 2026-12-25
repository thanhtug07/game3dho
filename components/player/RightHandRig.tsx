// ============================================================================
// components/player/RightHandRig.tsx
// Tay phải giải phẫu: cẳng tay thuôn + khuỷu bo tròn + băng cổ tay nhiều nếp
// + găng đen hở ngón ôm sát + 5 ngón xòe.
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
      {/* Cẳng tay thuôn dài từ khuỷu đến cổ tay */}
      <mesh position={[0, 0, 0.21]} rotation={[Math.PI / 2, 0, 0]} material={skinMat}>
        <cylinderGeometry args={[0.03, 0.044, 0.36, 16]} />
      </mesh>
      {/* Khuỷu tay bo tròn */}
      <mesh position={[0, 0, 0.39]} material={skinMat}>
        <sphereGeometry args={[0.044, 14, 14]} />
      </mesh>

      {/* Băng quấn cổ tay đen (4 vòng nếp gấp) */}
      {[0.035, 0.048, 0.061, 0.074].map((zPos, i) => (
        <mesh key={i} position={[0, 0, zPos]} rotation={[0, 0, i * 0.2]} material={wristWrapMat}>
          <torusGeometry args={[0.031, 0.008, 8, 18]} />
        </mesh>
      ))}

      {/* Lòng bàn tay giải phẫu bo tròn */}
      <mesh position={[0, 0, -0.01]} scale={[1, 0.38, 1.2]} material={skinMat}>
        <sphereGeometry args={[0.036, 16, 14]} />
      </mesh>

      {/* Găng tay đen hở ngón ôm sát lòng & mu bàn tay */}
      <mesh position={[0, 0, -0.008]} scale={[1.05, 0.42, 1.05]} material={gloveMat}>
        <sphereGeometry args={[0.036, 16, 14]} />
      </mesh>

      {/* 5 ngón tay hở đốt đầu */}
      <HandFingers skinMat={skinMat} curl={0.15} />

      {/* Đèn pin nhỏ gọn */}
      <group position={[-0.015, -0.022, -0.02]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.015, 0.013, 0.13, 12]} />
          <meshPhysicalMaterial color="#1a1a1f" roughness={0.4} metalness={0.8} />
        </mesh>
        <mesh position={[0, 0, -0.068]}>
          <sphereGeometry args={[0.016, 12, 12]} />
          <meshBasicMaterial color={flashlightOn ? '#fff5e0' : '#44444a'} />
        </mesh>
      </group>
    </group>
  );
}
