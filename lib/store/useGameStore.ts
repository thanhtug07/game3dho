// ============================================================================
// lib/store/useGameStore.ts
// Zustand store quản lý trạng thái game (HUD state).
// GĐ 1: chỉ export store với giá trị khởi tạo tĩnh, CHƯA gắn logic cập nhật
// (việc hao pin, đếm manh mối sẽ làm ở GĐ 2). Các hàm setter đã định nghĩa
// sẵn để GĐ 2 chỉ việc gọi.
// ============================================================================

import { create } from 'zustand';

export type GamePhase = 'idle' | 'playing' | 'ended';

export interface GameState {
  /** Pin đèn pin: 0 - 100 */
  battery: number;
  /** Số manh mối đã thu thập: 0 - 5 */
  cluesCollected: number;
  /** Giai đoạn game */
  phase: GamePhase;

  // --- Setter (chuẩn bị cho GĐ 2) ---
  setBattery: (v: number) => void;
  incrementClue: () => void;
  setPhase: (p: GamePhase) => void;
}

export const useGameStore = create<GameState>((set) => ({
  // Giá trị khởi tạo GĐ 1 (tĩnh)
  battery: 100,
  cluesCollected: 0,
  phase: 'idle',

  // Giới hạn giá trị trong khoảng hợp lệ
  setBattery: (v) => set({ battery: Math.max(0, Math.min(100, v)) }),
  incrementClue: () =>
    set((s) => ({ cluesCollected: Math.min(5, s.cluesCollected + 1) })),
  setPhase: (p) => set({ phase: p }),
}));
