// ============================================================================
// components/performance/AdaptiveQuality.tsx
// Tự động giảm resolution khi camera di chuyển nhanh và phục hồi khi đứng yên.
// ============================================================================

'use client';

import { AdaptiveDpr, AdaptiveEvents } from '@react-three/drei';

export default function AdaptiveQuality() {
  return (
    <>
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />
    </>
  );
}
