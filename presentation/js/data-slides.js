/* ==========================================================================
   data-slides.js — 24 Slides Tinh gọn, Dễ đọc Trên Máy chiếu (Rà soát 28/11/2026)
   - Nội dung hiển thị cô đọng (8–16 từ/ý), cỡ chữ lớn, ngắt dòng tự nhiên
   - Lập luận pháp lý đầy đủ chi tiết nằm trong speakerNotes & file Word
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
      sectionTitle: 'Mục 1–2 · Cơ sở Pháp lý, Trách nhiệm & Bản đồ Đo ồn'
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
      sectionTitle: 'Mục 3–4 · Tiêu chuẩn Tàu bay, Xử phạt & Bồi thường'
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
      sectionTitle: 'Mục 5–6 · Giảm thiểu, Án lệ Quốc tế & Thực tiễn VN'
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
      subtitle: 'Pháp luật Quốc tế, Pháp luật Việt Nam (28/11/2026) & Án lệ Thực tiễn',
      heroStat: null,
      blocks: [],
      table: null,
      citation: 'Luật HKDDVN 130/2025/QH15 · TT 52/2022/TT-BGTVT · QCVN 26:2025/BNNMT · ICAO Annex 16 Vol I',
      citations: [
        { text: 'Luật HKDDVN 130/2025/QH15', type: 'VN', url: 'https://vanban.chinhphu.vn/' },
        { text: 'ICAO Annex 16 Vol I', type: 'INTL', url: 'https://www.icao.int/' }
      ],
      cameraLabel: 'Giới thiệu đề tài',
      speakerNotes: [
        '- **Lời chào:** Kính chào Thầy/Cô và các bạn sinh viên Kỹ thuật Hàng không (HUST) — Tổ bay gồm **Cơ trưởng Nguyễn Phúc Anh**, **Cơ phó 1 Nguyễn Thiện Dũng** và **Cơ phó 2 Hoàng Kim Đức Thắng**.',
        '- **Phạm vi chuyên sâu:** Bài tập trung vào **Vấn đề Ô nhiễm Tiếng ồn trong Hoạt động Hàng không** (không lan man sang bài toán khí thải nhà kính).',
        '- **Mốc hiệu lực:** Rà soát hiệu lực pháp luật tính đến **28/11/2026**.'
      ].join('\n'),
      transitionCue: null
    },

    /* ======================== SLIDE 02 — NỘI DUNG CHÍNH ==================== */
    {
      id: 2,
      presenterIndex: 0,
      badge: 'NỘI DUNG CHÍNH',
      layout: 'toc',
      title: 'Nội dung chính',
      subtitle: null,
      heroStat: null,
      tocItems: [
        {
          num: '01',
          targetSlide: 3,
          title: 'Cơ sở Pháp lý & Trách nhiệm Chủ thể',
          desc: 'Chicago 1944, Luật 130/2025 (Đ9), Luật BVMT 2020, NĐ 05/2021 & TT 52/2022.',
          accent: 'cyan'
        },
        {
          num: '02',
          targetSlide: 7,
          title: 'Đo lường, Quan trắc & Bản đồ Tiếng ồn',
          desc: 'EPNdB vs dBA/Lden, WHO 2018, QĐ 554/QĐ-CHK, Doc 9911 & QCVN 26:2025.',
          accent: 'cyan'
        },
        {
          num: '03',
          targetSlide: 10,
          title: 'Tiêu chuẩn Tiếng ồn đối với Tàu bay',
          desc: 'Annex 16 Vol I (Ch. 3/4/14, cánh quạt, trực thăng) & Giấy chứng nhận ồn.',
          accent: 'amber'
        },
        {
          num: '04',
          targetSlide: 13,
          title: 'Trách nhiệm Pháp lý, Xử phạt & Bồi thường',
          desc: 'NĐ 162/2018 (Đ14–15), Đ22 NĐ 45/2022, không phạt trùng & BLDS/Rome 1952.',
          accent: 'red'
        },
        {
          num: '05',
          targetSlide: 16,
          title: 'Các Biện pháp Giảm thiểu Tiếng ồn',
          desc: 'Balanced Approach 4 trụ cột (Doc 9829), động cơ êm, bay CDO & vùng đệm.',
          accent: 'green'
        },
        {
          num: '06',
          targetSlide: 19,
          title: 'Án lệ Quốc tế & Thực tiễn Việt Nam',
          desc: 'Hatton v. UK (2001/2003), Schiphol (2023–2025) & Nội Bài, TSN, Long Thành.',
          accent: 'amber'
        }
      ],
      blocks: [],
      table: null,
      citation: null,
      cameraLabel: 'Nội dung chính',
      speakerNotes: [
        '- **Mục 1:** Cơ sở pháp lý quốc tế & Việt Nam xác lập trách nhiệm từng chủ thể.',
        '- **Mục 2:** Đo lường tiếng ồn, bản đồ đường đẳng âm và phạm vi QCVN 26:2025/BNNMT.',
        '- **Mục 3:** Kiểm soát tiếng ồn từ thiết kế & Giấy chứng nhận tiếng ồn tàu bay.',
        '- **Mục 4:** Chế tài chuyên ngành vs môi trường, không phạt trùng và bồi thường dân sự.',
        '- **Mục 5–6:** Chiến lược Balanced Approach và các án lệ Heathrow, Schiphol, Việt Nam.'
      ].join('\n'),
      transitionCue: null
    },

    /* ============== MỤC 1: CƠ SỞ PHÁP LÝ & TRÁCH NHIỆM (S03–S06) ============== */
    {
      id: 3,
      presenterIndex: 0,
      badge: 'MỤC 1 · CƠ SỞ PHÁP LÝ & TRÁCH NHIỆM',
      layout: 'grid-2x2',
      title: '1.1. Bản chất Tiếng ồn HK & Nguồn Luật Quốc tế',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'BẢN CHẤT & NGUỒN PHÁT',
          heading: 'Ồn cường độ cao, gián đoạn',
          text: 'Phát sinh từ động cơ phản lực, khung thân khi cất/hạ cánh và thử động cơ sân đỗ — gây rối loạn giấc ngủ & tim mạch.',
          icon: 'sound',
          accent: 'amber'
        },
        {
          label: 'ĐIỀU 37–38 CHICAGO 1944',
          heading: 'Cơ chế chuyển hóa SARPs',
          text: 'SARPs **không tự động** thành luật nội địa; Việt Nam phải nội luật hóa hoặc thông báo sai khác (Đ38).',
          icon: 'book',
          accent: 'cyan'
        },
        {
          label: 'ANNEX 16 · VOLUME I',
          heading: 'Aircraft Noise (Trọng tâm)',
          text: 'Chuẩn chứng nhận tiếng ồn tại nguồn bằng **EPNdB** cho từng loại tàu bay.',
          icon: 'plane',
          accent: 'green'
        },
        {
          label: 'PHÂN BIỆT VOL II–IV',
          heading: 'Tách biệt với khí thải',
          text: 'Vol II–IV điều chỉnh khí thải LTO, CO₂ & CORSIA — nằm ngoài trọng tâm tiếng ồn.',
          icon: 'shield',
          accent: 'cyan'
        }
      ],
      table: null,
      citation: 'Công ước Chicago 1944 (Điều 37, Điều 38) · ICAO Annex 16 Volume I',
      citations: [
        { text: 'ICAO Annex 16 (store.icao.int)', type: 'INTL', url: 'https://store.icao.int/en/annexes/annex-16' }
      ],
      cameraLabel: '1. Nghị định & Điều luật Trách nhiệm',
      speakerNotes: [
        '- **Bản chất:** Ô nhiễm tiếng ồn mang tính cục bộ theo phễu bay và sân đỗ, ảnh hưởng trực tiếp cư dân lân cận.',
        '- **Điều 37 & 38 Chicago 1944:** Thành viên (VN gia nhập 12/04/1980) hợp tác thống nhất SARPs hoặc thông báo sai khác; văn bản quốc nội mới tạo chế tài trực tiếp.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 4,
      presenterIndex: 0,
      badge: 'MỤC 1 · CƠ SỞ PHÁP LÝ & TRÁCH NHIỆM',
      layout: 'two-col',
      title: '1.2. Luật HKDDVN số 130/2025/QH15 (Từ 01/07/2026)',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'ĐIỀU 9 · CĂN CỨ TRỰC TIẾP',
          heading: 'Hạn chế tiếng ồn tàu bay',
          items: [
            'Hoạt động HKDD phải **hạn chế tiếng ồn** từ tàu bay (K1 Đ9).',
            'Tàu bay, động cơ, thiết bị cảng phải đạt **QCVN / chuẩn ICAO** (K2 Đ9).',
            'Vi phạm bị từ chối cấp phép hoặc xử phạt theo nghị định chuyên ngành.'
          ],
          icon: 'book',
          accent: 'amber'
        },
        {
          label: 'PHÂN BIỆT ĐIỀU 7 & DÂN SỰ',
          heading: 'Công nghiệp HK & Bồi thường',
          items: [
            '**Điều 7** chỉ quy định phát triển công nghiệp HK — **không** gán nghĩa vụ tiếng ồn.',
            'Quy định bồi thường thiệt hại người thứ ba mặt đất & **bảo hiểm bắt buộc**.'
          ],
          icon: 'shield',
          accent: 'cyan'
        }
      ],
      table: null,
      citation: 'Luật Hàng không dân dụng Việt Nam 130/2025/QH15 (hiệu lực 01/07/2026)',
      citations: [
        { text: 'Luật HKDDVN 130/2025/QH15', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: '1. Nghị định & Điều luật Trách nhiệm',
      speakerNotes: [
        '- **Lưu ý đính chính:** Tại mốc 28/11/2026, Luật 130/2025/QH15 (thông qua 10/12/2025, hiệu lực 01/07/2026) đã thay thế Luật 2006/2014.',
        '- Phân biệt rõ: **Điều 9** là căn cứ trực tiếp hạn chế tiếng ồn; **Điều 7** nói về nghiên cứu, chế tạo, bảo dưỡng công nghiệp hàng không.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 5,
      presenterIndex: 0,
      badge: 'MỤC 1 · CƠ SỞ PHÁP LÝ & TRÁCH NHIỆM',
      layout: 'two-col',
      title: '1.3. Luật BVMT 2020, NĐ 08/2022–05/2025 & NĐ 05/2021',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'LUẬT BVMT & GIẤY PHÉP MÔI TRƯỜNG',
          heading: 'Kiểm soát nguồn ồn mặt đất',
          items: [
            '**K4 Đ6 Luật BVMT 2020:** Cấm gây tiếng ồn, rung vượt QCVN.',
            '**Đ30 NĐ 08/2022 (sửa NĐ 05/2025):** Chỉ điều chỉnh GPMT với *cơ sở thuộc diện có GPMT* khi đổi nguồn/giới hạn ồn.'
          ],
          icon: 'scale',
          accent: 'cyan'
        },
        {
          label: 'NĐ 05/2021 & BỘ MÁY 2026',
          heading: 'Nghĩa vụ Cảng HK & Thẩm quyền',
          items: [
            '**K14 Đ6 NĐ 05/2021:** Nghĩa vụ gốc buộc Cảng HK lập bản đồ ồn, phối hợp địa phương.',
            '**Bộ Xây dựng** quản lý HKDD; **Bộ NN&MT** ban hành QCVN ồn; **Bộ Y tế** ban hành QCVN lao động.'
          ],
          icon: 'court',
          accent: 'amber'
        }
      ],
      table: null,
      citation: 'Luật BVMT 2020 (K4 Đ6) · NĐ 08/2022–05/2025 · NĐ 05/2021/NĐ-CP (K14 Đ6)',
      citations: [
        { text: 'Luật BVMT 2020 & NĐ 05/2025', type: 'VN', url: 'https://vanban.chinhphu.vn/' },
        { text: 'NĐ 05/2021/NĐ-CP (K14 Đ6)', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: '1. Nghị định & Điều luật Trách nhiệm',
      speakerNotes: [
        '- **Điều kiện GPMT:** Không phải mọi phát sinh tiếng ồn đều làm thủ tục GPMT — chỉ cơ sở thuộc diện cấp GPMT khi thay đổi nguồn hoặc giá trị giới hạn tiếng ồn mới phải điều chỉnh theo điểm c K2 Đ30 NĐ 08/2022 (sửa bởi K12 Đ1 NĐ 05/2025).',
        '- **Phân biệt NĐ 05/2021 vs TT 52/2022:** K14 Đ6 NĐ 05/2021 đặt nghĩa vụ gốc lập & gửi bản đồ; TT 52/2022 hướng dẫn chi tiết kỹ thuật.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 6,
      presenterIndex: 0,
      badge: 'MỤC 1 · CƠ SỞ PHÁP LÝ & TRÁCH NHIỆM',
      layout: 'three-col',
      title: '1.4. Phân định Trách nhiệm (Thông tư 52/2022/TT-BGTVT)',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'ĐIỀU 3 & 6 · HÃNG HÀNG KHÔNG',
          heading: 'Người khai thác tàu bay',
          text: 'Mang **GCN tiếng ồn (Đ3)**; dùng công nghệ giảm ồn & tối ưu giờ khởi hành giảm nổ máy chờ (Đ6).',
          icon: 'plane',
          accent: 'cyan'
        },
        {
          label: 'ĐIỀU 6, 8, 9 · CẢNG HK & CƠ QUAN',
          heading: 'Người khai thác cảng & Cục HKVN',
          text: 'Lập **bản đồ ồn (Đ8)**; lắp **vách giảm âm thử động cơ (Đ9)**. Cục HKVN & Cảng vụ kiểm tra, giám sát.',
          icon: 'shield',
          accent: 'amber'
        },
        {
          label: 'ĐIỀU 6 · ĐIỀU HÀNH BAY',
          heading: 'Doanh nghiệp BĐHĐ bay (VATM)',
          text: 'Trực tiếp tối ưu **đường bay, phương thức bay & quỹ đạo cất – hạ cánh** để giảm ồn xuống khu dân cư.',
          icon: 'gear',
          accent: 'green'
        }
      ],
      table: null,
      citation: 'Thông tư 52/2022/TT-BGTVT (Điều 3, 6, 8, 9 — thay thế TT 53/2012)',
      citations: [
        { text: 'Thông tư 52/2022/TT-BGTVT', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: '1. Nghị định & Điều luật Trách nhiệm',
      speakerNotes: [
        '- **Lưu ý phân vai Điều 6:** Doanh nghiệp bảo đảm hoạt động bay (**VATM**) chịu trách nhiệm tối ưu đường bay & phương thức bay — không gán trách nhiệm này sang hãng hàng không.'
      ].join('\n'),
      transitionCue: null
    },

    /* ============== MỤC 2: ĐO LƯỜNG, QUAN TRẮC & BẢN ĐỒ (S07–S09) ============== */
    {
      id: 7,
      presenterIndex: 0,
      badge: 'MỤC 2 · ĐO LƯỜNG & BẢN ĐỒ TIẾNG ỒN',
      layout: 'big-stat',
      title: '2.1. Chỉ số Đo Tiếng ồn & Khuyến nghị WHO (2018)',
      subtitle: null,
      heroStat: [
        { value: '< 45\u00A0dB', label: 'Khuyến nghị sức khỏe WHO Lden (không phải mức phạt VN)', accent: 'amber' },
        { value: '< 40\u00A0dB', label: 'Khuyến nghị WHO Lnight (bảo vệ giấc ngủ)', accent: 'red' }
      ],
      blocks: [
        {
          heading: 'Không đánh đồng các chỉ số đo',
          text: '**EPNdB** đo chứng nhận 3 điểm (*Lateral, Flyover, Approach*). **dB(A) / LAmax / SEL** đo mức âm & phơi nhiễm sự kiện đơn.',
          icon: 'sound',
          accent: 'cyan'
        },
        {
          heading: 'Lden / Lnight & Giá trị pháp lý WHO',
          text: '**Lden / Lnight** cộng phạt tối (+5\u00A0dB), đêm (+10\u00A0dB). Ngưỡng **WHO 2018** là khuyến nghị y tế, **không** dùng thay chuẩn phạt VPHC.',
          icon: 'clock',
          accent: 'amber'
        }
      ],
      table: null,
      citation: 'ICAO Annex 16 Vol I (EPNdB, LAmax, SEL) · WHO Guidelines (2018)',
      citations: [
        { text: 'ICAO Annex 16 Vol I', type: 'INTL', url: 'https://www.icao.int/' },
        { text: 'WHO Guidelines 2018', type: 'INTL', url: 'https://www.who.int/' }
      ],
      cameraLabel: '2. Phương pháp Đo & Bản đồ Tiếng ồn',
      speakerNotes: [
        '- **Phân biệt 5 chỉ số:** EPNdB (chứng nhận tàu bay), dB(A)/LAmax (độ ồn tức thời/cực đại có trọng số A), SEL (năng lượng 1 chuyến bay qua), Lden & Lnight (trung bình ngày–tối–đêm).',
        '- **Acoustic Simulator:** Bấm nghe thử 3 ngưỡng (Đô thị ~60 dB, Chapter 14 ~85 dB, Cất cánh ~135 dB) ở góc dưới phải.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 8,
      presenterIndex: 0,
      badge: 'MỤC 2 · ĐO LƯỜNG & BẢN ĐỒ TIẾNG ỒN',
      layout: 'two-col',
      title: '2.2. Quan trắc & Bản đồ Tiếng ồn (Đ8 TT 52/2022 & Doc 9911)',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'QĐ 554/QĐ-CHK & ICAO DOC 9911',
          heading: 'Quan trắc & Tính đường đẳng âm',
          items: [
            '**QĐ 554/QĐ-CHK (15/03/2019):** Sổ tay hướng dẫn quan trắc tiếng ồn quanh cảng HK.',
            '**ICAO Doc 9911:** Phương pháp toán học & dữ liệu **ANP** lập đường đẳng âm (*không bắt buộc 1 phần mềm cố định*).'
          ],
          icon: 'gear',
          accent: 'cyan'
        },
        {
          label: 'PHÂN TÍCH ĐIỀU 8 TT 52/2022',
          heading: 'Nghĩa vụ → Hậu quả → Ý nghĩa',
          items: [
            '**Người khai thác cảng** lập bản đồ gửi **Cục HKVN, Cảng vụ & UBND tỉnh**.',
            'Thiếu bản đồ bị phạt **40–60\u00A0triệu** (K6 Đ15 NĐ 162/2018); giúp **giám sát & quy hoạch vùng đệm**.'
          ],
          icon: 'book',
          accent: 'amber'
        }
      ],
      table: null,
      citation: 'Điều 8 TT 52/2022 · K14 Đ6 NĐ 05/2021 · QĐ 554/QĐ-CHK · ICAO Doc 9911',
      citations: [
        { text: 'TT 52/2022 & NĐ 05/2021', type: 'VN', url: 'https://vanban.chinhphu.vn/' },
        { text: 'ICAO Doc 9911', type: 'INTL', url: 'https://www.icao.int/' }
      ],
      cameraLabel: '2. Phương pháp Đo & Bản đồ Tiếng ồn',
      speakerNotes: [
        '- **Phân tích 5 bước Đ8 TT 52/2022:** (1) Quy định lập bản đồ ở cảng liền kề dân cư; (2) Chủ thể là Người khai thác cảng; (3) Thực hiện theo Doc 9911 & QĐ 554; (4) Không làm bị phạt 40–60 tr (K6 Đ15 NĐ 162/2018); (5) Tạo cơ sở quy hoạch đất đai cho UBND tỉnh.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 9,
      presenterIndex: 0,
      badge: 'MỤC 2 · ĐO LƯỜNG & BẢN ĐỒ TIẾNG ỒN',
      layout: 'stat-table',
      title: '2.3. QCVN 26:2025/BNNMT & Phạm vi với Sân bay',
      subtitle: null,
      heroStat: [
        { value: '55 / 50 / 45', unit: 'dBA', label: 'Khu B (Bảng 1/3 — nguồn mặt đất & tham chiếu bản đồ)', accent: 'amber' }
      ],
      blocks: [
        {
          heading: 'Bảng 5 KHÔNG quy định giới hạn tàu bay',
          text: '**Bảng 5** chỉ giới hạn giao thông **Đường bộ & Đường sắt** — mức **55/50/45\u00A0dBA** dùng cho cơ sở mặt đất & vẽ đường đẳng âm tham chiếu (Đ8 TT 52/2022).',
          icon: 'scale',
          accent: 'red'
        },
        {
          heading: 'Chuyển tiếp 2027 & VSLĐ (QCVN 24:2016/BYT)',
          text: 'Cơ sở cũ chuyển tiếp hết **31/12/2026**, bắt buộc từ **01/01/2027**. Nhân viên khu bay áp dụng **QCVN 24:2016/BYT** (≤ 85\u00A0dBA / 8h).',
          icon: 'shield',
          accent: 'green'
        }
      ],
      table: {
        headers: ['Bảng QCVN 26:2025', 'Ngày (06–18h)', 'Tối (18–22h)', 'Đêm (22–06h)'],
        rows: [
          ['Bảng 1: Khu A (Trường, bệnh viện)', '50 dBA', '45 dBA', '40 dBA'],
          ['Bảng 1: Khu B (Nhà ở, dân cư)', '55 dBA', '50 dBA', '45 dBA'],
          ['Bảng 5: Đường bộ (A–C / D–E)', '68 / 73 dBA', '—', '58 / 63 dBA']
        ]
      },
      citation: 'QCVN 26:2025/BNNMT (01-bnnmt-1.pdf) · QCVN 24:2016/BYT',
      citations: [
        { text: 'QCVN 26:2025 PDF gốc', type: 'VN', url: 'https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/5/01-bnnmt-1.pdf' }
      ],
      cameraLabel: '2. Phương pháp Đo & Bản đồ Tiếng ồn',
      speakerNotes: [
        '- **Lưu ý quan trọng khi giảng viên hỏi:** QCVN 26:2025 xếp *Nhà ga hàng không* vào Khu E (`70/65/60 dBA`), còn Bảng 5 chỉ có đường bộ và đường sắt — không lấy Bảng 1/3 Khu B để phạt trực tiếp máy bay đang bay qua.'
      ].join('\n'),
      transitionCue:
        'Chuyển giao sang Cơ phó 1 (Nguyễn Thiện Dũng): "Mời Cơ phó Nguyễn Thiện Dũng trình bày Mục 3 về Tiêu chuẩn tiếng ồn đối với từng loại tàu bay!"'
    },

    /* ============== MỤC 3: TIÊU CHUẨN TIẾNG ỒN ĐỐI VỚI TÀU BAY (S10–S12) ============== */
    {
      id: 10,
      presenterIndex: 1,
      badge: 'MỤC 3 · TIÊU CHUẨN TIẾNG ỒN TÀU BAY',
      layout: 'two-col',
      title: '3.1. Kiểm soát Tại nguồn (Annex 16: Ch. 2 → 14)',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'ĐƠN VỊ ĐO CHUẨN',
          heading: 'EPNdB (Effective Perceived Noise dB)',
          text: 'Đơn vị đo mức tiếng ồn cảm nhận hiệu dụng, dùng chuyên biệt để đánh giá và chứng nhận tiếng ồn máy bay theo tiêu chuẩn **ICAO**.',
          icon: 'sound',
          accent: 'cyan'
        },
        {
          label: 'CHỈ SỐ KHỐI LƯỢNG',
          heading: 'MTOM (Maximum Take-Off Mass)',
          text: 'Khối lượng cất cánh tối đa mà máy bay được phép có khi bắt đầu cất cánh theo giới hạn chứng nhận an toàn & môi trường.',
          icon: 'plane',
          accent: 'amber'
        },
        {
          label: 'PHƯƠNG THỨC ĐO 3 ĐIỂM',
          heading: 'Ngưỡng phụ thuộc MTOM & số động cơ',
          text: 'Giới hạn **EPNdB** cộng gộp tại 3 điểm (*Lateral, Flyover, Approach*) theo **MTOM**, thay vì một mức dBA cứng.',
          icon: 'scale',
          accent: 'amber'
        },
        {
          label: 'LỘ TRÌNH SIẾT CHUẨN',
          heading: 'Lộ trình Chapter 2 → 3 → 4 → 14',
          text: '**Ch. 4** (2006) giảm ≥ 10\u00A0EPNdB so với Ch.3; **Ch. 14** (2017/2020) giảm thêm ≥ 7\u00A0EPNdB (tổng ≥ **17\u00A0EPNdB**).',
          icon: 'shield',
          accent: 'green'
        }
      ],
      table: null,
      citation: 'ICAO Annex 16 Volume I (Chapters 2, 3, 4, 14) · Điều 3 TT 52/2022',
      citations: [
        { text: 'ICAO Annex 16 Vol I', type: 'INTL', url: 'https://store.icao.int/en/annexes/annex-16' }
      ],
      cameraLabel: '3. Tiêu chuẩn Tiếng ồn Từng Loại Máy bay',
      speakerNotes: [
        '- **Giải thích khái niệm mới trên slide:** Làm rõ **EPNdB** (cảm nhận hiệu dụng theo cường độ, tần số và thời lượng) và **MTOM** (khối lượng cất cánh tối đa).',
        '- **Acoustic Simulator:** Bấm nghe khác biệt giữa Chapter 14 và động cơ phản lực cũ khi cất cánh.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 11,
      presenterIndex: 1,
      badge: 'MỤC 3 · TIÊU CHUẨN TIẾNG ỒN TÀU BAY',
      layout: 'stat-table',
      title: '3.2. Phân loại Chuẩn theo Từng Loại Tàu bay',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          heading: 'dB(A) LAmax (Cánh quạt ≤ 8.618\u00A0kg)',
          text: 'Mức âm thanh lớn nhất có áp dụng trọng số A (**A-weighted Maximum Sound Level**) được ghi nhận trong quá trình đo.',
          icon: 'sound',
          accent: 'cyan'
        },
        {
          heading: 'SEL dB(A) (Trực thăng ≤ 3.175\u00A0kg)',
          text: 'Mức phơi nhiễm âm thanh (**Sound Exposure Level**), đánh giá tổng năng lượng tiếng ồn của một sự kiện âm thanh có trọng số A.',
          icon: 'plane',
          accent: 'amber'
        }
      ],
      table: {
        headers: ['Nhóm tàu bay', 'Chương Annex 16', 'Đơn vị & Điểm đo'],
        rows: [
          ['Phản lực cận âm', 'Ch. 2, 3, 4 & 14', 'EPNdB (3 điểm theo MTOM)'],
          ['Cánh quạt > 8.618 kg', 'Ch. 3, 4, 5 & 14', 'EPNdB (3 điểm theo MTOM)'],
          ['Cánh quạt ≤ 8.618 kg', 'Ch. 6 & Ch. 10', 'dB(A) LAmax (1 điểm)'],
          ['Trực thăng (> / ≤ 3.175 kg)', 'Ch. 8 & Ch. 11', 'EPNdB (Ch.8) / SEL dBA (Ch.11)']
        ]
      },
      citation: 'ICAO Annex 16 Vol I (Part II) · Điều 3 TT 52/2022 · Phần 21 VARs',
      citations: [
        { text: 'ICAO Annex 16 Vol I', type: 'INTL', url: 'https://www.icao.int/' }
      ],
      cameraLabel: '3. Tiêu chuẩn Tiếng ồn Từng Loại Máy bay',
      speakerNotes: [
        '- **Lưu ý kỹ thuật:** Phân ngưỡng khối lượng `8.618 kg` và `3.175 kg` nhằm áp dụng phương pháp đo phù hợp; làm rõ 2 đơn vị **dB(A) LAmax** và **SEL dB(A)**.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 12,
      presenterIndex: 1,
      badge: 'MỤC 3 · TIÊU CHUẨN TIẾNG ỒN TÀU BAY',
      layout: 'two-col',
      title: '3.3. Quy định pháp luật Việt Nam về tiêu chuẩn tàu bay',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'CĂN CỨ & TIÊU CHUẨN ÁP DỤNG',
          heading: 'Cơ sở pháp lý & Phụ ước 16',
          items: [
            '**Cơ sở pháp lý:** Luật HKDDVN `130/2025`, **TT 52/2022/TT-BGTVT** & **VARs** (Phần 4 & Phần 21; TT `51/2026/TT-BXD`).',
            '**Tiêu chuẩn áp dụng:** Việt Nam áp dụng trực tiếp giới hạn **Annex 16 – Quyển I** cho mọi tàu bay khai thác tại Việt Nam.'
          ],
          icon: 'book',
          accent: 'cyan'
        },
        {
          label: 'CẤP PHÉP & TRÁCH NHIỆM CẢNG HK',
          heading: 'Giấy chứng nhận & Quan trắc cảng',
          items: [
            '**Thẩm quyền:** **Cục HKVN (CAAV)** cấp hoặc công nhận hiệu lực đồng thời với GCN đủ điều kiện bay.',
            '**Hiệu lực & Cảng HK:** Vô thời hạn nếu không đổi cấu hình tăng ồn; Cảng lập bản đồ & giảm ồn lân cận.'
          ],
          icon: 'shield',
          accent: 'amber'
        }
      ],
      table: null,
      citation: 'Luật HKDDVN 130/2025 · TT 52/2022 · VARs Phần 4 & 21 (TT 51/2026/TT-BXD)',
      citations: [
        { text: 'TT 52/2022 & VARs (TT 51/2026)', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: '3. Tiêu chuẩn Tiếng ồn Từng Loại Máy bay',
      speakerNotes: [
        '- **Nội dung bổ sung:** Việt Nam áp dụng trực tiếp chuẩn Annex 16 Quyển I; Cục HKVN (CAAV) cấp/công nhận GCN tiếng ồn cùng GCN đủ điều kiện bay; lưu ý TT 51/2026/TT-BXD thay thế TT 01/2011 từ 01/07/2026.'
      ].join('\n'),
      transitionCue: null
    },

    /* ============== MỤC 4: TRÁCH NHIỆM PHÁP LÝ, XỬ PHẠT & BỒI THƯỜNG (S13–S15) ============== */
    {
      id: 13,
      presenterIndex: 1,
      badge: 'MỤC 4 · TRÁCH NHIỆM PHÁP LÝ & XỬ PHẠT',
      layout: 'stat-table',
      title: '4.1. Xử phạt Chuyên ngành Hàng không (NĐ 162/2018)',
      subtitle: 'Căn cứ: Khoản 1 Điều 3, Điều 14 & Điều 15 Nghị định 162/2018/NĐ-CP (cập nhật NĐ 17/2026).',
      heroStat: null,
      blocks: [
        {
          label: 'KHẮC PHỤC HẬU QUẢ & NĐ 17/2026',
          heading: 'Biện pháp khắc phục hậu quả liên quan',
          items: [
            'Buộc thực hiện biện pháp **giảm thiểu tiếng ồn** đạt quy chuẩn / giới hạn cho phép.',
            'Buộc chi trả **kinh phí trưng cầu giám định, đo đạc** khi có vi phạm; **NĐ 17/2026** bổ sung thẩm quyền, giữ khung tiền.'
          ],
          icon: 'shield',
          accent: 'cyan'
        }
      ],
      table: {
        headers: ['Hành vi vi phạm (NĐ 162/2018)', 'Cá nhân', 'Tổ chức'],
        rows: [
          ['Vượt giới hạn GCN tiếng ồn (Đ14.1b)', '10–20 triệu', '20–40 triệu'],
          ['Không có GCN tiếng ồn hợp lệ (Đ14.2a)', '20–40 triệu', '40–80 triệu'],
          ['Cảng HK thiếu bản đồ & giải pháp ồn (Đ15.6)', 'Không áp dụng', '40–60 triệu']
        ]
      },
      citation: 'NĐ 162/2018/NĐ-CP (K1 Đ3, Đ14, Đ15) · NĐ 17/2026 (02/VBHN-BXD)',
      citations: [
        { text: 'NĐ 162/2018 & NĐ 17/2026', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: '4. Mức Xử phạt Vi phạm Tiếng ồn HK',
      speakerNotes: [
        '- **Điểm nhấn bảng phạt:** Giải thích rõ cột Cá nhân vs Tổ chức theo K1 Đ3 NĐ 162/2018 (Đ14 là ngoại lệ mức cá nhân nên tổ chức ×2; Đ15 áp dụng sẵn mức tổ chức) kèm biện pháp buộc giảm ồn và chi trả phí đo đạc.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 14,
      presenterIndex: 1,
      badge: 'MỤC 4 · TRÁCH NHIỆM PHÁP LÝ & XỬ PHẠT',
      layout: 'two-col',
      title: '4.2. Xử phạt Tiếng ồn Môi trường (Đ22 NĐ 45/2022)',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'K2 Đ6 & Đ22 NĐ 45/2022/NĐ-CP',
          heading: 'Mức xử phạt chính (đối với cá nhân)',
          items: [
            '`< 02\u00A0dBA`: Cảnh cáo · `2–<5\u00A0dBA`: **1–5\u00A0tr** · `5–<10\u00A0dBA`: **5–20\u00A0tr** · `10–<15\u00A0dBA`: **20–40\u00A0tr**.',
            '`≥ 40\u00A0dBA`: Cá nhân **140–160\u00A0tr** (**Tổ chức `280–320\u00A0tr`** theo K2 Đ6).'
          ],
          icon: 'court',
          accent: 'red'
        },
        {
          label: 'K11–12 Đ22 & PHÂN RANH XLVPHC',
          heading: 'Phạt bổ sung, Khắc phục & Phân ranh',
          items: [
            '**Đình chỉ có thời hạn** (`3–6\u00A0tháng` từ 10–<30 dBA; `6–12\u00A0tháng` từ ≥30 dBA); buộc giảm ồn & trả phí đo đạc.',
            '**Điểm d K1 Đ3 Luật XLVPHC:** Không phạt trùng giữa NĐ 162 (hàng không) và NĐ 45 (mặt đất vượt QCVN).'
          ],
          icon: 'scale',
          accent: 'amber'
        }
      ],
      table: null,
      citation: 'Đ22 (K1–K12) & K2 Đ6 NĐ 45/2022/NĐ-CP · Điểm d K1 Đ3 Luật Xử lý VPHC',
      citations: [
        { text: 'NĐ 45/2022/NĐ-CP (Đ6, Đ22)', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: '4. Mức Xử phạt Vi phạm Tiếng ồn HK',
      speakerNotes: [
        '- **Làm rõ Khoản 11 & 12 Điều 22 NĐ 45/2022:** Đình chỉ hoạt động 03–06 tháng (vượt 10 đến dưới 30 dBA) hoặc 06–12 tháng (vượt từ 30 dBA trở lên), kèm buộc giảm ồn và chi trả phí đo đạc; tuyệt đối không phạt trùng hai nghị định cho cùng một hành vi.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 15,
      presenterIndex: 1,
      badge: 'MỤC 4 · TRÁCH NHIỆM PHÁP LÝ & XỬ PHẠT',
      layout: 'two-col',
      title: '4.3. Bồi thường Dân sự, Rome 1952 & Tình huống',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'DÂN SỰ & CÔNG ƯỚC ROME 1952',
          heading: 'Không tự động bồi thường',
          items: [
            '**Đ1(1) Rome 1952** miễn trừ *bay qua thông thường* hợp pháp; **VN chưa tham gia**.',
            '**Đ584, Đ601 BLDS 2015 & Luật 130/2025:** Phải chứng minh **thiệt hại thực tế & nhân quả**.'
          ],
          icon: 'scale',
          accent: 'cyan'
        },
        {
          label: 'TÌNH HUỐNG MINH HỌA',
          heading: 'Thử động cơ vượt 12\u00A0dBA Khu B',
          items: [
            'Xưởng bảo dưỡng thử động cơ đêm thiếu vách giảm âm (*Đ9 TT 52/2022*).',
            '**Hệ quả:** Phạt tổ chức **40–80\u00A0tr** (K5 Đ22 NĐ 45/2022), **đình chỉ 3–6\u00A0tháng** & trả phí đo đạc.'
          ],
          icon: 'lock',
          accent: 'red'
        }
      ],
      table: null,
      citation: 'Đ584, Đ601 BLDS 2015 · Luật 130/2025 · Công ước Rome 1952 (Đ1.1)',
      citations: [
        { text: 'BLDS 2015 & Luật 130/2025', type: 'VN', url: 'https://vanban.chinhphu.vn/' },
        { text: 'Rome Convention 1952 (Art. 1)', type: 'INTL', url: 'https://www.icao.int/' }
      ],
      cameraLabel: '4. Mức Xử phạt Vi phạm Tiếng ồn HK',
      speakerNotes: [
        '- **Lưu ý Rome 1952:** Chỉ ngoài phạm vi miễn trừ *mere passage* nếu gây thiệt hại vật chất bất thường (như sóng nổ siêu thanh).'
      ].join('\n'),
      transitionCue:
        'Chuyển giao sang Cơ phó 2 (Hoàng Kim Đức Thắng): "Mời Cơ phó Hoàng Kim Đức Thắng trình bày Mục 5 & Mục 6 về Giải pháp và Án lệ!"'
    },

    /* ============== MỤC 5: CÁC BIỆN PHÁP GIẢM THIỂU TIẾNG ỒN (S16–S18) ============== */
    {
      id: 16,
      presenterIndex: 2,
      badge: 'MỤC 5 · BIỆN PHÁP GIẢM THIỂU TIẾNG ỒN',
      layout: 'process-4',
      title: '5.1. Balanced Approach 4 Trụ cột (ICAO Doc 9829)',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'TRỤ CỘT 01',
          heading: 'Giảm tại nguồn',
          text: 'Đội tàu bay chuẩn **Chapter 4 / 14** & tiêu âm (Đ3 TT 52/2022).',
          icon: 'gear',
          accent: 'cyan'
        },
        {
          label: 'TRỤ CỘT 02',
          heading: 'Quy hoạch đất đai',
          text: 'Dùng **bản đồ ồn (Đ8)** giữ vùng đệm & cách âm nhà dân.',
          icon: 'shield',
          accent: 'green'
        },
        {
          label: 'TRỤ CỘT 03',
          heading: 'Khai thác giảm ồn',
          text: '**VATM & Hãng bay** áp dụng bay **CDO / NADP** (Đ6 TT 52/2022).',
          icon: 'plane',
          accent: 'amber'
        },
        {
          label: 'TRỤ CỘT 04 (CUỐI)',
          heading: 'Hạn chế khai thác',
          text: 'Cắt chuyến / cấm bay đêm — **chỉ áp dụng sau cùng**.',
          icon: 'lock',
          accent: 'red'
        }
      ],
      table: null,
      citation: 'ICAO Doc 9829 — Balanced Approach to Aircraft Noise Management',
      citations: [
        { text: 'ICAO Doc 9829', type: 'INTL', url: 'https://www.icao.int/' }
      ],
      cameraLabel: '5. Biện pháp Giảm thiểu Tiếng ồn',
      speakerNotes: [
        '- **Nguyên tắc thứ tự:** Không được cắt giảm chuyến bay ngay ở Trụ cột 4 khi chưa đánh giá hiệu quả chi phí của 3 trụ cột đầu tiên.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 17,
      presenterIndex: 2,
      badge: 'MỤC 5 · BIỆN PHÁP GIẢM THIỂU TIẾNG ỒN',
      layout: 'two-col',
      title: '5.2. Biện pháp Kỹ thuật Tại nguồn & Khu thử Động cơ',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'TRÊN TÀU BAY (Đ3 TT 52/2022)',
          heading: 'High-Bypass & Chevron',
          items: [
            '**High-Bypass:** Luồng khí lạnh làm chậm dòng phụt lõi nóng.',
            '**Chevron & Lót tiêu âm:** Trộn khí êm hơn để đạt chuẩn **Chapter 14**.'
          ],
          icon: 'gear',
          accent: 'cyan'
        },
        {
          label: 'TẠI CẢNG HK (Đ9 TT 52/2022)',
          heading: 'Vách giảm âm thử động cơ',
          items: [
            'Cảng HK phải bố trí khu thử độc lập kèm **vách giảm âm**.',
            'Bảo vệ cư dân lân cận & đạt **QCVN 24:2016/BYT** cho nhân viên.'
          ],
          icon: 'shield',
          accent: 'green'
        }
      ],
      table: null,
      citation: 'Điều 3 & Điều 9 Thông tư 52/2022/TT-BGTVT · ICAO Doc 9829',
      citations: [
        { text: 'Điều 9 Thông tư 52/2022', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: '5. Biện pháp Giảm thiểu Tiếng ồn',
      speakerNotes: [
        '- **Liên kết kỹ thuật – pháp lý:** Giải pháp động cơ là điều kiện kỹ thuật để tàu bay đạt GCN tiếng ồn; vách giảm âm là nghĩa vụ pháp lý bắt buộc của cảng hàng không theo Đ9 TT 52/2022.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 18,
      presenterIndex: 2,
      badge: 'MỤC 5 · BIỆN PHÁP GIẢM THIỂU TIẾNG ỒN',
      layout: 'two-col',
      title: '5.3. Phương thức Khai thác (CDO/NADP) & Quy hoạch Đất',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'VATM & HÃNG BAY (Đ6 TT 52/2022)',
          heading: 'Khai thác bay giảm ồn',
          items: [
            '**VATM** thiết kế quỹ đạo **CDO** (hạ cánh liên tục) & **NADP 1/2** tránh dân cư.',
            '**Hãng bay & Cảng** tối ưu giờ khởi hành, giảm nổ máy chờ.'
          ],
          icon: 'plane',
          accent: 'cyan'
        },
        {
          label: 'UBND & CẢNG HK (Đ8 TT 52/2022)',
          heading: 'Quản lý vùng đệm đô thị',
          items: [
            '**UBND tỉnh** căn cứ **bản đồ tiếng ồn** hạn chế xây nhà ở, trường học vùng lõi.',
            'Phát triển vành đai cây xanh, cách âm công trình hiện hữu.'
          ],
          icon: 'book',
          accent: 'amber'
        }
      ],
      table: null,
      citation: 'Điều 6 & Điều 8 Thông tư 52/2022 · ICAO Doc 9829 (Trụ cột 2 & 3)',
      citations: [
        { text: 'ICAO Doc 9829', type: 'INTL', url: 'https://www.icao.int/' }
      ],
      cameraLabel: '5. Biện pháp Giảm thiểu Tiếng ồn',
      speakerNotes: [
        '- **Phân vai rõ:** VATM thiết kế đường bay/phương thức CDO & NADP; Hãng bay tuân thủ & giảm nổ máy chờ; UBND cấp tỉnh kiểm soát quy hoạch đất quanh cảng.'
      ].join('\n'),
      transitionCue: null
    },

    /* ============== MỤC 6: ÁN LỆ QUỐC TẾ & THỰC TIỄN VIỆT NAM (S19–S22) ============== */
    {
      id: 19,
      presenterIndex: 2,
      badge: 'MỤC 6 · ÁN LỆ QUỐC TẾ & THỰC TIỄN VIỆT NAM',
      layout: 'case-split',
      title: '6.1. Án lệ Hatton v. UK (1): Chamber 02/10/2001',
      subtitle: null,
      heroStat: null,
      image: 'assets/case-heathrow.png',
      blocks: [
        {
          label: 'BỐI CẢNH (ĐƠN SỐ 36022/97)',
          heading: 'Bay đêm Heathrow 1993',
          items: [
            '8 cư dân quanh Heathrow kiện hạn ngạch bay đêm gây mất ngủ nghiêm trọng.',
            'Viện dẫn **Điều 8 ECHR** (nơi ở) và **Điều 13** (quyền khiếu kiện hiệu quả).'
          ],
          icon: 'court',
          accent: 'amber'
        },
        {
          label: 'PHÁN QUYẾT CHAMBER (02/10/2001)',
          heading: 'Sơ thẩm tuyên Anh thua kiện',
          items: [
            '**Vi phạm Đ8 (5–2):** Chưa cân bằng công bằng giữa kinh tế và quyền cư dân.',
            '**Vi phạm Đ13 (6–1):** Tòa Anh không đủ thẩm quyền xét tính tương xứng.'
          ],
          icon: 'scale',
          accent: 'red'
        }
      ],
      table: null,
      citation: 'ECtHR — Hatton and Others v. UK (App. 36022/97, Chamber 02/10/2001)',
      citations: [
        { text: 'ECHR HUDOC (36022/97)', type: 'INTL', url: 'https://hudoc.echr.coe.int/?i=001-61188' }
      ],
      cameraLabel: '6. Các Vụ kiện Thực tế & Liên hệ Việt Nam',
      speakerNotes: [
        '- **Tách giai đoạn:** Chamber 02/10/2001 là cấp sơ thẩm tuyên Anh thua cả Điều 8 (`5–2`) và Điều 13 (`6–1`), trước khi Chính phủ Anh kháng cáo lên Grand Chamber.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 20,
      presenterIndex: 2,
      badge: 'MỤC 6 · ÁN LỆ QUỐC TẾ & THỰC TIỄN VIỆT NAM',
      layout: 'two-col',
      title: '6.2. Án lệ Hatton v. UK (2): Grand Chamber 08/07/2003',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'ĐẢO NGƯỢC ĐIỀU 8 (12–5)',
          heading: 'Không vi phạm Điều 8 ECHR',
          items: [
            'Công nhận Nhà nước có *margin of appreciation* rộng về kinh tế vĩ mô.',
            'Anh đã có nghiên cứu, tham vấn và cơ chế *quota count* hợp lý.'
          ],
          icon: 'scale',
          accent: 'cyan'
        },
        {
          label: 'GIỮ VI PHẠM ĐIỀU 13 (16–1)',
          heading: 'Bảo đảm quyền khiếu kiện',
          items: [
            'Giữ kết luận **vi phạm Đ13** do rà soát tư pháp nội địa quá hẹp.',
            'Đặt chính sách tiếng ồn dưới chuẩn minh bạch & quyền khởi kiện của dân.'
          ],
          icon: 'court',
          accent: 'amber'
        }
      ],
      table: null,
      citation: 'ECtHR Grand Chamber — Hatton and Others v. UK (08/07/2003)',
      citations: [
        { text: 'ECHR HUDOC (001-61188)', type: 'INTL', url: 'https://hudoc.echr.coe.int/?i=001-61188' }
      ],
      cameraLabel: '6. Các Vụ kiện Thực tế & Liên hệ Việt Nam',
      speakerNotes: [
        '- **Kết luận Grand Chamber 08/07/2003:** Không cấm bay đêm tuyệt đối; cho phép cân bằng lợi ích nếu quy trình nghiên cứu–tham vấn minh bạch và dân có kênh khiếu nại hiệu quả.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 21,
      presenterIndex: 2,
      badge: 'MỤC 6 · ÁN LỆ QUỐC TẾ & THỰC TIỄN VIỆT NAM',
      layout: 'timeline',
      title: '6.3. Hai Tuyến Kiện Sân bay Schiphol (2023–2025)',
      subtitle: null,
      heroStat: null,
      image: 'assets/case-schiphol.png',
      blocks: [
        {
          label: 'TUYẾN 1 · RBV (20/03/2024)',
          heading: 'Tòa The Hague: Vi phạm Đ8 ECHR',
          text: 'Dân thắng kiện Nhà nước Hà Lan vì buông lỏng bảo vệ khỏi tiếng ồn kéo dài.',
          icon: 'shield',
          accent: 'red'
        },
        {
          label: 'TUYẾN 2A · BẮC HÀ LAN (04/2023)',
          heading: 'Kiện cắt trần 500k → 460k chuyến',
          text: 'Hãng bay kiện việc cắt chuyến thử nghiệm bỏ qua *Balanced Approach*.',
          icon: 'scale',
          accent: 'amber'
        },
        {
          label: 'TUYẾN 2B · HOGE RAAD (12/07/2024)',
          heading: 'Buộc tuân thủ EU Reg 598/2014',
          text: 'Tòa Tối cao hủy án phúc thẩm: cấm cắt chuyến nếu chưa đủ quy trình Doc 9829.',
          icon: 'court',
          accent: 'cyan'
        },
        {
          label: 'ỦY BAN CHÂU ÂU (05/03/2025)',
          heading: 'Quyết định (EU) 2025/519',
          text: 'Đánh giá lộ trình **478.000** chuyến, yêu cầu kiểm soát thêm bay tư nhân.',
          icon: 'plane',
          accent: 'green'
        }
      ],
      table: null,
      citation: 'Den Haag RBV (20/03/2024) · Hoge Raad (12/07/2024) · EC Decision 2025/519 (05/03/2025)',
      citations: [
        { text: 'Rechtspraak.nl (RBV)', type: 'INTL', url: 'https://www.rechtspraak.nl/' },
        { text: 'Hoge Raad (12/07/2024)', type: 'INTL', url: 'https://www.hogeraad.nl/' },
        { text: 'EU Reg 598/2014', type: 'INTL', url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=celex:32014R0598' }
      ],
      cameraLabel: '6. Các Vụ kiện Thực tế & Liên hệ Việt Nam',
      speakerNotes: [
        '- **Tách bạch 2 vụ năm 2024:** RBV (`20/03/2024`) bảo vệ quyền cư dân theo Đ8 ECHR; Hoge Raad (`12/07/2024`) bảo vệ trình tự Balanced Approach trước lệnh cắt chuyến của Chính phủ.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 22,
      presenterIndex: 2,
      badge: 'MỤC 6 · ÁN LỆ QUỐC TẾ & THỰC TIỄN VIỆT NAM',
      layout: 'two-col',
      title: '6.4. Thực tiễn Việt Nam (Nội Bài, TSN & Long Thành)',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'NỘI BÀI & TÂN SƠN NHẤT',
          heading: 'Áp lực đô thị sát sân bay',
          items: [
            '**Nội Bài:** Cục HKVN & Cảng vụ rà soát, quan trắc định kỳ vùng ảnh hưởng (CHC 11R / xã Nội Bài).',
            '**Tân Sơn Nhất:** Nằm giữa nội đô — ưu tiên bay giảm ồn & tàu bay mới.'
          ],
          icon: 'shield',
          accent: 'amber'
        },
        {
          label: 'CẢNG HKQT LONG THÀNH',
          heading: 'Phòng ngừa từ quy hoạch ĐTM',
          items: [
            'Tích hợp dữ liệu **ANP / ICAO** vào quy hoạch vùng đệm từ giai đoạn ĐTM.',
            'Không suy diễn số đo dB chưa công bố; lấy **Đ8 TT 52/2022** ngăn xây dựng tự phát.'
          ],
          icon: 'leaf',
          accent: 'green'
        }
      ],
      table: null,
      citation: 'Cục HKVN · Điều 8 & 9 Thông tư 52/2022/TT-BGTVT',
      citations: [
        { text: 'Cục HKVN & TT 52/2022', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: '6. Các Vụ kiện Thực tế & Liên hệ Việt Nam',
      speakerNotes: [
        '- **Lưu ý trung thực:** Chỉ trình bày các sự kiện quản lý đã công khai từ Cục HKVN & ĐTM; không tự tạo số liệu dB hay số đơn khiếu nại.'
      ].join('\n'),
      transitionCue: null
    },

    /* ======================== SLIDE 23 — KẾT LUẬN & KIẾN NGHỊ ==================== */
    {
      id: 23,
      presenterIndex: 2,
      badge: 'KẾT LUẬN & KIẾN NGHỊ',
      layout: 'summary-3',
      title: 'Kết luận & Kiến nghị Pháp luật Tiếng ồn HK',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'KHUNG 3 TẦNG',
          heading: 'Nguồn → Bản đồ → Chế tài',
          text: 'Kết hợp **GCN ồn** (Đ9 Luật 130/2025, Đ3 TT 52/2022), **bản đồ Đ8** và **xử phạt phân minh** (NĐ 162 & NĐ 45).',
          icon: 'book',
          accent: 'cyan'
        },
        {
          label: 'KIẾN NGHỊ 01',
          heading: 'Chuẩn hóa QCVN tàu bay',
          text: 'Ban hành ngưỡng quy hoạch đường đẳng âm **Lden / Lnight** đặc thù bổ trợ cho **QCVN 26:2025**.',
          icon: 'scale',
          accent: 'amber'
        },
        {
          label: 'KIẾN NGHỊ 02',
          heading: 'Vùng đệm & Balanced Approach',
          text: 'Công khai bản đồ ồn, siết quy hoạch quanh Long Thành & tuân thủ **Doc 9829**.',
          icon: 'shield',
          accent: 'green'
        }
      ],
      table: null,
      citation: 'Kết thúc phần trình bày · Chuyển sang Minigame Ôn tập (Slide 24)',
      citations: [
        { text: 'Luật HKDDVN 130/2025 (Đ9)', type: 'VN', url: 'https://vanban.chinhphu.vn/' },
        { text: 'QCVN 26:2025/BNNMT', type: 'VN', url: 'https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/5/01-bnnmt-1.pdf' }
      ],
      cameraLabel: 'Kết luận & Kiến nghị',
      speakerNotes: [
        '- **Chốt bài:** Xin cảm ơn Thầy/Cô và cả lớp đã lắng nghe! Mời cả lớp tham gia 5 câu hỏi ôn tập ở Slide 24.'
      ].join('\n'),
      transitionCue:
        'Chuyển sang Slide 24: "Mời cả lớp vào buồng lái A320 tham gia 5 câu hỏi ôn tập nhanh cùng Slot Machine!"'
    },

    /* ======================== SLIDE 24 — SLOT MACHINE COCKPIT QUIZ ======================== */
    {
      id: 24,
      presenterIndex: -1,
      badge: 'MINIGAME ÔN TẬP · TỔ BAY',
      layout: 'slot-machine',
      title: 'Slot Machine Ôn tập Pháp lý Tiếng ồn HK',
      subtitle: 'Gạt cần chọn ngẫu nhiên sinh viên — Ôn tập 5 câu hỏi trọng tâm.',
      heroStat: null,
      blocks: [],
      table: null,
      citation: 'Nhấn Enter hoặc gạt cần quay · Click A/B/C/D để kiểm tra đáp án · Phím R cài đặt',
      cameraLabel: 'Minigame Ôn tập Pháp lý',
      speakerNotes: [
        '- **Điều phối:** Quay chọn sinh viên bằng phím Enter/Cần gạt và cùng lớp chốt nhanh 5 điểm cốt lõi.'
      ].join('\n'),
      transitionCue: null
    }
  ];

  AeroDeck.REFERENCES = [
    {
      category: 'Văn bản Pháp luật Việt Nam (Rà soát hiệu lực đến 28/11/2026)',
      badge: 'VN',
      items: [
        { title: 'Luật Hàng không dân dụng Việt Nam số 130/2025/QH15 (Điều 7, Điều 9, trách nhiệm mặt đất — hiệu lực 01/07/2026)', url: 'https://vanban.chinhphu.vn/' },
        { title: 'Luật Bảo vệ môi trường 72/2020/QH14 (K4 Đ6) · NĐ 08/2022 (sửa NĐ 05/2025 Điều 30 GPMT)', url: 'https://vanban.chinhphu.vn/' },
        { title: 'Nghị định 05/2021/NĐ-CP (Khoản 14 Điều 6 về bản đồ tiếng ồn cảng hàng không)', url: 'https://vanban.chinhphu.vn/' },
        { title: 'Thông tư 52/2022/TT-BGTVT (Đ3, 6, 8, 9) · Thông tư 01/2011/TT-BGTVT (Đ4.033 & Phần 21 QCATHK)', url: 'https://vanban.chinhphu.vn/' },
        { title: 'Thông tư 01/2025/TT-BNNMT ban hành QCVN 26:2025/BNNMT (chuyển tiếp đến 31/12/2026, bắt buộc 01/01/2027) & QCVN 24:2016/BYT', url: 'https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/5/01-bnnmt-1.pdf' },
        { title: 'Quyết định 554/QĐ-CHK (15/03/2019) — Sổ tay hướng dẫn quan trắc & đánh giá tiếng ồn tàu bay', url: 'https://caa.gov.vn/' },
        { title: 'NĐ 162/2018/NĐ-CP (K1 Đ3, Đ14, Đ15; sửa NĐ 123/2021, NĐ 282/2025, NĐ 17/2026 — 02/VBHN-BXD) · NĐ 45/2022 (K2 Đ6, Đ22) · Luật XLVPHC (Đ3.1d)', url: 'https://vanban.chinhphu.vn/' },
        { title: 'Bộ luật Dân sự 2015 (Điều 584, Điều 601 về bồi thường thiệt hại ngoài hợp đồng & nguồn nguy hiểm cao độ)', url: 'https://vbpl.moj.gov.vn/' }
      ]
    },
    {
      category: 'Điều ước, Tiêu chuẩn & Hướng dẫn Quốc tế (ICAO & WHO)',
      badge: 'INTL',
      items: [
        { title: 'Công ước Chicago 1944 (Đ37, Đ38) · ICAO Annex 16 Volume I (Aircraft Noise — Ch. 2, 3, 4, 6, 8, 10, 11, 12, 14)', url: 'https://store.icao.int/en/annexes/annex-16' },
        { title: 'Công ước Rome 1952 (Article 1(1) — "mere passage" & lưu ý VN chưa là thành viên)', url: 'https://www.icao.int/' },
        { title: 'ICAO Doc 9829 (Balanced Approach) & ICAO Doc 9911 (Computing Noise Contours Around Airports)', url: 'https://www.icao.int/' },
        { title: 'WHO Environmental Noise Guidelines for the European Region (2018 — 45 dB Lden / 40 dB Lnight)', url: 'https://www.who.int/' }
      ]
    },
    {
      category: 'Án lệ & Phán quyết Quốc tế Chính thức',
      badge: 'INTL',
      items: [
        { title: 'Hatton and Others v. the United Kingdom (App. 36022/97) — Chamber (02/10/2001) & Grand Chamber (08/07/2003)', url: 'https://hudoc.echr.coe.int/?i=001-61188' },
        { title: 'Stichting RBV v. Nhà nước Hà Lan — Tòa Quận The Hague (20/03/2024)', url: 'https://www.rechtspraak.nl/' },
        { title: 'Tòa Tối cao Hà Lan — Hoge Raad (ECLI:NL:HR:2024:1061, ngày 12/07/2024)', url: 'https://www.hogeraad.nl/' },
        { title: 'Regulation (EU) No 598/2014 & Commission Decision (EU) 2025/519 (05/03/2025)', url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=celex:32014R0598' }
      ]
    }
  ];
})(window);
