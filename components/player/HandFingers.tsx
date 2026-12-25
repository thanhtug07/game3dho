// ============================================================================
// components/player/HandFingers.tsx
// 5 ngón tay giải phẫu thuôn dần (mỗi ngón 3 đốt + khớp bo tròn), không dùng hộp.
// ============================================================================

'use client';

import * as THREE from 'three';

interface HandFingersProps {
  skinMat: THREE.Material;
  curl?: number;
  mirror?: boolean;
}

const FINGERS = [
  { name: 'thumb', x: -0.036, z: -0.012, rotZ: 0.65, rotY: 0.45, len: [0.024, 0.019, 0.015], r: 0.009 },
  { name: 'index', x: -0.024, z: -0.048, rotZ: 0.14, rotY: 0, len: [0.028, 0.021, 0.016], r: 0.0078 },
  { name: 'middle', x: -0.006, z: -0.052, rotZ: 0.02, rotY: 0, len: [0.031, 0.023, 0.017], r: 0.008 },
  { name: 'ring', x: 0.012, z: -0.049, rotZ: -0.09, rotY: 0, len: [0.028, 0.021, 0.016], r: 0.0075 },
  { name: 'pinky', x: 0.028, z: -0.042, rotZ: -0.22, rotY: 0, len: [0.021, 0.017, 0.013], r: 0.0066 },
];

export default function HandFingers({ skinMat, curl = 0.16, mirror = false }: HandFingersProps) {
  const sx = mirror ? -1 : 1;

  return (
    <group>
      {FINGERS.map((f) => (
        <group
          key={f.name}
          position={[f.x * sx, 0, f.z]}
          rotation={[curl, f.rotY * sx, f.rotZ * sx]}
        >
          {/* Đốt 1 */}
          <mesh position={[0, 0, -f.len[0] / 2]} rotation={[Math.PI / 2, 0, 0]} material={skinMat}>
            <cylinderGeometry args={[f.r * 0.85, f.r, f.len[0], 10]} />
          </mesh>
          <mesh position={[0, 0, -f.len[0]]} material={skinMat}>
            <sphereGeometry args={[f.r * 0.85, 8, 8]} />
          </mesh>

          {/* Đốt 2 */}
          <group position={[0, 0, -f.len[0]]} rotation={[curl * 1.1, 0, 0]}>
            <mesh position={[0, 0, -f.len[1] / 2]} rotation={[Math.PI / 2, 0, 0]} material={skinMat}>
              <cylinderGeometry args={[f.r * 0.72, f.r * 0.85, f.len[1], 10]} />
            </mesh>
            <mesh position={[0, 0, -f.len[1]]} material={skinMat}>
              <sphereGeometry args={[f.r * 0.72, 8, 8]} />
            </mesh>

            {/* Đốt 3 */}
            <group position={[0, 0, -f.len[1]]} rotation={[curl * 0.9, 0, 0]}>
              <mesh position={[0, 0, -f.len[2] / 2]} rotation={[Math.PI / 2, 0, 0]} material={skinMat}>
                <cylinderGeometry args={[f.r * 0.58, f.r * 0.72, f.len[2], 10]} />
              </mesh>
              <mesh position={[0, 0, -f.len[2]]} material={skinMat}>
                <sphereGeometry args={[f.r * 0.58, 8, 8]} />
              </mesh>
            </group>
          </group>
        </group>
      ))}
    </group>
  );
}
