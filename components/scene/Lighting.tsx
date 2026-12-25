// ============================================================================
// components/scene/Lighting.tsx
// Ánh sáng đêm Bắc Bộ thực tế: ambient rất tối, hemisphere, moonlight 2048x2048.
// ============================================================================

'use client';

export default function Lighting() {
  return (
    <group>
      <ambientLight intensity={0.08} color="#1a2430" />
      <hemisphereLight args={['#2a3a4a', '#0a0805', 0.15]} />
      <directionalLight
        position={[30, 50, 20]}
        intensity={0.6}
        color="#8aa0c0"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-60}
        shadow-camera-right={60}
        shadow-camera-top={60}
        shadow-camera-bottom={-60}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />
    </group>
  );
}
