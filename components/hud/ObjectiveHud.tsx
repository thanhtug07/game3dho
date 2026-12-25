// ============================================================================
// components/hud/ObjectiveHud.tsx
// SỬA Ở PROMPT 5: "Đi về phía ngôi nhà cuối ngõ" khi z > 10, "Khám xét hiện trường" khi z <= 10.
// ============================================================================

'use client';

import { useGameStore } from '@/lib/store/useGameStore';

export function ObjectiveHud() {
  const inHouseArea = useGameStore((s) => s.inHouseArea);

  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-50 select-none text-right">
      <div className="text-[10px] tracking-[0.2em] text-bone/60">MỤC TIÊU</div>
      <div className="mt-1 text-xs text-bone/90">
        {inHouseArea ? 'Khám xét hiện trường' : 'Đi về phía ngôi nhà cuối ngõ'}
      </div>
      <div className="mt-1.5 text-[10px] text-bone/40">
        Tab: Sổ tay • E: Khám xét • ESC: Tạm dừng
      </div>
    </div>
  );
}
