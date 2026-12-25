// ============================================================================
// lib/evidence.ts
// SỬA Ở PROMPT 6: 24 dấu vết khách quan (không liên kết câu hỏi, không đánh dấu red herring).
// ============================================================================

export interface EvidenceItem {
  id: string;
  name: string;
  examineText: string;
  noteText: string;
}

export const EVIDENCE_ITEMS: EvidenceItem[] = [
  // Khu A — Sân trước (6)
  {
    id: 'ev_well',
    name: 'Giếng',
    examineText:
      'Giếng cạn. Thành giếng có vết cào mới, hướng từ trên xuống. Dây thừng buộc quanh miệng, một đầu đứt.',
    noteText: 'Giếng — vết cào mới, dây thừng đứt.',
  },
  {
    id: 'ev_paper',
    name: 'Mảnh giấy ố vàng',
    examineText: "Nét chữ trẻ con: 'Đừng nhìn xuống giếng lúc nửa đêm.'",
    noteText: "Mảnh giấy: 'Đừng nhìn xuống giếng lúc nửa đêm.'",
  },
  {
    id: 'ev_jar',
    name: 'Lu nước',
    examineText: 'Nước còn đầy, có váng. Không ai dùng gần đây.',
    noteText: 'Lu nước — nước còn đầy, có váng.',
  },
  {
    id: 'ev_gate',
    name: 'Cổng gỗ',
    examineText: 'Khóa ngoài. Không có dấu cạy. Chìa không có trong ổ.',
    noteText: 'Cổng gỗ — khóa ngoài, không cạy.',
  },
  {
    id: 'ev_footprint',
    name: 'Dấu chân trẻ con',
    examineText:
      'Dấu chân trẻ con, cỡ 7 tuổi, hướng từ cổng vào nhà. Đất còn ẩm — mới hơn các dấu khác.',
    noteText: 'Dấu chân trẻ con (cỡ 7t) — hướng từ cổng vào nhà, đất còn ẩm.',
  },
  {
    id: 'ev_redcloth',
    name: 'Mảnh vải đỏ',
    examineText:
      'Mảnh vải đỏ nhỏ, dính trên cành chuối cao 1.5m. Vải còn mới, chưa phai.',
    noteText: 'Mảnh vải đỏ trên cành chuối — vải còn mới.',
  },

  // Khu B — Hiên nhà (5)
  {
    id: 'ev_photo',
    name: 'Bức ảnh gia đình',
    examineText:
      "Ảnh 4 người. Một khuôn mặt bị xé mất — vết xé mới. Mặt sau: 'Năm 1993 — cả nhà vẫn đủ.'",
    noteText: "Ảnh gia đình — 1 khuôn mặt bị xé mới. Mặt sau: 'Năm 1993 — cả nhà vẫn đủ.'",
  },
  {
    id: 'ev_incense',
    name: 'Bát hương',
    examineText: 'Tro lạnh, không chân hương mới. Không ai thắp hương gần đây.',
    noteText: 'Bát hương — tro lạnh, không chân hương mới.',
  },
  {
    id: 'ev_door',
    name: 'Cửa gỗ lim',
    examineText: 'Khóa từ bên trong. Chốt còn nguyên. Không dấu cạy.',
    noteText: 'Cửa gỗ lim — khóa trong, chốt nguyên, không cạy.',
  },
  {
    id: 'ev_sandals',
    name: 'Đôi dép trẻ con',
    examineText:
      'Đôi dép trẻ con, cỡ 7 tuổi, đặt ngay ngắn cạnh bậc thềm. Một chiếc dính bùn.',
    noteText: 'Đôi dép trẻ con (cỡ 7t) cạnh bậc thềm — 1 chiếc dính bùn.',
  },
  {
    id: 'ev_debtbook',
    name: 'Sổ ghi nợ',
    examineText:
      "Sổ ghi nợ của bà N. — vài trang cuối ghi: 'Tháng 6/1993 — vay 50.000đ — chưa trả.' Tên người cho vay bị gạch.",
    noteText: 'Sổ ghi nợ — vay 50.000đ tháng 6/1993 chưa trả, tên bị gạch.',
  },

  // Khu C — Phòng khách + phòng bên (13)
  {
    id: 'ev_diary',
    name: 'Cuốn nhật ký',
    examineText:
      "Vài trang bị xé. Trang còn: '…nó lại gõ cửa lúc 3 giờ sáng. Tao không dám mở. Bà bảo kệ nó.'",
    noteText: "Nhật ký — 'nó lại gõ cửa lúc 3 giờ sáng. Tao không dám mở. Bà bảo kệ nó.'",
  },
  {
    id: 'ev_letter',
    name: 'Lá thư của Bé T.',
    examineText:
      "Thư viết tay, giấy học trò: 'Mẹ nuôi ơi, con không muốn đi. Con chỉ muốn về nhà. Bé T.'",
    noteText: "Thư của Bé T. gửi mẹ nuôi: 'Con không muốn đi. Con chỉ muốn về nhà.'",
  },
  {
    id: 'ev_shoe',
    name: 'Chiếc giày trẻ con',
    examineText: 'Một chiếc giày cỡ 7 tuổi, đế dính bùn. Chiếc còn lại không tìm thấy.',
    noteText: 'Giày trẻ con — 1 chiếc, đế dính bùn, chiếc kia mất.',
  },
  {
    id: 'ev_scratch',
    name: 'Vết cào khung cửa sổ',
    examineText:
      'Vết cào sâu trên khung gỗ, hướng từ trong ra ngoài. Như có ai đó cố thoát ra.',
    noteText: 'Vết cào khung cửa sổ — hướng từ trong ra ngoài.',
  },
  {
    id: 'ev_leave',
    name: 'Đơn xin nghỉ học',
    examineText:
      "Đơn viết tay: 'Em xin nghỉ học vì nhà có việc.' Ngày ghi: 16/8/1993.",
    noteText: 'Đơn xin nghỉ học — ngày 16/8/1993 (sáng hôm sau vụ mất tích).',
  },
  {
    id: 'ev_blood',
    name: 'Vết máu khô',
    examineText:
      'Vết máu khô nhỏ, màu nâu sẫm, trên góc gầm giường. Kích thước ~2cm. Không phải máu tươi.',
    noteText: 'Vết máu khô (~2cm) trên góc gầm giường phòng bên.',
  },
  {
    id: 'ev_birthcert',
    name: 'Giấy khai sinh',
    examineText:
      'Giấy khai sinh của con trai và con gái. Không có giấy khai sinh của người thứ tư.',
    noteText: 'Giấy khai sinh của 2 con — không có của người thứ tư.',
  },
  {
    id: 'ev_oillamp',
    name: 'Đèn dầu còn dầu',
    examineText: 'Đèn dầu còn gần đầy dầu. Bấc đèn cháy dở — như vừa tắt gần đây.',
    noteText: 'Đèn dầu còn gần đầy dầu, bấc cháy dở.',
  },
  {
    id: 'ev_desk',
    name: 'Bàn học trẻ con',
    examineText:
      "Bàn học nhỏ, có vở bài tập lớp 1. Tên học sinh: 'Bé T.' — không phải họ N.",
    noteText: "Bàn học nhỏ — vở bài tập lớp 1 ghi tên 'Bé T.' (không phải họ N.).",
  },
  {
    id: 'ev_clothes',
    name: 'Quần áo trẻ con',
    examineText:
      'Vài bộ quần áo trẻ con, cỡ 7 tuổi. Có một bộ màu đỏ — trùng màu mảnh vải ở bụi chuối.',
    noteText: 'Quần áo trẻ con (cỡ 7t) — có bộ màu đỏ.',
  },
  {
    id: 'ev_woodbox',
    name: 'Hộp gỗ khóa',
    examineText:
      'Hộp gỗ nhỏ, khóa. Bên trong có 3 viên đá cuội và một sợi dây thun buộc tóc.',
    noteText: 'Hộp gỗ nhỏ — 3 viên đá cuội và 1 sợi dây thun buộc tóc.',
  },
  {
    id: 'ev_testimony_h',
    name: 'Lời khai hàng xóm',
    examineText:
      "Bà H. (hàng xóm): 'Đêm đó tôi nghe tiếng gõ cửa nhà họ N. lúc 3 giờ sáng. Gõ 3 tiếng, rồi im. Sáng ra thấy cửa khóa.'",
    noteText: 'Lời khai bà H.: nghe tiếng gõ cửa 3h sáng (3 tiếng rồi im).',
  },
  {
    id: 'ev_testimony_k',
    name: 'Lời khai người cho vay',
    examineText:
      "Ông K. (chủ nợ): 'Tôi đến đòi nợ chiều 15/8. Bà N. bảo tối nay sẽ trả. Tôi không quay lại.'",
    noteText: 'Lời khai ông K. (chủ nợ): đến đòi nợ chiều 15/8, không quay lại.',
  },
];
