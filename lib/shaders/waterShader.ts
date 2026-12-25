// ============================================================================
// lib/shaders/waterShader.ts
// Custom GLSL ShaderMaterial cho mặt nước ao đêm (sóng gợn + phản chiếu Fresnel ánh trăng).
// ============================================================================

import * as THREE from 'three';

export function createWaterShaderMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uDeepColor: { value: new THREE.Color('#04070b') },
      uMoonColor: { value: new THREE.Color('#4a627d') },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      void main() {
        vUv = uv;
        vec3 pos = position;
        pos.z += sin(pos.x * 2.5 + uTime * 1.4) * 0.015 + cos(pos.y * 3.0 + uTime * 1.1) * 0.015;
        vec4 worldPos = modelMatrix * vec4(pos, 1.0);
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uDeepColor;
      uniform vec3 uMoonColor;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      void main() {
        float wave1 = sin(vUv.x * 28.0 + uTime * 1.6) * cos(vUv.y * 24.0 - uTime * 1.2);
        float wave2 = sin((vUv.x + vUv.y) * 42.0 - uTime * 2.1);
        float ripple = (wave1 + wave2) * 0.5;

        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(viewDir, vec3(0.0, 1.0, 0.0)), 0.0), 3.0);

        vec3 col = mix(uDeepColor, uMoonColor, clamp(fresnel * 0.75 + ripple * 0.08, 0.0, 1.0));
        gl_FragColor = vec4(col, 0.88);
      }
    `,
    transparent: true,
  });
}
