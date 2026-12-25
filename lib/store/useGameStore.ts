// ============================================================================
// lib/store/useGameStore.ts
// SỬA Ở GĐ 2: Mở rộng store cho gameplay (đèn pin, manh mối, cửa, entity, pause, ending).
// ============================================================================

import { create } from 'zustand';
import { INITIAL_CLUES } from '@/components/clues/clues';

export type GamePhase = 'idle' | 'playing' | 'paused' | 'ended';

export interface ActiveToast {
  title: string;
  description: string;
}

export interface GameState {
  /** Pin đèn pin: 0 - 100 */
  battery: number;
  /** Đèn pin đang bật hay tắt */
  flashlightOn: boolean;
  /** Người chơi đang chạy nhanh (Shift) */
  isRunning: boolean;
  /** Số manh mối đã thu thập: 0 - 5 */
  cluesCollected: number;
  /** Danh sách ID manh mối đã thu */
  collectedClueIds: string[];
  /** Danh sách ID pin dự phòng đã nhặt */
  collectedBatteryIds: string[];
  /** Giai đoạn game */
  phase: GamePhase;
  /** Entity kích hoạt khi cluesCollected >= 3 */
  entityActive: boolean;
  /** Màn hình tối đi khi đứng gần entity (< 2m) */
  entityNearOverlay: boolean;
  /** Hiệu ứng flicker đen 3 lần khi thu clue 5 */
  jumpscareFlicker: boolean;
  /** Toast hiển thị khi thu clue */
  activeToast: ActiveToast | null;
  /** Prompt tương tác hiện giữa màn hình dưới */
  focusedPrompt: string | null;
  /** Trạng thái mở cửa gỗ lim hiên */
  doorFrontOpen: boolean;
  /** Trạng thái mở cửa vào phòng khách */
  doorBackOpen: boolean;
  /** Trạng thái mở ngăn kéo tủ */
  drawerOpen: boolean;

  // --- Actions ---
  setBattery: (v: number) => void;
  setFlashlightOn: (on: boolean) => void;
  toggleFlashlight: () => void;
  setIsRunning: (running: boolean) => void;
  setPhase: (p: GamePhase) => void;
  collectClue: (id: string) => void;
  collectBattery: (id: string) => void;
  setEntityNearOverlay: (near: boolean) => void;
  setJumpscareFlicker: (v: boolean) => void;
  clearToast: () => void;
  setFocusedPrompt: (prompt: string | null) => void;
  toggleDoorFront: () => void;
  toggleDoorBack: () => void;
  toggleDrawer: () => void;
  resetGame: () => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  battery: 100,
  flashlightOn: true,
  isRunning: false,
  cluesCollected: 0,
  collectedClueIds: [],
  collectedBatteryIds: [],
  phase: 'playing',
  entityActive: false,
  entityNearOverlay: false,
  jumpscareFlicker: false,
  activeToast: null,
  focusedPrompt: null,
  doorFrontOpen: false,
  doorBackOpen: false,
  drawerOpen: false,

  setBattery: (v) =>
    set((s) => {
      const next = Math.max(0, Math.min(100, v));
      return {
        battery: next,
        flashlightOn: next <= 0 ? false : s.flashlightOn,
      };
    }),

  setFlashlightOn: (on) =>
    set((s) => ({
      flashlightOn: s.battery > 0 ? on : false,
    })),

  toggleFlashlight: () =>
    set((s) => ({
      flashlightOn: s.battery > 0 ? !s.flashlightOn : false,
    })),

  setIsRunning: (running) => set({ isRunning: running }),

  setPhase: (p) => set({ phase: p }),

  collectClue: (id) => {
    const state = get();
    if (state.collectedClueIds.includes(id)) return;
    const clue = INITIAL_CLUES.find((c) => c.id === id);
    if (!clue) return;

    const nextIds = [...state.collectedClueIds, id];
    const nextCount = nextIds.length;

    set({
      collectedClueIds: nextIds,
      cluesCollected: nextCount,
      entityActive: nextCount >= 3,
      activeToast: {
        title: clue.title,
        description: clue.description,
      },
    });
  },

  collectBattery: (id) => {
    const state = get();
    if (state.collectedBatteryIds.includes(id)) return;
    set({
      collectedBatteryIds: [...state.collectedBatteryIds, id],
      battery: Math.min(100, state.battery + 50),
    });
  },

  setEntityNearOverlay: (near) => set({ entityNearOverlay: near }),

  setJumpscareFlicker: (v) => set({ jumpscareFlicker: v }),

  clearToast: () => set({ activeToast: null }),

  setFocusedPrompt: (prompt) => set({ focusedPrompt: prompt }),

  toggleDoorFront: () => set((s) => ({ doorFrontOpen: !s.doorFrontOpen })),

  toggleDoorBack: () => set((s) => ({ doorBackOpen: !s.doorBackOpen })),

  toggleDrawer: () => set((s) => ({ drawerOpen: !s.drawerOpen })),

  resetGame: () =>
    set({
      battery: 100,
      flashlightOn: true,
      isRunning: false,
      cluesCollected: 0,
      collectedClueIds: [],
      collectedBatteryIds: [],
      phase: 'playing',
      entityActive: false,
      entityNearOverlay: false,
      jumpscareFlicker: false,
      activeToast: null,
      focusedPrompt: null,
      doorFrontOpen: false,
      doorBackOpen: false,
      drawerOpen: false,
    }),
}));
