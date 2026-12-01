/* ==========================================================================
   slide-visuals.js — Concrete Topic-Specific Visual Cards & Vector Schematics
   Fills the open opposite side on left/right slides (strictly noise-law focus)
   ========================================================================== */
(function (global) {
  'use strict';

  var AeroDeck = (global.AeroDeck = global.AeroDeck || {});

  var VISUALS = {
    4: {
      kicker: 'CƠ SỞ PHÁP LÝ · HIỆU LỰC 01/07/2026',
      title: 'Trục Pháp quy Kiểm soát Tiếng ồn HK',
      svg:
        '<svg viewBox="0 0 440 245" class="sv-svg" role="img" aria-label="Hệ thống văn bản luật hàng không kiểm soát tiếng ồn 2026">' +
        '<rect x="64" y="14" width="312" height="52" rx="10" class="sv-box sv-cyan"/>' +
        '<text x="220" y="36" text-anchor="middle" class="sv-t-main">Chicago 1944 (Đ37–38) &amp; Annex 16 Vol I</text>' +
        '<text x="220" y="54" text-anchor="middle" class="sv-t-sub">SARPs chuyển hóa qua nội luật &amp; AIP</text>' +
        '<path d="M220 66 L220 88" class="sv-arrow"/>' +
        '<rect x="34" y="88" width="372" height="62" rx="10" class="sv-box sv-amber"/>' +
        '<text x="220" y="113" text-anchor="middle" class="sv-t-main">Luật HKDDVN 130/2025/QH15 (Điều 9)</text>' +
        '<text x="220" y="133" text-anchor="middle" class="sv-t-sub">Nghĩa vụ hạn chế tiếng ồn tàu bay &amp; Bồi thường mặt đất</text>' +
        '<path d="M220 150 L220 172" class="sv-arrow"/>' +
        '<rect x="18" y="172" width="404" height="58" rx="10" class="sv-box sv-green"/>' +
        '<text x="220" y="196" text-anchor="middle" class="sv-t-main">Thông tư 52/2022/TT-BGTVT &amp; NĐ 05/2021</text>' +
        '<text x="220" y="216" text-anchor="middle" class="sv-t-sub">Phân định nghĩa vụ Hãng bay · Cảng HK · VATM · Cục HKVN</text>' +
        '</svg>',
      caption: 'Điều 9 là căn cứ luật trực tiếp về hạn chế ồn (khác Điều 7 về công nghiệp HK).'
    },

    5: {
      kicker: 'PHÂN CÔNG QUẢN LÝ & ĐIỀU KIỆN GPMT',
      title: 'Phối hợp 3 Bộ & Ranh giới Quản lý Tiếng ồn',
      svg:
        '<svg viewBox="0 0 440 245" class="sv-svg" role="img" aria-label="Sơ đồ phối hợp 3 Bộ và phạm vi Giấy phép môi trường">' +
        '<circle cx="220" cy="134" r="46" class="sv-box sv-cyan"/>' +
        '<text x="220" y="130" text-anchor="middle" class="sv-t-main">CẢNG HK</text>' +
        '<text x="220" y="148" text-anchor="middle" class="sv-t-sub">Bản đồ &amp; GPMT</text>' +
        '<rect x="122" y="12" width="196" height="48" rx="9" class="sv-box sv-amber"/>' +
        '<text x="220" y="33" text-anchor="middle" class="sv-t-main">Bộ Xây dựng</text>' +
        '<text x="220" y="50" text-anchor="middle" class="sv-t-sub">Chuyên ngành HK &amp; Cục HKVN</text>' +
        '<rect x="14" y="168" width="186" height="58" rx="9" class="sv-box sv-green"/>' +
        '<text x="107" y="192" text-anchor="middle" class="sv-t-main">Bộ NN &amp; Môi trường</text>' +
        '<text x="107" y="211" text-anchor="middle" class="sv-t-sub">QCVN 26:2025 &amp; Đ30 NĐ 08</text>' +
        '<rect x="240" y="168" width="186" height="58" rx="9" class="sv-box sv-cyan"/>' +
        '<text x="333" y="192" text-anchor="middle" class="sv-t-main">Bộ Y tế</text>' +
        '<text x="333" y="211" text-anchor="middle" class="sv-t-sub">QCVN 24:2016/BYT</text>' +
        '<path d="M220 60 L220 88 M152 168 L182 152 M288 168 L258 152" class="sv-arrow"/>' +
        '</svg>',
      caption: 'Điều chỉnh GPMT (Đ30 NĐ 08/2022 sửa bởi NĐ 05/2025) chỉ áp dụng cho cơ sở thuộc diện có GPMT.'
    },

    7: {
      kicker: 'CHỨNG NHẬN NGUỒN · ANNEX 16 VOL I',
      title: 'Hình học 3 Điểm đo Chuẩn EPNdB',
      compact: true,
      svg:
        '<svg viewBox="0 0 440 190" class="sv-svg" role="img" aria-label="3 điểm đo chứng nhận tiếng ồn tàu bay EPNdB">' +
        '<line x1="28" y1="128" x2="412" y2="128" class="sv-runway"/>' +
        '<path d="M40 128 L160 128 L345 48" class="sv-flight"/>' +
        '<path d="M398 52 L240 128" class="sv-flight-alt"/>' +
        '<circle cx="195" cy="158" r="8" class="sv-dot-amber"/>' +
        '<text x="195" y="178" text-anchor="middle" class="sv-t-sub">Lateral (Bên 450 m)</text>' +
        '<circle cx="295" cy="128" r="8" class="sv-dot-red"/>' +
        '<text x="305" y="148" text-anchor="middle" class="sv-t-sub">Flyover (6,5 km)</text>' +
        '<circle cx="378" cy="128" r="8" class="sv-dot-cyan"/>' +
        '<text x="380" y="108" text-anchor="middle" class="sv-t-sub">Approach (2 km)</text>' +
        '<text x="215" y="32" text-anchor="middle" class="sv-t-main">EPNdB (Chứng nhận) ≠ dBA / Lden / SEL (Môi trường)</text>' +
        '</svg>',
      caption: 'WHO (45 dB Lden / 40 dB Lnight) là khuyến nghị sức khỏe, không phải chuẩn phạt hành chính VN.'
    },

    8: {
      kicker: 'ĐIỀU 8 TT 52/2022 · QĐ 554/QĐ-CHK',
      title: 'Chu trình Bản đồ Đường đẳng âm (Doc 9911)',
      svg:
        '<svg viewBox="0 0 440 240" class="sv-svg" role="img" aria-label="Bản đồ đường đẳng âm quanh sân bay theo ICAO Doc 9911">' +
        '<ellipse cx="220" cy="120" rx="196" ry="92" class="sv-contour-outer"/>' +
        '<ellipse cx="220" cy="120" rx="142" ry="62" class="sv-contour-mid"/>' +
        '<ellipse cx="220" cy="120" rx="92" ry="34" class="sv-contour-inner"/>' +
        '<rect x="135" y="114" width="170" height="12" rx="3" class="sv-runway-bar"/>' +
        '<circle cx="88" cy="120" r="6" class="sv-dot-cyan"/><circle cx="352" cy="120" r="6" class="sv-dot-cyan"/>' +
        '<circle cx="220" cy="54" r="6" class="sv-dot-amber"/>' +
        '<text x="220" y="24" text-anchor="middle" class="sv-t-sub">Đường đẳng âm tham chiếu QCVN &amp; Vệ sinh lao động</text>' +
        '<text x="220" y="76" text-anchor="middle" class="sv-t-sub">Trạm quan trắc (QĐ 554/QĐ-CHK)</text>' +
        '<text x="220" y="226" text-anchor="middle" class="sv-t-main">Gửi: Cục HKVN · Cảng vụ HK · UBND cấp tỉnh</text>' +
        '</svg>',
      caption: 'Doc 9911 cung cấp phương pháp toán học & dữ liệu ANP (không bắt buộc 1 phần mềm cố định).'
    },

    9: {
      kicker: 'QCVN 26:2025/BNNMT · THAM CHIẾU KHU B',
      title: 'Bảng 1 & Bảng 3 vs Bảng 5 (Phương tiện GT)',
      svg:
        '<svg viewBox="0 0 440 240" class="sv-svg" role="img" aria-label="Phân biệt bảng giới hạn QCVN 26:2025/BNNMT">' +
        '<line x1="36" y1="176" x2="310" y2="176" class="sv-axis"/>' +
        '<rect x="52" y="54" width="66" height="122" rx="7" class="sv-bar-cyan"/>' +
        '<text x="85" y="42" text-anchor="middle" class="sv-t-val">55 dBA</text>' +
        '<text x="85" y="194" text-anchor="middle" class="sv-t-main">Ngày</text>' +
        '<rect x="136" y="74" width="66" height="102" rx="7" class="sv-bar-amber"/>' +
        '<text x="169" y="62" text-anchor="middle" class="sv-t-val">50 dBA</text>' +
        '<text x="169" y="194" text-anchor="middle" class="sv-t-main">Tối</text>' +
        '<rect x="220" y="94" width="66" height="82" rx="7" class="sv-bar-red"/>' +
        '<text x="253" y="82" text-anchor="middle" class="sv-t-val">45 dBA</text>' +
        '<text x="253" y="194" text-anchor="middle" class="sv-t-main">Đêm</text>' +
        '<rect x="308" y="34" width="118" height="142" rx="9" class="sv-box sv-amber"/>' +
        '<text x="367" y="62" text-anchor="middle" class="sv-t-main">BẢNG 5</text>' +
        '<text x="367" y="84" text-anchor="middle" class="sv-t-sub">Chỉ gồm:</text>' +
        '<text x="367" y="106" text-anchor="middle" class="sv-t-sub">• Đường bộ</text>' +
        '<text x="367" y="126" text-anchor="middle" class="sv-t-sub">• Đường sắt</text>' +
        '<text x="367" y="152" text-anchor="middle" class="sv-t-val">Chưa có tàu bay</text>' +
        '<text x="220" y="226" text-anchor="middle" class="sv-t-sub">55/50/45 dBA áp dụng cho cơ sở mặt đất &amp; tham chiếu bản đồ ồn</text>' +
        '</svg>',
      caption: 'QCVN 26:2025/BNNMT tách 5 khu A–E (Nhà ga thuộc Khu E) và bắt buộc toàn quốc từ 01/01/2027.'
    },

    10: {
      kicker: 'CHỨNG NHẬN GIẢM ỒN · ANNEX 16 VOL I',
      title: 'Biểu đồ Siết Giới hạn Chapter 2 → 14',
      compact: true,
      svg:
        '<svg viewBox="0 0 440 190" class="sv-svg" role="img" aria-label="Biểu đồ giảm ồn tích lũy Chapter 2 đến Chapter 14">' +
        '<line x1="45" y1="146" x2="408" y2="146" class="sv-axis"/>' +
        '<rect x="65" y="34" width="70" height="112" rx="6" class="sv-bar-red"/>' +
        '<text x="100" y="24" text-anchor="middle" class="sv-t-sub">Ch. 2 (1971)</text>' +
        '<rect x="155" y="54" width="70" height="92" rx="6" class="sv-bar-amber"/>' +
        '<text x="190" y="44" text-anchor="middle" class="sv-t-sub">Ch. 3 (1977)</text>' +
        '<rect x="245" y="80" width="70" height="66" rx="6" class="sv-bar-cyan"/>' +
        '<text x="280" y="70" text-anchor="middle" class="sv-t-val">-10 EPNdB</text>' +
        '<rect x="335" y="102" width="70" height="44" rx="6" class="sv-bar-green"/>' +
        '<text x="370" y="92" text-anchor="middle" class="sv-t-val">-17 EPNdB</text>' +
        '<text x="100" y="168" text-anchor="middle" class="sv-t-sub">Loại khỏi KT</text>' +
        '<text x="190" y="168" text-anchor="middle" class="sv-t-sub">Nền chuẩn</text>' +
        '<text x="280" y="168" text-anchor="middle" class="sv-t-sub">Ch. 4 (2006)</text>' +
        '<text x="370" y="168" text-anchor="middle" class="sv-t-sub">Ch. 14 (2017)</text>' +
        '</svg>',
      caption: 'Chứng nhận tính cộng gộp 3 điểm đo theo MTOM & số lượng động cơ.'
    },

    11: {
      kicker: 'PHÂN NHÓM TÀU BAY · ANNEX 16 VOL I',
      title: '4 Nhóm Tàu bay & Đơn vị Chứng nhận',
      svg:
        '<svg viewBox="0 0 440 245" class="sv-svg" role="img" aria-label="4 nhóm tàu bay trong Phụ ước 16 Quyển I">' +
        '<rect x="16" y="14" width="198" height="102" rx="10" class="sv-box sv-cyan"/>' +
        '<text x="115" y="42" text-anchor="middle" class="sv-t-main">Phản lực Cận âm</text>' +
        '<text x="115" y="64" text-anchor="middle" class="sv-t-val">Ch. 2, 3, 4 &amp; 14</text>' +
        '<text x="115" y="88" text-anchor="middle" class="sv-t-sub">Đo 3 điểm · EPNdB</text>' +
        '<rect x="226" y="14" width="198" height="102" rx="10" class="sv-box sv-amber"/>' +
        '<text x="325" y="42" text-anchor="middle" class="sv-t-main">Cánh quạt &gt; 8.618 kg</text>' +
        '<text x="325" y="64" text-anchor="middle" class="sv-t-val">Ch. 3, 4, 5 &amp; 14</text>' +
        '<text x="325" y="88" text-anchor="middle" class="sv-t-sub">Theo MTOM · EPNdB</text>' +
        '<rect x="16" y="128" width="198" height="102" rx="10" class="sv-box sv-green"/>' +
        '<text x="115" y="156" text-anchor="middle" class="sv-t-main">Cánh quạt ≤ 8.618 kg</text>' +
        '<text x="115" y="178" text-anchor="middle" class="sv-t-val">Ch. 6 &amp; Ch. 10</text>' +
        '<text x="115" y="202" text-anchor="middle" class="sv-t-sub">LAmax · dB(A)</text>' +
        '<rect x="226" y="128" width="198" height="102" rx="10" class="sv-box sv-red"/>' +
        '<text x="325" y="156" text-anchor="middle" class="sv-t-main">Trực thăng (Helicopter)</text>' +
        '<text x="325" y="178" text-anchor="middle" class="sv-t-val">Ch. 8 &amp; Ch. 11</text>' +
        '<text x="325" y="202" text-anchor="middle" class="sv-t-sub">EPNdB / SEL dB(A)</text>' +
        '</svg>',
      caption: 'Ranh giới kỹ thuật 8.618 kg (19.000 lb) tách biệt cơ chế chứng nhận phản lực và máy bay nhẹ.'
    },

    12: {
      kicker: 'CHỨNG NHẬN KHAI THÁC · VARS PHẦN 4 & 21',
      title: 'Quy định Pháp luật VN & Giấy Chứng nhận Ồn',
      svg:
        '<svg viewBox="0 0 440 240" class="sv-svg" role="img" aria-label="Mẫu Giấy chứng nhận Tiếng ồn tàu bay theo VARs và Annex 16">' +
        '<rect x="28" y="18" width="236" height="202" rx="10" class="sv-box sv-amber"/>' +
        '<text x="146" y="44" text-anchor="middle" class="sv-t-main">NOISE CERTIFICATE</text>' +
        '<text x="146" y="64" text-anchor="middle" class="sv-t-sub">Cục HKVN (CAAV) · VARs Phần 4 &amp; 21</text>' +
        '<line x1="48" y1="78" x2="244" y2="78" class="sv-axis"/>' +
        '<text x="48" y="102" text-anchor="middle" class="sv-t-sub" dx="82">• Áp dụng chuẩn Annex 16 Quyển I</text>' +
        '<text x="48" y="124" text-anchor="middle" class="sv-t-sub" dx="84">• Cấp cùng GCN đủ ĐK bay</text>' +
        '<text x="48" y="146" text-anchor="middle" class="sv-t-sub" dx="84">• Không tăng ồn: giữ hiệu lực</text>' +
        '<rect x="52" y="166" width="188" height="36" rx="6" class="sv-box sv-green"/>' +
        '<text x="146" y="189" text-anchor="middle" class="sv-t-main">HỒ SƠ BẮT BUỘC KHI BAY</text>' +
        '<rect x="280" y="34" width="142" height="170" rx="10" class="sv-box sv-cyan"/>' +
        '<text x="351" y="66" text-anchor="middle" class="sv-t-main">Cảng Hàng không</text>' +
        '<text x="351" y="96" text-anchor="middle" class="sv-t-sub">• Lập bản đồ ồn</text>' +
        '<text x="351" y="122" text-anchor="middle" class="sv-t-sub">• Quan trắc định kỳ</text>' +
        '<text x="351" y="148" text-anchor="middle" class="sv-t-sub">• Giảm ồn lân cận</text>' +
        '<text x="351" y="182" text-anchor="middle" class="sv-t-val">TT 52/2022</text>' +
        '</svg>',
      caption: 'Cục Hàng không Việt Nam (CAAV) cấp/công nhận Giấy chứng nhận tiếng ồn; Cảng lập bản đồ & quan trắc.'
    },

    13: {
      kicker: 'CHẾ TÀI CHUYÊN NGÀNH · K1 Đ3 NĐ 162/2018',
      title: 'Phân biệt Ngoại lệ Đ14 (Cá nhân) vs Đ15 (Tổ chức)',
      svg:
        '<svg viewBox="0 0 440 240" class="sv-svg" role="img" aria-label="Mức phạt Tổ chức thực tế theo Khoản 1 Điều 3 NĐ 162/2018">' +
        '<line x1="176" y1="20" x2="176" y2="196" class="sv-axis"/>' +
        '<text x="12" y="48" class="sv-t-main">Vượt GCN ồn (Đ14.1b)</text>' +
        '<rect x="182" y="28" width="76" height="28" rx="6" class="sv-bar-amber"/>' +
        '<text x="266" y="47" class="sv-t-val">20–40 tr (×2)</text>' +
        '<text x="12" y="96" class="sv-t-main">Thiếu GCN ồn (Đ14.2a)</text>' +
        '<rect x="182" y="76" width="112" height="28" rx="6" class="sv-bar-red"/>' +
        '<text x="302" y="95" class="sv-t-val">40–80 tr (×2)</text>' +
        '<text x="12" y="144" class="sv-t-main">Thiếu Bản đồ (Đ15.6)</text>' +
        '<rect x="182" y="124" width="98" height="28" rx="6" class="sv-bar-cyan"/>' +
        '<text x="288" y="143" class="sv-t-val">40–60 tr (TC)</text>' +
        '<text x="12" y="190" class="sv-t-main">Thiếu HT BVMT (Đ15.7)</text>' +
        '<rect x="182" y="170" width="132" height="28" rx="6" class="sv-bar-red"/>' +
        '<text x="322" y="189" class="sv-t-val">80–100 tr (TC)</text>' +
        '<text x="220" y="226" text-anchor="middle" class="sv-t-sub">K1 Đ3 NĐ 162/2018: Điểm b K1 &amp; điểm a K2 Đ14 là ngoại lệ mức Cá nhân (TC ×2)</text>' +
        '</svg>',
      caption: 'NĐ 17/2026/NĐ-CP (hiệu lực 01/03/2026) bổ sung thẩm quyền xử phạt, giữ nguyên khung phạt tiền.'
    },

    15: {
      kicker: 'DÂN SỰ & TÌNH HUỐNG ÁP DỤNG',
      title: 'Khung Bồi thường Dân sự & Giới hạn Rome 1952',
      svg:
        '<svg viewBox="0 0 440 240" class="sv-svg" role="img" aria-label="Phân biệt bồi thường dân sự Việt Nam và Công ước Rome 1952">' +
        '<rect x="20" y="16" width="400" height="62" rx="10" class="sv-box sv-amber"/>' +
        '<text x="220" y="40" text-anchor="middle" class="sv-t-main">Công ước Rome 1952 (Điều 1 Khoản 1)</text>' +
        '<text x="220" y="60" text-anchor="middle" class="sv-t-sub">Miễn trừ "bay qua thông thường"; VN chưa là thành viên</text>' +
        '<rect x="20" y="92" width="400" height="62" rx="10" class="sv-box sv-cyan"/>' +
        '<text x="220" y="116" text-anchor="middle" class="sv-t-main">Luật HKDDVN 130/2025 &amp; Đ584, Đ601 BLDS 2015</text>' +
        '<text x="220" y="136" text-anchor="middle" class="sv-t-sub">Phải chứng minh Thiệt hại thực tế + Quan hệ nhân quả trực tiếp</text>' +
        '<rect x="20" y="168" width="400" height="58" rx="10" class="sv-box sv-green"/>' +
        '<text x="220" y="191" text-anchor="middle" class="sv-t-main">Tình huống thử động cơ vượt 12 dBA tại Khu B</text>' +
        '<text x="220" y="211" text-anchor="middle" class="sv-t-sub">Tổ chức phạt 40–80tr (Đ22 NĐ 45/2022) + Đình chỉ 3–6 tháng</text>' +
        '</svg>',
      caption: 'Trách nhiệm dân sự tách biệt hoàn toàn với xử phạt hành chính và bảo hiểm bắt buộc.'
    },

    17: {
      kicker: 'CÔNG NGHỆ ĐỘNG CƠ · CHEVRON & LÓT TIÊU ÂM',
      title: 'Động cơ High-Bypass & Ống xả Răng cưa',
      image: 'assets/case-highbypass-chevron.jpg',
      caption: 'Giảm vận tốc dòng phụt & cộng hưởng tần số — kết hợp vách giảm âm thử động cơ (Đ9 TT 52/2022).'
    },

    18: {
      kicker: 'PHƯƠNG THỨC BAY · VATM · CẢNG HK · UBND',
      title: 'Quỹ đạo Hạ cánh Liên tục Giảm ồn (CDO)',
      svg:
        '<svg viewBox="0 0 440 240" class="sv-svg" role="img" aria-label="So sánh hạ cánh CDO mượt và Step-down bậc thang">' +
        '<line x1="24" y1="196" x2="416" y2="196" class="sv-runway"/>' +
        '<path d="M36 42 L130 98 L210 98 L285 154 L340 154 L394 194" class="sv-flight-alt"/>' +
        '<path d="M36 42 Q 210 98 394 194" class="sv-flight"/>' +
        '<rect x="132" y="176" width="52" height="20" rx="3" class="sv-bar-amber"/>' +
        '<rect x="210" y="176" width="56" height="20" rx="3" class="sv-bar-cyan"/>' +
        '<text x="235" y="88" class="sv-t-sub">Step-down (giữ ga ngang gây ồn)</text>' +
        '<text x="150" y="148" class="sv-t-val">CDO (Lướt lực đẩy thấp)</text>' +
        '<text x="220" y="224" text-anchor="middle" class="sv-t-sub">VATM tối ưu đường bay (Đ6 TT 52/2022) · UBND quản lý vùng đệm</text>' +
        '</svg>',
      caption: 'Phân vai chuẩn luật: VATM thiết kế đường bay; hãng bay thực hành CDO/NADP; UBND quy hoạch đất.'
    },

    19: {
      kicker: 'ÁN LỆ ECHR SỐ 36022/97 · LONDON',
      title: 'Sân bay Heathrow & Chính sách Bay đêm',
      image: 'assets/case-heathrow.png',
      caption: 'Phán quyết Chamber (02/10/2001): Tuyên Anh vi phạm Điều 8 (5–2) & Điều 13 (6–1) ECHR.'
    },

    20: {
      kicker: 'PHÁN QUYẾT CHUNG THẨM · 08/07/2003',
      title: 'Cán cân Grand Chamber (Điều 8 vs Điều 13)',
      svg:
        '<svg viewBox="0 0 440 240" class="sv-svg" role="img" aria-label="Kết quả biểu quyết Grand Chamber Hatton v UK 2003">' +
        '<rect x="22" y="22" width="186" height="162" rx="10" class="sv-box sv-green"/>' +
        '<text x="115" y="54" text-anchor="middle" class="sv-t-main">ĐIỀU 8 ECHR</text>' +
        '<text x="115" y="84" text-anchor="middle" class="sv-t-val">12 – 5</text>' +
        '<text x="115" y="110" text-anchor="middle" class="sv-t-main">Không vi phạm</text>' +
        '<text x="115" y="138" text-anchor="middle" class="sv-t-sub">Margin of appreciation</text>' +
        '<text x="115" y="156" text-anchor="middle" class="sv-t-sub">&amp; nghiên cứu/quota count</text>' +
        '<rect x="232" y="22" width="186" height="162" rx="10" class="sv-box sv-red"/>' +
        '<text x="325" y="54" text-anchor="middle" class="sv-t-main">ĐIỀU 13 ECHR</text>' +
        '<text x="325" y="84" text-anchor="middle" class="sv-t-val">16 – 1</text>' +
        '<text x="325" y="110" text-anchor="middle" class="sv-t-main">Vẫn vi phạm</text>' +
        '<text x="325" y="138" text-anchor="middle" class="sv-t-sub">Rà soát tư pháp nội địa</text>' +
        '<text x="325" y="156" text-anchor="middle" class="sv-t-sub">chưa bảo vệ quyền dân</text>' +
        '<text x="220" y="218" text-anchor="middle" class="sv-t-sub">Định hình chuẩn quốc tế: Cân bằng kinh tế đi kèm minh bạch thủ tục</text>' +
        '</svg>',
      caption: 'Đại Phẩm tòng ECHR đảo ngược Điều 8 nhưng giữ nguyên kết luận vi phạm Điều 13.'
    },

    21: {
      kicker: 'HÀ LAN & ỦY BAN CHÂU ÂU · 2023–2025',
      title: '2 Tuyến Kiện tụng Sân bay Schiphol',
      image: 'assets/case-schiphol.png',
      caption: 'Tuyến cư dân RBV (20/03/2024: vi phạm Đ8) song song tuyến Hoge Raad (12/07/2024: buộc Balanced Approach).'
    },

    22: {
      kicker: 'LIÊN HỆ THỰC TIỄN VIỆT NAM',
      title: 'Nội Bài, Tân Sơn Nhất & Quy hoạch Long Thành',
      svg:
        '<svg viewBox="0 0 440 240" class="sv-svg" role="img" aria-label="So sánh thực tiễn sân bay Việt Nam">' +
        '<rect x="18" y="20" width="194" height="174" rx="10" class="sv-box sv-amber"/>' +
        '<text x="115" y="46" text-anchor="middle" class="sv-t-main">Nội Bài &amp; Tân Sơn Nhất</text>' +
        '<rect x="44" y="76" width="142" height="14" rx="3" class="sv-runway-bar"/>' +
        '<rect x="44" y="102" width="40" height="24" rx="3" class="sv-bar-red"/>' +
        '<rect x="94" y="102" width="40" height="24" rx="3" class="sv-bar-red"/>' +
        '<rect x="144" y="102" width="40" height="24" rx="3" class="sv-bar-red"/>' +
        '<text x="115" y="152" text-anchor="middle" class="sv-t-sub">Đô thị sát vùng phễu bay</text>' +
        '<text x="115" y="170" text-anchor="middle" class="sv-t-sub">Rà soát quan trắc định kỳ</text>' +
        '<rect x="228" y="20" width="194" height="174" rx="10" class="sv-box sv-green"/>' +
        '<text x="325" y="46" text-anchor="middle" class="sv-t-main">Cảng HKQT Long Thành</text>' +
        '<ellipse cx="325" cy="96" rx="74" ry="34" class="sv-contour-outer"/>' +
        '<rect x="268" y="90" width="114" height="12" rx="3" class="sv-runway-bar"/>' +
        '<text x="325" y="152" text-anchor="middle" class="sv-t-sub">Tích hợp ANP / Doc 9911</text>' +
        '<text x="325" y="170" text-anchor="middle" class="sv-t-sub">Quy hoạch vùng đệm từ ĐTM</text>' +
        '<text x="220" y="224" text-anchor="middle" class="sv-t-sub">Quản lý đất theo đường đẳng âm để tránh tranh chấp về sau</text>' +
        '</svg>',
      caption: 'Quản lý theo đường đẳng âm từ giai đoạn quy hoạch giúp phòng ngừa tranh chấp dài hạn.'
    }
  };

  AeroDeck.getSlideVisual = function (slideId) {
    return VISUALS[Number(slideId)] || null;
  };
})(window);
