// ============================================================================
// app/not-found.tsx
// Trang 404: nền tối, thông điệp "404 — Hồ sơ không tồn tại", nút về trang chủ.
// ============================================================================

import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 bg-night px-6 text-center">
      <div className="space-y-3">
        <p className="font-display text-5xl tracking-[0.2em] text-blood">404</p>
        <h1 className="font-display text-xl tracking-[0.15em] text-bone">
          Hồ sơ không tồn tại
        </h1>
      </div>
      <Link
        href="/"
        className="rounded-[4px] border border-blood bg-transparent px-6 py-3 font-display text-sm uppercase tracking-[0.2em] text-bone transition-colors duration-300 hover:bg-blood/10"
      >
        Về trang chủ
      </Link>
    </main>
  );
}
