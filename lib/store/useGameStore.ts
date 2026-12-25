// ============================================================================
// lib/store/useGameStore.ts
// SỬA Ở PROMPT 4: Store cho cơ chế Thám tử tự suy luận (không trợ giúp).
// Quản lý CaseFile, Examine Mode, Notebook, Deduction Board, Entity & Ending.
// ============================================================================

import { create } from 'zustand';
import { EVIDENCE_ITEMS } from '@/lib/evidence';
import { AnswerChoice, PlayerAnswers } from '@/lib/answers';

export type GamePhase = 'casefile' | 'playing' | 'paused' | 'ended';

export interface NoteEntry {
  id: string;
  name: string;
  noteText: string;
}

export interface GameState {
  battery: number;
  flashlightOn: boolean;
  isRunning: boolean;
  phase: GamePhase;

  // Khám xét & Sổ tay
  evidenceViewed: number;
  notes: NoteEntry[];
  diaryExamined: boolean;
  examiningId: string | null;
  notebookOpen: boolean;

  // Bảng suy luận, Đoán hung thủ (Prompt 7) & Kết thúc
  deductionOpen: boolean;
  deductionJumpscareDone: boolean;
  suspectGuessOpen: boolean;
  attemptsLeft: number;
  selectedSuspect: string | null;
  suspectStatus: 'none' | 'correct' | 'failed';
  gameOver: boolean;
  answers: PlayerAnswers;
  finalScore: number | null;

  // Pin & Cửa
  collectedBatteryIds: string[];
  doorFrontOpen: boolean;
  doorBackOpen: boolean;

  // Entity & UI
  inHouseArea: boolean;
  entityActive: boolean;
  entityNearOverlay: boolean;
  jumpscareFlicker: boolean;
  toastMessage: string | null;
  focusedPrompt: string | null;

  // Actions
  setBattery: (v: number) => void;
  setFlashlightOn: (on: boolean) => void;
  toggleFlashlight: () => void;
  setIsRunning: (running: boolean) => void;
  setPhase: (p: GamePhase) => void;
  startExamine: (id: string) => void;
  closeExamine: () => void;
  recordEvidence: (id: string) => void;
  setNotebookOpen: (open: boolean) => void;
  setDeductionOpen: (open: boolean) => void;
  markDeductionJumpscareDone: () => void;
  setSuspectGuessOpen: (open: boolean) => void;
  decrementAttempt: () => void;
  setSelectedSuspect: (id: string | null) => void;
  setSuspectStatus: (s: 'none' | 'correct' | 'failed') => void;
  setGameOver: (v: boolean) => void;
  setAnswer: (q: keyof PlayerAnswers, choice: AnswerChoice) => void;
  finishCase: (score: number) => void;
  collectBattery: (id: string) => void;
  toggleDoorFront: () => void;
  toggleDoorBack: () => void;
  setInHouseArea: (v: boolean) => void;
  setEntityNearOverlay: (near: boolean) => void;
  setJumpscareFlicker: (v: boolean) => void;
  clearToast: () => void;
  setFocusedPrompt: (prompt: string | null) => void;
  resetGame: () => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  battery: 100,
  flashlightOn: true,
  isRunning: false,
  phase: 'casefile',

  evidenceViewed: 0,
  notes: [],
  diaryExamined: false,
  examiningId: null,
  notebookOpen: false,

  deductionOpen: false,
  deductionJumpscareDone: false,
  suspectGuessOpen: false,
  attemptsLeft: 3,
  selectedSuspect: null,
  suspectStatus: 'none',
  gameOver: false,
  answers: {},
  finalScore: null,

  collectedBatteryIds: [],
  doorFrontOpen: false,
  doorBackOpen: false,

  inHouseArea: false,
  entityActive: false,
  entityNearOverlay: false,
  jumpscareFlicker: false,
  toastMessage: null,
  focusedPrompt: null,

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

  startExamine: (id) => {
    if (document.pointerLockElement) {
      document.exitPointerLock();
    }
    set({ examiningId: id, focusedPrompt: null });
  },

  closeExamine: () => set({ examiningId: null }),

  // Tự động ghi vào sổ tay sau khi đọc 1.5s — chỉ lưu text thô, không đánh giá
  recordEvidence: (id) => {
    const state = get();
    if (id === 'ev_diary' && !state.diaryExamined) {
      set({ diaryExamined: true });
    }
    if (state.notes.some((n) => n.id === id)) return;
    const item = EVIDENCE_ITEMS.find((e) => e.id === id);
    if (!item) return;

    const nextNotes = [...state.notes, { id: item.id, name: item.name, noteText: item.noteText }];
    const nextCount = nextNotes.length;

    set({
      notes: nextNotes,
      evidenceViewed: nextCount,
      entityActive: nextCount >= 5,
      toastMessage: 'Đã ghi vào sổ tay.',
    });
  },

  setNotebookOpen: (open) => {
    if (open && document.pointerLockElement) {
      document.exitPointerLock();
    }
    set({ notebookOpen: open });
  },

  setDeductionOpen: (open) => {
    if (open && document.pointerLockElement) {
      document.exitPointerLock();
    }
    set({ deductionOpen: open, notebookOpen: false });
  },

  markDeductionJumpscareDone: () => set({ deductionJumpscareDone: true }),

  setSuspectGuessOpen: (open) => {
    if (open && document.pointerLockElement) {
      document.exitPointerLock();
    }
    set({ suspectGuessOpen: open, notebookOpen: false });
  },

  decrementAttempt: () =>
    set((s) => {
      const next = Math.max(0, s.attemptsLeft - 1);
      return {
        attemptsLeft: next,
        suspectStatus: next === 0 ? 'failed' : s.suspectStatus,
        gameOver: next === 0,
      };
    }),

  setSelectedSuspect: (id) => set({ selectedSuspect: id }),

  setSuspectStatus: (status) => set({ suspectStatus: status }),

  setGameOver: (v) => set({ gameOver: v }),

  setAnswer: (q, choice) =>
    set((s) => ({
      answers: { ...s.answers, [q]: choice },
    })),

  finishCase: (score) =>
    set({
      finalScore: score,
      deductionOpen: false,
      notebookOpen: false,
      examiningId: null,
      phase: 'ended',
    }),

  collectBattery: (id) => {
    const state = get();
    if (state.collectedBatteryIds.includes(id)) return;
    set({
      collectedBatteryIds: [...state.collectedBatteryIds, id],
      battery: Math.min(100, state.battery + 50),
    });
  },

  toggleDoorFront: () => set((s) => ({ doorFrontOpen: !s.doorFrontOpen })),

  toggleDoorBack: () => set((s) => ({ doorBackOpen: !s.doorBackOpen })),

  setInHouseArea: (v) => set({ inHouseArea: v }),

  setEntityNearOverlay: (near) => set({ entityNearOverlay: near }),

  setJumpscareFlicker: (v) => set({ jumpscareFlicker: v }),

  clearToast: () => set({ toastMessage: null }),

  setFocusedPrompt: (prompt) => set({ focusedPrompt: prompt }),

  resetGame: () =>
    set({
      battery: 100,
      flashlightOn: true,
      isRunning: false,
      phase: 'casefile',
      evidenceViewed: 0,
      notes: [],
      diaryExamined: false,
      examiningId: null,
      notebookOpen: false,
      deductionOpen: false,
      deductionJumpscareDone: false,
      suspectGuessOpen: false,
      attemptsLeft: 3,
      selectedSuspect: null,
      suspectStatus: 'none',
      gameOver: false,
      answers: {},
      finalScore: null,
      collectedBatteryIds: [],
      doorFrontOpen: false,
      doorBackOpen: false,
      entityActive: false,
      entityNearOverlay: false,
      jumpscareFlicker: false,
      toastMessage: null,
      focusedPrompt: null,
    }),
}));
