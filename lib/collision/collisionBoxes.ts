// ============================================================================
// lib/collision/collisionBoxes.ts
// Danh sách AABB vật cản cho 3 khu vực (Khu A sân trước, Khu B hiên nhà, Khu C phòng khách + phòng bên).
// Xử lý va chạm theo từng trục (slide along wall) với bán kính người chơi 0.3 m.
// ============================================================================

export interface AABB {
  id: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export const PLAYER_RADIUS = 0.3;

// Danh sách AABB tĩnh (luôn chặn)
export const STATIC_COLLIDERS: AABB[] = [
  // --- KHU A: Sân trước (15x15m, tâm [0, 0, 5] => X: [-7.5, 7.5], Z: [-2.5, 12.5]) ---
  // Tường nam (chừa lối cổng x in [-1.0, 1.0] để đi từ đường làng 50m vào sân)
  { id: 'wall_a_south_left', minX: -7.8, maxX: -1.0, minZ: 12.2, maxZ: 12.8 },
  { id: 'wall_a_south_right', minX: 1.0, maxX: 7.8, minZ: 12.2, maxZ: 12.8 },
  // Cột cổng nam (2 cột gạch)
  { id: 'gate_pillar_left', minX: -1.5, maxX: -0.9, minZ: 11.7, maxZ: 12.3 },
  { id: 'gate_pillar_right', minX: 0.9, maxX: 1.5, minZ: 11.7, maxZ: 12.3 },
  // Tường tây khu A
  { id: 'wall_a_west', minX: -7.8, maxX: -7.2, minZ: -2.5, maxZ: 12.5 },
  // Tường đông khu A
  { id: 'wall_a_east', minX: 7.2, maxX: 7.8, minZ: -2.5, maxZ: 12.5 },
  // Tường bắc khu A (ngăn khu A và B, chừa lối cửa x in [-0.7, 0.7] tại z = -2.5)
  { id: 'wall_ab_left', minX: -7.5, maxX: -0.7, minZ: -2.7, maxZ: -2.3 },
  { id: 'wall_ab_right', minX: 0.7, maxX: 7.5, minZ: -2.7, maxZ: -2.3 },

  // Giếng trong sân (tâm [4.5, 0, 2.5], bán kính ~0.95)
  { id: 'well', minX: 3.55, maxX: 5.45, minZ: 1.55, maxZ: 3.45 },
  // Lu nước gần giếng (tâm [3.1, 0, 3.2], bán kính 0.5)
  { id: 'water_jar', minX: 2.55, maxX: 3.65, minZ: 2.65, maxZ: 3.75 },
  // Bụi chuối dọc tường tây
  { id: 'banana_1', minX: -6.7, maxX: -5.5, minZ: 2.3, maxZ: 3.7 },
  { id: 'banana_2', minX: -6.7, maxX: -5.5, minZ: 6.3, maxZ: 7.7 },

  // --- KHU B: Hiên nhà (8x4m, tâm [0, 0, -4.5] => X: [-4, 4], Z: [-6.5, -2.5]) ---
  { id: 'wall_b_west', minX: -4.2, maxX: -3.8, minZ: -6.5, maxZ: -2.5 },
  { id: 'wall_b_east', minX: 3.8, maxX: 4.2, minZ: -6.5, maxZ: -2.5 },
  // 4 cột gỗ hiên
  { id: 'pillar_b_1', minX: -3.6, maxX: -3.2, minZ: -3.0, maxZ: -2.6 },
  { id: 'pillar_b_2', minX: 3.2, maxX: 3.6, minZ: -3.0, maxZ: -2.6 },
  { id: 'pillar_b_3', minX: -3.6, maxX: -3.2, minZ: -6.2, maxZ: -5.8 },
  { id: 'pillar_b_4', minX: 3.2, maxX: 3.6, minZ: -6.2, maxZ: -5.8 },
  // Bàn thờ sát tường bắc hiên (lệch trái một chút để không chắn cửa vào phòng khách)
  // Bàn thờ đặt ở [-2.1, 0, -5.9], rộng 1.8m x sâu 0.8m
  { id: 'altar', minX: -3.0, maxX: -1.2, minZ: -6.35, maxZ: -5.45 },
  // Tường ngăn khu B và C (tại z = -6.5, chừa lối cửa x in [-0.7, 0.7])
  { id: 'wall_bc_left', minX: -4.2, maxX: -0.7, minZ: -6.7, maxZ: -6.3 },
  { id: 'wall_bc_right', minX: 0.7, maxX: 7.2, minZ: -6.7, maxZ: -6.3 },

  // --- KHU C: Phòng khách (6x5m, tâm [0, 0, -9] => X: [-3, 3], Z: [-11.5, -6.5]) ---
  { id: 'wall_c_west', minX: -3.2, maxX: -2.8, minZ: -11.5, maxZ: -6.5 },
  { id: 'wall_c_north', minX: -3.2, maxX: 7.2, minZ: -11.7, maxZ: -11.3 },
  // Vách ngăn phòng khách & phòng bên (tại x = 3, chừa cửa thông phòng z in [-9.7, -8.3])
  { id: 'wall_c_mid_top', minX: 2.85, maxX: 3.15, minZ: -11.5, maxZ: -9.7 },
  { id: 'wall_c_mid_bot', minX: 2.85, maxX: 3.15, minZ: -8.3, maxZ: -6.5 },
  // Giường gỗ phòng khách ([-2.0, 0, -10.2], 1.4 x 2.0)
  { id: 'bed_living', minX: -2.75, maxX: -1.25, minZ: -11.25, maxZ: -9.15 },
  // Tủ gỗ 3 ngăn phòng khách ([1.8, 0, -10.9], 1.5 x 0.5)
  { id: 'cabinet', minX: 1.0, maxX: 2.6, minZ: -11.2, maxZ: -10.6 },
  // Bàn gỗ nhỏ giữa phòng khách ([0, 0, -9.2], 0.9 x 0.9)
  { id: 'table_living', minX: -0.5, maxX: 0.5, minZ: -9.7, maxZ: -8.7 },

  // --- KHU C: Phòng bên (4x4m, tâm [5, 0, -9] => X: [3, 7], Z: [-11.5, -6.5]) ---
  { id: 'wall_side_east', minX: 6.8, maxX: 7.2, minZ: -11.5, maxZ: -6.5 },
  // Giường nhỏ trẻ con ([5.8, 0, -10.2], 1.2 x 1.8)
  { id: 'bed_child', minX: 5.15, maxX: 6.45, minZ: -11.15, maxZ: -9.25 },
  // Bàn nhỏ phòng bên ([4.4, 0, -7.5], 0.8 x 0.8)
  { id: 'table_side', minX: 3.95, maxX: 4.85, minZ: -7.95, maxZ: -7.05 },
];

// Collider động cho 2 cánh cửa (chỉ chặn khi cửa đang đóng)
const DOOR_FRONT_COLLIDER: AABB = {
  id: 'door_front',
  minX: -0.75,
  maxX: 0.75,
  minZ: -2.65,
  maxZ: -2.35,
};

const DOOR_BACK_COLLIDER: AABB = {
  id: 'door_back',
  minX: -0.75,
  maxX: 0.75,
  minZ: -6.65,
  maxZ: -6.35,
};

/** Kiểm tra điểm (x, z) có va chạm với bất kỳ AABB nào không */
function collides(
  x: number,
  z: number,
  radius: number,
  doorFrontOpen: boolean,
  doorBackOpen: boolean,
): boolean {
  for (const box of STATIC_COLLIDERS) {
    if (
      x + radius > box.minX &&
      x - radius < box.maxX &&
      z + radius > box.minZ &&
      z - radius < box.maxZ
    ) {
      return true;
    }
  }
  if (!doorFrontOpen) {
    const b = DOOR_FRONT_COLLIDER;
    if (x + radius > b.minX && x - radius < b.maxX && z + radius > b.minZ && z - radius < b.maxZ) {
      return true;
    }
  }
  if (!doorBackOpen) {
    const b = DOOR_BACK_COLLIDER;
    if (x + radius > b.minX && x - radius < b.maxX && z + radius > b.minZ && z - radius < b.maxZ) {
      return true;
    }
  }
  return false;
}

/**
 * Giải quyết va chạm theo từng trục (slide along wall).
 * Nếu di chuyển theo trục X bị chặn → giữ oldX, vẫn cho phép trượt theo trục Z (và ngược lại).
 */
export function resolveCollision(
  oldX: number,
  oldZ: number,
  newX: number,
  newZ: number,
  doorFrontOpen: boolean,
  doorBackOpen: boolean,
): { x: number; z: number } {
  let finalX = newX;
  let finalZ = newZ;

  // Kiểm tra trục X trước
  if (collides(finalX, oldZ, PLAYER_RADIUS, doorFrontOpen, doorBackOpen)) {
    finalX = oldX;
  }
  // Kiểm tra trục Z với finalX đã chốt
  if (collides(finalX, finalZ, PLAYER_RADIUS, doorFrontOpen, doorBackOpen)) {
    finalZ = oldZ;
  }

  return { x: finalX, z: finalZ };
}
