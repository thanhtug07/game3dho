// ============================================================================
// components/scene/GameCanvas.tsx
// SỬA Ở GĐ 2: Bật shadows cho đèn pin, gắn HUD, InteractPrompt, ClueToast,
// PauseMenu, EndingScreen, crosshair, và overlay entity/jumpscare.
// ============================================================================

// SỬA Ở PROMPT 4: Gắn CaseFileScreen, ExamineMode, Notebook, DeductionBoard
'use client';

// SỬA Ở PROMPT 5: shadows="soft", ACESFilmicToneMapping, far: 200
import { Canvas } from '@react-three/fiber';
import { Suspense, useState } from 'react';
import * as THREE from 'three';
import dynamic from 'next/dynamic';
import { Hud } from '@/components/hud/Hud';
import InteractPrompt from '@/components/interaction/InteractPrompt';
import ClueToast from '@/components/clues/ClueToast';
import PauseMenu from '@/components/ui/PauseMenu';
import EndingScreen from '@/components/ending/EndingScreen';
import AudioProvider from '@/components/audio/AudioProvider';
import PostFX from '@/components/scene/PostFX';
import VirtualJoystick from '@/components/mobile/VirtualJoystick';
import MobileInteractButton from '@/components/mobile/MobileInteractButton';
import MobileFlashlightButton from '@/components/mobile/MobileFlashlightButton';
import CaseFileScreen from '@/components/casefile/CaseFileScreen';
import ExamineMode from '@/components/examine/ExamineMode';
import Notebook from '@/components/notebook/Notebook';
import DeductionBoard from '@/components/deduction/DeductionBoard';
import SuspectGuessScreen from '@/components/suspects/SuspectGuessScreen';
import GameOverScreen from '@/components/ending/GameOverScreen';
// SỬA Ở PROMPT 8: DPR cap theo thiết bị, AdaptiveQuality, frameloop="demand" khi scene tĩnh.
import { useGameStore } from '@/lib/store/useGameStore';
import { useDeviceTier } from '@/components/performance/useDeviceTier';
import AdaptiveQuality from '@/components/performance/AdaptiveQuality';
import { QualityPresetProvider } from '@/components/performance/QualityPreset';
import ViewModel from '@/components/player/ViewModel';
import WindSystem from '@/components/scene/WindSystem';
import Inventory from '@/components/inventory/Inventory';

// Chỉ load ở client
const StaticScene = dynamic(() => import('./StaticScene'), { ssr: false });

export default function GameCanvas() {
  const phase = useGameStore((s) => s.phase);
  const entityNearOverlay = useGameStore((s) => s.entityNearOverlay);
  const jumpscareFlicker = useGameStore((s) => s.jumpscareFlicker);
  const setNotebookOpen = useGameStore((s) => s.setNotebookOpen);
  const notebookOpen = useGameStore((s) => s.notebookOpen);
  const deductionOpen = useGameStore((s) => s.deductionOpen);
  const suspectGuessOpen = useGameStore((s) => s.suspectGuessOpen);
  const examiningId = useGameStore((s) => s.examiningId);
  const { isMobile, dpr } = useDeviceTier();
  const [postFXDisabled, setPostFXDisabled] = useState(false);

  const isStaticOverlay =
    phase !== 'playing' || notebookOpen || deductionOpen || suspectGuessOpen || examiningId !== null;

  return (
    <QualityPresetProvider>
      <div className="relative h-screen w-screen overflow-hidden bg-night">
        <Canvas
          shadows="variance"
          dpr={dpr}
          frameloop={isStaticOverlay ? 'demand' : 'always'}
          camera={{ fov: 50, near: 0.1, far: 200 }}
          gl={{
            antialias: !isMobile,
            powerPreference: 'high-performance',
            toneMapping: THREE.NoToneMapping,
            outputColorSpace: THREE.SRGBColorSpace,
          }}
        >
        <Suspense fallback={null}>
          <AdaptiveQuality />
          <WindSystem />
          <ViewModel />
          <StaticScene />
          <PostFX disabled={postFXDisabled} />
        </Suspense>
      </Canvas>

      {/* Tâm ngắm giữa màn hình */}
      {phase === 'playing' && (
        <div className="pointer-events-none fixed left-1/2 top-1/2 z-30 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-bone/70" />
      )}

      {/* Overlay tối khi đứng gần entity (< 2m) */}
      {entityNearOverlay && (
        <div className="pointer-events-none fixed inset-0 z-20 bg-black/20 transition-opacity duration-300" />
      )}

      {/* Flicker đen 3 lần trong 0.3s khi thu clue 5 */}
      {jumpscareFlicker && (
        <div className="pointer-events-none fixed inset-0 z-40 animate-pulse bg-black/90" />
      )}

      {/* HUD & UI */}
      <AudioProvider />
      <CaseFileScreen />
      <ExamineMode />
      <Notebook />
      <SuspectGuessScreen />
      <DeductionBoard />
      <GameOverScreen />
      <Hud />
      <InteractPrompt />
      <ClueToast />
      <VirtualJoystick />
      <MobileInteractButton />
      <MobileFlashlightButton />
      {isMobile && phase === 'playing' && (
        <button
          type="button"
          onClick={() => setNotebookOpen(true)}
          className="fixed left-6 top-6 z-40 rounded border border-bone/30 bg-black/70 px-3 py-1.5 text-xs text-bone backdrop-blur-sm"
        >
          Sổ tay
        </button>
      )}
      <PauseMenu
        postFXDisabled={postFXDisabled}
        onTogglePostFX={() => setPostFXDisabled((v) => !v)}
      />
      <EndingScreen />
      <Inventory />
      </div>
    </QualityPresetProvider>
  );
}
