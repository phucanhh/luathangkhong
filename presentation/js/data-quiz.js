(function (global) {
  'use strict';

  const AeroDeck = (global.AeroDeck = global.AeroDeck || {});

  // 30 sinh viên từ docs/students.json (đã loại 3 người thuyết trình: Nguyễn Phúc Anh, Nguyễn Thiện Dũng, Hoàng Kim Đức Thắng)
  AeroDeck.DEFAULT_STUDENTS = [
    { id: '202421108', fullName: 'Nguyễn Duy An', slot1: 'Nguyễn', slot2: 'Duy', slot3: 'An' },
    { id: '202421103', fullName: 'Nguyễn Đăng Bách', slot1: 'Nguyễn', slot2: 'Đăng', slot3: 'Bách' },
    { id: '202421093', fullName: 'Triệu Gia Bảo', slot1: 'Triệu', slot2: 'Gia', slot3: 'Bảo' },
    { id: '202421092', fullName: 'Nguyễn Việt Cường', slot1: 'Nguyễn', slot2: 'Việt', slot3: 'Cường' },
    { id: '202421077', fullName: 'Lê Hồng Đức', slot1: 'Lê', slot2: 'Hồng', slot3: 'Đức' },
    { id: '202421076', fullName: 'Nguyễn Thái Đức', slot1: 'Nguyễn', slot2: 'Thái', slot3: 'Đức' },
    { id: '202421079', fullName: 'Mai Đức Dũng', slot1: 'Mai', slot2: 'Đức', slot3: 'Dũng' },
    { id: '202421105', fullName: 'Đặng Văn Dũng', slot1: 'Đặng', slot2: 'Văn', slot3: 'Dũng' },
    { id: '202421080', fullName: 'Lê Đăng Dương', slot1: 'Lê', slot2: 'Đăng', slot3: 'Dương' },
    { id: '202421106', fullName: 'Nguyễn Đức Duy', slot1: 'Nguyễn', slot2: 'Đức', slot3: 'Duy' },
    { id: '202421096', fullName: 'Hà Thị Thúy Hằng', slot1: 'Hà', slot2: 'Thị', slot3: 'Thúy Hằng' },
    { id: '202421100', fullName: 'Phạm Bảo Gia Hưng', slot1: 'Phạm', slot2: 'Bảo', slot3: 'Gia Hưng' },
    { id: '202421082', fullName: 'Quách Đức Huy', slot1: 'Quách', slot2: 'Đức', slot3: 'Huy' },
    { id: '202421102', fullName: 'Đinh Quang Huy', slot1: 'Đinh', slot2: 'Quang', slot3: 'Huy' },
    { id: '202421101', fullName: 'Đoàn Quang Huy', slot1: 'Đoàn', slot2: 'Quang', slot3: 'Huy' },
    { id: '202421104', fullName: 'Phạm Nguyên Khánh', slot1: 'Phạm', slot2: 'Nguyên', slot3: 'Khánh' },
    { id: '202421090', fullName: 'Phạm Thành Lam', slot1: 'Phạm', slot2: 'Thành', slot3: 'Lam' },
    { id: '20238842', fullName: 'Nguyễn Hải Lâm', slot1: 'Nguyễn', slot2: 'Hải', slot3: 'Lâm' },
    { id: '202421109', fullName: 'Hoàng Văn Mạnh', slot1: 'Hoàng', slot2: 'Văn', slot3: 'Mạnh' },
    { id: '202421088', fullName: 'Vũ Đức Minh', slot1: 'Vũ', slot2: 'Đức', slot3: 'Minh' },
    { id: '202421110', fullName: 'Đỗ Trần Nhật Minh', slot1: 'Đỗ', slot2: 'Trần', slot3: 'Nhật Minh' },
    { id: '202421094', fullName: 'Nguyễn Hùng Nam', slot1: 'Nguyễn', slot2: 'Hùng', slot3: 'Nam' },
    { id: '202421089', fullName: 'Trần Hải Nam', slot1: 'Trần', slot2: 'Hải', slot3: 'Nam' },
    { id: '202421112', fullName: 'Đỗ Đức Nhật', slot1: 'Đỗ', slot2: 'Đức', slot3: 'Nhật' },
    { id: '202421113', fullName: 'Lê Tuệ Nhi', slot1: 'Lê', slot2: 'Tuệ', slot3: 'Nhi' },
    { id: '20238850', fullName: 'Ngô Dương Nhật', slot1: 'Ngô', slot2: 'Dương', slot3: 'Nhật' },
    { id: '202421115', fullName: 'Bùi Minh Quang', slot1: 'Bùi', slot2: 'Minh', slot3: 'Quang' },
    { id: '202421116', fullName: 'Cao Tuấn Thành', slot1: 'Cao', slot2: 'Tuấn', slot3: 'Thành' },
    { id: '202421117', fullName: 'Nguyễn Duy Triệu', slot1: 'Nguyễn', slot2: 'Duy', slot3: 'Triệu' },
    { id: '202421121', fullName: 'Lê Anh Tùng', slot1: 'Lê', slot2: 'Anh', slot3: 'Tùng' }
  ];

  // Bộ 5 câu hỏi ôn tập bao phủ đủ 6 chuyên đề mới (có thể chỉnh sửa/thay thế trực tiếp trong Modal phím R)
  AeroDeck.QUESTIONS = [
    {
      id: 1,
      topic: 'Mục 1 · Luật HKDDVN 130/2025 & TT 52/2022',
      question:
        'Theo Luật HKDDVN số 130/2025/QH15 (hiệu lực 01/07/2026) và Thông tư 52/2022/TT-BGTVT, điều khoản nào quy định trực tiếp việc giảm phát thải và hạn chế tiếng ồn tàu bay?',
      options: [
        { key: 'A', text: 'Điều 7 Luật 130/2025 & TT 12/2022/TT-BGTVT' },
        { key: 'B', text: 'Điều 9 Luật 130/2025 & Điều 3, 6, 9 TT 52/2022/TT-BGTVT' },
        { key: 'C', text: 'Điều 54 Luật 130/2025 & VBHN 20/2020' },
        { key: 'D', text: 'Điều 26 Luật 130/2025 & NĐ 05/2022/NĐ-CP' }
      ],
      answerKey: 'B',
      legalBasis:
        'Điều 9 Luật HKDDVN số 130/2025/QH15 (thông qua 10/12/2025, hiệu lực 01/07/2026) và các Điều 3, 6, 8, 9 Thông tư 52/2022/TT-BGTVT.'
    },
    {
      id: 2,
      topic: 'Mục 2 · Đo ồn & Bản đồ QCVN 26:2025/BNNMT',
      question:
        'Theo QCVN 26:2025/BNNMT và Điều 8 TT 52/2022, giới hạn tiếng ồn Khu vực B (khu dân cư) cho 3 khung giờ Ngày / Tối / Đêm lần lượt là bao nhiêu?',
      options: [
        { key: 'A', text: '70 / 60 / 55 dBA' },
        { key: 'B', text: '55 / 50 / 45 dBA (bắt buộc chuyển tiếp xong từ 01/01/2027)' },
        { key: 'C', text: '65 / 55 / 50 dBA' },
        { key: 'D', text: '50 / 45 / 40 dBA' }
      ],
      answerKey: 'B',
      legalBasis:
        'Thông tư 01/2025/TT-BNNMT ban hành QCVN 26:2025/BNNMT (chuyển tiếp hết 31/12/2026, bắt buộc toàn quốc 01/01/2027); Bản đồ lập theo ICAO Doc 9911 & QĐ 554/QĐ-CHK.'
    },
    {
      id: 3,
      topic: 'Mục 3 · Tiêu chuẩn Từng loại Tàu bay (Annex 16)',
      question:
        'Trong ICAO Annex 16 Quyển I, tiêu chuẩn tiếng ồn đối với tàu bay cánh quạt nhẹ (MTOM ≤ 8.618 kg) và trực thăng được quy định tại các Chương nào?',
      options: [
        { key: 'A', text: 'Cánh quạt nhẹ: Chapter 6 & 10 (dBA LAmax) · Trực thăng: Chapter 8 & 11' },
        { key: 'B', text: 'Cùng áp dụng chung một mức 65–107 dBA theo khoảng cách sân bay' },
        { key: 'C', text: 'Chỉ áp dụng Chapter 14 cho mọi loại tàu bay và trực thăng' },
        { key: 'D', text: 'Trực thăng áp dụng Chapter 2, cánh quạt nhẹ áp dụng Chapter 12' }
      ],
      answerKey: 'A',
      legalBasis:
        'ICAO Annex 16 Volume I phân tách rõ: Phản lực & cánh quạt > 8.618 kg (Ch. 3/4/14, EPNdB); cánh quạt nhẹ ≤ 8.618 kg (Ch. 6/10, dBA LAmax); trực thăng (Ch. 8/11).'
    },
    {
      id: 4,
      topic: 'Mục 4 · Xử phạt NĐ 162/2018 & NĐ 45/2022',
      question:
        'Điểm khác biệt về chủ thể áp dụng mức phạt tiền ghi trong Điều 14–15 NĐ 162/2018/NĐ-CP so với Điều 22 NĐ 45/2022/NĐ-CP là gì?',
      options: [
        { key: 'A', text: 'Cả hai Nghị định đều ghi mức phạt cá nhân, tổ chức nhân đôi' },
        { key: 'B', text: 'NĐ 162/2018 ghi sẵn mức Tổ chức (cá nhân 1/2); NĐ 45/2022 ghi mức Cá nhân (tổ chức ×2, tối đa 320tr)' },
        { key: 'C', text: 'NĐ 45/2022 chỉ phạt cảnh cáo không có khung tiền' },
        { key: 'D', text: 'Cả hai Nghị định đều xử phạt tại Điều 67 với mức tối đa 200 triệu' }
      ],
      answerKey: 'B',
      legalBasis:
        'Khoản 3 Điều 3 NĐ 162/2018/NĐ-CP (mức Chương II là mức tổ chức: 20–40tr thiếu GCN ồn, 40–60tr thiếu bản đồ ồn); Khoản 2 Điều 6 & Điều 22 NĐ 45/2022/NĐ-CP (cá nhân 140–160tr, tổ chức ×2 = 280–320tr).'
    },
    {
      id: 5,
      topic: 'Mục 5 & 6 · Balanced Approach & Án lệ Thực tế',
      question:
        'Điểm chung cốt lõi rút ra từ phán quyết Grand Chamber vụ Hatton v. UK (2003) và Tòa Tối cao Hà Lan vụ Schiphol (07/2024) là gì?',
      options: [
        { key: 'A', text: 'Cấm toàn bộ chuyến bay đêm ngay lập tức mà không cần đánh giá tác động' },
        { key: 'B', text: 'Hãng hàng không được miễn mọi nghĩa vụ giảm ồn nếu có Giấy chứng nhận loại' },
        { key: 'C', text: 'Bảo vệ cư dân là bắt buộc, nhưng hạn chế khai thác phải tuân thủ quy trình cân bằng (Balanced Approach) & bảo đảm quyền khiếu kiện' },
        { key: 'D', text: 'Sân bay Heathrow phải bồi thường 50 triệu bảng Anh theo Đạo luật 1974' }
      ],
      answerKey: 'C',
      legalBasis:
        'Hatton v. UK (Grand Chamber 08/07/2003: margin of appreciation ở Đ8, vi phạm Đ13); Hoge Raad (12/07/2024: cắt giảm chuyến Schiphol bắt buộc qua Balanced Approach EU 598/2014 & ICAO Doc 9829).'
    }
  ];
})(window);
