// ============================================================================
// components/scene/BananaBushes.tsx
// Detailed tropical banana clusters along the village lane: slightly curved
// drooping broad leaves + ribbed trunks + gentle wind sway.
// Preserves exact original positions and the red cloth marker.
// ============================================================================

'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { windSystem } from '@/lib/wind/windSystem';

const BUSH_POSITIONS: [number, number, number][] = [
  [-4.2, 0, 47],
  [-4.5, 0, 38],
  [4.3, 0, 28],
  [-4.2, 0, 18],
  [4.4, 0, 13],
  [-4.0, 0, 10],
];

function createCurvedBananaLeafGeometry(): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(0.46, 1.55, 3, 8);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i); // -0.775 .. +0.775
    const t = (y + 0.775) / 1.55; // 0 = base, 1 = tip
    // Taper width at base and tip
    const widthFactor = Math.sin(t * Math.PI) * 0.85 + 0.15;
    pos.setX(i, x * widthFactor);
    // Natural droop curve along length + slight V fold across width
    const droop = -Math.pow(t, 2.0) * 0.42;
    const vFold = Math.abs(x) * 0.18;
    pos.setZ(i, droop + vFold);
    // Move pivot to base (y=0)
    pos.setY(i, t * 1.45);
  }
  geo.rotateX(Math.PI / 2 - 0.38);
  geo.computeVertexNormals();
  return geo;
}

export default function BananaBushes() {
  const leafGeo = useMemo(() => createCurvedBananaLeafGeometry(), []);
  const leafGroupRefs = useRef<(THREE.Group | null)[]>([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const gust = windSystem.baseStrength + windSystem.gustStrength;
    for (let i = 0; i < leafGroupRefs.current.length; i++) {
      const g = leafGroupRefs.current[i];
      if (!g) continue;
      g.rotation.z = Math.sin(t * 1.3 + i * 0.9) * 0.04 * gust;
      g.rotation.x = Math.cos(t * 0.95 + i * 1.4) * 0.025 * gust;
    }
  });

  return (
    <group>
      {BUSH_POSITIONS.map((pos, idx) => (
        <group
          key={idx}
          ref={(el) => {
            leafGroupRefs.current[idx] = el;
          }}
          position={pos}
          rotation={[0, idx * 1.1, 0]}
        >
          {[0, 1, 2].map((t) => {
            const ox = (t - 1) * 0.55;
            const oz = (t % 2) * 0.45;
            const hScale = 0.88 + (t % 3) * 0.12;
            return (
              <group key={t} position={[ox, 0, oz]} scale={[1, hScale, 1]}>
                <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
                  <cylinderGeometry args={[0.11, 0.17, 2.1, 10]} />
                  <meshStandardMaterial color="#3c422c" roughness={0.92} />
                </mesh>
                {[0, 1.1, 2.25, 3.4, 4.5, 5.4].map((ang, j) => (
                  <mesh
                    key={j}
                    geometry={leafGeo}
                    position={[0, 2.0, 0]}
                    rotation={[0.08 + (j % 2) * 0.16, ang, 0]}
                    castShadow
                    receiveShadow
                  >
                    <meshStandardMaterial
                      color={j % 2 === 0 ? '#243a1f' : '#2d4726'}
                      roughness={0.72}
                      metalness={0.02}
                      side={THREE.DoubleSide}
                    />
                  </mesh>
                ))}
              </group>
            );
          })}
        </group>
      ))}

      {/* Red cloth marker near utility pole #1 */}
      <mesh position={[-3.4, 1.6, 47]} rotation={[0.2, 0.4, 0.3]}>
        <boxGeometry args={[0.08, 0.35, 0.02]} />
        <meshStandardMaterial color="#7a1111" roughness={0.9} />
      </mesh>
    </group>
  );
}
