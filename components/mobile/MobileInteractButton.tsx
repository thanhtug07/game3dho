// ============================================================================
// components/mobile/MobileInteractButton.tsx
// Nút tròn 60px góc dưới phải trên mobile, chỉ hiện khi có focused Interactable.
// ============================================================================

'use client';

import { useIsMobile } from '@/lib/hooks/useIsMobile';
import { useGameStore } from '@/lib/store/useGameStore';

export default function MobileInteractButton() {
  const isMobile = useIsMobile();
  const phase = useGameStore((s) => s.phase);
  const focusedPrompt = useGameStore((s) => s.focusedPrompt);

  if (!isMobile || phase !== 'playing' || !focusedPrompt) return null;

  const triggerE = () => {
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyE' }));
  };

  return (
    <button
      type="button"
      onClick={triggerE}
      className="fixed bottom-20 right-6 z-40 flex h-[60px] w-[60px] items-center justify-center rounded-full border border-lantern/70 bg-black/70 font-display text-lg font-bold text-lantern backdrop-blur-sm active:scale-95"
    >
      E
    </button>
  );
}
