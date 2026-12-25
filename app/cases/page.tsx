// ============================================================================
// app/cases/page.tsx
// Trang danh sách 3 hồ sơ vụ án hư cấu (1 cột mobile, 3 cột desktop).
// ============================================================================

import Link from 'next/link';
import { CASE_FILES } from '@/lib/cases';
import CaseCard from '@/components/cases/CaseCard';

export const metadata = {
  title: 'Hồ sơ vụ án | HỒ SƠ BÓNG ĐÊM',
  description: 'Danh sách 3 hồ sơ hư cấu lấy cảm hứng từ bối cảnh tâm lý — xã hội.',
};

export default function CasesPage() {
  return (
    <main className="min-h-screen bg-night px-6 py-16 text-bone">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-lantern/80">Lưu trữ</p>
            <h1 className="mt-1 font-display text-3xl tracking-[0.15em] text-bone">
              HỒ SƠ VỤ ÁN
            </h1>
          </div>
          <Link
            href="/"
            className="rounded border border-bone/25 px-4 py-2 text-xs text-bone/80 transition hover:border-bone/50 hover:text-bone"
          >
            Về trang chủ
          </Link>
        </div>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-bone/70">
          Các hồ sơ dưới đây đều hư cấu, không sử dụng tên thật, địa danh thật hay ngày tháng chính
          xác. Nội dung tâm lý kinh dị, phù hợp người từ 16 tuổi trở lên.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CASE_FILES.map((item) => (
            <CaseCard key={item.slug} item={item} />
          ))}
        </div>
      </div>
    </main>
  );
}
