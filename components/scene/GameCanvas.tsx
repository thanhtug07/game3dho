// ============================================================================
// components/scene/GameCanvas.tsx
// Wrapper <Canvas> + Suspense. StaticScene (chứa toàn bộ nội dung 3D) được
// import ĐỘNG với ssr:false để three.js KHÔNG chạy lúc server-render
// (tránh lỗi document/window). HUD được vẽ đè lên trên (pointer-events: none).
// ============================================================================

'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import { Hud } from '@/components/hud/Hud';

// Chỉ load ở client
const StaticScene = dynamic(() => import('./StaticScene'), { ssr: false });

export default function GameCanvas() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-night">
      <Canvas
        shadows={false}
        dpr={[1, 2]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <StaticScene />
        </Suspense>
      </Canvas>

      {/* HUD khung đè lên scene */}
      <Hud />
    </div>
  );
}
