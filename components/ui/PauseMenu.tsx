// ============================================================================
// components/ui/PauseMenu.tsx
// Menu tạm dừng khi nhấn ESC trong lúc chơi.
// ============================================================================

'use client';

// SỬA Ở GĐ 3: Thêm AudioSettings (3 slider) và nút Tắt hiệu ứng PostFX
import { useRouter } from 'next/navigation';
import { useGameStore } from '@/lib/store/useGameStore';
import { audioManager } from '@/lib/audio/audioManager';
import AudioSettings from '@/components/audio/AudioSettings';

export default function PauseMenu({
  postFXDisabled = false,
  onTogglePostFX,
}: {
  postFXDisabled?: boolean;
  onTogglePostFX?: () => void;
}) {
  const router = useRouter();
  const phase = useGameStore((s) => s.phase);
  const setPhase = useGameStore((s) => s.setPhase);
  const resetGame = useGameStore((s) => s.resetGame);

  if (phase !== 'paused') return null;

  const handleResume = () => {
    setPhase('playing');
    const canvas = document.querySelector('canvas');
    if (canvas && canvas.requestPointerLock) {
      canvas.requestPointerLock();
    }
  };

  const handleRestart = () => {
    resetGame();
    const canvas = document.querySelector('canvas');
    if (canvas && canvas.requestPointerLock) {
      canvas.requestPointerLock();
    }
  };

  const handleHome = () => {
    audioManager.stopAmbient();
    resetGame();
    router.push('/');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="w-[90%] max-w-sm rounded border border-bone/25 bg-night/95 p-8 text-center shadow-2xl">
        <h2 className="font-display text-2xl tracking-[0.2em] text-bone">TẠM DỪNG</h2>
        <div className="mt-6 flex flex-col gap-3">
          <button
            type="button"
            onClick={handleResume}
            className="rounded border border-lantern/60 bg-lantern/15 px-5 py-2.5 text-sm font-medium text-bone transition hover:bg-lantern/30"
          >
            Tiếp tục
          </button>
          <button
            type="button"
            onClick={handleRestart}
            className="rounded border border-bone/25 bg-transparent px-5 py-2.5 text-sm text-bone/80 transition hover:border-bone/50 hover:text-bone"
          >
            Chơi lại từ đầu
          </button>
          <button
            type="button"
            onClick={handleHome}
            className="rounded border border-bone/25 bg-transparent px-5 py-2.5 text-sm text-bone/80 transition hover:border-bone/50 hover:text-bone"
          >
            Về trang chủ
          </button>
        </div>
        <AudioSettings />
        {onTogglePostFX && (
          <button
            type="button"
            onClick={onTogglePostFX}
            className="mt-4 w-full rounded border border-bone/20 bg-transparent px-4 py-2 text-xs text-bone/70 transition hover:border-bone/40 hover:text-bone"
          >
            {postFXDisabled ? 'Bật hiệu ứng hình ảnh' : 'Tắt hiệu ứng hình ảnh (máy yếu)'}
          </button>
        )}
      </div>
    </div>
  );
}
