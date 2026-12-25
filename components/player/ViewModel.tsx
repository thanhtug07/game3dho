// ============================================================================
// components/player/ViewModel.tsx
// ViewModel 2 tay first-person giống ảnh mẫu + đèn fill cục bộ + blend mượt.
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

    // Đồng bộ ViewModel theo camera
    g.position.copy(camera.position);
    g.quaternion.copy(camera.quaternion);

    const t = state.clock.elapsedTime;
    const breathY = Math.sin(t * 1.2) * 0.004;
    const breathX = Math.cos(t * 0.8) * 0.002;

    const targetRightY = (flashlightOn ? -0.19 : -0.3) + breathY;
    const targetRightX = 0.2 + breathX;
    const targetLeftY = (isExamining ? -0.14 : -0.18) - breathY;

    const k = 1 - Math.exp(-10 * delta);
    rArm.position.x = THREE.MathUtils.lerp(rArm.position.x, targetRightX, k);
    rArm.position.y = THREE.MathUtils.lerp(rArm.position.y, targetRightY, k);
    lArm.position.y = THREE.MathUtils.lerp(lArm.position.y, targetLeftY, k);
  });

  if (phase !== 'playing') return null;

  return (
    <group ref={groupRef}>
      {/* Đèn fill cục bộ cho ViewModel để tay luôn rõ trong bóng tối */}
      <pointLight position={[0, 0.1, -0.25]} intensity={0.9} distance={1.5} color="#fff2dd" />

      {/* Tay phải: găng đen hở ngón + băng cổ tay + đèn pin */}
      <group
        ref={rightArmRef}
        position={[0.2, -0.19, -0.42]}
        rotation={[0.15, -0.25, 0.25]}
      >
        <RightHandRig
          skinMat={materials.skin}
          gloveMat={materials.glove}
          wristWrapMat={materials.wristWrap}
          flashlightOn={flashlightOn}
        />
      </group>

      {/* Tay trái: tay trần mở xòe */}
      <group
        ref={leftArmRef}
        position={[-0.16, -0.18, -0.48]}
        rotation={[0.2, 0.35, -0.3]}
      >
        <LeftHandRig skinMat={materials.skin} />
      </group>
    </group>
  );
}
