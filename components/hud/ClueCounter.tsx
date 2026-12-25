// ============================================================================
// components/hud/ClueCounter.tsx
// SỬA Ở PROMPT 4: Hiển thị "Đã khám xét: X/12" (không dùng "Manh mối").
// ============================================================================

'use client';

import { useGameStore } from '@/lib/store/useGameStore';

export function ClueCounter() {
  const evidenceViewed = useGameStore((s) => s.evidenceViewed);

  return (
    <div className="pointer-events-none fixed right-6 top-6 z-50 select-none text-right">
      <div className="text-[10px] tracking-[0.2em] text-bone/60">ĐÃ KHÁM XÉT</div>
      <div className="mt-1 font-display text-lg tabular-nums text-bone">
        {evidenceViewed} / 24
      </div>
    </div>
  );
}
