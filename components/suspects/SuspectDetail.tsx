// ============================================================================
// components/suspects/SuspectDetail.tsx
// Modal chi tiết nghi phạm (ảnh lớn + lời khai + tiền sử).
// ============================================================================

'use client';

import { useMemo } from 'react';
import { Suspect } from '@/lib/types/suspect';
import { generatePortrait } from '@/lib/portrait';

export default function SuspectDetail({
  suspect,
  onClose,
}: {
  suspect: Suspect | null;
  onClose: () => void;
}) {
  const portraitUrl = useMemo(
    () => (suspect ? generatePortrait(suspect.photoSeed, suspect.gender) : ''),
    [suspect],
  );

  if (!suspect) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded border border-bone/25 bg-night p-6 text-bone shadow-2xl">
        <div className="flex gap-4">
          <img
            src={portraitUrl}
            alt={suspect.name}
            className="h-32 w-28 rounded border border-bone/20 object-cover grayscale contrast-125"
          />
          <div className="space-y-1 text-xs">
            <h3 className="font-display text-lg text-bone">{suspect.name}</h3>
            <p className="text-bone/75">
              {suspect.age} tuổi · {suspect.occupation}
            </p>
            <p className="text-bone/75">
              <strong>Quan hệ:</strong> {suspect.relationship}
            </p>
            <p className="text-bone/75">
              <strong>Tiền sử:</strong> {suspect.criminalRecord ?? 'Không'}
            </p>
          </div>
        </div>

        <div className="mt-4 rounded border border-bone/15 bg-black/40 p-3 text-xs leading-relaxed text-bone/85">
          <div className="mb-1 text-[10px] uppercase tracking-widest text-bone/50">Lời khai</div>
          &ldquo;{suspect.alibi}&rdquo;
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-bone/30 px-4 py-1.5 text-xs text-bone/80 hover:border-bone/60 hover:text-bone"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
}
