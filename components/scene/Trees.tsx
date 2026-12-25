// ============================================================================
// components/scene/Trees.tsx
// Realistic 3D village trees at the exact original coordinates: furrowed PBR
// bark trunks with flared roots & spreading primary branches, topped by dense
// multi-angle alpha-cutout foliage clusters with gentle wind sway.
// ============================================================================

'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Instance, Instances } from '@react-three/drei';
import * as THREE from 'three';
import {
  createBarkPBR,
  createFoliageClusterTexture,
} from '@/lib/utils/proceduralTextures';
import { windSystem } from '@/lib/wind/windSystem';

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

// Branch offsets relative to each tree origin
const BRANCH_SPECS: { pos: [number, number, number]; rot: [number, number, number]; len: number; r: number }[] = [
  { pos: [0.35, 3.1, 0.2], rot: [0.35, 0.4, -0.68], len: 1.9, r: 0.08 },
  { pos: [-0.32, 3.3, -0.18], rot: [-0.3, -0.5, 0.65], len: 1.75, r: 0.075 },
  { pos: [0.05, 3.45, -0.35], rot: [-0.62, 0.1, 0.12], len: 1.65, r: 0.07 },
  { pos: [-0.15, 2.9, 0.35], rot: [0.58, -0.2, 0.32], len: 1.55, r: 0.07 },
];

// Foliage card placements per tree crown (crossed cards for full 3D volume)
const CANOPY_CARDS: { pos: [number, number, number]; rot: [number, number, number]; s: number }[] = [
  { pos: [0, 4.4, 0], rot: [0.1, 0, 0], s: 2.9 },
  { pos: [0, 4.4, 0], rot: [0, Math.PI / 2, 0.1], s: 2.85 },
  { pos: [0.95, 3.9, 0.45], rot: [0.25, 0.6, -0.2], s: 2.2 },
  { pos: [0.95, 3.9, 0.45], rot: [-0.15, 2.1, 0.15], s: 2.1 },
  { pos: [-0.9, 4.1, -0.4], rot: [-0.2, 0.4, 0.22], s: 2.25 },
  { pos: [-0.9, 4.1, -0.4], rot: [0.18, 1.9, -0.18], s: 2.15 },
  { pos: [0.15, 4.15, -0.9], rot: [-0.3, 0.2, 0.1], s: 2.1 },
  { pos: [-0.25, 3.85, 0.9], rot: [0.3, -0.4, -0.12], s: 2.0 },
  { pos: [0.1, 5.15, 0.05], rot: [0.15, 0.8, 0.08], s: 2.3 },
  { pos: [-0.1, 5.15, -0.05], rot: [-0.12, 2.3, -0.1], s: 2.2 },
];

export default function Trees() {
  const barkPBR = useMemo(() => createBarkPBR(2, 4, 256), []);
  const leafTex = useMemo(() => createFoliageClusterTexture(256), []);
  const canopyGroupRef = useRef<THREE.Group>(null);

  const scales = useMemo(
    () => TREE_POSITIONS.map((_, i) => 0.88 + ((i * 37) % 10) * 0.045),
    [],
  );

  // Subtle collective wind sway on tree foliage canopy
  useFrame((state) => {
    const g = canopyGroupRef.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const gust = windSystem.baseStrength + windSystem.gustStrength;
    g.rotation.z = Math.sin(t * 0.85) * 0.012 * gust;
    g.rotation.x = Math.cos(t * 0.6) * 0.008 * gust;
  });

  return (
    <group>
      {/* Flared root bases (1 draw call) */}
      <Instances limit={TREE_POSITIONS.length} castShadow receiveShadow>
        <cylinderGeometry args={[0.24, 0.44, 0.75, 10]} />
        <meshStandardMaterial
          map={barkPBR.map}
          normalMap={barkPBR.normalMap}
          roughnessMap={barkPBR.roughnessMap}
          roughness={0.96}
        />
        {TREE_POSITIONS.map((pos, i) => (
          <Instance
            key={`root-${i}`}
            position={[pos[0], 0.35 * scales[i], pos[2]]}
            rotation={[0, i * 0.9, 0]}
            scale={[scales[i], scales[i], scales[i]]}
          />
        ))}
      </Instances>

      {/* Main furrowed trunks (1 draw call) */}
      <Instances limit={TREE_POSITIONS.length} castShadow receiveShadow>
        <cylinderGeometry args={[0.14, 0.25, 3.8, 10]} />
        <meshStandardMaterial
          map={barkPBR.map}
          normalMap={barkPBR.normalMap}
          roughnessMap={barkPBR.roughnessMap}
          roughness={0.95}
        />
        {TREE_POSITIONS.map((pos, i) => (
          <Instance
            key={`trunk-${i}`}
            position={[pos[0], 1.9 * scales[i], pos[2]]}
            rotation={[(i % 3 - 1) * 0.03, i * 0.7, (i % 2 === 0 ? 1 : -1) * 0.025]}
            scale={[scales[i], scales[i], scales[i]]}
          />
        ))}
      </Instances>

      {/* Spreading primary branches (1 draw call) */}
      <Instances limit={TREE_POSITIONS.length * BRANCH_SPECS.length} castShadow>
        <cylinderGeometry args={[0.035, 0.085, 1.8, 7]} />
        <meshStandardMaterial
          map={barkPBR.map}
          normalMap={barkPBR.normalMap}
          roughness={0.95}
        />
        {TREE_POSITIONS.map((pos, i) =>
          BRANCH_SPECS.map((b, j) => {
            const s = scales[i];
            return (
              <Instance
                key={`br-${i}-${j}`}
                position={[
                  pos[0] + b.pos[0] * s,
                  b.pos[1] * s,
                  pos[2] + b.pos[2] * s,
                ]}
                rotation={b.rot}
                scale={[s, s * (b.len / 1.8), s]}
              />
            );
          }),
        )}
      </Instances>

      {/* Alpha-cutout 3D foliage cluster cards with gentle wind sway (1 draw call) */}
      <group ref={canopyGroupRef}>
        <Instances limit={TREE_POSITIONS.length * CANOPY_CARDS.length} castShadow>
          <planeGeometry args={[1, 1]} />
          <meshStandardMaterial
            map={leafTex}
            alphaTest={0.35}
            side={THREE.DoubleSide}
            roughness={0.86}
            metalness={0}
          />
          {TREE_POSITIONS.map((pos, i) => {
            const s = scales[i];
            const yaw = i * 1.13;
            const cosY = Math.cos(yaw);
            const sinY = Math.sin(yaw);
            return CANOPY_CARDS.map((c, j) => {
              const rx = c.pos[0] * cosY - c.pos[2] * sinY;
              const rz = c.pos[0] * sinY + c.pos[2] * cosY;
              return (
                <Instance
                  key={`leaf-${i}-${j}`}
                  position={[pos[0] + rx * s, c.pos[1] * s, pos[2] + rz * s]}
                  rotation={[c.rot[0], c.rot[1] + yaw, c.rot[2]]}
                  scale={[c.s * s, c.s * s, c.s * s]}
                />
              );
            });
          })}
        </Instances>
      </group>
    </group>
  );
}
