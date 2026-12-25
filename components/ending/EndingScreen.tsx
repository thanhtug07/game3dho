// ============================================================================
// components/ending/EndingScreen.tsx
// SỬA Ở PROMPT 4: 3 kết thúc (A: 3/3, B: 1-2/3, C: 0/3).
// Tuyệt đối KHÔNG tiết lộ đáp án đúng/sai, KHÔNG có "Xem lời giải".
// ============================================================================

'use client';

import { useRouter } from 'next/navigation';
import { useGameStore } from '@/lib/store/useGameStore';
import { audioManager } from '@/lib/audio/audioManager';

export default function EndingScreen() {
  const router = useRouter();
  const phase = useGameStore((s) => s.phase);
  const finalScore = useGameStore((s) => s.finalScore);
  const resetGame = useGameStore((s) => s.resetGame);

  if (phase !== 'ended') return null;

  const score = finalScore ?? 0;

  let title = 'ĐÚNG NGHI PHẠM, SAI CÂU CHUYỆN';
  let body: string[] = [
    "Bạn đã chỉ đúng người: Nguyễn Thị T. — bé T. năm xưa. Nhưng bạn đã trả lời sai cả ba câu hỏi. Hồ sơ được đánh dấu 'Đúng nghi phạm — sai diễn biến'.",
  ];

  if (score === 3) {
    title = 'SỰ THẬT ĐƯỢC PHƠI BÀY';
    body = [
      'Bạn đã chỉ đúng: Nguyễn Thị T. — bé T. năm xưa — người con nuôi bị xé mặt khỏi bức ảnh gia đình. Đêm rằm tháng 8 năm 1993, cô quay về gõ cửa. Gia đình không mở. Cô bỏ đi trong đêm. Sáng hôm sau, người ta thấy vết cào trên thành giếng, dây thừng đứt, một chiếc giày trẻ con dưới gầm giường. Gia đình xé ảnh, khóa cửa từ bên trong, và biến mất.',
      'Hồ sơ khép lại. Nhưng câu hỏi vẫn còn đó: Ai đã gõ cửa lúc 3 giờ sáng? Và vì sao không ai dám mở?',
    ];
  } else if (score >= 1) {
    title = 'ĐÚNG NGƯỜI, CHƯA TRỌN CÂU CHUYỆN';
    body = [
      "Bạn đã chỉ đúng người: Nguyễn Thị T. — bé T. năm xưa. Nhưng bạn chưa ghép đủ các mảnh để hiểu trọn câu chuyện. Hồ sơ được đánh dấu 'Đúng nghi phạm — cần làm rõ động cơ và diễn biến'.",
    ];
  }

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
        <h1 className="font-display text-3xl tracking-[0.2em] text-bone sm:text-4xl">{title}</h1>

        <div className="mt-8 space-y-4 text-sm leading-relaxed text-bone">
          {body.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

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
