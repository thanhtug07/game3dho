// ============================================================================
// components/suspects/AttemptCounter.tsx
// Hiển thị "Cơ hội: X / 3" trong SuspectGuessScreen.
// ============================================================================

'use client';

export default function AttemptCounter({ attemptsLeft }: { attemptsLeft: number }) {
  if (attemptsLeft <= 0) return null;

  const colorClass =
    attemptsLeft === 1
      ? 'text-[#8B0000] animate-pulse'
      : attemptsLeft === 2
      ? 'text-lantern'
      : 'text-bone';

  return (
    <div className={`font-display text-lg tracking-wider ${colorClass}`}>
      Cơ hội: {attemptsLeft} / 3
    </div>
  );
}
