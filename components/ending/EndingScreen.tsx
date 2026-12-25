// ============================================================================
// components/ending/EndingScreen.tsx
// Màn hình kết thúc khi thu thập đủ 5 manh mối.
// ============================================================================

'use client';

import { useRouter } from 'next/navigation';
import { useGameStore } from '@/lib/store/useGameStore';
import { audioManager } from '@/lib/audio/audioManager';

export default function EndingScreen() {
  const router = useRouter();
  const phase = useGameStore((s) => s.phase);
  const resetGame = useGameStore((s) => s.resetGame);

  if (phase !== 'ended') return null;

  const handleReplay = () => {
    resetGame();
    router.push('/play');
  };

  const handleHome = () => {
    audioManager.stopAmbient();
    resetGame();
    router.push('/');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black px-6 text-center">
      <div className="max-w-xl">
        <h1 className="font-display text-3xl tracking-[0.22em] text-bone sm:text-4xl">
          HỒ SƠ ĐÃ KHÉP LẠI
        </h1>

        <p className="mt-8 text-base leading-relaxed text-bone">
          Bạn đã thu thập đủ 5 manh mối. Nhưng câu hỏi vẫn còn đó: Ai đã gõ cửa lúc 3 giờ sáng? Và
          vì sao khuôn mặt trong bức ảnh lại bị xé mất?
        </p>

        <p className="mt-6 text-sm leading-relaxed text-bone/70">
          Hồ sơ này lấy cảm hứng từ một vụ án hình sự đã xét xử tại Việt Nam (thập niên 1990). Mọi
          nhân vật, tình tiết, địa danh đều hư cấu. Không có tên thật nạn nhân, hung thủ hay địa
          danh thật nào được sử dụng.
        </p>

        <p className="mt-6 text-xs leading-relaxed text-bone/50">
          Nếu bạn hoặc người thân đang gặp khó khăn tâm lý, hãy liên hệ đường dây nóng: 1800 1567
          (miễn phí, 24/7).
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleReplay}
            className="rounded border border-lantern/70 bg-lantern/20 px-6 py-2.5 text-sm font-medium text-bone transition hover:bg-lantern/35"
          >
            Chơi lại
          </button>
          <button
            type="button"
            onClick={handleHome}
            className="rounded border border-bone/30 bg-transparent px-6 py-2.5 text-sm text-bone/80 transition hover:border-bone/60 hover:text-bone"
          >
            Về trang chủ
          </button>
        </div>
      </div>
    </div>
  );
}
