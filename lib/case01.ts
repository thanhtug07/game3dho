// ============================================================================
// lib/case01.ts
// Dữ liệu khách quan của Hồ sơ vụ án 01/1993-BB và 3 câu hỏi cần trả lời.
// ============================================================================

export const CASE_01 = {
  code: 'HỒ SƠ SỐ 01/1993-BB',
  agency: 'CÔNG AN TỈNH — PHÒNG ĐIỀU TRA',
  title: 'NGÔI NHÀ CUỐI NGÕ',
  time: 'Đêm 15 tháng 8 năm 1993 (âm lịch) — đêm rằm',
  location: 'Nhà gỗ lim, vùng Bắc Bộ (địa danh đã lược bỏ)',
  victims: 'Gia đình họ N. — 4 người (45t, 42t, 12t, 7t)',
  status: 'Mất tích không dấu vết. Cửa khóa từ bên trong.',
  initialConclusion: 'Không xác định nguyên nhân. Đình trệ 30 năm.',
  reopened: 'Mở lại năm 2023 — do phát hiện mới',
  summary:
    'Đêm 15 tháng 8 năm 1993, gia đình họ N. biến mất khỏi ngôi nhà cuối ngõ. Sáng hôm sau, hàng xóm thấy cửa khóa từ bên trong, đèn dầu vẫn cháy, cơm còn trong nồi — nhưng không một ai còn ở đó. Ba mươi năm sau, hồ sơ được mở lại. Bạn là người đầu tiên bước vào.',
  mysteries: [
    'Một bức ảnh gia đình bốn người. Một khuôn mặt bị xé mất.',
    'Một bà hàng xóm kể: "Đêm đó có tiếng gõ cửa lúc 3 giờ sáng. Không ai mở."',
    'Một chiếc giày trẻ con dưới gầm giường. Chiếc còn lại — không tìm thấy.',
  ],
  questions: [
    {
      id: 'q1' as const,
      title: '1. Người thứ tư trong bức ảnh là ai?',
      options: [
        { key: 'A' as const, label: 'A. Một người họ hàng xa' },
        { key: 'B' as const, label: 'B. Một đứa con nuôi' },
        { key: 'C' as const, label: 'C. Một người hàng xóm' },
      ],
    },
    {
      id: 'q2' as const,
      title: '2. Ai đã gõ cửa lúc 3 giờ sáng?',
      options: [
        { key: 'A' as const, label: 'A. Kẻ trộm' },
        { key: 'B' as const, label: 'B. Đứa con nuôi quay về' },
        { key: 'C' as const, label: 'C. Hồn ma' },
      ],
    },
    {
      id: 'q3' as const,
      title: '3. Gia đình đã biến đi đâu?',
      options: [
        { key: 'A' as const, label: 'A. Bỏ trốn khỏi làng' },
        { key: 'B' as const, label: 'B. Xuống giếng' },
        { key: 'C' as const, label: 'C. Bị bắt cóc' },
      ],
    },
  ],
};
