// ============================================================================
// components/hud/FpsCounter.tsx
// Hiển thị FPS thời gian thực góc trên trái (đo bằng requestAnimationFrame).
// ============================================================================

'use client';

import { useEffect, useState } from 'react';

export function FpsCounter() {
  const [fps, setFps] = useState(60);

  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      frameCount++;
      if (now - lastTime >= 500) {
        setFps(Math.round((frameCount * 1000) / (now - lastTime)));
        frameCount = 0;
        lastTime = now;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const color =
    fps >= 55 ? 'text-[#4ade80]' : fps >= 30 ? 'text-lantern' : 'text-[#f87171]';

  return (
    <div className="pointer-events-none fixed left-6 top-6 z-50 select-none rounded border border-bone/15 bg-black/50 px-2.5 py-1 font-mono text-[11px] backdrop-blur-sm">
      <span className="text-bone/60">FPS </span>
      <span className={`font-semibold tabular-nums ${color}`}>{fps}</span>
    </div>
  );
}
