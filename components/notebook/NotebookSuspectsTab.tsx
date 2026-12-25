// ============================================================================
// components/notebook/NotebookSuspectsTab.tsx
// Tab "Nghi phạm" trong Sổ tay: Grid 20 nghi phạm + nút "Đoán hung thủ" (đủ 22/24).
// ============================================================================

'use client';

import { useState } from 'react';
import { SUSPECTS } from '@/lib/suspects';
import { Suspect } from '@/lib/types/suspect';
import { useGameStore } from '@/lib/store/useGameStore';
import SuspectCard from '@/components/suspects/SuspectCard';
import SuspectDetail from '@/components/suspects/SuspectDetail';

export default function NotebookSuspectsTab() {
  const evidenceViewed = useGameStore((s) => s.evidenceViewed);
  const attemptsLeft = useGameStore((s) => s.attemptsLeft);
  const setSuspectGuessOpen = useGameStore((s) => s.setSuspectGuessOpen);

  const [detailSuspect, setDetailSuspect] = useState<Suspect | null>(null);

  const canGuess = evidenceViewed >= 22 && attemptsLeft > 0;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {SUSPECTS.map((s) => (
          <SuspectCard key={s.id} suspect={s} onClick={() => setDetailSuspect(s)} />
        ))}
      </div>

      <div className="pt-2">
        <button
          type="button"
          disabled={!canGuess}
          onClick={() => setSuspectGuessOpen(true)}
          className={`w-full rounded border-2 px-4 py-2.5 font-display text-xs uppercase tracking-[0.2em] transition ${
            canGuess
              ? 'border-[#8B0000] bg-[#8B0000] text-[#E8DCC4] hover:bg-[#6e0000]'
              : 'cursor-not-allowed border-[#4a3b28]/30 bg-transparent text-[#4a3b28]/60'
          }`}
        >
          {attemptsLeft === 0
            ? 'Đã hết cơ hội'
            : evidenceViewed < 22
            ? 'Cần khám xét thêm'
            : 'Đoán hung thủ'}
        </button>
      </div>

      <SuspectDetail suspect={detailSuspect} onClose={() => setDetailSuspect(null)} />
    </div>
  );
}
