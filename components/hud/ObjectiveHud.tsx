// ============================================================================
// components/hud/ObjectiveHud.tsx
// Bottom-right current objective and keyboard controls in dark horror panel.
// ============================================================================

'use client';

import { useGameStore } from '@/lib/store/useGameStore';

export function ObjectiveHud() {
  const inHouseArea = useGameStore((s) => s.inHouseArea);

  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-50 select-none rounded-sm border border-bone/15 border-r-2 border-r-blood/85 bg-black/55 px-3.5 py-2 text-right shadow-[0_4px_18px_rgba(0,0,0,0.5)] backdrop-blur-md">
      <div className="text-[10px] font-medium tracking-[0.24em] text-blood/90">
        MỤC TIÊU
      </div>
      <div className="mt-0.5 text-xs font-medium tracking-wide text-bone/95">
        {inHouseArea ? 'Khám xét hiện trường' : 'Đi về phía ngôi nhà cuối ngõ'}
      </div>
      <div className="mt-1.5 flex items-center justify-end gap-2 font-mono text-[10px] text-bone/50">
        <span><kbd className="rounded border border-bone/20 bg-white/5 px-1 py-[1px] text-bone/75">Tab</kbd> Sổ tay</span>
        <span><kbd className="rounded border border-bone/20 bg-white/5 px-1 py-[1px] text-bone/75">E</kbd> Khám xét</span>
        <span><kbd className="rounded border border-bone/20 bg-white/5 px-1 py-[1px] text-bone/75">F</kbd> Đèn</span>
        <span><kbd className="rounded border border-bone/20 bg-white/5 px-1 py-[1px] text-bone/75">ESC</kbd> Dừng</span>
      </div>
    </div>
  );
}
