// ============================================================================
// components/audio/AudioProvider.tsx
// Khởi tạo audioManager khi người chơi nhấn chuột lần đầu, hiện nhắc nhỏ nếu cần.
// ============================================================================

'use client';

import { useEffect, useState } from 'react';
import { audioManager } from '@/lib/audio/audioManager';

export default function AudioProvider() {
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    const unlock = () => {
      audioManager.init();
      setUnlocked(true);
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    return () => window.removeEventListener('pointerdown', unlock);
  }, []);

  if (unlocked) return null;

  return (
    <div className="pointer-events-none fixed left-1/2 top-6 z-40 -translate-x-1/2 rounded border border-bone/20 bg-black/70 px-3 py-1.5 text-[11px] text-bone/70 backdrop-blur-sm">
      Nhấn vào màn hình để bật âm thanh &amp; điều khiển chuột
    </div>
  );
}
