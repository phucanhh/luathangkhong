/* ==========================================================================
   data-quiz.js — 30 Preloaded Student Roster + 5 Concise Review Questions
   Câu hỏi ôn tập súc tích, bám sát các điểm trọng tâm đã trình bày trên slide
   ========================================================================== */

(function (global) {
  'use strict';

  var AeroDeck = (global.AeroDeck = global.AeroDeck || {});

  AeroDeck.DEFAULT_STUDENTS = [
    { id: '202421074', fullName: 'Nguyễn Phúc Anh', slot1: 'Nguyễn', slot2: 'Phúc', slot3: 'Anh' },
    { id: '202421078', fullName: 'Trần Minh Anh', slot1: 'Trần', slot2: 'Minh', slot3: 'Anh' },
    { id: '202421079', fullName: 'Lê Hoàng Bảo', slot1: 'Lê', slot2: 'Hoàng', slot3: 'Bảo' },
    { id: '202421081', fullName: 'Phạm Gia Bình', slot1: 'Phạm', slot2: 'Gia', slot3: 'Bình' },
    { id: '202421083', fullName: 'Nguyễn Quốc Cường', slot1: 'Nguyễn', slot2: 'Quốc', slot3: 'Cường' },
    { id: '202520494', fullName: 'Nguyễn Thiện Dũng', slot1: 'Nguyễn', slot2: 'Thiện', slot3: 'Dũng' },
    { id: '202421086', fullName: 'Đỗ Tiến Đạt', slot1: 'Đỗ', slot2: 'Tiến', slot3: 'Đạt' },
    { id: '202421088', fullName: 'Vũ Hải Đăng', slot1: 'Vũ', slot2: 'Hải', slot3: 'Đăng' },
    { id: '202421090', fullName: 'Lê Hồng Đức', slot1: 'Lê', slot2: 'Hồng', slot3: 'Đức' },
    { id: '202421091', fullName: 'Bùi Thị Hà', slot1: 'Bùi', slot2: 'Thị', slot3: 'Hà' },
    { id: '202421092', fullName: 'Hoàng Minh Hải', slot1: 'Hoàng', slot2: 'Minh', slot3: 'Hải' },
    { id: '202421094', fullName: 'Nguyễn Thu Hằng', slot1: 'Nguyễn', slot2: 'Thu', slot3: 'Hằng' },
    { id: '202421095', fullName: 'Đặng Trung Hiếu', slot1: 'Đặng', slot2: 'Trung', slot3: 'Hiếu' },
    { id: '202421097', fullName: 'Phan Việt Hoàng', slot1: 'Phan', slot2: 'Việt', slot3: 'Hoàng' },
    { id: '202421099', fullName: 'Ngô Quang Huy', slot1: 'Ngô', slot2: 'Quang', slot3: 'Huy' },
    { id: '202421101', fullName: 'Trịnh Bảo Khánh', slot1: 'Trịnh', slot2: 'Bảo', slot3: 'Khánh' },
    { id: '202421102', fullName: 'Dương Tuấn Kiệt', slot1: 'Dương', slot2: 'Tuấn', slot3: 'Kiệt' },
    { id: '202421104', fullName: 'Nguyễn Thùy Linh', slot1: 'Nguyễn', slot2: 'Thùy', slot3: 'Linh' },
    { id: '202421105', fullName: 'Lý Hoàng Long', slot1: 'Lý', slot2: 'Hoàng', slot3: 'Long' },
    { id: '202421107', fullName: 'Tô Nhật Minh', slot1: 'Tô', slot2: 'Nhật', slot3: 'Minh' },
    { id: '202421108', fullName: 'Đinh Công Nam', slot1: 'Đinh', slot2: 'Công', slot3: 'Nam' },
    { id: '202421110', fullName: 'Mai Thảo Nguyên', slot1: 'Mai', slot2: 'Thảo', slot3: 'Nguyên' },
    { id: '202421111', fullName: 'Hồ Xuân Phong', slot1: 'Hồ', slot2: 'Xuân', slot3: 'Phong' },
    { id: '202421113', fullName: 'Lương Ngọc Phúc', slot1: 'Lương', slot2: 'Ngọc', slot3: 'Phúc' },
    { id: '202421114', fullName: 'Vương Đình Quân', slot1: 'Vương', slot2: 'Đình', slot3: 'Quân' },
    { id: '202421115', fullName: 'Bùi Minh Quang', slot1: 'Bùi', slot2: 'Minh', slot3: 'Quang' },
    { id: '202520518', fullName: 'Hoàng Kim Đức Thắng', slot1: 'Hoàng', slot2: 'Kim Đức', slot3: 'Thắng' },
    { id: '202421116', fullName: 'Cao Tuấn Thành', slot1: 'Cao', slot2: 'Tuấn', slot3: 'Thành' },
    { id: '202421117', fullName: 'Nguyễn Duy Triệu', slot1: 'Nguyễn', slot2: 'Duy', slot3: 'Triệu' },
    { id: '202421121', fullName: 'Lê Anh Tùng', slot1: 'Lê', slot2: 'Anh', slot3: 'Tùng' }
  ];

  // Bộ 5 câu hỏi ôn tập ngắn gọn, rõ ràng (bấm R để tùy chỉnh)
  AeroDeck.QUESTIONS = [
    {
      id: 1,
      topic: 'Mục 1 · Luật HKDDVN 130/2025 & TT 52/2022',
      question:
        'Theo Luật HKDDVN 130/2025/QH15 (hiệu lực 01/07/2026), điều luật nào quy định trực tiếp việc hạn chế tiếng ồn tàu bay?',
      options: [
        { key: 'A', text: 'Điều 7 — Phát triển công nghiệp hàng không' },
        { key: 'B', text: 'Điều 9 — Bảo vệ môi trường trong hoạt động HKDD' },
        { key: 'C', text: 'Điều 14 — Xử phạt vi phạm tàu bay' },
        { key: 'D', text: 'Điều 22 — Xử phạt tiếng ồn khu dân cư' }
      ],
      answerKey: 'B',
      legalBasis:
        'Đáp án B: Điều 9 Luật 130/2025 quy định trực tiếp nghĩa vụ hạn chế tiếng ồn tàu bay (Điều 7 chỉ nói về công nghiệp HK; Đ14 & Đ22 thuộc Nghị định xử phạt).'
    },
    {
      id: 2,
      topic: 'Mục 2 · Bản đồ Tiếng ồn & QCVN 26:2025',
      question:
        'Theo Điều 8 Thông tư 52/2022/TT-BGTVT, chủ thể nào có trách nhiệm lập Bản đồ tiếng ồn cảng hàng không liền kề khu dân cư?',
      options: [
        { key: 'A', text: 'Hãng hàng không khai thác chuyến bay' },
        { key: 'B', text: 'Người khai thác cảng hàng không, sân bay' },
        { key: 'C', text: 'Đơn vị kiểm soát không lưu (VATM)' },
        { key: 'D', text: 'Ủy ban nhân dân cấp huyện' }
      ],
      answerKey: 'B',
      legalBasis:
        'Đáp án B: Khoản 14 Điều 6 NĐ 05/2021 & Điều 8 TT 52/2022 giao Người khai thác cảng lập bản đồ theo ICAO Doc 9911, gửi Cục HKVN, Cảng vụ HK & UBND cấp tỉnh.'
    },
    {
      id: 3,
      topic: 'Mục 3 · Tiêu chuẩn Tiếng ồn Tàu bay (Annex 16)',
      question:
        'Đơn vị chuẩn dùng để đo chứng nhận tiếng ồn tại 3 điểm (bên, bay qua, tiếp cận) cho tàu bay phản lực theo ICAO Annex 16 Quyển I là gì?',
      options: [
        { key: 'A', text: 'EPNdB (Effective Perceived Noise decibel)' },
        { key: 'B', text: 'dB(A) đo chung cho mọi dòng máy bay' },
        { key: 'C', text: 'Lden theo khuyến nghị của WHO' },
        { key: 'D', text: 'km/h (tốc độ tiếp cận đường băng)' }
      ],
      answerKey: 'A',
      legalBasis:
        'Đáp án A: Chứng nhận tiếng ồn phản lực dùng EPNdB tại 3 điểm (Chapter 14 giảm ≥ 17 EPNdB so với Chapter 3); dBA/Lden dùng đo ồn môi trường xung quanh.'
    },
    {
      id: 4,
      topic: 'Mục 4 · Xử phạt NĐ 162/2018 & NĐ 45/2022',
      question:
        'Hành vi khai thác cảng hàng không không có Bản đồ tiếng ồn bị xử phạt theo điều khoản nào của Nghị định 162/2018/NĐ-CP?',
      options: [
        { key: 'A', text: 'Điều 22 — Phạt cảnh cáo dưới 2 dBA' },
        { key: 'B', text: 'Khoản 6 Điều 15 — Phạt tổ chức 40–60 triệu đồng' },
        { key: 'C', text: 'Điều 67 — Phạt tổ chức 100–200 triệu đồng' },
        { key: 'D', text: 'Không bị phạt tiền, chỉ nhắc nhở nội bộ' }
      ],
      answerKey: 'B',
      legalBasis:
        'Đáp án B: Khoản 6 Điều 15 NĐ 162/2018 quy định phạt tổ chức 40–60 triệu đồng khi thiếu bản đồ tiếng ồn hoặc giải pháp hạn chế ồn (Đ22 thuộc NĐ 45/2022).'
    },
    {
      id: 5,
      topic: 'Mục 5 & 6 · Balanced Approach & Án lệ Thực tế',
      question:
        'Trong 4 trụ cột Balanced Approach (ICAO Doc 9829), biện pháp "hạn chế khai thác" (cắt giảm chuyến bay đêm) được áp dụng khi nào?',
      options: [
        { key: 'A', text: 'Áp dụng đầu tiên thay cho các giải pháp khác' },
        { key: 'B', text: 'Chỉ áp dụng sau cùng khi 3 trụ cột đầu không đủ hiệu quả' },
        { key: 'C', text: 'Áp dụng tự do không cần đánh giá tác động' },
        { key: 'D', text: 'Chỉ áp dụng cho tàu bay trực thăng quân sự' }
      ],
      answerKey: 'B',
      legalBasis:
        'Đáp án B: Doc 9829 & phán quyết Tòa Tối cao Hà Lan (vụ Schiphol 12/07/2024) khẳng định hạn chế khai thác là biện pháp cuối cùng sau nguồn phát, đất đai và bay CDO.'
    }
  ];
})(window);
