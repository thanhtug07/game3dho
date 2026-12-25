// ============================================================================
// lib/cases.ts
// Dữ liệu 3 hồ sơ vụ án hư cấu (ẩn dụ, KHÔNG nêu tên thật, địa danh thật, ngày chính xác).
// ============================================================================

export interface CaseFile {
  slug: string;
  title: string;
  inspiredBy: string;
  summary: string;
  keyMotifs: string[];
  contentWarning: string;
  year: string;
  region: string;
}

export const CASE_FILES: CaseFile[] = [
  {
    slug: 'ngoi-nha-cuoi-ngo',
    title: 'Ngôi nhà cuối ngõ',
    inspiredBy: 'Cảm hứng từ một vụ án hình sự đã xét xử tại Việt Nam (thập niên 1990)',
    summary:
      'Một gia đình bốn người sống trong ngôi nhà cuối ngõ. Người ta kể rằng, sau đêm định mệnh ấy, cái giếng sau nhà không còn trong veo như trước. Ba mươi năm sau, một điều tra viên trẻ quay lại — và những giấc mơ lặp lại bắt đầu.',
    keyMotifs: ['cái giếng', 'bàn thờ', 'giấc mơ lặp lại'],
    contentWarning: 'Tâm lý kinh dị, 16+',
    year: 'thập niên 1990',
    region: 'Bắc Bộ',
  },
  {
    slug: 'buc-anh-bi-xe',
    title: 'Bức ảnh bị xé',
    inspiredBy: 'Cảm hứng từ một vụ mất tích chưa có kết luận (miền Trung, đầu 2000s)',
    summary:
      'Một bức ảnh gia đình, một khuôn mặt bị xé mất. Không ai nhớ nổi người thứ tư trong bức ảnh là ai — kể cả người đã chụp nó. Cho đến khi một cuốn nhật ký cũ được tìm thấy trong tủ gỗ.',
    keyMotifs: ['bức ảnh', 'cuốn nhật ký', 'người thứ tư'],
    contentWarning: 'Tâm lý kinh dị, 16+',
    year: 'đầu 2000s',
    region: 'miền Trung',
  },
  {
    slug: 'tieng-go-luc-3-gio-sang',
    title: 'Tiếng gõ lúc 3 giờ sáng',
    inspiredBy: 'Cảm hứng từ một vụ án gây rúng động dư luận (miền Nam, thập niên 2010)',
    summary:
      'Ba giờ sáng. Tiếng gõ cửa. Không ai mở. Sáng hôm sau, người ta phát hiện một chiếc giày trẻ con dưới gầm giường — và vết cào trên khung cửa sổ. Câu chuyện chưa từng được kể trọn vẹn.',
    keyMotifs: ['tiếng gõ cửa', 'chiếc giày', 'vết cào'],
    contentWarning: 'Tâm lý kinh dị, 16+',
    year: 'thập niên 2010',
    region: 'miền Nam',
  },
];
