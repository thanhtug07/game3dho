// ============================================================================
// components/hud/Hud.tsx
// Wrapper HUD toàn màn hình. position: fixed, inset: 0, pointer-events: none,
// z-index: 50. Chứa các thành phần góc (pin dưới trái, manh mối trên phải).
// GĐ 1: HUD chỉ hiển thị số liệu TĨNH lấy từ store (chưa có logic cập nhật).
// ============================================================================

'use client';

import { BatteryBar } from './BatteryBar';
import { ClueCounter } from './ClueCounter';
import { ObjectiveHud } from './ObjectiveHud';
import { FpsCounter } from './FpsCounter';

export function Hud() {
  return (
    <div className="pointer-events-none fixed inset-0 z-50">
      <FpsCounter />
      <BatteryBar />
      <ClueCounter />
      <ObjectiveHud />
    </div>
  );
}
