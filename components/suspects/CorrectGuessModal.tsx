// ============================================================================
// components/suspects/CorrectGuessModal.tsx
// Thông báo khi đoán đúng hung thủ → chuyển sang DeductionBoard.
// ============================================================================

'use client';

export default function CorrectGuessModal({ onContinue }: { onContinue: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4">
      <div className="w-full max-w-sm rounded border border-[#4ade80]/50 bg-night p-6 text-center shadow-2xl">
        <h3 className="font-display text-2xl tracking-[0.2em] text-[#4ade80]">Đúng.</h3>
        <p className="mt-3 text-sm leading-relaxed text-bone">
          Bạn đã chỉ đúng hung thủ. Giờ hãy trả lời ba câu hỏi.
        </p>
        <button
          type="button"
          onClick={onContinue}
          className="mt-6 rounded border border-[#4ade80]/60 bg-[#4ade80]/15 px-6 py-2 text-xs font-medium text-bone hover:bg-[#4ade80]/30"
        >
          Tiếp tục
        </button>
      </div>
    </div>
  );
}
