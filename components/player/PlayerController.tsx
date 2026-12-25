// ============================================================================
// components/player/PlayerController.tsx
// Điều khiển góc nhìn thứ nhất: PointerLockControls + WASD/Mũi tên + Shift chạy + HeadBob + AABB va chạm.
// ============================================================================

'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { PointerLockControls } from '@react-three/drei';
import * as THREE from 'three';
import { useGameStore } from '@/lib/store/useGameStore';
import { resolveCollision } from '@/lib/collision/collisionBoxes';
import { audioManager, FootstepSurface } from '@/lib/audio/audioManager';
import { SPAWN_LOOK_AT, SPAWN_POSITION } from '@/lib/spawn';
import { mobileJoystickInput } from '@/components/mobile/VirtualJoystick';

const WALK_SPEED = 3.0;
const RUN_SPEED = 5.0;
const EYE_HEIGHT = 1.7;

export default function PlayerController() {
  const { camera } = useThree();
  const phase = useGameStore((s) => s.phase);
  const examiningId = useGameStore((s) => s.examiningId);
  const notebookOpen = useGameStore((s) => s.notebookOpen);
  const deductionOpen = useGameStore((s) => s.deductionOpen);
  const setIsRunning = useGameStore((s) => s.setIsRunning);
  const doorFrontOpen = useGameStore((s) => s.doorFrontOpen);
  const doorBackOpen = useGameStore((s) => s.doorBackOpen);

  const keys = useRef<Record<string, boolean>>({});
  const velocity = useRef(new THREE.Vector3());
  const bobTime = useRef(0);
  const lastStepPhase = useRef(0);
  const forward = useRef(new THREE.Vector3());
  const right = useRef(new THREE.Vector3());
  const moveDir = useRef(new THREE.Vector3());

  // Đặt vị trí spawn [0, 1.7, 50] và hướng nhìn về phía bắc (0, 1.5, 0)
  useEffect(() => {
    camera.position.set(...SPAWN_POSITION);
    camera.lookAt(...SPAWN_LOOK_AT);
  }, [camera]);

  // Lắng nghe phím di chuyển
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      keys.current[e.code] = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys.current[e.code] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  useFrame((_, delta) => {
    if (phase !== 'playing' || examiningId !== null || notebookOpen || deductionOpen) {
      velocity.current.set(0, 0, 0);
      setIsRunning(false);
      return;
    }

    const dt = Math.min(delta, 0.1);
    const k = keys.current;

    const moveForward =
      (k['KeyW'] || k['ArrowUp'] ? 1 : 0) -
      (k['KeyS'] || k['ArrowDown'] ? 1 : 0) +
      mobileJoystickInput.y;
    const moveRight =
      (k['KeyD'] || k['ArrowRight'] ? 1 : 0) -
      (k['KeyA'] || k['ArrowLeft'] ? 1 : 0) +
      mobileJoystickInput.x;
    const running = Boolean(k['ShiftLeft'] || k['ShiftRight']) && (moveForward !== 0 || moveRight !== 0);

    setIsRunning(running);

    // Tính hướng tiến & hướng ngang trên mặt phẳng XZ
    camera.getWorldDirection(forward.current);
    forward.current.y = 0;
    forward.current.normalize();

    right.current.crossVectors(forward.current, camera.up).normalize();

    moveDir.current.set(0, 0, 0);
    if (moveForward !== 0) moveDir.current.addScaledVector(forward.current, moveForward);
    if (moveRight !== 0) moveDir.current.addScaledVector(right.current, moveRight);

    const isMoving = moveDir.current.lengthSq() > 0;
    if (isMoving) {
      moveDir.current.normalize();
    }

    const targetSpeed = isMoving ? (running ? RUN_SPEED : WALK_SPEED) : 0;
    const targetVx = moveDir.current.x * targetSpeed;
    const targetVz = moveDir.current.z * targetSpeed;

    // Gia tốc lerp mượt (0.1) để tránh giật
    velocity.current.x = THREE.MathUtils.lerp(velocity.current.x, targetVx, 0.1);
    velocity.current.z = THREE.MathUtils.lerp(velocity.current.z, targetVz, 0.1);

    const oldX = camera.position.x;
    const oldZ = camera.position.z;
    const newX = oldX + velocity.current.x * dt;
    const newZ = oldZ + velocity.current.z * dt;

    // Kiểm tra va chạm AABB (slide along wall)
    const resolved = resolveCollision(oldX, oldZ, newX, newZ, doorFrontOpen, doorBackOpen);
    camera.position.x = resolved.x;
    camera.position.z = resolved.z;

    // Cập nhật vị trí listener cho spatial audio
    audioManager.updateListener(camera.position.x, camera.position.y, camera.position.z);

    // Cập nhật trạng thái đã đến khu vực nhà chính (z <= 10)
    const inHouse = useGameStore.getState().inHouseArea;
    if (!inHouse && camera.position.z <= 10) {
      useGameStore.getState().setInHouseArea(true);
    }

    // Head bob & bước chân
    const speedSq = velocity.current.x * velocity.current.x + velocity.current.z * velocity.current.z;
    if (speedSq > 0.15) {
      bobTime.current += dt;
      const freq = running ? 14 : 10;
      const amp = running ? 0.05 : 0.03;
      const baseHeight = camera.position.z < -2.5 ? EYE_HEIGHT + 0.15 : EYE_HEIGHT;
      camera.position.y = baseHeight + Math.sin(bobTime.current * freq) * amp;

      // Phát âm thanh bước chân theo chu kỳ sin
      const stepPhase = Math.floor((bobTime.current * freq) / Math.PI);
      if (stepPhase !== lastStepPhase.current) {
        lastStepPhase.current = stepPhase;
        const surface: FootstepSurface = camera.position.z < -6.5 ? 'wood' : 'brick';
        audioManager.playFootstep(surface);
      }
    } else {
      const baseHeight = camera.position.z < -2.5 ? EYE_HEIGHT + 0.15 : EYE_HEIGHT;
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, baseHeight, 0.15);
    }
  });

  return (
    <PointerLockControls
      makeDefault
      pointerSpeed={0.8}
      minPolarAngle={(5 * Math.PI) / 180}
      maxPolarAngle={(175 * Math.PI) / 180}
      onLock={() => {
        audioManager.init();
      }}
    />
  );
}
