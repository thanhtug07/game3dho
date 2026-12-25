// ============================================================================
// components/player/HandFingers.tsx
// Dựng 5 ngón tay riêng biệt (mỗi ngón 3 đốt) xòe tự nhiên như ảnh mẫu.
// ============================================================================

'use client';

import * as THREE from 'three';

interface HandFingersProps {
  skinMat: THREE.Material;
  curl?: number;
  mirror?: boolean;
}

const FINGERS = [
  { name: 'thumb', x: -0.036, z: -0.015, rotZ: 0.55, rotY: 0.35, len: [0.022, 0.018, 0.014], r: 0.0085 },
  { name: 'index', x: -0.024, z: -0.048, rotZ: 0.12, rotY: 0, len: [0.026, 0.02, 0.015], r: 0.0075 },
  { name: 'middle', x: -0.006, z: -0.052, rotZ: 0.02, rotY: 0, len: [0.029, 0.022, 0.016], r: 0.0078 },
  { name: 'ring', x: 0.012, z: -0.049, rotZ: -0.08, rotY: 0, len: [0.026, 0.02, 0.015], r: 0.0073 },
  { name: 'pinky', x: 0.028, z: -0.042, rotZ: -0.2, rotY: 0, len: [0.02, 0.016, 0.012], r: 0.0065 },
];

export default function HandFingers({ skinMat, curl = 0.15, mirror = false }: HandFingersProps) {
  const sx = mirror ? -1 : 1;

  return (
    <group>
      {FINGERS.map((f) => (
        <group
          key={f.name}
          position={[f.x * sx, 0, f.z]}
          rotation={[curl, f.rotY * sx, f.rotZ * sx]}
        >
          {/* Đốt 1 (proximal) */}
          <mesh position={[0, 0, -f.len[0] / 2]} rotation={[Math.PI / 2, 0, 0]} material={skinMat}>
            <capsuleGeometry args={[f.r, f.len[0], 4, 8]} />
          </mesh>
          {/* Đốt 2 (middle) */}
          <group position={[0, 0, -f.len[0]]} rotation={[curl * 1.1, 0, 0]}>
            <mesh position={[0, 0, -f.len[1] / 2]} rotation={[Math.PI / 2, 0, 0]} material={skinMat}>
              <capsuleGeometry args={[f.r * 0.9, f.len[1], 4, 8]} />
            </mesh>
            {/* Đốt 3 (distal) */}
            <group position={[0, 0, -f.len[1]]} rotation={[curl * 0.9, 0, 0]}>
              <mesh position={[0, 0, -f.len[2] / 2]} rotation={[Math.PI / 2, 0, 0]} material={skinMat}>
                <capsuleGeometry args={[f.r * 0.8, f.len[2], 4, 8]} />
              </mesh>
            </group>
          </group>
        </group>
      ))}
    </group>
  );
}
