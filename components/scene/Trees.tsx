// ============================================================================
// components/scene/Trees.tsx
// Cây cối dọc đường làng dùng InstancedMesh (<Instances>) → chỉ 2 draw calls cho 20 cây.
// ============================================================================

'use client';

import { useMemo } from 'react';
import { Instance, Instances } from '@react-three/drei';

const TREE_POSITIONS: [number, number, number][] = [
  [-11, 0, 50],
  [11, 0, 48],
  [-13, 0, 36],
  [13, 0, 26],
  [-12, 0, 14],
  [12, 0, 12],
  [-15, 0, 2],
  [15, 0, 4],
  [-14, 0, -8],
  [14, 0, -6],
  [-18, 0, 44],
  [18, 0, 40],
];

export default function Trees() {
  const scales = useMemo(
    () => TREE_POSITIONS.map((_, i) => 0.85 + ((i * 37) % 10) * 0.04),
    [],
  );

  return (
    <group>
      {/* Thân cây (1 draw call) */}
      <Instances limit={TREE_POSITIONS.length}>
        <cylinderGeometry args={[0.18, 0.28, 3.2, 8]} />
        <meshStandardMaterial color="#2b1e16" roughness={0.95} />
        {TREE_POSITIONS.map((pos, i) => (
          <Instance
            key={i}
            position={[pos[0], 1.6 * scales[i], pos[2]]}
            scale={[scales[i], scales[i], scales[i]]}
          />
        ))}
      </Instances>

      {/* Tán lá (1 draw call) */}
      <Instances limit={TREE_POSITIONS.length}>
        <coneGeometry args={[1.6, 3.4, 7]} />
        <meshStandardMaterial color="#182617" roughness={0.9} />
        {TREE_POSITIONS.map((pos, i) => (
          <Instance
            key={i}
            position={[pos[0], 4.0 * scales[i], pos[2]]}
            rotation={[0, i * 0.7, 0]}
            scale={[scales[i], scales[i], scales[i]]}
          />
        ))}
      </Instances>
    </group>
  );
}
