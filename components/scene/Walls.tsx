// ============================================================================
// components/scene/Walls.tsx
// 4 tường bao quanh sân (hình chữ nhật), material vôi vàng ố (createPlasterTexture).
// Mỗi tường: cao 3 m, dày 0.3 m, bao kín mặt phẳng 30×30 m (đặt ở rìa ±15).
// Camera của scene nằm bên trong (z = 8) nên người chơi ở trong sân.
// ============================================================================

'use client';

import { useMemo } from 'react';
import { createPlasterTexture } from '@/lib/utils/proceduralTextures';

export function Walls() {
  const tex = useMemo(() => createPlasterTexture(512), []);

  const half = 15; // nửa cạnh sân
  const h = 3; // cao tường
  const t = 0.3; // dày tường

  return (
    <group>
      {/* Tường Bắc (z = -half) */}
      <mesh position={[0, h / 2, -half]}>
        <boxGeometry args={[30, h, t]} />
        <meshStandardMaterial map={tex} roughness={0.95} />
      </mesh>

      {/* Tường Nam (z = +half) */}
      <mesh position={[0, h / 2, half]}>
        <boxGeometry args={[30, h, t]} />
        <meshStandardMaterial map={tex} roughness={0.95} />
      </mesh>

      {/* Tường Tây (x = -half) */}
      <mesh position={[-half, h / 2, 0]}>
        <boxGeometry args={[t, h, 30]} />
        <meshStandardMaterial map={tex} roughness={0.95} />
      </mesh>

      {/* Tường Đông (x = +half) */}
      <mesh position={[half, h / 2, 0]}>
        <boxGeometry args={[t, h, 30]} />
        <meshStandardMaterial map={tex} roughness={0.95} />
      </mesh>
    </group>
  );
}
