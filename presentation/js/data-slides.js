/* ==========================================================================
   data-slides.js — 24 Slides theo 6 Chuyên đề Chuẩn Pháp lý 2026 (HUST)
   3 Thành viên Tổ bay:
     1. Cơ trưởng · Nguyễn Phúc Anh (202421074) — S01–S09 (Bìa, TOC, Mục 1 & 2)
     2. Cơ phó 1   · Nguyễn Thiện Dũng (202520494) — S10–S15 (Mục 3 & 4)
     3. Cơ phó 2   · Hoàng Kim Đức Thắng (202520518) — S16–S23 (Mục 5, 6 & Tổng kết)
     4. Tổ bay     · Minigame Slot Machine — S24
   ========================================================================== */

(function (global) {
  'use strict';

  const AeroDeck = (global.AeroDeck = global.AeroDeck || {});

  AeroDeck.PRESENTERS = [
    {
      index: 0,
      id: '202421074',
      name: 'Nguyễn Phúc Anh',
      fullName: 'Nguyễn Phúc Anh',
      role: 'Cơ trưởng',
      shortRole: 'CƠ TRƯỞNG',
      slideRange: [1, 9],
      color: '#38BDF8',
      sectionTitle: 'Mục 1–2 · Luật Trách nhiệm & Bản đồ Đo ồn'
    },
    {
      index: 1,
      id: '202520494',
      name: 'Nguyễn Thiện Dũng',
      fullName: 'Nguyễn Thiện Dũng',
      role: 'Cơ phó',
      shortRole: 'CƠ PHÓ 1',
      slideRange: [10, 15],
      color: '#F59E0B',
      sectionTitle: 'Mục 3–4 · Tiêu chuẩn Tàu bay & Mức Xử phạt'
    },
    {
      index: 2,
      id: '202520518',
      name: 'Hoàng Kim Đức Thắng',
      fullName: 'Hoàng Kim Đức Thắng',
      role: 'Cơ phó',
      shortRole: 'CƠ PHÓ 2',
      slideRange: [16, 23],
      color: '#10B981',
      sectionTitle: 'Mục 5–6 · Giảm thiểu, Án lệ & Tổng kết'
    }
  ];

  AeroDeck.SLIDES = [
    /* ======================== SLIDE 01 — TIÊU ĐỀ CHÍNH ======================== */
    {
      id: 1,
      presenterIndex: 0,
      badge: 'MÔN LUẬT HÀNG KHÔNG · ĐẠI HỌC BÁCH KHOA HÀ NỘI (HUST)',
      layout: 'hero-cover',
      title: 'Vấn đề Ô nhiễm Tiếng ồn Hàng không',
      subtitle: 'Khung pháp lý Quốc tế, Pháp luật Việt Nam 2026 & Thực tiễn Án lệ',
      heroStat: null,
      blocks: [],
      table: null,
      citation: 'Cập nhật 2026 · Luật 130/2025/QH15 · QCVN 26:2025/BNNMT · ICAO Annex 16 Vol I',
      citations: [
        { text: 'Luật HKDDVN 130/2025/QH15', type: 'VN', url: 'https://vanban.chinhphu.vn/' },
        { text: 'ICAO Annex 16 Vol I', type: 'INTL', url: 'https://www.icao.int/' }
      ],
      cameraLabel: 'Đường băng & Bầu trời tiếp cận',
      speakerNotes: [
        '- **Lời chào:** Kính chào Thầy/Cô và các bạn sinh viên — Tổ bay chúng mình gồm **Cơ trưởng Nguyễn Phúc Anh**, **Cơ phó 1 Nguyễn Thiện Dũng** và **Cơ phó 2 Hoàng Kim Đức Thắng**.',
        '- **Chủ đề:** Vấn đề **Ô nhiễm Tiếng ồn Hàng không** dưới góc độ môn Luật Hàng không (HUST), cập nhật hệ thống văn bản hiệu lực 2026.',
        '- **Cấu trúc trình bày:** Gồm **6 chuyên đề** cốt lõi đi xuyên suốt hành trình 3D từ ngoài sân bay vào trong buồng lái Airbus A320 và kết thúc bằng **Minigame Slot Machine**.'
      ].join('\n'),
      transitionCue: null
    },

    /* ======================== SLIDE 02 — TABLE OF CONTENTS ==================== */
    {
      id: 2,
      presenterIndex: 0,
      badge: 'TABLE OF CONTENTS · BỐ CỤC 6 CHUYÊN ĐỀ',
      layout: 'toc',
      title: 'Bố cục Bài Thuyết trình (6 Chuyên đề)',
      subtitle: 'Nhấn trực tiếp vào từng chuyên đề để di chuyển nhanh đến phần nội dung tương ứng.',
      heroStat: null,
      tocItems: [
        {
          num: '01',
          targetSlide: 3,
          title: 'Nghị định & Điều luật Trách nhiệm',
          desc: 'Chicago 1944, Luật HKDDVN 130/2025 (Đ7, Đ9), Luật BVMT 2020 & Thông tư 52/2022.',
          presenter: 'Cơ trưởng · S03–S06',
          accent: 'cyan'
        },
        {
          num: '02',
          targetSlide: 7,
          title: 'Phương pháp Đo & Bản đồ Tiếng ồn',
          desc: 'EPNdB vs Lden/Lnight, WHO 2018, QĐ 554/QĐ-CHK, Doc 9911 & QCVN 26:2025/BNNMT.',
          presenter: 'Cơ trưởng · S07–S09',
          accent: 'cyan'
        },
        {
          num: '03',
          targetSlide: 10,
          title: 'Tiêu chuẩn Tiếng ồn Từng Loại Máy bay',
          desc: 'Phản lực (Ch. 3/4/14), cánh quạt (> / ≤ 8.618 kg), trực thăng (Ch. 8/11) & GCN ồn.',
          presenter: 'Cơ phó 1 · S10–S12',
          accent: 'amber'
        },
        {
          num: '04',
          targetSlide: 13,
          title: 'Mức Xử phạt Vi phạm Tiếng ồn HK',
          desc: 'Chế tài song song NĐ 162/2018 (Đ14–15), Điều 22 NĐ 45/2022 & bồi thường dân sự.',
          presenter: 'Cơ phó 1 · S13–S15',
          accent: 'red'
        },
        {
          num: '05',
          targetSlide: 16,
          title: 'Biện pháp Giảm thiểu Tiếng ồn',
          desc: 'Balanced Approach 4 trụ cột (Doc 9829), động cơ High-Bypass, Chevron & bay CDO.',
          presenter: 'Cơ phó 2 · S16–S18',
          accent: 'green'
        },
        {
          num: '06',
          targetSlide: 19,
          title: 'Các Vụ kiện Thực tế & Liên hệ VN',
          desc: 'Hatton v. UK (2001/2003), chuỗi án lệ Schiphol (2023–2025) & Nội Bài / Long Thành.',
          presenter: 'Cơ phó 2 · S19–S22',
          accent: 'amber'
        }
      ],
      blocks: [],
      table: null,
      citation: 'Tổng cộng 24 slides: Bìa (S01) · Mục lục (S02) · 6 Chuyên đề (S03–S22) · Tổng kết (S23) · Slot Machine (S24)',
      cameraLabel: 'Toàn cảnh Tàu bay trên Bầu trời',
      speakerNotes: [
        '- **Mục 1 (S03–06):** Cơ sở pháp lý quốc tế và Việt Nam quy định trách nhiệm kiểm soát tiếng ồn hàng không.',
        '- **Mục 2 (S07–09):** Phương pháp xác định tiếng ồn, bản đồ quan trắc quanh cảng và QCVN 26:2025/BNNMT.',
        '- **Mục 3 (S10–12):** Phân loại tiêu chuẩn tiếng ồn theo từng dòng tàu bay (Phản lực, Cánh quạt, Trực thăng, Siêu thanh).',
        '- **Mục 4 (S13–15):** Hệ thống mức xử phạt hành chính và trách nhiệm khắc phục, bồi thường.',
        '- **Mục 5–6 (S16–22):** Cách tiếp cận cân bằng, giải pháp kỹ thuật và các vụ kiện thực tế (*Hatton*, *Schiphol*, liên hệ VN).'
      ].join('\n'),
      transitionCue: null
    },

    /* ============== MỤC 1: NGHỊ ĐỊNH, ĐIỀU LUẬT TRÁCH NHIỆM (S03–S06) ============== */
    {
      id: 3,
      presenterIndex: 0,
      badge: 'MỤC 1 · LUẬT & TRÁCH NHIỆM · CƠ TRƯỞNG NGUYỄN PHÚC ANH',
      layout: 'grid-2x2',
      title: '1.1. Nguồn Luật Quốc tế: Chicago 1944 & Annex 16',
      subtitle: 'Công ước Chicago (07/12/1944, Việt Nam gia nhập 12/04/1980) thiết lập 4 Quyển Phụ ước 16.',
      heroStat: null,
      blocks: [
        {
          label: 'ĐIỀU 37 & 38 CHICAGO',
          heading: 'Tiêu chuẩn Quốc tế (SARPs)',
          text: 'Quốc gia thành viên phải nội luật hóa chuẩn môi trường ICAO hoặc thông báo sai khác.',
          icon: 'book',
          accent: 'cyan'
        },
        {
          label: 'ANNEX 16 · VOLUME I',
          heading: 'Tiếng ồn Tàu bay',
          text: 'Quy chuẩn chứng nhận tiếng ồn tại nguồn (Chapter 2 → 3 → 4 → 14) bằng đơn vị EPNdB.',
          icon: 'sound',
          accent: 'amber'
        },
        {
          label: 'ANNEX 16 · VOLUME II',
          heading: 'Khí thải Động cơ',
          text: 'Cấm xả nhiên liệu thô; kiểm soát khói, CO, HC và NOx theo chu trình LTO quanh sân bay.',
          icon: 'gear',
          accent: 'cyan'
        },
        {
          label: 'ANNEX 16 · VOL III & IV',
          heading: 'Phát thải CO₂ & CORSIA',
          text: 'Giới hạn CO₂ thiết kế tàu bay và cơ chế bù trừ các-bon CORSIA (VN tham gia 01/01/2026).',
          icon: 'leaf',
          accent: 'green'
        }
      ],
      table: null,
      citation: 'Công ước Chicago 1944 (Điều 37, 38) · ICAO Annex 16 Volumes I–IV',
      citations: [
        { text: 'ICAO Annex 16 (Vol I–IV)', type: 'INTL', url: 'https://www.icao.int/' }
      ],
      cameraLabel: 'Bay ngang Toàn thân & Sải cánh ICAO',
      speakerNotes: [
        '- **Bối cảnh ra đời:** Tranh cãi tiếng ồn máy bay phản lực bùng phát tại Mỹ thập niên **1950–1960**, dẫn tới việc ICAO thông qua **Phụ ước 16** năm **1971**.',
        '- **Nghĩa vụ nội luật hóa:** Theo **Điều 37 & 38 Công ước Chicago 1944**, Việt Nam (thành viên từ 12/04/1980) phải áp dụng đồng bộ hệ thống SARPs.',
        '- **Trọng tâm của bài:** **Quyển I (Volume I)** là nền tảng pháp lý kỹ thuật điều chỉnh chứng nhận tiếng ồn cho toàn bộ tàu bay dân dụng.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 4,
      presenterIndex: 0,
      badge: 'MỤC 1 · LUẬT & TRÁCH NHIỆM · CƠ TRƯỞNG NGUYỄN PHÚC ANH',
      layout: 'two-col',
      title: '1.2. Luật HKDDVN số 130/2025/QH15 (Hiệu lực 01/07/2026)',
      subtitle: 'Thông qua ngày 10/12/2025 — chính thức thay thế Luật HKDDVN 2006 (sửa đổi, bổ sung 2014).',
      heroStat: null,
      blocks: [
        {
          label: 'ĐIỀU 9 · BẢO VỆ MÔI TRƯỜNG',
          heading: 'Nguyên tắc trực tiếp trong hoạt động HKDD',
          items: [
            'Khoản 1: Bảo đảm giảm thiểu tác động tiêu cực tới môi trường; giảm phát thải khí thải; **hạn chế tiếng ồn** từ hoạt động tàu bay.',
            'Khoản 2: Tàu bay, động cơ, cánh quạt & thiết bị mặt đất phải đáp ứng **QCVN về môi trường** hoặc **tiêu chuẩn ICAO**.'
          ],
          icon: 'book',
          accent: 'amber'
        },
        {
          label: 'ĐIỀU 7 & KẾ THỪA LUẬT CŨ',
          heading: 'Công nghiệp hàng không & Quản lý khu bay',
          items: [
            'Điều 7: Thúc đẩy nghiên cứu, sản xuất tàu bay, động cơ, cánh quạt và nhiên liệu chuyên ngành hàng không.',
            'Kế thừa trách nhiệm kiểm soát môi trường khu vực lân cận sân bay (UBND phối hợp Cảng vụ & doanh nghiệp cảng).'
          ],
          icon: 'shield',
          accent: 'cyan'
        }
      ],
      table: null,
      citation: 'Luật Hàng không dân dụng Việt Nam số 130/2025/QH15 (Điều 7, Điều 9)',
      citations: [
        { text: 'Luật HKDDVN 130/2025/QH15 (Điều 7, Điều 9)', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: 'Lướt dọc Hông thân ngoài Tàu bay',
      speakerNotes: [
        '- **Mốc lập pháp mới nhất:** **Luật 130/2025/QH15** (thông qua 10/12/2025, hiệu lực **01/07/2026**) thay thế Luật HKDDVN 2006/2014.',
        '- **Điểm nhấn Điều 9:** Đặt nghĩa vụ **hạn chế tiếng ồn tàu bay** lên cấp Luật, bắt buộc tàu bay và thiết bị đạt QCVN hoặc chuẩn ICAO.',
        '- **Điểm nhấn Điều 7:** Mở hành lang ưu đãi công nghiệp hàng không, nghiên cứu động cơ và nhiên liệu sạch thế hệ mới.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 5,
      presenterIndex: 0,
      badge: 'MỤC 1 · LUẬT & TRÁCH NHIỆM · CƠ TRƯỞNG NGUYỄN PHÚC ANH',
      layout: 'two-col',
      title: '1.3. Luật BVMT 2020, Nghị định & Bộ máy Quản lý 2026',
      subtitle: 'Hệ thống nghị định liên ngành kết nối quản lý cảng hàng không với bảo vệ môi trường.',
      heroStat: null,
      blocks: [
        {
          label: 'LUẬT BVMT & NGHỊ ĐỊNH MÔI TRƯỜNG',
          heading: 'Kiểm soát nguồn ồn & Giấy phép môi trường',
          items: [
            'Khoản 4 Điều 6 Luật BVMT 72/2020/QH14: **Nghiêm cấm** gây tiếng ồn, độ rung vượt QCVN.',
            'Nghị định 08/2022/NĐ-CP (sửa đổi **NĐ 05/2025/NĐ-CP**): Điều chỉnh Giấy phép môi trường khi thay đổi nguồn ồn.',
            'Nghị định 05/2021/NĐ-CP (K14 Đ6): Bắt buộc lập & gửi bản đồ tiếng ồn cảng HK.'
          ],
          icon: 'scale',
          accent: 'cyan'
        },
        {
          label: 'BỘ MÁY QUẢN LÝ 2025–2026',
          heading: 'Phân công Thẩm quyền Nhà nước mới',
          items: [
            '**Bộ Xây dựng** (tiếp nhận chức năng từ Bộ GTVT): Quản lý nhà nước chuyên ngành hàng không dân dụng & Cục HKVN.',
            '**Bộ Nông nghiệp và Môi trường** (hợp nhất từ Bộ TN&MT): Ban hành QCVN về tiếng ồn xung quanh.',
            '**Bộ Y tế**: Ban hành quy chuẩn tiếng ồn nơi làm việc.'
          ],
          icon: 'court',
          accent: 'amber'
        }
      ],
      table: null,
      citation: 'Luật BVMT 72/2020 · NĐ 08/2022 (sửa NĐ 05/2025) · NĐ 05/2021/NĐ-CP',
      citations: [
        { text: 'Luật BVMT 2020 & NĐ 05/2025/NĐ-CP', type: 'VN', url: 'https://vanban.chinhphu.vn/' },
        { text: 'NĐ 05/2021/NĐ-CP (Quản lý Cảng HK)', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: 'Xuyên vỏ Cắt lớp Kết cấu Cách âm (Cutaway)',
      speakerNotes: [
        '- **Khung pháp luật môi trường:** Luật BVMT 2020 nghiêm cấm gây ồn vượt chuẩn; **NĐ 05/2025/NĐ-CP** siết chặt điều chỉnh Giấy phép môi trường khi phát sinh nguồn ồn mới.',
        '- **Cập nhật bộ máy 2025–2026:** Quản lý hàng không thuộc **Bộ Xây dựng**, còn ban hành QCVN tiếng ồn thuộc **Bộ Nông nghiệp và Môi trường**.',
        '- **Lưu ý đính chính:** Slide cũ ghi nhầm "NĐ 05/2022" — văn bản đúng là **NĐ 08/2022** sửa đổi bởi **NĐ 05/2025** và **NĐ 05/2021**.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 6,
      presenterIndex: 0,
      badge: 'MỤC 1 · LUẬT & TRÁCH NHIỆM · CƠ TRƯỞNG NGUYỄN PHÚC ANH',
      layout: 'three-col',
      title: '1.4. Phân định Trách nhiệm theo Thông tư 52/2022/TT-BGTVT',
      subtitle: 'Điều 3 bắt buộc Giấy chứng nhận tiếng ồn (Part 2 Vol I Annex 16); Điều 6 & Điều 9 phân trách nhiệm 3 bên.',
      heroStat: null,
      blocks: [
        {
          label: 'ĐIỀU 6 · HÃNG HÀNG KHÔNG',
          heading: 'Người khai thác tàu bay',
          text: 'Áp dụng công nghệ giảm ồn; phối hợp tối ưu giờ khởi hành để giảm thời gian nổ máy chờ trên sân đỗ, đường lăn.',
          icon: 'plane',
          accent: 'cyan'
        },
        {
          label: 'ĐIỀU 6 & 9 · CẢNG HÀNG KHÔNG',
          heading: 'Người khai thác cảng HK',
          text: 'Giảm thời gian nổ máy trong khu bay; khu vực thử động cơ độc lập bắt buộc có biện pháp giảm âm.',
          icon: 'shield',
          accent: 'amber'
        },
        {
          label: 'ĐIỀU 6 · ĐIỀU HÀNH BAY',
          heading: 'Doanh nghiệp BĐHĐ bay (VATM)',
          text: 'Tối ưu hóa đường bay, phương thức bay và quỹ đạo cất – hạ cánh nhằm giảm thiểu tiếng ồn & khí thải.',
          icon: 'gear',
          accent: 'green'
        }
      ],
      table: null,
      citation: 'Thông tư 52/2022/TT-BGTVT (Điều 3, 6, 8, 9 — thay thế TT 53/2012; đính chính lỗi nhầm TT 12/2022)',
      citations: [
        { text: 'Thông tư 52/2022/TT-BGTVT', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: 'Trong Khoang Hành khách (Lối đi giữa)',
      speakerNotes: [
        '- **Đính chính văn bản:** Quy định trực tiếp là **Thông tư 52/2022/TT-BGTVT** (thay thế TT 53/2012 & VBHN 20/2020) — không phải TT 12/2022.',
        '- **Điều 3:** Tàu bay khai thác tại VN phải đạt Annex 16 Vol I và có **Giấy chứng nhận tiếng ồn** hợp lệ.',
        '- **Tam giác trách nhiệm (Điều 6 & 9):** Hãng bay giảm nổ máy chờ; Cảng HK lắp giảm âm khu thử động cơ; VATM tối ưu đường bay cất – hạ cánh.'
      ].join('\n'),
      transitionCue: null
    },

    /* ============== MỤC 2: PHƯƠNG PHÁP ĐO & BẢN ĐỒ QUAN TRẮC (S07–S09) ============== */
    {
      id: 7,
      presenterIndex: 0,
      badge: 'MỤC 2 · ĐO LƯỜNG & BẢN ĐỒ · CƠ TRƯỞNG NGUYỄN PHÚC ANH',
      layout: 'big-stat',
      title: '2.1. Phương pháp Xác định Tiếng ồn (EPNdB vs Lden / Lnight)',
      subtitle: 'Phân biệt chỉ số chứng nhận tàu bay tại nguồn (EPNdB) và chỉ số quan trắc cộng đồng (dBA / Lden) + Mô phỏng âm thanh.',
      heroStat: [
        { value: '45 dB', label: 'Ngưỡng WHO Lden (ngày–tối–đêm)', accent: 'amber' },
        { value: '40 dB', label: 'Ngưỡng WHO Lnight (ban đêm)', accent: 'red' }
      ],
      blocks: [
        {
          heading: 'Đo chứng nhận tàu bay (EPNdB — 3 điểm chuẩn)',
          text: 'Đo tại điểm bên (Lateral), cất cánh/bay qua (Flyover) và tiếp cận (Approach) — tính cả cường độ, dải tần thuần & thời lượng.',
          icon: 'sound',
          accent: 'cyan'
        },
        {
          heading: 'Đo quan trắc xung quanh cảng (dBA, Lden, Lnight)',
          text: 'Dùng đường cong trọng số A (dBA) và chỉ số 24h có cộng phạt buổi tối (+5 dB) & ban đêm (+10 dB) để đánh giá sức khỏe.',
          icon: 'clock',
          accent: 'amber'
        }
      ],
      table: null,
      citation: 'ICAO Annex 16 Vol I (EPNdB) · WHO Environmental Noise Guidelines (2018)',
      citations: [
        { text: 'ICAO Annex 16 Vol I', type: 'INTL', url: 'https://www.icao.int/' },
        { text: 'WHO Noise Guidelines (2018)', type: 'INTL', url: 'https://www.who.int/' }
      ],
      cameraLabel: 'Góc cao Đường băng & Vùng lan tỏa Sóng âm',
      speakerNotes: [
        '- **Mô phỏng âm thanh (Acoustic Simulator):** Bấm nghe thử trực tiếp 3 ngưỡng *Đô thị (~60 dB)*, *Chapter 14 (~85 dB)* và *Cất cánh (~135 dB)* ở góc phải dưới.',
        '- **Đo tại nguồn (EPNdB):** Thử nghiệm chứng nhận kiểu loại tàu bay đo tại 3 vị trí chuẩn (*Lateral, Flyover, Approach*).',
        '- **Đo cộng đồng (Lden / Lnight):** Cộng trọng số nhạy cảm ban đêm để phản ánh nguy cơ mất ngủ và bệnh tim mạch theo ngưỡng **WHO (45 / 40 dB)**.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 8,
      presenterIndex: 0,
      badge: 'MỤC 2 · ĐO LƯỜNG & BẢN ĐỒ · CƠ TRƯỞNG NGUYỄN PHÚC ANH',
      layout: 'two-col',
      title: '2.2. Quy trình Quan trắc & Lập Bản đồ Tiếng ồn Cảng HK',
      subtitle: 'Cảng hàng không liền kề khu dân cư bắt buộc quan trắc định kỳ và lập Bản đồ tiếng ồn.',
      heroStat: null,
      blocks: [
        {
          label: 'QĐ 554/QĐ-CHK (15/03/2019) & DOC 9911',
          heading: 'Phương pháp Quan trắc & Mô hình hóa',
          items: [
            'Lắp đặt **trạm cảm biến** quanh khu vực cảng & phễu cất/hạ cánh, lưu trữ dữ liệu liên tục.',
            'Tính toán **đường đẳng âm (noise contours)** theo hướng dẫn **ICAO Doc 9911** (mô hình AEDT).',
            'Đối chiếu đường đẳng âm với mức giới hạn QCVN tiếng ồn và tiêu chuẩn vệ sinh lao động.'
          ],
          icon: 'gear',
          accent: 'cyan'
        },
        {
          label: 'ĐIỀU 8 TT 52/2022 & K14 Đ6 NĐ 05/2021',
          heading: 'Trách nhiệm Nộp & Giám sát Bản đồ',
          items: [
            'Người khai thác cảng HK lập bản đồ tiếng ồn gửi **Cục HKVN**, **Cảng vụ hàng không** và **UBND cấp tỉnh**.',
            'Cục HKVN công bố danh mục cảng HK phải lập bản đồ theo giai đoạn và kiểm tra thực hiện.',
            'Là căn cứ trực tiếp để UBND quy hoạch sử dụng đất và cấp phép xây dựng quanh sân bay.'
          ],
          icon: 'book',
          accent: 'amber'
        }
      ],
      table: null,
      citation: 'Quyết định 554/QĐ-CHK · ICAO Doc 9911 · Điều 8 TT 52/2022/TT-BGTVT · NĐ 05/2021/NĐ-CP',
      citations: [
        { text: 'TT 52/2022 & NĐ 05/2021', type: 'VN', url: 'https://vanban.chinhphu.vn/' },
        { text: 'ICAO Doc 9911 (Noise Contours)', type: 'INTL', url: 'https://www.icao.int/' }
      ],
      cameraLabel: 'Góc nhìn Cánh phải & Lưới Đô thị dưới đường bay',
      speakerNotes: [
        '- **Sổ tay kỹ thuật:** **Quyết định 554/QĐ-CHK** hướng dẫn chi tiết cách đặt trạm đo cảm biến và tổng hợp số liệu quan trắc tiếng ồn quanh sân bay.',
        '- **Lập bản đồ đẳng âm:** Kết hợp số liệu đo đạc thực tế với mô hình toán học **ICAO Doc 9911**.',
        '- **Nghĩa vụ báo cáo (Điều 8 TT 52/2022):** Gửi **Cục HKVN**, **Cảng vụ** và **UBND cấp tỉnh** để tích hợp vào quy hoạch đô thị lân cận.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 9,
      presenterIndex: 0,
      badge: 'MỤC 2 · ĐO LƯỜNG & BẢN ĐỒ · CƠ TRƯỞNG NGUYỄN PHÚC ANH',
      layout: 'stat-table',
      title: '2.3. Ngưỡng Đánh giá Bản đồ: QCVN 26:2025/BNNMT',
      subtitle: 'Ban hành kèm Thông tư 01/2025/TT-BNNMT (hiệu lực 14/11/2025) — chia 5 nhóm A–E, tách khung buổi tối 18h–22h.',
      heroStat: [
        { value: '55 / 50 / 45', unit: 'dBA', label: 'Khu vực B — Khu dân cư (Ngày / Tối / Đêm)', accent: 'amber' }
      ],
      blocks: [
        {
          heading: 'Quy định chuyển tiếp (hết 31/12/2026)',
          text: 'Dự án mới áp dụng ngay QCVN 26:2025; cơ sở hiện hữu/đã duyệt ĐTM dùng QCVN 26:2010 đến 31/12/2026, bắt buộc tuân thủ từ 01/01/2027.',
          icon: 'clock',
          accent: 'cyan'
        },
        {
          heading: 'An toàn lao động khu bay (QCVN 24:2016/BYT)',
          text: 'Nhân viên phục vụ mặt đất trong khu bay áp dụng ngưỡng tiếp xúc nghề nghiệp ≤ 85 dBA trong ca làm việc 8 giờ.',
          icon: 'shield',
          accent: 'green'
        }
      ],
      table: {
        headers: ['Nhóm khu vực (QCVN 26:2025)', 'Ngày (06h–18h)', 'Tối (18h–22h)', 'Đêm (22h–06h)'],
        rows: [
          ['Khu vực A (Bệnh viện, trường học)', '50 dBA', '45 dBA', '40 dBA'],
          ['Khu vực B (Khu dân cư, nhà ở)', '55 dBA', '50 dBA', '45 dBA']
        ]
      },
      citation: 'TT 01/2025/TT-BNNMT (QCVN 26:2025/BNNMT) · QCVN 24:2016/BYT',
      citations: [
        { text: 'QCVN 26:2025/BNNMT (TT 01/2025)', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: 'Qua Cửa sổ Cabin nhìn xuống Khu dân cư',
      speakerNotes: [
        '- **Thay thế QCVN 26:2010:** **QCVN 26:2025/BNNMT** lần đầu tách riêng khung **buổi tối (18h–22h)** và chia **5 nhóm khu vực A–E**.',
        '- **Điều khoản chuyển tiếp:** Cơ sở cũ tiếp tục QCVN 26:2010 hết **31/12/2026**, bắt buộc đồng loạt **01/01/2027**.',
        '- **Nội bộ sân bay:** Nhân viên mặt đất áp dụng **QCVN 24:2016/BYT (≤ 85 dBA / 8h)**.'
      ].join('\n'),
      transitionCue:
        'Chuyển giao sang Cơ phó 1 (Nguyễn Thiện Dũng): "Bản đồ và quy chuẩn mặt đất đã rõ, vậy bản thân từng dòng máy bay phải đạt tiêu chuẩn tiếng ồn nào để được phép cất cánh? Xin mời Cơ phó Nguyễn Thiện Dũng trình bày Mục 3!"'
    },

    /* ============== MỤC 3: TIÊU CHUẨN TIẾNG ỒN TỪNG LOẠI MÁY BAY (S10–S12) ============== */
    {
      id: 10,
      presenterIndex: 1,
      badge: 'MỤC 3 · TIÊU CHUẨN TÀU BAY · CƠ PHÓ NGUYỄN THIỆN DŨNG',
      layout: 'big-stat',
      title: '3.1. Lộ trình Siết chuẩn Phản lực (Chapter 2 → 3 → 4 → 14)',
      subtitle: 'ICAO Annex 16 Vol I siết dần giới hạn tổng cộng tại 3 điểm đo chuẩn theo khối lượng cất cánh tối đa (MTOM).',
      heroStat: [
        { value: '−17', unit: 'EPNdB', label: 'Chapter 14 giảm tích lũy so với Chapter 3', accent: 'cyan' }
      ],
      blocks: [
        {
          heading: 'Chapter 2 & Chapter 3 (Giai đoạn nền tảng)',
          text: 'Chapter 2 (1977) đã bị loại bỏ khỏi khai thác thương mại; Chapter 3 siết ngưỡng theo số động cơ (2, 3, 4) và MTOM.',
          icon: 'clock',
          accent: 'amber'
        },
        {
          heading: 'Chapter 4 (từ 01/01/2006) → Chapter 14 (hiện hành)',
          text: 'Chapter 4 giảm ≥ 10 EPNdB tổng cộng so với Ch.3; Chapter 14 giảm thêm ≥ 7 EPNdB (tổng ≥ 17 EPNdB, áp dụng từ 2017/2020).',
          icon: 'sound',
          accent: 'green'
        }
      ],
      table: null,
      citation: 'ICAO Annex 16 Volume I (Part II, Chapters 2, 3, 4, 14)',
      citations: [
        { text: 'ICAO Annex 16 Vol I (Chapters 3/4/14)', type: 'INTL', url: 'https://www.icao.int/' }
      ],
      cameraLabel: 'Cận cảnh Cụm Động cơ Turbofan phải',
      speakerNotes: [
        '- **Mở đầu Mục 3 (Cơ phó 1):** Cảm ơn Cơ trưởng Phúc Anh — camera đang tiến sát động cơ **High-Bypass Turbofan** để xem chuẩn từng dòng tàu bay.',
        '- **Lưu ý kỹ thuật quan trọng:** Chuẩn chứng nhận tàu bay không dùng một mức dB(A) cố định mà tính bằng **EPNdB** cộng gộp tại 3 điểm đo phụ thuộc **MTOM**.',
        '- **Mô phỏng âm thanh:** So sánh tiếng động cơ thế hệ mới **Chapter 14 (~85 dB)** với phản lực cũ khi cất cánh (**~135 dB**) ngay trên bảng Acoustic Simulator.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 11,
      presenterIndex: 1,
      badge: 'MỤC 3 · TIÊU CHUẨN TÀU BAY · CƠ PHÓ NGUYỄN THIỆN DŨNG',
      layout: 'stat-table',
      title: '3.2. Tiêu chuẩn Tiếng ồn theo Từng Loại Tàu bay (Annex 16 Vol I)',
      subtitle: 'Phụ ước 16 Quyển I chia chuẩn chứng nhận riêng biệt theo kết cấu lực nâng, động cơ và ngưỡng khối lượng MTOM.',
      heroStat: null,
      blocks: [
        {
          heading: 'Ngưỡng phân tách khối lượng quan trọng (8.618 kg / 19.000 lbs)',
          text: 'Tàu bay cánh quạt > 8.618 kg áp dụng chuẩn EPNdB giống phản lực (Ch. 3/4/14); tàu bay nhẹ ≤ 8.618 kg đo bằng dB(A) LAmax.',
          icon: 'scale',
          accent: 'cyan'
        },
        {
          heading: 'Trực thăng & Rô-to (Chapter 8 & Chapter 11)',
          text: 'Kiểm soát tiếng ồn tương tác cánh quay (BVI) & rô-to đuôi tại 3 pha bay (cất cánh, bay bằng, tiếp cận).',
          icon: 'plane',
          accent: 'amber'
        }
      ],
      table: {
        headers: ['Loại tàu bay (Annex 16 Vol I)', 'Chương áp dụng', 'Đơn vị & Điểm đo'],
        rows: [
          ['Phản lực cận âm (Subsonic Jet)', 'Chapter 3 · 4 · 14', 'EPNdB (3 điểm: Lateral, Flyover, Approach)'],
          ['Cánh quạt lớn (MTOM > 8.618 kg)', 'Chapter 3 · 4 · 14 (Ch.5 cũ)', 'EPNdB (3 điểm theo MTOM)'],
          ['Cánh quạt nhẹ (MTOM ≤ 8.618 kg)', 'Chapter 6 · Chapter 10', 'dB(A) LAmax (1 điểm cất/bay qua)'],
          ['Trực thăng (> 3.175 kg / ≤ 3.175 kg)', 'Chapter 8 · Chapter 11', 'EPNdB (Ch.8) / dB(A) SEL (Ch.11)']
        ]
      },
      citation: 'ICAO Annex 16 Volume I (Chapters 3, 4, 6, 8, 10, 11, 14) · Phần 21 Bộ QCATHK',
      citations: [
        { text: 'ICAO Annex 16 Vol I (Aircraft Types)', type: 'INTL', url: 'https://www.icao.int/' }
      ],
      cameraLabel: 'Toàn cảnh Thân & Cánh Tàu bay',
      speakerNotes: [
        '- **Đính chính slide cũ:** Slide cũ ghi tàu bay thân rộng/hẹp/chở hàng theo "62–107 dBA" và "5–15 km" là sai bản chất — chuẩn quốc tế phân theo **Chapter trong Annex 16 Vol I**.',
        '- **4 nhóm chính:** Phản lực cận âm & cánh quạt nặng (`> 8.618 kg`) dùng **EPNdB**; cánh quạt nhẹ (`≤ 8.618 kg`) dùng **dB(A) LAmax**; trực thăng dùng **Ch.8 / Ch.11**.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 12,
      presenterIndex: 1,
      badge: 'MỤC 3 · TIÊU CHUẨN TÀU BAY · CƠ PHÓ NGUYỄN THIỆN DŨNG',
      layout: 'two-col',
      title: '3.3. Tàu bay Siêu thanh & Cấp Giấy chứng nhận Tiếng ồn VN',
      subtitle: 'Quy định đối với tàu bay siêu thanh (Chapter 12) và thủ tục cấp GCN tiếng ồn tại Cục Hàng không Việt Nam.',
      heroStat: null,
      blocks: [
        {
          label: 'CHƯƠNG 12 ANNEX 16 VOL I',
          heading: 'Tàu bay Siêu thanh & Sonic Boom',
          items: [
            'Áp dụng quy tắc chứng nhận riêng cho tàu bay siêu thanh (tiền lệ Concorde và các dự án thế hệ mới).',
            'Kiểm soát chặt **tiếng nổ siêu thanh (sonic boom)** — hạn chế bay vượt tốc độ âm thanh trên đất liền đông dân cư.'
          ],
          icon: 'plane',
          accent: 'amber'
        },
        {
          label: 'ĐIỀU 4.033 TT 01/2011 & PHẦN 21 QCATHK',
          heading: 'Điều kiện cấp GCN Tiếng ồn tại Việt Nam',
          items: [
            'Cục HKVN cấp/công nhận cho tàu bay mang quốc tịch VN hoặc tàu bay nước ngoài khai thác theo AOC VN.',
            '2 điều kiện: (1) Phù hợp **Giấy chứng nhận loại** đã công nhận; (2) Đảm bảo **trạng thái khai thác an toàn**.',
            'Cấp & gia hạn **đồng thời** với Giấy chứng nhận đủ điều kiện bay.'
          ],
          icon: 'book',
          accent: 'cyan'
        }
      ],
      table: null,
      citation: 'Điều 4.033 Phần 4 TT 01/2011/TT-BGTVT · Phần 21 Bộ QCATHK · Annex 16 Vol I Ch. 12',
      citations: [
        { text: 'TT 01/2011/TT-BGTVT (Phần 4 & 21)', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: 'Tiến dọc Khoang tới Vách kỹ thuật',
      speakerNotes: [
        '- **Tàu bay siêu thanh:** Ngoài giới hạn 3 điểm cất/hạ cánh, bị khống chế nghiêm ngặt về **tiếng nổ siêu thanh (sonic boom)** trên vùng trời dân cư.',
        '- **Tại Việt Nam (Điều 4.033 TT 01/2011 & Phần 21):** Không có Giấy chứng nhận tiếng ồn đồng thời với GCN đủ điều kiện bay thì tàu bay không được phép khai thác.'
      ].join('\n'),
      transitionCue: null
    },

    /* ============== MỤC 4: MỨC XỬ PHẠT VI PHẠM TIẾNG ỒN HÀNG KHÔNG (S13–S15) ============== */
    {
      id: 13,
      presenterIndex: 1,
      badge: 'MỤC 4 · CHẾ TÀI XỬ PHẠT · CƠ PHÓ NGUYỄN THIỆN DŨNG',
      layout: 'two-col',
      title: '4.1. Xử phạt Chuyên ngành Hàng không (NĐ 162/2018/NĐ-CP)',
      subtitle: 'Sửa đổi bởi NĐ 123/2021 & NĐ 17/2026 — Lưu ý Khoản 3 Điều 3: mức ghi trong NĐ **là mức Tổ chức** (cá nhân bằng 1/2).',
      heroStat: null,
      blocks: [
        {
          label: 'ĐIỀU 14 · KHAI THÁC TÀU BAY',
          heading: 'Vi phạm Giấy chứng nhận & Ngưỡng ồn',
          items: [
            'Điểm b Khoản 1 Điều 14 · Tiếng ồn tàu bay vượt giới hạn trong GCN tiếng ồn: **10 – 20 triệu đồng**.',
            'Điểm a Khoản 2 Điều 14 · Khai thác tàu bay **không có GCN tiếng ồn** hợp lệ: **20 – 40 triệu đồng**.'
          ],
          icon: 'plane',
          accent: 'amber'
        },
        {
          label: 'ĐIỀU 15 · CẢNG HÀNG KHÔNG, SÂN BAY',
          heading: 'Vi phạm Bản đồ & Hạ tầng Giảm ồn',
          items: [
            'Khai thác cảng HK, sân bay **không có bản đồ tiếng ồn** hoặc giải pháp hạn chế tiếng ồn: **40 – 60 triệu đồng**.',
            'Không bảo đảm hạ tầng kỹ thuật BVMT tại cảng HK theo quy định: bị xử phạt & buộc khắc phục.'
          ],
          icon: 'shield',
          accent: 'cyan'
        }
      ],
      table: null,
      citation: 'NĐ 162/2018/NĐ-CP (Điều 3, 14, 15) · Sửa đổi bởi NĐ 123/2021/NĐ-CP & NĐ 17/2026/NĐ-CP',
      citations: [
        { text: 'NĐ 162/2018/NĐ-CP (Điều 3, 14, 15)', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: 'Vách Cắt lớp & Giám sát Kỹ thuật',
      speakerNotes: [
        '- **Lưu ý quan trọng về chủ thể:** Khác với NĐ 45/2022, các mức phạt tại Chương II **NĐ 162/2018/NĐ-CP** (K3 Đ3) **đã là mức áp dụng cho Tổ chức** (cá nhân bằng 1/2).',
        '- **Điều 14:** Vượt giới hạn trong GCN ồn phạt **10–20 triệu**; bay thiếu GCN tiếng ồn phạt **20–40 triệu**.',
        '- **Điều 15:** Khai thác cảng HK thiếu bản đồ tiếng ồn hoặc giải pháp hạn chế tiếng ồn phạt **40–60 triệu**.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 14,
      presenterIndex: 1,
      badge: 'MỤC 4 · CHẾ TÀI XỬ PHẠT · CƠ PHÓ NGUYỄN THIỆN DŨNG',
      layout: 'two-col',
      title: '4.2. Xử phạt Chung về Tiếng ồn (Điều 22 NĐ 45/2022/NĐ-CP)',
      subtitle: 'Áp dụng song song khi gây ồn vượt QCVN 26:2025 — Mức ghi trong Điều 22 là mức Cá nhân (**tổ chức phạt ×2 lần**).',
      heroStat: null,
      blocks: [
        {
          label: '10 KHUNG PHẠT TIẾNG ỒN (ĐIỀU 22)',
          heading: 'Lũy tiến theo mức vượt QCVN (Cá nhân)',
          items: [
            'Vượt `< 2 dBA`: **Cảnh cáo** · Vượt `2 – < 5 dBA`: **1 – 5 triệu đồng**.',
            'Vượt `5 – < 15 dBA`: **5 – 40 triệu** · Vượt `15 – < 40 dBA`: **40 – 140 triệu đồng**.',
            'Khoản 10 · Vượt **≥ 40 dBA**: Cá nhân **140 – 160 triệu đồng**.'
          ],
          icon: 'book',
          accent: 'amber'
        },
        {
          label: 'KHOẢN 2 ĐIỀU 6 · MỨC PHẠT TỔ CHỨC',
          heading: 'Áp dụng cho Hãng bay & Cảng HK (×2)',
          items: [
            'Mọi mức phạt tiền tại Điều 22 đối với tổ chức đều nhân đôi (**×2 lần**).',
            'Mức trần tối đa với tổ chức khi vượt **≥ 40 dBA**: **280 – 320 triệu đồng**.',
            'Đính chính: Quy định nằm tại **Điều 22** (không phải Điều 67 như tài liệu cũ).'
          ],
          icon: 'court',
          accent: 'red'
        }
      ],
      table: null,
      citation: 'Điều 22 & Khoản 2 Điều 6 Nghị định 45/2022/NĐ-CP (đính chính lỗi Điều 67)',
      citations: [
        { text: 'NĐ 45/2022/NĐ-CP (Điều 6, Điều 22)', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: 'Cửa Buồng lái & An ninh Hàng không giám sát chế tài',
      speakerNotes: [
        '- **Thang 10 bậc (Điều 22 NĐ 45/2022):** Phạt lũy tiến chặt chẽ từ cảnh cáo (`< 2 dBA`) đến `140–160 triệu` cho cá nhân khi vượt `≥ 40 dBA`.',
        '- **Mức phạt Tổ chức (×2):** Hãng hàng không hoặc doanh nghiệp cảng hàng không vi phạm chịu mức trần **280 – 320 triệu đồng**.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 15,
      presenterIndex: 1,
      badge: 'MỤC 4 · CHẾ TÀI XỬ PHẠT · CƠ PHÓ NGUYỄN THIỆN DŨNG',
      layout: 'two-col',
      title: '4.3. Xử phạt Bổ sung, Khắc phục & Bồi thường Dân sự',
      subtitle: 'Ngoài phạt tiền, chủ thể vi phạm đối mặt đình chỉ hoạt động dài hạn và trách nhiệm bồi thường.',
      heroStat: null,
      blocks: [
        {
          label: 'HÌNH PHẠT BỔ SUNG & KHẮC PHỤC (Đ22 NĐ 45/2022)',
          heading: 'Đình chỉ hoạt động & Chi phí đo đạc',
          items: [
            'Đình chỉ hoạt động gây ô nhiễm tiếng ồn **3 – 6 tháng** (vượt `10 – < 30 dBA`).',
            'Đình chỉ hoạt động **6 – 12 tháng** (vượt **≥ 30 dBA**).',
            'Buộc thực hiện biện pháp giảm ồn đạt QCVN & chi trả toàn bộ **kinh phí giám định, đo đạc**.'
          ],
          icon: 'lock',
          accent: 'red'
        },
        {
          label: 'TRÁCH NHIỆM DÂN SỰ & QUỐC TẾ',
          heading: 'Bồi thường thiệt hại cho người thứ ba',
          items: [
            'Luật HKDDVN & BLDS: Bồi thường thiệt hại sức khỏe/tài sản nếu tiếng ồn hoặc chấn động gây hại trực tiếp.',
            'Công ước Rome 1952 (nguyên tắc chung về thiệt hại mặt đất) đặt ra khung trách nhiệm đối với người khai thác tàu bay.'
          ],
          icon: 'scale',
          accent: 'cyan'
        }
      ],
      table: null,
      citation: 'Khoản 11+ Điều 22 NĐ 45/2022/NĐ-CP · Công ước Rome 1952 · Luật HKDDVN',
      citations: [
        { text: 'NĐ 45/2022/NĐ-CP (Xử phạt bổ sung)', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: 'Mở cửa bước vào Buồng lái Airbus A320',
      speakerNotes: [
        '- **Đòn bẩy răn đe mạnh nhất:** Đình chỉ hoạt động **3–12 tháng** gây thiệt hại khai thác lớn gấp nhiều lần tiền phạt hành chính.',
        '- **Khắc phục hậu quả:** Doanh nghiệp vi phạm phải tự chi trả toàn bộ chi phí đo đạc, giám định tiếng ồn.'
      ].join('\n'),
      transitionCue:
        'Chuyển giao sang Cơ phó 2 (Hoàng Kim Đức Thắng): "Để tránh rơi vào các chế tài và vụ kiện tốn kém đó, ngành hàng không đang triển khai những giải pháp giảm thiểu nào? Xin mời Cơ phó Hoàng Kim Đức Thắng vào Buồng lái A320 trình bày Mục 5 & Mục 6!"'
    },

    /* ============== MỤC 5: BIỆN PHÁP GIẢM THIỂU TIẾNG ỒN (S16–S18) ============== */
    {
      id: 16,
      presenterIndex: 2,
      badge: 'MỤC 5 · GIẢM THIỂU TIẾNG ỒN · CƠ PHÓ HOÀNG KIM ĐỨC THẮNG',
      layout: 'process-4',
      title: '5.1. Chiến lược Balanced Approach (ICAO Doc 9829)',
      subtitle: 'Nguyên tắc 4 trụ cột bắt buộc đánh giá theo thứ tự — ngăn quốc gia tùy tiện cấm bay gây đứt gãy vận tải.',
      heroStat: null,
      blocks: [
        {
          label: 'TRỤ CỘT 01',
          heading: 'Giảm tại nguồn',
          text: 'Công nghệ động cơ & khung máy bay đạt chuẩn Chapter 4 / Chapter 14.',
          icon: 'gear',
          accent: 'cyan'
        },
        {
          label: 'TRỤ CỘT 02',
          heading: 'Quy hoạch đất đai',
          text: 'Phân vùng sử dụng đất, lập vành đai đệm & cách âm nhà dân quanh sân bay.',
          icon: 'shield',
          accent: 'green'
        },
        {
          label: 'TRỤ CỘT 03',
          heading: 'Khai thác giảm ồn',
          text: 'Tối ưu đường bay, áp dụng hạ cánh liên tục (CDO) và giảm nổ máy chờ.',
          icon: 'plane',
          accent: 'amber'
        },
        {
          label: 'TRỤ CỘT 04 (SAU CÙNG)',
          heading: 'Hạn chế khai thác',
          text: 'Cấm bay đêm hoặc cắt trần chuyến — CHỈ áp dụng sau khi đánh giá 3 trụ cột trên.',
          icon: 'lock',
          accent: 'red'
        }
      ],
      table: null,
      citation: 'ICAO Doc 9829 — Guidance on the Balanced Approach to Aircraft Noise Management',
      citations: [
        { text: 'ICAO Balanced Approach (Doc 9829)', type: 'INTL', url: 'https://www.icao.int/' }
      ],
      cameraLabel: 'Trong Buồng lái Airbus A320 (Overhead Panel & 6 màn hình)',
      speakerNotes: [
        '- **Mở đầu Mục 5 (Cơ phó 2):** Cảm ơn Cơ phó Thiện Dũng — từ buồng lái Airbus A320, chúng ta bước vào hệ thống giải pháp **Balanced Approach** của ICAO.',
        '- **Điểm mấu chốt:** **Trụ cột 04 (Hạn chế khai thác / Cắt chuyến)** chỉ được dùng làm biện pháp cuối cùng sau khi chứng minh 3 trụ cột đầu không đủ hiệu quả.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 17,
      presenterIndex: 2,
      badge: 'MỤC 5 · GIẢM THIỂU TIẾNG ỒN · CƠ PHÓ HOÀNG KIM ĐỨC THẮNG',
      layout: 'two-col',
      title: '5.2. Biện pháp Kỹ thuật: Động cơ, Khí động & Hạ tầng',
      subtitle: 'Triệt tiêu tiếng ồn ngay tại nguồn phát sinh trên tàu bay và tại khu bay mặt đất.',
      heroStat: null,
      blocks: [
        {
          label: 'CÔNG NGHỆ TRÊN TÀU BAY',
          heading: 'Động cơ High-Bypass & Ống xả Chevron',
          items: [
            '**High-Bypass Turbofan:** Tăng lưu lượng khí lạnh bao quanh, giảm mạnh vận tốc luồng phụt gây gầm.',
            '**Ống xả răng cưa (Chevron):** Hòa trộn dòng khí nóng – lạnh êm hơn, giảm nhiễu âm tần số thấp.',
            '**Cách âm & Khí động:** Vật liệu lót tiêu âm vỏ động cơ và tối ưu khí động học cánh tà / càng đáp.'
          ],
          icon: 'gear',
          accent: 'cyan'
        },
        {
          label: 'HẠ TẦNG KỸ THUẬT CẢNG HÀNG KHÔNG',
          heading: 'Kiểm soát tại khu thử động cơ (Đ9 TT 52/2022)',
          items: [
            'Xây dựng **tường/vách giảm âm (noise barriers)** bao quanh khu vực thử động cơ độc lập.',
            'Lắp đặt thiết bị tiêu âm tại khu bảo dưỡng, giảm ảnh hưởng tới khu dân cư và nhân viên khu bay.'
          ],
          icon: 'shield',
          accent: 'green'
        }
      ],
      table: null,
      citation: 'Điều 9 Thông tư 52/2022/TT-BGTVT · ICAO Annex 16 Vol I',
      citations: [
        { text: 'Điều 9 Thông tư 52/2022/TT-BGTVT', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: 'Cận cảnh Bảng máy PFD/ND & FCU Buồng lái',
      speakerNotes: [
        '- **Cải tiến động cơ:** Động cơ **High-Bypass Turbofan** kết hợp răng cưa **Chevron** (như trên Boeing 787 / 737 MAX, A320neo) giúp giảm rõ rệt tiếng gầm khi cất cánh.',
        '- **Hạ tầng mặt đất:** **Điều 9 TT 52/2022** bắt buộc khu thử động cơ độc lập của cảng hàng không phải có biện pháp giảm âm.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 18,
      presenterIndex: 2,
      badge: 'MỤC 5 · GIẢM THIỂU TIẾNG ỒN · CƠ PHÓ HOÀNG KIM ĐỨC THẮNG',
      layout: 'two-col',
      title: '5.3. Biện pháp Khai thác Bay (CDO) & Quy hoạch Đô thị',
      subtitle: 'Phối hợp giữa Phi công – Kiểm soát không lưu (VATM) – Cảng Hàng không – Chính quyền địa phương.',
      heroStat: null,
      blocks: [
        {
          label: 'KHAI THÁC BAY GIẢM ỒN (NADP & CDO)',
          heading: 'Điều hành bay thông minh',
          items: [
            '**Tiếp cận giảm dần liên tục (CDO):** Tàu bay lướt xuống ở lực đẩy thấp thay vì hạ bậc thang phải tăng ga nhiều lần.',
            '**NADP 1 / NADP 2:** Quy trình cất cánh giảm ồn bảo vệ dân cư sát đầu đường băng hoặc vùng xa.',
            'Tối ưu giờ khởi hành (CDM) để rút ngắn thời gian nổ máy chờ trên đường lăn.'
          ],
          icon: 'plane',
          accent: 'cyan'
        },
        {
          label: 'QUY HOẠCH VÙNG ĐỆM ĐÔ THỊ',
          heading: 'Quản lý sử dụng đất quanh sân bay',
          items: [
            'Áp dụng **bản đồ tiếng ồn** để hạn chế cấp phép nhà ở, trường học, bệnh viện trong vùng đẳng âm cao.',
            'Hỗ trợ **cách âm cửa kính**, chuyển đổi mục đích đất sang thương mại/công nghiệp ít nhạy cảm ồn.'
          ],
          icon: 'book',
          accent: 'amber'
        }
      ],
      table: null,
      citation: 'Điều 6 & 8 TT 52/2022/TT-BGTVT · ICAO Doc 9829 (Balanced Approach)',
      citations: [
        { text: 'ICAO Doc 9829 (Operational & Land-Use)', type: 'INTL', url: 'https://www.icao.int/' }
      ],
      cameraLabel: 'Góc nhìn qua Kính lái HUD Buồng lái',
      speakerNotes: [
        '- **Hiệu quả kép của CDO:** Vừa giảm **tiếng ồn** dưới mặt đất vừa tiết kiệm nhiên liệu và giảm khí thải CO₂.',
        '- **Quy hoạch đất đai:** Đây là giải pháp căn cơ nhất — không để khu dân cư mọc sát hàng rào sân bay mới đi xử lý hậu quả.'
      ].join('\n'),
      transitionCue: null
    },

    /* ============== MỤC 6: CÁC VÍ DỤ THỰC TẾ VỀ VỤ KIỆN (S19–S22) ============== */
    {
      id: 19,
      presenterIndex: 2,
      badge: 'MỤC 6 · ÁN LỆ THỰC TẾ · CƠ PHÓ HOÀNG KIM ĐỨC THẮNG',
      layout: 'case-split',
      title: '6.1. Vụ kiện Heathrow (1): Hatton v. UK — Chamber 2001',
      subtitle: '8 cư dân quanh sân bay Heathrow (London) kiện cơ chế hạn ngạch bay đêm 1993 — Vụ số 36022/97 tại ECHR.',
      heroStat: null,
      image: 'assets/case-heathrow.png',
      imageCaption: 'Sân bay Heathrow (London) · Minh họa biên tập nội bộ (AI-generated editorial asset)',
      blocks: [
        {
          label: 'BỐI CẢNH & LẬP LUẬN NGUYÊN ĐƠN',
          heading: 'Hạn ngạch bay đêm 1993 & Mất ngủ',
          items: [
            'Cơ chế hạn ngạch bay đêm (04h30–06h00 sáng) gây rối loạn giấc ngủ nghiêm trọng.',
            'Kiện Chính phủ Anh vi phạm **Điều 8 ECHR** (quyền riêng tư, gia đình, nơi ở) và **Điều 13** (quyền khiếu kiện hiệu quả).'
          ],
          icon: 'court',
          accent: 'amber'
        },
        {
          label: 'PHÁN QUYẾT CHAMBER (02/10/2001)',
          heading: 'Sơ thẩm ECHR tuyên Anh thua kiện',
          items: [
            'Vi phạm **Điều 8 (5–2)**: Chính phủ Anh chưa cân bằng công bằng giữa lợi ích kinh tế và quyền con người.',
            'Vi phạm **Điều 13 (6–1)**: Tòa án nội địa Anh thời điểm đó chỉ xét tính hợp pháp thủ tục, không xét tính tương xứng.'
          ],
          icon: 'scale',
          accent: 'red'
        }
      ],
      table: null,
      citation: 'ECHR — Hatton and Others v. United Kingdom (App. no. 36022/97, Chamber 02/10/2001)',
      citations: [
        { text: 'ECHR HUDOC (Hatton v. UK, 36022/97)', type: 'INTL', url: 'https://hudoc.echr.coe.int/' }
      ],
      cameraLabel: 'Trong Buồng lái A320 — Án lệ Heathrow (Sơ thẩm 2001)',
      speakerNotes: [
        '- **Mở đầu Mục 6:** Chuyển sang các **vụ kiện thực tế nổi tiếng** (đính chính hoàn toàn vụ Heathrow 2023 không có thật trong tài liệu cũ).',
        '- **Vụ kiện số 36022/97:** Bà Ruth Hatton cùng 7 cư dân quanh Heathrow kiện chính sách bay đêm từ năm 1993.',
        '- **Phán quyết Chamber 02/10/2001:** Tuyên Anh vi phạm cả **Điều 8** (5–2) và **Điều 13** (6–1) Công ước Nhân quyền Châu Âu.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 20,
      presenterIndex: 2,
      badge: 'MỤC 6 · ÁN LỆ THỰC TẾ · CƠ PHÓ HOÀNG KIM ĐỨC THẮNG',
      layout: 'two-col',
      title: '6.2. Vụ kiện Heathrow (2): Grand Chamber 2003 (Chung thẩm)',
      subtitle: 'Chính phủ Anh kháng cáo lên Đại Phẩm tòng ECHR — Phán quyết chung thẩm ngày 08/07/2003 định hình án lệ quốc tế.',
      heroStat: null,
      blocks: [
        {
          label: 'ĐẢO NGƯỢC ĐIỀU 8 (12–5)',
          heading: 'Không vi phạm Điều 8 ECHR',
          items: [
            'Công nhận Nhà nước có **khoảng trống đánh giá rộng (margin of appreciation)** trong hoạch định chính sách kinh tế vĩ mô.',
            'Chính phủ Anh đã thực hiện nghiên cứu, tham vấn công chúng và áp dụng hạn mức tiếng ồn (*quota count*) hợp lý.'
          ],
          icon: 'scale',
          accent: 'cyan'
        },
        {
          label: 'GIỮ NGUYÊN ĐIỀU 13 (16–1)',
          heading: 'Vi phạm Điều 13 & Giá trị học thuật',
          items: [
            'Vẫn tuyên Anh **vi phạm Điều 13** vì thủ tục rà soát tư pháp nội địa quá hẹp, không bảo vệ quyền khiếu kiện của dân.',
            '**Bài học:** Tiếng ồn sân bay chính thức được đặt trong khuôn khổ nhân quyền & minh bạch chính sách.'
          ],
          icon: 'court',
          accent: 'amber'
        }
      ],
      table: null,
      citation: 'ECHR Grand Chamber — Hatton and Others v. United Kingdom (08/07/2003)',
      citations: [
        { text: 'ECHR HUDOC (Grand Chamber 08/07/2003)', type: 'INTL', url: 'https://hudoc.echr.coe.int/' }
      ],
      cameraLabel: 'Kính lái HUD Buồng lái — Cân bằng Lợi ích',
      speakerNotes: [
        '- **Bước ngoặt 08/07/2003:** Đại Phẩm tòng ECHR lật lại phần Điều 8 (12–5) nhờ học thuyết *margin of appreciation*, nhưng giữ nguyên kết luận vi phạm Điều 13 (16–1).',
        '- **Ý nghĩa cốt lõi:** Nhà nước được phép cân bằng lợi ích kinh tế hàng không, miễn là quy trình đánh giá minh bạch và người dân có kênh tư pháp hữu hiệu.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 21,
      presenterIndex: 2,
      badge: 'MỤC 6 · ÁN LỆ THỰC TẾ · CƠ PHÓ HOÀNG KIM ĐỨC THẮNG',
      layout: 'timeline',
      title: '6.3. Vụ kiện Sân bay Schiphol (Hà Lan & EU, 2023–2025)',
      subtitle: 'Các vụ việc độc lập cho thấy xung đột giữa quyền cư dân (Điều 8 ECHR) và trình tự Balanced Approach (EU 598/2014).',
      heroStat: null,
      image: 'assets/case-schiphol.png',
      imageCaption: 'Sân bay Schiphol (Hà Lan) · Minh họa biên tập nội bộ (AI-generated editorial asset)',
      blocks: [
        {
          label: '04/2023 · TÒA BẮC HÀ LAN',
          heading: 'Tạm chặn cắt trần 500k → 460k chuyến',
          text: 'Rechtbank Noord-Holland chặn kế hoạch thí điểm vì bỏ qua Balanced Approach (07/2023 Phúc thẩm đảo ngược).',
          icon: 'scale',
          accent: 'amber'
        },
        {
          label: '03/2024 · TÒA QUẬN THE HAGUE',
          heading: 'Vụ án riêng RBV: Quyền cư dân',
          text: 'Tuyên Nhà nước Hà Lan vi phạm Điều 8 ECHR vì nhiều năm chưa bảo vệ đủ cư dân khỏi tiếng ồn kéo dài.',
          icon: 'shield',
          accent: 'red'
        },
        {
          label: '07/2024 · TÒA TỐI CAO (HOGE RAAD)',
          heading: 'Phán quyết 12/07/2024 (EU 598/2014)',
          text: 'Hủy án phúc thẩm 2023: Khẳng định cắt trần chuyến bắt buộc phải đi qua thủ tục Balanced Approach.',
          icon: 'court',
          accent: 'cyan'
        },
        {
          label: '03/2025 · ỦY BAN CHÂU ÂU (EC)',
          heading: 'Quyết định 05/03/2025 đánh giá kế hoạch mới',
          text: 'Rà soát mục tiêu 478.000 chuyến/năm, yêu cầu bổ sung kiểm soát hàng không tư nhân & tối ưu quy trình bay.',
          icon: 'plane',
          accent: 'green'
        }
      ],
      table: null,
      citation: 'Rechtbank Noord-Holland (04/2023) · Den Haag (03/2024) · Hoge Raad (07/2024) · EC (03/2025)',
      citations: [
        { text: 'Rechtspraak.nl (Tòa HL)', type: 'INTL', url: 'https://www.rechtspraak.nl/' },
        { text: 'Hoge Raad (12/07/2024)', type: 'INTL', url: 'https://www.hogeraad.nl/' },
        { text: 'European Commission (05/03/2025)', type: 'INTL', url: 'https://transport.ec.europa.eu/' }
      ],
      cameraLabel: 'Trong Buồng lái A320 — Án lệ Schiphol (2023–2025)',
      speakerNotes: [
        '- **Tách bạch 2 tuyến kiện tụng:** (1) Tuyến hãng bay/IATA kiện Chính phủ vì cắt trần `500.000 → 460.000` bỏ qua Balanced Approach (`04/2023` → `07/2024 Hoge Raad` → `03/2025 EC`).',
        '- **Tuyến (2) — Vụ án RBV của cư dân (`03/2024`):** Tòa The Hague tuyên Hà Lan vi phạm Điều 8 ECHR vì để dân chịu tiếng ồn kéo dài.',
        '- **Bài học vàng:** Bảo vệ người dân là bắt buộc, nhưng biện pháp hạn chế khai thác phải tuân thủ đúng trình tự quốc tế.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 22,
      presenterIndex: 2,
      badge: 'MỤC 6 · THỰC TIỄN VIỆT NAM · CƠ PHÓ HOÀNG KIM ĐỨC THẮNG',
      layout: 'two-col',
      title: '6.4. Thực tiễn tại Việt Nam & Bài học Áp dụng',
      subtitle: 'Từ kiến nghị cử tri quanh sân bay Nội Bài, áp lực Tân Sơn Nhất đến bài toán quy hoạch Long Thành.',
      heroStat: null,
      blocks: [
        {
          label: 'NỘI BÀI & TÂN SƠN NHẤT',
          heading: 'Áp lực đô thị hóa sát vùng phễu bay',
          items: [
            'Cử tri khu vực lân cận **Sân bay Nội Bài** nhiều lần kiến nghị giải pháp giảm ồn ban đêm & tiếng thử động cơ.',
            '**Tân Sơn Nhất** nằm lọt giữa lòng đô thị mật độ cao — khó mở rộng vùng đệm, đòi hỏi tối ưu bay CDO & đội tàu bay Chapter 14.'
          ],
          icon: 'shield',
          accent: 'amber'
        },
        {
          label: 'CẢNG HKQT LONG THÀNH & TƯƠNG LAI',
          heading: 'Phòng ngừa xung đột pháp lý từ sớm',
          items: [
            'Thực thi nghiêm **Bản đồ tiếng ồn (Doc 9911)** & **QCVN 26:2025** trước khi đô thị hóa bùng nổ quanh sân bay mới.',
            'Hài hòa quy hoạch sử dụng đất ngay từ đầu để tránh lặp lại bài học tranh chấp như Heathrow và Schiphol.'
          ],
          icon: 'leaf',
          accent: 'green'
        }
      ],
      table: null,
      citation: 'Điều 8, 9 TT 52/2022/TT-BGTVT · QCVN 26:2025/BNNMT · Tài liệu thực tiễn Cục HKVN',
      citations: [
        { text: 'TT 52/2022 & QCVN 26:2025', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: 'Vươn ra khỏi Kính lái lên Bầu trời Bình minh Xanh',
      speakerNotes: [
        '- **Liên hệ Việt Nam:** Cử tri quanh **Nội Bài** từng phản ánh tiếng ồn tàu bay; **Tân Sơn Nhất** chịu áp lực đô thị bám sát hàng rào sân bay.',
        '- **Cơ hội ở Long Thành:** Áp dụng triệt để bản đồ tiếng ồn và quy hoạch vùng đệm từ sớm theo QCVN 26:2025/BNNMT sẽ giúp phát triển bền vững không vướng kiện tụng.'
      ].join('\n'),
      transitionCue: null
    },

    /* ======================== SLIDE 23 — TỔNG KẾT & CORSIA ==================== */
    {
      id: 23,
      presenterIndex: 2,
      badge: 'TỔNG KẾT · CƠ PHÓ HOÀNG KIM ĐỨC THẮNG',
      layout: 'summary-3',
      title: 'Tổng kết 6 Chuyên đề & Lộ trình Hàng không Xanh',
      subtitle: 'Liên kết kiểm soát tiếng ồn (Annex 16 Vol I) với cam kết trung hòa các-bon CORSIA (VN tham gia 01/01/2026).',
      heroStat: null,
      blocks: [
        {
          label: 'MỤC 1 & 2 · PHÁP LÝ & ĐO ỒN',
          heading: 'Hành lang & Quan trắc 2026',
          text: 'Luật 130/2025 (Đ9), TT 52/2022, QĐ 554/QĐ-CHK, Doc 9911 & QCVN 26:2025/BNNMT (55/50/45 dBA).',
          icon: 'book',
          accent: 'cyan'
        },
        {
          label: 'MỤC 3 & 4 · CHUẨN & CHẾ TÀI',
          heading: 'Phân loại & Răn đe song song',
          text: 'Annex 16 Vol I (Ch.3/4/14 EPNdB, Ch.8, Ch.10), NĐ 162/2018 (Đ14–15) & Đ22 NĐ 45/2022 (tới 320tr).',
          icon: 'court',
          accent: 'amber'
        },
        {
          label: 'MỤC 5 & 6 · CÂN BẰNG & XANH',
          heading: 'Balanced Approach & CORSIA',
          text: 'Doc 9829, công nghệ High-Bypass/CDO, bài học Hatton & Schiphol, gắn kết CORSIA 01/01/2026 & SAF.',
          icon: 'leaf',
          accent: 'green'
        }
      ],
      table: null,
      citation: 'Cảm ơn Thầy/Cô và các bạn đã lắng nghe · Chuyển sang Minigame Slot Machine (Slide 24)!',
      citations: [
        { text: 'ICAO CORSIA (Vol IV)', type: 'INTL', url: 'https://www.icao.int/' },
        { text: 'Luật HKDDVN 130/2025/QH15', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: 'Bay lùi Toàn cảnh trên Tầng mây',
      speakerNotes: [
        '- **Chốt 6 chuyên đề:** Từ Luật trách nhiệm → Đo & Bản đồ → Tiêu chuẩn từng loại tàu bay → Xử phạt → Giảm thiểu → Án lệ thực tế.',
        '- **Tầm nhìn xanh 2026:** Song song giảm tiếng ồn, Việt Nam đã tham gia giai đoạn tự nguyện **CORSIA** từ **01/01/2026** hướng tới mục tiêu phát thải ròng bằng 0.',
        '- **Lời cảm ơn:** Xin cảm ơn Thầy/Cô và cả lớp đã chú ý lắng nghe!'
      ].join('\n'),
      transitionCue:
        'Chuyển sang Slide 24 (Tổ bay điều phối Minigame): "Ngay bây giờ, Tổ bay xin mời cả lớp trở lại buồng lái Airbus A320 tham gia trò chơi Slot Machine với 5 câu hỏi ôn tập bao phủ trọn 6 chuyên đề vừa trình bày!"'
    },

    /* ======================== SLIDE 24 — SLOT MACHINE COCKPIT QUIZ ======================== */
    {
      id: 24,
      presenterIndex: -1,
      badge: 'MINIGAME ÔN TẬP · TỔ BAY (CƠ TRƯỞNG & 2 CƠ PHÓ)',
      layout: 'slot-machine',
      title: 'Slot Machine Ôn tập Luật Hàng không',
      subtitle: 'Gạt cần chọn ngẫu nhiên sinh viên (HỌ · TÊN ĐỆM · TÊN) — 5 câu hỏi bao phủ đủ 6 chuyên đề.',
      heroStat: null,
      blocks: [],
      table: null,
      citation: 'Nhấn Enter hoặc gạt cần để quay · Click phương án A/B/C/D để chấm · Phím R cài đặt',
      cameraLabel: 'Buồng lái Airbus A320 · 4 ô kính vòm & Slot Machine',
      speakerNotes: [
        '- **Cơ trưởng Phúc Anh:** Bấm **Enter** hoặc gạt cần quay 3 cuộn (rung màn hình 3 nhịp) và đọc câu hỏi.',
        '- **Cơ phó Thiện Dũng:** Nếu sinh viên vắng mặt, cần gạt tự động sẵn sàng — chỉ cần gạt quay bạn khác (tự loại bạn đã trúng).',
        '- **Cơ phó Đức Thắng:** Click vào phương án **A / B / C / D** (sai đỏ, đúng xanh) và chốt căn cứ pháp lý.'
      ].join('\n'),
      transitionCue: null
    }
  ];

  AeroDeck.REFERENCES = [
    {
      category: 'Văn bản Pháp luật Việt Nam',
      badge: 'VN',
      items: [
        { title: 'Luật Hàng không dân dụng Việt Nam số 130/2025/QH15 (Điều 7, Điều 9 — thông qua 10/12/2025, hiệu lực 01/07/2026)', url: 'https://vanban.chinhphu.vn/' },
        { title: 'Luật Bảo vệ môi trường số 72/2020/QH14 (Khoản 4 Điều 6) & Nghị định 08/2022/NĐ-CP (sửa đổi NĐ 05/2025/NĐ-CP)', url: 'https://vanban.chinhphu.vn/' },
        { title: 'Nghị định 05/2021/NĐ-CP (Khoản 14 Điều 6 về bản đồ tiếng ồn cảng hàng không)', url: 'https://vanban.chinhphu.vn/' },
        { title: 'Thông tư 52/2022/TT-BGTVT (Điều 3, 6, 8, 9) & Thông tư 01/2011/TT-BGTVT (Điều 4.033 & Phần 21 QCATHK)', url: 'https://vanban.chinhphu.vn/' },
        { title: 'Thông tư 01/2025/TT-BNNMT ban hành QCVN 26:2025/BNNMT (chuyển tiếp đến 31/12/2026, bắt buộc 01/01/2027) & QCVN 24:2016/BYT', url: 'https://vanban.chinhphu.vn/' },
        { title: 'Quyết định 554/QĐ-CHK (15/03/2019) — Sổ tay hướng dẫn quan trắc và đánh giá tiếng ồn tàu bay', url: 'https://vanban.chinhphu.vn/' },
        { title: 'Nghị định 162/2018/NĐ-CP (Điều 3, 14, 15; sửa đổi NĐ 123/2021, NĐ 17/2026) & Nghị định 45/2022/NĐ-CP (Điều 6, Điều 22)', url: 'https://vanban.chinhphu.vn/' }
      ]
    },
    {
      category: 'Tiêu chuẩn Quốc tế (ICAO & WHO)',
      badge: 'INTL',
      items: [
        { title: 'Công ước Chicago 1944 (Điều 37, 38) & ICAO Annex 16 Volumes I–IV (Ch. 3, 4, 6, 8, 10, 11, 12, 14 & CORSIA)', url: 'https://www.icao.int/' },
        { title: 'ICAO Doc 9829 (Balanced Approach) & ICAO Doc 9911 (Recommended Method for Computing Noise Contours)', url: 'https://www.icao.int/' },
        { title: 'WHO Environmental Noise Guidelines for the European Region (2018 — Ngưỡng 45 dB Lden / 40 dB Lnight)', url: 'https://www.who.int/' }
      ]
    },
    {
      category: 'Án lệ Quốc tế (ECHR, Hà Lan & Ủy ban Châu Âu)',
      badge: 'INTL',
      items: [
        { title: 'Hatton and Others v. United Kingdom (App. no. 36022/97) — Chamber (02/10/2001) & Grand Chamber (08/07/2003)', url: 'https://hudoc.echr.coe.int/' },
        { title: 'Tranh chấp Sân bay Schiphol: Tòa Bắc Hà Lan (04/2023) & Tòa Quận The Hague — vụ RBV (03/2024)', url: 'https://www.rechtspraak.nl/' },
        { title: 'Phán quyết Tòa án Tối cao Hà Lan — Hoge Raad (12/07/2024) về thủ tục Balanced Approach (EU Reg 598/2014)', url: 'https://www.hogeraad.nl/' },
        { title: 'Quyết định Ủy ban Châu Âu — European Commission (05/03/2025) về Kế hoạch hành động giảm ồn Schiphol', url: 'https://transport.ec.europa.eu/' }
      ]
    }
  ];
})(window);
