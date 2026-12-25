// ============================================================================
// app/case/[slug]/page.tsx
// Trang chi tiết từng hồ sơ (pre-render 3 slug bằng generateStaticParams).
// ============================================================================

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CASE_FILES } from '@/lib/cases';
import CaseDisclaimer from '@/components/cases/CaseDisclaimer';

export function generateStaticParams() {
  return CASE_FILES.map((c) => ({ slug: c.slug }));
}

export default function CaseDetailPage({ params }: { params: { slug: string } }) {
  const item = CASE_FILES.find((c) => c.slug === params.slug);
  if (!item) notFound();

  return (
    <main className="min-h-screen bg-night px-6 py-16 text-bone">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-center gap-3 text-xs text-bone/60">
          <span>
            {item.region} · {item.year}
          </span>
          <span className="rounded border border-blood/60 bg-blood/20 px-2.5 py-0.5 text-[11px] font-semibold text-red-300">
            {item.contentWarning}
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl tracking-[0.12em] text-bone sm:text-4xl">
          {item.title}
        </h1>

        <p className="mt-3 text-xs italic text-lantern/80">{item.inspiredBy}</p>

        <p className="mt-6 text-base leading-relaxed text-bone/90">{item.summary}</p>

        <div className="mt-8">
          <div className="text-xs uppercase tracking-[0.2em] text-bone/50">Chi tiết nổi bật</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {item.keyMotifs.map((motif) => (
              <span
                key={motif}
                className="rounded border border-bone/20 bg-black/40 px-3 py-1 text-xs text-bone/80"
              >
                {motif}
              </span>
            ))}
          </div>
        </div>

        <CaseDisclaimer />

        <div className="mt-8">
          <Link
            href="/cases"
            className="inline-block rounded border border-bone/30 px-5 py-2.5 text-xs text-bone/85 transition hover:border-bone/60 hover:text-bone"
          >
            Quay lại danh sách hồ sơ
          </Link>
        </div>
      </div>
    </main>
  );
}
