// ============================================================================
// lib/constants.ts
// Tập trung các hằng số dùng chung của toàn bộ game.
// Lưu ý nội dung cấm (xem spec GĐ 1): KHÔNG có tên thật / địa danh thật /
// ngày tháng thật. Mọi thông tin chỉ dùng từ chung chung (Bắc Bộ, thập niên...).
// ============================================================================

/** Tên game (tiêu đề chính) */
export const GAME_TITLE = 'HỒ SƠ BÓNG ĐÊM';

/** Tên game tiếng Anh (dùng cho OG / SEO) */
export const GAME_TITLE_EN = 'Shadow Dossier';

/** URL gốc của site (dùng cho metadata). Thay bằng domain Vercel thật khi deploy. */
export const SITE_URL = 'https://ho-so-bong-dem.vercel.app';

/**
 * Disclaimer ngắn hiển thị trực tiếp trên landing page.
 * Nội dung cố định, bắt buộc hiển thị (không được ẩn).
 */
export const DISCLAIMER =
  'Game demo lấy cảm hứng từ các vụ án hình sự đã xét xử tại Việt Nam. Mọi nhân vật, tình tiết, địa danh đều hư cấu. Nội dung tâm lý — kinh dị, không phù hợp trẻ dưới 16 tuổi. Không mô tả chi tiết hành vi phạm tội.';

/**
 * Nội dung modal xác nhận 16+ khi lần đầu vào /play.
 */
export const DISCLAIMER_MODAL = {
  title: 'Trước khi bước vào',
  body: 'Bạn sắp bước vào không gian điều tra tâm lý kinh dị. Nội dung dành cho người từ 16 tuổi trở lên, có thể có âm thanh đột ngột nhẹ và không phù hợp với người nhạy cảm.',
  bullets: [
    'Nội dung hư cấu, lấy cảm hứng từ các vụ án đã xét xử.',
    'Có yếu tố tâm lý kinh dị, không có bạo lực máu me.',
    'Bạn có thể thoát bất cứ lúc nào bằng phím ESC.',
  ],
} as const;

/**
 * Bảng màu chủ đạo của game (theme tối).
 * Đồng bộ với tailwind.config.ts và globals.css.
 */
export const COLORS = {
  blood: '#8B0000',
  bone: '#E8DCC4',
  night: '#0A0A0F',
  ash: '#3A3A45',
  lantern: '#F5A623',
  // Màu phụ trợ dùng trong 3D scene
  nightBlue: '#1a2a3a', // ánh sáng môi trường ban đêm
  moon: '#8aa0c0', // ánh trăng
  grass: '#2e4a2e', // lá cây chuối tối
  woodDark: '#3a2416', // gỗ lim / vân gỗ
  woodTrunk: '#5a3d23', // thân cây chuối
  plaster: '#c9b896', // vôi vàng ố tường
} as const;

/** Tổng số manh mối cần thu thập (GĐ 1 chỉ hiển thị tĩnh 0/5) */
export const TOTAL_CLUES = 5;

/** Khóa localStorage lưu trạng thái đã xác nhận 16+ */
export const STORAGE_KEY_ACCEPTED = 'hsb_demo_accepted_v1';
