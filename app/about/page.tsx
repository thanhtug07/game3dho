// ============================================================================
// app/about/page.tsx
// Trang Giới thiệu dự án, pháp lý nội dung, hỗ trợ tâm lý và công nghệ.
// ============================================================================

import Link from 'next/link';

export const metadata = {
  title: 'Về dự án | HỒ SƠ BÓNG ĐÊM',
  description: 'Thông tin về dự án game kinh dị tâm lý 3D Hồ Sơ Bóng Đêm.',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-night px-6 py-16 text-bone">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h1 className="font-display text-3xl tracking-[0.18em] text-bone">VỀ DỰ ÁN</h1>
          <Link
            href="/"
            className="rounded border border-bone/25 px-4 py-2 text-xs text-bone/80 transition hover:border-bone/50 hover:text-bone"
          >
            Về trang chủ
          </Link>
        </div>

        <section className="space-y-4 text-sm leading-relaxed text-bone/85">
          <p>
            <strong className="text-bone">Mục đích giáo dục:</strong> Hồ Sơ Bóng Đêm là một demo
            game kinh dị tâm lý nhằm khám phá cách kể chuyện bằng nỗi sợ, không nhằm tái hiện bất
            kỳ vụ án cụ thể nào.
          </p>

          <p>
            <strong className="text-bone">Tôn trọng nạn nhân:</strong> Chúng tôi không sử dụng tên
            thật, địa danh thật, ngày tháng chính xác hay mô tả chi tiết hành vi phạm tội. Mọi nhân
            vật đều hư cấu.
          </p>

          <p className="rounded border border-blood/50 bg-blood/15 p-4 text-red-200">
            <strong>Cảnh báo nội dung:</strong> Nội dung tâm lý kinh dị, 16+. Không phù hợp người
            nhạy cảm với âm thanh đột ngột hoặc không gian tối.
          </p>

          <p className="rounded border border-lantern/40 bg-lantern/10 p-4 text-bone">
            <strong>Hỗ trợ tâm lý:</strong> Nếu bạn hoặc người thân đang gặp khó khăn tâm lý, hãy
            liên hệ đường dây nóng: <strong>1800 1567</strong> (miễn phí, 24/7) hoặc đến cơ sở y tế
            gần nhất.
          </p>

          <p>
            <strong className="text-bone">Công nghệ:</strong> Xây dựng bằng Next.js 14, Three.js,
            React Three Fiber, Howler.js. Deploy trên Vercel. Không có backend, không thu thập dữ
            liệu người chơi.
          </p>

          <p className="text-bone/65">
            <strong className="text-bone/85">Liên hệ:</strong> contact@example.com (placeholder).
          </p>
        </section>
      </div>
    </main>
  );
}
