/* ==========================================================================
   slide-visuals.js — Concrete Topic-Specific Visual Cards & Vector Schematics
   Fills the open opposite side on left/right slides (preserving 3D visibility)
   ========================================================================== */
(function (global) {
  'use strict';

  var AeroDeck = (global.AeroDeck = global.AeroDeck || {});

  var VISUALS = {
    4: {
      kicker: 'MINH HỌA PHÁP LÝ · HIỆU LỰC 01/07/2026',
      title: 'Tháp Quy phạm Tiếng ồn Hàng không',
      svg:
        '<svg viewBox="0 0 440 245" class="sv-svg" role="img" aria-label="Tháp quy phạm pháp luật hàng không 2026">' +
        '<rect x="70" y="14" width="300" height="52" rx="10" class="sv-box sv-cyan"/>' +
        '<text x="220" y="36" text-anchor="middle" class="sv-t-main">Công ước Chicago 1944 · Annex 16 Vol I</text>' +
        '<text x="220" y="54" text-anchor="middle" class="sv-t-sub">Chuẩn SARPs quốc tế (Điều 37–38)</text>' +
        '<path d="M220 66 L220 88" class="sv-arrow"/>' +
        '<rect x="42" y="88" width="356" height="62" rx="10" class="sv-box sv-amber"/>' +
        '<text x="220" y="113" text-anchor="middle" class="sv-t-main">Luật HKDDVN số 130/2025/QH15</text>' +
        '<text x="220" y="133" text-anchor="middle" class="sv-t-sub">Điều 9 (Hạn chế ồn &amp; khí thải) · Điều 7 (Công nghiệp HK)</text>' +
        '<path d="M220 150 L220 172" class="sv-arrow"/>' +
        '<rect x="18" y="172" width="404" height="58" rx="10" class="sv-box sv-green"/>' +
        '<text x="220" y="196" text-anchor="middle" class="sv-t-main">Thông tư 52/2022/TT-BGTVT &amp; QCVN 26:2025</text>' +
        '<text x="220" y="216" text-anchor="middle" class="sv-t-sub">Thực thi trực tiếp tại Cảng HK, Hãng bay &amp; Vùng đệm</text>' +
        '</svg>',
      caption: 'Hệ thống pháp quy 3 tầng gắn nghĩa vụ hạn chế tiếng ồn từ 01/07/2026.'
    },

    5: {
      kicker: 'PHÂN CÔNG QUẢN LÝ NHÀ NƯỚC 2026',
      title: 'Phối hợp 3 Bộ & Giấy phép Môi trường',
      svg:
        '<svg viewBox="0 0 440 245" class="sv-svg" role="img" aria-label="Sơ đồ phối hợp 3 Bộ quản lý tiếng ồn hàng không">' +
        '<circle cx="220" cy="134" r="46" class="sv-box sv-cyan"/>' +
        '<text x="220" y="130" text-anchor="middle" class="sv-t-main">CẢNG HK</text>' +
        '<text x="220" y="148" text-anchor="middle" class="sv-t-sub">ĐTM / GPMT</text>' +
        '<rect x="128" y="12" width="184" height="48" rx="9" class="sv-box sv-amber"/>' +
        '<text x="220" y="33" text-anchor="middle" class="sv-t-main">Bộ Xây dựng</text>' +
        '<text x="220" y="50" text-anchor="middle" class="sv-t-sub">Quản lý HKDD &amp; Sân bay</text>' +
        '<rect x="14" y="168" width="186" height="58" rx="9" class="sv-box sv-green"/>' +
        '<text x="107" y="192" text-anchor="middle" class="sv-t-main">Bộ NN &amp; Môi trường</text>' +
        '<text x="107" y="211" text-anchor="middle" class="sv-t-sub">QCVN 26:2025 &amp; GPMT</text>' +
        '<rect x="240" y="168" width="186" height="58" rx="9" class="sv-box sv-cyan"/>' +
        '<text x="333" y="192" text-anchor="middle" class="sv-t-main">Bộ Y tế</text>' +
        '<text x="333" y="211" text-anchor="middle" class="sv-t-sub">QCVN 24:2016/BYT</text>' +
        '<path d="M220 60 L220 88 M152 168 L182 152 M288 168 L258 152" class="sv-arrow"/>' +
        '</svg>',
      caption: 'Luật BVMT 2020 & NĐ 08/2022 (sửa đổi bởi NĐ 05/2025/NĐ-CP).'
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
        '<text x="200" y="34" text-anchor="middle" class="sv-t-main">Đơn vị EPNdB = Cường độ + Tần số + Thời lượng</text>' +
        '</svg>',
      caption: 'Đo 3 điểm quanh quỹ đạo bay cất/hạ cánh để cấp GCN tiếng ồn.'
    },

    8: {
      kicker: 'BẢN ĐỒ TIẾNG ỒN · QĐ 554/QĐ-CHK',
      title: 'Vùng Đường đẳng âm (Noise Contours)',
      svg:
        '<svg viewBox="0 0 440 240" class="sv-svg" role="img" aria-label="Bản đồ đường đẳng âm quanh sân bay theo Doc 9911">' +
        '<ellipse cx="220" cy="120" rx="196" ry="92" class="sv-contour-outer"/>' +
        '<ellipse cx="220" cy="120" rx="142" ry="62" class="sv-contour-mid"/>' +
        '<ellipse cx="220" cy="120" rx="92" ry="34" class="sv-contour-inner"/>' +
        '<rect x="135" y="114" width="170" height="12" rx="3" class="sv-runway-bar"/>' +
        '<circle cx="88" cy="120" r="6" class="sv-dot-cyan"/><circle cx="352" cy="120" r="6" class="sv-dot-cyan"/>' +
        '<circle cx="220" cy="54" r="6" class="sv-dot-amber"/>' +
        '<text x="220" y="24" text-anchor="middle" class="sv-t-sub">Vành đai ngoài (45–55 dBA · Khuyến nghị vùng đệm)</text>' +
        '<text x="220" y="76" text-anchor="middle" class="sv-t-sub">55–65 dBA · Trạm quan trắc</text>' +
        '<text x="220" y="226" text-anchor="middle" class="sv-t-main">Mô phỏng Doc 9911 &amp; Đối chiếu Điều 8 TT 52/2022</text>' +
        '</svg>',
      caption: 'Ranh giới đường đẳng âm xác định khu dân cư bị ảnh hưởng.'
    },

    9: {
      kicker: 'QCVN 26:2025/BNNMT · KHU B',
      title: 'Ngưỡng Tiếng ồn Khu Dân cư 24 Giờ',
      svg:
        '<svg viewBox="0 0 440 240" class="sv-svg" role="img" aria-label="Biểu đồ giới hạn QCVN 26:2025/BNNMT 55/50/45 dBA">' +
        '<line x1="50" y1="186" x2="395" y2="186" class="sv-axis"/>' +
        '<rect x="85" y="54" width="76" height="132" rx="8" class="sv-bar-cyan"/>' +
        '<text x="123" y="42" text-anchor="middle" class="sv-t-val">55 dBA</text>' +
        '<text x="123" y="206" text-anchor="middle" class="sv-t-main">Ngày (06–18h)</text>' +
        '<rect x="188" y="74" width="76" height="112" rx="8" class="sv-bar-amber"/>' +
        '<text x="226" y="62" text-anchor="middle" class="sv-t-val">50 dBA</text>' +
        '<text x="226" y="206" text-anchor="middle" class="sv-t-main">Tối (18–22h)</text>' +
        '<rect x="291" y="96" width="76" height="90" rx="8" class="sv-bar-red"/>' +
        '<text x="329" y="84" text-anchor="middle" class="sv-t-val">45 dBA</text>' +
        '<text x="329" y="206" text-anchor="middle" class="sv-t-main">Đêm (22–06h)</text>' +
        '<text x="220" y="230" text-anchor="middle" class="sv-t-sub">Chuyển tiếp QCVN 26:2010 → 2025 đến 31/12/2026 (01/01/2027 bắt buộc)</text>' +
        '</svg>',
      caption: 'Giảm 15–25 dBA so với Khu B QCVN 26:2010 cũ — siết chặt khung giờ đêm.'
    },

    10: {
      kicker: 'CHỨNG NHẬN GIẢM ỒN · ANNEX 16',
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
        '<text x="100" y="168" text-anchor="middle" class="sv-t-sub">Cấm bay VN</text>' +
        '<text x="190" y="168" text-anchor="middle" class="sv-t-sub">Nền chuẩn</text>' +
        '<text x="280" y="168" text-anchor="middle" class="sv-t-sub">Ch. 4 (2006)</text>' +
        '<text x="370" y="168" text-anchor="middle" class="sv-t-sub">Ch. 14 (2017)</text>' +
        '</svg>',
      caption: 'So với mốc Chapter 3, tàu bay Chapter 14 giảm tổng cộng ≥ 17 EPNdB.'
    },

    11: {
      kicker: 'PHÂN NHÓM TÀU BAY · ANNEX 16 VOL I',
      title: '4 Nhóm Tàu bay & Phương pháp Đánh giá',
      svg:
        '<svg viewBox="0 0 440 245" class="sv-svg" role="img" aria-label="4 nhóm tàu bay trong Phụ ước 16 Quyển I">' +
        '<rect x="16" y="14" width="198" height="102" rx="10" class="sv-box sv-cyan"/>' +
        '<text x="115" y="42" text-anchor="middle" class="sv-t-main">Phản lực Cận âm</text>' +
        '<text x="115" y="64" text-anchor="middle" class="sv-t-val">Ch. 2, 3, 4 &amp; 14</text>' +
        '<text x="115" y="88" text-anchor="middle" class="sv-t-sub">Đo 3 điểm · EPNdB</text>' +
        '<rect x="226" y="14" width="198" height="102" rx="10" class="sv-box sv-amber"/>' +
        '<text x="325" y="42" text-anchor="middle" class="sv-t-main">Cánh quạt &gt; 8.618 kg</text>' +
        '<text x="325" y="64" text-anchor="middle" class="sv-t-val">Ch. 3, 4, 5 &amp; 14</text>' +
        '<text x="325" y="88" text-anchor="middle" class="sv-t-sub">Đồng chuẩn phản lực</text>' +
        '<rect x="16" y="128" width="198" height="102" rx="10" class="sv-box sv-green"/>' +
        '<text x="115" y="156" text-anchor="middle" class="sv-t-main">Cánh quạt ≤ 8.618 kg</text>' +
        '<text x="115" y="178" text-anchor="middle" class="sv-t-val">Ch. 6 &amp; Ch. 10</text>' +
        '<text x="115" y="202" text-anchor="middle" class="sv-t-sub">Cất cánh/bay qua · dB(A) LAmax</text>' +
        '<rect x="226" y="128" width="198" height="102" rx="10" class="sv-box sv-red"/>' +
        '<text x="325" y="156" text-anchor="middle" class="sv-t-main">Trực thăng (Helicopter)</text>' +
        '<text x="325" y="178" text-anchor="middle" class="sv-t-val">Ch. 8 &amp; Ch. 11</text>' +
        '<text x="325" y="202" text-anchor="middle" class="sv-t-sub">EPNdB / SEL dB(A) &le; 3.175 kg</text>' +
        '</svg>',
      caption: 'Ranh giới kỹ thuật 8.618 kg (19.000 lb) tách biệt quy chuẩn chứng nhận.'
    },

    12: {
      kicker: 'CHỨNG NHẬN KHAI THÁC · ĐIỀU 4.033',
      title: 'Giấy Chứng nhận Tiếng ồn & Siêu thanh',
      svg:
        '<svg viewBox="0 0 440 240" class="sv-svg" role="img" aria-label="Mẫu Giấy chứng nhận Tiếng ồn tàu bay và Sonic Boom">' +
        '<rect x="28" y="18" width="236" height="202" rx="10" class="sv-box sv-amber"/>' +
        '<text x="146" y="44" text-anchor="middle" class="sv-t-main">NOISE CERTIFICATE</text>' +
        '<text x="146" y="64" text-anchor="middle" class="sv-t-sub">Cục HKVN · Phần 21 / Điều 4.033</text>' +
        '<line x1="48" y1="78" x2="244" y2="78" class="sv-axis"/>' +
        '<text x="48" y="102" class="sv-t-sub">• Quốc tịch &amp; Số đăng ký</text>' +
        '<text x="48" y="124" class="sv-t-sub">• Chương tiêu chuẩn (Ch. 4 / 14)</text>' +
        '<text x="48" y="146" class="sv-t-sub">• 3 thông số Lateral/Flyover/Appr.</text>' +
        '<rect x="52" y="166" width="188" height="36" rx="6" class="sv-box sv-green"/>' +
        '<text x="146" y="189" text-anchor="middle" class="sv-t-main">BẮT BUỘC MANG THEO BAY</text>' +
        '<rect x="280" y="34" width="142" height="170" rx="10" class="sv-box sv-red"/>' +
        '<text x="351" y="66" text-anchor="middle" class="sv-t-main">Ch. 12 Siêu thanh</text>' +
        '<path d="M312 126 L388 94 M312 126 L388 158" class="sv-flight"/>' +
        '<circle cx="312" cy="126" r="5" class="sv-dot-red"/>' +
        '<text x="351" y="182" text-anchor="middle" class="sv-t-sub">Sonic Boom cấm đất liền</text>' +
        '</svg>',
      caption: 'GCN tiếng ồn là hồ sơ bắt buộc mang theo tàu bay khi khai thác thương mại.'
    },

    13: {
      kicker: 'CHẾ TÀI CHUYÊN NGÀNH · NĐ 162/2018',
      title: 'Khung Phạt Tiền Tổ chức (Đ14 & Đ15)',
      svg:
        '<svg viewBox="0 0 440 240" class="sv-svg" role="img" aria-label="So sánh mức phạt Tổ chức Điều 14 và 15 NĐ 162/2018">' +
        '<line x1="158" y1="26" x2="158" y2="196" class="sv-axis"/>' +
        '<text x="20" y="62" class="sv-t-main">Vượt GCN ồn (Đ14)</text>' +
        '<rect x="164" y="42" width="108" height="30" rx="6" class="sv-bar-amber"/>' +
        '<text x="282" y="62" class="sv-t-val">10–20 triệu</text>' +
        '<text x="20" y="118" class="sv-t-main">Thiếu GCN ồn (Đ14)</text>' +
        '<rect x="164" y="98" width="164" height="30" rx="6" class="sv-bar-red"/>' +
        '<text x="338" y="118" class="sv-t-val">20–40 triệu</text>' +
        '<text x="20" y="174" class="sv-t-main">Thiếu Bản đồ (Đ15)</text>' +
        '<rect x="164" y="154" width="206" height="30" rx="6" class="sv-bar-red"/>' +
        '<text x="380" y="174" class="sv-t-val">40–60 tr</text>' +
        '<text x="220" y="224" text-anchor="middle" class="sv-t-sub">Khoản 3 Điều 3 NĐ 162/2018: Mức ghi sẵn là mức Tổ chức (Cá nhân = 1/2)</text>' +
        '</svg>',
      caption: 'Khác biệt cốt lõi: NĐ 162/2018 ghi mức Tổ chức; NĐ 45/2022 ghi mức Cá nhân.'
    },

    15: {
      kicker: 'CHẾ TÀI BỔ SUNG & DÂN SỰ',
      title: '3 Nghĩa vụ Đi kèm khi Vi phạm',
      svg:
        '<svg viewBox="0 0 440 240" class="sv-svg" role="img" aria-label="Hình phạt bổ sung, khắc phục hậu quả và bồi thường dân sự">' +
        '<rect x="24" y="16" width="392" height="58" rx="10" class="sv-box sv-red"/>' +
        '<text x="220" y="40" text-anchor="middle" class="sv-t-main">1. Đình chỉ Hoạt động Khai thác (3 – 12 tháng)</text>' +
        '<text x="220" y="59" text-anchor="middle" class="sv-t-sub">Áp dụng khi gây ồn vượt QCVN kéo dài hoặc tái phạm</text>' +
        '<rect x="24" y="90" width="392" height="58" rx="10" class="sv-box sv-amber"/>' +
        '<text x="220" y="114" text-anchor="middle" class="sv-t-main">2. Biện pháp Khắc phục Hậu quả (NĐ 45/2022)</text>' +
        '<text x="220" y="133" text-anchor="middle" class="sv-t-sub">Giảm thiểu đạt QCVN &amp; chi trả kinh phí trưng cầu đo đạc</text>' +
        '<rect x="24" y="164" width="392" height="58" rx="10" class="sv-box sv-cyan"/>' +
        '<text x="220" y="188" text-anchor="middle" class="sv-t-main">3. Bồi thường Thiệt hại Mặt đất (Rome 1952 &amp; BLDS)</text>' +
        '<text x="220" y="207" text-anchor="middle" class="sv-t-sub">Trách nhiệm dân sự tách biệt hoàn toàn với phạt hành chính</text>' +
        '</svg>',
      caption: 'Nộp phạt hành chính không miễn trừ nghĩa vụ khắc phục và bồi thường.'
    },

    17: {
      kicker: 'CÔNG NGHỆ ĐỘNG CƠ · CHEVRON & LÓT TIÊU ÂM',
      title: 'Động cơ High-Bypass & Ống xả Răng cưa',
      image: 'assets/case-highbypass-chevron.jpg',
      caption: 'Cánh quạt bypass lớn + vỏ lót tiêu âm tổ ong & miệng xả Chevron làm êm dòng phụt.'
    },

    18: {
      kicker: 'PHƯƠNG THỨC BAY · CDO VS STEP-DOWN',
      title: 'Quỹ đạo Hạ cánh Liên tục Giảm ồn (CDO)',
      svg:
        '<svg viewBox="0 0 440 240" class="sv-svg" role="img" aria-label="So sánh hạ cánh CDO mượt và Step-down bậc thang">' +
        '<line x1="24" y1="196" x2="416" y2="196" class="sv-runway"/>' +
        '<path d="M36 42 L130 98 L210 98 L285 154 L340 154 L394 194" class="sv-flight-alt"/>' +
        '<path d="M36 42 Q 210 98 394 194" class="sv-flight"/>' +
        '<rect x="132" y="176" width="52" height="20" rx="3" class="sv-bar-amber"/>' +
        '<rect x="210" y="176" width="56" height="20" rx="3" class="sv-bar-cyan"/>' +
        '<text x="235" y="88" class="sv-t-sub">Step-down cũ (đẩy ga ngang gây ồn)</text>' +
        '<text x="150" y="148" class="sv-t-val">CDO (Giảm ga liên tục · Êm)</text>' +
        '<text x="220" y="224" text-anchor="middle" class="sv-t-sub">Kết hợp NADP 1/2 khi cất cánh &amp; Quy hoạch vùng đệm dân cư</text>' +
        '</svg>',
      caption: 'Bay CDO giúp giảm tiếng ồn mặt đất và giảm phát thải nhiên liệu.'
    },

    19: {
      kicker: 'ÁN LỆ ECHR SỐ 36022/97 · LONDON',
      title: 'Sân bay Heathrow & Chính sách Bay đêm',
      image: 'assets/case-heathrow.png',
      caption: 'Sơ thẩm Chamber (02/10/2001): Tuyên Anh vi phạm Điều 8 & Điều 13 ECHR.'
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
        '<text x="115" y="138" text-anchor="middle" class="sv-t-sub">Công nhận margin</text>' +
        '<text x="115" y="156" text-anchor="middle" class="sv-t-sub">of appreciation</text>' +
        '<rect x="232" y="22" width="186" height="162" rx="10" class="sv-box sv-red"/>' +
        '<text x="325" y="54" text-anchor="middle" class="sv-t-main">ĐIỀU 13 ECHR</text>' +
        '<text x="325" y="84" text-anchor="middle" class="sv-t-val">16 – 1</text>' +
        '<text x="325" y="110" text-anchor="middle" class="sv-t-main">Vẫn vi phạm</text>' +
        '<text x="325" y="138" text-anchor="middle" class="sv-t-sub">Thiếu cơ chế khiếu kiện</text>' +
        '<text x="325" y="156" text-anchor="middle" class="sv-t-sub">nội địa hiệu quả</text>' +
        '<text x="220" y="218" text-anchor="middle" class="sv-t-sub">Định hình chuẩn quốc tế: Cân bằng kinh tế đi kèm minh bạch thủ tục</text>' +
        '</svg>',
      caption: 'Đại Phẩm tòng ECHR đảo ngược Điều 8 nhưng giữ nguyên vi phạm Điều 13.'
    },

    21: {
      kicker: 'HÀ LAN & ỦY BAN CHÂU ÂU · 2023–2025',
      title: 'Sân bay Schiphol & Trần 500k → 478k chuyến',
      image: 'assets/case-schiphol.png',
      caption: 'Xung đột giữa quyền cư dân (Điều 8 ECHR) và trình tự Balanced Approach (EU 598/2014).'
    },

    22: {
      kicker: 'LIÊN HỆ THỰC TIỄN VIỆT NAM',
      title: 'Tân Sơn Nhất / Nội Bài vs Long Thành',
      svg:
        '<svg viewBox="0 0 440 240" class="sv-svg" role="img" aria-label="So sánh quy hoạch vùng đệm sân bay tại Việt Nam">' +
        '<rect x="18" y="20" width="194" height="174" rx="10" class="sv-box sv-amber"/>' +
        '<text x="115" y="46" text-anchor="middle" class="sv-t-main">Nội Bài &amp; Tân Sơn Nhất</text>' +
        '<rect x="44" y="76" width="142" height="14" rx="3" class="sv-runway-bar"/>' +
        '<rect x="44" y="102" width="40" height="24" rx="3" class="sv-bar-red"/>' +
        '<rect x="94" y="102" width="40" height="24" rx="3" class="sv-bar-red"/>' +
        '<rect x="144" y="102" width="40" height="24" rx="3" class="sv-bar-red"/>' +
        '<text x="115" y="152" text-anchor="middle" class="sv-t-sub">Đô thị mật độ cao sát rào</text>' +
        '<text x="115" y="170" text-anchor="middle" class="sv-t-sub">Ưu tiên bay đêm &amp; NADP/CDO</text>' +
        '<rect x="228" y="20" width="194" height="174" rx="10" class="sv-box sv-green"/>' +
        '<text x="325" y="46" text-anchor="middle" class="sv-t-main">Sân bay Long Thành</text>' +
        '<ellipse cx="325" cy="96" rx="74" ry="34" class="sv-contour-outer"/>' +
        '<rect x="268" y="90" width="114" height="12" rx="3" class="sv-runway-bar"/>' +
        '<text x="325" y="152" text-anchor="middle" class="sv-t-sub">Vành đai xanh &amp; Bản đồ ồn</text>' +
        '<text x="325" y="170" text-anchor="middle" class="sv-t-sub">Quy hoạch vùng đệm từ đầu</text>' +
        '<text x="220" y="224" text-anchor="middle" class="sv-t-sub">Áp dụng QĐ 554/QĐ-CHK &amp; QCVN 26:2025/BNNMT</text>' +
        '</svg>',
      caption: 'Bài học quy hoạch vùng đệm đồng bộ từ giai đoạn đầu tại Long Thành.'
    }
  };

  AeroDeck.getSlideVisual = function (slideId) {
    return VISUALS[Number(slideId)] || null;
  };
})(window);
