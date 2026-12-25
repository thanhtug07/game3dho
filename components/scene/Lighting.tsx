// ============================================================================
// components/scene/Lighting.tsx
// Cinematic horror moonlight rig: cool directional moon key with soft VSM
// shadows, subtle blue-sky / warm-earth hemisphere fill, gentle back rim for
// readable silhouettes without crushing blacks or flattening night mood.
// ============================================================================

'use client';

import { useIsMobile } from '@/lib/hooks/useIsMobile';
import { useQualityPreset } from '@/components/performance/QualityPreset';

export default function Lighting() {
  const isMobile = useIsMobile();
  const { quality } = useQualityPreset();

  const shadowSize = quality === 'ultra' ? 2048 : quality === 'high' ? 1536 : 1024;
  const castShadow = !isMobile && quality !== 'low';

  return (
    <group>
      {/* Very soft nocturnal ambient floor so shadows retain detail */}
      <ambientLight intensity={0.09} color="#1d2b3e" />

      {/* Sky-to-ground hemisphere bounce: misty slate blue sky, damp dark earth */}
      <hemisphereLight args={['#38506e', '#14110c', 0.62]} />

      {/* Primary moonlight key light matching Sky.tsx moon direction */}
      <directionalLight
        position={[38, 52, -62]}
        intensity={1.35}
        color="#9cb8de"
        castShadow={castShadow}
        shadow-mapSize-width={shadowSize}
        shadow-mapSize-height={shadowSize}
        shadow-camera-left={-55}
        shadow-camera-right={55}
        shadow-camera-top={65}
        shadow-camera-bottom={-45}
        shadow-camera-near={5}
        shadow-camera-far={180}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-radius={4}
        shadow-blurSamples={16}
      />

      {/* Subtle cool front fill from the distant village horizon */}
      <directionalLight
        position={[-24, 18, 55]}
        intensity={0.28}
        color="#556e8f"
      />
    </group>
  );
}
