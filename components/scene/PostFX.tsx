// ============================================================================
// components/scene/PostFX.tsx
// SỬA Ở PROMPT 9: Full Blender-style postprocess stack theo QualityPreset.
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

  const vignetteDarkness = useRef(0.55);
  const chromaOffset = useRef(new THREE.Vector2(0.0005, 0.0005));

  useFrame(() => {
    const targetDarkness = battery <= 20 ? 0.78 : 0.55;
    vignetteDarkness.current = THREE.MathUtils.lerp(
      vignetteDarkness.current,
      targetDarkness,
      0.05,
    );

    const targetChroma = entityNearOverlay ? 0.002 : 0.0005;
    chromaOffset.current.x = THREE.MathUtils.lerp(chromaOffset.current.x, targetChroma, 0.08);
    chromaOffset.current.y = THREE.MathUtils.lerp(chromaOffset.current.y, targetChroma, 0.08);
  });

  if (isMobile || disabled || quality === 'low') return null;

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={quality === 'ultra' ? 0.55 : 0.4}
        luminanceThreshold={0.75}
        luminanceSmoothing={0.35}
        mipmapBlur
      />
      <HueSaturation saturation={-0.08} />
      <BrightnessContrast brightness={-0.04} contrast={0.08} />
      <Vignette eskil={false} offset={0.3} darkness={vignetteDarkness.current} />
      <Noise opacity={jumpscareFlicker ? 0.5 : 0.12} />
      <ChromaticAberration
        offset={chromaOffset.current}
        radialModulation={false}
        modulationOffset={0.15}
      />
      <ToneMapping />
    </EffectComposer>
  );
}
