// ============================================================================
// app/page.tsx
// Landing page: nền tối + vignette + noise, header logo, hero (tiêu đề flicker,
// subtitle, 2 CTA), khu vực disclaimer bắt buộc hiển thị, footer.
// Server component thuần (không cần JS phía client).
// ============================================================================

import Link from 'next/link';
import { Footer } from '@/components/ui/Footer';
import { DISCLAIMER, GAME_TITLE } from '@/lib/constants';

// Nhiễu hạt rất nhẹ bằng SVG feTurbulence dạng data URI (không dùng ảnh ngoài)
const NOISE_URI =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.05 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

export default function HomePage() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden">
      {/* Nền gradient tối #0A0A0F -> #1A1A22 */}
      <div
        className="pointer-events-none absolute inset-0 -z-20"
        style={{ background: 'linear-gradient(180deg, #0A0A0F 0%, #1A1A22 100%)' }}
      />
      {/* Vignette: tối dần về mép bằng radial-gradient */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 0%, rgba(10,10,15,0.85) 75%, #0A0A0F 100%)',
        }}
      />
      {/* Overlay nhiễu hạt */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-60"
        style={{ backgroundImage: NOISE_URI }}
      />

      {/* Header */}
      <header className="relative z-10 px-6 pt-6 md:px-10">
        <div className="font-display text-[14px] uppercase tracking-[0.3em] text-bone md:text-[18px]">
          {GAME_TITLE}
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
        <h1 className="animate-flicker font-display text-4xl uppercase leading-tight tracking-[0.25em] text-white/95 sm:text-5xl md:text-6xl">
          {GAME_TITLE}
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-bone/80 md:text-lg">
          Điều tra những vụ án chưa có lời giải — bằng chính nỗi sợ của bạn.
        </p>

        <div className="mt-10 flex w-full max-w-md flex-col gap-4 sm:flex-row sm:justify-center">
          {/* CTA chính: viền blood, nền trong suốt, hover blood/10 */}
          <Link
            href="/play"
            className="flex-1 rounded-[4px] border border-blood bg-transparent px-6 py-3 text-center font-display text-sm uppercase tracking-[0.2em] text-bone transition-colors duration-300 hover:bg-blood/10"
          >
            Bắt đầu điều tra
          </Link>
          {/* CTA phụ: sẽ 404 ở GĐ 1 — chấp nhận được */}
          <Link
            href="/cases"
            className="flex-1 rounded-[4px] border border-ash bg-transparent px-6 py-3 text-center font-display text-sm uppercase tracking-[0.2em] text-bone/80 transition-colors duration-300 hover:bg-ash/20"
          >
            Xem hồ sơ
          </Link>
        </div>

        {/* Disclaimer: bắt buộc hiển thị, không ẩn */}
        <div className="mt-12 w-full max-w-xl rounded-[4px] border border-ash p-4 text-left">
          <div className="mb-2 flex items-center gap-3">
            <span className="inline-flex items-center rounded-[2px] bg-blood px-2 py-0.5 text-[11px] font-bold tracking-wider text-bone">
              16+
            </span>
            <span className="font-display text-[11px] uppercase tracking-[0.2em] text-bone/70">
              Cảnh báo nội dung
            </span>
          </div>
          <p className="text-[12px] leading-relaxed text-bone/70">{DISCLAIMER}</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
