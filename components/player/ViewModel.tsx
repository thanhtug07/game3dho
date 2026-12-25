// ============================================================================
// components/player/ViewModel.tsx
// ViewModel 2 cánh tay first-person chĩa chéo ra trước giống ảnh mẫu + fill/rim light.
// ============================================================================

'use client';

import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore } from '@/lib/store/useGameStore';
import { createHandMaterials } from '@/lib/viewmodel/handMaterials';
import RightHandRig from './RightHandRig';
import LeftHandRig from './LeftHandRig';

export default function ViewModel() {
  const groupRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const { camera } = useThree();

  const flashlightOn = useGameStore((s) => s.flashlightOn);
  const phase = useGameStore((s) => s.phase);
  const isExamining = useGameStore((s) => s.examiningId !== null);

  const materials = useMemo(() => createHandMaterials(), []);

  useFrame((state, delta) => {
    const g = groupRef.current;
    const rArm = rightArmRef.current;
    const lArm = leftArmRef.current;
    if (!g || !rArm || !lArm) return;

    g.position.copy(camera.position);
    g.quaternion.copy(camera.quaternion);

    const t = state.clock.elapsedTime;
    const breathY = Math.sin(t * 1.2) * 0.004;
    const breathX = Math.cos(t * 0.8) * 0.002;

    const targetRightY = (flashlightOn ? -0.18 : -0.26) + breathY;
    const targetRightX = 0.16 + breathX;
    const targetLeftY = (isExamining ? -0.1 : -0.14) - breathY;

    const k = 1 - Math.exp(-10 * delta);
    rArm.position.x = THREE.MathUtils.lerp(rArm.position.x, targetRightX, k);
    rArm.position.y = THREE.MathUtils.lerp(rArm.position.y, targetRightY, k);
    lArm.position.y = THREE.MathUtils.lerp(lArm.position.y, targetLeftY, k);
  });

  if (phase !== 'playing') return null;

  return (
    <group ref={groupRef}>
      {/* Đèn fill + rim cục bộ giúp da và găng nổi khối 3D */}
      <pointLight position={[0.1, 0.15, -0.2]} intensity={1.1} distance={2.0} color="#ffeedd" />
      <pointLight position={[-0.2, 0.2, -0.3]} intensity={0.7} distance={2.0} color="#8aa8d0" />

      {/* Tay phải (tiền cảnh): cẳng tay từ dưới-phải chĩa chéo sang trái-trước */}
      <group
        ref={rightArmRef}
        position={[0.16, -0.18, -0.38]}
        rotation={[0.2, 0.85, 0.35]}
      >
        <RightHandRig
          skinMat={materials.skin}
          gloveMat={materials.glove}
          wristWrapMat={materials.wristWrap}
          flashlightOn={flashlightOn}
        />
      </group>

      {/* Tay trái (hậu cảnh-trái): cẳng tay từ trên-trái chĩa chéo ra trước */}
      <group
        ref={leftArmRef}
        position={[-0.14, -0.14, -0.44]}
        rotation={[0.25, -0.75, -0.35]}
      >
        <LeftHandRig skinMat={materials.skin} />
      </group>
    </group>
  );
}
