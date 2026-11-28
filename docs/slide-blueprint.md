# Bản Thiết kế Kiến trúc & Trải nghiệm — HTML 3D Presentation: "Vấn đề Ô nhiễm Hàng không"

> **Phụ trách:** `@slide-architect`  
> **Cơ sở đầu vào:** `docs/design-guidelines.md` (`@skills-scout`) & `docs/presentation-script.md` (`@content-writer`)  
> **Mục tiêu:** Bản thiết kế kỹ thuật chi tiết, sẵn sàng triển khai ngay thành ứng dụng trình chiếu HTML 3D 60fps chạy mượt trên laptop thuyết trình tại giảng đường (1920×1080 & 1280×720), hành trình camera đi **từ ngoài vào trong chiếc máy bay** cho **3 người thuyết trình (15 slides)**, tích hợp **Mini-game Slot Machine 3 cuộn** ở Slide 15.

---

## 1. Kiến trúc Kỹ thuật Tổng thể & Chiến lược Đóng gói (Portable 60fps)

### 1.1. Yêu cầu môi trường Giảng đường
Laptop thuyết trình tại giảng đường thường gặp 2 rủi ro lớn: **(1) không có mạng / Wi-Fi yếu** và **(2) mở trực tiếp file qua `file://` bị trình duyệt chặn CORS nếu dùng `<script type="module">` tách rời**.

**Giải pháp kiến trúc 2 lớp (Clean Dev → Portable Single/Bundle Runtime):**
- **Cấu trúc mã nguồn phát triển (gọn nhẹ, không cần framework nặng):**
  ```text
  presentation/
  ├── index.html               # Khung 4 lớp DOM + nhúng Roboto & Three.js/GSAP
  ├── css/
  │   └── main.css             # Design tokens, Projector Type Scale, Dual-Layer Scrim, Slot Machine UI
  └── js/
      ├── data-slides.js       # Dữ liệu 15 slides, Speaker Notes (Người 1/2/3), Transition Cues
      ├── data-quiz.js         # 8 câu hỏi ôn tập chuẩn 2026 + Danh sách sinh viên mẫu (2/3/4/5 tiếng)
      ├── scene-aircraft.js    # Mô hình máy bay 3D Procedural (Exterior, Cutaway, Cabin, Cockpit)
      ├── scene-env.js         # Bầu trời Shader, Đường băng, Đô thị/Sóng âm, Mây, Hangar
      ├── camera-rig.js        # Bộ điều khiển Camera 15 cảnh (GSAP + CatmullRomCurve3 waypoint)
      ├── slot-machine.js      # Thuật toán tách tên 2/3/4+ tiếng, Reel engine, Lever, State lock, WebAudio SFX
      └── app.js               # Điều phối Slide, Phím tắt (→/Space/H/N/F/R), Progress HUD
  ```
- **Chế độ chạy không lỗi CORS trên Windows:**
  - Dùng các script classic/IIFE gắn vào namespace `window.AeroDeck` (tải thư viện `three.min.js` + `gsap.min.js` từ CDN kèm bản lưu cục bộ `vendor/three.min.js`, `vendor/gsap.min.js` để **chạy 100% offline** khi mất mạng).
  - Nhờ không phụ thuộc ES Module qua `file://`, giảng viên/sinh viên có thể **nhấp đúp mở thẳng `presentation/index.html`** trên Chrome/Edge mà không cần cài Node.js hay bật server.
  - Font **Roboto** tải từ Google Fonts (`400;500;700;900`, `subset=vietnamese`), có fallback `'Roboto', 'Segoe UI', Arial, sans-serif` (và tùy chọn nhúng file `.woff2` cục bộ trong `assets/fonts/` để bảo đảm offline vẫn đúng Roboto 100%).

### 1.2. Ngân sách Hiệu năng WebGL 60fps (Laptop GPU Tích hợp)
Tuân thủ tuyệt đối `docs/design-guidelines.md` (mục 2.6):
- **Renderer:**
  ```js
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
    alpha: false
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  THREE.ColorManagement.enabled = true;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  ```
- **Ngân sách dựng hình:**
  - Tổng số tam giác (Triangles): **~20,000 – 26,000 tris** (nhẹ hơn 20× so với GLTF tải ngoài).
  - Số lệnh vẽ (Draw calls): **≤ 35 draw calls** nhờ gom `InstancedMesh` cho ghế khoang hành khách (48 ghế = 1 draw call), cửa sổ cabin (28 khung = 1 draw call), đèn đường băng (40 đèn = 1 draw call), và khối đô thị nền (60 khối = 1 draw call).
  - **Không bật Real-time Shadow Map toàn cảnh** (tốn GPU khi chiếu 1080p); thay bằng bộ ánh sáng 3 điểm chuẩn hàng không (`HemisphereLight` trời/đất + `DirectionalLight` nắng nghiêng + `DirectionalLight` rim light xanh `#38BDF8` + `PointLight` nội thất dịu trong Cabin/Cockpit chỉ bật khi camera vào trong).
  - **Tự động tiết kiệm tài nguyên ở Slide 15:** Khi Slot Machine đang quay cuộn, giảm nhẹ tốc độ cập nhật mây/đèn nền để ưu tiên 60fps tuyệt đối cho 3 cuộn quay CSS GPU-accelerated (`transform: translate3d`).

---

## 2. Thiết kế Mô hình Máy bay 3D Procedural (`scene-aircraft.js`)

### 2.1. Hệ Tọa độ Chuẩn hóa (Coordinate System)
Toàn bộ mô hình máy bay (kiểu dáng thương mại thân hẹp hiện đại chuẩn Airbus A320neo / Boeing 737 MAX) đặt trong `aircraftGroup` với gốc `(0, 0, 0)` tại tâm thân máy bay:

| Trục | Quy ước hướng | Phạm vi kích thước (Three.js units) | Điểm mốc quan trọng |
| :--- | :--- | :--- | :--- |
| **`+Z` / `-Z`** | **`+Z` = Mũi máy bay**, **`-Z` = Đuôi** | `z = -18.0` → `+18.0` (dài `36u`) | Mũi `+18.0` · Kính lái `+15.8` · Cửa buồng lái `+11.2` · Giữa thân `0.0` · Đuôi `-18.0` |
| **`+X` / `-X`** | **`+X` = Cánh phải (Starboard)**, **`-X` = Cánh trái (Port)** | `x = -17.5` → `+17.5` (sải cánh `35u`) | Thân `±2.0` · Động cơ `±5.8` · Đầu cánh (Sharklet) `±17.5` |
| **`+Y` / `-Y`** | **`+Y` = Lên trên**, **`-Y` = Xuống dưới** | Thân `y = -2.0` → `+2.0`, Đuôi đứng tới `+7.2` | Sàn cabin `-0.55` · Tầm mắt lối đi `+0.85` · Trần cabin `+1.75` · Động cơ `-1.25` |

### 2.2. Cấu trúc Phân cấp Scene Graph (`aircraftGroup`)

```text
aircraftGroup (có dao động pitch/roll siêu nhẹ khi bay; đứng yên khi đậu ở Slide 15)
├── exteriorGroup
│   ├── fuselageNose & fuselageTail      # LatheGeometry hợp kim trắng bạc (#E2E8F0, metalness 0.35, roughness 0.32)
│   ├── fuselageMidShell                 # Đoạn thân giữa (z = +5..-6), hỗ trợ tween opacity 1.0 → 0.14 (Cutaway Slide 06)
│   ├── fuselageCutawayRibs              # Khung sườn nhôm + lớp cách âm đa lớp (màu hổ phách mờ #D97706), chỉ lộ rõ khi Cutaway
│   ├── wingsGroup                       # ExtrudeGeometry cánh vát xuôi (swept wing) + Sharklets + đèn Port (#EF4444) & Starboard (#10B981)
│   ├── tailGroup                        # Cánh đuôi đứng (sơn tông Navy #0F233D + vạch #38BDF8) + Cánh đuôi ngang
│   ├── enginesGroup (Left x=-5.8, Right x=+5.8, y=-1.25, z=+2.0)
│   │   ├── nacelleOuter                 # Vỏ động cơ High-Bypass Turbofan (LatheGeometry bán kính lớn R=1.18)
│   │   ├── intakeRing                   # Vòng cửa hút kim loại bóng (metalness 0.85, roughness 0.18)
│   │   ├── fanBladesGroup               # 20 cánh quạt xoay liên tục theo thời gian (rotation.z += delta * 14)
│   │   ├── chevronNozzle                # Miệng ống xả răng cưa Chevron (12 răng tam giác) giảm ồn dòng khí
│   │   └── noiseWaveRings               # 4 vòng sóng âm đồng tâm (MeshBasicMaterial #F59E0B, mở ở Slide 02 & 04)
│   └── landingGearGroup                 # Bánh đáp thu gọn khi bay (S1–S14), hạ xuống khi đậu Hangar (S15)
│
├── interiorCabinGroup (z = +11.0 → -9.5)
│   ├── cabinShellInner                  # Vách cong nội thất + trần + hộc hành lý trên cao (overhead bins)
│   ├── aisleFloor & ledGuideStrips      # Sàn lối đi giữa (x = 0, y = -0.55) + 2 dải LED xanh ICAO (#38BDF8)
│   ├── seatsInstancedMesh               # 12 hàng × 4 ghế (bố trí 2–2 rộng lối đi giữa 1.1u để camera lướt mượt)
│   ├── cabinWindowsInstanced            # Dãy cửa sổ bo tròn 2 bên vách
│   ├── heroWindowFrame                  # Khung cửa sổ chi tiết tại (x = +1.90, y = +0.58, z = +1.8) cho góc nhìn Slide 08
│   └── cockpitDoor                      # Cánh cửa buồng lái tại z = +11.2 (trượt mở sang x = +0.95 khi sang Slide 10)
│
└── cockpitGroup (z = +11.4 → +16.8)
    ├── pilotSeats (Captain x=-0.62, First Officer x=+0.62)
    ├── instrumentGlareShield & pedestal # Bảng táp-lô tối (#0B1524) + 2 cần đẩy lực Throttle
    ├── pfdDisplays                      # 2 màn hình PFD + 1 màn hình ND dùng CanvasTexture vẽ đường chân trời nhân tạo (Artificial Horizon)
    ├── windshieldFrame & glass          # Khung kính lái vát đa giác + kính trong suốt nhẹ
    └── cockpitHudGlass                  # Tấm kính HUD hiển thị đường chân trời, độ cao & chỉ số dB màu #38BDF8 / #10B981 (Slide 12)
```

### 2.3. Môi trường 3D Biến đổi theo Hành trình (`scene-env.js`)
- **`SkyDome` (ShaderMaterial 2 màu cực nhẹ):** Nội suy mượt `uTopColor` và `uHorizonColor` qua từng chặng:
  - *Slide 01–05 (Ngoài trời chạng vạng):* `#050C18` → `#0F233D`
  - *Slide 06–12 (Trong thân / Khoang / Buồng lái):* `#07111F` → `#132B4C` (đủ sáng qua cửa sổ & kính lái)
  - *Slide 13–14 (Hàng không Xanh / Bình minh tầng mây):* `#0B1F3A` → `#124E5B` (ánh xanh bình minh `#10B981` + `#38BDF8` dịu mắt)
  - *Slide 15 (Sân đỗ Hangar cho Slot Machine):* `#060E1A` → `#111E32` + 2 đèn pha sân đỗ (spotlight cones mờ) chiếu chéo vào thân máy bay ở hậu cảnh.
- **`runwayGroup`:** Mặt đường băng kéo dài dưới `y = -6.5`, vạch tim đứt nét + đèn biên đường băng (`InstancedMesh` sáng vàng `#F59E0B` & trắng), hiện ở Slide 01, 02 và nâng lên tiếp xúc bánh đáp (`y = -2.85`) ở Slide 15.
- **`cityNoiseGrid`:** Dải khối kiến trúc khu dân cư đơn sắc (`#132238`) kèm 3 vòng đồng tâm bản đồ tiếng ồn (`55 / 50 / 45 dBA`) dưới cánh phải, hiển thị rõ khi nhìn từ trên cao (Slide 02) và qua cửa sổ cabin (Slide 08).
- **`cloudLayer`:** 24 cụm mây bán trong suốt trôi về `-Z` tạo cảm giác tốc độ bay mượt mà.

---

## 3. Storyboard Hành trình Camera 3D (Khớp 100% 15 Slides — 3 Người Thuyết trình)

Mỗi slide có một **Camera Keyframe** chính xác (`pos`, `lookAt`, `fov`) kèm cấu hình hiệu ứng 3D và chuyển động nhàn rỗi (`idleDrift`) rất nhẹ để nền luôn có sức sống mà không gây chóng mặt.

### 3.1. Bảng Tọa độ & Biên đạo 15 Cảnh (Từ Ngoài → Vào Trong → Tầng mây → Hangar)

| Slide | Người nói | Bố cục Thẻ trung tâm | Góc nhìn 3D (Hành trình) | Camera `pos (x, y, z)` | Camera `lookAt (x, y, z)` | `FOV` | Trạng thái 3D đặc trưng |
| :---: | :---: | :--- | :--- | :---: | :---: | :---: | :--- |
| **01** | Người 1 | `Hero Cover` | **Đường băng & Bầu trời tiếp cận** — góc toàn cảnh 3/4 mũi máy bay | `(16.5, 5.2, 24.0)` | `(0.0, 0.5, 2.0)` | `45°` | Đèn cánh nhấp nháy, đường băng phía dưới, máy bay bay ổn định |
| **02** | Người 1 | `Big Stat + Context` (`45 / 40 dB`) | **Góc cao dọc đường băng** nhìn xuống vùng ảnh hưởng tiếng ồn | `(-14.0, 12.5, 16.0)` | `(2.0, -3.5, -2.0)` | `48°` | Bật `noiseWaveRings` + `cityNoiseGrid` (vòng đồng tâm dB dưới mặt đất) |
| **03** | Người 1 | `Grid 2×2` (Annex 16 Vol I–IV) | **Bay ngang sải cánh & toàn thân** (biểu tượng chuẩn ICAO) | `(20.0, 2.8, 4.0)` | `(0.0, 0.4, 0.0)` | `42°` | Tắt sóng ồn, ánh sáng kim loại sắc nét dọc thân & cánh |
| **04** | Người 1 | `Big Stat + Context` (`−17 EPNdB`) | **Cận cảnh Cụm Động cơ Turbofan phải** (nguồn ồn chính) | `(9.2, -1.0, 7.6)` | `(5.8, -1.25, 1.8)` | `38°` | Zoom sát cửa hút & cánh quạt quay nhanh; bật vòng sóng âm quanh động cơ |
| **05** | Người 1 *(→ N2)* | `Process / 4-Pillar` (Balanced Approach) | **Lướt dọc mép cánh & hông thân ngoài** hướng về vùng cắt lớp | `(9.5, 1.4, -1.5)` | `(0.5, 0.4, 1.0)` | `44°` | Tắt sóng ồn, chuẩn bị căn thẳng vào đoạn `fuselageMidShell` |
| **06** | Người 2 | `Two-Column Comparison` (Luật 130/2025) | **Xuyên lớp vỏ cắt lớp (Fuselage Cutaway)** vào giữa thân | `(3.8, 0.9, 1.2)` | `(0.0, 0.7, 2.5)` | `50°` | `fuselageMidShell.opacity → 0.14`, lộ `fuselageCutawayRibs` cách âm đa lớp |
| **07** | Người 2 | `3-Column Role Matrix` (TT 52/2022) | **Trong Khoang Hành khách** — chính giữa lối đi nhìn về phía trước | `(0.0, 0.95, -4.5)` | `(0.0, 0.85, 8.5)` | `58°` | Vỏ đóng lại (`opacity → 1.0`), bật đèn LED lối đi & đèn trần cabin dịu |
| **08** | Người 2 | `Big Stat + Compact Table` (QCVN 26:2025) | **Nhìn qua Cửa sổ Cabin** ra cánh phải & khu dân cư bên dưới | `(0.65, 0.68, 1.8)` | `(8.5, -1.8, 0.5)` | `48°` | Khung `heroWindowFrame` ở tiền cảnh, hiện `cityNoiseGrid` dưới cánh |
| **09** | Người 2 *(→ N3)* | `Two-Column Comparison` (NĐ 162 & NĐ 45) | **Tiến dọc khoang tới sát Cửa Buồng lái** | `(0.0, 0.92, 6.8)` | `(0.0, 0.88, 13.0)` | `54°` | Đèn cabin chuyển tông kiểm soát Cyan/Amber; cửa buồng lái khép hờ |
| **10** | Người 3 | `Two-Column Comparison` (Giải pháp) | **Bước vào Buồng lái (Cockpit)** — góc sau vai Cơ trưởng & Cơ phó | `(0.0, 1.08, 12.1)` | `(0.0, 0.65, 16.2)` | `58°` | `cockpitDoor` trượt mở (`x: 0 → 0.95`), sáng bảng táp-lô PFD/ND & Throttle |
| **11** | Người 3 | `Case Study Split` (Heathrow 2003) | **Cận cảnh Màn hình PFD** (đường chân trời nhân tạo) | `(-0.48, 0.78, 13.6)` | `(-0.55, 0.52, 15.6)` | `42°` | Màn hình PFD nghiêng nhẹ rồi cân bằng — ẩn dụ cân bằng lợi ích ECHR |
| **12** | Người 3 | `Timeline / Two-Front` (Schiphol 23–25) | **Nhìn thẳng qua Kính lái HUD** ra đường chân trời | `(0.0, 0.95, 13.9)` | `(0.0, 0.90, 24.0)` | `52°` | Bật `cockpitHudGlass` rõ nét; thân máy bay nghiêng `±4°` rồi về `0°` |
| **13** | Người 3 | `Big Stat + Context` (`01/01/2026` CORSIA) | **Vươn ra khỏi kính chắn gió**, nhìn trực diện mũi bay lên tầng mây | `(4.2, 2.2, 23.5)` | `(0.0, 0.6, 8.0)` | `46°` | Sky chuyển bình minh xanh (`#124E5B`), máy bay ngóc mũi nhẹ (`pitch +5°`) |
| **14** | Người 3 *(→ Game)* | `3-Pillar Summary` (Tổng kết) | **Bay lùi toàn cảnh trên tầng mây** (slow cinematic orbit) | `(-18.5, 6.8, 22.0)` | `(0.0, 0.5, 0.0)` | `45°` | Quỹ đạo xoay chậm dịu quanh máy bay giữa tầng mây xanh mở |
| **15** | Cả 3 người | `Interactive Slot Machine Stage` | **Sân đỗ / Hangar sân khấu** — máy bay đậu trang trọng ở hậu cảnh | `(12.0, 2.6, 22.5)` | `(-2.0, 1.2, 0.0)` | `44°` | Hạ `landingGear`, bật `runwayGroup` + 2 đèn pha Hangar; dừng mây; nhường tâm màn hình cho Slot Machine |

### 3.2. Xử lý Đường cong Chuyển cảnh Mượt (Anti-Clipping Waypoints)
Nếu nội suy tuyến tính (`lerp`) trực tiếp giữa 2 điểm `pos`, camera ở một số bước nhảy (như từ **Slide 05 → 06** xuyên thân, **Slide 09 → 10** qua cửa buồng lái, **Slide 12 → 13** xuyên kính lái ra mũi) có thể cắt ngang ghế hoặc vách.
- **Giải pháp (`camera-rig.js`):**
  - Với chuyển cảnh thường: dùng `gsap.to` nội suy trực tiếp `camera.position`, `targetLookAt`, `camera.fov` trong **`1.2s`**, easing **`power3.inOut`**.
  - Với 3 chuyển cảnh đi xuyên ranh giới không gian (`S5→S6`, `S9→S10`, `S12→S13`): tạo đường cong `THREE.CatmullRomCurve3([fromPos, midWaypoint, toPos])` và tween tham số `t: 0 → 1` qua GSAP (`1.35s`, `power2.inOut`) để camera lướt xuyên qua đúng tâm vùng cắt lớp / tâm cửa buồng lái / tâm kính lái một cách điện ảnh.
- **Đồng bộ hóa Camera ↔ Thẻ Slide (Spatial Continuity):**
  1. `t = 0.00s`: Thẻ slide cũ biến mất nhanh (`220ms`, `opacity: 0`, `translateY(-12px)`).
  2. `t = 0.05s`: Camera bắt đầu lướt mượt sang góc nhìn mới (`1.2s`).
  3. `t = 0.35s`: Thẻ slide mới bắt đầu xuất hiện (`380ms`, `translateY(18px → 0)`, `opacity: 0 → 1`), các mục con stagger `65ms`.
  4. `prefers-reduced-motion: reduce`: Rút ngắn thời gian camera còn `0.35s`, tắt `idleDrift` và bỏ dịch chuyển `translateY`.

---

## 4. Hệ thống UI, Typography (Roboto) & Điều khiển Thuyết trình

### 4.1. Cấu trúc 4 Lớp DOM (`index.html`)
```text
Layer 0 (z-index: 0)  : <canvas id="bg-3d"> (Three.js full viewport 100vw × 100vh)
Layer 1 (z-index: 10) : <div class="stage-scrim"> (Radial Vignette dịu vùng giữa, pointer-events: none)
Layer 2 (z-index: 20) : <main id="slide-stage"> (Thẻ Aero-Glass đặt chính giữa màn hình)
Layer 3 (z-index: 30) :
  ├── <header class="hud-top">    (Tên chuyên đề · Badge NGƯỜI 1 / 2 / 3 · Nút 3D / Notes / Fullscreen)
  ├── <footer class="hud-bottom"> (Thanh tiến độ 3 phân đoạn + Mốc Mini-game · Số slide `04 / 15` · Nút Prev/Next)
  ├── <aside id="speaker-notes">  (Bảng lời thoại trượt từ mép dưới/phải, bật bằng phím `N`)
  └── <dialog id="settings-modal">(Modal nạp danh sách sinh viên & chỉnh sửa câu hỏi, bật bằng phím `R`)
```

### 4.2. Bảng Typography (Bắt buộc Font **Roboto**) & Tokens chuẩn Máy chiếu
Kế thừa nguyên vẹn từ `docs/design-guidelines.md`:
- **Font:** `Roboto` (`400`, `500`, `700`, `900`, `vietnamese`), bật `font-variant-numeric: tabular-nums` cho toàn bộ số liệu dB, điều luật, số slide và 3 cuộn Slot Machine.
- **Khung thẻ trung tâm (`.slide-card`):**
  - Chiều rộng: `width: min(960px, 78vw)` (riêng Slide 15 Slot Machine mở rộng `min(1080px, 86vw)`).
  - Nền kính đục tương phản cao: `background: rgba(9, 20, 36, 0.84)`, `backdrop-filter: blur(18px) saturate(130%)`, viền `1px solid rgba(148, 197, 255, 0.24)`, `border-radius: 16px`, padding `clamp(28px, 3.6vw, 48px)`.
  - **Không lồng thẻ có viền dày bên trong thẻ trung tâm** — phân tách cột bằng `gap: clamp(24px, 3vw, 44px)` và tông nền `--surface-elevated` (`rgba(18, 37, 63, 0.88)`).
  - **Không dùng Emoji làm icon** — dùng bộ 10 inline SVG nét mảnh `stroke-width="1.8"` (máy bay, sóng âm, cán cân, quyển luật, đồng hồ, khiên, tòa án, lá xanh, bánh răng, khóa).

| Cấp độ chữ | CSS `clamp()` | @ 1280×720 | @ 1920×1080 | Weight | Line-height |
| :--- | :--- | :---: | :---: | :---: | :---: |
| Hero Title (S01) | `clamp(3.0rem, 4.8vw, 4.75rem)` | ~61px | ~76px | `900` | `1.08` |
| Slide Title (`h1`) | `clamp(2.15rem, 3.3vw, 3.25rem)` | ~42px | ~52px | `700` | `1.15` |
| Subtitle / Lead | `clamp(1.35rem, 1.85vw, 1.8rem)` | ~24px | ~29px | `500` | `1.35` |
| Body / Bullet | `clamp(1.25rem, 1.6vw, 1.55rem)` | ~20px | ~25px | `400–500` | `1.48` |
| Big Stat (`45 dB`, `−17 EPNdB`, `320tr`) | `clamp(3.0rem, 5.0vw, 4.6rem)` | ~64px | ~74px | `900` | `1.0` |
| Caption / Trích dẫn luật / HUD | `clamp(0.95rem, 1.1vw, 1.125rem)` | ~15px | ~18px | `500` | `1.35` |
| Slot Machine Reel Text | `clamp(1.75rem, 2.7vw, 2.65rem)` | ~35px | ~42px | `900` | `1.15` |

### 4.3. Thanh Tiến độ 3 Người Thuyết trình & Phím tắt Điều khiển
- **Thanh tiến độ phân đoạn (Segmented Progress Bar ở chân màn hình):**
  - Chia thành 4 đoạn trực quan có thể click nhảy thẳng tới từng slide:
    - **Phần 1 · Người 1** (`S01–S05`) — Màu `#38BDF8`
    - **Phần 2 · Người 2** (`S06–S09`) — Màu `#F59E0B`
    - **Phần 3 · Người 3** (`S10–S14`) — Màu `#10B981`
    - **Mini-game** (`S15`) — Màu `#F59E0B` (nhấn sáng khi kích hoạt)
- **Bảng Phím tắt Giảng đường:**
  | Phím | Chức năng |
  | :---: | :--- |
  | `→` / `Space` / `PageDown` | Chuyển slide tiếp theo *(bị khóa tự động khi đang mở Modal hoặc đang nhập text)* |
  | `←` / `PageUp` | Quay lại slide trước |
  | `H` | **Ẩn/Hiện thẻ nội dung** (`opacity: 0`, giữ HUD nhỏ) để cả lớp xem trọn vẹn mô hình máy bay 3D (có thể xoay nhẹ chuột khi ẩn thẻ) |
  | `N` | **Bật/Tắt Speaker Notes** (hiện lời thoại chi tiết + highlight màu hổ phách dòng *Transition Cue* khi sắp chuyển sang người tiếp theo) |
  | `F` | Bật/Tắt chế độ Toàn màn hình (`Fullscreen API`) |
  | `R` | (Ở Slide 15) Mở Modal **Nạp/Dán Danh sách Sinh viên & Sửa Câu hỏi** |
  | `Enter` | (Ở Slide 15) Gạt cần quay Slot Machine (nếu câu hiện tại chưa quay) |

---

## 5. Thiết kế Chi tiết Mini-game Slot Machine 3 Cuộn (Slide 15)

### 5.1. Thuật toán Tách Tên Việt Nam (`splitVietnameseName`)
Đáp ứng chính xác tuyệt đối yêu cầu: **3 Slot (`HỌ` | `TÊN ĐỆM` | `TÊN`) và quy tắc tên 4 tiếng đưa 2 tiếng cuối vào Slot 3**.

```js
/**
 * Chuẩn hóa 1 dòng tên (loại bỏ STT/MSSV đầu dòng nếu dán từ Excel)
 * VD: "12. Nguyễn Trần Minh Anh" -> "Nguyễn Trần Minh Anh"
 *     "20221234 - Trần Bình"    -> "Trần Bình"
 */
function normalizeNameLine(rawLine) {
  return String(rawLine || '')
    .replace(/^\s*(\d+[\.\)\-\:\s]+)+/, '') // bỏ STT hoặc MSSV đầu dòng
    .replace(/[\t,;]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

/**
 * Tách tên thành 3 Slot theo đúng quy tắc của user:
 * - 1 tiếng:   [ "—",       "—",            "Bình"     ]
 * - 2 tiếng:   [ "Trần",    "—",            "Bình"     ]
 * - 3 tiếng:   [ "Nguyễn",  "Văn",          "An"       ]
 * - 4 tiếng:   [ "Nguyễn",  "Trần",         "Minh Anh" ]  <-- 2 tiếng cuối ở Slot 3!
 * - 5+ tiếng:  [ "Nguyễn",  "Hoàng Bảo",    "Minh Anh" ]  <-- tiếng đầu = Họ, 2 tiếng cuối = Tên, giữa = Tên đệm
 */
function splitVietnameseName(rawName) {
  const full = normalizeNameLine(rawName);
  if (!full) return null;
  const words = full.split(' ');

  if (words.length === 1) {
    return { full, ho: '—', dem: '—', ten: words[0] };
  }
  if (words.length === 2) {
    return { full, ho: words[0], dem: '—', ten: words[1] };
  }
  if (words.length === 3) {
    return { full, ho: words[0], dem: words[1], ten: words[2] };
  }
  // 4 tiếng trở lên: luôn đưa 2 tiếng cuối vào Slot 3 (Tên)
  const ho = words[0];
  const ten = words.slice(-2).join(' ');
  const dem = words.slice(1, -2).join(' ');
  return { full, ho, dem, ten };
}
```

**Bảng kiểm thử (Unit Test Matrix bắt buộc đạt 100%):**

| Tên đầu vào | Số tiếng | Slot 1 (`HỌ`) | Slot 2 (`TÊN ĐỆM`) | Slot 3 (`TÊN`) |
| :--- | :---: | :--- | :--- | :--- |
| `Trần Bình` | 2 | `Trần` | `—` | `Bình` |
| `Nguyễn Văn An` | 3 | `Nguyễn` | `Văn` | `An` |
| `Nguyễn Trần Minh Anh` | 4 | `Nguyễn` | `Trần` | `Minh Anh` |
| `Lê Thị Phương Thảo` | 4 | `Lê` | `Thị` | `Phương Thảo` |
| `Phạm Hoàng Bảo Gia Huy` | 5 | `Phạm` | `Hoàng Bảo` | `Gia Huy` |
| `15.  Đỗ   Quang   Hải ` | 3 (có STT & thừa cách) | `Đỗ` | `Quang` | `Hải` |

### 5.2. Kiến trúc Giao diện Khung Máy & Cần Gạt Cơ học (Aviation Slot Machine)
Bố cục bên trong thẻ trung tâm của Slide 15 chia 2 tầng gọn gàng:
1. **Tầng trên — Thanh Điều khiển Câu hỏi (`Question Deck`):**
   - Hiển thị nhãn `CÂU 01 / 08` + Chủ đề câu hỏi + Nội dung câu hỏi chữ to (`~24–28px`) + 4 phương án `A / B / C / D` (hoặc chế độ ẩn/hiện phương án).
   - Các nút thao tác: `◀ Câu trước`, `Câu tiếp ▶`, nút `Hiện Đáp án & Căn cứ pháp lý` (tô xanh `--accent-cleared-green` vào đáp án đúng + hiện dòng trích dẫn luật chuẩn 2026), và nút bánh răng `Danh sách lớp (R)`.
2. **Tầng dưới — Máy Slot Machine 3 Cuộn + Cần Gạt Cơ học:**
   - **Khung 3 cuộn:** CSS Grid `grid-template-columns: 1fr 1fr 1.35fr` (Slot 3 rộng hơn 35% để hiển thị tên 2 tiếng như `Minh Anh`, `Phương Thảo` trên 1 dòng duy nhất, không bao giờ xuống dòng).
   - **Đường ngắm trung tâm (Payline):** 2 mũi tên tam giác màu `--accent-runway-amber` ở hai mép khung + vạch nhấn sáng nhẹ khung ô giữa; mặt trên & dưới mỗi cửa sổ cuộn có gradient bóng trụ (`linear-gradient`) tạo cảm giác trống quay hình trụ 3D thực thụ.
   - **Cần gạt cơ học (Interactive Lever) bên phải khung máy:**
     - Dựng bằng SVG + CSS 3D transform (`transform-origin: bottom center`): trục thép + thanh cần + tay nắm tròn màu `--accent-runway-amber` (đổi sang xám khóa khi đã hết lượt).
     - **Tương tác:** Click trực tiếp vào cần gạt, hoặc nhấn nút `GẠT CẦN QUAY SỐ`, hoặc bấm phím `Enter`.
     - **Chuyển động cần gạt:** Kéo xuống `rotateX(52deg) scaleY(0.86)` trong `200ms` (`cubic-bezier(0.55, 0, 1, 0.45)`) → bật ngược về `0deg` trong `450ms` (`cubic-bezier(0.34, 1.56, 0.64, 1)` tạo độ nảy cơ học).
   - **Hiệu ứng quay cuộn mượt 60fps (Staggered Reel Physics):**
     - Mỗi cuộn sinh dải `28` ô từ dữ liệu thực của lớp (ô cuối là kết quả trúng thưởng của sinh viên được chọn), dịch chuyển `translate3d(0, -offsetY, 0)`:
       - **Slot 1 (`HỌ`):** Dừng sau **`1.35s`** (`cubic-bezier(0.15, 0.85, 0.25, 1.04)` — có overshoot nhẹ `4%` rồi khớp khít payline).
       - **Slot 2 (`TÊN ĐỆM`):** Dừng sau **`1.90s`**.
       - **Slot 3 (`TÊN`):** Dừng sau **`2.55s`** → phát tiếng *ding* chúc mừng + viền khung sáng `--accent-cleared-green` + hiện thanh kết quả: `SINH VIÊN ĐƯỢC CHỌN: NGUYỄN TRẦN MINH ANH`.
   - **Âm thanh Web Audio API (Zero external MP3):** Tổng hợp 3 âm thanh nhẹ bằng `AudioContext` (tiếng *clack* gạt cần, tiếng *tick* khi cuộn dừng từng slot, hợp âm *chime* khi ra kết quả), kèm nút bật/tắt âm thanh (Mute) trên thanh công cụ.

### 5.3. Máy Trạng thái Khóa Lượt (`1 Lượt Quay / 1 Câu Hỏi`) & Chống Trùng Tên

```text
Mỗi câu hỏi q ∈ [0 .. QUESTIONS.length - 1] có bản ghi độc lập:
questionStates[q] = {
  hasSpun: false,       // true ngay khi bấm gạt cần cho câu q
  winner: null,         // { full, ho, dem, ten } của sinh viên trúng ở câu q
  answerRevealed: false // đã bật đáp án chưa
}
```

- **Quy tắc khóa cứng:**
  1. Khi `questionStates[currentQ].hasSpun === false` và `isSpinning === false`:
     - Trạng thái = **`READY`**: Cần gạt sáng màu `#F59E0B`, cho phép bấm/gạt/`Enter`.
  2. Ngay khoảnh khắc kích hoạt quay:
     - Gán ngay `isSpinning = true` và `questionStates[currentQ].hasSpun = true` **trước khi chạy animation** (chặn tuyệt đối bấm đúp hoặc spam phím `Enter`).
     - Chọn ngẫu nhiên 1 sinh viên từ `availablePool` (nếu `excludeWinners === true` thì loại những người đã có trong `usedWinnersSet`).
  3. Khi 3 cuộn dừng hẳn:
     - `isSpinning = false`, ghi nhận `questionStates[currentQ].winner = chosen`, thêm vào `usedWinnersSet`.
     - Trạng thái = **`LOCKED`**: Cần gạt chuyển sang `disabled` (`opacity: 0.45`, nhãn rõ ràng: **`Đã quay cho Câu X — Chuyển câu tiếp theo để mở khóa`**).
  4. Khi bấm **`Câu tiếp ▶`** sang `q + 1`:
     - Nếu `questionStates[q + 1].hasSpun === false` → Tự động mở khóa cần gạt về **`READY`**, đặt 3 cuộn về trạng thái chờ sẵn.
     - Nếu quay lại câu cũ `q` đã từng quay → Khôi phục đúng tên sinh viên đã trúng của câu `q` trên 3 cuộn và giữ nguyên khóa **`LOCKED`**.
  5. **Hết danh sách lớp (khi bật chống trùng):** Nếu `availablePool.length === 0`, hiển thị thông báo rõ ràng + nút **`Làm mới vòng quay danh sách`** (reset `usedWinnersSet` mà không xóa lịch sử các câu đã hỏi).

### 5.4. Hộp thoại Cài đặt Danh sách Lớp & Câu hỏi (Phím `R`)
- **Tab 1 — Danh sách Sinh viên:**
  - Ô `<textarea>` lớn cho phép **copy–paste trực tiếp từ Excel / Google Sheets** (mỗi dòng 1 tên, tự bỏ STT/MSSV).
  - **Bảng Xem trước tách 3 cột trực tiếp (Live Preview Table):** Ngay khi dán, hiển thị tức thì `HỌ | TÊN ĐỆM | TÊN` cho từng dòng và gắn nhãn kiểm tra cho tên 4 tiếng để người thuyết trình yên tâm 100% trước giờ chiếu.
  - Checkbox: `[x] Không quay trùng sinh viên đã trúng` (bật mặc định).
  - Nút **`Lưu danh sách`** (lưu bền vào `localStorage`) & **`Khôi phục danh sách mẫu`** (15 tên mẫu đầy đủ 2/3/4/5 tiếng).
- **Tab 2 — Bộ Câu hỏi Ôn tập:**
  - Nạp sẵn **8 câu hỏi chuẩn 2026** từ `docs/presentation-script.md`.
  - Hỗ trợ chỉnh sửa nhanh câu hỏi/đáp án hoặc dán danh sách câu hỏi riêng, lưu vào `localStorage`, kèm nút **`Reset lượt quay toàn bộ trò chơi`** (có hộp xác nhận) để nhóm chạy thử nhiều lần trước khi lên lớp.

---

## 6. Danh sách Kiểm tra Nghiệm thu Kỹ thuật (Implementation Checklist)

Khi bước sang giai đoạn lập trình từ bản thiết kế này, mọi hạng mục sau đều phải được xác minh:
- [ ] Mở trực tiếp `index.html` không cần server nặng, chạy ổn định ở `1920×1080` và `1280×720` với `60fps` (`pixelRatio <= 2`).
- [ ] Font **Roboto** áp dụng đồng nhất, `tabular-nums` bật cho số liệu & Slot Machine, không có chữ nội dung nào nhỏ hơn `20px`.
- [ ] Đủ 15 slides theo đúng nội dung & lời thoại 3 người từ `docs/presentation-script.md`, hành trình camera 3D đi mượt từ ngoài (đường băng, động cơ, cánh) → xuyên vỏ cắt lớp → khoang hành khách → cửa sổ → buồng lái (PFD/HUD) → tầng mây → Hangar.
- [ ] Phím tắt `→`/`Space`, `←`, `H` (ẩn thẻ xem 3D), `N` (Speaker Notes + Transition Cue), `F` (Fullscreen), `R` (Cài đặt Slot Machine) hoạt động chính xác.
- [ ] Thuật toán `splitVietnameseName` vượt qua toàn bộ test case 1, 2, 3, 4, 5 tiếng (tên 4 tiếng đưa đúng 2 tiếng cuối vào Slot 3).
- [ ] Khóa cứng `1 lượt quay / 1 câu hỏi` hoạt động chính xác khi spam click/Enter và khi chuyển qua lại giữa các câu hỏi.
