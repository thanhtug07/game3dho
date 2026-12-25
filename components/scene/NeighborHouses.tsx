// ============================================================================
// components/scene/NeighborHouses.tsx
// 3 nhà hàng xóm dọc đường làng (cửa đóng, đèn dầu mờ, không tương tác).
// ============================================================================

'use client';

import { useMemo } from 'react';
import {
  createBrickTexture,
  createPlasterTexture,
  createRoofTileTexture,
  createWoodTexture,
} from '@/lib/utils/proceduralTextures';

const HOUSES: { pos: [number, number, number]; rotY: number; light: boolean }[] = [
  { pos: [-8.5, 0, 42], rotY: Math.PI / 2, light: true },
  { pos: [8.5, 0, 33], rotY: -Math.PI / 2, light: false },
  { pos: [-8.0, 0, 22], rotY: Math.PI / 2, light: true },
];

export default function NeighborHouses() {
  const plasterTex = useMemo(() => createPlasterTexture(), []);
  const brickTex = useMemo(() => createBrickTexture(), []);
  const roofTex = useMemo(() => createRoofTileTexture(3, 2), []);
  const woodTex = useMemo(() => createWoodTexture(), []);

  return (
    <group>
      {HOUSES.map((h, idx) => (
        <group key={idx} position={h.pos} rotation={[0, h.rotY, 0]}>
          {/* Thân nhà */}
          <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
            <boxGeometry args={[5.5, 3, 4.5]} />
            <meshStandardMaterial
              map={idx === 1 ? brickTex : plasterTex}
              roughness={0.9}
            />
          </mesh>
          {/* Mái ngói */}
          <mesh position={[0, 3.3, 0]} rotation={[0, 0, 0]} castShadow>
            <coneGeometry args={[4.4, 1.4, 4]} />
            <meshStandardMaterial map={roofTex} roughness={0.85} />
          </mesh>
          {/* Cửa gỗ đóng */}
          <mesh position={[0, 1.1, 2.28]}>
            <boxGeometry args={[1.2, 2.2, 0.08]} />
            <meshStandardMaterial map={woodTex} roughness={0.85} />
          </mesh>
          {/* Đèn dầu mờ */}
          {h.light && (
            <pointLight
              position={[0, 1.6, 2.8]}
              color="#F5A623"
              intensity={0.5}
              distance={5}
              decay={2}
            />
          )}
        </group>
      ))}
    </group>
  );
}
