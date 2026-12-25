// ============================================================================
// components/player/RightHandRig.tsx
// Anatomical right hand: tapered forearm, dark jacket sleeve cuff, layered
// woven wrist wrap, fingerless tactical glove, 5 detailed fingers with nails,
// and metallic compact flashlight.
// ============================================================================

'use client';

import * as THREE from 'three';
import HandFingers from './HandFingers';

interface RightHandRigProps {
  skinMat: THREE.Material;
  nailMat?: THREE.Material;
  gloveMat: THREE.Material;
  wristWrapMat: THREE.Material;
  sleeveMat?: THREE.Material;
  flashlightOn: boolean;
  curl?: number;
}

export default function RightHandRig({
  skinMat,
  nailMat,
  gloveMat,
  wristWrapMat,
  sleeveMat,
  flashlightOn,
  curl = 0.16,
}: RightHandRigProps) {
  return (
    <group>
      {/* Tapered forearm */}
      <mesh position={[0, 0, 0.21]} rotation={[Math.PI / 2, 0, 0]} material={skinMat}>
        <cylinderGeometry args={[0.03, 0.044, 0.36, 20]} />
      </mesh>
      {/* Rolled jacket sleeve cuff transition */}
      {sleeveMat && (
        <>
          <mesh position={[0, 0, 0.32]} rotation={[Math.PI / 2, 0, 0]} material={sleeveMat}>
            <cylinderGeometry args={[0.046, 0.056, 0.2, 20]} />
          </mesh>
          <mesh position={[0, 0, 0.225]} material={sleeveMat}>
            <torusGeometry args={[0.044, 0.0085, 10, 20]} />
          </mesh>
        </>
      )}

      {/* Layered dark woven wrist wrap */}
      {[0.035, 0.048, 0.061, 0.074].map((zPos, i) => (
        <mesh key={i} position={[0, 0, zPos]} rotation={[0, 0, i * 0.22]} material={wristWrapMat}>
          <torusGeometry args={[0.032, 0.0085, 10, 20]} />
        </mesh>
      ))}

      {/* Anatomical palm */}
      <mesh position={[0, 0, -0.01]} scale={[1.04, 0.4, 1.24]} material={skinMat}>
        <sphereGeometry args={[0.036, 20, 16]} />
      </mesh>

      {/* Fingerless tactical glove shell */}
      <mesh position={[0, 0, -0.008]} scale={[1.08, 0.45, 1.06]} material={gloveMat}>
        <sphereGeometry args={[0.036, 20, 16]} />
      </mesh>

      {/* 5 bare fingers with fingernails */}
      <HandFingers skinMat={skinMat} nailMat={nailMat} curl={curl} />

      {/* Compact metallic tactical flashlight */}
      <group position={[-0.015, -0.022, -0.02]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.015, 0.013, 0.13, 14]} />
          <meshPhysicalMaterial color="#1c1e24" roughness={0.34} metalness={0.86} clearcoat={0.25} />
        </mesh>
        {/* Knurled bezel ring */}
        <mesh position={[0, 0, -0.056]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.018, 0.016, 0.02, 16]} />
          <meshPhysicalMaterial color="#2a2d34" roughness={0.38} metalness={0.9} />
        </mesh>
        {/* Lens emitter */}
        <mesh position={[0, 0, -0.068]}>
          <sphereGeometry args={[0.0155, 14, 14]} />
          <meshBasicMaterial
            color={flashlightOn ? '#fff6e2' : '#404248'}
            toneMapped={false}
          />
        </mesh>
      </group>
    </group>
  );
}
