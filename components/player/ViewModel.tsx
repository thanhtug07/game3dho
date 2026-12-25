// ============================================================================
// components/player/ViewModel.tsx
// First-person dual hand rig preserving exact original screen-space layout,
// with realistic PBR skin/glove/nail/sleeve materials, gentle breathing sway,
// and subtle responsive fill + rim lighting.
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
  const isRunning = useGameStore((s) => s.isRunning);

  const materials = useMemo(() => createHandMaterials(), []);

  useFrame((state, delta) => {
    const g = groupRef.current;
    const rArm = rightArmRef.current;
    const lArm = leftArmRef.current;
    if (!g || !rArm || !lArm) return;

    g.position.copy(camera.position);
    g.quaternion.copy(camera.quaternion);

    const t = state.clock.elapsedTime;
    const swaySpeed = isRunning ? 3.2 : 1.15;
    const swayAmp = isRunning ? 0.008 : 0.004;
    const breathY = Math.sin(t * swaySpeed) * swayAmp;
    const breathX = Math.cos(t * (swaySpeed * 0.65)) * (swayAmp * 0.55);

    const targetRightY = (flashlightOn ? -0.18 : -0.26) + breathY;
    const targetRightX = 0.16 + breathX;
    const targetLeftY = (isExamining ? -0.1 : -0.14) - breathY * 0.85;
    const targetLeftX = -0.14 - breathX * 0.7;

    const k = 1 - Math.exp(-10 * delta);
    rArm.position.x = THREE.MathUtils.lerp(rArm.position.x, targetRightX, k);
    rArm.position.y = THREE.MathUtils.lerp(rArm.position.y, targetRightY, k);
    lArm.position.x = THREE.MathUtils.lerp(lArm.position.x, targetLeftX, k);
    lArm.position.y = THREE.MathUtils.lerp(lArm.position.y, targetLeftY, k);

    // Subtle organic wrist tilt
    rArm.rotation.z = THREE.MathUtils.lerp(rArm.rotation.z, 0.35 + Math.sin(t * 0.9) * 0.018, k);
    lArm.rotation.z = THREE.MathUtils.lerp(lArm.rotation.z, -0.35 - Math.cos(t * 0.8) * 0.016, k);
  });

  if (phase !== 'playing') return null;

  return (
    <group ref={groupRef}>
      {/* Soft warm key + cool moon rim for crisp 3D skin/glove shading */}
      <pointLight position={[0.12, 0.16, -0.18]} intensity={1.25} distance={2.2} color="#ffead6" />
      <pointLight position={[-0.22, 0.22, -0.28]} intensity={0.85} distance={2.2} color="#8fb2de" />

      {/* Right arm (foreground): angled forward from bottom-right */}
      <group
        ref={rightArmRef}
        position={[0.16, -0.18, -0.38]}
        rotation={[0.2, 0.85, 0.35]}
      >
        <RightHandRig
          skinMat={materials.skin}
          nailMat={materials.nail}
          gloveMat={materials.glove}
          wristWrapMat={materials.wristWrap}
          sleeveMat={materials.sleeve}
          flashlightOn={flashlightOn}
        />
      </group>

      {/* Left arm (midground-left): angled forward from lower-left */}
      <group
        ref={leftArmRef}
        position={[-0.14, -0.14, -0.44]}
        rotation={[0.25, -0.75, -0.35]}
      >
        <LeftHandRig
          skinMat={materials.skin}
          nailMat={materials.nail}
          sleeveMat={materials.sleeve}
        />
      </group>
    </group>
  );
}
