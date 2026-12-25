// ============================================================================
// components/suspects/SuspectCard.tsx
// Card 1 nghi phạm: ảnh chân dung procedural + tên + tuổi + nghề.
// ============================================================================

'use client';

import { useMemo } from 'react';
import { Suspect } from '@/lib/types/suspect';
import { generatePortrait } from '@/lib/portrait';

export default function SuspectCard({
  suspect,
  selected = false,
  compact = false,
  onClick,
}: {
  suspect: Suspect;
  selected?: boolean;
  compact?: boolean;
  onClick?: () => void;
}) {
  const portraitUrl = useMemo(
    () => generatePortrait(suspect.photoSeed, suspect.gender),
    [suspect.photoSeed, suspect.gender],
  );

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex flex-col items-center rounded border p-2.5 text-center transition ${
        selected
          ? 'border-[#8B0000] bg-[#8B0000]/20 text-bone'
          : 'border-[#4a3b28]/35 bg-black/30 text-bone hover:border-bone/50'
      }`}
    >
      <img
        src={portraitUrl}
        alt={suspect.name}
        className={`rounded object-cover grayscale contrast-125 ${
          compact ? 'h-16 w-14' : 'h-24 w-20'
        }`}
      />
      <div className="mt-2 font-display text-[12px] leading-tight">{suspect.name}</div>
      {!compact && (
        <div className="mt-0.5 text-[10px] text-bone/65">
          {suspect.age}t · {suspect.occupation}
        </div>
      )}
    </button>
  );
}
