// ============================================================================
// lib/evidence.ts
// Dữ liệu 12 dấu vết mô tả khách quan (không liên kết câu hỏi, không diễn giải).
// ============================================================================

export interface EvidenceItem {
  id: string;
  name: string;
  examineText: string;
  noteText: string;
}

export const EVIDENCE_ITEMS: EvidenceItem[] = [
  {
    id: 'ev_well',
    name: 'Giếng',
    examineText:
      'Giếng cạn nước. Thành giếng có nhiều vết cào mới, sâu, hướng từ trên xuống. Dây thừng buộc quanh miệng giếng, một đầu đứt. Không có gàu múc nước.',
    noteText: 'Giếng — vết cào mới, dây thừng đứt.',
  },
  {
    id: 'ev_paper',
    name: 'Mảnh giấy ố vàng',
    examineText:
      "Mảnh giấy ố vàng. Nét chữ trẻ con: 'Đừng nhìn xuống giếng lúc nửa đêm.'",
    noteText: "Mảnh giấy: 'Đừng nhìn xuống giếng lúc nửa đêm.'",
  },
  {
    id: 'ev_jar',
    name: 'Lu nước',
    examineText: 'Lu nước còn đầy, có váng. Không ai dùng gần đây.',
    noteText: 'Lu nước — nước còn đầy, có váng.',
  },
  {
    id: 'ev_gate',
    name: 'Cổng gỗ',
    examineText: 'Cổng gỗ lim, khóa ngoài. Không có dấu cạy. Chìa khóa không có trong ổ.',
    noteText: 'Cổng gỗ — khóa ngoài, không cạy.',
  },
  {
    id: 'ev_photo',
    name: 'Bức ảnh gia đình',
    examineText:
      "Ảnh gia đình 4 người. Một khuôn mặt bị xé mất — vết xé còn mới, không phải cũ. Mặt sau ghi tay: 'Năm 1993 — cả nhà vẫn đủ.'",
    noteText: "Ảnh gia đình — 1 khuôn mặt bị xé mới. Mặt sau: 'Năm 1993 — cả nhà vẫn đủ.'",
  },
  {
    id: 'ev_incense',
    name: 'Bát hương',
    examineText: 'Tro lạnh. Không có chân hương mới. Không ai thắp hương gần đây.',
    noteText: 'Bát hương — tro lạnh, không chân hương mới.',
  },
  {
    id: 'ev_door',
    name: 'Cửa gỗ lim',
    examineText: 'Cửa gỗ lim. Khóa từ bên trong. Chốt còn nguyên. Không có dấu cạy.',
    noteText: 'Cửa gỗ lim — khóa trong, chốt nguyên, không cạy.',
  },
  {
    id: 'ev_diary',
    name: 'Cuốn nhật ký',
    examineText:
      "Cuốn nhật ký. Vài trang bị xé. Trang còn lại ghi: '…nó lại gõ cửa lúc 3 giờ sáng. Tao không dám mở. Bà bảo kệ nó.'",
    noteText: "Nhật ký — 'nó lại gõ cửa lúc 3 giờ sáng. Tao không dám mở. Bà bảo kệ nó.'",
  },
  {
    id: 'ev_letter',
    name: 'Lá thư',
    examineText:
      "Lá thư viết tay, giấy học trò. Nội dung: 'Mẹ nuôi ơi, con không muốn đi. Con chỉ muốn về nhà. Bé T.'",
    noteText: "Thư của Bé T. gửi mẹ nuôi: 'Con không muốn đi. Con chỉ muốn về nhà.'",
  },
  {
    id: 'ev_shoe',
    name: 'Chiếc giày trẻ con',
    examineText:
      'Một chiếc giày trẻ con, cỡ chân 7 tuổi. Đế dính bùn đất. Chiếc còn lại biến mất.',
    noteText: 'Giày trẻ con — 1 chiếc, đế dính bùn, chiếc kia mất.',
  },
  {
    id: 'ev_scratch',
    name: 'Vết cào trên khung cửa sổ',
    examineText:
      'Vết cào sâu trên khung gỗ, hướng từ trong ra ngoài. Như có ai đó cố thoát ra.',
    noteText: 'Vết cào khung cửa sổ — hướng từ trong ra ngoài.',
  },
  {
    id: 'ev_leave',
    name: 'Đơn xin nghỉ học',
    examineText:
      "Đơn xin nghỉ học viết tay. Nội dung: 'Em xin nghỉ học vì nhà có việc.' Ngày ghi: 16/8/1993.",
    noteText: 'Đơn xin nghỉ học — ngày 16/8/1993 (sáng hôm sau vụ mất tích).',
  },
];
