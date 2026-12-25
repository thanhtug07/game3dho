// ============================================================================
// components/player/LeftHandRig.tsx
// Anatomical left hand: natural tapered forearm, rolled jacket sleeve cuff,
// rounded wrist & palm with metacarpal contouring, and 5 fingers with nails.
// ============================================================================

'use client';

import * as THREE from 'three';
import HandFingers from './HandFingers';

interface LeftHandRigProps {
  skinMat: THREE.Material;
  nailMat?: THREE.Material;
  sleeveMat?: THREE.Material;
  curl?: number;
}

export default function LeftHandRig({
  skinMat,
  nailMat,
  sleeveMat,
  curl = 0.14,
}: LeftHandRigProps) {
  return (
    <group>
      {/* Tapered bare forearm */}
      <mesh position={[0, 0, 0.21]} rotation={[Math.PI / 2, 0, 0]} material={skinMat}>
        <cylinderGeometry args={[0.03, 0.044, 0.36, 20]} />
      </mesh>
      {/* Rolled jacket sleeve cuff transition */}
      {sleeveMat && (
        <>
          <mesh position={[0, 0, 0.31]} rotation={[Math.PI / 2, 0, 0]} material={sleeveMat}>
            <cylinderGeometry args={[0.046, 0.056, 0.2, 20]} />
          </mesh>
          <mesh position={[0, 0, 0.215]} material={sleeveMat}>
            <torusGeometry args={[0.044, 0.0085, 10, 20]} />
          </mesh>
        </>
      )}
      {/* Rounded wrist joint */}
      <mesh position={[0, 0, 0.035]} scale={[1.05, 0.68, 0.9]} material={skinMat}>
        <sphereGeometry args={[0.031, 16, 12]} />
      </mesh>

      {/* Rounded anatomical palm */}
      <mesh position={[0, 0, -0.01]} scale={[1.04, 0.4, 1.24]} material={skinMat}>
        <sphereGeometry args={[0.036, 20, 16]} />
      </mesh>
      {/* Thenar (thumb-side) muscle cushion */}
      <mesh position={[0.02, -0.008, -0.006]} scale={[0.7, 0.48, 0.95]} material={skinMat}>
        <sphereGeometry args={[0.024, 14, 12]} />
      </mesh>

      {/* 5 natural fingers with nails */}
      <HandFingers skinMat={skinMat} nailMat={nailMat} curl={curl} mirror />
    </group>
  );
}
