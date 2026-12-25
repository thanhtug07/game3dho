// ============================================================================
// components/hud/ObjectiveHud.tsx
// Text mục tiêu nhỏ góc dưới phải (cách mép 24px).
// ============================================================================

'use client';

import { useGameStore } from '@/lib/store/useGameStore';
import { TOTAL_CLUES } from '@/lib/constants';

export function ObjectiveHud() {
  const cluesCollected = useGameStore((s) => s.cluesCollected);

  let text = `Tìm manh mối (${cluesCollected}/${TOTAL_CLUES})`;
  if (cluesCollected >= 3 && cluesCollected < TOTAL_CLUES) {
    text = `Tìm manh mối (${cluesCollected}/${TOTAL_CLUES}) — Có gì đó đang theo dõi bạn`;
  } else if (cluesCollected === TOTAL_CLUES) {
    text = 'Quay lại phòng khách';
  }

  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-50 select-none text-right">
      <div className="text-[10px] tracking-[0.2em] text-bone/60">MỤC TIÊU</div>
      <div className="mt-1 text-xs text-bone/90">{text}</div>
    </div>
  );
}
