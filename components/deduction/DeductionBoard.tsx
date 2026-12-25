// ============================================================================
// components/deduction/DeductionBoard.tsx
// Bảng suy luận: 3 câu hỏi × 3 đáp án, tất cả đều mở (không khóa, không gợi ý).
// Nhấn "Khép hồ sơ" → xác nhận → tính điểm ngầm → EndingScreen.
// ============================================================================

'use client';

import { useEffect, useState } from 'react';
import { CASE_01 } from '@/lib/case01';
import { evaluateAnswers } from '@/lib/answers';
import { useGameStore } from '@/lib/store/useGameStore';
import { audioManager } from '@/lib/audio/audioManager';

export default function DeductionBoard() {
// SỬA Ở PROMPT 7: Chặn mở DeductionBoard nếu chưa đoán đúng hung thủ.
  const phase = useGameStore((s) => s.phase);
  const deductionOpen = useGameStore((s) => s.deductionOpen);
  const suspectStatus = useGameStore((s) => s.suspectStatus);
  const deductionJumpscareDone = useGameStore((s) => s.deductionJumpscareDone);
  const answers = useGameStore((s) => s.answers);
  const setAnswer = useGameStore((s) => s.setAnswer);
  const setDeductionOpen = useGameStore((s) => s.setDeductionOpen);
  const markDeductionJumpscareDone = useGameStore((s) => s.markDeductionJumpscareDone);
  const setJumpscareFlicker = useGameStore((s) => s.setJumpscareFlicker);
  const finishCase = useGameStore((s) => s.finishCase);

  const [confirming, setConfirming] = useState(false);

  // Jumpscare nhẹ 1 lần duy nhất khi mở Bảng suy luận lần đầu
  useEffect(() => {
    if (deductionOpen && !deductionJumpscareDone) {
      markDeductionJumpscareDone();
      audioManager.playReverseScream();
      setJumpscareFlicker(true);
      const t = window.setTimeout(() => {
        setJumpscareFlicker(false);
      }, 300);
      return () => window.clearTimeout(t);
    }
  }, [deductionOpen, deductionJumpscareDone, markDeductionJumpscareDone, setJumpscareFlicker]);

  if (phase !== 'playing' || !deductionOpen) return null;

  if (suspectStatus !== 'correct') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm">
        <div className="w-full max-w-sm rounded border border-bone/30 bg-night p-6 text-center text-bone shadow-2xl">
          <p className="text-sm">Bạn phải chỉ ra hung thủ trước.</p>
          <button
            type="button"
            onClick={() => setDeductionOpen(false)}
            className="mt-5 rounded border border-bone/30 px-5 py-2 text-xs text-bone/80 hover:border-bone/60"
          >
            Quay lại
          </button>
        </div>
      </div>
    );
  }

  const allAnswered = Boolean(answers.q1 && answers.q2 && answers.q3);

  const handleCloseCase = async () => {
    const score = await evaluateAnswers(answers);
    setConfirming(false);
    finishCase(score);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/85 p-4 backdrop-blur-sm">
      <div
        className="w-full max-w-2xl rounded border-2 border-[#5a3d23] p-6 text-bone shadow-2xl sm:p-8"
        style={{ backgroundColor: '#2a1f18' }}
      >
        <div className="flex items-center justify-between border-b border-bone/20 pb-3">
          <h2 className="font-display text-xl tracking-[0.18em] text-bone">BẢNG SUY LUẬN</h2>
          <button
            type="button"
            onClick={() => setDeductionOpen(false)}
            className="rounded border border-bone/30 px-3 py-1 text-xs text-bone/80 hover:border-bone/60 hover:text-bone"
          >
            Quay lại
          </button>
        </div>

        <div className="mt-6 space-y-6">
          {CASE_01.questions.map((q) => (
            <div key={q.id} className="space-y-2.5">
              <h3 className="font-display text-base text-bone">{q.title}</h3>
              <div className="space-y-2">
                {q.options.map((opt) => {
                  const selected = answers[q.id] === opt.key;
                  return (
                    <label
                      key={opt.key}
                      className={`flex cursor-pointer items-center gap-3 rounded border px-4 py-2.5 text-sm transition ${
                        selected
                          ? 'border-bone bg-bone/15 text-bone'
                          : 'border-bone/20 bg-black/25 text-bone/80 hover:border-bone/40'
                      }`}
                    >
                      <input
                        type="radio"
                        name={q.id}
                        value={opt.key}
                        checked={selected}
                        onChange={() => setAnswer(q.id, opt.key)}
                        className="accent-[#8B0000]"
                      />
                      <span>{opt.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <button
            type="button"
            disabled={!allAnswered}
            onClick={() => setConfirming(true)}
            className={`rounded border-2 px-6 py-2.5 font-display text-xs uppercase tracking-[0.2em] transition ${
              allAnswered
                ? 'border-[#8B0000] bg-[#8B0000] text-bone hover:bg-[#6e0000]'
                : 'cursor-not-allowed border-bone/20 text-bone/35'
            }`}
          >
            Khép hồ sơ
          </button>
        </div>
      </div>

      {/* Modal xác nhận khép hồ sơ */}
      {confirming && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="w-full max-w-sm rounded border border-bone/30 bg-night p-6 text-center shadow-2xl">
            <p className="text-sm leading-relaxed text-bone">
              Bạn có chắc muốn khép hồ sơ? Không thể thay đổi sau khi chọn.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={handleCloseCase}
                className="rounded border border-[#8B0000] bg-[#8B0000] px-5 py-2 text-xs font-medium text-bone hover:bg-[#6e0000]"
              >
                Khép hồ sơ
              </button>
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="rounded border border-bone/30 px-5 py-2 text-xs text-bone/80 hover:border-bone/60"
              >
                Quay lại
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
