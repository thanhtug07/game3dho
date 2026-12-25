// ============================================================================
// components/entity/waypoints.ts
// 6 waypoint trong nhà (hiên nhà, phòng khách 2 điểm, phòng bên 2 điểm, cửa sau).
// ============================================================================

export const ENTITY_WAYPOINTS: [number, number, number][] = [
  [0, 0.15, -4.5],   // Hiên nhà
  [-1.2, 0.15, -8.2], // Phòng khách 1
  [1.2, 0.15, -9.8],  // Phòng khách 2
  [4.2, 0.15, -8.5],  // Phòng bên 1
  [5.2, 0.15, -9.5],  // Phòng bên 2
  [0, 0.15, -7.0],    // Gần cửa sau
];
