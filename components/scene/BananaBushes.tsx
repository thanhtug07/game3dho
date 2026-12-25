// ============================================================================
// components/scene/BananaBushes.tsx
// 6 cụm bụi chuối dọc đường làng 50m + mảnh vải đỏ buộc gần cột điện số 1.
// ============================================================================

'use client';

import { COLORS } from '@/lib/constants';

const BUSH_POSITIONS: [number, number, number][] = [
  [-4.2, 0, 47],
  [-4.5, 0, 38],
  [4.3, 0, 28],
  [-4.2, 0, 18],
  [4.4, 0, 13],
  [-4.0, 0, 10],
];

export default function BananaBushes() {
  return (
    <group>
      {BUSH_POSITIONS.map((pos, idx) => (
        <group key={idx} position={pos} rotation={[0, idx * 1.1, 0]}>
          {[0, 1, 2].map((t) => {
            const ox = (t - 1) * 0.55;
            const oz = (t % 2) * 0.45;
            return (
              <group key={t} position={[ox, 0, oz]}>
                <mesh position={[0, 1.1, 0]} castShadow receiveShadow>
                  <cylinderGeometry args={[0.13, 0.17, 2.2, 10]} />
                  <meshStandardMaterial color={COLORS.woodTrunk} roughness={0.9} />
                </mesh>
                {[0, 1.3, 2.6, 3.9, 5.1].map((ang, j) => (
                  <mesh
                    key={j}
                    position={[Math.cos(ang) * 0.65, 2.1, Math.sin(ang) * 0.65]}
                    rotation={[0.45, ang, 0.2]}
                    castShadow
                  >
                    <boxGeometry args={[0.42, 0.03, 1.3]} />
                    <meshStandardMaterial color={COLORS.grass} roughness={0.85} />
                  </mesh>
                ))}
              </group>
            );
          })}
        </group>
      ))}

      {/* Mảnh vải đỏ buộc trên cành chuối gần cột điện số 1 — gợi tò mò, không giải thích */}
      <mesh position={[-3.4, 1.6, 47]} rotation={[0.2, 0.4, 0.3]}>
        <boxGeometry args={[0.08, 0.35, 0.02]} />
        <meshStandardMaterial color="#8B0000" roughness={0.9} />
      </mesh>
    </group>
  );
}
