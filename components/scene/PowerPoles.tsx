// ============================================================================
// components/scene/PowerPoles.tsx
// 3 cột điện bê tông cũ dọc đường làng + dây điện võng (TubeGeometry) + đèn đường vàng mờ.
// ============================================================================

'use client';

import { useMemo } from 'react';
import * as THREE from 'three';

const POLE_POSITIONS: [number, number, number][] = [
  [3.0, 0, 42],
  [-3.0, 0, 27],
  [3.0, 0, 14],
];

export default function PowerPoles() {
  const wire1 = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(3.0, 4.8, 42),
      new THREE.Vector3(0.0, 4.3, 34.5),
      new THREE.Vector3(-3.0, 4.8, 27),
    ]);
    return new THREE.TubeGeometry(curve, 16, 0.015, 6, false);
  }, []);

  const wire2 = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-3.0, 4.8, 27),
      new THREE.Vector3(0.0, 4.3, 20.5),
      new THREE.Vector3(3.0, 4.8, 14),
    ]);
    return new THREE.TubeGeometry(curve, 16, 0.015, 6, false);
  }, []);

  return (
    <group>
      {POLE_POSITIONS.map((pos, idx) => (
        <group key={idx} position={pos}>
          {/* Cột bê tông */}
          <mesh position={[0, 2.5, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.1, 0.14, 5.0, 10]} />
            <meshStandardMaterial color="#4a4a4e" roughness={0.9} />
          </mesh>
          {/* Đèn đường vàng mờ */}
          <pointLight
            position={[pos[0] > 0 ? -0.4 : 0.4, 4.6, 0]}
            color="#F5A623"
            intensity={1.2}
            distance={10}
            decay={2}
          />
        </group>
      ))}
      <mesh geometry={wire1}>
        <meshBasicMaterial color="#111111" />
      </mesh>
      <mesh geometry={wire2}>
        <meshBasicMaterial color="#111111" />
      </mesh>
    </group>
  );
}
