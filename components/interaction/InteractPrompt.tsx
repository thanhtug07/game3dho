// ============================================================================
// components/interaction/InteractPrompt.tsx
// UI prompt giữa màn hình dưới (cách đáy 120px) khi nhắm vào vật thể tương tác.
// ============================================================================

'use client';

import { useGameStore } from '@/lib/store/useGameStore';

export default function InteractPrompt() {
  const focusedPrompt = useGameStore((s) => s.focusedPrompt);
  const phase = useGameStore((s) => s.phase);

  if (phase !== 'playing' || !focusedPrompt) return null;

  return (
    <div
      className="pointer-events-none fixed left-1/2 z-30 -translate-x-1/2 rounded border border-bone/30 bg-black/70 px-4 py-2 text-[14px] text-bone backdrop-blur-sm"
      style={{ bottom: '120px' }}
    >
      {focusedPrompt}
    </div>
  );
}
