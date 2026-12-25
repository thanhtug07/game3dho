// ============================================================================
// components/scene/StaticScene.tsx
// Nội dung scene 3D tĩnh GĐ 1: camera, ánh sáng, fog, bầu trời, sân, tường, props.
// Component này được import ĐỘNG (ssr:false) từ GameCanvas nên chỉ chạy trên client.
//
// GĐ 1: scene TĨNH, KHÔNG tương tác. OrbitControls tạm bật (enablePan=false)
// để người dùng có thể ngó nghiêng. GHI CHÚ: sẽ BỎ OrbitControls ở GĐ 2 khi có
// hệ thống di chuyển riêng (WASD / mobile joystick).
// ============================================================================

'use client';

import { PerspectiveCamera, OrbitControls, Stars } from '@react-three/drei';
import { Sky } from './Sky';
import { Ground } from './Ground';
import { Walls } from './Walls';
import { Props } from './Props';
import { COLORS } from '@/lib/constants';

export default function StaticScene() {
  return (
    <>
      {/* Fog tạo chiều sâu, hòa sân vào bóng đêm */}
      <fog attach="fog" args={[COLORS.night, 8, 28]} />

      {/* Camera: mắt người đứng cao 1.7 m, nhìn về tâm sân [0, 1.5, 0] */}
      <PerspectiveCamera
        makeDefault
        position={[0, 1.7, 8]}
        fov={75}
        onUpdate={(cam) => cam.lookAt(0, 1.5, 0)}
      />

      {/* Ánh sáng môi trường ban đêm (xanh dịu, rất thấp) */}
      <ambientLight intensity={0.15} color={COLORS.nightBlue} />

      {/* Ánh trăng (directional) */}
      <directionalLight position={[10, 15, 5]} intensity={0.4} color={COLORS.moon} />

      {/* Đèn dầu giả lập gần cửa gỗ — chỉ làm điểm nhấn, KHÔNG cast shadow */}
      <pointLight position={[0, 2, -13]} intensity={1.5} distance={8} color={COLORS.lantern} />

      {/* Bầu trời đêm + sao thưa */}
      <Sky />
      <Stars radius={100} depth={50} count={500} factor={4} saturation={0} fade speed={1} />

      {/* Mặt đất gạch + tường bao + props */}
      <Ground />
      <Walls />
      <Props />

      {/*
        TẠM BẬT OrbitControls (không pan) để ngó nghiêng.
        Sẽ xóa ở GĐ 2 khi có di chuyển riêng.
      */}
      <OrbitControls
        enablePan={false}
        target={[0, 1.5, 0]}
        maxPolarAngle={Math.PI / 2.05}
        minDistance={3}
        maxDistance={14}
      />
    </>
  );
}
