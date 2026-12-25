// ============================================================================
// components/scene/Road.tsx
// High-detail wet dirt/gravel village road with PBR albedo/normal/roughness,
// weathered concrete edge curbs, rain puddles, scattered roadside rocks/debris,
// and rustic bamboo/wood fence sections along the approach.
// Preserves exact road center (x=0, width=4.2m, z=-6..78).
// ============================================================================

'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { Instance, Instances } from '@react-three/drei';
import {
  createConcretePBR,
  createDirtRoadPBR,
  createWoodPBR,
} from '@/lib/utils/proceduralTextures';

const PUDDLES: { pos: [number, number]; rx: number; rz: number; rot: number }[] = [
  { pos: [-0.65, 44.0], rx: 0.95, rz: 1.4, rot: 0.25 },
  { pos: [0.72, 32.0], rx: 0.85, rz: 1.25, rot: -0.35 },
  { pos: [-0.42, 20.0], rx: 0.9, rz: 1.15, rot: 0.4 },
  { pos: [0.55, 14.2], rx: 0.65, rz: 0.9, rot: -0.2 },
];

const DEBRIS_ROCKS: [number, number, number, number][] = [
  [-2.0, 48, 0.14, 0.5],
  [2.1, 46, 0.12, 1.2],
  [-2.25, 41, 0.18, 0.8],
  [1.95, 38, 0.11, 2.1],
  [-2.1, 34, 0.15, 0.3],
  [2.2, 29, 0.17, 1.7],
  [-1.95, 25, 0.12, 2.6],
  [2.15, 22, 0.16, 0.9],
  [-2.2, 17, 0.13, 1.4],
  [2.05, 15, 0.14, 0.6],
  [-1.95, 12.8, 0.11, 2.0],
  [2.1, 13.0, 0.13, 1.1],
];

const FENCE_SEGMENTS: { x: number; zStart: number; count: number }[] = [
  { x: -3.2, zStart: 48, count: 4 },
  { x: 3.3, zStart: 46, count: 3 },
  { x: 3.3, zStart: 25, count: 4 },
  { x: -3.2, zStart: 21, count: 3 },
];

export default function Road() {
  const roadPBR = useMemo(() => createDirtRoadPBR(2, 28, 512), []);
  const concretePBR = useMemo(() => createConcretePBR(1, 12, 256), []);
  const woodPBR = useMemo(() => createWoodPBR(1, 1, 256), []);
  const roadNormalScale = useMemo(() => new THREE.Vector2(1.3, 1.3), []);

  return (
    <group>
      {/* Main compacted dirt + gravel road */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 36]} receiveShadow>
        <planeGeometry args={[4.4, 84, 16, 64]} />
        <meshStandardMaterial
          map={roadPBR.map}
          normalMap={roadPBR.normalMap}
          normalScale={roadNormalScale}
          roughnessMap={roadPBR.roughnessMap}
          roughness={0.92}
          metalness={0.04}
        />
      </mesh>

      {/* Weathered dirt/grass transition shoulders on both sides */}
      {[-2.55, 2.55].map((sx, idx) => (
        <mesh key={idx} rotation={[-Math.PI / 2, 0, 0]} position={[sx, -0.032, 36]} receiveShadow>
          <planeGeometry args={[1.6, 84]} />
          <meshStandardMaterial
            color="#202519"
            roughness={0.96}
            metalness={0}
          />
        </mesh>
      ))}

      {/* Subtle broken concrete curb strips near approach to house */}
      {[-2.22, 2.22].map((cx, idx) => (
        <mesh key={idx} position={[cx, 0.025, 28]} receiveShadow castShadow>
          <boxGeometry args={[0.16, 0.09, 32]} />
          <meshStandardMaterial
            map={concretePBR.map}
            normalMap={concretePBR.normalMap}
            roughnessMap={concretePBR.roughnessMap}
            roughness={0.94}
          />
        </mesh>
      ))}

      {/* Wet glossy rain puddles reflecting moonlight & sodium lamps */}
      {PUDDLES.map((p, idx) => (
        <mesh
          key={idx}
          rotation={[-Math.PI / 2, 0, p.rot]}
          position={[p.pos[0], -0.012, p.pos[1]]}
          scale={[p.rx, p.rz, 1]}
          receiveShadow
        >
          <circleGeometry args={[0.72, 24]} />
          <meshPhysicalMaterial
            color="#0b131b"
            roughness={0.08}
            metalness={0.55}
            clearcoat={1.0}
            clearcoatRoughness={0.05}
            envMapIntensity={1.4}
          />
        </mesh>
      ))}

      {/* Scattered roadside gravel & stone debris (1 draw call) */}
      <Instances limit={DEBRIS_ROCKS.length} castShadow receiveShadow>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#3c3a36" roughness={0.92} metalness={0.02} />
        {DEBRIS_ROCKS.map(([x, z, s, rot], i) => (
          <Instance
            key={i}
            position={[x, s * 0.3, z]}
            rotation={[rot, rot * 1.4, rot * 0.5]}
            scale={[s * 1.3, s * 0.65, s]}
          />
        ))}
      </Instances>

      {/* Weathered wooden fence runs framing the village lane */}
      {FENCE_SEGMENTS.map((seg, sIdx) => (
        <group key={sIdx}>
          {Array.from({ length: seg.count }).map((_, i) => {
            const z = seg.zStart - i * 1.9;
            return (
              <group key={i} position={[seg.x, 0, z]}>
                {/* Post */}
                <mesh position={[0, 0.55, 0]} rotation={[0, 0, (i % 2 === 0 ? 1 : -1) * 0.03]} castShadow receiveShadow>
                  <boxGeometry args={[0.1, 1.15, 0.1]} />
                  <meshStandardMaterial
                    map={woodPBR.map}
                    normalMap={woodPBR.normalMap}
                    roughnessMap={woodPBR.roughnessMap}
                    roughness={0.92}
                  />
                </mesh>
                {/* Horizontal rails connecting to next post */}
                {i < seg.count - 1 && (
                  <>
                    <mesh position={[0, 0.82, -0.95]} castShadow>
                      <boxGeometry args={[0.05, 0.08, 1.92]} />
                      <meshStandardMaterial
                        map={woodPBR.map}
                        normalMap={woodPBR.normalMap}
                        roughness={0.92}
                      />
                    </mesh>
                    <mesh position={[0, 0.38, -0.95]} castShadow>
                      <boxGeometry args={[0.05, 0.08, 1.92]} />
                      <meshStandardMaterial
                        map={woodPBR.map}
                        normalMap={woodPBR.normalMap}
                        roughness={0.92}
                      />
                    </mesh>
                  </>
                )}
              </group>
            );
          })}
        </group>
      ))}
    </group>
  );
}
