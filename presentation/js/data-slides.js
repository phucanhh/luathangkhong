/* ==========================================================================
   data-slides.js — 24 Slides theo 6 Chuyên đề Ô nhiễm Tiếng ồn Hàng không
   Rà soát hiệu lực pháp luật tính đến: 28/11/2026
   3 Thành viên Tổ bay (Khoa Kỹ thuật Hàng không · HUST):
     1. Cơ trưởng · Nguyễn Phúc Anh (202421074) — S01–S09
     2. Cơ phó 1   · Nguyễn Thiện Dũng (202520494) — S10–S15
     3. Cơ phó 2   · Hoàng Kim Đức Thắng (202520518) — S16–S23
     4. Tổ bay     · Minigame Tình huống Buồng lái — S24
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
      subtitle: 'Phân tích Pháp lý Quốc tế, Pháp luật Việt Nam (28/11/2026) & Án lệ Thực tiễn',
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
        '- **Phạm vi chuyên sâu:** Bài tập trung hoàn toàn vào **Vấn đề Ô nhiễm Tiếng ồn trong Hoạt động Hàng không** (tác nhân âm học đặc thù, không lan man sang bài toán khí thải nhà kính).',
        '- **Mốc hiệu lực pháp luật:** Toàn bộ văn bản được rà soát hiệu lực thực tế tính đến ngày **28/11/2026**, kèm phân tích nghĩa vụ – hậu quả pháp lý cho từng chủ thể.'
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
          desc: 'Chicago 1944 (Đ37–38), Luật HKDDVN 130/2025 (Đ9), Luật BVMT 2020, NĐ 05/2021 & TT 52/2022.',
          accent: 'cyan'
        },
        {
          num: '02',
          targetSlide: 7,
          title: 'Đo lường, Quan trắc & Bản đồ Tiếng ồn',
          desc: 'Phân biệt EPNdB / dBA / Lden / SEL, WHO 2018, QĐ 554/QĐ-CHK, Doc 9911 & QCVN 26:2025.',
          accent: 'cyan'
        },
        {
          num: '03',
          targetSlide: 10,
          title: 'Tiêu chuẩn Tiếng ồn đối với Tàu bay',
          desc: 'Annex 16 Vol I (Ch. 3/4/14, cánh quạt > / ≤ 8.618 kg, trực thăng Ch. 8/11) & GCN tiếng ồn.',
          accent: 'amber'
        },
        {
          num: '04',
          targetSlide: 13,
          title: 'Trách nhiệm Pháp lý, Xử phạt & Bồi thường',
          desc: 'NĐ 162/2018 (K1 Đ3, Đ14–15), Đ22 NĐ 45/2022, nguyên tắc không phạt trùng & BLDS / Rome 1952.',
          accent: 'red'
        },
        {
          num: '05',
          targetSlide: 16,
          title: 'Các Biện pháp Giảm thiểu Tiếng ồn',
          desc: 'Balanced Approach 4 trụ cột (Doc 9829), giảm tại nguồn, bay CDO/NADP & quy hoạch vùng đệm.',
          accent: 'green'
        },
        {
          num: '06',
          targetSlide: 19,
          title: 'Án lệ Quốc tế & Thực tiễn Việt Nam',
          desc: 'Hatton v. UK (2001/2003), 2 tuyến kiện Schiphol (2023–2025) & Nội Bài, Tân Sơn Nhất, Long Thành.',
          accent: 'amber'
        }
      ],
      blocks: [],
      table: null,
      citation: null,
      cameraLabel: 'Nội dung chính',
      speakerNotes: [
        '- **Mục 1:** Cơ sở pháp lý quốc tế và Việt Nam xác lập trách nhiệm pháp lý của từng chủ thể trong kiểm soát tiếng ồn hàng không.',
        '- **Mục 2:** Cơ chế đo lường tại nguồn vs cộng đồng, lập bản đồ đường đẳng âm và ranh giới áp dụng QCVN 26:2025/BNNMT.',
        '- **Mục 3:** Kiểm soát ngay từ khâu thiết kế và chứng nhận tàu bay qua Phụ ước 16 Quyển I và Giấy chứng nhận tiếng ồn.',
        '- **Mục 4:** Chế tài chuyên ngành hàng không vs môi trường, nguyên tắc không xử phạt hai lần và trách nhiệm bồi thường dân sự.',
        '- **Mục 5–6:** Nguyên tắc Balanced Approach, giải pháp khai thác – quy hoạch và bài học tranh chấp từ Heathrow, Schiphol đến Việt Nam.'
      ].join('\n'),
      transitionCue: null
    },

    /* ============== MỤC 1: CƠ SỞ PHÁP LÝ & TRÁCH NHIỆM (S03–S06) ============== */
    {
      id: 3,
      presenterIndex: 0,
      badge: 'MỤC 1 · CƠ SỞ PHÁP LÝ & TRÁCH NHIỆM',
      layout: 'grid-2x2',
      title: '1.1. Bản chất Tiếng ồn HK & Nguồn Luật Quốc tế (Chicago 1944)',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'BẢN CHẤT & NGUỒN PHÁT SINH',
          heading: 'Ô nhiễm đặc thù tại vùng phụ cận sân bay',
          text: 'Là âm thanh cường độ cao, gián đoạn lặp lại từ động cơ phản lực (luồng phụt, quạt nén), khí động học khung thân khi cất/hạ cánh và thử động cơ trên sân đỗ — gây rối loạn giấc ngủ, căng thẳng và ảnh hưởng tim mạch.',
          icon: 'sound',
          accent: 'amber'
        },
        {
          label: 'ĐIỀU 37 & 38 CÔNG ƯỚC CHICAGO 1944',
          heading: 'Cơ chế SARPs & Nghĩa vụ Quốc gia',
          text: 'ICAO ban hành SARPs dưới dạng Phụ ước. **SARPs không tự động trở thành luật nội địa**: Việt Nam (gia nhập 12/04/1980) phải nội luật hóa qua Luật/Thông tư, hoặc thông báo ngay sai khác cho ICAO theo Điều 38.',
          icon: 'book',
          accent: 'cyan'
        },
        {
          label: 'TRỌNG TÂM · ANNEX 16 VOLUME I',
          heading: 'Aircraft Noise (Phụ ước 16 — Quyển I)',
          text: 'Văn kiện kỹ thuật–pháp lý gốc về chứng nhận tiếng ồn tàu bay (ban hành 1971), quy định ngưỡng giới hạn **EPNdB** và phương pháp đo chuẩn cho từng nhóm tàu bay.',
          icon: 'plane',
          accent: 'green'
        },
        {
          label: 'PHÂN BIỆT PHẠM VI VỚI VOL II–IV',
          heading: 'Tách biệt tiếng ồn với bài toán khí thải',
          text: 'Khác với Vol II (khí thải động cơ LTO), Vol III (CO₂) và Vol IV (CORSIA), bài thuyết trình chỉ giữ trọng tâm ở **Volume I về tiếng ồn tàu bay**.',
          icon: 'shield',
          accent: 'cyan'
        }
      ],
      table: null,
      citation: 'Công ước Chicago 1944 (Điều 37, Điều 38) · ICAO Annex 16 Volume I (Aircraft Noise)',
      citations: [
        { text: 'ICAO Annex 16 (store.icao.int)', type: 'INTL', url: 'https://store.icao.int/en/annexes/annex-16' }
      ],
      cameraLabel: '1. Nghị định & Điều luật Trách nhiệm',
      speakerNotes: [
        '- **Làm rõ bản chất:** Khác khí thải gây biến đổi khí hậu toàn cầu, **ô nhiễm tiếng ồn hàng không** mang tính cục bộ theo hành lang cất – hạ cánh và sân đỗ, tác động trực tiếp đến sức khỏe (giấc ngủ, tim mạch) cư dân quanh cảng.',
        '- **Lập luận Điều 37 & 38 Chicago 1944:** Tránh nhầm lẫn rằng Annex 16 tự động có hiệu lực như đạo luật trong nước. Quốc gia thành viên chịu nghĩa vụ hợp tác thống nhất hóa (Đ37) và nghĩa vụ thông báo sai khác *comply or notify* (Đ38), nhưng hiệu lực ràng buộc trực tiếp với hãng bay tại VN thông qua cơ chế **nội luật hóa**.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 4,
      presenterIndex: 0,
      badge: 'MỤC 1 · CƠ SỞ PHÁP LÝ & TRÁCH NHIỆM',
      layout: 'two-col',
      title: '1.2. Luật HKDDVN số 130/2025/QH15 (Hiệu lực 01/07/2026)',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'ĐIỀU 9 · CĂN CỨ LUẬT TRỰC TIẾP VỀ TIẾNG ỒN',
          heading: 'Nghĩa vụ pháp lý & Hậu quả không tuân thủ',
          items: [
            '**Quy định (K1 & K2 Đ9):** Hoạt động HKDD phải giảm tác động xấu tới môi trường và **hạn chế tiếng ồn từ hoạt động của tàu bay**; tàu bay, động cơ, trang thiết bị cảng HK phải đạt QCVN hoặc tiêu chuẩn quốc tế.',
            '**Chủ thể & Thực thi:** Áp dụng với mọi tổ chức, cá nhân khai thác tàu bay/cảng HK; vi phạm bị từ chối cấp/gia hạn chứng chỉ hoặc xử phạt theo NĐ chuyên ngành.',
            '**Ý nghĩa:** Đặt nghĩa vụ kiểm soát tiếng ồn lên cấp **Luật có hiệu lực hiện hành (từ 01/07/2026)**, thay thế Luật 2006/2014.'
          ],
          icon: 'book',
          accent: 'amber'
        },
        {
          label: 'PHÂN BIỆT ĐIỀU 7 & BỒI THƯỜNG MẶT ĐẤT',
          heading: 'Không gán sai nội dung cho Điều 7',
          items: [
            '**Điều 7 (Phát triển công nghiệp HK):** Chỉ quy định nghiên cứu, chế tạo, bảo dưỡng tàu bay, động cơ, vật liệu, nhiên liệu chuyên ngành — **không quy định trực tiếp nghĩa vụ xử lý tiếng ồn**.',
            '**Bồi thường người thứ ba ở mặt đất:** Luật 130/2025 quy định trách nhiệm bồi thường thiệt hại do tàu bay đang bay gây ra & bắt buộc **mua bảo hiểm trách nhiệm dân sự**.'
          ],
          icon: 'shield',
          accent: 'cyan'
        }
      ],
      table: null,
      citation: 'Luật Hàng không dân dụng Việt Nam số 130/2025/QH15 (thông qua 10/12/2025, hiệu lực 01/07/2026)',
      citations: [
        { text: 'Luật HKDDVN 130/2025/QH15 (Đ7, Đ9)', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: '1. Nghị định & Điều luật Trách nhiệm',
      speakerNotes: [
        '- **Lưu ý đính chính quan trọng:** Trước giảng viên, cần phân biệt rạch ròi: **Điều 9** mới là điều khoản trực tiếp về bảo vệ môi trường & hạn chế tiếng ồn tàu bay; còn **Điều 7** nói về phát triển công nghiệp hàng không (chế tạo, bảo dưỡng, vật liệu, công nghệ số).',
        '- **Tại thời điểm 28/11/2026:** Luật **130/2025/QH15** đã có hiệu lực từ **01/07/2026**, chấm dứt hiệu lực của Luật HKDDVN 2006 (sửa đổi 2014).'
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
          label: 'LUẬT BVMT 72/2020 & NĐ 08/2022 – 05/2025',
          heading: 'Hành vi bị cấm & Điều kiện Giấy phép môi trường',
          items: [
            '**K4 Đ6 Luật BVMT 2020:** Nghiêm cấm gây tiếng ồn, độ rung vượt quá QCVN.',
            '**Điểm c K2 Đ30 NĐ 08/2022** (sửa bởi K12 Đ1 **NĐ 05/2025/NĐ-CP**): Chỉ bắt buộc **điều chỉnh Giấy phép môi trường (GPMT)** đối với *cơ sở thuộc đối tượng phải có GPMT* khi thay đổi nguồn phát sinh hoặc giá trị giới hạn tiếng ồn — **không phải mọi hoạt động gây ồn đều làm thủ tục GPMT**.'
          ],
          icon: 'scale',
          accent: 'cyan'
        },
        {
          label: 'NĐ 05/2021/NĐ-CP & BỘ MÁY NHÀ NƯỚC 2026',
          heading: 'Nghĩa vụ gốc tại Cảng HK & Thẩm quyền mới',
          items: [
            '**Khoản 14 Điều 6 NĐ 05/2021/NĐ-CP:** Quy định gốc ở cấp Nghị định buộc *Người khai thác cảng HK* lập bản đồ tiếng ồn gửi Cục HKVN, Cảng vụ HK & UBND tỉnh, phối hợp địa phương hạn chế ồn.',
            '**Bộ máy quản lý 28/11/2026:** **Bộ Xây dựng** (quản lý HKDD & Cục HKVN); **Bộ Nông nghiệp & Môi trường** (QCVN tiếng ồn); **Bộ Y tế** (QCVN lao động).'
          ],
          icon: 'court',
          accent: 'amber'
        }
      ],
      table: null,
      citation: 'Luật BVMT 2020 (K4 Đ6) · NĐ 08/2022 (sửa NĐ 05/2025) · NĐ 05/2021/NĐ-CP (K14 Đ6)',
      citations: [
        { text: 'Luật BVMT 2020 & NĐ 05/2025', type: 'VN', url: 'https://vanban.chinhphu.vn/' },
        { text: 'NĐ 05/2021/NĐ-CP (K14 Đ6)', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: '1. Nghị định & Điều luật Trách nhiệm',
      speakerNotes: [
        '- **Phân biệt chuẩn xác điều kiện GPMT:** Theo Điều 30 NĐ 08/2022 (sửa đổi bởi NĐ 05/2025), chỉ dự án/cơ sở thuộc đối tượng cấp GPMT (như hạ tầng cảng HK, khu bảo dưỡng/nhà máy đủ ngưỡng) khi thay đổi nguồn ồn hoặc giới hạn ồn mới phải điều chỉnh GPMT.',
        '- **Phân biệt NĐ 05/2021 vs TT 52/2022:** K14 Đ6 NĐ 05/2021 đặt ra **nghĩa vụ pháp lý gốc** lập và gửi bản đồ tiếng ồn cho Người khai thác cảng; Thông tư 52/2022/TT-BGTVT **hướng dẫn chi tiết kỹ thuật** (theo Doc 9911, QCVN).'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 6,
      presenterIndex: 0,
      badge: 'MỤC 1 · CƠ SỞ PHÁP LÝ & TRÁCH NHIỆM',
      layout: 'three-col',
      title: '1.4. Phân định Trách nhiệm Chủ thể (Thông tư 52/2022/TT-BGTVT)',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'ĐIỀU 3 & 6 · NGƯỜI KHAI THÁC TÀU BAY',
          heading: 'Hãng hàng không (Không tự tối ưu đường bay)',
          text: 'Bảo đảm tàu bay đạt chuẩn Annex 16 Vol I và mang **GCN tiếng ồn (Đ3)**; áp dụng công nghệ giảm ồn, phối hợp tối ưu giờ khởi hành giảm nổ máy chờ trên sân đỗ/đường lăn (Đ6).',
          icon: 'plane',
          accent: 'cyan'
        },
        {
          label: 'ĐIỀU 6, 8, 9 · NGƯỜI KHAI THÁC CẢNG HK',
          heading: 'Doanh nghiệp cảng & Cảng vụ / Cục HKVN',
          text: 'Phối hợp giảm nổ máy khu bay (Đ6); lập **bản đồ tiếng ồn (Đ8)**; lắp **giảm âm khu thử động cơ (Đ9)**. Cục HKVN & Cảng vụ HK kiểm tra, công bố danh mục và giám sát thực hiện.',
          icon: 'shield',
          accent: 'amber'
        },
        {
          label: 'ĐIỀU 6 · DOANH NGHIỆP BĐHĐ BAY',
          heading: 'VATM — Tối ưu Đường bay & Phương thức bay',
          text: 'Chính **doanh nghiệp cung cấp dịch vụ bảo đảm hoạt động bay** chịu trách nhiệm tối ưu hóa đường bay, phương thức bay và quỹ đạo cất – hạ cánh nhằm giảm ồn xuống dân cư.',
          icon: 'gear',
          accent: 'green'
        }
      ],
      table: null,
      citation: 'Thông tư 52/2022/TT-BGTVT (Điều 3, 6, 8, 9 — thay thế TT 53/2012 & VBHN 20/VBHN-BGTVT)',
      citations: [
        { text: 'Thông tư 52/2022/TT-BGTVT', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: '1. Nghị định & Điều luật Trách nhiệm',
      speakerNotes: [
        '- **Điểm dễ bị giảng viên hỏi vặn:** Không được gán toàn bộ việc "tối ưu đường bay" cho hãng hàng không! Theo **Điều 6 TT 52/2022**, trách nhiệm tối ưu đường bay, phương thức bay cất – hạ cánh thuộc về **Doanh nghiệp cung cấp dịch vụ BĐHĐ bay (VATM)**; hãng bay chịu trách nhiệm công nghệ tàu bay và tối ưu giờ khởi hành để giảm nổ máy chờ.',
        '- **Cơ quan nhà nước:** Cục HKVN xác định danh mục cảng lập bản đồ & giám sát; Cảng vụ HK tiếp nhận bản đồ & giám sát trật tự môi trường khu vực lân cận cùng UBND.'
      ].join('\n'),
      transitionCue: null
    },

    /* ============== MỤC 2: ĐO LƯỜNG, QUAN TRẮC & BẢN ĐỒ (S07–S09) ============== */
    {
      id: 7,
      presenterIndex: 0,
      badge: 'MỤC 2 · ĐO LƯỜNG & BẢN ĐỒ TIẾNG ỒN',
      layout: 'big-stat',
      title: '2.1. Các Chỉ số Đo Tiếng ồn & Khuyến nghị WHO (2018)',
      subtitle: null,
      heroStat: [
        { value: '< 45 dB', label: 'Khuyến nghị sức khỏe WHO Lden (không phải chuẩn phạt VN)', accent: 'amber' },
        { value: '< 40 dB', label: 'Khuyến nghị sức khỏe WHO Lnight (bảo vệ giấc ngủ)', accent: 'red' }
      ],
      blocks: [
        {
          heading: 'Không đánh đồng các chỉ số khác bản chất hệ đo',
          text: '**EPNdB** đo chứng nhận tàu bay tại 3 điểm (*Lateral, Flyover, Approach* — xét dải tần thuần & thời lượng). **dB(A) / LAmax / SEL** đo mức âm trọng số A & tổng năng lượng 1 sự kiện cất/hạ cánh.',
          icon: 'sound',
          accent: 'cyan'
        },
        {
          heading: 'Chỉ số tích lũy Lden / Lnight & Giá trị pháp lý WHO',
          text: '**Lden / Lnight** đánh giá phơi nhiễm cộng đồng 24h (phạt +5 dB tối, +10 dB đêm). Ngưỡng **WHO 2018 (45 / 40 dB)** là **khuyến nghị y tế công cộng**, tuyệt đối không dùng thay ngưỡng xử phạt VPHC của Việt Nam.',
          icon: 'clock',
          accent: 'amber'
        }
      ],
      table: null,
      citation: 'ICAO Annex 16 Vol I (EPNdB, LAmax, SEL) · WHO Environmental Noise Guidelines (2018)',
      citations: [
        { text: 'ICAO Annex 16 Vol I', type: 'INTL', url: 'https://www.icao.int/' },
        { text: 'WHO Guidelines 2018 (who.int)', type: 'INTL', url: 'https://www.who.int/' }
      ],
      cameraLabel: '2. Phương pháp Đo & Bản đồ Tiếng ồn',
      speakerNotes: [
        '- **Lưu ý học thuật:** Tuyệt đối không so sánh trực tiếp số **EPNdB** với **dB(A)** hay **Lden** như cùng một thước đo: *EPNdB* là thước đo cấp phép loại tàu bay; *dBA / SEL* đo sự kiện đơn ngoài hiện trường; *Lden / Lnight* đo tích lũy dài hạn cộng đồng.',
        '- **Acoustic Simulator:** Bấm nghe thử 3 ngưỡng tương đối để cảm nhận sự khác biệt giữa nền đô thị (~60 dB), máy bay thế hệ mới (~85 dB) và phản lực cự ly gần (~135 dB).'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 8,
      presenterIndex: 0,
      badge: 'MỤC 2 · ĐO LƯỜNG & BẢN ĐỒ TIẾNG ỒN',
      layout: 'two-col',
      title: '2.2. Quan trắc & Lập Bản đồ Tiếng ồn (Đ8 TT 52/2022 & Doc 9911)',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'QĐ 554/QĐ-CHK (15/03/2019) & DOC 9911',
          heading: 'Quy trình Kỹ thuật Quan trắc & Đường đẳng âm',
          items: [
            '**QĐ 554/QĐ-CHK** (*Sổ tay hướng dẫn quan trắc & đánh giá tiếng ồn tàu bay xung quanh cảng HK, sân bay* của Cục HKVN): Chuẩn hóa vị trí đặt trạm đo & thu thập số liệu thực địa.',
            '**ICAO Doc 9911** (*Recommended Method for Computing Noise Contours Around Airports*): Cung cấp phương pháp toán học & cơ sở dữ liệu **ANP** tính đường đẳng âm (*không ép buộc duy nhất một phần mềm cụ thể*).'
          ],
          icon: 'gear',
          accent: 'cyan'
        },
        {
          label: 'PHÂN TÍCH PHÁP LÝ 5 BƯỚC · ĐIỀU 8 TT 52/2022',
          heading: 'Quy định → Chủ thể → Thực hiện → Hậu quả → Ý nghĩa',
          items: [
            '**Chủ thể & Thực hiện:** *Người khai thác cảng HK* liền kề dân cư lập bản đồ theo Doc 9911 (đối chiếu QCVN & VSLĐ), gửi **Cục HKVN, Cảng vụ HK & UBND cấp tỉnh**.',
            '**Hậu quả & Ý nghĩa:** Thiếu bản đồ phạt **40–60 triệu** (K6 Đ15 NĐ 162/2018); ý nghĩa cốt lõi là tạo **căn cứ khoa học để giám sát và quy hoạch sử dụng đất** quanh sân bay.'
          ],
          icon: 'book',
          accent: 'amber'
        }
      ],
      table: null,
      citation: 'Điều 8 TT 52/2022/TT-BGTVT · K14 Đ6 NĐ 05/2021 · QĐ 554/QĐ-CHK (15/03/2019) · ICAO Doc 9911',
      citations: [
        { text: 'TT 52/2022 & NĐ 05/2021', type: 'VN', url: 'https://vanban.chinhphu.vn/' },
        { text: 'ICAO Doc 9911', type: 'INTL', url: 'https://www.icao.int/' }
      ],
      cameraLabel: '2. Phương pháp Đo & Bản đồ Tiếng ồn',
      speakerNotes: [
        '- **Trình bày đúng mạch 5 bước khi bảo vệ trước giảng viên:** (1) Đ8 TT 52/2022 buộc cảng HK liền kề dân cư lập bản đồ; (2) Chủ thể là Người khai thác cảng; (3) Cách làm theo ICAO Doc 9911 & QĐ 554/QĐ-CHK; (4) Hậu quả không làm bị phạt 40–60 triệu theo K6 Đ15 NĐ 162/2018; (5) Ý nghĩa giúp UBND cấp tỉnh khoanh vùng quy hoạch dân cư, trường học, bệnh viện.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 9,
      presenterIndex: 0,
      badge: 'MỤC 2 · ĐO LƯỜNG & BẢN ĐỒ TIẾNG ỒN',
      layout: 'stat-table',
      title: '2.3. QCVN 26:2025/BNNMT & Phạm vi Áp dụng Pháp lý với Sân bay',
      subtitle: null,
      heroStat: [
        { value: '55 / 50 / 45', unit: 'dBA', label: 'Khu vực B (Bảng 1/3 — nguồn mặt đất & tham chiếu bản đồ ồn)', accent: 'amber' }
      ],
      blocks: [
        {
          heading: 'Không mặc định 55/50/45 dBA là chuẩn phạt tàu bay bay qua',
          text: '**Bảng 5 (Mục 2.4 QCVN 26:2025)** về *phương tiện giao thông* **chỉ quy định Đường bộ (68/58–73/63 dBA) & Đường sắt (70/60–75/65 dBA) — không quy định giới hạn riêng cho tàu bay**. Bảng 1/3 áp dụng cho cơ sở/nguồn mặt đất (Khu E gồm Nhà ga HK) & tham chiếu lập bản đồ ồn (Đ8 TT 52/2022).',
          icon: 'scale',
          accent: 'red'
        },
        {
          heading: 'Lộ trình chuyển tiếp & Vệ sinh lao động (QCVN 24:2016/BYT)',
          text: 'Cơ sở cũ tiếp tục QCVN 26:2010 đến hết **31/12/2026**, bắt buộc **QCVN 26:2025** từ **01/01/2027**. Môi trường lao động trong sân bay do **QCVN 24:2016/BYT** điều chỉnh riêng (≤ 85 dBA / 8h).',
          icon: 'shield',
          accent: 'green'
        }
      ],
      table: {
        headers: ['Bảng / Phạm vi QCVN 26:2025/BNNMT', 'Ngày (06–18h)', 'Tối (18–22h)', 'Đêm (22–06h)'],
        rows: [
          ['Bảng 1: Khu A (Trường học, bệnh viện) — SXKD/DV', '50 dBA', '45 dBA', '40 dBA'],
          ['Bảng 1: Khu B (Nhà ở, lưu trú) — SXKD/DV', '55 dBA', '50 dBA', '45 dBA'],
          ['Bảng 5: Đường bộ (Khu A–C) / (Khu D–E)', '68 / 73 dBA', '—', '58 / 63 dBA']
        ]
      },
      citation: 'QCVN 26:2025/BNNMT (01-bnnmt-1.pdf · TT 01/2025/TT-BNNMT) · QCVN 24:2016/BYT',
      citations: [
        { text: 'QCVN 26:2025 PDF gốc (chinhphu.vn)', type: 'VN', url: 'https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/5/01-bnnmt-1.pdf' }
      ],
      cameraLabel: '2. Phương pháp Đo & Bản đồ Tiếng ồn',
      speakerNotes: [
        '- **Điểm sáng lập luận pháp lý (vượt chuẩn cũ):** Đọc trực tiếp PDF gốc `01-bnnmt-1.pdf` cho thấy QCVN 26:2025 chỉ quy định tiếng ồn từ *cơ sở SXKD-DV, công trường, dân sinh, giao thông đường bộ & đường sắt (Bảng 5)* — **chưa có bảng giới hạn riêng cho tàu bay đang bay**.',
        '- **Mối liên hệ với Đ8 TT 52/2022:** Vì vậy, mức `55/50/45 dBA` Khu B được dùng hợp pháp để **(1)** kiểm soát nguồn cố định/thử động cơ mặt đất tại sân bay và **(2)** làm đường đẳng âm tham chiếu trên Bản đồ tiếng ồn phục vụ quy hoạch.'
      ].join('\n'),
      transitionCue:
        'Chuyển giao sang Cơ phó 1 (Nguyễn Thiện Dũng): "Trên mặt đất, bản đồ và QCVN giúp khoanh vùng tác động; vậy bản thân từng loại tàu bay bị kiểm soát tiếng ồn bằng tiêu chuẩn pháp lý nào trước khi được cấp phép bay? Mời Cơ phó Nguyễn Thiện Dũng trình bày Mục 3!"'
    },

    /* ============== MỤC 3: TIÊU CHUẨN TIẾNG ỒN ĐỐI VỚI TÀU BAY (S10–S12) ============== */
    {
      id: 10,
      presenterIndex: 1,
      badge: 'MỤC 3 · TIÊU CHUẨN TIẾNG ỒN TÀU BAY',
      layout: 'big-stat',
      title: '3.1. Cơ chế Kiểm soát Tại nguồn: Annex 16 Vol I (Ch. 2 → 14)',
      subtitle: null,
      heroStat: [
        { value: '−17', unit: 'EPNdB', label: 'Chapter 14 giảm tích lũy tại 3 điểm đo so với Chapter 3', accent: 'cyan' }
      ],
      blocks: [
        {
          heading: 'Kiểm soát ngay từ khâu thiết kế — phụ thuộc MTOM & số động cơ',
          text: 'Thay vì ấn định một mức dB(A) cứng cho mọi máy bay, **Annex 16 Vol I** tính ngưỡng tối đa cho phép theo **Khối lượng cất cánh tối đa (MTOM)** và số động cơ tại 3 pha đo chuẩn (*Lateral, Flyover, Approach*).',
          icon: 'scale',
          accent: 'amber'
        },
        {
          heading: 'Lộ trình siết chuẩn từ Chapter 2 → 3 → 4 → 14',
          text: 'Chapter 2 (tàu bay cũ) đã chấm dứt khai thác thương mại; **Chapter 4** (từ 01/01/2006) giảm ≥ 10 EPNdB so với Ch.3; **Chapter 14** (2017/2020) giảm thêm ≥ 7 EPNdB (tổng ≥ 17 EPNdB).',
          icon: 'sound',
          accent: 'green'
        }
      ],
      table: null,
      citation: 'ICAO Annex 16 Volume I (Part II, Chapters 2, 3, 4, 14) · Điều 3 TT 52/2022',
      citations: [
        { text: 'ICAO Annex 16 Vol I', type: 'INTL', url: 'https://store.icao.int/en/annexes/annex-16' }
      ],
      cameraLabel: '3. Tiêu chuẩn Tiếng ồn Từng Loại Máy bay',
      speakerNotes: [
        '- **Mục tiêu Mục 3:** Giúp người nghe hiểu tiếng ồn hàng không không đợi máy bay bay mới xử lý, mà được **chặn từ gốc ở giai đoạn thiết kế – cấp Giấy chứng nhận loại**.',
        '- **Acoustic Simulator:** Cho lớp nghe nhanh sự suy giảm từ ngưỡng ồn phản lực cũ khi cất cánh sang tàu bay đạt chuẩn **Chapter 14**.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 11,
      presenterIndex: 1,
      badge: 'MỤC 3 · TIÊU CHUẨN TIẾNG ỒN TÀU BAY',
      layout: 'stat-table',
      title: '3.2. Phân loại Tiêu chuẩn theo Từng Loại Tàu bay (Annex 16 Vol I)',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          heading: 'Ý nghĩa pháp lý của ngưỡng tách 8.618 kg (19.000 lb)',
          text: 'Tàu bay phản lực và cánh quạt lớn (`MTOM > 8.618 kg`) ảnh hưởng cộng đồng rộng nên phải đo phức hợp **EPNdB** tại 3 điểm; tàu bay cánh quạt nhẹ (`≤ 8.618 kg`) đơn giản hóa bằng **dB(A) LAmax**.',
          icon: 'book',
          accent: 'cyan'
        },
        {
          heading: 'Đặc thù chứng nhận Trực thăng (Ch. 8 & Ch. 11)',
          text: 'Do phát ra tiếng đập cánh quay đặc trưng khi tiếp cận/bay bằng, trực thăng phân theo ngưỡng `3.175 kg`: dùng **EPNdB** (Ch. 8) hoặc **dB(A) SEL** (Ch. 11) tại các pha bay riêng.',
          icon: 'plane',
          accent: 'amber'
        }
      ],
      table: {
        headers: ['Nhóm tàu bay (Annex 16 Vol I)', 'Chương áp dụng', 'Đơn vị & Cơ chế đo'],
        rows: [
          ['Tàu bay phản lực cận âm', 'Chapter 2, 3, 4 & 14', 'EPNdB (3 điểm theo MTOM & động cơ)'],
          ['Tàu bay cánh quạt > 8.618 kg', 'Chapter 3, 4, 5 & 14', 'EPNdB (3 điểm — chuẩn tương đương phản lực)'],
          ['Tàu bay cánh quạt ≤ 8.618 kg', 'Chapter 6 & Chapter 10', 'dB(A) LAmax (1 điểm cất cánh / bay qua)'],
          ['Trực thăng (> 3.175 kg / ≤ 3.175 kg)', 'Chapter 8 · Chapter 11', 'EPNdB (Ch. 8) / SEL dB(A) (Ch. 11)']
        ]
      },
      citation: 'ICAO Annex 16 Vol I (Part II) · Điều 3 TT 52/2022/TT-BGTVT · Phần 21 Bộ QCATHK',
      citations: [
        { text: 'ICAO Annex 16 Vol I', type: 'INTL', url: 'https://www.icao.int/' }
      ],
      cameraLabel: '3. Tiêu chuẩn Tiếng ồn Từng Loại Máy bay',
      speakerNotes: [
        '- **Trọng tâm luật học:** Không biến mục này thành bài giảng khí động học; điểm cốt lõi là hiểu tại sao Annex 16 chia ngưỡng khối lượng (`8.618 kg` và `3.175 kg`) để gắn phương pháp đo tương xứng với mức độ gây ồn cho cộng đồng.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 12,
      presenterIndex: 1,
      badge: 'MỤC 3 · TIÊU CHUẨN TIẾNG ỒN TÀU BAY',
      layout: 'two-col',
      title: '3.3. Tàu bay Siêu thanh & Cơ chế Cấp Giấy chứng nhận Tiếng ồn',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'PHÂN TÍCH PHÁP LÝ 5 BƯỚC · GCN TIẾNG ỒN',
          heading: 'Điều 3 TT 52/2022 & Điều 4.033 TT 01/2011',
          items: [
            '**Quy định & Chủ thể:** Mọi tàu bay khai thác tại VN (do hãng VN khai thác hoặc mang quốc tịch VN) phải có **GCN tiếng ồn** do **Cục HKVN** cấp hoặc công nhận.',
            '**Thực thi & Điều kiện:** Đáp ứng giới hạn Part 2 Vol I Annex 16 (theo Giấy chứng nhận loại) và trạng thái an toàn; gia hạn đồng thời với **GCN đủ điều kiện bay**.',
            '**Hậu quả & Ý nghĩa:** Thiếu hoặc vượt giới hạn GCN bị xử phạt theo Đ14 NĐ 162/2018 — tạo *"hàng rào kỹ thuật pháp lý"* chặn tàu bay quá ồn ngay từ khâu đăng ký khai thác.'
          ],
          icon: 'book',
          accent: 'cyan'
        },
        {
          label: 'CHƯƠNG 12 ANNEX 16 VOL I',
          heading: 'Kiểm soát Tàu bay Siêu thanh & Sonic Boom',
          items: [
            'Chapter 12 điều chỉnh tiếng ồn cất/hạ cánh của tàu bay siêu thanh thương mại.',
            'Yêu cầu đặc biệt về kiểm soát **sóng xung kích siêu thanh (sonic boom)** — hạn chế bay vượt tốc độ âm thanh trên đất liền để tránh gây rung chấn, vỡ kết cấu và ảnh hưởng mặt đất.'
          ],
          icon: 'plane',
          accent: 'amber'
        }
      ],
      table: null,
      citation: 'Điều 3 TT 52/2022 · Điều 4.033 Phần 4 TT 01/2011/TT-BGTVT · Phần 21 Bộ QCATHK · Annex 16 Ch. 12',
      citations: [
        { text: 'TT 01/2011/TT-BGTVT (Đ4.033)', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: '3. Tiêu chuẩn Tiếng ồn Từng Loại Máy bay',
      speakerNotes: [
        '- **Cần phân biệt:** Giấy chứng nhận đủ điều kiện bay (*CofA*) chứng nhận an toàn kỹ thuật bay; **Giấy chứng nhận tiếng ồn** là văn bản pháp lý riêng chứng nhận tàu bay đáp ứng giới hạn tiếng ồn Annex 16. Cả hai được cấp/gia hạn đồng thời nhưng thiếu GCN tiếng ồn vẫn là hành vi vi phạm độc lập.'
      ].join('\n'),
      transitionCue: null
    },

    /* ============== MỤC 4: TRÁCH NHIỆM PHÁP LÝ, XỬ PHẠT & BỒI THƯỜNG (S13–S15) ============== */
    {
      id: 13,
      presenterIndex: 1,
      badge: 'MỤC 4 · TRÁCH NHIỆM PHÁP LÝ & XỬ PHẠT',
      layout: 'two-col',
      title: '4.1. Xử phạt Chuyên ngành Hàng không (NĐ 162/2018 & Sửa đổi 2026)',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'ĐIỀU 14 · VI PHẠM KHAI THÁC TÀU BAY (NGOẠI LỆ K1 Đ3)',
          heading: 'Chủ thể: Người khai thác tàu bay',
          items: [
            '**Điểm b K1 Đ14 (vượt giới hạn trong GCN tiếng ồn):** Ghi mức **10 – 20 triệu đồng**; do điểm b K1 Đ14 thuộc danh sách **ngoại lệ cá nhân tại K1 Đ3**, **Tổ chức phạt ×2 = 20 – 40 triệu đồng**.',
            '**Điểm a K2 Đ14 (không có GCN tiếng ồn):** Ghi mức **20 – 40 triệu đồng** (cũng thuộc ngoại lệ K1 Đ3), **Tổ chức phạt ×2 = 40 – 80 triệu đồng**.'
          ],
          icon: 'plane',
          accent: 'amber'
        },
        {
          label: 'ĐIỀU 15 · VI PHẠM TẠI CẢNG HK (MỨC TỔ CHỨC K1 Đ3)',
          heading: 'Chủ thể: Người khai thác cảng HK & Cảng HK',
          items: [
            '**Khoản 6 Điều 15:** Khai thác cảng HK không có bản đồ tiếng ồn hoặc giải pháp hạn chế ồn phạt **40 – 60 triệu** *(không thuộc ngoại lệ — là mức Tổ chức)*.',
            '**Khoản 7 Điều 15:** Đưa cảng HK vào khai thác thiếu hạ tầng kỹ thuật BVMT phạt **80 – 100 triệu đồng** *(Tổ chức)*.',
            '**Cập nhật 28/11/2026:** NĐ 123/2021 & **NĐ 17/2026/NĐ-CP** (eff. 01/03/2026; `02/VBHN-BXD`) điều chỉnh **thẩm quyền xử phạt**, giữ nguyên khung tiền Đ14–15.'
          ],
          icon: 'shield',
          accent: 'cyan'
        }
      ],
      table: null,
      citation: 'NĐ 162/2018/NĐ-CP (K1 Đ3, Đ14, Đ15) · Sửa đổi bởi NĐ 123/2021, NĐ 282/2025 & NĐ 17/2026/NĐ-CP',
      citations: [
        { text: 'NĐ 162/2018 & NĐ 17/2026 (02/VBHN-BXD)', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: '4. Mức Xử phạt Vi phạm Tiếng ồn HK',
      speakerNotes: [
        '- **Điểm cực kỳ chính xác về luật học:** Khoản 1 Điều 3 NĐ 162/2018 đặt nguyên tắc chung mức phạt Chương II là cho *tổ chức*, **TRỪ** một số điểm cụ thể — trong đó có **điểm b K1 Đ14** và **điểm a K2 Đ14** (nên 2 mức ở Đ14 thực chất là mức *cá nhân*, tổ chức phải **nhân đôi** thành `20–40 tr` và `40–80 tr`). Ngược lại **K6 & K7 Đ15** không nằm trong danh sách trừ nên là mức *tổ chức* sẵn.',
        '- **Cập nhật NĐ 17/2026/NĐ-CP:** Hiệu lực 01/03/2026 kiện toàn thẩm quyền Thanh tra, Cảng vụ HK, Công an nhân dân theo bộ máy mới.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 14,
      presenterIndex: 1,
      badge: 'MỤC 4 · TRÁCH NHIỆM PHÁP LÝ & XỬ PHẠT',
      layout: 'two-col',
      title: '4.2. Xử phạt Môi trường (Đ22 NĐ 45/2022) & Phân ranh Áp dụng',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'ĐIỀU 22 & K2 Đ6 NĐ 45/2022/NĐ-CP',
          heading: 'Xử phạt vượt QCVN (Cá nhân · Tổ chức ×2)',
          items: [
            '**10 khung phạt (Đ22):** Từ **Cảnh cáo** (`< 2 dBA`), `1–5 tr` (`2–<5 dBA`), đến **140 – 160 triệu** (`≥ 40 dBA`) với cá nhân; **Tổ chức ×2 tối đa 280 – 320 triệu đồng** (K2 Đ6).',
            '**Bổ sung & Khắc phục:** Đình chỉ **3–6 tháng** (`10–<30 dBA`), **6–12 tháng** (`≥ 30 dBA`); buộc giảm ồn đạt QCVN & **trả phí đo đạc, giám định**.'
          ],
          icon: 'court',
          accent: 'red'
        },
        {
          label: 'SO SÁNH PHÂN RANH & KHÔNG PHẠT TRÙNG',
          heading: 'NĐ 162/2018 vs NĐ 45/2022 (Luật XLVPHC)',
          items: [
            '**Điểm d K1 Đ3 Luật XLVPHC:** *Một hành vi VPHC chỉ bị xử phạt một lần* — **không tự động phạt hai lần cùng một hành vi**.',
            '**Phân ranh:** **NĐ 162/2018** xử phạt *hành vi thủ tục/chứng nhận chuyên ngành HK* (thiếu/vượt GCN ồn, thiếu bản đồ ồn); **NĐ 45/2022** xử phạt *hành vi gây ồn vượt QCVN 26:2025* đối với nguồn mặt đất thuộc phạm vi điều chỉnh QCVN.'
          ],
          icon: 'scale',
          accent: 'amber'
        }
      ],
      table: null,
      citation: 'Điều 22 & K2 Đ6 NĐ 45/2022/NĐ-CP · Điểm d K1 Đ3 Luật Xử lý VPHC 2012 (sửa 2020)',
      citations: [
        { text: 'NĐ 45/2022/NĐ-CP (Điều 6, Điều 22)', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: '4. Mức Xử phạt Vi phạm Tiếng ồn HK',
      speakerNotes: [
        '- **Trả lời đúng trọng tâm câu hỏi "Chồng chéo thì xử lý sao?":** Nhấn mạnh nguyên tắc **không phạt trùng (điểm d K1 Đ3 Luật XLVPHC)**. Nếu cảng thiếu bản đồ ồn thì phạt theo K6 Đ15 NĐ 162/2018; nếu khu bảo dưỡng/thử động cơ phát ồn ra Khu B vượt QCVN 26:2025 từ 2 dBA trở lên thì xử lý theo Đ22 NĐ 45/2022. Hai hành vi khác nhau mới xử phạt độc lập về từng hành vi.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 15,
      presenterIndex: 1,
      badge: 'MỤC 4 · TRÁCH NHIỆM PHÁP LÝ & XỬ PHẠT',
      layout: 'two-col',
      title: '4.3. Bồi thường Dân sự, Rome 1952 & Tình huống Minh họa',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'TRÁCH NHIỆM DÂN SỰ & CÔNG ƯỚC ROME 1952',
          heading: 'Điều kiện Bồi thường (Không mặc định tự động)',
          items: [
            '**Công ước Rome 1952 (Đ1.1):** **Miễn trừ** trách nhiệm nếu thiệt hại chỉ phát sinh do *việc tàu bay bay qua không phận bình thường tuân thủ quy tắc không lưu ("mere passage")* — do đó **tiếng ồn thông thường không đương nhiên dẫn tới bồi thường**; mặt khác **Việt Nam chưa là thành viên**.',
            '**Tại Việt Nam (Luật 130/2025 & Đ584, Đ601 BLDS 2015):** Người thứ ba mặt đất chỉ đòi được bồi thường khi chứng minh **thiệt hại thực tế** + **quan hệ nhân quả** trực tiếp.'
          ],
          icon: 'scale',
          accent: 'cyan'
        },
        {
          label: 'TÌNH HUỐNG PHÁP LÝ MINH HỌA',
          heading: 'Thử động cơ sân đỗ ban đêm vượt 12 dBA tại Khu B',
          items: [
            '**Bối cảnh:** Xưởng bảo dưỡng sân bay thử động cơ ban đêm không có vách giảm âm (*vi phạm Đ9 TT 52/2022*), đo tại khu dân cư B vượt **12 dBA**.',
            '**Hậu quả pháp lý:** Cảng/đơn vị vi phạm bị phạt **40–80 triệu đồng** (tổ chức `×2` khung `20–40 tr` tại K5 Đ22 NĐ 45/2022), **đình chỉ hoạt động gây ồn 3–6 tháng**, chịu **chi phí đo đạc** và đối mặt yêu cầu **bồi thường dân sự** nếu dân chứng minh được thiệt hại.'
          ],
          icon: 'lock',
          accent: 'red'
        }
      ],
      table: null,
      citation: 'Đ584, Đ601 BLDS 2015 · Luật 130/2025/QH15 · Công ước Rome 1952 (Đ1 Khoản 1)',
      citations: [
        { text: 'BLDS 2015 & Luật 130/2025', type: 'VN', url: 'https://vanban.chinhphu.vn/' },
        { text: 'Rome Convention 1952 (Art. 1)', type: 'INTL', url: 'https://www.icao.int/' }
      ],
      cameraLabel: '4. Mức Xử phạt Vi phạm Tiếng ồn HK',
      speakerNotes: [
        '- **Đính chính quan trọng về Rome 1952:** Nhiều bài viết nhầm tưởng cứ có tiếng ồn là đòi được tiền theo Rome 1952. Thực tế, **Điều 1(1) Rome 1952** ngoại trừ thiệt hại từ *mere passage* hợp pháp; tiếng ồn chỉ có thể xem xét ngoài ngoại lệ khi gây hư hại vật chất bất thường (như sóng nổ siêu thanh), và **Việt Nam không phải quốc gia thành viên** nên giải quyết theo **Luật HKDDVN & BLDS 2015**.'
      ].join('\n'),
      transitionCue:
        'Chuyển giao sang Cơ phó 2 (Hoàng Kim Đức Thắng): "Chế tài nghiêm khắc nhưng không phải lúc nào cũng giải quyết được xung đột nếu không xử lý từ gốc công nghệ, khai thác và quy hoạch. Xin mời Cơ phó Hoàng Kim Đức Thắng trình bày Mục 5 & Mục 6!"'
    },

    /* ============== MỤC 5: CÁC BIỆN PHÁP GIẢM THIỂU TIẾNG ỒN (S16–S18) ============== */
    {
      id: 16,
      presenterIndex: 2,
      badge: 'MỤC 5 · BIỆN PHÁP GIẢM THIỂU TIẾNG ỒN',
      layout: 'process-4',
      title: '5.1. Chiến lược Balanced Approach (ICAO Doc 9829)',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'TRỤ CỘT 01 · NGUỒN PHÁT',
          heading: 'Giảm tiếng ồn tại nguồn',
          text: 'Thúc đẩy đội tàu bay đạt chuẩn **Chapter 4 / Chapter 14** & lắp đặt thiết bị tiêu âm (Đ3 TT 52/2022).',
          icon: 'gear',
          accent: 'cyan'
        },
        {
          label: 'TRỤ CỘT 02 · QUY HOẠCH',
          heading: 'Quản lý sử dụng đất',
          text: 'Dựa vào **bản đồ tiếng ồn (Đ8 TT 52/2022)** phân vùng xây dựng, giữ vành đai đệm & cách âm công trình.',
          icon: 'shield',
          accent: 'green'
        },
        {
          label: 'TRỤ CỘT 03 · KHAI THÁC',
          heading: 'Phương thức bay giảm ồn',
          text: '**VATM & Hãng bay** phối hợp áp dụng tiếp cận **CDO**, cất cánh **NADP**, phân luồng tránh dân cư (Đ6 TT 52/2022).',
          icon: 'plane',
          accent: 'amber'
        },
        {
          label: 'TRỤ CỘT 04 · BIỆN PHÁP CUỐI',
          heading: 'Hạn chế khai thác',
          text: 'Giới nghiêm bay đêm / cắt trần chuyến — **CHỈ áp dụng sau cùng** khi 3 trụ cột trên không đủ hiệu quả chi phí.',
          icon: 'lock',
          accent: 'red'
        }
      ],
      table: null,
      citation: 'ICAO Doc 9829 — Guidance on the Balanced Approach to Aircraft Noise Management',
      citations: [
        { text: 'ICAO Doc 9829 (Balanced Approach)', type: 'INTL', url: 'https://www.icao.int/' }
      ],
      cameraLabel: '5. Biện pháp Giảm thiểu Tiếng ồn',
      speakerNotes: [
        '- **Lập luận cốt lõi của Doc 9829:** Tránh để chính quyền địa phương tùy tiện "cấm bay/cắt chuyến" gây thiệt hại kinh tế vận tải quốc tế; mọi hạn chế khai thác ở Trụ cột 4 phải chứng minh đã đánh giá đầy đủ hiệu quả của 3 trụ cột đầu tiên.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 17,
      presenterIndex: 2,
      badge: 'MỤC 5 · BIỆN PHÁP GIẢM THIỂU TIẾNG ỒN',
      layout: 'two-col',
      title: '5.2. Biện pháp Kỹ thuật Tại nguồn & Hạ tầng Sân bay',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'NGUỒN PHÁT TRÊN TÀU BAY (Đ3 TT 52/2022)',
          heading: 'High-Bypass Turbofan & Ống xả Chevron',
          items: [
            '**High-Bypass Turbofan:** Dòng khí lạnh bao quanh làm giảm tốc độ dòng phụt lõi nóng — triệt tiêu nguồn ồn phản lực chính.',
            '**Răng cưa Chevron & Lót tiêu âm:** Trộn dòng khí êm hơn, giảm cộng hưởng tần số thấp để đạt chứng nhận **Chapter 14**.'
          ],
          icon: 'gear',
          accent: 'cyan'
        },
        {
          label: 'TRÁCH NHIỆM CẢNG HK (Đ9 TT 52/2022)',
          heading: 'Kiểm soát Kỹ thuật tại Khu Thử Động cơ',
          items: [
            '**Quy định & Chủ thể:** *Người khai thác cảng HK* phải bố trí khu thử động cơ độc lập và trang bị **tường/vách giảm âm (noise barriers)**.',
            '**Ý nghĩa pháp lý:** Ngăn tiếng ồn cường độ cực cao khi chạy kiểm tra động cơ tĩnh lan sang khu dân cư và đảm bảo **QCVN 24:2016/BYT** cho nhân viên.'
          ],
          icon: 'shield',
          accent: 'green'
        }
      ],
      table: null,
      citation: 'Điều 3 & Điều 9 Thông tư 52/2022/TT-BGTVT · Trụ cột 1 ICAO Doc 9829',
      citations: [
        { text: 'Điều 9 Thông tư 52/2022/TT-BGTVT', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: '5. Biện pháp Giảm thiểu Tiếng ồn',
      speakerNotes: [
        '- **Kết nối kỹ thuật – pháp lý:** Sinh viên Kỹ thuật Hàng không giải thích ngắn gọn *High-Bypass* và *Chevron* để thấy **công nghệ chính là công cụ giúp tàu bay vượt qua ngưỡng pháp lý Chapter 14**, còn vách giảm âm là công cụ giúp Cảng HK tuân thủ **Điều 9 TT 52/2022**.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 18,
      presenterIndex: 2,
      badge: 'MỤC 5 · BIỆN PHÁP GIẢM THIỂU TIẾNG ỒN',
      layout: 'two-col',
      title: '5.3. Phương thức Khai thác (CDO/NADP) & Quy hoạch Đất đai',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'VAI TRÒ VATM & HÃNG BAY (Đ6 TT 52/2022)',
          heading: 'Khai thác Đường bay & Cất hạ cánh Giảm ồn',
          items: [
            '**VATM (Đơn vị BĐHĐ bay):** Thiết kế quỹ đạo tiếp cận **CDO** (*lướt liên tục ở lực đẩy thấp, bỏ bay bằng từng bậc gây gầm động cơ*) và đường cất cánh **NADP 1/2** tránh vùng đông dân.',
            '**Hãng bay & Cảng:** Rút ngắn thời gian nổ máy chờ trên sân đỗ, dùng điện mặt đất thay APU.'
          ],
          icon: 'plane',
          accent: 'cyan'
        },
        {
          label: 'VAI TRÒ UBND & CẢNG HK (Đ8 TT 52/2022)',
          heading: 'Quy hoạch Vùng đệm & Sử dụng đất',
          items: [
            '**UBND cấp tỉnh** dựa trên **bản đồ tiếng ồn** nhận từ Cảng HK để hạn chế cấp phép xây dựng nhà ở, trường học, bệnh viện trong đường đẳng âm cao.',
            'Ưu tiên chuyển đổi hành lang đầu đường băng thành vành đai cây xanh, kho bãi, khu cách âm tiêu chuẩn.'
          ],
          icon: 'book',
          accent: 'amber'
        }
      ],
      table: null,
      citation: 'Điều 6 & 8 Thông tư 52/2022/TT-BGTVT · ICAO Doc 9829 (Trụ cột 2 & 3)',
      citations: [
        { text: 'ICAO Doc 9829', type: 'INTL', url: 'https://www.icao.int/' }
      ],
      cameraLabel: '5. Biện pháp Giảm thiểu Tiếng ồn',
      speakerNotes: [
        '- **Phân vai chính xác:** Khẳng định lại với lớp: thiết kế phương thức CDO/NADP và dẫn đường bay là nhiệm vụ của **VATM** phối hợp **phi công/hãng bay**; còn quy hoạch đất đai vùng đệm chỉ hiệu quả khi có **UBND địa phương** tham gia từ bước đọc bản đồ tiếng ồn.'
      ].join('\n'),
      transitionCue: null
    },

    /* ============== MỤC 6: ÁN LỆ QUỐC TẾ & THỰC TIỄN VIỆT NAM (S19–S22) ============== */
    {
      id: 19,
      presenterIndex: 2,
      badge: 'MỤC 6 · ÁN LỆ QUỐC TẾ & THỰC TIỄN VIỆT NAM',
      layout: 'case-split',
      title: '6.1. Án lệ Hatton v. United Kingdom (1): Chamber 02/10/2001',
      subtitle: null,
      heroStat: null,
      image: 'assets/case-heathrow.png',
      blocks: [
        {
          label: 'BỐI CẢNH & LẬP LUẬN NGUYÊN ĐƠN',
          heading: 'Chính sách bay đêm Heathrow 1993',
          items: [
            'Bà Ruth Hatton cùng 7 cư dân quanh sân bay Heathrow (Anh) khởi kiện (Đơn số **36022/97**, nộp 1997) vì cơ chế hạn ngạch bay đêm 1993 gây rối loạn giấc ngủ.',
            'Lập luận: Chính phủ Anh vi phạm **Điều 8 ECHR** (quyền riêng tư, gia đình, nơi ở) và **Điều 13** (quyền có biện pháp khắc phục pháp lý hiệu quả).'
          ],
          icon: 'court',
          accent: 'amber'
        },
        {
          label: 'PHÁN QUYẾT CHAMBER (02/10/2001)',
          heading: 'Sơ thẩm ECHR tuyên Chính phủ Anh thua kiện',
          items: [
            '**Vi phạm Điều 8 (5 phiếu thuận – 2 phiếu chống):** Chính phủ Anh chưa chứng minh đã cân bằng công bằng giữa lợi ích kinh tế và quyền giấc ngủ của cư dân.',
            '**Vi phạm Điều 13 (6 phiếu – 1 phiếu):** Thủ tục rà soát tư pháp nội địa Anh thời điểm đó quá hẹp, không xét tính tương xứng về nhân quyền.'
          ],
          icon: 'scale',
          accent: 'red'
        }
      ],
      table: null,
      citation: 'ECtHR — Hatton and Others v. the United Kingdom (App. no. 36022/97, Chamber 02/10/2001)',
      citations: [
        { text: 'ECHR HUDOC (36022/97)', type: 'INTL', url: 'https://hudoc.echr.coe.int/?i=001-61188' }
      ],
      cameraLabel: '6. Các Vụ kiện Thực tế & Liên hệ Việt Nam',
      speakerNotes: [
        '- **Lưu ý tách giai đoạn:** Nhiều bài chỉ gộp chung một câu về *Hatton 2003* mà bỏ qua diễn biến **Chamber 02/10/2001**. Sơ thẩm đã tuyên Chính phủ Anh vi phạm cả Điều 8 (`5–2`) và Điều 13 (`6–1`), tạo áp lực buộc Chính phủ Anh kháng cáo lên Đại Phẩm tòng (*Grand Chamber*).'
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
          label: 'ĐẢO NGƯỢC ĐIỀU 8 (12 PHIẾU – 5 PHIẾU)',
          heading: 'Không vi phạm Điều 8 ECHR',
          items: [
            '**Lập luận cốt lõi:** Đại Phẩm tòng công nhận Nhà nước có **khoảng trống đánh giá rộng (*margin of appreciation*)** khi cân bằng lợi ích kinh tế chung của hàng không với tiếng ồn.',
            'Chính phủ Anh đã nghiên cứu giấc ngủ, tham vấn công chúng và kiểm soát qua hạn mức tiếng ồn (*quota count*), nên chưa vượt quá thẩm quyền cân bằng.'
          ],
          icon: 'scale',
          accent: 'cyan'
        },
        {
          label: 'GIỮ NGUYÊN ĐIỀU 13 (16 PHIẾU – 1 PHIẾU)',
          heading: 'Vi phạm Điều 13 & Giá trị pháp lý bền vững',
          items: [
            'Tuy thắng ở Điều 8, Chính phủ Anh vẫn bị tuyên **vi phạm Điều 13** vì thiếu cơ chế tố tụng nội địa hữu hiệu để dân khiếu kiện chính sách tiếng ồn.',
            '**Ý nghĩa:** Đặt chính sách tiếng ồn sân bay dưới sự kiểm tra tính minh bạch, tham vấn và quyền khởi kiện hợp hiến.'
          ],
          icon: 'court',
          accent: 'amber'
        }
      ],
      table: null,
      citation: 'ECtHR Grand Chamber — Hatton and Others v. the United Kingdom (08/07/2003)',
      citations: [
        { text: 'ECHR HUDOC (001-61188)', type: 'INTL', url: 'https://hudoc.echr.coe.int/?i=001-61188' }
      ],
      cameraLabel: '6. Các Vụ kiện Thực tế & Liên hệ Việt Nam',
      speakerNotes: [
        '- **Kết luận rõ ràng:** Grand Chamber ngày **08/07/2003** KHÔNG tuyên mọi bay đêm đều vi phạm nhân quyền; Tòa cho phép cân bằng lợi ích kinh tế nhưng buộc phải có **nghiên cứu, tham vấn công khai và cơ chế giải quyết khiếu nại hiệu quả**.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 21,
      presenterIndex: 2,
      badge: 'MỤC 6 · ÁN LỆ QUỐC TẾ & THỰC TIỄN VIỆT NAM',
      layout: 'timeline',
      title: '6.3. Hai Tuyến Kiện tụng Sân bay Schiphol (Hà Lan & EU, 2023–2025)',
      subtitle: null,
      heroStat: null,
      image: 'assets/case-schiphol.png',
      blocks: [
        {
          label: 'TUYẾN 1 · DÂN SỰ (RBV · 20/03/2024)',
          heading: 'Tòa Quận The Hague: Vi phạm Điều 8 ECHR',
          text: 'Trong vụ kiện của Quỹ **Stichting RBV**, Tòa The Hague tuyên Nhà nước Hà Lan nhiều năm không thực thi hiệu quả bảo vệ cư dân quanh Schiphol khỏi tiếng ồn kéo dài.',
          icon: 'shield',
          accent: 'red'
        },
        {
          label: 'TUYẾN 2A · TÒA BẮC HÀ LAN (04/2023)',
          heading: 'Khởi kiện việc cắt trần 500k → 460k chuyến',
          text: 'Hãng bay (KLM/IATA) kiện Nhà nước vì cắt giảm chuyến thử nghiệm mà bỏ qua quy trình Balanced Approach (Tòa Phúc thẩm tạm đảo ngược tháng 07/2023).',
          icon: 'scale',
          accent: 'amber'
        },
        {
          label: 'TUYẾN 2B · HOGE RAAD (12/07/2024)',
          heading: 'Tòa Tối cao Hà Lan chốt nguyên tắc EU 598/2014',
          text: 'Phán quyết **ECLI:NL:HR:2024:1061** hủy án phúc thẩm: Nhà nước **không được đơn phương cắt chuyến** nếu chưa hoàn tất quy trình **Balanced Approach**.',
          icon: 'court',
          accent: 'cyan'
        },
        {
          label: 'BƯỚC TIẾP · ỦY BAN CHÂU ÂU (05/03/2025)',
          heading: 'Quyết định (EU) 2025/519 đánh giá kế hoạch mới',
          text: 'EC rà soát gói biện pháp giảm ồn Schiphol (gồm lộ trình trần **478.000** chuyến/năm), yêu cầu bổ sung kiểm soát hàng không tư nhân & tối ưu khai thác.',
          icon: 'plane',
          accent: 'green'
        }
      ],
      table: null,
      citation: 'Rechtbank Den Haag RBV (20/03/2024) · Hoge Raad (12/07/2024) · EU Reg 598/2014 & EC Decision 2025/519 (05/03/2025)',
      citations: [
        { text: 'Rechtspraak.nl (RBV 20/03/2024)', type: 'INTL', url: 'https://www.rechtspraak.nl/' },
        { text: 'Hoge Raad (12/07/2024)', type: 'INTL', url: 'https://www.hogeraad.nl/' },
        { text: 'EU Reg 598/2014 (eur-lex)', type: 'INTL', url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=celex:32014R0598' }
      ],
      cameraLabel: '6. Các Vụ kiện Thực tế & Liên hệ Việt Nam',
      speakerNotes: [
        '- **Tuyệt đối tách bạch 2 tuyến kiện tụng năm 2024:** *(1)* Ngày **20/03/2024** (Vụ dân sự *RBV*): dân thắng Nhà nước ở Tòa The Hague vì Nhà nước buông lỏng bảo vệ quyền yên tĩnh (Đ8 ECHR). *(2)* Ngày **12/07/2024** (Vụ hành chính/kinh doanh của hãng bay): Hãng bay thắng tại Tòa Tối cao *Hoge Raad* vì Chính phủ tự ý cắt chuyến trước khi làm đủ thủ tục **Balanced Approach** của EU 598/2014.'
      ].join('\n'),
      transitionCue: null
    },
    {
      id: 22,
      presenterIndex: 2,
      badge: 'MỤC 6 · ÁN LỆ QUỐC TẾ & THỰC TIỄN VIỆT NAM',
      layout: 'two-col',
      title: '6.4. Liên hệ Thực tiễn Việt Nam (Nội Bài, Tân Sơn Nhất & Long Thành)',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'CẢNG HIỆN HỮU · NỘI BÀI & TÂN SƠN NHẤT',
          heading: 'Thực tế khu dân cư liền kề đường cất – hạ cánh',
          items: [
            '**Nội Bài:** Cục HKVN & Cảng vụ HK miền Bắc phối hợp rà soát, quan trắc định kỳ vùng chịu ảnh hưởng dưới phễu bay (như khu vực đầu đường CHC 11R / xã Nội Bài) theo kiến nghị địa phương.',
            '**Tân Sơn Nhất:** Sân bay nội đô lọt giữa khu dân cư mật độ cao — khó mở rộng vùng đệm, phải ưu tiên bay phương thức giảm ồn & khai thác tàu bay thế hệ mới.'
          ],
          icon: 'shield',
          accent: 'amber'
        },
        {
          label: 'CẢNG HKQT LONG THÀNH · PHÒNG NGỪA TỪ QUY HOẠCH',
          heading: 'Quản lý Bản đồ Đẳng âm ngay giai đoạn đầu',
          items: [
            'Hồ sơ quy hoạch & ĐTM Long Thành tích hợp dữ liệu tiếng ồn theo **cơ sở dữ liệu ANP / ICAO** lên bản đồ địa hình để xác lập vành đai đệm ngay từ đầu.',
            '**Nguyên tắc khoa học:** Không tự suy diễn số liệu dB hay số đơn khiếu nại khi chưa có báo cáo quan trắc công bố chính thức; dùng **Đ8 TT 52/2022** làm chuẩn ngăn đô thị hóa tự phát.'
          ],
          icon: 'leaf',
          accent: 'green'
        }
      ],
      table: null,
      citation: 'Cục HKVN · Cổng Bộ Xây dựng / Báo cáo ĐTM chính thức · Điều 8 & 9 TT 52/2022/TT-BGTVT',
      citations: [
        { text: 'Cục HKVN & TT 52/2022', type: 'VN', url: 'https://vanban.chinhphu.vn/' }
      ],
      cameraLabel: '6. Các Vụ kiện Thực tế & Liên hệ Việt Nam',
      speakerNotes: [
        '- **Lưu ý trung thực nguồn tin trước giảng viên:** Với Việt Nam, chỉ nêu các sự kiện đã xác nhận từ Cục HKVN và báo cáo quy hoạch/ĐTM (quan trắc định kỳ vùng ảnh hưởng tại Nội Bài, áp lực nội đô Tân Sơn Nhất, mô hình ANP/bản đồ quy hoạch vùng đệm tại Long Thành) — **không tự bịa số đo dB hay số lần khiếu nại**.'
      ].join('\n'),
      transitionCue: null
    },

    /* ======================== SLIDE 23 — KẾT LUẬN & KIẾN NGHỊ ==================== */
    {
      id: 23,
      presenterIndex: 2,
      badge: 'KẾT LUẬN & KIẾN NGHỊ',
      layout: 'summary-3',
      title: 'Kết luận & Kiến nghị Hoàn thiện Pháp luật Tiếng ồn HK',
      subtitle: null,
      heroStat: null,
      blocks: [
        {
          label: 'HỆ THỐNG PHÁP LÝ 3 TẦNG',
          heading: 'Nguồn phát → Bản đồ → Chế tài',
          text: 'Kiểm soát đồng bộ từ **GCN tiếng ồn** (Annex 16 Vol I, Đ9 Luật 130/2025, Đ3 TT 52/2022) đến **Bản đồ đẳng âm** (Doc 9911, QĐ 554, Đ8 TT 52/2022) và **xử phạt phân minh** (NĐ 162/2018 & Đ22 NĐ 45/2022).',
          icon: 'book',
          accent: 'cyan'
        },
        {
          label: 'KIẾN NGHỊ 01 · HOÀN THIỆN QCVN',
          heading: 'Chuẩn hóa giới hạn riêng cho Tiếng ồn Tàu bay',
          text: 'Do Bảng 5 **QCVN 26:2025/BNNMT** mới điều chỉnh đường bộ và đường sắt, cần ban hành hướng dẫn ngưỡng quy hoạch đường đẳng âm **Lden / Lnight** đặc thù cho vùng phụ cận sân bay.',
          icon: 'scale',
          accent: 'amber'
        },
        {
          label: 'KIẾN NGHỊ 02 · CÔNG KHAI & VÙNG ĐỆM',
          heading: 'Minh bạch Bản đồ ồn & Balanced Approach',
          text: 'Công khai bản đồ tiếng ồn định kỳ, siết cấp phép xây dựng quanh Long Thành và thực hiện đầy đủ **4 trụ cột Doc 9829** khi điều tiết tần suất khai thác (*đồng bộ tinh thần BVMT chung tại Đ9 Luật 130/2025*).',
          icon: 'shield',
          accent: 'green'
        }
      ],
      table: null,
      citation: 'Tổng kết chuyên đề Ô nhiễm Tiếng ồn trong Hoạt động Hàng không · Chuyển sang Minigame (Slide 24)',
      citations: [
        { text: 'Luật HKDDVN 130/2025 (Đ9)', type: 'VN', url: 'https://vanban.chinhphu.vn/' },
        { text: 'QCVN 26:2025/BNNMT', type: 'VN', url: 'https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/5/01-bnnmt-1.pdf' }
      ],
      cameraLabel: 'Tổng kết & Hàng không Xanh',
      speakerNotes: [
        '- **Chốt bài theo đúng trọng tâm môn Luật Hàng không:** Hệ thống 6 chuyên đề cho thấy muốn giải quyết ô nhiễm tiếng ồn sân bay phải kết hợp **pháp luật chứng nhận tại nguồn**, **pháp luật quy hoạch sử dụng đất qua bản đồ đẳng âm**, và **chế tài răn đe đúng đối tượng, đúng thẩm quyền**.',
        '- **Lời cảm ơn:** Xin cảm ơn Thầy/Cô và cả lớp đã lắng nghe! Mời cả lớp bước vào phần Minigame tình huống ở Slide 24.'
      ].join('\n'),
      transitionCue:
        'Chuyển sang Slide 24 (Tổ bay điều phối Minigame): "Ngay bây giờ, Tổ bay xin mời cả lớp bước vào buồng lái Airbus A320 tham gia 5 tình huống pháp lý thực tế trên hệ thống Slot Machine!"'
    },

    /* ======================== SLIDE 24 — SLOT MACHINE COCKPIT QUIZ ======================== */
    {
      id: 24,
      presenterIndex: -1,
      badge: 'MINIGAME ÔN TẬP TÌNH HUỐNG · TỔ BAY',
      layout: 'slot-machine',
      title: 'Slot Machine Ôn tập Pháp lý Tiếng ồn Hàng không',
      subtitle: 'Gạt cần chọn sinh viên — Giải quyết 5 tình huống pháp lý thực tế (bấm A/B/C/D).',
      heroStat: null,
      blocks: [],
      table: null,
      citation: 'Nhấn Enter hoặc gạt cần quay · Click A/B/C/D để kiểm tra đáp án & lý giải phương án sai · Phím R cài đặt',
      cameraLabel: 'Minigame Ôn tập Pháp lý',
      speakerNotes: [
        '- **Cơ trưởng Phúc Anh:** Nhấn **Enter** hoặc gạt cần quay 3 cuộn chọn ngẫu nhiên sinh viên và đọc tình huống.',
        '- **Cơ phó Thiện Dũng:** Gợi ý sinh viên phân tích đúng *chủ thể – điều luật – hậu quả pháp lý* trước khi chọn phương án A/B/C/D.',
        '- **Cơ phó Đức Thắng:** Bấm chọn đáp án (hoặc nút Hiện đáp án) để hiển thị đầy đủ căn cứ pháp lý và lý do loại trừ các phương án nhiễu.'
      ].join('\n'),
      transitionCue: null
    }
  ];

  AeroDeck.REFERENCES = [
    {
      category: 'Văn bản Pháp luật Việt Nam (Rà soát hiệu lực đến 28/11/2026)',
      badge: 'VN',
      items: [
        { title: 'Luật Hàng không dân dụng Việt Nam số 130/2025/QH15 (Điều 7, Điều 9, trách nhiệm bồi thường mặt đất — hiệu lực 01/07/2026)', url: 'https://vanban.chinhphu.vn/' },
        { title: 'Luật Bảo vệ môi trường số 72/2020/QH14 (K4 Đ6) · NĐ 08/2022/NĐ-CP (sửa đổi bởi NĐ 05/2025/NĐ-CP Điều 30 GPMT)', url: 'https://vanban.chinhphu.vn/' },
        { title: 'Nghị định 05/2021/NĐ-CP (Khoản 14 Điều 6 về trách nhiệm lập bản đồ tiếng ồn cảng hàng không, sân bay)', url: 'https://vanban.chinhphu.vn/' },
        { title: 'Thông tư 52/2022/TT-BGTVT (Điều 3, 6, 8, 9) · Thông tư 01/2011/TT-BGTVT (Điều 4.033 & Phần 21 Bộ QCATHK)', url: 'https://vanban.chinhphu.vn/' },
        { title: 'Thông tư 01/2025/TT-BNNMT ban hành QCVN 26:2025/BNNMT (chuyển tiếp đến 31/12/2026, bắt buộc 01/01/2027) & QCVN 24:2016/BYT', url: 'https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/5/01-bnnmt-1.pdf' },
        { title: 'Quyết định 554/QĐ-CHK (15/03/2019) — Sổ tay hướng dẫn quan trắc và đánh giá tiếng ồn tàu bay xung quanh cảng HK, sân bay', url: 'https://caa.gov.vn/' },
        { title: 'Nghị định 162/2018/NĐ-CP (K1 Đ3, Đ14, Đ15; sửa đổi NĐ 123/2021, NĐ 282/2025, NĐ 17/2026 — 02/VBHN-BXD) · Nghị định 45/2022/NĐ-CP (K2 Đ6, Đ22) · Luật Xử lý VPHC (Đ3.1d)', url: 'https://vanban.chinhphu.vn/' },
        { title: 'Bộ luật Dân sự 2015 (Điều 584, Điều 601 về bồi thường thiệt hại ngoài hợp đồng & nguồn nguy hiểm cao độ)', url: 'https://vbpl.moj.gov.vn/' }
      ]
    },
    {
      category: 'Điều ước, Tiêu chuẩn & Hướng dẫn Quốc tế (ICAO & WHO)',
      badge: 'INTL',
      items: [
        { title: 'Công ước Chicago 1944 (Điều 37, Điều 38) · ICAO Annex 16 Volume I (Aircraft Noise — Ch. 2, 3, 4, 6, 8, 10, 11, 12, 14)', url: 'https://store.icao.int/en/annexes/annex-16' },
        { title: 'Công ước Rome 1952 (Article 1(1) — nguyên tắc "mere passage" & lưu ý Việt Nam chưa là thành viên)', url: 'https://www.icao.int/' },
        { title: 'ICAO Doc 9829 (Balanced Approach) & ICAO Doc 9911 (Recommended Method for Computing Noise Contours Around Airports)', url: 'https://www.icao.int/' },
        { title: 'WHO Environmental Noise Guidelines for the European Region (2018 — Khuyến nghị sức khỏe 45 dB Lden / 40 dB Lnight)', url: 'https://www.who.int/' }
      ]
    },
    {
      category: 'Án lệ & Phán quyết Quốc tế Chính thức',
      badge: 'INTL',
      items: [
        { title: 'Hatton and Others v. the United Kingdom (App. no. 36022/97) — Chamber (02/10/2001) & Grand Chamber (08/07/2003)', url: 'https://hudoc.echr.coe.int/?i=001-61188' },
        { title: 'Vụ kiện dân sự Stichting RBV v. Nhà nước Hà Lan — Tòa Quận The Hague (20/03/2024)', url: 'https://www.rechtspraak.nl/' },
        { title: 'Phán quyết Tòa Tối cao Hà Lan — Hoge Raad (ECLI:NL:HR:2024:1061, ngày 12/07/2024) về Balanced Approach', url: 'https://www.hogeraad.nl/' },
        { title: 'Regulation (EU) No 598/2014 & Commission Decision (EU) 2025/519 (05/03/2025) về Sân bay Schiphol', url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=celex:32014R0598' }
      ]
    }
  ];
})(window);
