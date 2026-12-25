// ============================================================================
// components/mobile/VirtualJoystick.tsx
// Joystick ảo góc dưới trái (bán kính 60px) cho thiết bị di động.
// ============================================================================

'use client';

import { useRef, useState } from 'react';
import { useIsMobile } from '@/lib/hooks/useIsMobile';
import { useGameStore } from '@/lib/store/useGameStore';

// Lưu vector di chuyển ngoài React state để useFrame đọc trực tiếp không gây re-render
export const mobileJoystickInput = { x: 0, y: 0 };

const MAX_RADIUS = 45;

export default function VirtualJoystick() {
  const isMobile = useIsMobile();
  const phase = useGameStore((s) => s.phase);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const centerRef = useRef<{ x: number; y: number } | null>(null);

  if (!isMobile || phase !== 'playing') return null;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    centerRef.current = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!centerRef.current || e.touches.length === 0) return;
    const touch = e.touches[0];
    const dx = touch.clientX - centerRef.current.x;
    const dy = touch.clientY - centerRef.current.y;
    const dist = Math.min(MAX_RADIUS, Math.hypot(dx, dy));
    const angle = Math.atan2(dy, dx);
    const kx = Math.cos(angle) * dist;
    const ky = Math.sin(angle) * dist;
    setKnob({ x: kx, y: ky });
    mobileJoystickInput.x = kx / MAX_RADIUS;
    mobileJoystickInput.y = -ky / MAX_RADIUS;
  };

  const handleTouchEnd = () => {
    centerRef.current = null;
    setKnob({ x: 0, y: 0 });
    mobileJoystickInput.x = 0;
    mobileJoystickInput.y = 0;
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="fixed bottom-20 left-6 z-40 flex h-[120px] w-[120px] touch-none items-center justify-center rounded-full border border-bone/30 bg-black/40 backdrop-blur-sm"
    >
      <div
        className="h-10 w-10 rounded-full bg-bone/60"
        style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }}
      />
    </div>
  );
}
