// ============================================================================
// components/examine/ExamineMode.tsx
// Chế độ khám xét vật thể: xoay bằng chuột (±45°), đọc text khách quan bên phải,
// tự động ghi vào sổ tay sau 1.5 giây (không highlight, không đánh giá).
// ============================================================================

'use client';

import { useEffect, useState } from 'react';
import { EVIDENCE_ITEMS } from '@/lib/evidence';
import { useGameStore } from '@/lib/store/useGameStore';

export default function ExamineMode() {
  const examiningId = useGameStore((s) => s.examiningId);
  const closeExamine = useGameStore((s) => s.closeExamine);
  const startExamine = useGameStore((s) => s.startExamine);
  const recordEvidence = useGameStore((s) => s.recordEvidence);

  const [rotY, setRotY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [lastX, setLastX] = useState(0);
  const [recorded, setRecorded] = useState(false);

  const item = EVIDENCE_ITEMS.find((e) => e.id === examiningId);

  useEffect(() => {
    setRotY(0);
    setRecorded(false);
    if (!examiningId) return;

    // Tự động ghi vào sổ tay sau 1.5 giây đọc text
    const timer = window.setTimeout(() => {
      recordEvidence(examiningId);
      setRecorded(true);
    }, 1500);

    return () => window.clearTimeout(timer);
  }, [examiningId, recordEvidence]);

  useEffect(() => {
    if (!examiningId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeExamine();
      } else if (e.code === 'KeyE' && examiningId === 'ev_diary' && recorded) {
        startExamine('ev_letter');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [examiningId, recorded, closeExamine, startExamine]);

  if (!examiningId || !item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm"
      onMouseMove={(e) => {
        if (!dragging) return;
        const dx = e.clientX - lastX;
        setLastX(e.clientX);
        setRotY((prev) => Math.max(-45, Math.min(45, prev + dx * 0.4)));
      }}
      onMouseUp={() => setDragging(false)}
    >
      <div className="flex w-full max-w-4xl flex-col items-center gap-8 md:flex-row md:justify-between">
        {/* Khung vật thể ở giữa — kéo chuột để xoay ±45° */}
        <div
          onMouseDown={(e) => {
            setDragging(true);
            setLastX(e.clientX);
          }}
          className="flex h-64 w-64 cursor-grab items-center justify-center rounded border border-bone/20 bg-night/90 p-6 text-center shadow-2xl active:cursor-grabbing sm:h-72 sm:w-72"
          style={{
            transform: `perspective(600px) rotateY(${rotY}deg)`,
            transition: dragging ? 'none' : 'transform 0.2s ease-out',
          }}
        >
          <div>
            <div className="font-display text-lg tracking-wider text-bone">{item.name}</div>
            <div className="mt-2 text-[11px] text-bone/45">Kéo chuột để xoay</div>
          </div>
        </div>

        {/* Panel thông tin bên phải */}
        <div className="w-full max-w-md rounded border border-bone/20 bg-black/85 p-6 text-bone shadow-2xl">
          <h2 className="font-display text-[14px] uppercase tracking-[0.18em] text-bone">
            {item.name}
          </h2>
          <p className="mt-3 text-[12px] leading-relaxed text-bone/80">{item.examineText}</p>

          {examiningId === 'ev_diary' && recorded && (
            <div className="mt-4 border-t border-bone/15 pt-3">
              <p className="text-xs italic text-bone/75">Có một tờ giấy kẹp bên trong.</p>
              <button
                type="button"
                onClick={() => startExamine('ev_letter')}
                className="mt-2 rounded border border-bone/30 px-3 py-1.5 text-xs text-bone hover:border-bone/60"
              >
                Xem tờ giấy [E]
              </button>
            </div>
          )}

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={closeExamine}
              className="rounded border border-bone/30 px-4 py-1.5 text-xs text-bone/80 transition hover:border-bone/60 hover:text-bone"
            >
              Đóng (ESC)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
