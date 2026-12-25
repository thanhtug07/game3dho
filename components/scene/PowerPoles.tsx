// ============================================================================
// components/scene/PowerPoles.tsx
// SỬA Ở PROMPT 11: Bỏ cone sáng khổng lồ chọc trời, thay bằng bóng đèn vàng nhỏ
// treo thấp có PointLight mềm (distance 7m, intensity 1.2).
// ============================================================================

'use client';

const POLES: [number, number][] = [
  [-2.6, 44],
  [-2.6, 26],
  [-2.6, 10],
];

export default function PowerPoles() {
  return (
    <group>
      {POLES.map(([px, pz], idx) => (
        <group key={idx} position={[px, 0, pz]}>
          {/* Cột bê tông */}
          <mesh position={[0, 2.4, 0]} castShadow>
            <cylinderGeometry args={[0.09, 0.13, 4.8, 8]} />
            <meshStandardMaterial color="#4a4a4d" roughness={0.9} />
          </mesh>
          {/* Tay đòn */}
          <mesh position={[0.35, 4.45, 0]} rotation={[0, 0, -0.25]}>
            <cylinderGeometry args={[0.025, 0.025, 0.9, 6]} />
            <meshStandardMaterial color="#333336" roughness={0.7} metalness={0.5} />
          </mesh>
          {/* Bóng đèn vàng treo thấp */}
          <mesh position={[0.7, 4.3, 0]}>
            <sphereGeometry args={[0.08, 12, 12]} />
            <meshBasicMaterial color="#f2a65a" />
          </mesh>
          <pointLight
            position={[0.7, 4.15, 0]}
            color="#f2a65a"
            intensity={1.2}
            distance={7}
            decay={2}
          />
        </group>
      ))}
    </group>
  );
}
