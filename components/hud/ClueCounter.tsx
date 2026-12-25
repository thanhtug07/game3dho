// ============================================================================
// components/hud/ClueCounter.tsx
// Đếm manh mối góc trên phải (cách mép 24px). GĐ 1: tĩnh "0 / 5".
// ============================================================================

'use client';

import { useGameStore } from '@/lib/store/useGameStore';
import { TOTAL_CLUES } from '@/lib/constants';

export function ClueCounter() {
  const clues = useGameStore((s) => s.cluesCollected);

  return (
    <div className="pointer-events-none fixed right-6 top-6 z-50 select-none text-right">
      <div className="text-[10px] tracking-[0.2em] text-bone/60">MANH MỐI</div>
      <div className="mt-1 text-[14px] tabular-nums text-bone">
        {clues} / {TOTAL_CLUES}
      </div>
    </div>
  );
}
