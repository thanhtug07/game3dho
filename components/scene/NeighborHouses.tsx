// ============================================================================
// components/scene/NeighborHouses.tsx
// Detailed abandoned village houses at exact original positions/rotations:
// concrete foundation plinth, weathered PBR plaster/brick walls, gabled mossy
// clay tile roofs with overhanging eaves & ridge caps, framed wooden doors,
// mullioned grimy windows, porch overhangs, and warm dim lantern lighting.
// ============================================================================

'use client';

import { useMemo } from 'react';
import {
  createBrickPBR,
  createConcretePBR,
  createPlasterPBR,
  createRoofTilePBR,
  createWindowTexture,
  createWoodPBR,
} from '@/lib/utils/proceduralTextures';

const HOUSES: { pos: [number, number, number]; rotY: number; light: boolean }[] = [
  { pos: [-8.5, 0, 42], rotY: Math.PI / 2, light: true },
  { pos: [8.5, 0, 33], rotY: -Math.PI / 2, light: false },
  { pos: [-8.0, 0, 22], rotY: Math.PI / 2, light: true },
];

export default function NeighborHouses() {
  const plasterPBR = useMemo(() => createPlasterPBR(2, 1, 512), []);
  const brickPBR = useMemo(() => createBrickPBR(3, 2, 512), []);
  const roofPBR = useMemo(() => createRoofTilePBR(4, 2, 512), []);
  const woodPBR = useMemo(() => createWoodPBR(1, 1, 256), []);
  const concretePBR = useMemo(() => createConcretePBR(3, 1, 256), []);
  const windowTex = useMemo(() => createWindowTexture(), []);

  return (
    <group>
      {HOUSES.map((h, idx) => {
        const wallPBR = idx === 1 ? brickPBR : plasterPBR;
        return (
          <group key={idx} position={h.pos} rotation={[0, h.rotY, 0]}>
            {/* Concrete foundation plinth */}
            <mesh position={[0, 0.16, 0]} receiveShadow castShadow>
              <boxGeometry args={[5.8, 0.32, 4.8]} />
              <meshStandardMaterial
                map={concretePBR.map}
                normalMap={concretePBR.normalMap}
                roughness={0.95}
              />
            </mesh>

            {/* Main weathered house body */}
            <mesh position={[0, 1.75, 0]} castShadow receiveShadow>
              <boxGeometry args={[5.5, 2.9, 4.5]} />
              <meshStandardMaterial
                map={wallPBR.map}
                normalMap={wallPBR.normalMap}
                roughnessMap={wallPBR.roughnessMap}
                roughness={0.94}
              />
            </mesh>

            {/* Vertical corner concrete pilasters for architectural depth */}
            {[
              [-2.75, -2.25],
              [2.75, -2.25],
              [-2.75, 2.25],
              [2.75, 2.25],
            ].map(([cx, cz], ci) => (
              <mesh key={ci} position={[cx, 1.75, cz]} castShadow receiveShadow>
                <boxGeometry args={[0.24, 3.0, 0.24]} />
                <meshStandardMaterial
                  map={concretePBR.map}
                  normalMap={concretePBR.normalMap}
                  roughness={0.92}
                />
              </mesh>
            ))}

            {/* Gabled mossy clay tile roof (two sloped slabs + ridge cap) */}
            <mesh position={[0, 3.65, 1.25]} rotation={[0.48, 0, 0]} castShadow receiveShadow>
              <boxGeometry args={[6.2, 0.14, 3.15]} />
              <meshStandardMaterial
                map={roofPBR.map}
                normalMap={roofPBR.normalMap}
                roughnessMap={roofPBR.roughnessMap}
                roughness={0.88}
              />
            </mesh>
            <mesh position={[0, 3.65, -1.25]} rotation={[-0.48, 0, 0]} castShadow receiveShadow>
              <boxGeometry args={[6.2, 0.14, 3.15]} />
              <meshStandardMaterial
                map={roofPBR.map}
                normalMap={roofPBR.normalMap}
                roughnessMap={roofPBR.roughnessMap}
                roughness={0.88}
              />
            </mesh>
            {/* Roof ridge beam */}
            <mesh position={[0, 4.38, 0]} castShadow>
              <boxGeometry args={[6.28, 0.16, 0.22]} />
              <meshStandardMaterial color="#311d18" roughness={0.92} />
            </mesh>

            {/* Front gable filler triangle */}
            <mesh position={[0, 3.55, 0]} rotation={[0, Math.PI / 4, 0]}>
              <cylinderGeometry args={[2.1, 3.6, 1.1, 4]} />
              <meshStandardMaterial
                map={wallPBR.map}
                roughness={0.94}
              />
            </mesh>

            {/* Front wooden porch overhang */}
            <mesh position={[0, 2.58, 2.68]} rotation={[0.25, 0, 0]} castShadow>
              <boxGeometry args={[3.4, 0.1, 1.15]} />
              <meshStandardMaterial
                map={roofPBR.map}
                normalMap={roofPBR.normalMap}
                roughness={0.9}
              />
            </mesh>
            {/* Two porch support posts */}
            {[-1.45, 1.45].map((px, pi) => (
              <mesh key={pi} position={[px, 1.35, 3.1]} castShadow>
                <boxGeometry args={[0.14, 2.4, 0.14]} />
                <meshStandardMaterial
                  map={woodPBR.map}
                  normalMap={woodPBR.normalMap}
                  roughness={0.9}
                />
              </mesh>
            ))}

            {/* Framed wooden entrance door */}
            <group position={[0, 1.25, 2.27]}>
              {/* Door frame */}
              <mesh position={[0, 1.12, 0.02]}>
                <boxGeometry args={[1.42, 0.14, 0.16]} />
                <meshStandardMaterial map={woodPBR.map} roughness={0.85} />
              </mesh>
              <mesh position={[-0.65, 0, 0.02]}>
                <boxGeometry args={[0.12, 2.26, 0.16]} />
                <meshStandardMaterial map={woodPBR.map} roughness={0.85} />
              </mesh>
              <mesh position={[0.65, 0, 0.02]}>
                <boxGeometry args={[0.12, 2.26, 0.16]} />
                <meshStandardMaterial map={woodPBR.map} roughness={0.85} />
              </mesh>
              {/* Door leaf */}
              <mesh receiveShadow>
                <boxGeometry args={[1.18, 2.16, 0.08]} />
                <meshStandardMaterial
                  map={woodPBR.map}
                  normalMap={woodPBR.normalMap}
                  roughnessMap={woodPBR.roughnessMap}
                  roughness={0.86}
                />
              </mesh>
            </group>

            {/* Front mullioned windows with wooden frames & sills */}
            {[-1.75, 1.75].map((wx, wi) => (
              <group key={wi} position={[wx, 1.72, 2.27]}>
                <mesh>
                  <boxGeometry args={[1.06, 1.06, 0.08]} />
                  <meshStandardMaterial map={woodPBR.map} roughness={0.88} />
                </mesh>
                <mesh position={[0, 0, 0.05]}>
                  <planeGeometry args={[0.88, 0.88]} />
                  <meshStandardMaterial
                    map={windowTex}
                    emissive={h.light && wi === 0 ? '#a86424' : '#000000'}
                    emissiveIntensity={h.light && wi === 0 ? 0.55 : 0}
                    roughness={0.18}
                    metalness={0.45}
                  />
                </mesh>
                {/* Window sill */}
                <mesh position={[0, -0.56, 0.08]}>
                  <boxGeometry args={[1.18, 0.08, 0.18]} />
                  <meshStandardMaterial color="#4a4640" roughness={0.92} />
                </mesh>
              </group>
            ))}

            {/* Dim warm porch lantern */}
            {h.light && (
              <group position={[0.92, 2.15, 2.55]}>
                <mesh>
                  <boxGeometry args={[0.14, 0.22, 0.14]} />
                  <meshBasicMaterial color="#f5b35a" toneMapped={false} />
                </mesh>
                <pointLight
                  position={[0, -0.05, 0.2]}
                  color="#f5a242"
                  intensity={1.6}
                  distance={7.5}
                  decay={2}
                />
              </group>
            )}
          </group>
        );
      })}
    </group>
  );
}
