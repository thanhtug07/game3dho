// ============================================================================
// components/hud/FpsCounter.tsx
// Top-left FPS indicator with sleek dark horror glass styling & tabular digits.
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
    fps >= 55 ? 'text-emerald-400' : fps >= 30 ? 'text-amber-300' : 'text-red-400';

  return (
    <div className="pointer-events-none fixed left-6 top-6 z-50 select-none flex items-center gap-2 rounded-sm border border-bone/15 border-l-2 border-l-blood/80 bg-black/55 px-3 py-1.5 font-mono text-[11px] shadow-[0_4px_16px_rgba(0,0,0,0.45)] backdrop-blur-md">
      <span className="tracking-[0.2em] text-bone/55">FPS</span>
      <span className={`font-semibold tabular-nums ${color}`}>{fps}</span>
    </div>
  );
}
