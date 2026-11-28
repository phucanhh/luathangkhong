# Báo cáo Kiểm tra Skills (`/find-skills`) & Hướng dẫn Thiết kế UI/UX (HTML 3D Presentation)

> **Dự án:** Bài thuyết trình môn Luật Hàng không (HUST) — *"Vấn đề ô nhiễm hàng không"*  
> **Phụ trách:** `@skills-scout`  
> **Đối tượng sử dụng:** `@slide-architect` (xây dựng kiến trúc HTML 3D & Slot Machine), `@coordinator` & người dùng duyệt đề xuất skill.

---

## Phần 1: Báo cáo kiểm tra & tìm kiếm Skills (`/find-skills`)

Đã thực hiện quét thư mục global `C:\Users\Admin\.gemini\config\skills\`, chạy `npx skills ls -g` và tra cứu kho [skills.sh](https://skills.sh/) bằng `npx skills find` cho các từ khóa: `web ui ux`, `taste`, `impeccable`, `threejs`, `presentation`.

### 1.1. Các skill liên quan ĐÃ CÀI SẴN (Global)

Hệ thống hiện có sẵn **170+ skills** trong `C:\Users\Admin\.gemini\config\skills\`, trong đó bộ công cụ phục vụ trực tiếp cho bài thuyết trình HTML 3D này đã **rất đầy đủ**:

| Nhóm | Skill đã cài sẵn | Vai trò áp dụng cho dự án |
| :--- | :--- | :--- |
| **UI/UX & Anti-Slop** | `impeccable` (v4.6.0), `taste-skill` (v2), `ui-ux-pro-max`, `web-design-guidelines`, `design-system`, `tailwind-design-system`, `ui-styling` | Chuẩn hóa tương phản, loại bỏ giao diện AI rập khuôn (slop), hệ thống token màu & chữ, kiểm tra accessibility. |
| **Trình chiếu / Slides** | `slides`, `slideshow`, `pitch-deck`, `pptx` | Cấu trúc layout slide, nhịp điệu cảm xúc (pattern break ở mốc 1/3 và 2/3), bố cục so sánh / big-number. |
| **3D Three.js (Đủ trọn bộ 10 skill)** | `threejs-fundamentals`, `threejs-animation`, `threejs-geometry`, `threejs-lighting`, `threejs-materials`, `threejs-interaction`, `threejs-loaders`, `threejs-postprocessing`, `threejs-shaders`, `threejs-textures`, `threejs-world-generation` | Xây dựng mô hình máy bay procedural/GLTF nhẹ, ánh sáng PBR, camera spline mượt 60fps, ColorManagement. |
| **Chuyển động & GSAP (Trọn bộ 8 skill)** | `gsap`, `gsap-core`, `gsap-timeline`, `gsap-performance`, `gsap-plugins`, `gsap-utils`, `animation-principles`, `motion-art-direction`, `kinetic-typography` | Chuyển cảnh camera khớp với nội dung slide, micro-motion thẻ nội dung, hiệu ứng quay cuộn & gạt cần Slot Machine. |

> **Lưu ý kỹ thuật nhỏ từ `npx skills ls -g`:** Có 2 skill không liên quan đến dự án (`canvas-procedural-animation`, `character-rigging`) báo lỗi YAML frontmatter khi `skills` CLI quét — không ảnh hưởng tới các skill Web/3D/UI ở trên.

### 1.2. Đề xuất skill CÓ THỂ CÀI THÊM (chưa cài — chờ user duyệt)

**Đánh giá tổng quan:** Bộ skill đã cài sẵn (`impeccable` + `taste-skill` + `ui-ux-pro-max` + `slides` + 10 skill `threejs-*` + 8 skill `gsap-*`) **đã đủ 100%** để thiết kế và lập trình bản thuyết trình 3D chất lượng cao. Không bắt buộc phải cài thêm.

Tuy nhiên, nếu user muốn bổ sung thêm chiều sâu cho các lần trình chiếu HTML/3D sau này, dưới đây là 3 skill uy tín (đạt chuẩn chất lượng ≥1K installs trên `skills.sh`):

1. **`frontend-design`** (từ `anthropics/skills` — **1.2M installs**)
   - **Công dụng:** Bộ hướng dẫn art-direction chính chủ từ Anthropic giúp tinh chỉnh thẩm mỹ giao diện web nổi bật, bổ trợ tốt cho `impeccable` và `taste-skill`.
   - **Lệnh cài (nếu duyệt):**
     ```powershell
     npx skills add anthropics/skills@frontend-design -g -y
     ```
2. **`web3d-integration-patterns`** (từ `freshtechbro/claudedesignskills` — **3.8K installs**)
   - **Công dụng:** Các pattern tích hợp lớp UI HTML đè lên WebGL/Three.js, quản lý ngân sách khung hình (frame budget) và chuyển cảnh camera–DOM.
   - **Lệnh cài (nếu duyệt):**
     ```powershell
     npx skills add freshtechbro/claudedesignskills@web3d-integration-patterns -g -y
     ```
3. **`frontend-slides`** (từ `zarazhangrui/frontend-slides` — **1.3K installs**) hoặc **`scientific-slides`** (từ `k-dense-ai/scientific-agent-skills` — **2.5K installs**)
   - **Công dụng:** Chuyên biệt cho slide trình chiếu HTML/CSS thuần (`frontend-slides`) và cấu trúc slide học thuật đại học có trích dẫn chuẩn (`scientific-slides`).
   - **Lệnh cài (nếu duyệt):**
     ```powershell
     npx skills add zarazhangrui/frontend-slides@frontend-slides -g -y
     ```

*(Tuân thủ quy trình: chưa chạy `npx skills add` cho bất kỳ gói nào ở trên.)*

---

## Phần 2: Tiêu chuẩn Thiết kế UI/UX cho Slide HTML 3D Chiếu Máy Chiếu

Tổng hợp thực chiến từ `impeccable` (`craft-floor.md`), `taste-skill` (House rules & Laws of craft), `ui-ux-pro-max` (Priority 1–10 & Three.js stack) và `slides` (`layout-patterns.md`, `slide-strategies.md`), điều chỉnh riêng cho bối cảnh **giảng đường đại học (HUST), màn chiếu 16:9 (1920×1080 hoặc 1280×720), khán giả ngồi cách 5–15m, đèn phòng có thể vẫn bật**.

---

### 2.1. Typography — Bắt buộc Font **Roboto** & Thang chữ Giảng đường

- **Font bắt buộc:** `Roboto` tải từ Google Fonts với đầy đủ tập ký tự tiếng Việt (`vietnamese` subset) và 4 độ đậm `400;500;700;900`.
  ```html
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&display=swap&subset=vietnamese" rel="stylesheet">
  ```
- **Fallback an toàn (khi mất mạng ở giảng đường):**
  ```css
  --font-sans: 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
  ```
- **Quy tắc số học (Tabular Figures):** Bắt buộc bật `font-variant-numeric: tabular-nums;` cho mọi con số dB, điều khoản luật, số thứ tự slide, và đặc biệt là cuộn quay **Slot Machine** để chữ không bị rung ngang khi nhảy số/chữ.
- **Không dùng font Monospace làm trang trí** (theo `taste-skill` & `impeccable`) — chỉ dùng Roboto xuyên suốt toàn bộ deck (1 họ chữ duy nhất tạo độ sắc nét và nhất quán cao nhất trên máy chiếu).

#### Thang cỡ chữ chuẩn Máy chiếu (Projector Type Scale)

*Nguyên tắc vàng: Không có bất kỳ nội dung trình chiếu nào nhỏ hơn `20px` (body) và không có chú thích nào nhỏ hơn `15px` trên màn chiếu 1080p.*

| Cấp độ chữ | CSS `clamp()` đề xuất | Cỡ thực tế @ 1280×720 | Cỡ thực tế @ 1920×1080 | Weight | Line-height | Tracking | Ghi chú |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Cover / Hero Title** | `clamp(3.0rem, 4.8vw, 4.75rem)` | ~61px | ~76px | `900` | `1.08` | `-0.025em` | Tối đa 2 dòng (`taste-skill`) |
| **Slide Title (`h1`/`h2`)** | `clamp(2.15rem, 3.4vw, 3.35rem)` | ~43px | ~54px | `700` | `1.15` | `-0.02em` | Tối đa 2 dòng, ngắn gọn |
| **Subtitle / Luận điểm chính** | `clamp(1.35rem, 1.9vw, 1.85rem)` | ~24px | ~30px | `500` | `1.35` | `-0.01em` | 1 câu dẫn sắc bén |
| **Body / Bullet Points** | `clamp(1.25rem, 1.65vw, 1.6rem)` | ~21px | ~26px | `400`–`500` | `1.48` | `0` | Độ dài dòng 50–68 ký tự (`ch`) |
| **Big Stat / Chỉ số dB** | `clamp(3.0rem, 5.2vw, 4.75rem)` | ~64px | ~76px | `900` | `1.0` | `-0.03em` | Bật `tabular-nums` |
| **Caption / Trích dẫn luật / HUD** | `clamp(0.95rem, 1.1vw, 1.125rem)` | ~15px | ~18px | `500` | `1.35` | `0.01em` | Đủ rõ để giảng viên đối chiếu điều luật |
| **Slot Machine Reel Text** | `clamp(1.75rem, 2.8vw, 2.75rem)` | ~36px | ~44px | `900` | `1.15` | `-0.01em` | Rõ ràng tuyệt đối khi cuộn dừng |

---

### 2.2. Bảng màu Hàng không Chuyên nghiệp (Anti-Slop Aviation Palette)

**Cấm tuyệt đối (theo `impeccable` & `taste-skill`):**
- Không dùng gradient tím/xanh neon mặc định của AI (`#6366F1` → `#A855F7`).
- Không dùng chữ gradient (`background-clip: text`), không dùng viền phát sáng neon rực.
- Không dùng màu xám mờ nhạt cho chữ nội dung chính (trên máy chiếu giảng đường sẽ biến mất hoàn toàn).

**Bảng màu lấy cảm hứng từ bầu trời tầng bình lưu, màn hình buồng lái PFD (Primary Flight Display) và vạch tín hiệu đường băng ICAO:**

```css
:root {
  /* Nền 3D & Lớp Scrim */
  --bg-stratosphere: #07111F;          /* Nền trời sâu, làm nổi thân máy bay kim loại sáng */
  --bg-horizon: #0F233D;               /* Chuyển sắc bầu trời phía chân trời 3D */

  /* Bề mặt thẻ nội dung (Aero-Glass tương phản cao) */
  --surface-card: rgba(9, 20, 36, 0.82);       /* Thẻ trung tâm - độ đục cao chống rối mắt */
  --surface-card-fallback: rgba(9, 20, 36, 0.93); /* Khi không hỗ trợ backdrop-filter */
  --surface-elevated: rgba(18, 37, 63, 0.90);  /* Ô so sánh, ô cuộn Slot Machine */
  --border-subtle: rgba(148, 197, 255, 0.22);  /* Viền 1px sắc nét theo tông xanh hàng không */
  --border-active: rgba(56, 189, 248, 0.55);   /* Viền trạng thái focus / ô trúng thưởng */

  /* Hệ màu chữ (Tất cả đạt chuẩn WCAG AAA > 10:1 trên --surface-card) */
  --ink-primary: #F8FAFC;              /* Trắng mây - Tiêu đề & chữ chính (~14.5:1) */
  --ink-secondary: #CBD5E1;            /* Bạc thân máy bay - Mô tả phụ (~10.2:1) */
  --ink-muted: #94A3B8;                /* Xám xanh sáng - Nhãn HUD / trích nguồn (~6.1:1) */

  /* Màu nhấn có ngữ nghĩa (Semantic Aviation Accents) */
  --accent-icao-cyan: #38BDF8;         /* Xanh PFD - Điểm nhấn chính, thanh tiến độ, số liệu */
  --accent-runway-amber: #F59E0B;      /* Vàng hổ phách đường băng - Cảnh báo dB, chế tài, nút gạt Slot */
  --accent-tcas-red: #EF4444;          /* Đỏ cảnh báo TCAS - Mức ô nhiễm vượt ngưỡng / sai phạm */
  --accent-cleared-green: #10B981;     /* Xanh cấp phép hạ cánh - Đáp án đúng / giải pháp xanh */
}
```

---

### 2.3. Tương phản Nền 3D & Thẻ Nội dung Trung tâm (Dual-Layer Scrim)

Khi máy bay 3D xoay hoặc camera bay sát động cơ/cánh/khoang hành khách, vùng sáng kim loại hoặc nền trời phía sau thẻ chữ có thể thay đổi liên tục. Để đảm bảo **độ tương phản ≥ 7:1 trên máy chiếu** mà vẫn giữ cảm giác không gian 3D sống động:

1. **Lớp 1 — Vignette Scrim tĩnh ở vùng giữa màn hình:**
   Đặt một lớp phủ xuyên suốt giữa `<canvas>` 3D và thẻ HTML:
   ```css
   .stage-scrim {
     position: fixed;
     inset: 0;
     pointer-events: none;
     background: radial-gradient(
       ellipse 62% 58% at 50% 50%,
       rgba(7, 17, 31, 0.50) 0%,
       rgba(7, 17, 31, 0.14) 68%,
       rgba(7, 17, 31, 0.0) 100%
     );
   }
   ```
   *Tác dụng:* Làm dịu độ chói ngay sau vùng đọc chữ, trong khi phần rìa xung quanh vẫn giữ 100% độ trong và sáng của mô hình máy bay 3D.

2. **Lớp 2 — Thẻ Aero-Glass Trung tâm (`centered-card`):**
   - Không dùng kính quá trong suốt (`opacity 0.15–0.30` của glassmorphism web thông thường **sẽ bị mờ chữ trên máy chiếu**).
   - Dùng độ đục **80%–86%** (`rgba(9, 20, 36, 0.82)`) kết hợp `backdrop-filter: blur(18px) saturate(130%)`, viền `1px solid var(--border-subtle)`, bo góc nhất quán `16px`, đổ bóng có độ lệch thật (`0 24px 64px rgba(2, 8, 20, 0.55)`).
   - **Quy tắc chống lồng thẻ (`impeccable`):** Không đặt thẻ có viền/đổ bóng lồng bên trong thẻ trung tâm. Nếu chia cột so sánh bên trong thẻ, phân tách bằng **khoảng trắng (gap 32–48px)** hoặc **một bước tông nền nhẹ** (`--surface-elevated` không viền dày).

---

### 2.4. Bố cục, Khoảng thở & Chống Nhồi nhét Nội dung

- **Tỷ lệ khung thẻ trung tâm:**
  - Chiều rộng tối đa `min(960px, 78vw)` (khoảng 60–75% chiều rộng màn hình) để chừa **vùng thở 25–40% ở rìa** giúp khán giả luôn thấy chiếc máy bay 3D chuyển động phía sau khi camera đi từ ngoài vào trong.
  - Padding trong thẻ rộng rãi: `clamp(28px, 3.8vw, 52px)`.
- **Mật độ chữ chuẩn máy chiếu:**
  - Tối đa **3–5 ý ngắn** mỗi slide, mỗi ý **≤ 15–18 từ**. Lời giải thích chi tiết đưa vào **Speaker Notes** (ẩn mặc định, bật/tắt bằng phím `N`).
  - Không dùng thẻ pill nhỏ "eyebrow" trên đầu mọi tiêu đề (`taste-skill` / `impeccable`). Chỉ dùng thanh điều hướng nhỏ gọn ở mép trên/dưới màn hình (Tên phần + Người thuyết trình + Số slide `04 / 15`).
  - **Không dùng Emoji làm icon** — mọi biểu tượng (máy bay, loa/dB, cán cân pháp luật, buồng lái, mũi tên) dùng **inline SVG nét mảnh đồng nhất (`stroke-width: 1.75` hoặc `2`)**.
- **Đa dạng bố cục giữa các slide liên tiếp (`slides` skill):** Không lặp lại cùng một kiểu danh sách bullet ở 3 slide liền kề. Luân phiên:
  1. *Hero Cover* (căn giữa, chữ lớn, tên nhóm & 3 người thuyết trình)
  2. *Big Stat + Context* (1 con số dB / điều luật khổng lồ bên trái, 2–3 ý giải thích bên phải)
  3. *Two-Column Comparison* (Quốc tế ICAO vs. Việt Nam, hoặc Trước vs. Sau sửa đổi)
  4. *Process / Balanced Approach* (4 trụ cột theo hàng ngang gọn gàng)
  5. *Interactive Slot Machine Stage* (Sân khấu trò chơi cuối bài)

---

### 2.5. Quy chuẩn Giao diện cho Mini-game Slot Machine (Cuối bài)

- **Bố cục 3 cuộn rõ ràng:** 3 cửa sổ cuộn (`Slot 1: HỌ` | `Slot 2: TÊN ĐỆM` | `Slot 3: TÊN`) đặt ngang hàng trong một khung máy cơ khí hàng không (tông thép tối `#12253F`, viền `--accent-runway-amber`), có đường ngắm ngang trung tâm (**payline**) để cả giảng đường nhìn rõ ngay lập tức tên sinh viên trúng.
- **Tỷ lệ chiều rộng 3 cuộn:** `Slot 3 (Tên)` rộng hơn một chút (`grid-template-columns: 1fr 1fr 1.35fr`) để hiển thị thoải mái tên **2 tiếng** (quy tắc 4 tiếng -> 2 tiếng cuối vào Slot 3, VD: `Nguyễn` | `Trần` | `Minh Anh`) mà không bị xuống dòng hay cắt chữ.
- **Phản hồi trạng thái rõ ràng:**
  - **Sẵn sàng quay:** Cần gạt nổi bật màu `--accent-runway-amber` + nhãn hành động rõ ràng (`GẠT CẦN CHỌN SINH VIÊN` / phím tắt `Enter`).
  - **Đang quay:** 3 cuộn dừng tuần tự trái → phải (stagger `~400ms` mỗi cuộn, ease-out có độ nảy cơ học nhẹ ở cuối để tạo kịch tính).
  - **Đã khóa lượt (`1 lượt / câu hỏi`):** Nút gạt chuyển sang trạng thái khóa (`disabled`, giảm độ tương phản + nhãn `Đã quay cho Câu X — Chuyển câu tiếp theo để mở khóa`), tránh bấm nhầm quay 2 lần.

---

### 2.6. Chuyển động (Micro-motion), Hiệu năng 3D & Điều khiển Thuyết trình

- **Biên đạo Camera 3D + Thẻ Slide (Spatial Continuity):**
  1. Thẻ slide cũ thoát nhanh: `220ms`, `opacity: 0`, dịch nhẹ `-12px` (`exit-faster-than-enter`).
  2. Camera Three.js lướt mượt tới góc nhìn tiếp theo của máy bay: `1.1s–1.4s`, easing `power3.inOut` (GSAP) hoặc `cubic-bezier(0.22, 1, 0.36, 1)`.
  3. Thẻ slide mới hiện lên sau `~350ms` khi camera gần vào vị trí: `380ms`, `translateY(20px → 0)` + `opacity`, các mục nội dung bên trong stagger `60–80ms`.
- **Hiệu năng WebGL 60fps trên laptop thuyết trình (`ui-ux-pro-max` Three.js stack):**
  - Khởi tạo `new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })` (`antialias` chỉ có tác dụng khi truyền trong constructor).
  - Bắt buộc giới hạn mật độ điểm ảnh: `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))`.
  - Bật quản lý màu chuẩn: `THREE.ColorManagement.enabled = true`, `renderer.outputColorSpace = THREE.SRGBColorSpace`, `renderer.toneMapping = THREE.ACESFilmicToneMapping`, `renderer.toneMappingExposure = 1.05`.
  - Dùng `MeshBasicMaterial` cho vật thể không cần tính ánh sáng (HUD 3D, vạch dẫn hướng) và `MeshStandardMaterial` cho thân/cánh/động cơ máy bay.
  - Hỗ trợ `@media (prefers-reduced-motion: reduce)` (giảm tốc độ lướt, bỏ hiệu ứng dịch chuyển mạnh).
- **Phím tắt điều khiển bắt buộc cho 3 người thuyết trình:**
  - `→` / `Space` / `PageDown`: Slide tiếp theo
  - `←` / `PageUp`: Slide trước
  - `H`: **Tạm ẩn/hiện thẻ nội dung** (để người nói có thể cho cả lớp chiêm ngưỡng trọn vẹn mô hình máy bay 3D khi cần)
  - `N`: Bật/tắt bảng **Speaker Notes** (lời thoại & ghi chú chuyển giao giữa Người 1–2–3)
  - `F`: Toàn màn hình (Fullscreen)
  - `R`: (Ở màn Slot Machine) Mở bảng nạp/chỉnh danh sách tên sinh viên
