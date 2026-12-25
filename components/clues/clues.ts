// ============================================================================
// components/clues/clues.ts
// Dữ liệu 5 manh mối trong GĐ 2.
// ============================================================================

export interface Clue {
  id: string;
  title: string;
  description: string;
  collected: boolean;
}

export const INITIAL_CLUES: Clue[] = [
  {
    id: 'clue_well',
    title: 'Mảnh giấy ố vàng',
    description:
      "Mảnh giấy ố vàng, nét chữ nguệch ngoạc: 'Đừng nhìn xuống giếng lúc nửa đêm.'",
    collected: false,
  },
  {
    id: 'clue_altar',
    title: 'Bức ảnh cũ',
    description:
      "Bức ảnh gia đình 4 người, một khuôn mặt bị xé mất. Mặt sau ghi: 'Năm 1993 — cả nhà vẫn đủ.'",
    collected: false,
  },
  {
    id: 'clue_diary',
    title: 'Cuốn nhật ký',
    description:
      "Vài trang nhật ký bị xé. Trang còn lại: '…nó lại gõ cửa lúc 3 giờ sáng. Tao không dám mở.'",
    collected: false,
  },
  {
    id: 'clue_shoe',
    title: 'Chiếc giày trẻ con',
    description:
      'Một chiếc giày trẻ con, còn một chiếc nữa thì biến mất. Đế giày dính đầy bùn đất.',
    collected: false,
  },
  {
    id: 'clue_window',
    title: 'Vết cào trên khung gỗ',
    description:
      'Những vết cào sâu trên khung cửa sổ, như có ai đó đã cố thoát ra trong vô vọng.',
    collected: false,
  },
];
