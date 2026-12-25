// ============================================================================
// components/scene/Sky.tsx
// Photorealistic procedural night sky: deep indigo-teal gradient, twinkling
// starfield, glowing moon with subtle craters & Mie halo, and drifting FBM
// night clouds backlit by moonlight. Single draw call, zero external assets.
// ============================================================================

'use client';

import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function Sky() {
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uTopColor: { value: new THREE.Color('#03060d') },
        uMidColor: { value: new THREE.Color('#0c1728') },
        uHorizonColor: { value: new THREE.Color('#19283a') },
        uMoonDir: { value: new THREE.Vector3(0.42, 0.56, -0.71).normalize() },
      },
      vertexShader: /* glsl */ `
        varying vec3 vWorldDir;
        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(worldPos.xyz);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uTopColor;
        uniform vec3 uMidColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uMoonDir;
        varying vec3 vWorldDir;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash21(i + vec2(0.0, 0.0)), hash21(i + vec2(1.0, 0.0)), u.x),
            mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 4; i++) {
            v += a * noise(p);
            p = rot * p * 2.03;
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec3 dir = normalize(vWorldDir);
          float h = clamp(dir.y, 0.0, 1.0);

          // Sky atmospheric gradient
          vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.28, h));
          col = mix(col, uTopColor, smoothstep(0.22, 0.88, h));

          // Stars (only above horizon)
          if (dir.y > 0.03) {
            vec2 starUv = dir.xz / (dir.y + 0.25) * 95.0;
            vec2 starCell = floor(starUv);
            vec2 starLocal = fract(starUv) - 0.5;
            float rnd = hash21(starCell);
            if (rnd > 0.962) {
              float d = length(starLocal - (vec2(hash21(starCell + 1.3), hash21(starCell + 2.7)) - 0.5) * 0.65);
              float twinkle = 0.65 + 0.35 * sin(uTime * (1.2 + rnd * 2.5) + rnd * 50.0);
              float star = smoothstep(0.09, 0.0, d) * twinkle * smoothstep(0.03, 0.28, dir.y);
              vec3 starTint = mix(vec3(0.75, 0.86, 1.0), vec3(1.0, 0.94, 0.82), fract(rnd * 17.3));
              col += starTint * star * 1.15;
            }
          }

          // Moon disc & atmospheric halo
          float moonDot = dot(dir, uMoonDir);
          float halo = pow(max(moonDot, 0.0), 10.0) * 0.24 + pow(max(moonDot, 0.0), 64.0) * 0.42;
          col += vec3(0.58, 0.70, 0.88) * halo * smoothstep(-0.05, 0.12, dir.y);

          float disc = smoothstep(0.9986, 0.99915, moonDot);
          if (disc > 0.001) {
            // Subtle crater texture on moon face
            vec2 mUv = dir.xy * 42.0;
            float craters = fbm(mUv) * 0.35 + noise(mUv * 2.8) * 0.15;
            vec3 moonCol = mix(vec3(0.68, 0.74, 0.84), vec3(0.96, 0.98, 1.0), 0.45 + craters);
            col = mix(col, moonCol * 1.35, disc);
          }

          // Drifting night clouds backlit by moonlight
          if (dir.y > 0.01) {
            vec2 cloudUv = dir.xz / (dir.y + 0.18) * 1.7 + vec2(uTime * 0.009, uTime * 0.004);
            float c1 = fbm(cloudUv);
            float c2 = fbm(cloudUv * 2.1 - vec2(uTime * 0.005, 0.0));
            float cloudDensity = smoothstep(0.42, 0.78, c1 * 0.72 + c2 * 0.28);
            float horizonFade = smoothstep(0.01, 0.22, dir.y);
            float moonLit = pow(max(moonDot, 0.0), 4.0) * 0.65 + 0.2;
            vec3 cloudCol = mix(vec3(0.05, 0.08, 0.13), vec3(0.32, 0.42, 0.56), moonLit);
            col = mix(col, cloudCol, cloudDensity * horizonFade * 0.68);
          }

          // Subtle ground haze blend below horizon
          if (dir.y < 0.0) {
            col = mix(uHorizonColor * 0.65, vec3(0.03, 0.04, 0.06), smoothstep(0.0, -0.35, dir.y));
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
  }, []);

  useFrame((_, delta) => {
    material.uniforms.uTime.value += Math.min(delta, 0.1);
  });

  return (
    <mesh material={material} scale={135}>
      <sphereGeometry args={[1, 40, 32]} />
    </mesh>
  );
}
