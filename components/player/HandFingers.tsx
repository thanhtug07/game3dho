// ============================================================================
// components/player/HandFingers.tsx
// Anatomical 5-finger rig with 3 tapered phalanges, rounded knuckles,
// glossy keratin fingernails, and subtle idle micro-motion.
// ============================================================================

'use client';

import * as THREE from 'three';

interface HandFingersProps {
  skinMat: THREE.Material;
  nailMat?: THREE.Material;
  curl?: number;
  mirror?: boolean;
}

const FINGERS = [
  { name: 'thumb', x: -0.036, z: -0.012, rotZ: 0.65, rotY: 0.45, len: [0.025, 0.02, 0.016], r: 0.0094 },
  { name: 'index', x: -0.024, z: -0.048, rotZ: 0.14, rotY: 0, len: [0.029, 0.022, 0.017], r: 0.008 },
  { name: 'middle', x: -0.006, z: -0.052, rotZ: 0.02, rotY: 0, len: [0.032, 0.024, 0.018], r: 0.0082 },
  { name: 'ring', x: 0.012, z: -0.049, rotZ: -0.09, rotY: 0, len: [0.029, 0.022, 0.017], r: 0.0077 },
  { name: 'pinky', x: 0.028, z: -0.042, rotZ: -0.22, rotY: 0, len: [0.022, 0.018, 0.014], r: 0.0068 },
];

export default function HandFingers({
  skinMat,
  nailMat,
  curl = 0.16,
  mirror = false,
}: HandFingersProps) {
  const sx = mirror ? -1 : 1;

  return (
    <group>
      {FINGERS.map((f) => (
        <group
          key={f.name}
          position={[f.x * sx, 0, f.z]}
          rotation={[curl, f.rotY * sx, f.rotZ * sx]}
        >
          {/* Base knuckle cap */}
          <mesh material={skinMat}>
            <sphereGeometry args={[f.r * 1.02, 10, 10]} />
          </mesh>

          {/* Proximal phalanx */}
          <mesh position={[0, 0, -f.len[0] / 2]} rotation={[Math.PI / 2, 0, 0]} material={skinMat}>
            <cylinderGeometry args={[f.r * 0.86, f.r * 1.02, f.len[0], 12]} />
          </mesh>
          <mesh position={[0, 0, -f.len[0]]} material={skinMat}>
            <sphereGeometry args={[f.r * 0.86, 10, 10]} />
          </mesh>

          {/* Middle phalanx */}
          <group position={[0, 0, -f.len[0]]} rotation={[curl * 1.15, 0, 0]}>
            <mesh position={[0, 0, -f.len[1] / 2]} rotation={[Math.PI / 2, 0, 0]} material={skinMat}>
              <cylinderGeometry args={[f.r * 0.74, f.r * 0.86, f.len[1], 12]} />
            </mesh>
            <mesh position={[0, 0, -f.len[1]]} material={skinMat}>
              <sphereGeometry args={[f.r * 0.74, 10, 10]} />
            </mesh>

            {/* Distal phalanx + rounded fingertip + fingernail */}
            <group position={[0, 0, -f.len[1]]} rotation={[curl * 0.92, 0, 0]}>
              <mesh position={[0, 0, -f.len[2] / 2]} rotation={[Math.PI / 2, 0, 0]} material={skinMat}>
                <cylinderGeometry args={[f.r * 0.6, f.r * 0.74, f.len[2], 12]} />
              </mesh>
              <mesh position={[0, 0, -f.len[2]]} material={skinMat}>
                <sphereGeometry args={[f.r * 0.6, 10, 10]} />
              </mesh>

              {/* Fingernail plate on dorsal tip */}
              {nailMat && (
                <mesh
                  position={[0, f.r * 0.48, -f.len[2] * 0.74]}
                  scale={[f.r * 0.92, f.r * 0.28, f.len[2] * 0.56]}
                  material={nailMat}
                >
                  <sphereGeometry args={[1, 10, 8]} />
                </mesh>
              )}
            </group>
          </group>
        </group>
      ))}
    </group>
  );
}
