// ============================================================================
// components/scene/Props.tsx
// Các vật phẩm sân nhà Bắc Bộ dựng bằng primitive (không model ngoài):
//  - Giếng cổ: thân trụ + vành + 4 cột gỗ + mái che  -> vị trí [5, 0, -4]
//  - Cây chuối: thân + 4 tàu lá cong                -> vị trí [-6, 0, 3]
//  - Cửa gỗ lim: cánh cửa + khung viền (ngay tường Bắc) -> z = -half
// ============================================================================

'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { createWoodTexture } from '@/lib/utils/proceduralTextures';
import { COLORS } from '@/lib/constants';

export function Props() {
  const woodTex = useMemo(() => createWoodTexture(256), []);

  // ---- Giếng cổ ----
  const wellPos: [number, number, number] = [5, 0, -4];
  const pillarOffsets: [number, number][] = [
    [0.6, 0.6],
    [-0.6, 0.6],
    [0.6, -0.6],
    [-0.6, -0.6],
  ];

  // ---- Cây chuối ----
  const bananaPos: [number, number, number] = [-6, 0, 3];
  // 4 tàu lá xoay quanh thân, mỗi lá hơi nghiêng xuống đất
  const leafAngles = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2];
  const leafTilt = -0.5; // rad, cong xuống

  return (
    <group>
      {/* ===================== GIẾNG CỔ ===================== */}
      <group position={wellPos}>
        {/* Thân giếng (trụ rỗng giả lập bằng cylinder đặc) */}
        <mesh position={[0, 0.4, 0]}>
          <cylinderGeometry args={[0.6, 0.6, 0.8, 24]} />
          <meshStandardMaterial color={COLORS.plaster} roughness={0.95} />
        </mesh>

        {/* Vành giếng (torus nằm ngang) */}
        <mesh position={[0, 0.8, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.65, 0.08, 12, 32]} />
          <meshStandardMaterial color={COLORS.woodDark} roughness={0.8} />
        </mesh>

        {/* 4 cột gỗ đỡ mái */}
        {pillarOffsets.map(([dx, dz], i) => (
          <mesh key={i} position={[dx, 1.8, dz]}>
            <boxGeometry args={[0.05, 2, 0.05]} />
            <meshStandardMaterial map={woodTex} color={COLORS.woodTrunk} roughness={0.9} />
          </mesh>
        ))}

        {/* Mái che (hình chóp 4 cạnh) */}
        <mesh position={[0, 3.05, 0]}>
          <coneGeometry args={[1, 0.5, 4]} />
          <meshStandardMaterial map={woodTex} color={COLORS.woodDark} roughness={0.9} />
        </mesh>
      </group>

      {/* ===================== CÂY CHUỐI ===================== */}
      <group position={bananaPos}>
        {/* Thân */}
        <mesh position={[0, 1.25, 0]}>
          <cylinderGeometry args={[0.12, 0.16, 2.5, 12]} />
          <meshStandardMaterial color={COLORS.woodTrunk} roughness={0.9} />
        </mesh>

        {/* 4 tàu lá: plane cong (dùng plane phẳng xoay quanh thân, nghiêng xuống) */}
        {leafAngles.map((a, i) => (
          <mesh
            key={i}
            position={[0, 2.4, 0]}
            rotation={[leafTilt, a, 0]}
          >
            <planeGeometry args={[2.4, 1.2]} />
            <meshStandardMaterial
              color={COLORS.grass}
              roughness={0.8}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
      </group>

      {/* ===================== CỬA GỖ LIM (tường Bắc) ===================== */}
      <group position={[0, 0, -14.8]}>
        {/* Cánh cửa */}
        <mesh position={[0, 1.1, 0]}>
          <planeGeometry args={[1.2, 2.2]} />
          <meshStandardMaterial map={woodTex} color={COLORS.woodDark} roughness={0.85} side={THREE.DoubleSide} />
        </mesh>

        {/* Khung viền (4 thanh box) */}
        <mesh position={[0, 2.35, 0]}>
          <boxGeometry args={[1.5, 0.1, 0.12]} />
          <meshStandardMaterial color={COLORS.woodDark} roughness={0.9} />
        </mesh>
        <mesh position={[0, -0.15, 0]}>
          <boxGeometry args={[1.5, 0.1, 0.12]} />
          <meshStandardMaterial color={COLORS.woodDark} roughness={0.9} />
        </mesh>
        <mesh position={[-0.75, 1.1, 0]}>
          <boxGeometry args={[0.1, 2.5, 0.12]} />
          <meshStandardMaterial color={COLORS.woodDark} roughness={0.9} />
        </mesh>
        <mesh position={[0.75, 1.1, 0]}>
          <boxGeometry args={[0.1, 2.5, 0.12]} />
          <meshStandardMaterial color={COLORS.woodDark} roughness={0.9} />
        </mesh>
      </group>
    </group>
  );
}
