// ============================================================================
// components/scene/PowerPoles.tsx
// Detailed weathered concrete village utility poles with PBR textures,
// sagging overhead cables, metal lamp hoods, glowing sodium bulbs, soft
// volumetric light cones, natural falloff, and occasional eerie flicker.
// Preserves exact pole coordinates.
// ============================================================================

'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createConcretePBR } from '@/lib/utils/proceduralTextures';

const POLES: [number, number][] = [
  [-2.6, 44],
  [-2.6, 26],
  [-2.6, 10],
];

function createVolumetricConeMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uColor: { value: new THREE.Color('#f4ae62') },
      uOpacity: { value: 0.14 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        float verticalFade = smoothstep(0.0, 0.85, vUv.y);
        float edgeFade = pow(abs(dot(vNormal, vViewDir)), 1.4);
        float alpha = verticalFade * edgeFade * uOpacity;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
  });
}

function createCableGeometry(start: THREE.Vector3, end: THREE.Vector3, sag = 0.75) {
  const mid = start.clone().lerp(end, 0.5);
  mid.y -= sag;
  const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
  return new THREE.TubeGeometry(curve, 16, 0.014, 5, false);
}

export default function PowerPoles() {
  const concretePBR = useMemo(() => createConcretePBR(1, 3, 256), []);
  const lightRefs = useRef<(THREE.PointLight | null)[]>([]);
  const bulbRefs = useRef<(THREE.MeshBasicMaterial | null)[]>([]);
  const coneMats = useMemo(() => POLES.map(() => createVolumetricConeMaterial()), []);

  const cables = useMemo(() => {
    const out: THREE.TubeGeometry[] = [];
    for (let i = 0; i < POLES.length - 1; i++) {
      const [x1, z1] = POLES[i];
      const [x2, z2] = POLES[i + 1];
      out.push(
        createCableGeometry(
          new THREE.Vector3(x1 - 0.18, 4.68, z1),
          new THREE.Vector3(x2 - 0.18, 4.68, z2),
          0.65,
        ),
      );
      out.push(
        createCableGeometry(
          new THREE.Vector3(x1 + 0.18, 4.68, z1),
          new THREE.Vector3(x2 + 0.18, 4.68, z2),
          0.78,
        ),
      );
    }
    return out;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    for (let i = 0; i < POLES.length; i++) {
      let factor = 1.0;
      if (i === 1) {
        // Occasional eerie sodium ballast flicker on middle pole
        const cycle = Math.sin(t * 0.73) * Math.sin(t * 3.1);
        if (cycle > 0.72) {
          factor = 0.25 + 0.55 * Math.abs(Math.sin(t * 42.0));
        } else {
          factor = 0.92 + 0.08 * Math.sin(t * 5.0);
        }
      } else {
        factor = 0.94 + 0.06 * Math.sin(t * (2.4 + i) + i * 2.1);
      }

      const l = lightRefs.current[i];
      if (l) l.intensity = 4.8 * factor;

      const b = bulbRefs.current[i];
      if (b) {
        b.color.setRGB(0.98 * factor, 0.72 * factor, 0.42 * factor);
      }

      coneMats[i].uniforms.uOpacity.value = 0.14 * factor;
    }
  });

  return (
    <group>
      {/* Overhead sagging power cables */}
      {cables.map((geo, idx) => (
        <mesh key={`cable-${idx}`} geometry={geo}>
          <meshStandardMaterial color="#121215" roughness={0.8} metalness={0.3} />
        </mesh>
      ))}

      {POLES.map(([px, pz], idx) => (
        <group key={idx} position={[px, 0, pz]}>
          {/* Concrete pole base plinth */}
          <mesh position={[0, 0.16, 0]} receiveShadow castShadow>
            <cylinderGeometry args={[0.17, 0.2, 0.32, 8]} />
            <meshStandardMaterial
              map={concretePBR.map}
              normalMap={concretePBR.normalMap}
              roughness={0.95}
            />
          </mesh>

          {/* Main weathered concrete pole */}
          <mesh position={[0, 2.55, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.09, 0.14, 5.1, 10]} />
            <meshStandardMaterial
              map={concretePBR.map}
              normalMap={concretePBR.normalMap}
              roughnessMap={concretePBR.roughnessMap}
              roughness={0.92}
            />
          </mesh>

          {/* Top crossarm & ceramic insulators */}
          <mesh position={[0, 4.65, 0]}>
            <boxGeometry args={[0.56, 0.06, 0.07]} />
            <meshStandardMaterial color="#2b2c30" roughness={0.65} metalness={0.5} />
          </mesh>
          {[-0.18, 0.18].map((ix, ii) => (
            <mesh key={ii} position={[ix, 4.72, 0]}>
              <cylinderGeometry args={[0.025, 0.032, 0.09, 8]} />
              <meshStandardMaterial color="#606870" roughness={0.35} metalness={0.1} />
            </mesh>
          ))}

          {/* Angled metal lamp arm */}
          <mesh position={[0.42, 4.46, 0]} rotation={[0, 0, -0.3]} castShadow>
            <cylinderGeometry args={[0.024, 0.03, 1.05, 8]} />
            <meshStandardMaterial color="#2a2b2f" roughness={0.58} metalness={0.65} />
          </mesh>

          {/* Vintage metal lampshade hood */}
          <mesh position={[0.88, 4.35, 0]}>
            <coneGeometry args={[0.24, 0.14, 14, 1, true]} />
            <meshStandardMaterial
              color="#1f2126"
              roughness={0.55}
              metalness={0.7}
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Glowing sodium bulb */}
          <mesh position={[0.88, 4.26, 0]}>
            <sphereGeometry args={[0.075, 14, 14]} />
            <meshBasicMaterial
              ref={(el) => {
                bulbRefs.current[idx] = el;
              }}
              color="#ffbe76"
              toneMapped={false}
            />
          </mesh>

          {/* Soft volumetric downward light cone */}
          <mesh position={[0.88, 2.25, 0]} material={coneMats[idx]}>
            <coneGeometry args={[2.15, 4.05, 18, 1, true]} />
          </mesh>

          {/* Physically decaying warm pool light */}
          <pointLight
            ref={(el) => {
              lightRefs.current[idx] = el;
            }}
            position={[0.88, 4.05, 0]}
            color="#f5a85b"
            intensity={4.8}
            distance={14}
            decay={2}
          />
        </group>
      ))}
    </group>
  );
}
