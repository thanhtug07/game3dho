// ============================================================================
// components/scene/PostFX.tsx
// Postprocessing cho desktop: Bloom, Vignette, Noise (FilmGrain), ChromaticAberration.
// Tự động tắt trên mobile hoặc khi người chơi chọn "Tắt hiệu ứng" trong PauseMenu.
// ============================================================================

'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
// SỬA Ở PROMPT 5: Thêm SMAA và ToneMapping ACES_FILMIC
import {
  Bloom,
  ChromaticAberration,
  EffectComposer,
  Noise,
  SMAA,
  ToneMapping,
  Vignette,
} from '@react-three/postprocessing';
import * as THREE from 'three';
import { useGameStore } from '@/lib/store/useGameStore';
import { useIsMobile } from '@/lib/hooks/useIsMobile';

export default function PostFX({ disabled = false }: { disabled?: boolean }) {
  const isMobile = useIsMobile();
  const battery = useGameStore((s) => s.battery);
  const entityNearOverlay = useGameStore((s) => s.entityNearOverlay);
  const jumpscareFlicker = useGameStore((s) => s.jumpscareFlicker);

  const vignetteDarkness = useRef(0.5);
  const chromaOffset = useRef(new THREE.Vector2(0.0005, 0.0005));

  useFrame(() => {
    const targetDarkness = battery <= 20 ? 0.75 : 0.5;
    vignetteDarkness.current = THREE.MathUtils.lerp(
      vignetteDarkness.current,
      targetDarkness,
      0.05,
    );

    const targetChroma = entityNearOverlay ? 0.002 : 0.0005;
    chromaOffset.current.x = THREE.MathUtils.lerp(chromaOffset.current.x, targetChroma, 0.08);
    chromaOffset.current.y = THREE.MathUtils.lerp(chromaOffset.current.y, targetChroma, 0.08);
  });

  // Tắt hoàn toàn trên mobile để giữ FPS >= 30
  if (isMobile || disabled) return null;

  return (
    <EffectComposer multisampling={0}>
      <Bloom intensity={0.3} luminanceThreshold={0.6} luminanceSmoothing={0.9} mipmapBlur />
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
