// ============================================================================
// components/player/Flashlight.tsx
// Đèn pin gắn theo camera: SpotLight castShadow (duy nhất), tiêu hao pin,
// nhấp nháy khi pin <= 20%, tắt hẳn khi 0%, phím F bật/tắt.
// ============================================================================

'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore } from '@/lib/store/useGameStore';
import { audioManager } from '@/lib/audio/audioManager';

export default function Flashlight() {
  const { camera, scene } = useThree();
  const lightRef = useRef<THREE.SpotLight | null>(null);
  const targetRef = useRef<THREE.Object3D>(new THREE.Object3D());
  const forwardVec = useRef(new THREE.Vector3());

  const phase = useGameStore((s) => s.phase);
  const battery = useGameStore((s) => s.battery);
  const flashlightOn = useGameStore((s) => s.flashlightOn);
  const isRunning = useGameStore((s) => s.isRunning);
  const setBattery = useGameStore((s) => s.setBattery);
  const toggleFlashlight = useGameStore((s) => s.toggleFlashlight);

  // Thêm target của SpotLight vào scene
  useEffect(() => {
    const target = targetRef.current;
    scene.add(target);
    return () => {
      scene.remove(target);
    };
  }, [scene]);

  // Phím F bật/tắt đèn pin
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'KeyF' && useGameStore.getState().phase === 'playing') {
        if (useGameStore.getState().battery > 0) {
          toggleFlashlight();
          audioManager.playFlashlightClick();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toggleFlashlight]);

  useFrame((state, delta) => {
    const light = lightRef.current;
    if (!light) return;

    // Cập nhật vị trí & hướng chiếu theo camera
    light.position.copy(camera.position);
    camera.getWorldDirection(forwardVec.current);
    targetRef.current.position.copy(camera.position).add(forwardVec.current);
    light.target = targetRef.current;

    if (phase !== 'playing') {
      return;
    }

    // Tiêu hao pin khi đèn bật
    if (flashlightOn && battery > 0) {
      const drainPerSec = isRunning ? 0.75 : 0.5; // 1.5% / 2s khi chạy, 1% / 2s khi đi
      const nextBattery = Math.max(0, battery - drainPerSec * Math.min(delta, 0.1));
      if (nextBattery !== battery) {
        setBattery(nextBattery);
      }

      if (nextBattery <= 0) {
        light.intensity = 0;
      } else if (nextBattery <= 20) {
        // Nhấp nháy khi pin <= 20%
        const t = state.clock.elapsedTime;
        light.intensity = 8 * (0.6 + 0.4 * Math.sin(t * 20));
      } else {
        light.intensity = 8.0;
      }
    } else {
      light.intensity = 0;
    }
  });

  return (
    <spotLight
      ref={lightRef}
      angle={0.4}
      penumbra={0.5}
      intensity={8.0}
      distance={15.0}
      decay={2.0}
      color="#fff5e0"
      castShadow
      shadow-mapSize-width={1024}
      shadow-mapSize-height={1024}
      shadow-bias={-0.0001}
    />
  );
}
