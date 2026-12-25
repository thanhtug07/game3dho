// ============================================================================
// components/ui/Footer.tsx
// Footer 3 cột trên desktop, 1 cột trên mobile. Có dòng disclaimer ngắn.
// ============================================================================

import Link from 'next/link';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-ash/40 px-4 py-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 text-center sm:grid sm:grid-cols-3 sm:text-left">
        {/* Cột 1: bản quyền */}
        <div className="text-xs leading-relaxed text-bone/50">
          Hồ Sơ Bóng Đêm © 2025
          <br />
          Demo phi thương mại
        </div>

        {/* Cột 2: liên kết placeholder */}
        <div className="flex flex-col gap-2 text-xs text-bone/60">
          <Link href="/about" className="transition-colors hover:text-bone">
            Về dự án
          </Link>
          <Link href="/cases" className="transition-colors hover:text-bone">
            Hồ sơ vụ án
          </Link>
          <a href="#" className="transition-colors hover:text-bone">
            Liên hệ
          </a>
        </div>

        {/* Cột 3: tech stack */}
        <div className="text-xs leading-relaxed text-bone/50 sm:text-right">
          Made with Next.js + Three.js.
          <br />
          Deploy on Vercel.
        </div>
      </div>

      {/* Disclaimer ngắn */}
      <p className="mx-auto mt-6 max-w-3xl text-center text-[11px] leading-relaxed text-bone/40">
        Nội dung hư cấu, lấy cảm hứng từ các vụ án đã xét xử. Không phù hợp trẻ
        dưới 16 tuổi. Không mô tả chi tiết hành vi phạm tội.
      </p>
    </footer>
  );
}
