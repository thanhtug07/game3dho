// ============================================================================
// components/scene/Pond.tsx
// Ao nhỏ 8x6m bên đường làng, mặt nước đen phản chiếu ánh trăng.
// ============================================================================

'use client';

import { MeshReflectorMaterial } from '@react-three/drei';

export default function Pond() {
  return (
    <group position={[10, -0.03, 38]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 6]} />
        <MeshReflectorMaterial
          mirror={0.6}
          blur={[300, 100]}
          resolution={512}
          mixBlur={1}
          mixStrength={40}
          roughness={0.35}
          depthScale={1.2}
          color="#0a0a0f"
          metalness={0.6}
        />
      </mesh>
    </group>
  );
}
