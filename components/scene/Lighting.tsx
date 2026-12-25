// ============================================================================
// components/scene/Lighting.tsx
// Ánh sáng đêm Bắc Bộ thực tế: ambient rất tối, hemisphere, moonlight 2048x2048.
// ============================================================================

// SỬA Ở PROMPT 8: Tắt castShadow cho moonlight trên mobile để giữ FPS >= 30.
'use client';

import { useIsMobile } from '@/lib/hooks/useIsMobile';

export default function Lighting() {
  const isMobile = useIsMobile();

  return (
    <group>
      <ambientLight intensity={0.08} color="#1a2430" />
      <hemisphereLight args={['#2a3a4a', '#0a0805', 0.15]} />
      <directionalLight
        position={[30, 50, 20]}
        intensity={0.6}
        color="#8aa0c0"
        castShadow={!isMobile}
        shadow-mapSize-width={isMobile ? 1024 : 2048}
        shadow-mapSize-height={isMobile ? 1024 : 2048}
        shadow-camera-left={-60}
        shadow-camera-right={60}
        shadow-camera-top={60}
        shadow-camera-bottom={-60}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />
    </group>
  );
}
