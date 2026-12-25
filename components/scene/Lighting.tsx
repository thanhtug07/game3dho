// ============================================================================
// components/scene/Lighting.tsx
// SỬA Ở PROMPT 9: VSM soft shadows (radius 4, blurSamples 16), hemisphere 0.4, ambient 0.05.
// ============================================================================

'use client';

import { useIsMobile } from '@/lib/hooks/useIsMobile';

export default function Lighting() {
  const isMobile = useIsMobile();

  return (
    <group>
      <ambientLight intensity={0.05} color="#1a2430" />
      <hemisphereLight args={['#2a3a4a', '#0a0805', 0.4]} />
      <directionalLight
        position={[30, 50, 20]}
        intensity={1.1}
        color="#8aa0c0"
        castShadow={!isMobile}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-60}
        shadow-camera-right={60}
        shadow-camera-top={60}
        shadow-camera-bottom={-60}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
        shadow-radius={4}
        shadow-blurSamples={16}
      />
    </group>
  );
}
