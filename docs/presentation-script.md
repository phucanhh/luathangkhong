# Đề cương & Kịch bản Thuyết trình Chi tiết (3 Người) — Vấn đề Ô nhiễm Hàng không

> **Môn học:** Luật Hàng không — Đại học Bách khoa Hà Nội (HUST)  
> **Hình thức:** Bài thuyết trình HTML 3D tương tác (hành trình camera đi **từ ngoài vào trong máy bay** + **Mini-game Slot Machine** ôn tập cuối bài)  
> **Cơ sở dữ liệu:** Đã đối chiếu toàn bộ tài liệu gốc (`docs/extracted-sources.md`), cập nhật pháp lý đến năm **2026** (`docs/legal-research.md`) và tuân thủ tiêu chuẩn hiển thị máy chiếu (`docs/design-guidelines.md`).

---

## 1. Tổng quan Phân bổ 3 Người Thuyết trình & Hành trình 3D

- **Tổng số cảnh (slides):** **15 slides** (14 slide nội dung + 1 sân khấu tương tác Mini-game Slot Machine).
- **Tổng thời lượng dự kiến:** **~22 phút** (16.5 phút thuyết trình + 5.5 phút Mini-game ôn tập).

| Người thuyết trình | Phạm vi Slide | Thời lượng | Chủ đề phụ trách | Hành trình Camera 3D (Từ ngoài vào trong) |
| :--- | :---: | :---: | :--- | :--- |
| **Người 1** | Slide 01 – 05 | ~5.5 phút | Thực trạng ô nhiễm, ngưỡng WHO & Khung pháp lý quốc tế (Chicago 1944, ICAO Annex 16 Vol I–IV, Balanced Approach) | Đường băng & Bầu trời tiếp cận → Toàn thân ngoài → Cận cảnh Cụm Động cơ Turbofan → Bề mặt Cánh & Vỏ ngoài |
| **Người 2** | Slide 06 – 09 | ~5.5 phút | Hệ thống Pháp luật Việt Nam 2026 (Luật 130/2025/QH15, TT 52/2022, QCVN 26:2025/BNNMT, Chế tài NĐ 162 & NĐ 45) | Xuyên lớp vỏ cắt lớp (Cutaway) → Lối đi Khoang Hành khách → Góc nhìn qua Cửa sổ Cabin → Tiến tới cửa Buồng lái |
| **Người 3** | Slide 10 – 14 | ~5.5 phút | Giải pháp kỹ thuật/khai thác, Án lệ thực tế (Heathrow 2003, Schiphol 2023–2025), CORSIA 2026 & Tổng kết | Bước vào Buồng lái (Cockpit) → Cận cảnh Màn hình PFD → Kính lái HUD nhìn ra chân trời → Bay vút lên tầng mây |
| **Cả 3 người** | Slide 15 | ~5.5 phút | **Mini-game Slot Machine** — Quay số 3 cuộn chọn sinh viên & Hỏi – Đáp 8 câu ôn tập pháp lý | Sân đỗ / Hangar ánh sáng sân khấu hàng không phía sau khung máy Slot Machine 3 cuộn |

---

## 2. Kịch bản Chi tiết Từng Slide

### PHẦN 1 — NGƯỜI 1: THỰC TRẠNG & KHUNG PHÁP LÝ QUỐC TẾ (Slide 01 – 05)

---

#### Slide 01 — Trang bìa (Hero Cover)
- **Người trình bày:** Người 1 *(giới thiệu chung cả nhóm)*
- **Bố cục đề xuất:** `Hero Cover` (căn giữa, tiêu đề cực lớn 61–76px, không dùng eyebrow pill)
- **Nội dung hiển thị trên slide:**
  - **Tiêu đề chính:** VẤN ĐỀ Ô NHIỄM HÀNG KHÔNG
  - **Phụ đề:** Khung pháp lý Quốc tế, Pháp luật Việt Nam 2026 & Thực tiễn Án lệ
  - **Thông tin môn học:** Môn Luật Hàng không — Đại học Bách khoa Hà Nội (HUST)
  - **Nhóm trình bày:** [Tên Người 1] · [Tên Người 2] · [Tên Người 3]
- **Gợi ý góc nhìn 3D máy bay:**
  - **Vị trí:** Ngoài sân bay — góc toàn cảnh 3/4 phía trước trên đường băng / bầu trời chạng vạng xanh sâu (`#07111F`).
  - **Chuyển động:** Máy bay lướt chậm ổn định, đèn định vị cánh (navigation lights) nhấp nháy nhẹ tạo chiều sâu trước khi bắt đầu hành trình tiến từ ngoài vào trong.
- **Lời thoại chi tiết (Người 1 — ~45 giây):**
  > "Xin chào thầy/cô và toàn thể các bạn sinh viên Bách khoa. Hôm nay nhóm chúng mình gồm 3 thành viên — [Tên 1], [Tên 2] và [Tên 3] — xin trình bày chuyên đề **'Vấn đề ô nhiễm hàng không'** dưới góc độ môn Luật Hàng không, được cập nhật trọn vẹn theo các quy định pháp lý mới nhất có hiệu lực đến năm **2026**.  
  > Xuyên suốt bài thuyết trình, chúng ta sẽ cùng di chuyển theo một hành trình trực quan: đi từ bầu trời và đường băng bên ngoài, tiến sát vào động cơ, xuyên qua khoang hành khách và kết thúc tại buồng lái — trước khi khép lại bằng một trò chơi ôn tập tương tác rất thú vị ở cuối bài. Mình là [Tên 1], xin phép bắt đầu phần đầu tiên: Thực trạng và Khung pháp lý Quốc tế."

---

#### Slide 02 — Bức tranh Ô nhiễm Hàng không & Ngưỡng sức khỏe WHO
- **Người trình bày:** Người 1
- **Bố cục đề xuất:** `Big Stat + Context` (Trái: hai con số khổng lồ `45 dB` / `40 dB` màu vàng hổ phách & đỏ cảnh báo; Phải: 4 ý ngắn kèm SVG icon)
- **Nội dung hiển thị trên slide:**
  - **Tiêu đề:** Ô nhiễm Hàng không & Cảnh báo từ WHO
  - **Số liệu nổi bật:** **`45 dB`** *(Lden ngày–tối–đêm)* | **`40 dB`** *(Lnight ban đêm)* — Ngưỡng khuyến nghị tối đa của **WHO (2018)**
  - **Các ý chính:**
    - **2 dạng ô nhiễm chính:** Tiếng ồn tàu bay (trọng tâm quanh sân bay) và khí thải động cơ (CO₂, NOx, bụi mịn).
    - **4 nguồn ồn tại sân bay:** Tàu bay cất/hạ cánh, phương tiện mặt đất, thiết bị hỗ trợ và hoạt động con người.
    - **Hệ lụy sức khỏe:** Rối loạn giấc ngủ, tăng nguy cơ tim mạch, căng thẳng mãn tính và suy giảm thính lực.
    - **Mâu thuẫn cốt lõi:** Tần suất bay tăng nhanh khiến mức ồn quanh sân bay lớn thường xuyên vượt xa ngưỡng WHO.
  - **Nguồn trích dẫn:** WHO *Environmental Noise Guidelines for the European Region* (2018).
- **Gợi ý góc nhìn 3D máy bay:**
  - **Vị trí:** Góc máy trên cao hướng dọc đường băng tiếp cận hạ cánh, thấy rõ vành đai khu vực mặt đất bên dưới.
  - **Chuyển động:** Các vòng đồng tâm mảnh biểu trưng sóng âm (tông `--accent-runway-amber` mờ) lan tỏa từ máy bay xuống khu vực đường băng.
- **Lời thoại chi tiết (Người 1 — ~1 phút 10 giây):**
  > "Vấn đề ô nhiễm tiếng ồn hàng không lần đầu tiên gây tranh cãi lớn tại Hoa Kỳ từ thập niên 1950–1960 khi máy bay phản lực thương mại bắt đầu phổ biến. Ngày nay, ô nhiễm hàng không tập trung ở hai mũi nhọn: **ô nhiễm tiếng ồn** tác động trực tiếp đến cư dân quanh cảng hàng không, và **khí thải động cơ** tác động đến biến đổi khí hậu toàn cầu.  
  > Riêng tại khu vực sân bay, tiếng ồn phát sinh từ bốn nguồn chính: bản thân tàu bay khi cất hạ cánh và thử động cơ, xe mặt đất, trang thiết bị kỹ thuật và hoạt động khai thác của con người.  
  > Theo Hướng dẫn Tiếng ồn Môi trường của **Tổ chức Y tế Thế giới WHO năm 2018**, để bảo vệ sức khỏe cộng đồng, tiếng ồn máy bay ngoài trời không nên vượt quá **45 dB Lden** trung bình cả ngày và **40 dB Lnight** vào ban đêm. Nếu vượt ngưỡng kéo dài, người dân đối mặt trực tiếp với rối loạn giấc ngủ, căng thẳng mãn tính và bệnh lý tim mạch. Chính mâu thuẫn giữa tốc độ tăng trưởng hàng không và ngưỡng bảo vệ sức khỏe này đã thúc đẩy sự ra đời của một hệ thống pháp luật quốc tế rất chặt chẽ."

---

#### Slide 03 — Khung Pháp lý Quốc tế: Công ước Chicago 1944 & Phụ ước 16 ICAO
- **Người trình bày:** Người 1
- **Bố cục đề xuất:** `Grid 2×2` (4 khối đại diện 4 Quyển của Phụ ước 16, phân tách bằng khoảng trắng & tông nền nhẹ, không lồng viền dày)
- **Nội dung hiển thị trên slide:**
  - **Tiêu đề:** Công ước Chicago 1944 & Phụ ước 16 ICAO (4 Quyển)
  - **Dòng dẫn:** Điều 37–38 Công ước Chicago giao ICAO ban hành **SARPs**; Việt Nam gia nhập ICAO từ **12/04/1980**.
  - **4 Quyển Phụ ước 16 (Bảo vệ Môi trường):**
    - **Vol I — Tiếng ồn tàu bay:** Chứng nhận tiếng ồn tại nguồn (đơn vị EPNdB).
    - **Vol II — Khí thải động cơ:** Cấm xả nhiên liệu thô; kiểm soát NOx, CO, HC theo chu trình LTO.
    - **Vol III — Phát thải CO₂:** Chuẩn hiệu quả nhiên liệu gắn với trọng lượng tàu bay.
    - **Vol IV — Cơ chế CORSIA:** Bù trừ & giảm phát thải quốc tế (Việt Nam tham gia từ **01/01/2026**).
- **Gợi ý góc nhìn 3D máy bay:**
  - **Vị trí:** Camera bay vòng mượt từ xa tiến sát vào mặt hông thân và sải cánh máy bay.
  - **Chuyển động:** Góc máy ngang tầm thân máy bay, ánh sáng kim loại sắc nét, làm nổi bật tổng thể khí động học như biểu tượng của chuẩn mực toàn cầu ICAO.
- **Lời thoại chi tiết (Người 1 — ~1 phút 15 giây):**
  > "Nền tảng pháp lý cao nhất của hàng không dân dụng quốc tế là **Công ước Chicago ngày 07/12/1944** — văn kiện thành lập Tổ chức Hàng không Dân dụng Quốc tế **ICAO**, mà Việt Nam đã chính thức gia nhập từ ngày **12/04/1980**. Theo Điều 37 và Điều 38, ICAO ban hành 19 Phụ ước chứa các Tiêu chuẩn và Khuyến cáo thực hành — gọi tắt là **SARPs**.  
  > Riêng lĩnh vực môi trường được quy định tập trung tại **Phụ ước 16 (Annex 16)**, ra đời lần đầu năm 1971 về tiếng ồn và đến nay đã mở rộng đầy đủ thành **4 Quyển** dưới sự điều phối của Ủy ban CAEP:  
  > - **Quyển I** quy định tiêu chuẩn chứng nhận tiếng ồn tàu bay.  
  > - **Quyển II** cấm cố ý xả nhiên liệu thô và giới hạn khí thải cục bộ như khói, CO, HC và NOx trong chu trình cất – hạ cánh LTO.  
  > - **Quyển III** siết chuẩn phát thải CO₂ theo hiệu suất nhiên liệu của tàu bay.  
  > - Và **Quyển IV** thiết lập cơ chế thị trường toàn cầu **CORSIA** nhằm bù trừ các-bon cho các chuyến bay quốc tế — một cơ chế đặc biệt quan trọng vì Việt Nam đã chính thức tham gia từ ngày **01/01/2026**."

---

#### Slide 04 — Tiêu chuẩn Tiếng ồn Tàu bay: Từ Chapter 3 đến Chapter 14
- **Người trình bày:** Người 1
- **Bố cục đề xuất:** `Big Stat + Context` (Trái: con số khổng lồ **`−17 EPNdB`** màu ICAO Cyan `#38BDF8`; Phải: 3 điểm đo chuẩn & lộ trình Chapter)
- **Nội dung hiển thị trên slide:**
  - **Tiêu đề:** Chứng nhận Tiếng ồn tại Nguồn: Chuẩn Chapter 14
  - **Số liệu nổi bật:** **`−17 EPNdB`** — Mức giảm ồn tích lũy của **Chapter 14** so với Chapter 3
  - **Các ý chính:**
    - **Đơn vị chuẩn quốc tế:** Đo bằng **EPNdB** *(tính cả cường độ và thời lượng)*, không dùng dB(A) thông thường.
    - **3 điểm đo bắt buộc:** Điểm bên (*Lateral*), điểm bay qua/cất cánh (*Flyover*) và điểm tiếp cận (*Approach*).
    - **Lộ trình siết chuẩn:** Chapter 3 → **Chapter 4** *(2006, giảm ≥10 EPNdB)* → **Chapter 14** *(giảm thêm ≥7 EPNdB)*.
    - **Nguyên tắc kỹ thuật:** Giới hạn phụ thuộc trọng lượng cất cánh tối đa (**MTOW**) và số động cơ tàu bay.
  - **Nguồn trích dẫn:** ICAO Annex 16, Volume I (Part II).
- **Gợi ý góc nhìn 3D máy bay:**
  - **Vị trí:** **Cận cảnh Cụm Động cơ Phản lực (Turbofan Engine)** dưới cánh phải — nguồn phát sinh tiếng ồn lớn nhất.
  - **Chuyển động:** Camera zoom sát vào cửa hút gió động cơ, cánh quạt (fan blades) quay đều, viền ống xả phát ánh sáng nhẹ nhấn mạnh nguồn âm.
- **Lời thoại chi tiết (Người 1 — ~1 phút 10 giây):**
  > "Tiến sát vào nguồn phát sinh tiếng ồn lớn nhất của máy bay — đó chính là cụm động cơ phản lực. Một điểm kỹ thuật rất quan trọng mà nhiều tài liệu phổ thông hay nhầm lẫn: khi chứng nhận tiếng ồn cho tàu bay theo Phụ ước 16 Quyển I, ICAO **không** dùng đơn vị dB(A) thông thường, mà dùng **EPNdB** (*Effective Perceived Noise decibel*) — chỉ số đo mức ồn cảm nhận hiệu dụng, tính cả tần số khó chịu lẫn thời lượng tiếng ồn đi qua.  
  > Mỗi dòng tàu bay mới phải vượt qua bài đo tại **3 điểm chuẩn**: điểm bên (*lateral*), điểm bay qua khi cất cánh (*flyover*) và điểm tiếp cận hạ cánh (*approach*), với giới hạn tính theo trọng lượng cất cánh tối đa MTOW và số động cơ.  
  > Qua thời gian, ICAO liên tục nâng chuẩn: **Chapter 4** áp dụng từ năm 2006 giảm ít nhất **10 EPNdB** tích lũy so với Chapter 3; và chuẩn khắt khe nhất hiện nay — **Chapter 14** — tiếp tục cắt giảm thêm ít nhất **7 EPNdB**, tức giảm tổng cộng **17 EPNdB** so với thế hệ cũ."

---

#### Slide 05 — Cách tiếp cận Cân bằng (Balanced Approach — ICAO Doc 9829)
- **Người trình bày:** Người 1 *(kết thúc Phần 1 và chuyển giao sang Người 2)*
- **Bố cục đề xuất:** `Process / 4-Pillar` (4 cột đánh số `01` → `04` theo hàng ngang, cột 04 nhấn màu `--accent-runway-amber` ghi chú "Biện pháp cuối cùng")
- **Nội dung hiển thị trên slide:**
  - **Tiêu đề:** Cách tiếp cận Cân bằng — Balanced Approach (Doc 9829)
  - **4 trụ cột quản lý tiếng ồn sân bay của ICAO:**
    - **01 · Giảm ồn tại nguồn:** Áp dụng tàu bay đạt chuẩn Chapter 4 / Chapter 14.
    - **02 · Quy hoạch sử dụng đất:** Phân vùng xây dựng, cách âm, kiểm soát đô thị quanh sân bay.
    - **03 · Khai thác giảm ồn:** Quỹ đạo tiếp cận liên tục (**CDO**), giảm thời gian nổ máy chờ.
    - **04 · Hạn chế khai thác:** Giới hạn bay đêm (*curfew*) — **chỉ áp dụng cuối cùng** sau 3 trụ cột trên.
- **Gợi ý góc nhìn 3D máy bay:**
  - **Vị trí:** Camera lướt từ động cơ trượt dọc theo mép cánh và bề mặt vỏ thân máy bay (Fuselage Exterior), hướng về phần giữa thân nơi chuẩn bị mở lớp cắt vào bên trong.
  - **Chuyển động:** Chuyển động pan ngang mượt mà, ổn định.
- **Lời thoại chi tiết (Người 1 — ~1 phút 10 giây):**
  > "Tuy nhiên, chỉ làm động cơ êm hơn là chưa đủ. Để các quốc gia không tùy tiện đóng cửa sân bay hay cấm bay gây đứt gãy thương mại, ICAO đã ban hành nguyên tắc vàng trong **Tài liệu Doc 9829** mang tên **Cách tiếp cận Cân bằng (Balanced Approach)** gồm đúng **4 trụ cột**:  
  > Thứ nhất, **giảm tiếng ồn tại nguồn** thông qua công nghệ động cơ Chapter 4 và 14.  
  > Thứ hai, **quy hoạch và quản lý sử dụng đất** xung quanh sân bay, hạn chế xây khu dân cư sát đường băng.  
  > Thứ ba, áp dụng **quy trình khai thác giảm tiếng ồn** như tối ưu quỹ đạo cất hạ cánh.  
  > Và thứ tư, **hạn chế khai thác** — như cấm bay đêm hay cắt giảm số chuyến bay — **chỉ được phép áp dụng như biện pháp cuối cùng** sau khi đã đánh giá đầy đủ hiệu quả chi phí của 3 trụ cột đầu tiên.  
  > **[Transition Cue → Người 2]:** Vậy những tiêu chuẩn quốc tế này đã được Việt Nam nội luật hóa như thế nào, đặc biệt là với những bước ngoặt pháp lý lớn trong năm **2025–2026**? Xin mời bạn **[Tên Người 2]** sẽ đưa chúng ta đi xuyên vào bên trong thân máy bay để tìm hiểu Hệ thống Pháp luật Việt Nam!"

---

### PHẦN 2 — NGƯỜI 2: HỆ THỐNG PHÁP LUẬT VIỆT NAM CẬP NHẬT 2026 (Slide 06 – 09)

---

#### Slide 06 — Bước ngoặt Pháp luật Việt Nam 2026: Luật HKDDVN 130/2025/QH15
- **Người trình bày:** Người 2
- **Bố cục đề xuất:** `Two-Column Comparison` (Trái: Khung Luật mới 2026; Phải: Đổi mới Cơ quan quản lý & Luật BVMT 2020)
- **Nội dung hiển thị trên slide:**
  - **Tiêu đề:** Bước ngoặt Pháp lý Việt Nam 2026: Luật 130/2025/QH15
  - **Cột trái — Luật HKDDVN mới (`130/2025/QH15`):**
    - Hiệu lực từ **01/07/2026**, thay thế hoàn toàn Luật HKDDVN 2006 (sửa đổi 2014).
    - **Điều 9** luật hóa giảm tiếng ồn, khí thải, thực hiện **CORSIA** và nhiên liệu **SAF**.
  - **Cột phải — Hệ sinh thái Pháp lý & Quản lý:**
    - **Luật BVMT 2020** (Khoản 4 Điều 6): Nghiêm cấm gây tiếng ồn vượt QCVN.
    - **Cơ quan quản lý mới (2025–2026):** **Bộ Xây dựng** (hàng không) & **Bộ Nông nghiệp và Môi trường** (quy chuẩn môi trường).
- **Gợi ý góc nhìn 3D máy bay:**
  - **Vị trí:** **Hiệu ứng xuyên vỏ cắt lớp (Fuselage Cutaway)** — camera lướt xuyên qua lớp vỏ hợp kim nhôm và khung sườn cách âm ở giữa thân máy bay để bắt đầu tiến vào không gian bên trong.
  - **Chuyển động:** Camera tiến thẳng vào trong mượt mà (zoom-in xuyên qua bề mặt bán trong suốt của vỏ thân).
- **Lời thoại chi tiết (Người 2 — ~1 phút 20 giây):**
  > "Cảm ơn phần trình bày rất rõ ràng của [Tên Người 1]. Bước vào bên trong thân máy bay, chúng ta hãy cùng nhìn vào bức tranh **pháp luật Việt Nam được cập nhật mới nhất đến năm 2026** — nơi có hai thay đổi mang tính bước ngoặt so với các giáo trình cũ.  
  > Thứ nhất, **Luật Hàng không dân dụng Việt Nam số 130/2025/QH15**, được Quốc hội khóa XV thông qua ngày 10/12/2025 và chính thức có hiệu lực từ **01/07/2026**, đã thay thế Luật năm 2006 sửa đổi 2014. Nếu Luật cũ mới dừng ở nguyên tắc chung tại Điều 7 và Điều 54, thì **Điều 9 của Luật mới** đã luật hóa trực tiếp nghĩa vụ giảm phát thải khí thải, hạn chế tiếng ồn tàu bay, tham gia cơ chế **CORSIA** và thúc đẩy nhiên liệu hàng không bền vững **SAF**.  
  > Thứ hai, song hành với **Khoản 4 Điều 6 Luật Bảo vệ môi trường 2020** (nghiêm cấm gây tiếng ồn vượt quy chuẩn) và Nghị định 08/2022 (sửa đổi bởi NĐ 05/2025), cơ cấu cơ quan quản lý nhà nước năm 2025–2026 cũng đã thay đổi: quản lý hàng không nay trực thuộc **Bộ Xây dựng**, còn ban hành quy chuẩn môi trường và tiếng ồn thuộc **Bộ Nông nghiệp và Môi trường**."

---

#### Slide 07 — Phân định Trách nhiệm theo Thông tư 52/2022/TT-BGTVT
- **Người trình bày:** Người 2
- **Bố cục đề xuất:** `3-Column Role Matrix` (3 cột vai trò của 3 chủ thể theo Điều 6 + thanh trích dẫn Điều 3 ở chân thẻ)
- **Nội dung hiển thị trên slide:**
  - **Tiêu đề:** Phân định Trách nhiệm — Thông tư 52/2022/TT-BGTVT
  - **Điều kiện tiên quyết (Điều 3):** Tàu bay phải đạt chuẩn Annex 16 Vol I và có **Giấy chứng nhận tiếng ồn** (cấp cùng Giấy chứng nhận đủ điều kiện bay).
  - **Phân định 3 chủ thể (Điều 6 & Điều 9):**
    - **Hãng hàng không:** Áp dụng công nghệ giảm ồn; tối ưu khởi hành giảm nổ máy chờ.
    - **Cảng hàng không:** Giảm thời gian nổ máy trong khu bay; có vách giảm âm khu thử động cơ.
    - **Đơn vị điều hành bay (VATM):** Tối ưu đường bay, phương thức bay và quỹ đạo cất – hạ cánh.
  - **Nguồn trích dẫn:** Thông tư 52/2022/TT-BGTVT (thay thế TT 53/2012) & Thông tư 01/2011/TT-BGTVT (Phần 4/21).
- **Gợi ý góc nhìn 3D máy bay:**
  - **Vị trí:** **Bên trong Khoang Hành khách (Passenger Cabin)** — camera đặt tại lối đi giữa khoang, nhìn dọc hai dãy ghế và trần cabin có đèn LED xanh dịu.
  - **Chuyển động:** Trượt chậm dọc lối đi về phía trước khoang hành khách.
- **Lời thoại chi tiết (Người 2 — ~1 phút 20 giây):**
  > "Cụ thể hóa quy định của Luật xuống thực tế khai thác là **Thông tư 52/2022/TT-BGTVT** về bảo vệ môi trường trong hoạt động hàng không dân dụng — văn bản hiện vẫn đang có hiệu lực và đã thay thế Thông tư 53/2012 cũ. *(Một lưu ý nhỏ để tránh nhầm lẫn: một số tài liệu cũ ghi nhầm sang Thông tư 12/2022, thực chất văn bản đúng là Thông tư 52/2022).*  
  > Theo **Điều 3**, mọi tàu bay khai thác tại Việt Nam bắt buộc phải tuân thủ Phụ ước 16 Quyển I và được Cục Hàng không Việt Nam cấp hoặc công nhận **Giấy chứng nhận tiếng ồn** — cấp đồng thời với Giấy chứng nhận đủ điều kiện bay theo Thông tư 01/2011.  
  > Đặc biệt, **Điều 6** phân định rành mạch trách nhiệm của **3 mắt xích**:  
  > - **Người khai thác tàu bay** (các hãng hàng không) phải ứng dụng công nghệ giảm ồn và tối ưu thời gian khởi hành để giảm nổ máy chờ trên đường lăn.  
  > - **Người khai thác cảng hàng không** phải phối hợp giảm thời gian hoạt động động cơ trong khu bay và theo **Điều 9**, khu vực thử động cơ độc lập bắt buộc có biện pháp giảm âm.  
  > - **Doanh nghiệp bảo đảm hoạt động bay** (như VATM) có nhiệm vụ tối ưu đường bay và quỹ đạo cất – hạ cánh."

---

#### Slide 08 — Quan trắc, Bản đồ Tiếng ồn & QCVN 26:2025/BNNMT
- **Người trình bày:** Người 2
- **Bố cục đề xuất:** `Big Stat + Compact Table` (Bảng 3 khung giờ gọn sạch chuẩn `tabular-nums`, kết hợp quy trình Bản đồ tiếng ồn)
- **Nội dung hiển thị trên slide:**
  - **Tiêu đề:** Bản đồ Tiếng ồn & Quy chuẩn mới QCVN 26:2025/BNNMT
  - **Bản đồ tiếng ồn (Điều 8 TT 52/2022 & NĐ 05/2021):** Cảng HK gần khu dân cư phải lập theo **ICAO Doc 9911** & **QĐ 554/QĐ-CHK**, gửi Cục HKVN, Cảng vụ và UBND cấp tỉnh.
  - **Bảng giới hạn QCVN 26:2025/BNNMT** *(hiệu lực 14/11/2025, bắt buộc toàn quốc 01/01/2027)*:
    - **Khu vực A (Bệnh viện, trường học):** Ngày `50 dBA` · Tối `45 dBA` · Đêm `40 dBA`
    - **Khu vực B (Khu dân cư, nhà ở):** Ngày **`55 dBA`** · Tối **`50 dBA`** · Đêm **`45 dBA`**
  - **An toàn lao động mặt đất:** Nhân viên khu bay áp dụng **QCVN 24:2016/BYT** (`≤ 85 dBA` trong 8 giờ).
- **Gợi ý góc nhìn 3D máy bay:**
  - **Vị trí:** **Góc nhìn qua Cửa sổ Khoang Hành khách (Cabin Window View)** — khung cửa sổ bo tròn ở tiền cảnh, nhìn ra cánh máy bay và dải đất khu dân cư bên dưới.
  - **Chuyển động:** Camera xoay nhẹ hướng ra cửa sổ, nhấn mạnh mối liên kết giữa hoạt động bay và khu dân cư lân cận.
- **Lời thoại chi tiết (Người 2 — ~1 phút 25 giây):**
  > "Nhìn từ cửa sổ khoang hành khách xuống khu dân cư xung quanh sân bay, làm sao để đo lường và kiểm soát tiếng ồn một cách khách quan?  
  > Theo **Điều 8 Thông tư 52/2022** và **Khoản 14 Điều 6 Nghị định 05/2021** (cùng Sổ tay kỹ thuật **Quyết định 554/QĐ-CHK**), các cảng hàng không liền kề khu dân cư bắt buộc phải quan trắc và lập **Bản đồ tiếng ồn** theo hướng dẫn **ICAO Doc 9911**, sau đó gửi Cục Hàng không, Cảng vụ hàng không và UBND cấp tỉnh làm cơ sở quy hoạch đô thị.  
  > Điểm cập nhật rất đáng chú ý là **QCVN 26:2025/BNNMT** (ban hành kèm Thông tư 01/2025/TT-BNNMT, hiệu lực từ 14/11/2025 và bắt buộc toàn quốc từ 01/01/2027) đã chính thức thay thế QCVN 26:2010 cũ. Quy chuẩn mới mở rộng từ 2 lên **5 nhóm khu vực (A–E)** và lần đầu tách riêng khung giờ **buổi tối (18h–22h)**. Cụ thể, tại **Khu vực B (khu dân cư)**, giới hạn tối đa là **55 dBA ban ngày**, **50 dBA buổi tối** và **45 dBA ban đêm** — chặt chẽ hơn nhiều và tiệm cận khuyến nghị của WHO. Riêng nhân viên kỹ thuật mặt đất trong khu bay được bảo vệ theo **QCVN 24:2016/BYT** với trần **85 dBA trong 8 giờ làm việc**."

---

#### Slide 09 — Chế tài Xử phạt Song song: NĐ 162/2018 & NĐ 45/2022
- **Người trình bày:** Người 2 *(kết thúc Phần 2 và chuyển giao sang Người 3)*
- **Bố cục đề xuất:** `Two-Column Comparison` (Trái: Chuyên ngành Hàng không — NĐ 162/2018; Phải: Bảo vệ Môi trường — Điều 22 NĐ 45/2022; nhấn đỏ `--accent-tcas-red` cho mức phạt tối đa)
- **Nội dung hiển thị trên slide:**
  - **Tiêu đề:** Chế tài Xử phạt Song song (Tổ chức phạt gấp 2 lần cá nhân)
  - **Cột trái — Chuyên ngành Hàng không (NĐ 162/2018, sửa đổi NĐ 17/2026):**
    - **Điều 14:** Bay không có Giấy chứng nhận tiếng ồn: **40 – 80 triệu** *(tổ chức)*.
    - **Điều 15:** Cảng HK thiếu bản đồ tiếng ồn: **80 – 120 triệu** *(tổ chức)*.
    - **Điều 15:** Thiếu hạ tầng kỹ thuật BVMT sân bay: **160 – 200 triệu** *(tổ chức)*.
  - **Cột phải — Môi trường chung (Điều 22 NĐ 45/2022/NĐ-CP):**
    - Chia **10 khung phạt** từ cảnh cáo (`< 2 dBA`) đến vượt `≥ 40 dBA`.
    - Phạt tối đa: **`320 triệu đồng`** *(tổ chức)* / `160 triệu` *(cá nhân)*.
    - **Hình phạt bổ sung:** Đình chỉ hoạt động gây ồn từ **3 – 12 tháng**.
- **Gợi ý góc nhìn 3D máy bay:**
  - **Vị trí:** Camera rời cửa sổ, tiến thẳng về phía trước qua khoang hạng thương gia đến sát **cửa Buồng lái (Cockpit Door)**.
  - **Chuyển động:** Ánh sáng chuyển dần sang tông kiểm soát nghiêm ngặt (đèn bảng điều khiển xanh Cyan & vàng hổ phách thấp thoáng phía trước).
- **Lời thoại chi tiết (Người 2 — ~1 phút 25 giây):**
  > "Khi các quy chuẩn này bị vi phạm, pháp luật Việt Nam áp dụng cơ chế **xử phạt hành chính song song** trên hai Nghị định — với nguyên tắc chung là **mức phạt đối với tổ chức luôn gấp 2 lần cá nhân**.  
  > Thứ nhất, trong lĩnh vực **chuyên ngành hàng không** theo **Nghị định 162/2018/NĐ-CP** (đã được cập nhật qua Nghị định 123/2021 và Nghị định 17/2026): tại **Điều 14**, khai thác tàu bay không có Giấy chứng nhận tiếng ồn bị phạt 20–40 triệu đối với cá nhân, tức **40–80 triệu đồng đối với tổ chức**. Tại **Điều 15**, khai thác cảng hàng không thiếu bản đồ tiếng ồn bị phạt **80–120 triệu đồng đối với tổ chức**, và thiếu hạ tầng bảo vệ môi trường có thể lên tới **200 triệu đồng**.  
  > Thứ hai, đối với hành vi gây tiếng ồn vượt QCVN nói chung, **Điều 22 Nghị định 45/2022/NĐ-CP** quy định chi tiết tới **10 khung phạt** tăng dần theo mức vượt dBA — từ phạt cảnh cáo khi vượt dưới 2 dBA cho tới mức trần **140–160 triệu đồng với cá nhân**, tương đương **320 triệu đồng với tổ chức** nếu vượt từ 40 dBA trở lên, kèm hình phạt bổ sung **đình chỉ hoạt động từ 3 đến 12 tháng** và buộc chi trả toàn bộ kinh phí đo đạc, khắc phục.  
  > **[Transition Cue → Người 3]:** Quy định pháp luật trên giấy đã rất rõ ràng, nhưng khi bước vào thực tế điều hành bay và ra trước tòa án quốc tế, bài toán cân bằng này diễn ra gay cấn như thế nào? Xin mời bạn **[Tên Người 3]** mở cửa buồng lái và tiếp tục phần 3!"

---

### PHẦN 3 — NGƯỜI 3: GIẢI PHÁP, ÁN LỆ THỰC TẾ & TƯƠNG LAI XANH (Slide 10 – 14)

---

#### Slide 10 — Giải pháp Giảm thiểu: Công nghệ Kỹ thuật & Khai thác Thông minh
- **Người trình bày:** Người 3
- **Bố cục đề xuất:** `Two-Column Comparison` (Trái: Giải pháp Kỹ thuật; Phải: Giải pháp Khai thác & Quản lý)
- **Nội dung hiển thị trên slide:**
  - **Tiêu đề:** Giải pháp Giảm thiểu Tiếng ồn & Khí thải Hàng không
  - **Cột trái — Đột phá Kỹ thuật (Tại nguồn):**
    - Động cơ **High-Bypass Turbofan** giảm tốc độ dòng khí phụt gây ồn.
    - Ống xả răng cưa (**Chevron**) và thiết kế khí động học thân/cánh tối ưu.
    - Vật liệu cách âm đa lớp cho vỏ thân và vách giảm âm khu thử động cơ.
  - **Cột phải — Khai thác & Quản lý Thông minh:**
    - Phương thức tiếp cận giảm dần liên tục (**CDO**) giảm tiếng ồn & nhiên liệu.
    - Tối ưu hóa giờ khởi hành, giảm thời gian nổ máy chờ trên đường lăn.
    - Quy hoạch vành đai đệm và cách âm cho khu dân cư giáp sân bay.
- **Gợi ý góc nhìn 3D máy bay:**
  - **Vị trí:** **Bên trong Buồng lái (Cockpit — góc nhìn từ sau vai cơ trưởng & cơ phó)** — lộ toàn cảnh bảng điều khiển, màn hình PFD/ND sáng sắc nét và cần đẩy lực (throttle).
  - **Chuyển động:** Camera lướt qua cửa buồng lái vào vị trí trung tâm phía sau ghế phi công.
- **Lời thoại chi tiết (Người 3 — ~1 phút 05 giây):**
  > "Cảm ơn [Tên Người 2]. Chào mừng thầy cô và các bạn đã tiến vào không gian cuối cùng của chiếc máy bay: **Buồng lái** — nơi các quyết định kỹ thuật, vận hành và tuân thủ pháp lý hội tụ.  
  > Để đáp ứng các chuẩn mực khắt khe như Chapter 14 và QCVN 26:2025, ngành hàng không kết hợp đồng thời hai nhóm giải pháp. Về **kỹ thuật tại nguồn**, thế hệ động cơ phản lực tỷ số đường vòng cao (*High-Bypass Turbofan*) cùng miệng ống xả răng cưa (*Chevron*) giúp hòa trộn dòng khí êm hơn, kết hợp vật liệu cách âm đa lớp ở cả thân máy bay lẫn khu thử động cơ mặt đất.  
  > Về **khai thác**, phi công và kiểm soát không lưu áp dụng phương thức **tiếp cận giảm dần liên tục (CDO)** — thay vì hạ độ cao theo bậc thang phải tăng ga nhiều lần gây ồn lớn, máy bay lướt xuống êm ái, vừa giảm tiếng ồn tới khu dân cư vừa tiết kiệm đáng kể nhiên liệu."

---

#### Slide 11 — Án lệ Kinh điển: *Hatton & Others v. UK* (ECHR 2003 — Heathrow)
- **Người trình bày:** Người 3
- **Bố cục đề xuất:** `Case Study Split` (Trái: Tóm tắt Vụ kiện & Căn cứ ECHR; Phải: Phán quyết 2 chiều + Bài học pháp lý)
- **Nội dung hiển thị trên slide:**
  - **Tiêu đề:** Án lệ Kinh điển: *Hatton & Others v. UK* (ECHR 2003)
  - **Bối cảnh:** Cư dân quanh sân bay **Heathrow (Anh)** kiện cơ chế bay đêm vi phạm **Điều 8 ECHR** *(quyền riêng tư và nơi ở)*.
  - **Phán quyết của Đại Phẩm tòng ECHR (2003):**
    - **Không vi phạm Điều 8:** Quốc gia có *khoảng trống đánh giá* cân bằng lợi ích kinh tế hàng không với quyền cư dân.
    - **Vi phạm Điều 13:** Thiếu cơ chế tư pháp hiệu quả để người dân khiếu kiện tính tương xứng của chính sách tiếng ồn.
  - **Ý nghĩa:** Lần đầu đặt ô nhiễm tiếng ồn sân bay trong khuôn khổ **nhân quyền** và minh bạch chính sách.
- **Gợi ý góc nhìn 3D máy bay:**
  - **Vị trí:** **Cận cảnh bảng điều khiển & Màn hình PFD (Primary Flight Display)** trong buồng lái — góc nghiêng điện ảnh cho thấy kim cân bằng đường chân trời nhân tạo (artificial horizon).
  - **Chuyển động:** Camera dolly nhẹ vào màn hình PFD, ẩn dụ cho phép cân bằng tinh tế giữa kinh tế và quyền con người.
- **Lời thoại chi tiết (Người 3 — ~1 phút 10 giây):**
  > "Nhưng khi xung đột giữa sân bay và cư dân không thể giải quyết bằng kỹ thuật, câu chuyện sẽ bước ra tòa án. Hãy nhìn vào hai án lệ quốc tế kinh điển và hoàn toàn có thật.  
  > Án lệ thứ nhất là vụ ***Hatton and Others v. United Kingdom*** năm **2003** tại Tòa án Nhân quyền Châu Âu (ECHR) liên quan đến sân bay **Heathrow, London**. Đại diện cư dân kiện Chính phủ Anh vì chính sách bay đêm từ năm 1993 gây mất ngủ nghiêm trọng, vi phạm **Điều 8 Công ước Châu Âu về Nhân quyền**.  
  > Đại Phẩm tòng ECHR đã ra một phán quyết rất đáng suy ngẫm: một mặt tuyên Anh **không vi phạm Điều 8**, vì Nhà nước có 'khoảng trống đánh giá' (*margin of appreciation*) để cân bằng lợi ích kinh tế quốc gia của sân bay Heathrow; nhưng mặt khác tuyên Anh **vi phạm Điều 13**, vì pháp luật nội địa khi đó không cho phép người dân một cơ chế kiện tụng đủ hiệu quả để thẩm định chính sách tiếng ồn. Án lệ này đã mở đường cho việc coi ô nhiễm tiếng ồn hàng không là một vấn đề nhân quyền thực thụ."

---

#### Slide 12 — Án lệ Hiện đại: Chuỗi Phán quyết Sân bay Schiphol (Hà Lan, 2023–2025)
- **Người trình bày:** Người 3
- **Bố cục đề xuất:** `Timeline / Two-Front Legal Clash` (2 mặt trận song song 03/2024 vs 07/2024 + bước ngoặt 03/2025 của Ủy ban Châu Âu)
- **Nội dung hiển thị trên slide:**
  - **Tiêu đề:** Án lệ Hiện đại: Sân bay Schiphol (Hà Lan, 2023–2025)
  - **Mặt trận 1 — Quyền cư dân (03/2024):** Tòa Quận The Hague tuyên Hà Lan **vi phạm Điều 8 ECHR** vì không bảo vệ dân khỏi tiếng ồn kéo dài.
  - **Mặt trận 2 — Luật Hàng không (07/2024):** Tòa Tối cao Hà Lan **cấm đơn phương cắt trần 460.000 chuyến/năm** khi bỏ qua quy trình **Balanced Approach**.
  - **Cập nhật (03/2025):** Ủy ban Châu Âu yêu cầu Hà Lan hoàn thiện kế hoạch giảm ồn (bổ sung cả máy bay tư nhân).
  - **Bài học cốt lõi:** Bảo vệ dân là bắt buộc, nhưng **phải tuân thủ đúng trình tự ICAO Doc 9829**.
- **Gợi ý góc nhìn 3D máy bay:**
  - **Vị trí:** **Góc nhìn qua Kính lái Buồng lái (Cockpit HUD View)** — nhìn thẳng ra đường chân trời qua lớp kính hiển thị thông số bay.
  - **Chuyển động:** Máy bay nghiêng nhẹ rồi tự cân bằng lại đúng trục chân trời (biểu trưng cho sự cân bằng hai cực pháp lý).
- **Lời thoại chi tiết (Người 3 — ~1 phút 20 giây):**
  > "Hai mươi năm sau, bài toán cân bằng đó trở nên kịch tính hơn bao giờ hết trong **chuỗi phán quyết Sân bay Schiphol (Hà Lan) giai đoạn 2023–2025** — vụ việc phản ánh trọn vẹn cả hai cực của Luật Hàng không hiện đại.  
  > Ở **Mặt trận thứ nhất**, tháng **03/2024**, Tòa án Quận The Hague phán quyết Nhà nước Hà Lan đã hành động trái pháp luật và **vi phạm Điều 8 ECHR** vì suốt nhiều năm không bảo vệ hàng trăm nghìn cư dân quanh Schiphol khỏi tiếng ồn và mất ngủ.  
  > Thế nhưng ở **Mặt trận thứ hai**, khi Chính phủ Hà Lan định đơn phương cắt giảm trần khai thác xuống còn 460.000 chuyến bay mỗi năm, các hãng hàng không như KLM, Delta và hiệp hội IATA đã khởi kiện ngược lại. Kết quả là tháng **07/2024**, **Tòa án Tối cao Hà Lan** phán quyết Nhà nước **không được phép đơn phương hạn chế khai thác** nếu bỏ qua trình tự **Cách tiếp cận Cân bằng (Balanced Approach)** của ICAO và EU! Đến tháng **03/2025**, Ủy ban Châu Âu tiếp tục yêu cầu Hà Lan bổ sung kiểm soát cả máy bay tư nhân.  
  > Vụ Schiphol là bài học đắt giá nhất cho mọi nhà làm luật hàng không: bảo vệ quyền yên tĩnh của người dân là nghĩa vụ bắt buộc, nhưng cách thực thi bắt buộc phải tuân thủ đúng trình tự pháp lý quốc tế."

---

#### Slide 13 — Hàng không Xanh Việt Nam 2026+: CORSIA & Nhiên liệu SAF
- **Người trình bày:** Người 3
- **Bố cục đề xuất:** `Big Stat + Context` (Trái: mốc **`01/01/2026`** màu xanh lá cấp phép `--accent-cleared-green`; Phải: 3 điểm về CORSIA, Điều 9 Luật 130/2025 & thách thức SAF)
- **Nội dung hiển thị trên slide:**
  - **Tiêu đề:** Tương lai Hàng không Xanh Việt Nam: CORSIA & SAF
  - **Mốc lịch sử:** **`01/01/2026`** — Việt Nam chính thức tham gia giai đoạn tự nguyện **CORSIA** (Annex 16 Vol IV).
  - **Các ý chính:**
    - **Hành lang pháp lý đồng bộ:** Kết nối trực tiếp với **Điều 9 Luật HKDDVN 130/2025/QH15** (hiệu lực 01/07/2026).
    - **Cơ chế vận hành:** Hệ thống **MRV** (Giám sát – Báo cáo – Thẩm tra), tín chỉ các-bon và nhiên liệu bền vững **SAF**.
    - **Cơ hội & Thách thức:** Nâng vị thế hội nhập xanh, nhưng tạo áp lực chi phí tín chỉ & chuyển đổi đội bay cho hãng nội địa.
- **Gợi ý góc nhìn 3D máy bay:**
  - **Vị trí:** Camera **vươn ra khỏi kính chắn gió Buồng lái**, bay ngược nhìn trực diện mũi máy bay đang xuyên qua tầng mây hướng lên vùng trời xanh sáng.
  - **Chuyển động:** Chuyển sắc ánh sáng bầu trời từ đêm sâu sang ánh xanh bình minh (`#0F233D` điểm nhấn `#10B981` / `#38BDF8`).
- **Lời thoại chi tiết (Người 3 — ~1 phút):**
  > "Khép lại góc nhìn từ buồng lái, ô nhiễm hàng không trong thập kỷ tới không chỉ là câu chuyện tiếng ồn quanh sân bay mà còn là cuộc đua **giảm phát thải các-bon toàn cầu**.  
  > Từ ngày **01/01/2026**, Việt Nam đã chính thức tham gia giai đoạn tự nguyện của cơ chế **CORSIA** thuộc Phụ ước 16 Quyển IV — trước khi cơ chế này bước vào giai đoạn bắt buộc từ năm 2027. Kết hợp với **Điều 9 Luật Hàng không dân dụng 130/2025/QH15**, các hãng hàng không Việt Nam đang bước vào kỷ nguyên vận hành hệ thống giám sát MRV, bù trừ tín chỉ các-bon và từng bước sử dụng nhiên liệu hàng không bền vững **SAF**. Đây vừa là thách thức lớn về chi phí, vừa là tấm hộ chiếu xanh bắt buộc để hàng không Việt Nam hội nhập sâu rộng."

---

#### Slide 14 — Tổng kết: 3 Trụ cột Pháp lý Bảo vệ Bầu trời Xanh
- **Người trình bày:** Người 3 *(dẫn dắt chuyển sang Mini-game Slot Machine cùng cả nhóm)*
- **Bố cục đề xuất:** `3-Pillar Summary` (3 cột tóm tắt sắc gọn + lời cảm ơn)
- **Nội dung hiển thị trên slide:**
  - **Tiêu đề:** Tổng kết: 3 Trụ cột Pháp lý Bảo vệ Bầu trời Xanh
  - **01 · Chuẩn hóa Quốc tế:** Công ước Chicago, **ICAO Annex 16 (Vol I–IV)**, chuẩn **Chapter 14** & **Balanced Approach**.
  - **02 · Siết chặt Nội luật 2026:** **Luật 130/2025/QH15**, **TT 52/2022**, **QCVN 26:2025/BNNMT** & chế tài song song **NĐ 162 / NĐ 45**.
  - **03 · Cân bằng Bền vững:** Hài hòa giữa tăng trưởng hàng không, quyền sống yên tĩnh của cư dân (Án lệ Heathrow, Schiphol) và lộ trình **CORSIA / SAF**.
- **Gợi ý góc nhìn 3D máy bay:**
  - **Vị trí:** **Bay lùi toàn cảnh trên tầng mây** — thu trọn chiếc máy bay đang bay vững vàng giữa bầu trời rộng mở.
  - **Chuyển động:** Camera quỹ đạo chậm (slow orbit), tạo nhịp thở trang trọng trước khi chuyển sang sân chơi cuối bài.
- **Lời thoại chi tiết (Người 3 — ~50 giây):**
  > "Tóm lại, bài toán ô nhiễm hàng không được giải quyết trên **3 trụ cột pháp lý lớn**: chuẩn mực kỹ thuật toàn cầu từ ICAO Phụ ước 16, hành lang pháp lý nội địa vừa được nâng cấp mạnh mẽ năm 2026 của Việt Nam, và nghệ thuật cân bằng lợi ích giữa phát triển kinh tế với quyền lợi cộng đồng như các án lệ Heathrow và Schiphol đã chứng minh.  
  > **[Transition Cue → Slide 15 Mini-game]:** Xin cảm ơn thầy/cô và các bạn đã lắng nghe! Và bây giờ, để khuấy động giảng đường và cùng ôn lại những kiến thức pháp lý vừa trình bày, cả 3 thành viên nhóm mình xin mời các bạn bước vào **Trò chơi Quay số Slot Machine** — nơi chiếc máy bay sẽ hạ cánh xuống sân đỗ để chọn ngẫu nhiên những 'phi công may mắn' trả lời 8 câu hỏi ôn tập!"

---

### PHẦN 4 — MINI-GAME TƯƠNG TÁC CUỐI BÀI (Slide 15 — Cả 3 người điều phối)

---

#### Slide 15 — Sân khấu Mini-game: Slot Machine Ôn tập Pháp lý
- **Người điều phối:** Cả 3 người *(Người 1 điều khiển gạt cần & đọc câu hỏi · Người 2 mời bạn sinh viên & ghi nhận câu trả lời · Người 3 công bố đáp án & căn cứ pháp lý)*
- **Bố cục đề xuất:** `Interactive Slot Machine Stage`
  - **Khung máy Slot Machine 3 cuộn:** `Slot 1: HỌ` | `Slot 2: TÊN ĐỆM` | `Slot 3: TÊN` *(tỷ lệ cột `1fr 1fr 1.35fr`; tên 4 tiếng đưa 2 tiếng cuối vào Slot 3, VD: `Nguyễn` | `Trần` | `Minh Anh`)*.
  - **Cơ chế khóa lượt:** Mỗi câu hỏi chỉ cho phép **gạt cần đúng 1 lần** (`1 lượt quay / 1 câu hỏi`); khóa cần gạt ngay sau khi ra tên sinh viên và chỉ mở khóa khi bấm chuyển sang câu hỏi tiếp theo.
  - **Tùy biến linh hoạt:** Hỗ trợ nút cài đặt (phím tắt `R`) để người dùng dán danh sách tên sinh viên lớp mình và chỉnh sửa/thay thế danh sách câu hỏi riêng.
- **Gợi ý góc nhìn 3D máy bay:**
  - **Vị trí:** **Sân đỗ / Hangar ánh sáng sân khấu hàng không** — chiếc máy bay đậu uy nghiêm ở hậu cảnh, đèn cánh và đèn pha sân đỗ tạo điểm nhấn, nhường không gian trung tâm sắc nét cho khung máy Slot Machine 3 cuộn.

---

## 3. Bộ 8 Câu hỏi Ôn tập Pháp lý (Ghép sẵn cho Slot Machine)

> **Lưu ý tích hợp cho `@slide-architect`:** Bộ 8 câu hỏi dưới đây bám sát 100% nội dung vừa thuyết trình và đã được kiểm chứng pháp lý cập nhật 2026. Trong mã nguồn HTML/JS, hãy lưu bộ câu hỏi này dưới dạng mảng `QUESTIONS` cấu trúc rõ ràng để người dùng có thể chỉnh sửa hoặc thay thế bằng bộ câu hỏi riêng trong vài giây.

### Câu 1 (Trắc nghiệm — Pháp luật Việt Nam 2026)
- **Câu hỏi:** Luật Hàng không dân dụng Việt Nam số **130/2025/QH15** (thay thế Luật 2006 sửa đổi 2014) chính thức có hiệu lực từ ngày nào và quy định về giảm tiếng ồn, khí thải, CORSIA, SAF tại điều nào?
  - A. 01/01/2026 — Điều 7
  - B. **01/07/2026 — Điều 9**
  - C. 01/01/2027 — Điều 54
  - D. 01/03/2026 — Điều 26
- **Đáp án đúng:** **B. 01/07/2026 — Điều 9**
- **Căn cứ pháp lý:** Luật Hàng không dân dụng Việt Nam số `130/2025/QH15` (Quốc hội khóa XV thông qua ngày 10/12/2025, hiệu lực thi hành từ 01/07/2026), Điều 9.

### Câu 2 (Trắc nghiệm — Tiêu chuẩn Quốc tế ICAO)
- **Câu hỏi:** Theo Phụ ước 16 Quyển I (Annex 16 Vol I) Công ước Chicago, đơn vị đo chuẩn để chứng nhận tiếng ồn tàu bay tại 3 điểm đo (*Lateral, Flyover, Approach*) là gì?
  - A. dB(A)
  - B. Lden
  - C. **EPNdB** *(Effective Perceived Noise decibel)*
  - D. Hz
- **Đáp án đúng:** **C. EPNdB**
- **Căn cứ pháp lý:** ICAO Annex 16, Volume I (*Aircraft Noise*), Part II — chỉ số EPNdB tính đến cả cường độ, tần số và thời lượng tiếng ồn tàu bay bay qua.

### Câu 3 (Trắc nghiệm — Cách tiếp cận Cân bằng ICAO)
- **Câu hỏi:** Trong 4 trụ cột của **Cách tiếp cận Cân bằng (Balanced Approach — ICAO Doc 9829)**, biện pháp nào **chỉ được phép áp dụng sau cùng** sau khi đã đánh giá 3 trụ cột còn lại?
  - A. Giảm tiếng ồn tại nguồn
  - B. Quy hoạch và quản lý sử dụng đất
  - C. Quy trình khai thác giảm tiếng ồn (CDO)
  - D. **Hạn chế khai thác (Operating restrictions)**
- **Đáp án đúng:** **D. Hạn chế khai thác (Operating restrictions)**
- **Căn cứ pháp lý:** ICAO Doc 9829 (*Guidance on the Balanced Approach to Aircraft Noise Management*).

### Câu 4 (Trắc nghiệm — Quy chuẩn Tiếng ồn mới 2025–2026)
- **Câu hỏi:** Theo quy chuẩn tiếng ồn quốc gia mới **QCVN 26:2025/BNNMT**, giới hạn tiếng ồn tối đa tại **Khu vực B (khu dân cư, nhà ở)** cho 3 khung giờ Ngày / Tối / Đêm lần lượt là bao nhiêu?
  - A. 70 / 60 / 55 dBA
  - B. **55 / 50 / 45 dBA**
  - C. 65 / 55 / 50 dBA
  - D. 50 / 45 / 40 dBA
- **Đáp án đúng:** **B. 55 / 50 / 45 dBA** *(Ngày 06h–18h: 55 dBA · Tối 18h–22h: 50 dBA · Đêm 22h–06h: 45 dBA)*.
- **Căn cứ pháp lý:** Thông tư `01/2025/TT-BNNMT` ngày 15/05/2025 ban hành `QCVN 26:2025/BNNMT` (thay thế QCVN 26:2010/BTNMT, hiệu lực 14/11/2025, bắt buộc toàn quốc 01/01/2027).

### Câu 5 (Trắc nghiệm — Phân định Trách nhiệm)
- **Câu hỏi:** Theo **Thông tư 52/2022/TT-BGTVT**, chủ thể nào chịu trách nhiệm lập **Bản đồ tiếng ồn** đối với cảng hàng không liền kề khu dân cư theo hướng dẫn ICAO Doc 9911?
  - A. Hãng hàng không (Người khai thác tàu bay)
  - B. **Người khai thác cảng hàng không, sân bay**
  - C. Doanh nghiệp cung cấp dịch vụ bảo đảm hoạt động bay (VATM)
  - D. Ủy ban nhân dân cấp tỉnh
- **Đáp án đúng:** **B. Người khai thác cảng hàng không, sân bay**
- **Căn cứ pháp lý:** Điều 8 Thông tư `52/2022/TT-BGTVT` và Khoản 14 Điều 6 Nghị định `05/2021/NĐ-CP` (gửi Cục HKVN, Cảng vụ hàng không và UBND cấp tỉnh).

### Câu 6 (Trắc nghiệm — Chế tài Xử phạt)
- **Câu hỏi:** Theo **Điều 22 Nghị định 45/2022/NĐ-CP**, mức phạt tiền tối đa đối với **tổ chức** có hành vi gây tiếng ồn vượt quy chuẩn kỹ thuật từ **40 dBA trở lên** là bao nhiêu?
  - A. 160 triệu đồng
  - B. 200 triệu đồng
  - C. **320 triệu đồng** *(kèm đình chỉ hoạt động 6 – 12 tháng)*
  - D. 500 triệu đồng
- **Đáp án đúng:** **C. 320 triệu đồng**
- **Căn cứ pháp lý:** Khoản 10 Điều 22 & Khoản 2 Điều 6 Nghị định `45/2022/NĐ-CP` (cá nhân phạt 140–160 triệu đồng; tổ chức phạt gấp 2 lần = 280–320 triệu đồng).

### Câu 7 (Trả lời ngắn / Trắc nghiệm — Án lệ Quốc tế Schiphol)
- **Câu hỏi:** Vì sao **Tòa án Tối cao Hà Lan (07/2024)** phán quyết Chính phủ Hà Lan **không được đơn phương** cắt giảm trần chuyến bay tại sân bay Schiphol xuống 460.000 chuyến/năm?
  - A. Vì sân bay Schiphol không gây tiếng ồn vượt chuẩn WHO
  - B. Vì Hà Lan không phải thành viên của ICAO
  - C. **Vì Chính phủ đã bỏ qua quy trình Cách tiếp cận Cân bằng (Balanced Approach) bắt buộc của ICAO/EU**
  - D. Vì các hãng hàng không được miễn trừ hoàn toàn trách nhiệm tiếng ồn
- **Đáp án đúng:** **C. Vì Chính phủ đã bỏ qua quy trình Cách tiếp cận Cân bằng (Balanced Approach) bắt buộc của ICAO/EU**
- **Căn cứ pháp lý:** Phán quyết Tòa án Tối cao Hà Lan (07/2024) về áp dụng quy định EU 598/2014 & ICAO Doc 9829 (*Balanced Approach*).

### Câu 8 (Trả lời ngắn / Trắc nghiệm — Cơ chế CORSIA 2026)
- **Câu hỏi:** Việt Nam chính thức tham gia giai đoạn tự nguyện của cơ chế bù trừ và giảm phát thải các-bon hàng không quốc tế (**CORSIA** — Phụ ước 16 Quyển IV) từ mốc thời gian nào?
  - A. 01/01/2024
  - B. 01/07/2025
  - C. **01/01/2026**
  - D. 01/01/2027
- **Đáp án đúng:** **C. 01/01/2026**
- **Căn cứ pháp lý:** Đăng ký của Cục Hàng không Việt Nam với ICAO (30/06/2025) về việc tham gia giai đoạn tự nguyện CORSIA từ 01/01/2026 (Phụ ước 16, Quyển IV).

---

## 4. Ghi chú Kỹ thuật cho `@slide-architect` khi Lập trình Deck & Slot Machine

1. **Ánh xạ Camera 3D liền mạch:** 15 slide đi trọn hành trình **Ngoài trời / Đường băng (S1–S2) → Toàn thân ngoài & Động cơ (S3–S4) → Cánh & Vỏ cắt lớp (S5–S6) → Khoang hành khách & Cửa sổ (S7–S8) → Tiến tới Buồng lái & Bên trong Buồng lái (S9–S12) → Vươn ra tầng mây (S13–S14) → Sân đỗ Hangar cho Slot Machine (S15)**.
2. **Speaker Notes (phím `N`):** Gắn nguyên văn phần *Lời thoại chi tiết* và *Transition Cue* của từng slide vào bảng Speaker Notes, hiển thị rõ nhãn `NGƯỜI 1` / `NGƯỜI 2` / `NGƯỜI 3` để 3 bạn cầm máy trình chiếu dễ theo dõi.
3. **Danh sách mẫu sinh viên cho Slot Machine:** Cung cấp sẵn danh sách mẫu gồm đủ các dạng tên 2 tiếng (VD: `Trần Bình`), 3 tiếng (VD: `Nguyễn Văn An`), và 4 tiếng (VD: `Nguyễn Trần Minh Anh` → `Nguyễn` | `Trần` | `Minh Anh`) để kiểm thử ngay quy tắc tách slot, đồng thời cho phép dán danh sách lớp thực tế qua hộp thoại cài đặt (`R`).
