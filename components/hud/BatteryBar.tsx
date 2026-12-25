// ============================================================================
// components/hud/BatteryBar.tsx
// Bottom-left flashlight battery bar & percentage in dark horror glass panel.
// ============================================================================

'use client';

import { useGameStore } from '@/lib/store/useGameStore';

export function BatteryBar() {
  const battery = useGameStore((s) => s.battery);

  const low = battery <= 20;
  const empty = battery <= 0;
  const fillClass = low
    ? 'bg-gradient-to-r from-blood via-red-600 to-red-400'
    : 'bg-gradient-to-r from-emerald-700 via-emerald-500 to-emerald-300';

  return (
    <div className="pointer-events-none fixed bottom-6 left-6 z-50 select-none rounded-sm border border-bone/15 border-l-2 border-l-blood/80 bg-black/55 px-3.5 py-2 shadow-[0_4px_18px_rgba(0,0,0,0.5)] backdrop-blur-md">
      <div className="flex items-center justify-between gap-4">
        <span className="text-[10px] font-medium tracking-[0.24em] text-bone/60">
          PIN ĐÈN
        </span>
        {empty ? (
          <span className="animate-pulse text-[10px] font-semibold tracking-[0.18em] text-red-400">
            PIN CẠN
          </span>
        ) : (
          <span
            className={`font-mono text-[11px] font-semibold tabular-nums ${
              low ? 'text-red-400' : 'text-bone'
            }`}
          >
            {Math.ceil(battery)}%
          </span>
        )}
      </div>
      <div className="mt-1.5 flex items-center gap-1">
        <div className="h-[6px] w-[140px] overflow-hidden rounded-[1px] border border-bone/25 bg-black/60 p-[1px]">
          <div
            className={`h-full transition-[width] duration-150 ${fillClass}`}
            style={{ width: `${Math.max(0, Math.min(100, battery))}%` }}
          />
        </div>
        <div className="h-[4px] w-[2px] rounded-r-[1px] bg-bone/30" />
      </div>
    </div>
  );
}
