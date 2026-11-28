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

  // Bộ 5 câu hỏi ôn tập chất lượng nhất chuẩn pháp lý 2026 (trải đều 3 phần; có thể chỉnh sửa/thay thế trực tiếp trong Modal phím R)
  AeroDeck.QUESTIONS = [
    {
      id: 1,
      topic: 'Phần 1 · ICAO Balanced Approach',
      question:
        'Trong 4 trụ cột của Cách tiếp cận Cân bằng (Balanced Approach — ICAO Doc 9829), biện pháp nào chỉ được phép áp dụng sau cùng?',
      options: [
        { key: 'A', text: 'Giảm tiếng ồn tại nguồn (Chapter 4 / Chapter 14)' },
        { key: 'B', text: 'Quy hoạch và quản lý sử dụng đất quanh sân bay' },
        { key: 'C', text: 'Quy trình khai thác giảm tiếng ồn (CDO)' },
        { key: 'D', text: 'Hạn chế khai thác (Operating restrictions)' }
      ],
      answerKey: 'D',
      legalBasis:
        'ICAO Doc 9829 — Guidance on the Balanced Approach to Aircraft Noise Management (chỉ áp dụng hạn chế khai thác sau khi đánh giá 3 trụ cột trên).'
    },
    {
      id: 2,
      topic: 'Phần 2 · Luật HKDDVN 2026',
      question:
        'Luật Hàng không dân dụng Việt Nam số 130/2025/QH15 có hiệu lực từ ngày nào và quy định nguyên tắc giảm phát thải khí thải, hạn chế tiếng ồn tàu bay tại điều nào?',
      options: [
        { key: 'A', text: '01/01/2026 — Điều 7' },
        { key: 'B', text: '01/07/2026 — Điều 9' },
        { key: 'C', text: '01/01/2027 — Điều 54' },
        { key: 'D', text: '01/03/2026 — Điều 26' }
      ],
      answerKey: 'B',
      legalBasis:
        'Luật Hàng không dân dụng Việt Nam số 130/2025/QH15 (Quốc hội khóa XV thông qua 10/12/2025, hiệu lực 01/07/2026), Điều 9 (Bảo vệ môi trường trong hoạt động HKDD).'
    },
    {
      id: 3,
      topic: 'Phần 2 · QCVN 26:2025/BNNMT',
      question:
        'Theo quy chuẩn mới QCVN 26:2025/BNNMT, giới hạn tiếng ồn tối đa tại Khu vực B (khu dân cư, nhà ở) cho 3 khung giờ Ngày / Tối / Đêm lần lượt là bao nhiêu?',
      options: [
        { key: 'A', text: '70 / 60 / 55 dBA' },
        { key: 'B', text: '55 / 50 / 45 dBA' },
        { key: 'C', text: '65 / 55 / 50 dBA' },
        { key: 'D', text: '50 / 45 / 40 dBA' }
      ],
      answerKey: 'B',
      legalBasis:
        'Thông tư 01/2025/TT-BNNMT ban hành QCVN 26:2025/BNNMT (hiệu lực 14/11/2025, bắt buộc toàn quốc 01/01/2027; thay thế QCVN 26:2010/BTNMT).'
    },
    {
      id: 4,
      topic: 'Phần 2 · Chế tài NĐ 45/2022',
      question:
        'Theo Điều 22 Nghị định 45/2022/NĐ-CP, mức phạt tiền tối đa đối với tổ chức gây tiếng ồn vượt quy chuẩn kỹ thuật từ 40 dBA trở lên là bao nhiêu?',
      options: [
        { key: 'A', text: '160 triệu đồng' },
        { key: 'B', text: '200 triệu đồng' },
        { key: 'C', text: '320 triệu đồng (kèm đình chỉ hoạt động 6–12 tháng)' },
        { key: 'D', text: '500 triệu đồng' }
      ],
      answerKey: 'C',
      legalBasis:
        'Khoản 10 Điều 22 & Khoản 2 Điều 6 Nghị định 45/2022/NĐ-CP (cá nhân 140–160 triệu; tổ chức phạt gấp 2 lần).'
    },
    {
      id: 5,
      topic: 'Phần 3 · Án lệ Schiphol & CORSIA 2026',
      question:
        'Vì sao Tòa án Tối cao Hà Lan (07/2024) phán quyết Chính phủ Hà Lan không được đơn phương cắt trần 460.000 chuyến/năm tại sân bay Schiphol?',
      options: [
        { key: 'A', text: 'Vì sân bay Schiphol không vượt ngưỡng tiếng ồn của WHO' },
        { key: 'B', text: 'Vì Hà Lan chưa tham gia cơ chế CORSIA của ICAO' },
        { key: 'C', text: 'Vì đã bỏ qua quy trình Cách tiếp cận Cân bằng (Balanced Approach) bắt buộc' },
        { key: 'D', text: 'Vì các hãng hàng không được miễn trừ hoàn toàn trách nhiệm tiếng ồn' }
      ],
      answerKey: 'C',
      legalBasis:
        'Phán quyết Tòa án Tối cao Hà Lan (07/2024) áp dụng Quy định EU 598/2014 & ICAO Doc 9829; song song đó Việt Nam chính thức tham gia CORSIA (Annex 16 Vol IV) từ 01/01/2026.'
    }
  ];
})(window);
