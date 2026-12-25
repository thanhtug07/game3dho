// ============================================================================
// app/play/page.tsx
// Trang chơi: dynamic import GameCanvas (ssr:false) để three.js chỉ chạy trên client.
// Lần đầu vào: hiện DisclaimerModal, đọc/ghi localStorage key hsb_demo_accepted_v1.
// Modal chỉ đóng khi người dùng bấm "Tôi hiểu"; "Quay lại" đưa về trang chủ.
// ============================================================================

'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
// SỬA Ở GĐ 2: Nhấn ESC khi đang chơi mở PauseMenu thay vì thoát thẳng về /
import DisclaimerModal from '@/components/ui/DisclaimerModal';
import { STORAGE_KEY_ACCEPTED } from '@/lib/constants';
import { useGameStore } from '@/lib/store/useGameStore';

// GameCanvas kéo theo three.js + R3F: chỉ tải ở client
const GameCanvas = dynamic(() => import('@/components/scene/GameCanvas'), {
  ssr: false,
  loading: () => null,
});

export default function PlayPage() {
  const router = useRouter();
  // null = chưa đọc localStorage (tránh hydration mismatch), true/false sau khi đọc
  const [accepted, setAccepted] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      setAccepted(window.localStorage.getItem(STORAGE_KEY_ACCEPTED) === 'true');
    } catch {
      // Trình duyệt chặn localStorage: coi như chưa xác nhận, vẫn hiện modal
      setAccepted(false);
    }
  }, []);

  const handleAccept = useCallback(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_ACCEPTED, 'true');
    } catch {
      // Bỏ qua lỗi ghi storage; phiên hiện tại vẫn cho vào
    }
    setAccepted(true);
  }, []);

  const handleDecline = useCallback(() => {
    router.push('/');
  }, [router]);

  // Phím ESC: mở PauseMenu khi đang chơi
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const state = useGameStore.getState();
        if (state.phase === 'playing') {
          state.setPhase('paused');
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const showModal = accepted === false;

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-night">
      {accepted === true && <GameCanvas />}
      <DisclaimerModal open={showModal} onAccept={handleAccept} onDecline={handleDecline} />
    </main>
  );
}
