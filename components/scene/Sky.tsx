// ============================================================================
// components/scene/Sky.tsx
// Bầu trời đêm procedural: sphere lớn (BackSide) với shader gradient dọc
// đen ở đỉnh → xanh thẫm ở chân trời. Kết hợp <Stars> (ở StaticScene) tạo sao.
// Dùng geometry primitive, không load texture/ảnh.
// ============================================================================

'use client';

import { useMemo } from 'react';
import * as THREE from 'three';

export function Sky() {
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      side: THREE.BackSide, // vẽ mặt trong của sphere
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color('#05060a') }, // đen tuyền đỉnh trời
        bottomColor: { value: new THREE.Color('#0e1a30') }, // xanh thẫm chân trời
        offset: { value: 0 },
        exponent: { value: 0.6 },
      },
      vertexShader: /* glsl */ `
        varying vec3 vWorldPosition;
        void main() {
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vWorldPosition = worldPosition.xyz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 topColor;
        uniform vec3 bottomColor;
        uniform float offset;
        uniform float exponent;
        varying vec3 vWorldPosition;
        void main() {
          float h = normalize(vWorldPosition + vec3(0.0, offset, 0.0)).y;
          float t = pow(max(h, 0.0), exponent);
          gl_FragColor = vec4(mix(bottomColor, topColor, clamp(t, 0.0, 1.0)), 1.0);
        }
      `,
    });
  }, []);

  // scale lớn (100) để bao phủ toàn bộ scene; geometry đơn vị = 1
  return (
    <mesh material={material} scale={100}>
      <sphereGeometry args={[1, 32, 32]} />
    </mesh>
  );
}
