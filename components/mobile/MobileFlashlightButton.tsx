// ============================================================================
// components/mobile/MobileFlashlightButton.tsx
// Nút tròn 48px phía trên nút E để bật/tắt đèn pin trên mobile.
// ============================================================================

'use client';

import { useIsMobile } from '@/lib/hooks/useIsMobile';
import { useGameStore } from '@/lib/store/useGameStore';
import { audioManager } from '@/lib/audio/audioManager';

export default function MobileFlashlightButton() {
  const isMobile = useIsMobile();
  const phase = useGameStore((s) => s.phase);
  const flashlightOn = useGameStore((s) => s.flashlightOn);
  const battery = useGameStore((s) => s.battery);
  const toggleFlashlight = useGameStore((s) => s.toggleFlashlight);

  if (!isMobile || phase !== 'playing') return null;

  const handleToggle = () => {
    if (battery > 0) {
      toggleFlashlight();
      audioManager.playFlashlightClick();
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label="Bật/tắt đèn pin"
      className={`fixed bottom-40 right-7 z-40 flex h-12 w-12 items-center justify-center rounded-full border text-xs font-medium backdrop-blur-sm active:scale-95 ${
        flashlightOn
          ? 'border-lantern/80 bg-lantern/20 text-lantern'
          : 'border-bone/30 bg-black/60 text-bone/70'
      }`}
    >
      Đèn
    </button>
  );
}
