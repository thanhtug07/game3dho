// ============================================================================
// components/hud/BatteryBar.tsx
// Thanh pin góc dưới trái (cách mép 24px). GĐ 1: tĩnh 100% màu xanh lá.
// Logic đổi màu khi ≤ 20% (đỏ) sẽ hoàn thiện ở GĐ 2; ở đây vẫn tính sẵn để sẵn sàng.
// ============================================================================

'use client';

import { useGameStore } from '@/lib/store/useGameStore';

export function BatteryBar() {
  const battery = useGameStore((s) => s.battery);

  // GĐ 1 luôn 100% xanh; công thức này để GĐ 2 chỉ việc cập nhật battery trong store
  const low = battery <= 20;
  const fillColor = low ? '#f87171' : '#4ade80';

  return (
    <div className="pointer-events-none fixed bottom-6 left-6 z-50 select-none">
      <div className="text-[10px] tracking-[0.2em] text-bone/60">PIN</div>
      <div className="mt-1 flex items-center gap-2">
        {/* Thanh nền trong suốt, viền mờ */}
        <div className="h-[6px] w-[120px] overflow-hidden rounded-[2px] border border-bone/30 bg-transparent">
          {/* Fill theo % pin */}
          <div
            className="h-full rounded-[1px] transition-[width] duration-300"
            style={{ width: `${battery}%`, backgroundColor: fillColor }}
          />
        </div>
        <span className="text-[10px] tabular-nums text-bone">{battery}%</span>
      </div>
    </div>
  );
}
