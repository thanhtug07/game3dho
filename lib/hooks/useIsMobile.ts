// ============================================================================
// lib/hooks/useIsMobile.ts
// Hook phát hiện thiết bị di động (mobile/tablet) để bật VirtualJoystick & tắt PostFX.
// ============================================================================

'use client';

import { useEffect, useState } from 'react';

export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => {
      const uaMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
      setIsMobile(uaMobile || coarse);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return isMobile;
}
