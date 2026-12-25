// ============================================================================
// components/performance/useDeviceTier.ts
// Hook phân loại thiết bị (desktop vs mobile) để cap DPR và tối ưu shadow/postFX.
// ============================================================================

'use client';

import { useIsMobile } from '@/lib/hooks/useIsMobile';

export function useDeviceTier() {
  const isMobile = useIsMobile();
  const dpr: [number, number] = isMobile ? [1, 1] : [1, 1.5];
  return { isMobile, dpr };
}
