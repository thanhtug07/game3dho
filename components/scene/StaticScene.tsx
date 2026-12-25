// ============================================================================
// components/scene/StaticScene.tsx
// SỬA Ở GĐ 2: Mở rộng không gian thành 3 khu vực (Khu A sân trước, Khu B hiên nhà,
// Khu C phòng khách + phòng bên), gắn PlayerController, Flashlight, InteractionProvider,
// 9 Interactable (5 clue, 2 pin, 2 cửa gỗ lim), đèn dầu flicker, và ShadowEntity.
// ============================================================================

'use client';

import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { COLORS } from '@/lib/constants';
import {
  createBrickTexture,
  createMatTexture,
  createPlasterTexture,
  createRoofTileTexture,
  createWindowTexture,
  createWoodTexture,
} from '@/lib/utils/proceduralTextures';
import { useGameStore } from '@/lib/store/useGameStore';
import { audioManager } from '@/lib/audio/audioManager';
import { Sky } from './Sky';
import PlayerController from '@/components/player/PlayerController';
import Flashlight from '@/components/player/Flashlight';
import { InteractionProvider } from '@/components/interaction/InteractionSystem';
import Interactable from '@/components/interaction/Interactable';
import ShadowEntity from '@/components/entity/ShadowEntity';

export default function StaticScene() {
  const brickTex = useMemo(() => createBrickTexture(), []);
  const plasterTex = useMemo(() => createPlasterTexture(), []);
  const woodTex = useMemo(() => createWoodTexture(), []);
  const roofTex = useMemo(() => createRoofTileTexture(4, 2), []);
  const matTex = useMemo(() => createMatTexture(2, 2), []);
  const windowTex = useMemo(() => createWindowTexture(), []);

  const collectedClueIds = useGameStore((s) => s.collectedClueIds);
  const collectedBatteryIds = useGameStore((s) => s.collectedBatteryIds);
  const doorFrontOpen = useGameStore((s) => s.doorFrontOpen);
  const doorBackOpen = useGameStore((s) => s.doorBackOpen);

  const collectClue = useGameStore((s) => s.collectClue);
  const collectBattery = useGameStore((s) => s.collectBattery);
  const toggleDoorFront = useGameStore((s) => s.toggleDoorFront);
  const toggleDoorBack = useGameStore((s) => s.toggleDoorBack);

  // Refs cho highlight mesh & animation cửa
  const [wellClueMesh, setWellClueMesh] = useState<THREE.Mesh | null>(null);
  const [altarClueMesh, setAltarClueMesh] = useState<THREE.Mesh | null>(null);
  const [diaryClueMesh, setDiaryClueMesh] = useState<THREE.Mesh | null>(null);
  const [shoeClueMesh, setShoeClueMesh] = useState<THREE.Mesh | null>(null);
  const [windowClueMesh, setWindowClueMesh] = useState<THREE.Mesh | null>(null);
  const [bat1Mesh, setBat1Mesh] = useState<THREE.Mesh | null>(null);
  const [bat2Mesh, setBat2Mesh] = useState<THREE.Mesh | null>(null);
  const [doorFrontMesh, setDoorFrontMesh] = useState<THREE.Mesh | null>(null);
  const [doorBackMesh, setDoorBackMesh] = useState<THREE.Mesh | null>(null);

  const doorFrontPivot = useRef<THREE.Group | null>(null);
  const doorBackPivot = useRef<THREE.Group | null>(null);
  const lamp1Ref = useRef<THREE.PointLight | null>(null);
  const lamp2Ref = useRef<THREE.PointLight | null>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    // Flicker nhẹ cho 2 đèn dầu trên bàn thờ
    if (lamp1Ref.current) lamp1Ref.current.intensity = 0.8 + Math.sin(t * 7.5) * 0.12;
    if (lamp2Ref.current) lamp2Ref.current.intensity = 0.8 + Math.cos(t * 6.2) * 0.12;

    // Animation xoay cửa 90°
    if (doorFrontPivot.current) {
      const targetRot = doorFrontOpen ? -Math.PI / 2 : 0;
      doorFrontPivot.current.rotation.y = THREE.MathUtils.lerp(
        doorFrontPivot.current.rotation.y,
        targetRot,
        0.12,
      );
    }
    if (doorBackPivot.current) {
      const targetRot = doorBackOpen ? -Math.PI / 2 : 0;
      doorBackPivot.current.rotation.y = THREE.MathUtils.lerp(
        doorBackPivot.current.rotation.y,
        targetRot,
        0.12,
      );
    }
  });

  const handleCollectClue = (id: string) => {
    collectClue(id);
    audioManager.playClueCollect();
  };

  return (
    <InteractionProvider>
      <fog attach="fog" args={[COLORS.night, 8, 28]} />
      <Sky />

      {/* Ánh sáng môi trường ban đêm (không cast shadow) */}
      <ambientLight intensity={0.22} color={COLORS.nightBlue} />
      <directionalLight position={[12, 18, 10]} intensity={0.45} color={COLORS.moon} />

      {/* Người chơi & Đèn pin */}
      <PlayerController />
      <Flashlight />

      {/* Entity Bóng Đêm */}
      <ShadowEntity />

      {/* ================================================================= */}
      {/* KHU A — SÂN TRƯỚC (15×15m, tâm [0, 0, 5])                         */}
      {/* ================================================================= */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 5]} receiveShadow>
        <planeGeometry args={[15, 15]} />
        <meshStandardMaterial map={brickTex} roughness={0.95} />
      </mesh>

      {/* Tường bao Khu A */}
      {/* Tường tây */}
      <mesh position={[-7.5, 1.5, 5]} receiveShadow>
        <boxGeometry args={[0.3, 3, 15]} />
        <meshStandardMaterial map={plasterTex} roughness={0.9} />
      </mesh>
      {/* Tường đông */}
      <mesh position={[7.5, 1.5, 5]} receiveShadow>
        <boxGeometry args={[0.3, 3, 15]} />
        <meshStandardMaterial map={plasterTex} roughness={0.9} />
      </mesh>
      {/* Tường nam (chừa cổng giữa) */}
      <mesh position={[-4.5, 1.5, 12.5]} receiveShadow>
        <boxGeometry args={[6.2, 3, 0.3]} />
        <meshStandardMaterial map={plasterTex} roughness={0.9} />
      </mesh>
      <mesh position={[4.5, 1.5, 12.5]} receiveShadow>
        <boxGeometry args={[6.2, 3, 0.3]} />
        <meshStandardMaterial map={plasterTex} roughness={0.9} />
      </mesh>
      {/* 2 cột gạch cao 2.5m hai bên cổng nam + cánh cổng gỗ lim đóng */}
      <mesh position={[-1.2, 1.25, 12.0]} receiveShadow>
        <boxGeometry args={[0.5, 2.5, 0.5]} />
        <meshStandardMaterial map={brickTex} roughness={0.9} />
      </mesh>
      <mesh position={[1.2, 1.25, 12.0]} receiveShadow>
        <boxGeometry args={[0.5, 2.5, 0.5]} />
        <meshStandardMaterial map={brickTex} roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.1, 12.2]} receiveShadow>
        <boxGeometry args={[1.9, 2.2, 0.12]} />
        <meshStandardMaterial map={woodTex} roughness={0.85} />
      </mesh>

      {/* Tường ngăn Khu A & Khu B tại z = -2.5 (chừa cửa 1.4m ở giữa) */}
      <mesh position={[-4.1, 1.5, -2.5]} receiveShadow>
        <boxGeometry args={[6.8, 3, 0.3]} />
        <meshStandardMaterial map={plasterTex} roughness={0.9} />
      </mesh>
      <mesh position={[4.1, 1.5, -2.5]} receiveShadow>
        <boxGeometry args={[6.8, 3, 0.3]} />
        <meshStandardMaterial map={plasterTex} roughness={0.9} />
      </mesh>

      {/* Giếng nước tại [4.5, 0, 2.5] + Clue 1 */}
      <group position={[4.5, 0, 2.5]}>
        <mesh position={[0, 0.45, 0]} receiveShadow>
          <cylinderGeometry args={[0.85, 0.9, 0.9, 16, 1, true]} />
          <meshStandardMaterial map={brickTex} side={THREE.DoubleSide} roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.15, 0]}>
          <cylinderGeometry args={[0.78, 0.78, 0.1, 16]} />
          <meshStandardMaterial color="#05080d" roughness={0.2} />
        </mesh>
        {!collectedClueIds.includes('clue_well') && (
          <mesh ref={setWellClueMesh} position={[-0.7, 0.92, 0.3]} rotation={[-Math.PI / 2, 0, 0.3]}>
            <planeGeometry args={[0.25, 0.32]} />
            <meshStandardMaterial color="#d8c89e" roughness={0.8} />
          </mesh>
        )}
      </group>
      <Interactable
        id="clue_well"
        position={[3.8, 0.95, 2.8]}
        prompt="Nhấn [E] để xem mảnh giấy"
        action={() => handleCollectClue('clue_well')}
        highlightMesh={wellClueMesh}
        enabled={!collectedClueIds.includes('clue_well')}
      />

      {/* Lu nước gần giếng (bán kính 0.5m, cao 0.8m) */}
      <mesh position={[3.1, 0.4, 3.2]} receiveShadow>
        <cylinderGeometry args={[0.45, 0.38, 0.8, 14]} />
        <meshStandardMaterial color="#3b2c22" roughness={0.85} />
      </mesh>

      {/* Bụi chuối dọc tường tây */}
      {[3.0, 7.0].map((zPos, i) => (
        <group key={i} position={[-6.1, 0, zPos]}>
          <mesh position={[0, 1.1, 0]} receiveShadow>
            <cylinderGeometry args={[0.14, 0.18, 2.2, 8]} />
            <meshStandardMaterial color={COLORS.woodTrunk} roughness={0.9} />
          </mesh>
          {[0, 1.2, 2.4, 3.8, 5.0].map((ang, j) => (
            <mesh
              key={j}
              position={[Math.cos(ang) * 0.65, 2.1, Math.sin(ang) * 0.65]}
              rotation={[0.4, ang, 0.25]}
            >
              <boxGeometry args={[0.45, 0.04, 1.3]} />
              <meshStandardMaterial color={COLORS.grass} roughness={0.85} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Cửa gỗ lim 1 (nối Khu A -> Khu B) tại z = -2.5 */}
      <group ref={doorFrontPivot} position={[-0.7, 0, -2.5]}>
        <mesh ref={setDoorFrontMesh} position={[0.7, 1.15, 0]} receiveShadow>
          <boxGeometry args={[1.4, 2.3, 0.12]} />
          <meshStandardMaterial map={woodTex} roughness={0.8} />
        </mesh>
      </group>
      <Interactable
        id="door_front"
        position={[0, 1.2, -2.5]}
        prompt={doorFrontOpen ? 'Nhấn [E] để đóng cửa' : 'Nhấn [E] để mở cửa'}
        action={toggleDoorFront}
        highlightMesh={doorFrontMesh}
        enabled
      />

      {/* ================================================================= */}
      {/* KHU B — HIÊN NHÀ (8×4m, tâm [0, 0, -4.5], cao hơn sân 0.15m)      */}
      {/* ================================================================= */}
      <mesh position={[0, 0.075, -4.5]} receiveShadow>
        <boxGeometry args={[8, 0.15, 4]} />
        <meshStandardMaterial map={brickTex} roughness={0.9} />
      </mesh>
      {/* Mái ngói âm dương nghiêng */}
      <mesh position={[0, 3.25, -4.5]} rotation={[0.22, 0, 0]}>
        <boxGeometry args={[8.4, 0.15, 4.6]} />
        <meshStandardMaterial map={roofTex} roughness={0.85} />
      </mesh>
      {/* 4 cột gỗ tròn */}
      {[
        [-3.4, -2.8],
        [3.4, -2.8],
        [-3.4, -6.0],
        [3.4, -6.0],
      ].map(([cx, cz], idx) => (
        <mesh key={idx} position={[cx, 1.55, cz]} receiveShadow>
          <cylinderGeometry args={[0.15, 0.15, 2.8, 12]} />
          <meshStandardMaterial map={woodTex} roughness={0.85} />
        </mesh>
      ))}

      {/* Bàn thờ sát tường bắc hiên [-2.1, 0.15, -5.9] */}
      <group position={[-2.1, 0.15, -5.9]}>
        <mesh position={[0, 0.45, 0]} receiveShadow>
          <boxGeometry args={[1.8, 0.9, 0.8]} />
          <meshStandardMaterial map={woodTex} roughness={0.8} />
        </mesh>
        {/* Bát hương đồng sẫm */}
        <mesh position={[0, 0.98, 0.05]}>
          <cylinderGeometry args={[0.12, 0.09, 0.16, 12]} />
          <meshStandardMaterial color="#4a3820" metalness={0.5} roughness={0.5} />
        </mesh>
        {/* 2 đèn dầu + pointLight flicker */}
        <mesh position={[-0.45, 0.96, 0.1]}>
          <cylinderGeometry args={[0.05, 0.06, 0.12, 8]} />
          <meshStandardMaterial color="#3b2c1a" />
        </mesh>
        <pointLight ref={lamp1Ref} position={[-0.45, 1.15, 0.1]} color="#F5A623" intensity={0.8} distance={4} />
        <mesh position={[0.45, 0.96, 0.1]}>
          <cylinderGeometry args={[0.05, 0.06, 0.12, 8]} />
          <meshStandardMaterial color="#3b2c1a" />
        </mesh>
        <pointLight ref={lamp2Ref} position={[0.45, 1.15, 0.1]} color="#F5A623" intensity={0.8} distance={4} />
        {/* Khung ảnh trống màu đen tuyệt đối */}
        <mesh position={[0, 1.25, -0.2]}>
          <boxGeometry args={[0.34, 0.44, 0.04]} />
          <meshStandardMaterial map={woodTex} />
        </mesh>
        <mesh position={[0, 1.25, -0.175]}>
          <planeGeometry args={[0.28, 0.38]} />
          <meshBasicMaterial color="#000000" />
        </mesh>
        {/* Bức ảnh cũ (Clue 2) */}
        {!collectedClueIds.includes('clue_altar') && (
          <mesh ref={setAltarClueMesh} position={[0.25, 0.92, 0.2]} rotation={[-Math.PI / 2, 0, -0.2]}>
            <planeGeometry args={[0.22, 0.28]} />
            <meshStandardMaterial color="#c4b292" roughness={0.8} />
          </mesh>
        )}
      </group>
      <Interactable
        id="clue_altar"
        position={[-1.85, 1.1, -5.7]}
        prompt="Nhấn [E] để xem bức ảnh"
        action={() => handleCollectClue('clue_altar')}
        highlightMesh={altarClueMesh}
        enabled={!collectedClueIds.includes('clue_altar')}
      />

      {/* Tường ngăn Khu B & Khu C tại z = -6.5 (chừa cửa 1.4m) */}
      <mesh position={[-2.45, 1.65, -6.5]} receiveShadow>
        <boxGeometry args={[3.5, 3, 0.3]} />
        <meshStandardMaterial map={plasterTex} roughness={0.9} />
      </mesh>
      <mesh position={[3.95, 1.65, -6.5]} receiveShadow>
        <boxGeometry args={[6.5, 3, 0.3]} />
        <meshStandardMaterial map={plasterTex} roughness={0.9} />
      </mesh>

      {/* Cửa gỗ lim 2 (vào phòng khách) tại z = -6.5 */}
      <group ref={doorBackPivot} position={[-0.7, 0.15, -6.5]}>
        <mesh ref={setDoorBackMesh} position={[0.7, 1.15, 0]} receiveShadow>
          <boxGeometry args={[1.4, 2.3, 0.12]} />
          <meshStandardMaterial map={woodTex} roughness={0.8} />
        </mesh>
      </group>
      <Interactable
        id="door_back"
        position={[0, 1.3, -6.5]}
        prompt={doorBackOpen ? 'Nhấn [E] để đóng cửa' : 'Nhấn [E] để mở cửa'}
        action={toggleDoorBack}
        highlightMesh={doorBackMesh}
        enabled
      />

      {/* ================================================================= */}
      {/* KHU C — PHÒNG KHÁCH (6×5m) & PHÒNG BÊN (4×4m)                     */}
      {/* ================================================================= */}
      {/* Sàn gỗ Khu C */}
      <mesh position={[2, 0.075, -9]} receiveShadow>
        <boxGeometry args={[10, 0.15, 5]} />
        <meshStandardMaterial map={woodTex} roughness={0.85} />
      </mesh>
      {/* Trần Khu C */}
      <mesh position={[2, 3.15, -9]}>
        <boxGeometry args={[10.2, 0.15, 5.2]} />
        <meshStandardMaterial map={woodTex} roughness={0.9} />
      </mesh>
      {/* Tường tây phòng khách + cửa sổ kính mờ */}
      <mesh position={[-3, 1.65, -9]} receiveShadow>
        <boxGeometry args={[0.3, 3, 5]} />
        <meshStandardMaterial map={plasterTex} roughness={0.9} />
      </mesh>
      <mesh position={[-2.84, 1.65, -9]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1.4, 1.1]} />
        <meshStandardMaterial map={windowTex} transparent opacity={0.85} />
      </mesh>
      {/* Tường bắc Khu C */}
      <mesh position={[2, 1.65, -11.5]} receiveShadow>
        <boxGeometry args={[10.2, 3, 0.3]} />
        <meshStandardMaterial map={plasterTex} roughness={0.9} />
      </mesh>
      {/* Tường đông phòng bên */}
      <mesh position={[7, 1.65, -9]} receiveShadow>
        <boxGeometry args={[0.3, 3, 5]} />
        <meshStandardMaterial map={plasterTex} roughness={0.9} />
      </mesh>
      {/* Vách ngăn phòng khách & phòng bên tại x = 3 (chừa cửa thông phòng z in [-9.7, -8.3]) */}
      <mesh position={[3, 1.65, -10.6]} receiveShadow>
        <boxGeometry args={[0.25, 3, 1.8]} />
        <meshStandardMaterial map={plasterTex} roughness={0.9} />
      </mesh>
      <mesh position={[3, 1.65, -7.4]} receiveShadow>
        <boxGeometry args={[0.25, 3, 1.8]} />
        <meshStandardMaterial map={plasterTex} roughness={0.9} />
      </mesh>

      {/* Giường gỗ + chiếu cói phòng khách */}
      <group position={[-2.0, 0.15, -10.2]}>
        <mesh position={[0, 0.3, 0]} receiveShadow>
          <boxGeometry args={[1.4, 0.6, 2.0]} />
          <meshStandardMaterial map={woodTex} roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.61, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.3, 1.9]} />
          <meshStandardMaterial map={matTex} roughness={0.9} />
        </mesh>
      </group>

      {/* Tủ gỗ 3 ngăn phòng khách ([1.8, 0.15, -10.9]) + Clue 3 + Battery 1 */}
      <group position={[1.8, 0.15, -10.9]}>
        <mesh position={[0, 0.9, 0]} receiveShadow>
          <boxGeometry args={[1.5, 1.8, 0.5]} />
          <meshStandardMaterial map={woodTex} roughness={0.8} />
        </mesh>
        {!collectedClueIds.includes('clue_diary') && (
          <mesh ref={setDiaryClueMesh} position={[-0.3, 1.0, 0.3]}>
            <boxGeometry args={[0.24, 0.05, 0.32]} />
            <meshStandardMaterial color="#6e2c1b" roughness={0.8} />
          </mesh>
        )}
        {!collectedBatteryIds.includes('battery_1') && (
          <mesh ref={setBat1Mesh} position={[0.35, 1.02, 0.3]}>
            <cylinderGeometry args={[0.04, 0.04, 0.14, 10]} />
            <meshStandardMaterial color="#22c55e" metalness={0.4} roughness={0.4} />
          </mesh>
        )}
      </group>
      <Interactable
        id="clue_diary"
        position={[1.5, 1.15, -10.6]}
        prompt="Nhấn [E] để mở tủ"
        action={() => handleCollectClue('clue_diary')}
        highlightMesh={diaryClueMesh}
        enabled={!collectedClueIds.includes('clue_diary')}
      />
      <Interactable
        id="battery_1"
        position={[2.15, 1.15, -10.6]}
        prompt="Nhấn [E] để lấy pin"
        action={() => collectBattery('battery_1')}
        highlightMesh={bat1Mesh}
        enabled={!collectedBatteryIds.includes('battery_1')}
      />

      {/* Bàn gỗ nhỏ giữa phòng khách */}
      <mesh position={[0, 0.45, -9.2]} receiveShadow>
        <boxGeometry args={[0.9, 0.6, 0.9]} />
        <meshStandardMaterial map={woodTex} roughness={0.8} />
      </mesh>

      {/* Phòng bên: Giường nhỏ trẻ con + Clue 4 dưới gầm giường */}
      <group position={[5.8, 0.15, -10.2]}>
        <mesh position={[0, 0.35, 0]} receiveShadow>
          <boxGeometry args={[1.2, 0.25, 1.8]} />
          <meshStandardMaterial map={woodTex} roughness={0.85} />
        </mesh>
        {!collectedClueIds.includes('clue_shoe') && (
          <mesh ref={setShoeClueMesh} position={[-0.35, 0.08, 0.4]}>
            <boxGeometry args={[0.14, 0.1, 0.24]} />
            <meshStandardMaterial color="#4e3829" roughness={0.9} />
          </mesh>
        )}
      </group>
      <Interactable
        id="clue_shoe"
        position={[5.45, 0.35, -9.8]}
        prompt="Nhấn [E] để xem"
        action={() => handleCollectClue('clue_shoe')}
        highlightMesh={shoeClueMesh}
        enabled={!collectedClueIds.includes('clue_shoe')}
      />

      {/* Phòng bên: Bàn nhỏ + Battery 2 */}
      <group position={[4.4, 0.15, -7.5]}>
        <mesh position={[0, 0.35, 0]} receiveShadow>
          <boxGeometry args={[0.8, 0.7, 0.8]} />
          <meshStandardMaterial map={woodTex} roughness={0.8} />
        </mesh>
        {!collectedBatteryIds.includes('battery_2') && (
          <mesh ref={setBat2Mesh} position={[0, 0.77, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.14, 10]} />
            <meshStandardMaterial color="#22c55e" metalness={0.4} roughness={0.4} />
          </mesh>
        )}
      </group>
      <Interactable
        id="battery_2"
        position={[4.4, 0.92, -7.5]}
        prompt="Nhấn [E] để lấy pin"
        action={() => collectBattery('battery_2')}
        highlightMesh={bat2Mesh}
        enabled={!collectedBatteryIds.includes('battery_2')}
      />

      {/* Cửa sổ nhỏ tường bắc phòng bên + Clue 5 (vết cào) */}
      <mesh ref={setWindowClueMesh} position={[5.0, 1.65, -11.34]}>
        <planeGeometry args={[1.1, 0.9]} />
        <meshStandardMaterial map={windowTex} transparent opacity={0.85} />
      </mesh>
      <Interactable
        id="clue_window"
        position={[5.0, 1.65, -11.34]}
        prompt="Nhấn [E] để xem vết cào"
        action={() => handleCollectClue('clue_window')}
        highlightMesh={windowClueMesh}
        enabled={!collectedClueIds.includes('clue_window')}
      />
    </InteractionProvider>
  );
}
