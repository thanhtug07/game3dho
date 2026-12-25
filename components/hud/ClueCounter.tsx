// ============================================================================
// components/hud/ClueCounter.tsx
// Top-right investigation progress (X / 24) with subtle red accent rule.
// ============================================================================

'use client';

import { useGameStore } from '@/lib/store/useGameStore';

export function ClueCounter() {
  const evidenceViewed = useGameStore((s) => s.evidenceViewed);
  const progress = Math.min(100, Math.round((evidenceViewed / 24) * 100));

  return (
    <div className="pointer-events-none fixed right-6 top-6 z-50 select-none rounded-sm border border-bone/15 border-r-2 border-r-blood/85 bg-black/55 px-3.5 py-2 text-right shadow-[0_4px_18px_rgba(0,0,0,0.5)] backdrop-blur-md">
      <div className="text-[10px] font-medium tracking-[0.24em] text-bone/55">
        ĐÃ KHÁM XÉT
      </div>
      <div className="mt-0.5 font-display text-xl leading-tight tracking-wider tabular-nums text-bone">
        {evidenceViewed}
        <span className="mx-1 text-sm text-blood/90">/</span>
        <span className="text-sm text-bone/65">24</span>
      </div>
      <div className="mt-1.5 h-[2px] w-24 overflow-hidden rounded-full bg-bone/15 ml-auto">
        <div
          className="h-full bg-gradient-to-r from-blood to-red-500 transition-[width] duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
