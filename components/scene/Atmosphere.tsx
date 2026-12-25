// ============================================================================
// components/scene/Atmosphere.tsx
// Layered nocturnal atmosphere: exponential fog matching horizon haze,
// low drifting ground mist planes, wind-blown dust motes, and soft fireflies.
// ============================================================================

'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function createMistTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(130, 155, 182, 0.24)');
  grad.addColorStop(0.5, 'rgba(105, 130, 156, 0.10)');
  grad.addColorStop(1, 'rgba(80, 100, 125, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

const MIST_BANKS: { pos: [number, number, number]; scale: [number, number]; speed: number }[] = [
  { pos: [-2.5, 0.55, 42], scale: [18, 12], speed: 0.18 },
  { pos: [3.2, 0.45, 31], scale: [16, 11], speed: -0.14 },
  { pos: [-1.8, 0.5, 20], scale: [15, 10], speed: 0.12 },
  { pos: [2.0, 0.4, 9], scale: [14, 9], speed: -0.1 },
  { pos: [-6.0, 0.7, 26], scale: [20, 14], speed: 0.09 },
  { pos: [7.5, 0.65, 37], scale: [18, 13], speed: -0.11 },
];

export default function Atmosphere() {
  const pointsRef = useRef<THREE.Points | null>(null);
  const mistRefs = useRef<(THREE.Mesh | null)[]>([]);

  const mistTex = useMemo(() => createMistTexture(), []);

  const positions = useMemo(() => {
    const count = 900;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 44;
      arr[i * 3 + 1] = 0.25 + Math.random() * 6.5;
      arr[i * 3 + 2] = -15 + Math.random() * 78;
    }
    return arr;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (pointsRef.current) {
      pointsRef.current.position.y = Math.sin(t * 0.28) * 0.18;
      pointsRef.current.position.x = Math.sin(t * 0.14) * 0.5;
    }
    for (let i = 0; i < MIST_BANKS.length; i++) {
      const m = mistRefs.current[i];
      if (!m) continue;
      m.position.x = MIST_BANKS[i].pos[0] + Math.sin(t * MIST_BANKS[i].speed + i) * 1.8;
    }
  });

  return (
    <group>
      {/* Horizon-matched exponential night fog */}
      <fogExp2 attach="fog" args={['#101a26', 0.0145]} />

      {/* Subtle volumetric-style ground mist sheets along the road */}
      {mistTex &&
        MIST_BANKS.map((bank, i) => (
          <mesh
            key={i}
            ref={(el) => {
              mistRefs.current[i] = el;
            }}
            position={bank.pos}
            rotation={[-Math.PI / 2, 0, i * 0.7]}
          >
            <planeGeometry args={bank.scale} />
            <meshBasicMaterial
              map={mistTex}
              transparent
              opacity={0.42}
              depthWrite={false}
              blending={THREE.NormalBlending}
            />
          </mesh>
        ))}

      {/* Atmospheric floating dust motes */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          color="#c8d8ea"
          transparent
          opacity={0.16}
          depthWrite={false}
        />
      </points>

      {/* Subtle night fireflies around rice field & pond */}
      <Sparkles
        count={55}
        scale={[32, 3.2, 58]}
        position={[0, 1.3, 28]}
        size={1.6}
        speed={0.22}
        opacity={0.38}
        color="#d9e8a8"
      />
    </group>
  );
}
