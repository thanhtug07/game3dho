// ============================================================================
// components/performance/QualityPreset.tsx
// 4 mức cấu hình đồ họa (Ultra / High / Medium / Low), lưu localStorage.
// ============================================================================

'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useIsMobile } from '@/lib/hooks/useIsMobile';

export type QualityLevel = 'ultra' | 'high' | 'medium' | 'low';

interface QualityContextValue {
  quality: QualityLevel;
  setQuality: (q: QualityLevel) => void;
}

const STORAGE_KEY_QUALITY = 'hsb_quality_preset_v1';

const QualityContext = createContext<QualityContextValue>({
  quality: 'high',
  setQuality: () => {},
});

export function useQualityPreset() {
  return useContext(QualityContext);
}

export function QualityPresetProvider({ children }: { children: React.ReactNode }) {
  const isMobile = useIsMobile();
  const [quality, setQualityState] = useState<QualityLevel>('high');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY_QUALITY) as QualityLevel | null;
      if (saved && ['ultra', 'high', 'medium', 'low'].includes(saved)) {
        setQualityState(saved);
        return;
      }
    } catch {
      // ignore
    }
    setQualityState(isMobile ? 'low' : 'high');
  }, [isMobile]);

  const setQuality = (q: QualityLevel) => {
    setQualityState(q);
    try {
      window.localStorage.setItem(STORAGE_KEY_QUALITY, q);
    } catch {
      // ignore
    }
  };

  return (
    <QualityContext.Provider value={{ quality, setQuality }}>
      {children}
    </QualityContext.Provider>
  );
}
