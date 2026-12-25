// ============================================================================
// components/hud/ObjectiveHud.tsx
// SỬA Ở PROMPT 4: Chỉ hiển thị mục tiêu chung "Khám xét hiện trường" và phím tắt.
// ============================================================================

'use client';

export function ObjectiveHud() {
  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-50 select-none text-right">
      <div className="text-[10px] tracking-[0.2em] text-bone/60">MỤC TIÊU</div>
      <div className="mt-1 text-xs text-bone/90">Khám xét hiện trường</div>
      <div className="mt-1.5 text-[10px] text-bone/40">
        Tab: Sổ tay • E: Khám xét • ESC: Tạm dừng
      </div>
    </div>
  );
}
