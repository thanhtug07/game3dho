// ============================================================================
// components/ending/GameOverScreen.tsx
// Màn hình FAIL khi đoán sai hung thủ 3 lần (Prompt 7).
// ============================================================================

'use client';

import { useRouter } from 'next/navigation';
import { useGameStore } from '@/lib/store/useGameStore';
import { audioManager } from '@/lib/audio/audioManager';

export default function GameOverScreen() {
  const router = useRouter();
  const gameOver = useGameStore((s) => s.gameOver);
  const resetGame = useGameStore((s) => s.resetGame);

  if (!gameOver) return null;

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
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black px-6 py-12 text-center">
      <div className="max-w-xl">
        <h1 className="font-display text-3xl tracking-[0.2em] text-[#8B0000] sm:text-4xl">
          HỒ SƠ KHÉP LẠI TRONG IM LẶNG
        </h1>

        <p className="mt-8 text-sm leading-relaxed text-bone">
          Bạn đã chỉ sai ba lần. Hồ sơ bị đóng lại vĩnh viễn. Ngôi nhà cuối ngõ vẫn giữ bí mật của
          nó — và sẽ không ai mở lại lần nữa.
        </p>

        <p className="mt-8 text-xs leading-relaxed text-bone/65">
          Hồ sơ này lấy cảm hứng từ một vụ án hình sự đã xét xử tại Việt Nam (thập niên 1990). Mọi
          nhân vật, tình tiết, địa danh đều hư cấu. Không có tên thật nạn nhân, hung thủ hay địa
          danh thật nào được sử dụng.
        </p>

        <p className="mt-4 text-xs leading-relaxed text-bone/50">
          Nếu bạn hoặc người thân đang gặp khó khăn tâm lý, hãy liên hệ đường dây nóng: 1800 1567
          (miễn phí, 24/7).
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleReplay}
            className="rounded border border-[#8B0000] bg-[#8B0000]/25 px-6 py-2.5 text-sm font-medium text-bone transition hover:bg-[#8B0000]/45"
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
