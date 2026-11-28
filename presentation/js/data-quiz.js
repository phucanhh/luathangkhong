/* ==========================================================================
   data-quiz.js — 30 Preloaded Student Roster + 5 Scenario Questions (Ô nhiễm Tiếng ồn HK)
   Mỗi câu hỏi gắn với tình huống thực tiễn & giải thích căn cứ đúng + lý do loại đáp án sai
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

  // Bộ 5 câu hỏi tình huống pháp lý Ô nhiễm Tiếng ồn Hàng không (nhấn R để tùy chỉnh)
  AeroDeck.QUESTIONS = [
    {
      id: 1,
      topic: 'Tình huống 1 · Chứng nhận Tiếng ồn & Khai thác Tàu bay',
      question:
        'Tình huống: Một hãng hàng không đưa tàu bay phản lực thương mại vào khai thác tại Việt Nam nhưng chưa có Giấy chứng nhận tiếng ồn được Cục HKVN cấp hoặc công nhận. Hành vi này vi phạm quy định nào và bị xử phạt tiền bao nhiêu đối với tổ chức?',
      options: [
        { key: 'A', text: 'Vi phạm Điều 7 Luật 130/2025/QH15; tổ chức bị phạt 20–40 triệu đồng theo Điều 14 NĐ 162/2018' },
        { key: 'B', text: 'Vi phạm Điều 9 Luật 130/2025, Điều 3 TT 52/2022 & Đ4.033 TT 01/2011; tổ chức phạt 40–80 triệu đồng (điểm a K2 Đ14 & K1 Đ3 NĐ 162/2018)' },
        { key: 'C', text: 'Bị xử phạt theo Bảng 5 QCVN 26:2025/BNNMT ở mức 140–160 triệu đồng theo Điều 22 NĐ 45/2022' },
        { key: 'D', text: 'Không bị xử phạt nếu tàu bay đã có Giấy chứng nhận đủ điều kiện bay từ quốc gia sản xuất' }
      ],
      answerKey: 'B',
      legalBasis:
        'Đúng (B): Điều 9 Luật 130/2025/QH15, Điều 3 TT 52/2022/TT-BGTVT & Điều 4.033 TT 01/2011 bắt buộc có GCN tiếng ồn. Theo điểm a K2 Đ14 NĐ 162/2018, mức 20–40 triệu thuộc ngoại lệ cá nhân tại K1 Đ3 nên tổ chức phạt ×2 = 40–80 triệu đồng. Loại A (Điều 7 nói về phát triển công nghiệp HK & chưa ×2), loại C (Bảng 5 QCVN 26:2025 không áp dụng cho tàu bay), loại D (GCN đủ ĐK bay không thay thế GCN tiếng ồn).'
    },
    {
      id: 2,
      topic: 'Tình huống 2 · Bản đồ Tiếng ồn & QCVN 26:2025/BNNMT',
      question:
        'Tình huống: Một cảng hàng không nằm liền kề khu dân cư nhưng không lập Bản đồ tiếng ồn. Nhận định nào sau đây ĐÚNG về trách nhiệm lập bản đồ và vai trò của mức 55/50/45 dBA (Khu vực B, QCVN 26:2025/BNNMT)?',
      options: [
        { key: 'A', text: 'Hãng hàng không phải lập bản đồ; mức 55/50/45 dBA tại Bảng 5 dùng phạt trực tiếp từng máy bay hạ cánh' },
        { key: 'B', text: 'Người khai thác cảng HK phải lập theo ICAO Doc 9911 (K14 Đ6 NĐ 05/2021, Đ8 TT 52/2022) & bị phạt 40–60tr (K6 Đ15 NĐ 162/2018); 55/50/45 dBA chỉ làm ngưỡng tham chiếu đẳng âm' },
        { key: 'C', text: 'VATM phải lập bản đồ; QCVN 26:2025 áp dụng thay thế cả QCVN 24:2016/BYT cho nhân viên trên sân đỗ' },
        { key: 'D', text: 'Chỉ cần dùng ngưỡng WHO (45 dB Lden / 40 dB Lnight) làm căn cứ ra quyết định xử phạt hành chính ở Việt Nam' }
      ],
      answerKey: 'B',
      legalBasis:
        'Đúng (B): Nghĩa vụ lập bản đồ thuộc Người khai thác cảng HK (K14 Đ6 NĐ 05/2021 & Đ8 TT 52/2022 theo Doc 9911), gửi Cục HKVN, Cảng vụ & UBND tỉnh; vi phạm phạt tổ chức 40–60 triệu (K6 Đ15 NĐ 162/2018 — không thuộc ngoại lệ cá nhân ở K1 Đ3). Bảng 5 QCVN 26:2025 chỉ giới hạn đường bộ/sắt, nên 55/50/45 dBA dùng tham chiếu đẳng âm quy hoạch. Loại A (sai chủ thể & Bảng 5), loại C (VATM điều hành bay; sân đỗ dùng QCVN 24:2016/BYT), loại D (WHO là khuyến nghị y tế).'
    },
    {
      id: 3,
      topic: 'Tình huống 3 · Thử Động cơ Sân đỗ & Không Phạt Trùng',
      question:
        'Tình huống: Một cơ sở bảo dưỡng trong sân bay thử động cơ kéo dài ban đêm không có vách giảm âm (vi phạm Đ9 TT 52/2022), đo tại khu dân cư Khu B vượt 12 dBA so với QCVN 26:2025. Nhận định nào sau đây đúng nhất?',
      options: [
        { key: 'A', text: 'Tự động phạt cả hai nghị định NĐ 162/2018 và NĐ 45/2022 cho cùng một hành vi vượt dBA' },
        { key: 'B', text: 'Chỉ nhắc nhở vì QCVN 26:2025 có thời hạn chuyển tiếp không cần kiểm soát nguồn phát mới' },
        { key: 'C', text: 'Theo Điều 22 NĐ 45/2022 (K5 vượt 10–<15 dBA): cá nhân phạt 20–40 triệu, tổ chức ×2 = 40–80 triệu, đình chỉ 3–6 tháng; giữ nguyên nguyên tắc một hành vi không bị xử phạt hai lần' },
        { key: 'D', text: 'Thuộc thẩm quyền xử phạt theo Điều 67 NĐ 45/2022 với mức trần 200 triệu đồng' }
      ],
      answerKey: 'C',
      legalBasis:
        'Đúng (C): Cơ sở mặt đất thử động cơ gây ồn vượt 10–<15 dBA ra khu dân cư bị xử phạt theo K5 Đ22 NĐ 45/2022 (cá nhân 20–40tr; tổ chức ×2 = 40–80tr theo K2 Đ6), kèm đình chỉ 3–6 tháng (K11) & buộc chi trả phí đo đạc (K12), đồng thời tuân thủ điểm d K1 Đ3 Luật XLVPHC (không phạt 2 lần cùng hành vi). Loại A (trùng phạt), loại B (sai quy định chuyển tiếp), loại D (sai điều luật Điều 67).'
    },
    {
      id: 4,
      topic: 'Tình huống 4 · Khiếu kiện Tiếng ồn Ban đêm & Bồi thường Dân sự',
      question:
        'Tình huống: Cư dân sống gần sân bay bị mất ngủ do tiếng ồn máy bay bay đêm đúng hành lang không lưu đòi hãng bay bồi thường. Nhận định pháp lý nào CHÍNH XÁC nhất?',
      options: [
        { key: 'A', text: 'Đương nhiên được bồi thường theo Công ước Rome 1952 dù máy bay bay qua đúng quy tắc không lưu' },
        { key: 'B', text: 'Công ước Rome 1952 loại trừ thiệt hại do "bay qua thông thường" đúng quy tắc (Đ1.1) và VN chưa tham gia; tại VN đòi bồi thường theo Đ584, Đ601 BLDS 2015 cần chứng minh thiệt hại thực tế & quan hệ nhân quả' },
        { key: 'C', text: 'Theo án lệ Hatton v. UK (Grand Chamber 2003), Chính phủ Anh vi phạm cả Điều 8 và Điều 13 ECHR vì mọi bay đêm đều trái nhân quyền' },
        { key: 'D', text: 'Cảng hàng không không có trách nhiệm gì vì mọi tiếng ồn đều do hãng bay gây ra' }
      ],
      answerKey: 'B',
      legalBasis:
        'Đúng (B): Điều 1(1) Rome 1952 miễn trừ thiệt hại từ việc bay qua không phận thông thường hợp pháp và VN không phải thành viên. Tại VN, người dân phải căn cứ Luật HKDDVN 130/2025 & BLDS 2015 (Đ584, Đ601) chứng minh thiệt hại thực tế + nhân quả. Loại A (sai Đ1.1 Rome 1952), loại C (Grand Chamber 08/07/2003 đảo ngược Điều 8 với 12–5, chỉ giữ vi phạm Điều 13), loại D (cảng có nghĩa vụ Đ6, Đ8, Đ9 TT 52/2022).'
    },
    {
      id: 5,
      topic: 'Tình huống 5 · Cắt giảm Chuyến bay & Án lệ Schiphol (2024)',
      question:
        'Tình huống: Cơ quan quản lý muốn cắt giảm ngay số lượng chuyến bay hàng năm tại sân bay lớn để giảm tiếng ồn cho cư dân. Theo ICAO Doc 9829 và bài học từ phán quyết Tòa Tối cao Hà Lan (Hoge Raad 12/07/2024), cơ quan này phải làm gì?',
      options: [
        { key: 'A', text: 'Có thể cắt ngay trần chuyến bay làm bước đầu tiên vì trụ cột hạn chế khai thác được ưu tiên số 1' },
        { key: 'B', text: 'Giao cho hãng hàng không tự tối ưu toàn bộ đường bay cất – hạ cánh thay cho đơn vị điều hành bay (VATM)' },
        { key: 'C', text: 'Thực hiện đủ quy trình Balanced Approach (3 trụ cột: nguồn, quy hoạch đất, khai thác CDO/NADP) trước khi áp dụng hạn chế khai thác như biện pháp cuối cùng' },
        { key: 'D', text: 'Từ chối áp dụng mọi biện pháp bảo vệ cư dân vì Tòa án Hà Lan bác bỏ hoàn toàn quyền yên tĩnh tại Điều 8 ECHR' }
      ],
      answerKey: 'C',
      legalBasis:
        'Đúng (C): Hoge Raad (12/07/2024) hủy án phúc thẩm và khẳng định cắt giảm chuyến bay tại Schiphol không được bỏ qua trình tự Balanced Approach (Doc 9829 / EU Reg 598/2014): hạn chế khai thác chỉ là bước cuối cùng. Loại A (đảo ngược thứ tự 4 trụ cột), loại B (tối ưu đường bay là trách nhiệm VATM theo Đ6 TT 52/2022), loại D (trong vụ kiện dân sự RBV ngày 20/03/2024, Tòa The Hague vẫn khẳng định Nhà nước vi phạm Điều 8 ECHR).'
    }
  ];
})(window);
