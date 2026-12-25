// ============================================================================
// components/hud/BatteryBar.tsx
// Thanh pin góc dưới trái (cách mép 24px). GĐ 1: tĩnh 100% màu xanh lá.
// Logic đổi màu khi ≤ 20% (đỏ) sẽ hoàn thiện ở GĐ 2; ở đây vẫn tính sẵn để sẵn sàng.
// ============================================================================

'use client';

import { useGameStore } from '@/lib/store/useGameStore';

// SỬA Ở GĐ 2: Hiển thị "PIN CẠN" nhấp nháy khi pin = 0%
export function BatteryBar() {
  const battery = useGameStore((s) => s.battery);

  const low = battery <= 20;
  const empty = battery <= 0;
  const fillColor = low ? '#f87171' : '#4ade80';

  return (
    <div className="pointer-events-none fixed bottom-6 left-6 z-50 select-none">
      <div className="flex items-center gap-2">
        <span className="text-[10px] tracking-[0.2em] text-bone/60">PIN</span>
        {empty && (
          <span className="animate-pulse text-[10px] font-semibold tracking-wider text-red-400">
            PIN CẠN
          </span>
        )}
      </div>
      <div className="mt-1 flex items-center gap-2">
        {/* Thanh nền trong suốt, viền mờ */}
        <div className="h-[6px] w-[120px] overflow-hidden rounded-[2px] border border-bone/30 bg-transparent">
          {/* Fill theo % pin */}
          <div
            className="h-full rounded-[1px] transition-[width] duration-150"
            style={{ width: `${battery}%`, backgroundColor: fillColor }}
          />
        </div>
        <span className="text-[10px] tabular-nums text-bone">{Math.ceil(battery)}%</span>
      </div>
    </div>
  );
}
