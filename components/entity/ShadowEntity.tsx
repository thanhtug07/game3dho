// ============================================================================
// components/entity/ShadowEntity.tsx
// Entity "Bóng Đêm": xuất hiện từ clue 3, lang thang theo waypoint (0.8 m/s),
// phát tiếng thì thầm spatial, biến mất khi nhìn thẳng > 1.5s, respawn sau 10s,
// và thực hiện jumpscare nhẹ khi thu thập đủ 5 clue.
// ============================================================================

'use client';

import { useEffect, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore } from '@/lib/store/useGameStore';
import { ENTITY_WAYPOINTS } from './waypoints';
import { audioManager } from '@/lib/audio/audioManager';

const MOVE_SPEED = 0.8;

export default function ShadowEntity() {
  const { camera } = useThree();
  const groupRef = useRef<THREE.Group | null>(null);

  const phase = useGameStore((s) => s.phase);
  const entityActive = useGameStore((s) => s.entityActive);
  const cluesCollected = useGameStore((s) => s.cluesCollected);
  const setEntityNearOverlay = useGameStore((s) => s.setEntityNearOverlay);
  const setJumpscareFlicker = useGameStore((s) => s.setJumpscareFlicker);
  const setPhase = useGameStore((s) => s.setPhase);

  const [visible, setVisible] = useState(true);
  const currentWpIdx = useRef(0);
  const pauseTimer = useRef(0);
  const lookTimer = useRef(0);
  const respawnTimer = useRef(0);
  const isRespawning = useRef(false);
  const endingTriggered = useRef(false);

  const forwardVec = useRef(new THREE.Vector3());
  const toEntityVec = useRef(new THREE.Vector3());
  const targetPos = useRef(new THREE.Vector3(...ENTITY_WAYPOINTS[0]));

  // Kích hoạt jumpscare nhẹ 1 lần duy nhất khi thu thập clue 5
  useEffect(() => {
    if (cluesCollected === 5 && !endingTriggered.current) {
      endingTriggered.current = true;
      setVisible(true);
      isRespawning.current = false;

      // Đặt entity ngay sau lưng người chơi (cách 1.5 m)
      const camDir = new THREE.Vector3();
      camera.getWorldDirection(camDir);
      camDir.y = 0;
      camDir.normalize();
      if (groupRef.current) {
        groupRef.current.position.set(
          camera.position.x - camDir.x * 1.5,
          0.15,
          camera.position.z - camDir.z * 1.5,
        );
      }

      audioManager.playReverseScream();
      setJumpscareFlicker(true);

      const t1 = setTimeout(() => {
        setJumpscareFlicker(false);
        setVisible(false);
        setEntityNearOverlay(false);
        setPhase('ended');
        if (document.pointerLockElement) {
          document.exitPointerLock();
        }
      }, 1800);

      return () => clearTimeout(t1);
    }
  }, [cluesCollected, camera, setJumpscareFlicker, setEntityNearOverlay, setPhase]);

  useFrame((_, delta) => {
    if (!entityActive || phase !== 'playing' || endingTriggered.current) {
      setEntityNearOverlay(false);
      return;
    }

    const dt = Math.min(delta, 0.1);
    const group = groupRef.current;
    if (!group) return;

    // Đang chờ respawn sau khi bị nhìn thẳng 1.5s
    if (isRespawning.current) {
      respawnTimer.current -= dt;
      if (respawnTimer.current <= 0) {
        const nextIdx = (currentWpIdx.current + 2) % ENTITY_WAYPOINTS.length;
        currentWpIdx.current = nextIdx;
        const wp = ENTITY_WAYPOINTS[nextIdx];
        group.position.set(wp[0], wp[1], wp[2]);
        isRespawning.current = false;
        setVisible(true);
        lookTimer.current = 0;
      }
      setEntityNearOverlay(false);
      return;
    }

    // Di chuyển giữa các waypoint
    if (pauseTimer.current > 0) {
      pauseTimer.current -= dt;
    } else {
      const wp = ENTITY_WAYPOINTS[currentWpIdx.current];
      targetPos.current.set(wp[0], wp[1], wp[2]);
      const distToWp = group.position.distanceTo(targetPos.current);

      if (distToWp < 0.15) {
        // Chọn waypoint ngẫu nhiên khác waypoint hiện tại, nghỉ 3-5 giây
        let nextIdx = Math.floor(Math.random() * ENTITY_WAYPOINTS.length);
        if (nextIdx === currentWpIdx.current) {
          nextIdx = (nextIdx + 1) % ENTITY_WAYPOINTS.length;
        }
        currentWpIdx.current = nextIdx;
        pauseTimer.current = 3 + Math.random() * 2;
      } else {
        const dir = targetPos.current.clone().sub(group.position).normalize();
        group.position.addScaledVector(dir, MOVE_SPEED * dt);
      }
    }

    // Khoảng cách tới người chơi
    const entityCenter = new THREE.Vector3(
      group.position.x,
      group.position.y + 1.2,
      group.position.z,
    );
    const distToPlayer = camera.position.distanceTo(entityCenter);

    // Âm thanh thì thầm spatial (max distance 10m)
    if (distToPlayer < 10) {
      const vol = 1 - distToPlayer / 10;
      audioManager.playWhisper(vol);
    }

    // Đứng gần < 2m → tối màn hình nhẹ
    setEntityNearOverlay(distToPlayer < 2.0);

    // Kiểm tra người chơi có nhìn thẳng vào entity (dot > 0.95) quá 1.5s không
    camera.getWorldDirection(forwardVec.current);
    toEntityVec.current.subVectors(entityCenter, camera.position).normalize();
    const dot = forwardVec.current.dot(toEntityVec.current);

    if (dot > 0.95 && distToPlayer < 12) {
      lookTimer.current += dt;
      if (lookTimer.current >= 1.5) {
        setVisible(false);
        isRespawning.current = true;
        respawnTimer.current = 10;
        lookTimer.current = 0;
      }
    } else {
      lookTimer.current = Math.max(0, lookTimer.current - dt * 0.5);
    }
  });

  if (!entityActive || !visible) return null;

  return (
    <group ref={groupRef} position={ENTITY_WAYPOINTS[0]}>
      {/* Thân mảnh khảnh cao 1.9m, màu đen tuyệt đối */}
      <mesh position={[0, 0.85, 0]}>
        <capsuleGeometry args={[0.25, 1.15, 8, 12]} />
        <meshBasicMaterial color="#000000" />
      </mesh>
      {/* Đầu không có mặt */}
      <mesh position={[0, 1.75, 0]}>
        <sphereGeometry args={[0.15, 12, 12]} />
        <meshBasicMaterial color="#000000" />
      </mesh>
    </group>
  );
}
