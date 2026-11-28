(function (global) {
  'use strict';

  const AeroDeck = (global.AeroDeck = global.AeroDeck || {});

  AeroDeck.PRESENTERS = [
    {
      index: 0,
      id: '202421074',
      fullName: 'Nguyễn Phúc Anh',
      role: 'Cơ trưởng',
      shortRole: 'CƠ TRƯỞNG',
      partTitle: 'Phần 1 · Thực trạng & Quốc tế',
      slideRange: [1, 5],
      color: '#38BDF8'
    },
    {
      index: 1,
      id: '202520494',
      fullName: 'Nguyễn Thiện Dũng',
      role: 'Cơ phó',
      shortRole: 'CƠ PHÓ 1',
      partTitle: 'Phần 2 · Pháp luật Việt Nam 2026',
      slideRange: [6, 9],
      color: '#F59E0B'
    },
    {
      index: 2,
      id: '202520518',
      fullName: 'Hoàng Kim Đức Thắng',
      role: 'Cơ phó',
      shortRole: 'CƠ PHÓ 2',
      partTitle: 'Phần 3 · Giải pháp, Án lệ & CORSIA',
      slideRange: [10, 14],
      color: '#10B981'
    }
  ];

  AeroDeck.SLIDES = [
    {
      id: 1,
      presenterIndex: 0,
      badge: 'PHẦN 1 · CƠ TRƯỞNG NGUYỄN PHÚC ANH',
      layout: 'hero-cover',
      title: 'Vấn đề Ô nhiễm Tiếng ồn Hàng không',
      subtitle: 'Khung pháp lý Quốc tế, Pháp luật Việt Nam 2026 & Thực tiễn Án lệ',
      heroStat: null,
      blocks: [
        {
          heading: 'Học phần',
          text: 'Luật Hàng không — Đại học Bách khoa Hà Nội (HUST)',
          icon: 'plane',
          accent: 'cyan'
        },
        {
          heading: 'Tổ bay trình bày',
          items: [
            'Cơ trưởng: Nguyễn Phúc Anh (202421074) — Slide 01–05',
            'Cơ phó: Nguyễn Thiện Dũng (202520494) — Slide 06–09',
            'Cơ phó: Hoàng Kim Đức Thắng (202520518) — Slide 10–14'
          ],
          icon: 'scale',
          accent: 'amber'
        }
      ],
      table: null,
      citation: 'Cập nhật pháp lý đến năm 2026 · Luật 130/2025/QH15 · QCVN 26:2025/BNNMT · ICAO Annex 16',
      cameraLabel: 'Đường băng & Bầu trời tiếp cận',
      speakerNotes: [
        '- **Chào hỏi & giới thiệu Tổ bay:** Cơ trưởng **Nguyễn Phúc Anh** cùng 2 Cơ phó **Nguyễn Thiện Dũng** và **Hoàng Kim Đức Thắng**.',
        '- **Chủ đề:** Vấn đề ô nhiễm hàng không dưới góc độ môn Luật Hàng không — cập nhật đầy đủ văn bản hiệu lực đến **năm 2026**.',
        '- **Hành trình 3D từ ngoài vào trong:** Đường băng & bầu trời → Động cơ phản lực → Xuyên thân & Khoang hành khách → Buồng lái **Airbus A320**.',
        '- **Điểm nhấn cuối bài:** Mini-game **Slot Machine 3 cuộn** ôn tập 5 câu hỏi pháp lý.',
        '- **Mở đầu Phần 1:** Cơ trưởng Phúc Anh trình bày Thực trạng ô nhiễm & Khung pháp lý Quốc tế.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 2,
      presenterIndex: 0,
      badge: 'PHẦN 1 · CƠ TRƯỞNG NGUYỄN PHÚC ANH',
      layout: 'big-stat',
      title: 'Ô nhiễm Tiếng ồn & Cảnh báo từ WHO',
      subtitle: 'Tần suất bay tăng nhanh khiến mức ồn quanh sân bay lớn vượt xa ngưỡng an toàn sức khỏe.',
      heroStat: [
        { value: '45 dB', label: 'Ngưỡng Lden (ngày–tối–đêm)', accent: 'amber' },
        { value: '40 dB', label: 'Ngưỡng Lnight (ban đêm)', accent: 'red' }
      ],
      blocks: [
        {
          heading: '2 dạng ô nhiễm chính',
          text: 'Tiếng ồn tàu bay quanh sân bay và khí thải động cơ (CO₂, NOx, bụi mịn).',
          icon: 'sound',
          accent: 'amber'
        },
        {
          heading: '4 nguồn ồn tại sân bay',
          text: 'Tàu bay cất/hạ cánh, xe mặt đất, thiết bị kỹ thuật và hoạt động con người.',
          icon: 'plane',
          accent: 'cyan'
        },
        {
          heading: 'Hệ lụy sức khỏe cộng đồng',
          text: 'Rối loạn giấc ngủ, tăng nguy cơ tim mạch, căng thẳng mãn tính và suy giảm thính lực.',
          icon: 'shield',
          accent: 'red'
        }
      ],
      table: null,
      citation: 'WHO Environmental Noise Guidelines for the European Region (2018)',
      cameraLabel: 'Góc cao đường băng & Vùng lan tỏa sóng âm',
      speakerNotes: [
        '- **Lưu ý hiệu ứng âm thanh:** Hệ thống tự phát 1 lần **3 giây tiếng gầm máy bay bay qua (Doppler flyover)** — dừng ~2 giây cho cả lớp cảm nhận rồi nói.',
        '- **Bối cảnh lịch sử:** Tranh cãi tiếng ồn hàng không bùng phát từ **thập niên 1950–1960 tại Hoa Kỳ** khi máy bay phản lực phổ biến.',
        '- **2 mũi nhọn ô nhiễm:** Tiếng ồn tác động trực tiếp cư dân quanh sân bay; khí thải (**CO₂, NOx, bụi mịn**) gây biến đổi khí hậu.',
        '- **4 nguồn ồn tại sân bay:** Tàu bay cất/hạ cánh, xe mặt đất, trang thiết bị kỹ thuật và hoạt động con người.',
        '- **Ngưỡng sức khỏe WHO (2018):** Tối đa **45 dB Lden** (cả ngày) và **40 dB Lnight** (ban đêm) — vượt ngưỡng gây mất ngủ, stress và bệnh tim mạch.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 3,
      presenterIndex: 0,
      badge: 'PHẦN 1 · CƠ TRƯỞNG NGUYỄN PHÚC ANH',
      layout: 'grid-2x2',
      title: 'Công ước Chicago 1944 & Phụ ước 16 ICAO',
      subtitle: 'Điều 37–38 Công ước Chicago giao ICAO ban hành SARPs; Việt Nam gia nhập ICAO từ 12/04/1980.',
      heroStat: null,
      blocks: [
        {
          label: 'VOLUME I',
          heading: 'Tiếng ồn tàu bay',
          text: 'Chuẩn chứng nhận tiếng ồn tại nguồn đo bằng đơn vị EPNdB.',
          icon: 'sound',
          accent: 'cyan'
        },
        {
          label: 'VOLUME II',
          heading: 'Khí thải động cơ',
          text: 'Cấm cố ý xả nhiên liệu thô; kiểm soát khói, CO, HC, NOx theo chu trình LTO.',
          icon: 'gear',
          accent: 'amber'
        },
        {
          label: 'VOLUME III',
          heading: 'Phát thải CO₂ tàu bay',
          text: 'Quy chuẩn hiệu quả nhiên liệu và giới hạn CO₂ gắn với trọng lượng tàu bay.',
          icon: 'leaf',
          accent: 'green'
        },
        {
          label: 'VOLUME IV',
          heading: 'Cơ chế CORSIA',
          text: 'Bù trừ & giảm phát thải quốc tế — Việt Nam chính thức tham gia từ 01/01/2026.',
          icon: 'book',
          accent: 'cyan'
        }
      ],
      table: null,
      citation: 'Công ước Chicago 07/12/1944 (Điều 37–38) · ICAO Annex 16 Volumes I–IV (CAEP)',
      cameraLabel: 'Toàn thân & Sải cánh ngoài trời',
      speakerNotes: [
        '- **Nền tảng tối cao:** **Công ước Chicago 07/12/1944** thành lập **ICAO**; Việt Nam gia nhập từ **12/04/1980**.',
        '- **Cơ chế SARPs (Điều 37–38):** ICAO ban hành 19 Phụ ước chứa Tiêu chuẩn & Khuyến cáo thực hành để các quốc gia nội luật hóa.',
        '- **Phụ ước 16 (Annex 16) — Đủ 4 Quyển:** Ra đời năm 1971 về tiếng ồn, nay mở rộng toàn diện dưới điều phối của Ủy ban **CAEP**.',
        '- **Vol I & Vol II:** Chứng nhận tiếng ồn tàu bay (**EPNdB**) và kiểm soát khí thải cục bộ (**khói, CO, HC, NOx**) theo chu trình **LTO**.',
        '- **Vol III & Vol IV:** Chuẩn hiệu quả nhiên liệu **CO₂** và cơ chế thị trường **CORSIA** (Việt Nam tham gia từ **01/01/2026**).'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 4,
      presenterIndex: 0,
      badge: 'PHẦN 1 · CƠ TRƯỞNG NGUYỄN PHÚC ANH',
      layout: 'big-stat',
      title: 'Chứng nhận Tiếng ồn tại Nguồn: Chapter 14',
      subtitle: 'Chuẩn kỹ thuật khắt khe nhất của ICAO áp dụng cho thế hệ tàu bay thiết kế mới.',
      heroStat: [
        { value: '−17', unit: 'EPNdB', label: 'Mức giảm tích lũy của Chapter 14 so với Chapter 3', accent: 'cyan' }
      ],
      blocks: [
        {
          heading: 'Đơn vị chuẩn EPNdB',
          text: 'Đo mức ồn cảm nhận hiệu dụng (cường độ + thời lượng), không dùng dB(A) thông thường.',
          icon: 'sound',
          accent: 'cyan'
        },
        {
          heading: '3 điểm đo bắt buộc',
          text: 'Điểm bên (Lateral), bay qua/cất cánh (Flyover) và tiếp cận hạ cánh (Approach).',
          icon: 'plane',
          accent: 'amber'
        },
        {
          heading: 'Lộ trình siết chặt',
          text: 'Chapter 3 → Chapter 4 (2006, −10 EPNdB) → Chapter 14 (giảm thêm ≥7 EPNdB), tính theo MTOW & số động cơ.',
          icon: 'shield',
          accent: 'green'
        }
      ],
      table: null,
      citation: 'ICAO Annex 16, Volume I (Part II) · Phần 21 Bộ Quy chế An toàn HKDD',
      cameraLabel: 'Cận cảnh Cụm Động cơ Turbofan phải',
      speakerNotes: [
        '- **Lưu ý hiệu ứng âm thanh:** Hệ thống tự phát 1 lần **3 giây tiếng ồn quạt High-Bypass Turbofan** khi zoom sát động cơ.',
        '- **Đính chính kỹ thuật quan trọng:** Chứng nhận tiếng ồn tàu bay dùng **EPNdB** (tính cả cường độ, tần số & thời lượng), **không dùng dB(A)**.',
        '- **3 điểm đo bắt buộc:** Điểm bên (**Lateral**), bay qua khi cất cánh (**Flyover**) và tiếp cận hạ cánh (**Approach**).',
        '- **Tiêu chí giới hạn:** Phụ thuộc trực tiếp vào trọng lượng cất cánh tối đa (**MTOW**) và **số lượng động cơ**.',
        '- **Lộ trình giảm ồn:** Chapter 3 → **Chapter 4** (2006, giảm **≥10 EPNdB**) → **Chapter 14** (giảm thêm **≥7 EPNdB**, tổng **−17 EPNdB**).'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 5,
      presenterIndex: 0,
      badge: 'PHẦN 1 · CƠ TRƯỞNG NGUYỄN PHÚC ANH',
      layout: 'process-4',
      title: 'Cách tiếp cận Cân bằng — Balanced Approach',
      subtitle: 'Nguyên tắc quản lý tiếng ồn sân bay bắt buộc theo ICAO Doc 9829 trước khi hạn chế bay.',
      heroStat: null,
      blocks: [
        {
          label: '01',
          heading: 'Giảm ồn tại nguồn',
          text: 'Khai thác tàu bay đạt chuẩn Chapter 4 và Chapter 14.',
          icon: 'gear',
          accent: 'cyan'
        },
        {
          label: '02',
          heading: 'Quy hoạch đất đai',
          text: 'Phân vùng xây dựng, cách âm, kiểm soát đô thị quanh sân bay.',
          icon: 'shield',
          accent: 'cyan'
        },
        {
          label: '03',
          heading: 'Khai thác giảm ồn',
          text: 'Tiếp cận liên tục (CDO), tối ưu quỹ đạo, giảm nổ máy chờ.',
          icon: 'plane',
          accent: 'green'
        },
        {
          label: '04 · CUỐI CÙNG',
          heading: 'Hạn chế khai thác',
          text: 'Giới hạn bay đêm (curfew) — chỉ áp dụng sau khi đánh giá 3 trụ cột trên.',
          icon: 'lock',
          accent: 'amber'
        }
      ],
      table: null,
      citation: 'ICAO Doc 9829 — Guidance on the Balanced Approach to Aircraft Noise Management',
      cameraLabel: 'Lướt dọc mép cánh & hông thân ngoài',
      speakerNotes: [
        '- **Mục tiêu Doc 9829:** Ngăn các quốc gia tùy tiện cấm bay làm đứt gãy thương mại hàng không quốc tế.',
        '- **Trụ cột 01 — Giảm ồn tại nguồn:** Áp dụng công nghệ động cơ chuẩn **Chapter 4 / Chapter 14**.',
        '- **Trụ cột 02 — Quy hoạch đất đai:** Phân vùng xây dựng, cách âm, kiểm soát đô thị hóa sát đường băng.',
        '- **Trụ cột 03 — Khai thác giảm ồn:** Tối ưu quỹ đạo bay, áp dụng tiếp cận giảm dần liên tục (**CDO**).',
        '- **Trụ cột 04 — Hạn chế khai thác (CUỐI CÙNG):** Cấm bay đêm (*curfew*) hoặc cắt trần chuyến bay **chỉ được dùng sau cùng** khi 3 trụ cột trên không đủ.'
      ].join('\n'),
      transitionCue:
        'Chuyển giao sang Cơ phó 1 (Nguyễn Thiện Dũng): "Những chuẩn quốc tế này được Việt Nam nội luật hóa ra sao năm 2025–2026? Xin nhường quyền điều khiển cho Cơ phó Nguyễn Thiện Dũng đưa cả lớp xuyên vào thân máy bay tìm hiểu Pháp luật Việt Nam!"'
    },
    {
      id: 6,
      presenterIndex: 1,
      badge: 'PHẦN 2 · CƠ PHÓ NGUYỄN THIỆN DŨNG',
      layout: 'two-col',
      title: 'Bước ngoặt Pháp lý Việt Nam 2026',
      subtitle: 'Luật Hàng không dân dụng mới luật hóa trực tiếp mục tiêu giảm ồn, khí thải và hàng không xanh.',
      heroStat: null,
      blocks: [
        {
          label: 'LUẬT 130/2025/QH15',
          heading: 'Luật HKDDVN mới (Hiệu lực 01/07/2026)',
          items: [
            'Thông qua 10/12/2025 — thay thế Luật HKDDVN 2006 (sửa đổi 2014).',
            'Điều 9 (BVMT): Giảm tác động tiêu cực, giảm khí thải & hạn chế tiếng ồn tàu bay; tàu bay/động cơ phải đạt QCVN hoặc chuẩn ICAO.',
            'Điều 7: Chính sách phát triển công nghiệp & nghiên cứu, ứng dụng nhiên liệu hàng không.'
          ],
          icon: 'book',
          accent: 'amber'
        },
        {
          label: 'HỆ SINH THÁI & CƠ QUAN QUẢN LÝ',
          heading: 'Luật BVMT 2020 & Bộ máy mới 2025–2026',
          items: [
            'Khoản 4 Điều 6 Luật BVMT 2020: Nghiêm cấm gây tiếng ồn vượt QCVN.',
            'Nghị định 08/2022/NĐ-CP (sửa đổi NĐ 05/2025): Điều chỉnh GPMT khi đổi nguồn ồn.',
            'Cơ quan quản lý mới: Bộ Xây dựng (hàng không) & Bộ Nông nghiệp và Môi trường.'
          ],
          icon: 'scale',
          accent: 'cyan'
        }
      ],
      table: null,
      citation: 'Luật HKDDVN 130/2025/QH15 (Điều 7, Điều 9) · Luật BVMT 72/2020/QH14 · NĐ 05/2025/NĐ-CP',
      citations: [
        { text: 'Luật HKDDVN 130/2025/QH15 (Điều 7, Điều 9)', type: 'VN', url: 'https://vanban.chinhphu.vn/' },
        { text: 'Luật BVMT 2020 & NĐ 05/2025/NĐ-CP', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: 'Xuyên vỏ cắt lớp (Fuselage Cutaway)',
      speakerNotes: [
        '- **Mở đầu Phần 2:** Cảm ơn Cơ trưởng Phúc Anh — camera xuyên vỏ cách âm bước vào bức tranh **Pháp luật Việt Nam 2026**.',
        '- **Bước ngoặt 1 — Luật HKDDVN 130/2025/QH15:** Thông qua **10/12/2025**, hiệu lực **01/07/2026**, thay thế hoàn toàn Luật 2006 (sửa đổi 2014).',
        '- **Điểm mới tại Điều 9:** Luật hóa trực tiếp nghĩa vụ giảm tiếng ồn, giảm khí thải, tham gia **CORSIA** và thúc đẩy nhiên liệu bền vững **SAF**.',
        '- **Song hành Luật BVMT 2020:** **Khoản 4 Điều 6** nghiêm cấm gây tiếng ồn vượt QCVN; **NĐ 08/2022** (sửa đổi **NĐ 05/2025**) siết giấy phép môi trường.',
        '- **Bộ máy quản lý mới 2025–2026:** Hàng không trực thuộc **Bộ Xây dựng**; quy chuẩn môi trường & tiếng ồn thuộc **Bộ Nông nghiệp và Môi trường**.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 7,
      presenterIndex: 1,
      badge: 'PHẦN 2 · CƠ PHÓ NGUYỄN THIỆN DŨNG',
      layout: 'three-col',
      title: 'Phân định Trách nhiệm — Thông tư 52/2022',
      subtitle: 'Điều 3 bắt buộc Giấy chứng nhận tiếng ồn (cấp cùng GCN đủ điều kiện bay theo TT 01/2011).',
      heroStat: null,
      blocks: [
        {
          label: 'ĐIỀU 6 · HÃNG HÀNG KHÔNG',
          heading: 'Người khai thác tàu bay',
          text: 'Ứng dụng công nghệ giảm ồn; tối ưu thời gian khởi hành để giảm nổ máy chờ trên đường lăn.',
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
          heading: 'Đơn vị bảo đảm HĐ bay',
          text: 'Tối ưu hóa đường bay, phương thức bay và quỹ đạo cất – hạ cánh nhằm giảm ồn và khí thải.',
          icon: 'gear',
          accent: 'green'
        }
      ],
      table: null,
      citation: 'Thông tư 52/2022/TT-BGTVT (thay thế TT 53/2012, đính chính lỗi nhầm TT 12/2022) · TT 01/2011/TT-BGTVT',
      cameraLabel: 'Trong Khoang Hành khách (Lối đi giữa)',
      speakerNotes: [
        '- **Văn bản còn hiệu lực:** **Thông tư 52/2022/TT-BGTVT** (thay thế TT 53/2012) — lưu ý đính chính tài liệu cũ hay ghi nhầm sang TT 12/2022.',
        '- **Điều kiện bắt buộc (Điều 3):** Tàu bay phải đạt Annex 16 Vol I và có **Giấy chứng nhận tiếng ồn** (cấp đồng thời GCN đủ điều kiện bay theo **TT 01/2011**).',
        '- **Chủ thể 1 — Hãng hàng không (Điều 6):** Ứng dụng công nghệ giảm ồn, tối ưu giờ khởi hành để giảm nổ máy chờ trên đường lăn.',
        '- **Chủ thể 2 — Cảng hàng không (Điều 6 & 9):** Kiểm soát nổ máy trong khu bay; khu thử động cơ độc lập **bắt buộc có vách giảm âm**.',
        '- **Chủ thể 3 — Điều hành bay VATM (Điều 6):** Tối ưu đường bay, phương thức bay và quỹ đạo cất – hạ cánh.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 8,
      presenterIndex: 1,
      badge: 'PHẦN 2 · CƠ PHÓ NGUYỄN THIỆN DŨNG',
      layout: 'stat-table',
      title: 'Bản đồ Tiếng ồn & QCVN 26:2025/BNNMT',
      subtitle: 'Cảng HK gần khu dân cư phải lập Bản đồ tiếng ồn (ICAO Doc 9911, QĐ 554/QĐ-CHK) gửi Cục HK, Cảng vụ & UBND tỉnh.',
      heroStat: [
        { value: '55 / 50 / 45', unit: 'dBA', label: 'Giới hạn Khu dân cư B (Ngày / Tối / Đêm)', accent: 'amber' }
      ],
      blocks: [
        {
          heading: 'Lộ trình & chuyển tiếp QCVN 26:2025',
          text: 'Dự án mới áp dụng ngay; cơ sở hiện hữu giữ QCVN 26:2010 hết 31/12/2026 và bắt buộc QCVN 26:2025 từ 01/01/2027 (5 nhóm A–E).',
          icon: 'clock',
          accent: 'cyan'
        },
        {
          heading: 'An toàn lao động khu bay',
          text: 'Nhân viên mặt đất áp dụng QCVN 24:2016/BYT với trần tiếp xúc nghề nghiệp ≤ 85 dBA trong 8 giờ.',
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
      citation: 'Thông tư 01/2025/TT-BNNMT (QCVN 26:2025/BNNMT) · Điều 8 TT 52/2022 · NĐ 05/2021 · QCVN 24:2016/BYT',
      citations: [
        { text: 'TT 01/2025/TT-BNNMT (QCVN 26:2025)', type: 'VN', url: 'https://vanban.chinhphu.vn/' },
        { text: 'ICAO Doc 9911 (Noise Contours)', type: 'INTL', url: 'https://www.icao.int/' }
      ],
      cameraLabel: 'Góc nhìn qua Cửa sổ Cabin ra khu dân cư',
      speakerNotes: [
        '- **Nghĩa vụ lập Bản đồ tiếng ồn:** Theo **Điều 8 TT 52/2022**, **NĐ 05/2021** và **QĐ 554/QĐ-CHK**, cảng HK liền kề khu dân cư phải lập theo **ICAO Doc 9911**.',
        '- **Cơ quan tiếp nhận:** Gửi **Cục Hàng không VN**, **Cảng vụ hàng không** và **UBND cấp tỉnh** phục vụ quy hoạch đô thị.',
        '- **Quy chuẩn mới QCVN 26:2025/BNNMT:** Thay thế QCVN 26:2010; hiệu lực **14/11/2025**, bắt buộc toàn quốc **01/01/2027**, chia **5 nhóm A–E** và tách riêng khung **buổi tối (18h–22h)**.',
        '- **Ngưỡng bảo vệ dân cư (Khu vực B):** Ngày **55 dBA** · Tối **50 dBA** · Đêm **45 dBA** (Khu A bệnh viện/trường học: **50 / 45 / 40 dBA**).',
        '- **Bảo vệ nhân viên mặt đất:** Áp dụng **QCVN 24:2016/BYT** với trần tiếp xúc nghề nghiệp **≤ 85 dBA trong 8 giờ**.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 9,
      presenterIndex: 1,
      badge: 'PHẦN 2 · CƠ PHÓ NGUYỄN THIỆN DŨNG',
      layout: 'two-col',
      title: 'Chế tài Xử phạt Song song (Hàng không & BVMT)',
      subtitle: 'NĐ 162/2018 quy định sẵn **mức Tổ chức** (cá nhân bằng 1/2); NĐ 45/2022 quy định mức Cá nhân (**tổ chức ×2 lần**).',
      heroStat: null,
      blocks: [
        {
          label: 'NĐ 162/2018/NĐ-CP (SỬA ĐỔI NĐ 123/2021, NĐ 17/2026)',
          heading: 'Chuyên ngành Hàng không (Mức Tổ chức)',
          items: [
            'Điểm b Khoản 1 Điều 14 · Tiếng ồn vượt GCN tiếng ồn: **10 – 20 triệu đồng**.',
            'Điểm a Khoản 2 Điều 14 · Khai thác tàu bay thiếu GCN tiếng ồn: **20 – 40 triệu đồng**.',
            'Điều 15 · Cảng HK thiếu bản đồ tiếng ồn / giải pháp giảm ồn: **40 – 60 triệu đồng**.'
          ],
          icon: 'book',
          accent: 'amber'
        },
        {
          label: 'ĐIỀU 22 NĐ 45/2022/NĐ-CP',
          heading: 'Bảo vệ Môi trường chung (10 khung phạt)',
          items: [
            'Từ cảnh cáo (< 2 dBA) tăng dần qua **10 bậc** đến vượt **≥ 40 dBA**.',
            'Mức trần Khoản 10: **140 – 160 triệu** (cá nhân) / **280 – 320 triệu đồng** (tổ chức).',
            'Bổ sung (Khoản 11+): Đình chỉ hoạt động **6 – 12 tháng** & buộc chi trả phí đo đạc.'
          ],
          icon: 'court',
          accent: 'red'
        }
      ],
      table: null,
      citation: 'NĐ 162/2018/NĐ-CP (NĐ 123/2021, NĐ 17/2026) Điều 14–15 · NĐ 45/2022/NĐ-CP Điều 22',
      citations: [
        { text: 'NĐ 162/2018/NĐ-CP (Điều 3, 14, 15)', type: 'VN', url: 'https://vanban.chinhphu.vn/' },
        { text: 'NĐ 45/2022/NĐ-CP (Điều 6, Điều 22)', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: 'Cửa Buồng lái & An ninh Hàng không giám sát chế tài',
      speakerNotes: [
        '- **Nguyên tắc xử phạt song song:** Vi phạm bị xử lý đồng thời theo luật chuyên ngành hàng không và luật môi trường; **tổ chức phạt gấp ×2 lần cá nhân**.',
        '- **NĐ 162/2018 (cập nhật NĐ 17/2026) — Điều 14:** Bay thiếu Giấy chứng nhận tiếng ồn phạt tổ chức **40 – 80 triệu đồng**.',
        '- **NĐ 162/2018 — Điều 15:** Cảng HK thiếu bản đồ tiếng ồn phạt **80 – 120 triệu đồng**; thiếu hạ tầng BVMT phạt **160 – 200 triệu đồng**.',
        '- **Điều 22 NĐ 45/2022 (đính chính lỗi Điều 67):** Chia **10 bậc** phạt theo mức vượt dBA — vượt **≥ 40 dBA** phạt tối đa **320 triệu đồng** (tổ chức) / **160 triệu đồng** (cá nhân).',
        '- **Chế tài bổ sung nghiêm khắc:** Đình chỉ hoạt động gây ồn **3 – 12 tháng** và buộc chi trả toàn bộ kinh phí đo đạc, khắc phục.'
      ].join('\n'),
      transitionCue:
        'Chuyển giao sang Cơ phó 2 (Hoàng Kim Đức Thắng): "Chế tài trên giấy đã rất rõ ràng, nhưng khi bước vào điều hành bay thực tế và ra trước tòa án quốc tế thì sao? Xin mời Cơ phó Hoàng Kim Đức Thắng mở cửa buồng lái Airbus A320 tiếp tục Phần 3!"'
    },
    {
      id: 10,
      presenterIndex: 2,
      badge: 'PHẦN 3 · CƠ PHÓ HOÀNG KIM ĐỨC THẮNG',
      layout: 'two-col',
      title: 'Giải pháp Kỹ thuật & Khai thác Thông minh',
      subtitle: 'Kết hợp đột phá công nghệ động cơ tại nguồn với phương thức điều hành bay giảm tiếng ồn.',
      heroStat: null,
      blocks: [
        {
          label: 'GIẢI PHÁP KỸ THUẬT',
          heading: 'Giảm ồn trực tiếp tại nguồn',
          items: [
            'Động cơ High-Bypass Turbofan giảm tốc độ dòng khí phụt gây ồn.',
            'Ống xả răng cưa (Chevron) hòa trộn dòng khí êm hơn, giảm rung âm.',
            'Vật liệu cách âm đa lớp cho vỏ thân và vách giảm âm khu thử động cơ.'
          ],
          icon: 'gear',
          accent: 'cyan'
        },
        {
          label: 'KHAI THÁC & QUẢN LÝ',
          heading: 'Vận hành & quy hoạch đồng bộ',
          items: [
            'Phương thức tiếp cận giảm dần liên tục (CDO) giảm cả ồn lẫn nhiên liệu.',
            'Tối ưu giờ khởi hành, rút ngắn thời gian nổ máy chờ trên đường lăn.',
            'Quy hoạch vành đai đệm và hỗ trợ cách âm cho khu dân cư giáp sân bay.'
          ],
          icon: 'plane',
          accent: 'green'
        }
      ],
      table: null,
      citation: 'ICAO Doc 9829 · Điều 6 & Điều 9 Thông tư 52/2022/TT-BGTVT',
      cameraLabel: 'Bước vào Buồng lái Airbus A320 (Overhead Panel & 6 màn hình)',
      speakerNotes: [
        '- **Mở đầu Phần 3:** Cảm ơn Cơ phó Thiện Dũng — chào mừng cả lớp bước vào **Buồng lái Airbus A320**, trung tâm hội tụ kỹ thuật và vận hành.',
        '- **Đột phá động cơ tại nguồn:** Động cơ **High-Bypass Turbofan** giảm vận tốc dòng khí phụt, kết hợp miệng ống xả răng cưa **Chevron** hòa trộn khí êm hơn.',
        '- **Cách âm chủ động:** Lớp vật liệu cách âm đa lớp trong thân máy bay và vách tiêu âm tại khu thử động cơ mặt đất.',
        '- **Khai thác thông minh (CDO):** Tiếp cận giảm dần liên tục thay vì hạ độ cao bậc thang — lướt xuống êm ái, giảm đồng thời tiếng ồn lẫn nhiên liệu.',
        '- **Quản lý mặt đất:** Rút ngắn thời gian nổ máy chờ trên đường lăn và quy hoạch vành đai đệm quanh sân bay.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 11,
      presenterIndex: 2,
      badge: 'PHẦN 3 · CƠ PHÓ HOÀNG KIM ĐỨC THẮNG',
      layout: 'case-split',
      title: 'Án lệ Kinh điển: Hatton & Others v. UK (2001 → 2003)',
      subtitle: 'Cư dân quanh Heathrow (London) kiện cơ chế hạn ngạch bay đêm 1993 — vụ kiện số 36022/97 tại ECHR.',
      heroStat: null,
      image: 'assets/case-heathrow.png',
      imageCaption: 'Sân bay Heathrow (London) · Minh họa biên tập nội bộ (AI-generated editorial asset)',
      blocks: [
        {
          label: 'CHAMBER (02/10/2001) · SƠ THẨM ECHR',
          heading: 'Phán quyết ban đầu nghiêng về cư dân',
          items: [
            'Tuyên vi phạm Điều 8 ECHR (5–2) và Điều 13 ECHR (6–1).',
            'Nhận định Anh chưa cân bằng công bằng quyền riêng tư với lợi ích kinh tế.'
          ],
          icon: 'court',
          accent: 'amber'
        },
        {
          label: 'GRAND CHAMBER (08/07/2003) · CHUNG THẨM',
          heading: 'Đảo ngược Điều 8, giữ nguyên vi phạm Điều 13',
          items: [
            'Không vi phạm Điều 8 (12–5): Quốc gia có quyền đánh giá rộng (margin of appreciation) về chính sách kinh tế.',
            'Vi phạm Điều 13 (16–1): Thiếu cơ chế tư pháp nội địa hiệu quả để rà soát mức độ tương xứng.',
            'Ý nghĩa: Đặt tiếng ồn sân bay trong khuôn khổ nhân quyền & minh bạch thủ tục.'
          ],
          icon: 'scale',
          accent: 'cyan'
        }
      ],
      table: null,
      citation: 'ECHR — Hatton and Others v. United Kingdom (App. no. 36022/97): Chamber 2001 & Grand Chamber 2003',
      citations: [
        { text: 'ECHR HUDOC — Hatton v. UK (36022/97, 2003)', type: 'INTL', url: 'https://hudoc.echr.coe.int/' }
      ],
      cameraLabel: 'Trong Buồng lái Airbus A320 — Án lệ 1 (Heathrow 2003)',
      speakerNotes: [
        '- **Bối cảnh vụ kiện:** Cư dân sống quanh sân bay **Heathrow (London)** kiện Chính phủ Anh về chính sách bay đêm từ năm 1993 gây mất ngủ kéo dài.',
        '- **Căn cứ khởi kiện:** Cáo buộc vi phạm **Điều 8 Công ước Châu Âu về Nhân quyền (ECHR)** — quyền riêng tư và nơi ở.',
        '- **Phán quyết 1 — Không vi phạm Điều 8:** Đại Phẩm tòng ECHR công nhận Nhà nước có **khoảng trống đánh giá** (*margin of appreciation*) cân bằng lợi ích kinh tế hàng không.',
        '- **Phán quyết 2 — Vi phạm Điều 13:** Pháp luật nội địa Anh khi đó thiếu cơ chế tư pháp đủ hiệu quả để người dân thẩm định tính tương xứng của chính sách tiếng ồn.',
        '- **Giá trị học thuật:** Lần đầu tiên đặt ô nhiễm tiếng ồn sân bay trong khuôn khổ **nhân quyền** và yêu cầu minh bạch chính sách.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 12,
      presenterIndex: 2,
      badge: 'PHẦN 3 · CƠ PHÓ HOÀNG KIM ĐỨC THẮNG',
      layout: 'timeline',
      title: 'Án lệ Hiện đại: Sân bay Schiphol (2023–2025)',
      subtitle: 'Các vụ việc độc lập tại Hà Lan & EU phản ánh ranh giới giữa bảo vệ cư dân và quy trình Balanced Approach.',
      heroStat: null,
      image: 'assets/case-schiphol.png',
      imageCaption: 'Sân bay Schiphol (Hà Lan) · Minh họa biên tập nội bộ (AI-generated editorial asset)',
      blocks: [
        {
          label: '04/2023 · TÒA BẮC HÀ LAN',
          heading: 'Vụ kiện cắt trần 500.000 → 460.000 chuyến',
          text: 'Tòa án Bắc Hà Lan tạm chặn kế hoạch thí điểm vì bỏ qua quy trình Balanced Approach (07/2023 Phúc thẩm đảo ngược).',
          icon: 'scale',
          accent: 'amber'
        },
        {
          label: '03/2024 · TÒA QUẬN THE HAGUE',
          heading: 'Vụ án riêng RBV: Quyền cư dân (Điều 8 ECHR)',
          text: 'Tuyên Nhà nước Hà Lan vi phạm Điều 8 ECHR do nhiều năm chưa bảo vệ đầy đủ cư dân khỏi tiếng ồn kéo dài.',
          icon: 'shield',
          accent: 'red'
        },
        {
          label: '07/2024 · TÒA TỐI CAO (HOGE RAAD)',
          heading: 'Phán quyết 12/07/2024 về trình tự EU 598/2014',
          text: 'Hủy án phúc thẩm 2023: Khẳng định cắt giảm chuyến vì tiếng ồn bắt buộc qua thủ tục Balanced Approach.',
          icon: 'court',
          accent: 'cyan'
        },
        {
          label: '03/2025 · ỦY BAN CHÂU ÂU (EC)',
          heading: 'Quyết định 05/03/2025 đánh giá kế hoạch mới',
          text: 'Rà soát mục tiêu 478.000 chuyến/năm, yêu cầu bổ sung kiểm soát hàng không tư nhân & tối ưu phương thức bay.',
          icon: 'plane',
          accent: 'green'
        }
      ],
      table: null,
      citation: 'Rechtbank Noord-Holland (04/2023) · Rechtbank Den Haag (03/2024) · Hoge Raad (07/2024) · EC (03/2025)',
      citations: [
        { text: 'Rechtspraak.nl (Tòa Bắc HL & The Hague)', type: 'INTL', url: 'https://www.rechtspraak.nl/' },
        { text: 'Hoge Raad der Nederlanden (12/07/2024)', type: 'INTL', url: 'https://www.hogeraad.nl/' },
        { text: 'European Commission (05/03/2025)', type: 'INTL', url: 'https://transport.ec.europa.eu/' }
      ],
      cameraLabel: 'Trong Buồng lái Airbus A320 — Án lệ 2 (Schiphol 2023–2025)',
      speakerNotes: [
        '- **Ý nghĩa đặc biệt:** Chuỗi phán quyết **Sân bay Schiphol (2023–2025)** thể hiện trọn vẹn hai cực đối lập gay gắt nhất của Luật Hàng không hiện đại.',
        '- **Mặt trận 1 (03/2024 — Tòa Quận The Hague):** Tuyên Nhà nước Hà Lan **vi phạm Điều 8 ECHR** vì nhiều năm không bảo vệ cư dân khỏi tiếng ồn kéo dài.',
        '- **Mặt trận 2 (07/2024 — Tòa Tối cao Hà Lan):** Khi Chính phủ định đơn phương cắt trần **460.000 chuyến/năm**, các hãng bay & IATA kiện ngược và thắng kiện.',
        '- **Lý do Tòa Tối cao bác bỏ:** Nhà nước **không được bỏ qua quy trình Balanced Approach** bắt buộc của ICAO Doc 9829 & EU 598/2014.',
        '- **Cập nhật 03/2025:** Ủy ban Châu Âu yêu cầu bổ sung kiểm soát cả **máy bay tư nhân** — bài học: bảo vệ dân là bắt buộc nhưng phải đúng trình tự quốc tế.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 13,
      presenterIndex: 2,
      badge: 'PHẦN 3 · CƠ PHÓ HOÀNG KIM ĐỨC THẮNG',
      layout: 'big-stat',
      title: 'Hàng không Xanh Việt Nam: CORSIA & SAF',
      subtitle: 'Ô nhiễm hàng không thập kỷ tới mở rộng từ tiếng ồn sân bay sang cuộc đua trung hòa các-bon.',
      heroStat: [
        { value: '01/01/2026', label: 'Việt Nam chính thức tham gia giai đoạn tự nguyện CORSIA', accent: 'green' }
      ],
      blocks: [
        {
          heading: 'Đồng bộ pháp lý quốc gia',
          text: 'Gắn kết trực tiếp Phụ ước 16 Quyển IV với Điều 9 Luật HKDDVN 130/2025/QH15.',
          icon: 'book',
          accent: 'cyan'
        },
        {
          heading: 'Cơ chế vận hành MRV & SAF',
          text: 'Giám sát – Báo cáo – Thẩm tra phát thải, mua tín chỉ các-bon và chuyển đổi nhiên liệu SAF.',
          icon: 'leaf',
          accent: 'green'
        },
        {
          heading: 'Cơ hội & Thách thức',
          text: 'Nâng tầm hội nhập xanh nhưng đặt áp lực chi phí tín chỉ & đội bay lên các hãng nội địa.',
          icon: 'scale',
          accent: 'amber'
        }
      ],
      table: null,
      citation: 'ICAO Annex 16 Volume IV (Ấn bản 2) · Đăng ký Cục HKVN (30/06/2025) · Điều 9 Luật 130/2025/QH15',
      cameraLabel: 'Vươn ra khỏi Kính lái lên bầu trời bình minh xanh',
      speakerNotes: [
        '- **Mở rộng tầm nhìn:** Ô nhiễm hàng không thập kỷ tới chuyển mạnh từ tiếng ồn cục bộ sang cuộc đua **trung hòa các-bon toàn cầu**.',
        '- **Mốc lịch sử 01/01/2026:** Việt Nam chính thức tham gia giai đoạn tự nguyện **CORSIA** (Phụ ước 16 Quyển IV) trước khi bắt buộc từ **2027**.',
        '- **Đồng bộ nội luật:** Kết nối trực tiếp với **Điều 9 Luật HKDDVN 130/2025/QH15** (hiệu lực 01/07/2026).',
        '- **Cơ chế vận hành:** Hệ thống **MRV** (Giám sát – Báo cáo – Thẩm tra), bù trừ tín chỉ các-bon và chuyển đổi nhiên liệu hàng không bền vững **SAF**.',
        '- **Cơ hội & thách thức:** Áp lực chi phí lớn cho các hãng nội địa, nhưng là tấm hộ chiếu xanh bắt buộc để hội nhập quốc tế.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 14,
      presenterIndex: 2,
      badge: 'PHẦN 3 · CƠ PHÓ HOÀNG KIM ĐỨC THẮNG',
      layout: 'summary-3',
      title: 'Tổng kết: 3 Trụ cột Bảo vệ Bầu trời Xanh',
      subtitle: 'Hài hòa giữa tăng trưởng hàng không, chuẩn mực quốc tế và quyền sống yên tĩnh của cộng đồng.',
      heroStat: null,
      blocks: [
        {
          label: '01 · QUỐC TẾ',
          heading: 'Chuẩn hóa theo ICAO',
          text: 'Công ước Chicago, Phụ ước 16 (Vol I–IV), chuẩn Chapter 14 (−17 EPNdB) & Balanced Approach.',
          icon: 'plane',
          accent: 'cyan'
        },
        {
          label: '02 · VIỆT NAM 2026',
          heading: 'Siết chặt hành lang pháp lý',
          text: 'Luật 130/2025/QH15, TT 52/2022, QCVN 26:2025/BNNMT & chế tài song song NĐ 162 / NĐ 45.',
          icon: 'book',
          accent: 'amber'
        },
        {
          label: '03 · BỀN VỮNG',
          heading: 'Cân bằng & Chuyển đổi xanh',
          text: 'Bài học án lệ Heathrow & Schiphol cùng lộ trình CORSIA 2026 và nhiên liệu SAF.',
          icon: 'leaf',
          accent: 'green'
        }
      ],
      table: null,
      citation: 'Xin cảm ơn Thầy/Cô và các bạn đã lắng nghe · Chuyển sang Mini-game Ôn tập Slot Machine!',
      cameraLabel: 'Bay lùi toàn cảnh trên tầng mây',
      speakerNotes: [
        '- **Trụ cột 01 — Quốc tế:** Chuẩn kỹ thuật **ICAO Annex 16 (Vol I–IV)**, chuẩn **Chapter 14 (−17 EPNdB)** và **Balanced Approach**.',
        '- **Trụ cột 02 — Việt Nam 2026:** Nâng cấp đồng bộ **Luật 130/2025/QH15**, **TT 52/2022**, **QCVN 26:2025/BNNMT** và chế tài song song **NĐ 162 / NĐ 45**.',
        '- **Trụ cột 03 — Bền vững:** Cân bằng phát triển hàng không với quyền sống yên tĩnh (Án lệ **Heathrow, Schiphol**) và lộ trình **CORSIA / SAF**.',
        '- **Lời cảm ơn:** Cảm ơn Thầy/Cô và toàn thể các bạn sinh viên đã lắng nghe!'
      ].join('\n'),
      transitionCue:
        'Chuyển sang Slide 15 (Tổ bay điều phối Mini-game): "Ngay bây giờ, Tổ bay chúng mình gồm Cơ trưởng và 2 Cơ phó xin mời cả lớp trở lại buồng lái Airbus A320 tham gia Trò chơi Quay số Slot Machine với 5 câu hỏi ôn tập!"'
    },
    {
      id: 15,
      presenterIndex: -1,
      badge: 'MINI-GAME ÔN TẬP · TỔ BAY (CƠ TRƯỞNG & 2 CƠ PHÓ)',
      layout: 'slot-machine',
      title: 'Slot Machine Ôn tập Luật Hàng không',
      subtitle: 'Gạt cần chọn ngẫu nhiên sinh viên (3 cuộn: HỌ · TÊN ĐỆM · TÊN) — Khóa 1 lượt/câu, có nút Quay lại nếu SV vắng.',
      heroStat: null,
      blocks: [],
      table: null,
      citation: 'Nhấn Enter hoặc gạt cần để quay · Click phương án A/B/C/D để chấm · Nút Quay lại (SV vắng) · Phím R cài đặt',
      cameraLabel: 'Buồng lái Airbus A320 · 4 ô kính chắn gió, FCU & 6 màn hình',
      speakerNotes: [
        '- **Cơ trưởng Phúc Anh:** Bấm **Enter** hoặc gạt cần quay 3 cuộn (rung màn hình 3 nhịp) và đọc to câu hỏi.',
        '- **Cơ phó Thiện Dũng:** Mời bạn sinh viên trúng thưởng trả lời; nếu bạn vắng mặt, bấm nút **"Quay lại (SV vắng)"** để mở khóa quay bạn khác (vẫn loại bạn vắng).',
        '- **Cơ phó Đức Thắng:** Click trực tiếp vào phương án **A / B / C / D** sinh viên chọn (sai báo **đỏ**, đúng báo **xanh**) và chốt nhanh căn cứ pháp lý 2026.',
        '- **Mở khóa câu tiếp theo:** Bấm **"Câu tiếp ▶"** để tự động mở khóa cần gạt cho câu tiếp theo (đủ 5 câu hỏi).',
        '- **Tùy biến nhanh (Phím R):** Mở bảng xem/dán danh sách 30 sinh viên hoặc chỉnh sửa câu hỏi bất kỳ lúc nào.'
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
        { title: 'Thông tư 52/2022/TT-BGTVT (Điều 3, 6, 8, 9) & Thông tư 01/2011/TT-BGTVT về cấp GCN tiếng ồn tàu bay', url: 'https://vanban.chinhphu.vn/' },
        { title: 'Thông tư 01/2025/TT-BNNMT ban hành QCVN 26:2025/BNNMT về tiếng ồn (lộ trình chuyển tiếp đến 31/12/2026, bắt buộc 01/01/2027) & QCVN 24:2016/BYT', url: 'https://vanban.chinhphu.vn/' },
        { title: 'Nghị định 162/2018/NĐ-CP (Điều 3, 14, 15; sửa đổi NĐ 123/2021, NĐ 17/2026) & Nghị định 45/2022/NĐ-CP (Điều 6, Điều 22)', url: 'https://vanban.chinhphu.vn/' }
      ]
    },
    {
      category: 'Tiêu chuẩn Quốc tế (ICAO & WHO)',
      badge: 'INTL',
      items: [
        { title: 'Công ước Chicago 1944 & ICAO Annex 16 — Environmental Protection (Volumes I–IV: Chapter 3, 4, 14 & CORSIA)', url: 'https://www.icao.int/' },
        { title: 'ICAO Doc 9829 — Guidance on the Balanced Approach to Aircraft Noise Management & ICAO Doc 9911 (Noise Contours)', url: 'https://www.icao.int/' },
        { title: 'WHO Environmental Noise Guidelines for the European Region (2018 — Ngưỡng 45 dB Lden / 40 dB Lnight)', url: 'https://www.who.int/' }
      ]
    },
    {
      category: 'Án lệ Quốc tế (ECHR, Hà Lan & Ủy ban Châu Âu)',
      badge: 'INTL',
      items: [
        { title: 'Hatton and Others v. United Kingdom (App. no. 36022/97) — Phán quyết Chamber (02/10/2001) & Grand Chamber (08/07/2003)', url: 'https://hudoc.echr.coe.int/' },
        { title: 'Tranh chấp Sân bay Schiphol (04/2023 Tòa Bắc Hà Lan & 03/2024 Tòa Quận The Hague — vụ RBV về Điều 8 ECHR)', url: 'https://www.rechtspraak.nl/' },
        { title: 'Phán quyết Tòa án Tối cao Hà Lan — Hoge Raad (12/07/2024) về thủ tục Balanced Approach (EU Reg 598/2014)', url: 'https://www.hogeraad.nl/' },
        { title: 'Quyết định Ủy ban Châu Âu — European Commission (05/03/2025) về Kế hoạch hành động giảm ồn Schiphol', url: 'https://transport.ec.europa.eu/' }
      ]
    }
  ];
})(window);
