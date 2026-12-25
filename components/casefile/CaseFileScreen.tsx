// ============================================================================
// components/casefile/CaseFileScreen.tsx
// Màn hình mở đầu Hồ sơ vụ án (giấy ố vàng, dấu MẬT, nội dung ngắn gọn gây tò mò).
// ============================================================================

'use client';

import { CASE_01 } from '@/lib/case01';
import { useGameStore } from '@/lib/store/useGameStore';

export default function CaseFileScreen() {
  const phase = useGameStore((s) => s.phase);
  const setPhase = useGameStore((s) => s.setPhase);

  if (phase !== 'casefile') return null;

  const handleEnter = () => {
    setPhase('playing');
    const canvas = document.querySelector('canvas');
    if (canvas && canvas.requestPointerLock) {
      canvas.requestPointerLock();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/90 p-4 sm:p-8">
      <div
        className="relative w-full max-w-2xl rounded border border-[#8b7355]/50 p-6 text-[#231b12] shadow-2xl sm:p-10"
        style={{
          backgroundColor: '#d4c5a0',
          backgroundImage:
            'radial-gradient(circle at 20% 25%, rgba(120, 90, 45, 0.14), transparent 45%), radial-gradient(circle at 80% 75%, rgba(95, 70, 35, 0.12), transparent 40%)',
        }}
      >
        {/* Dấu đỏ MẬT góc phải trên */}
        <div
          className="pointer-events-none absolute right-6 top-6 select-none rounded border-2 border-[#8B0000] px-3 py-1 font-display text-lg font-bold tracking-[0.25em] text-[#8B0000] opacity-80"
          style={{ transform: 'rotate(-15deg)' }}
        >
          MẬT
        </div>

        <p className="font-mono text-[11px] uppercase tracking-widest text-[#4a3b28]">
          {CASE_01.agency}
        </p>
        <p className="mt-1 font-mono text-xs font-semibold text-[#231b12]">{CASE_01.code}</p>

        <h1 className="mt-5 border-b border-[#4a3b28]/30 pb-3 text-center font-display text-2xl tracking-[0.2em] text-[#1a130c] sm:text-3xl">
          {CASE_01.title}
        </h1>

        <div className="mt-5 space-y-1.5 font-mono text-xs text-[#33271a]">
          <p>
            <strong>Thời gian:</strong> {CASE_01.time}
          </p>
          <p>
            <strong>Địa điểm:</strong> {CASE_01.location}
          </p>
          <p>
            <strong>Nạn nhân:</strong> {CASE_01.victims}
          </p>
          <p>
            <strong>Tình trạng:</strong> {CASE_01.status}
          </p>
          <p>
            <strong>Kết luận:</strong> {CASE_01.initialConclusion}
          </p>
          <p>
            <strong>Trạng thái:</strong> {CASE_01.reopened}
          </p>
        </div>

        <p className="mt-5 border-t border-[#4a3b28]/30 pt-4 text-sm italic leading-relaxed text-[#231b12]">
          &ldquo;{CASE_01.summary}&rdquo;
        </p>

        <ul className="mt-4 list-disc space-y-1 pl-5 text-xs text-[#33271a]">
          {CASE_01.mysteries.map((m, idx) => (
            <li key={idx}>{m}</li>
          ))}
        </ul>

        <div className="mt-5 rounded border border-[#8B0000]/50 bg-[#8B0000]/5 p-4">
          <p className="font-display text-xs uppercase tracking-[0.2em] text-[#8B0000]">
            Ba câu hỏi cần trả lời
          </p>
          <ul className="mt-2 space-y-1 text-xs font-medium text-[#231b12]">
            {CASE_01.questions.map((q) => (
              <li key={q.id}>{q.title}</li>
            ))}
          </ul>
        </div>

        <p className="mt-4 text-center text-xs italic text-[#4a3b28]">
          Khám xét hiện trường. Ghi chép. Suy luận. Không ai giúp bạn.
        </p>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={handleEnter}
            className="rounded border-2 border-[#8B0000] bg-transparent px-8 py-2.5 font-display text-sm font-semibold uppercase tracking-[0.2em] text-[#8B0000] transition hover:bg-[#8B0000]/10"
          >
            Vào hiện trường
          </button>
        </div>
      </div>
    </div>
  );
}
