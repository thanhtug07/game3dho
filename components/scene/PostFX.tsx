// ============================================================================
// components/scene/PostFX.tsx
// Cinematic horror post-processing stack: ACES Filmic tone mapping, soft bloom
// on streetlights/moon/flashlight, refined vignette, delicate film grain,
// subtle chromatic aberration & contrast grading. Adaptive per QualityPreset.
// ============================================================================

'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import {
  Bloom,
  BrightnessContrast,
  ChromaticAberration,
  EffectComposer,
  HueSaturation,
  Noise,
  ToneMapping,
  Vignette,
} from '@react-three/postprocessing';
import * as THREE from 'three';
import { useGameStore } from '@/lib/store/useGameStore';
import { useIsMobile } from '@/lib/hooks/useIsMobile';
import { useQualityPreset } from '@/components/performance/QualityPreset';

export default function PostFX({ disabled = false }: { disabled?: boolean }) {
  const isMobile = useIsMobile();
  const { quality } = useQualityPreset();
  const battery = useGameStore((s) => s.battery);
  const entityNearOverlay = useGameStore((s) => s.entityNearOverlay);
  const jumpscareFlicker = useGameStore((s) => s.jumpscareFlicker);

  const vignetteDarkness = useRef(0.46);
  const chromaOffset = useRef(new THREE.Vector2(0.00035, 0.00035));

  useFrame(() => {
    const targetDarkness = battery <= 20 ? 0.72 : 0.46;
    vignetteDarkness.current = THREE.MathUtils.lerp(
      vignetteDarkness.current,
      targetDarkness,
      0.05,
    );

    const targetChroma = entityNearOverlay ? 0.0018 : 0.00035;
    chromaOffset.current.x = THREE.MathUtils.lerp(chromaOffset.current.x, targetChroma, 0.08);
    chromaOffset.current.y = THREE.MathUtils.lerp(chromaOffset.current.y, targetChroma, 0.08);
  });

  if (isMobile || disabled || quality === 'low') return null;

  return (
    <EffectComposer multisampling={quality === 'ultra' ? 4 : 0}>
      <Bloom
        intensity={0.42}
        luminanceThreshold={0.78}
        luminanceSmoothing={0.35}
        mipmapBlur
      />
      <HueSaturation saturation={-0.08} />
      <BrightnessContrast brightness={0.03} contrast={0.09} />
      <Vignette eskil={false} offset={0.28} darkness={vignetteDarkness.current} />
      <Noise opacity={jumpscareFlicker ? 0.35 : 0.018} />
      <ChromaticAberration
        offset={chromaOffset.current}
        radialModulation={false}
        modulationOffset={0.15}
      />
      <ToneMapping mode={4} />
    </EffectComposer>
  );
}
