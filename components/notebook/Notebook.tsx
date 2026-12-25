// ============================================================================
// components/notebook/Notebook.tsx
// Sổ tay thám tử (mở bằng Tab): 3 tab (Hồ sơ / Ghi chép / Câu hỏi).
// Chỉ lưu ghi chép thô theo thứ tự khám xét — không phân loại, không timeline, không liên kết.
// ============================================================================

'use client';

import { useEffect, useState } from 'react';
// SỬA Ở PROMPT 6/7: Thêm tab "Nghi phạm" (4 tab) và bộ đếm X/24
import { CASE_01 } from '@/lib/case01';
import { useGameStore } from '@/lib/store/useGameStore';
import NotebookSuspectsTab from './NotebookSuspectsTab';

type TabKey = 'case' | 'notes' | 'questions' | 'suspects';

export default function Notebook() {
  const phase = useGameStore((s) => s.phase);
  const notebookOpen = useGameStore((s) => s.notebookOpen);
  const evidenceViewed = useGameStore((s) => s.evidenceViewed);
  const notes = useGameStore((s) => s.notes);
  const answers = useGameStore((s) => s.answers);
  const setNotebookOpen = useGameStore((s) => s.setNotebookOpen);
  const setDeductionOpen = useGameStore((s) => s.setDeductionOpen);

  const [tab, setTab] = useState<TabKey>('notes');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const s = useGameStore.getState();
      if (e.key === 'Tab' && s.phase === 'playing' && !s.examiningId && !s.deductionOpen) {
        e.preventDefault();
        setNotebookOpen(!s.notebookOpen);
      } else if (e.key === 'Escape' && s.notebookOpen) {
        setNotebookOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setNotebookOpen]);

  if (phase !== 'playing' || !notebookOpen) return null;

  const canOpenDeduction = evidenceViewed >= 22;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div
        className="relative flex max-h-[85vh] w-full max-w-2xl flex-col rounded border border-[#8b7355]/60 p-6 text-[#231b12] shadow-2xl"
        style={{ backgroundColor: '#d4c5a0' }}
      >
        {/* Header + Bộ đếm */}
        <div className="flex items-center justify-between border-b border-[#4a3b28]/30 pb-3">
          <h2 className="font-display text-lg tracking-[0.18em] text-[#1a130c]">SỔ TAY THÁM TỬ</h2>
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs font-semibold text-[#4a3b28]">
              Đã khám xét: {evidenceViewed}/24
            </span>
            <button
              type="button"
              onClick={() => setNotebookOpen(false)}
              className="rounded border border-[#4a3b28]/40 px-2.5 py-1 text-xs text-[#231b12] hover:bg-[#4a3b28]/10"
            >
              Đóng
            </button>
          </div>
        </div>

        {/* 3 Tab ngang */}
        <div className="mt-3 flex gap-2 border-b border-[#4a3b28]/20 pb-2">
          <button
            type="button"
            onClick={() => setTab('case')}
            className={`rounded px-3 py-1.5 text-xs font-medium transition ${
              tab === 'case'
                ? 'bg-[#231b12] text-[#d4c5a0]'
                : 'text-[#33271a] hover:bg-[#4a3b28]/10'
            }`}
          >
            Hồ sơ
          </button>
          <button
            type="button"
            onClick={() => setTab('notes')}
            className={`rounded px-3 py-1.5 text-xs font-medium transition ${
              tab === 'notes'
                ? 'bg-[#231b12] text-[#d4c5a0]'
                : 'text-[#33271a] hover:bg-[#4a3b28]/10'
            }`}
          >
            Ghi chép ({notes.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('questions')}
            className={`rounded px-3 py-1.5 text-xs font-medium transition ${
              tab === 'questions'
                ? 'bg-[#231b12] text-[#d4c5a0]'
                : 'text-[#33271a] hover:bg-[#4a3b28]/10'
            }`}
          >
            Câu hỏi
          </button>
          <button
            type="button"
            onClick={() => setTab('suspects')}
            className={`rounded px-3 py-1.5 text-xs font-medium transition ${
              tab === 'suspects'
                ? 'bg-[#231b12] text-[#d4c5a0]'
                : 'text-[#33271a] hover:bg-[#4a3b28]/10'
            }`}
          >
            Nghi phạm (20)
          </button>
        </div>

        {/* Nội dung Tab */}
        <div className="mt-4 flex-1 overflow-y-auto pr-1 text-sm">
          {tab === 'case' && (
            <div className="space-y-2 text-xs leading-relaxed text-[#231b12]">
              <p className="font-mono font-semibold">{CASE_01.code}</p>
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
              <p className="pt-2 italic">{CASE_01.summary}</p>
            </div>
          )}

          {tab === 'notes' && (
            <div className="space-y-3">
              {notes.length === 0 ? (
                <p className="text-xs italic text-[#4a3b28]">Chưa có ghi chép nào.</p>
              ) : (
                notes.map((n, idx) => (
                  <div
                    key={n.id}
                    className="border-b border-[#4a3b28]/20 pb-2 text-xs italic text-[#231b12]"
                  >
                    <span className="font-semibold not-italic">
                      {idx + 1}. {n.name}:
                    </span>{' '}
                    {n.noteText}
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'questions' && (
            <div className="space-y-4">
              {CASE_01.questions.map((q) => {
                const answered = Boolean(answers[q.id]);
                return (
                  <div
                    key={q.id}
                    className="rounded border border-[#4a3b28]/25 bg-[#c9b890]/40 p-3 text-xs"
                  >
                    <p className="font-semibold text-[#1a130c]">{q.title}</p>
                    <p className="mt-1 text-[11px] text-[#4a3b28]">
                      Trạng thái: {answered ? 'Đã trả lời' : 'Chưa trả lời'}
                    </p>
                  </div>
                );
              })}

              <div className="pt-2">
                <button
                  type="button"
                  disabled={!canOpenDeduction}
                  onClick={() => setDeductionOpen(true)}
                  className={`w-full rounded border-2 px-4 py-2.5 font-display text-xs uppercase tracking-[0.2em] transition ${
                    canOpenDeduction
                      ? 'border-[#8B0000] bg-[#8B0000] text-[#E8DCC4] hover:bg-[#6e0000]'
                      : 'cursor-not-allowed border-[#4a3b28]/30 bg-transparent text-[#4a3b28]/50'
                  }`}
                >
                  Mở Bảng suy luận
                </button>
              </div>
            </div>
          )}

          {tab === 'suspects' && <NotebookSuspectsTab />}
        </div>
      </div>
    </div>
  );
}
