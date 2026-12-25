// ============================================================================
// components/suspects/SuspectGuessScreen.tsx
// Màn hình "Đoán hung thủ" (Prompt 7: 3 cơ hội, sai 3 lần = GAME OVER).
// ============================================================================

'use client';

import { useState } from 'react';
import { SUSPECTS } from '@/lib/suspects';
import { checkSuspect } from '@/lib/answers';
import { useGameStore } from '@/lib/store/useGameStore';
import { audioManager } from '@/lib/audio/audioManager';
import SuspectCard from './SuspectCard';
import AttemptCounter from './AttemptCounter';
import WrongGuessModal from './WrongGuessModal';
import CorrectGuessModal from './CorrectGuessModal';

export default function SuspectGuessScreen() {
  const phase = useGameStore((s) => s.phase);
  const suspectGuessOpen = useGameStore((s) => s.suspectGuessOpen);
  const attemptsLeft = useGameStore((s) => s.attemptsLeft);
  const selectedSuspect = useGameStore((s) => s.selectedSuspect);
  const setSelectedSuspect = useGameStore((s) => s.setSelectedSuspect);
  const setSuspectGuessOpen = useGameStore((s) => s.setSuspectGuessOpen);
  const decrementAttempt = useGameStore((s) => s.decrementAttempt);
  const setSuspectStatus = useGameStore((s) => s.setSuspectStatus);
  const setDeductionOpen = useGameStore((s) => s.setDeductionOpen);

  const [modalState, setModalState] = useState<'none' | 'wrong' | 'correct'>('none');

  if (phase !== 'playing' || !suspectGuessOpen) return null;

  const handleConfirm = async () => {
    if (!selectedSuspect) return;
    const isRight = await checkSuspect(selectedSuspect);
    if (isRight) {
      audioManager.playClueCollect();
      setSuspectStatus('correct');
      setModalState('correct');
    } else {
      audioManager.playFlashlightClick();
      decrementAttempt();
      const remaining = useGameStore.getState().attemptsLeft;
      if (remaining > 0) {
        setModalState('wrong');
      } else {
        setSuspectGuessOpen(false);
      }
    }
  };

  const handleContinue = () => {
    setModalState('none');
    setSuspectGuessOpen(false);
    setDeductionOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/90 p-4 backdrop-blur-sm">
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col rounded border border-bone/25 bg-night p-6 text-bone shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-bone/20 pb-3">
          <h2 className="font-display text-xl tracking-[0.18em] text-bone">AI LÀ HUNG THỦ?</h2>
          <AttemptCounter attemptsLeft={attemptsLeft} />
        </div>

        <div className="mt-4 grid flex-1 grid-cols-2 gap-3 overflow-y-auto pr-1 sm:grid-cols-4 md:grid-cols-5">
          {SUSPECTS.map((s) => (
            <SuspectCard
              key={s.id}
              suspect={s}
              compact
              selected={selectedSuspect === s.id}
              onClick={() => setSelectedSuspect(s.id)}
            />
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-bone/20 pt-4">
          <button
            type="button"
            onClick={() => setSuspectGuessOpen(false)}
            className="rounded border border-bone/30 px-4 py-2 text-xs text-bone/80 hover:border-bone/60"
          >
            Quay lại
          </button>
          <button
            type="button"
            disabled={!selectedSuspect}
            onClick={handleConfirm}
            className={`rounded border-2 px-6 py-2 font-display text-xs uppercase tracking-[0.2em] transition ${
              selectedSuspect
                ? 'border-[#8B0000] bg-[#8B0000] text-bone hover:bg-[#6e0000]'
                : 'cursor-not-allowed border-bone/20 text-bone/35'
            }`}
          >
            Xác nhận
          </button>
        </div>
      </div>

      {modalState === 'wrong' && (
        <WrongGuessModal attemptsLeft={attemptsLeft} onRetry={() => setModalState('none')} />
      )}
      {modalState === 'correct' && <CorrectGuessModal onContinue={handleContinue} />}
    </div>
  );
}
