// ============================================================================
// components/suspects/WrongGuessModal.tsx
// Thông báo khi đoán sai: "Sai. Bạn còn X / 3 cơ hội."
// ============================================================================

'use client';

export default function WrongGuessModal({
  attemptsLeft,
  onRetry,
}: {
  attemptsLeft: number;
  onRetry: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4">
      <div className="w-full max-w-sm rounded border border-[#8B0000]/60 bg-night p-6 text-center shadow-2xl">
        <h3 className="font-display text-2xl tracking-[0.2em] text-[#8B0000]">Sai.</h3>
        <p className="mt-3 text-sm text-bone">
          Bạn còn <strong>{attemptsLeft}</strong> / 3 cơ hội.
        </p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-6 rounded border border-bone/30 px-6 py-2 text-xs text-bone hover:border-bone/60"
        >
          Thử lại
        </button>
      </div>
    </div>
  );
}
