// ============================================================================
// components/cases/CaseCard.tsx
// Card hiển thị tóm tắt 1 hồ sơ vụ án hư cấu trên trang /cases.
// ============================================================================

import Link from 'next/link';
import { CaseFile } from '@/lib/cases';

export default function CaseCard({ item }: { item: CaseFile }) {
  return (
    <article className="flex flex-col justify-between rounded border border-bone/15 bg-black/50 p-6 transition hover:border-lantern/40">
      <div>
        <div className="flex items-center justify-between gap-2 text-xs text-bone/60">
          <span>
            {item.region} · {item.year}
          </span>
          <span className="rounded border border-blood/60 bg-blood/20 px-2 py-0.5 text-[10px] font-semibold text-red-300">
            {item.contentWarning}
          </span>
        </div>

        <h2 className="mt-3 font-display text-xl tracking-wide text-bone">{item.title}</h2>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-bone/75">{item.summary}</p>
      </div>

      <div className="mt-6">
        <Link
          href={`/case/${item.slug}`}
          className="inline-block rounded border border-lantern/50 bg-lantern/10 px-4 py-2 text-xs font-medium text-lantern transition hover:bg-lantern/25"
        >
          Xem hồ sơ
        </Link>
      </div>
    </article>
  );
}
