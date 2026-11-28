/* ==========================================================================
   camera-rig.js — 15-Slide 3D Camera Choreography & WebGL Lifecycle Manager
   Namespace: window.AeroDeck.Scene3D
   API: { init(canvasEl), goToSlide(slideIndex1Based, instant),
          setOrbitEnabled(enabled), setSlotSpinning(spinning), resize() }
   Coordinates & waypoints strictly follow docs/slide-blueprint.md (section 3)
   Compatible with Three.js r147 + GSAP 3.12.5 classic UMD
   ========================================================================== */
(function () {
  'use strict';

  window.AeroDeck = window.AeroDeck || {};

  // Calibrated 24-slide camera keyframes aligned with negative-space UI zones
  var SLIDE_KEYFRAMES = [
    null, // index 0 unused (1-based indexing)
    // 01: Hero Cover (zone: bottom-left -> aircraft framed UPPER-RIGHT)
    {
      pos: [18.5, 5.0, 23.0], lookAt: [-6.0, -1.6, 5.0], fov: 45,
      sky: 0, cutaway: 0, noise: 0, door: 0, hud: 0, gear: 0, interior: 0,
      runway: [true, -6.5], city: false, clouds: [true, 9.0, 0xcbd5e1, 0.34], hangar: 0,
      pitch: 0, roll: 0, sway: 1.0, orbitAuto: false, interiorCam: false
    },
    // 02: Table of Contents (zone: top-bottom -> panoramic aircraft band CENTER)
    {
      pos: [0.0, 9.8, 25.5], lookAt: [0.0, -0.3, 0.0], fov: 46,
      sky: 0, cutaway: 0, noise: 0.4, door: 0, hud: 0, gear: 0, interior: 0,
      runway: [true, -6.5], city: true, clouds: [true, 8.5, 0xcbd5e1, 0.28], hangar: 0,
      pitch: 0, roll: 0, sway: 0.65, orbitAuto: false, interiorCam: false
    },
    // 03: Mục 1 - Khung Quốc tế Chicago 1944 (zone: split-wings -> aircraft CENTER)
    {
      pos: [21.5, 3.0, 4.5], lookAt: [0.0, 0.3, 0.0], fov: 42,
      sky: 0, cutaway: 0, noise: 0, door: 0, hud: 0, gear: 0, interior: 0,
      runway: [false, -14.0], city: false, clouds: [true, 10.5, 0xcbd5e1, 0.34], hangar: 0,
      pitch: 0, roll: 0, sway: 1.0, orbitAuto: false, interiorCam: false
    },
    // 04: Mục 1 - Luật HKDDVN 130/2025/QH15 (zone: left -> aircraft + runway rings RIGHT)
    {
      pos: [-14.5, 13.0, 17.5], lookAt: [-3.5, -3.5, -5.5], fov: 48,
      sky: 0, cutaway: 0, noise: 0.75, door: 0, hud: 0, gear: 0, interior: 0,
      runway: [true, -6.5], city: true, clouds: [true, 8.0, 0xcbd5e1, 0.25], hangar: 0,
      pitch: 0, roll: 0, sway: 0.85, orbitAuto: false, interiorCam: false
    },
    // 05: Mục 1 - Luật BVMT & NĐ 08/2022–05/2025 (zone: right -> cutaway fuselage LEFT)
    {
      pos: [4.8, 0.95, 0.6], lookAt: [0.0, 0.65, -0.8], fov: 50,
      sky: 1, cutaway: 1.0, noise: 0, door: 0, hud: 0, gear: 0, interior: 0.9, led: 0x38bdf8,
      runway: [false, -14.0], city: false, clouds: [true, 7.0, 0xcbd5e1, 0.22], hangar: 0,
      pitch: 0, roll: 0, sway: 0.25, orbitAuto: false, interiorCam: true
    },
    // 06: Mục 1 - Trách nhiệm Chủ thể TT 52/2022 (zone: top-bottom -> gliding wing & fuselage CENTER)
    {
      pos: [10.5, 1.3, -1.5], lookAt: [0.5, 0.3, 1.0], fov: 45,
      sky: 0, cutaway: 0, noise: 0, door: 0, hud: 0, gear: 0, interior: 0.25,
      runway: [false, -14.0], city: false, clouds: [true, 9.5, 0xcbd5e1, 0.30], hangar: 0,
      pitch: 0, roll: 0, sway: 0.75, orbitAuto: false, interiorCam: false
    },
    // 07: Mục 2 - EPNdB, Lden & WHO 2018 (zone: left -> turbofan close-up + Acoustic Sim RIGHT)
    {
      pos: [9.4, -0.85, 8.2], lookAt: [4.1, -1.25, 3.0], fov: 40,
      sky: 0, cutaway: 0, noise: 1.0, door: 0, hud: 0, gear: 0, interior: 0,
      runway: [false, -14.0], city: false, clouds: [true, 12.0, 0xcbd5e1, 0.30], hangar: 0,
      pitch: 0, roll: 0, sway: 0.65, orbitAuto: false, interiorCam: false
    },
    // 08: Mục 2 - Quan trắc & Bản đồ QĐ 554 / Doc 9911 (zone: right -> high radar airport contours LEFT)
    {
      pos: [15.0, 11.5, -16.0], lookAt: [0.0, -2.5, -2.0], fov: 46,
      sky: 1, cutaway: 0, noise: 0.95, door: 0, hud: 0, gear: 0, interior: 0,
      runway: [true, -6.5], city: true, clouds: [true, 8.0, 0xcbd5e1, 0.22], hangar: 0,
      pitch: 0, roll: 0, sway: 0.7, orbitAuto: false, interiorCam: false
    },
    // 09: Mục 2 - QCVN 26:2025/BNNMT & QCVN 24 (zone: left -> cabin window + city RIGHT)
    {
      pos: [0.45, 0.68, 2.05], lookAt: [8.5, -1.6, -1.2], fov: 50,
      sky: 1, cutaway: 0, noise: 0, door: 0, hud: 0, gear: 0, interior: 0.85, led: 0x38bdf8,
      runway: [false, -14.0], city: true, clouds: [true, 8.0, 0xcbd5e1, 0.28], hangar: 0,
      pitch: 0, roll: 0, sway: 0.18, orbitAuto: false, interiorCam: true
    },
    // 10: Mục 3 - Lộ trình Chapter 2->14 (zone: left -> engine inlet/chevron + Acoustic Sim RIGHT)
    {
      pos: [9.8, -0.65, 6.2], lookAt: [3.9, -1.15, 2.2], fov: 41,
      sky: 0, cutaway: 0, noise: 1.0, door: 0, hud: 0, gear: 0, interior: 0,
      runway: [false, -14.0], city: false, clouds: [true, 11.5, 0xcbd5e1, 0.30], hangar: 0,
      pitch: 0, roll: 0, sway: 0.6, orbitAuto: false, interiorCam: false
    },
    // 11: Mục 3 - Phân loại 4 nhóm tàu bay Annex 16 (zone: right -> upper tail & wing geometry LEFT)
    {
      pos: [-16.5, 4.8, -14.5], lookAt: [0.0, 0.2, 0.0], fov: 44,
      sky: 1, cutaway: 0, noise: 0, door: 0, hud: 0, gear: 0, interior: 0,
      runway: [false, -14.0], city: false, clouds: [true, 10.0, 0xcbd5e1, 0.30], hangar: 0,
      pitch: 0, roll: 0, sway: 0.7, orbitAuto: false, interiorCam: false
    },
    // 12: Mục 3 - Tàu bay siêu thanh & GCN Tiếng ồn (zone: left -> passenger cabin aisle RIGHT)
    {
      pos: [0.0, 0.98, -4.8], lookAt: [0.0, 0.85, 8.5], fov: 58,
      sky: 1, cutaway: 0, noise: 0, door: 0, hud: 0, gear: 0, interior: 1.0, led: 0xf59e0b,
      runway: [false, -14.0], city: false, clouds: [true, 6.0, 0xcbd5e1, 0.20], hangar: 0,
      pitch: 0, roll: 0, sway: 0.15, orbitAuto: false, interiorCam: true
    },
    // 13: Mục 4 - NĐ 162/2018 (Mức Tổ chức Đ14-15) (zone: right -> cabin mid-aisle LEFT)
    {
      pos: [0.45, 0.82, 2.5], lookAt: [-0.3, 0.72, 9.5], fov: 54,
      sky: 1, cutaway: 0, noise: 0, door: 0, hud: 0, gear: 0, interior: 1.0, led: 0xf59e0b,
      runway: [false, -14.0], city: false, clouds: [true, 6.0, 0xcbd5e1, 0.20], hangar: 0,
      pitch: 0, roll: 0, sway: 0.12, orbitAuto: false, interiorCam: true
    },
    // 14: Mục 4 - Điều 22 NĐ 45/2022 (zone: split-wings -> Security Guard waving baton CENTERED)
    {
      pos: [0.0, 0.78, 7.15], lookAt: [0.0, 0.56, 11.2], fov: 50,
      sky: 1, cutaway: 0, noise: 0, door: 0.14, hud: 0, gear: 0, interior: 1.0, led: 0xf59e0b, guard: true,
      runway: [false, -14.0], city: false, clouds: [true, 6.0, 0xcbd5e1, 0.20], hangar: 0,
      pitch: 0, roll: 0, sway: 0.10, orbitAuto: false, interiorCam: true
    },
    // 15: Mục 4 - Hình phạt bổ sung & Rome 1952 (zone: right -> entering cockpit Overhead + FCU LEFT)
    {
      pos: [0.0, 1.02, 12.65], lookAt: [0.0, 0.74, 16.5], fov: 60,
      sky: 1, cutaway: 0, noise: 0, door: 1.0, hud: 0.14, gear: 0, interior: 1.0, led: 0xf59e0b,
      runway: [false, -14.0], city: false, clouds: [true, 8.5, 0xcbd5e1, 0.30], hangar: 0,
      pitch: 0, roll: 0, sway: 0.15, orbitAuto: false, interiorCam: true, pfdActive: true
    },
    // 16: Mục 5 - Balanced Approach 4 Trụ cột (zone: top-bottom -> cockpit glareshield CENTER)
    {
      pos: [0.0, 1.04, 12.85], lookAt: [0.0, 0.70, 17.5], fov: 58,
      sky: 1, cutaway: 0, noise: 0, door: 1.0, hud: 0.20, gear: 0, interior: 1.0, led: 0x10b981,
      runway: [false, -14.0], city: false, clouds: [true, 9.0, 0xcbd5e1, 0.30], hangar: 0,
      pitch: 0, roll: 0, sway: 0.12, orbitAuto: false, interiorCam: true, pfdActive: true
    },
    // 17: Mục 5 - High-Bypass, Chevron & Vách thử ĐC (zone: right -> Captain PFD+ND+FCU Close-up LEFT)
    {
      pos: [-0.82, 0.48, 13.75], lookAt: [-1.18, 0.33, 15.32], fov: 44,
      sky: 1, cutaway: 0, noise: 0, door: 1.0, hud: 0.06, gear: 0, interior: 0.85, led: 0x10b981,
      runway: [false, -14.0], city: false, clouds: [true, 7.0, 0xcbd5e1, 0.24], hangar: 0,
      pitch: 0, roll: 0, sway: 0.08, orbitAuto: false, interiorCam: true, pfdActive: true, pfdBalanceDemo: true
    },
    // 18: Mục 5 - Bay CDO, NADP & Vùng đệm (zone: left -> Cockpit HUD glass RIGHT)
    {
      pos: [-0.35, 0.96, 13.55], lookAt: [1.1, 0.72, 22.0], fov: 54,
      sky: 1, cutaway: 0, noise: 0, door: 1.0, hud: 0.95, gear: 0, interior: 0.75, led: 0x10b981,
      runway: [false, -14.0], city: false, clouds: [true, 10.0, 0xdbeafe, 0.36], hangar: 0,
      pitch: 0, roll: 0, sway: 0.2, orbitAuto: false, interiorCam: true, pfdActive: true, bankDemo: true
    },
    // 19: Mục 6 - Hatton v. UK (Heathrow Case) (zone: right -> FO Side Window + PFD LEFT)
    {
      pos: [0.82, 0.60, 13.65], lookAt: [1.08, 0.42, 16.2], fov: 48,
      sky: 2, cutaway: 0, noise: 0, door: 1.0, hud: 0.12, gear: 0, interior: 0.85, led: 0xf59e0b,
      runway: [false, -14.0], city: false, clouds: [true, 10.0, 0xdbeafe, 0.34], hangar: 0,
      pitch: 0, roll: 0, sway: 0.10, orbitAuto: false, interiorCam: true, pfdActive: true
    },
    // 20: Mục 6 - Phán quyết Grand Chamber 2003 (zone: left -> emerging nose climb RIGHT)
    {
      pos: [4.8, 2.2, 24.0], lookAt: [3.8, 0.6, 8.0], fov: 46,
      sky: 2, cutaway: 0, noise: 0, door: 0, hud: 0, gear: 0, interior: 0,
      runway: [false, -14.0], city: false, clouds: [true, 11.5, 0x99f6e4, 0.42], hangar: 0,
      pitch: -0.087, roll: 0, sway: 0.85, orbitAuto: false, interiorCam: false
    },
    // 21: Mục 6 - Chuỗi Án lệ Schiphol 2023-2025 (zone: right -> climbing banking LEFT)
    {
      pos: [-7.5, 3.6, 23.5], lookAt: [1.5, 0.4, 2.0], fov: 45,
      sky: 2, cutaway: 0, noise: 0, door: 0, hud: 0, gear: 0, interior: 0,
      runway: [false, -14.0], city: false, clouds: [true, 10.5, 0x99f6e4, 0.42], hangar: 0,
      pitch: -0.06, roll: 0.04, sway: 0.85, orbitAuto: false, interiorCam: false
    },
    // 22: Mục 6 - Thực tiễn VN Nội Bài, TSN, Long Thành (zone: left -> airport city corridor RIGHT)
    {
      pos: [-14.5, 9.5, 19.0], lookAt: [-2.0, -2.5, -3.5], fov: 47,
      sky: 2, cutaway: 0, noise: 0.65, door: 0, hud: 0, gear: 0, interior: 0,
      runway: [true, -6.5], city: true, clouds: [true, 9.0, 0x99f6e4, 0.34], hangar: 0,
      pitch: 0, roll: 0, sway: 0.75, orbitAuto: false, interiorCam: false
    },
    // 23: Tổng kết 6 Chuyên đề & CORSIA/SAF (zone: top-bottom -> panoramic aircraft CENTER)
    {
      pos: [-18.5, 6.8, 22.0], lookAt: [0.0, 0.4, 0.0], fov: 45,
      sky: 2, cutaway: 0, noise: 0, door: 0, hud: 0, gear: 0, interior: 0,
      runway: [false, -14.0], city: false, clouds: [true, 9.5, 0x99f6e4, 0.44], hangar: 0,
      pitch: -0.03, roll: 0, sway: 0.85, orbitAuto: true, interiorCam: false
    },
    // 24: Minigame Slot Machine Buồng lái (zone: cockpit-quiz -> airtight A320 Cockpit-Quiz)
    {
      pos: [0.0, 0.94, 13.05], lookAt: [0.0, 0.42, 19.5], fov: 56,
      sky: 3, cutaway: 0, noise: 0, door: 1.0, hud: 0.0, gear: 1.0, interior: 0.94, led: 0xf59e0b,
      runway: [true, -2.85], city: false, clouds: [true, 2.2, 0x94a3b8, 0.24], hangar: 0.45,
      pitch: 0, roll: 0, sway: 0.0, orbitAuto: false, interiorCam: true, pfdActive: true
    }
  ];

  // Midpoint waypoints for boundary-crossing CatmullRomCurve3 transitions
  var CURVE_WAYPOINTS = {
    '4->5': [6.2, 1.05, 1.0],
    '5->4': [6.2, 1.05, 1.0],
    '5->6': [6.2, 1.05, 1.0],
    '6->5': [6.2, 1.05, 1.0],
    '8->9': [5.5, 0.90, 1.8],
    '9->8': [5.5, 0.90, 1.8],
    '9->10': [5.5, 0.85, 2.0],
    '10->9': [5.5, 0.85, 2.0],
    '11->12': [4.8, 1.05, -2.5],
    '12->11': [4.8, 1.05, -2.5],
    '14->15': [0.0, 1.02, 11.2],
    '15->14': [0.0, 1.02, 11.2],
    '19->20': [0.4, 1.25, 17.8],
    '20->19': [0.4, 1.25, 17.8],
    '23->24': [0.0, 1.28, 17.8],
    '24->23': [0.0, 1.28, 17.8]
  };

  var renderer = null;
  var scene = null;
  var camera = null;
  var canvasElement = null;
  var aircraft = null;
  var env = null;
  var clock = null;
  var rafId = null;

  var hemiLight = null;
  var keyLight = null;
  var rimLight = null;
  var fillLight = null;
  var currentTheme = 'dark';

  // Camera shake state for synchronized Slot Machine reel locks
  var shakeState = {
    active: false,
    intensity: 0,
    elapsed: 0,
    duration: 0.3
  };

  var currentSlide = 1;
  var currentLookAt = new THREE.Vector3(0, 0.5, 2.0);
  var baseCamPos = new THREE.Vector3(16.5, 5.2, 24.0);
  var isTransitioning = false;
  var activeTweens = [];

  var isSlotSpinning = false;
  var reducedMotion = false;

  // Interactive Orbit state (enabled when pressing H)
  var orbitEnabled = false;
  var isDragging = false;
  var lastPointerX = 0;
  var lastPointerY = 0;
  var orbitYaw = 0;
  var orbitPitch = 0;
  var targetOrbitYaw = 0;
  var targetOrbitPitch = 0;
  var orbitZoom = 1.0;
  var targetOrbitZoom = 1.0;

  // Smooth tweenable aircraft scalars
  var animValues = {
    cutaway: 0,
    noise: 0,
    door: 0,
    hud: 0,
    gear: 0,
    interior: 0
  };

  function killActiveTweens() {
    for (var i = 0; i < activeTweens.length; i++) {
      if (activeTweens[i] && activeTweens[i].kill) {
        activeTweens[i].kill();
      }
    }
    activeTweens.length = 0;
  }

  function applyAircraftValues() {
    if (!aircraft) return;
    aircraft.setCutaway(animValues.cutaway);
    aircraft.setNoiseWaves(animValues.noise);
    aircraft.setCockpitDoor(animValues.door);
    aircraft.setHudOpacity(animValues.hud);
    aircraft.setLandingGear(animValues.gear);
    var kf = SLIDE_KEYFRAMES[currentSlide] || SLIDE_KEYFRAMES[1];
    aircraft.setInteriorLighting(animValues.interior, kf.led);
  }

  function bindOrbitListeners(canvasEl) {
    canvasEl.addEventListener('pointerdown', function (e) {
      if (!orbitEnabled) return;
      isDragging = true;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      if (canvasEl.setPointerCapture) {
        try { canvasEl.setPointerCapture(e.pointerId); } catch (_) { }
      }
    });

    canvasEl.addEventListener('pointermove', function (e) {
      if (!orbitEnabled || !isDragging) return;
      var dx = e.clientX - lastPointerX;
      var dy = e.clientY - lastPointerY;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;

      var kf = SLIDE_KEYFRAMES[currentSlide] || SLIDE_KEYFRAMES[1];
      var maxYaw = kf.interiorCam ? 0.42 : 1.15;
      var maxPitch = kf.interiorCam ? 0.25 : 0.45;

      targetOrbitYaw = Math.max(-maxYaw, Math.min(maxYaw, targetOrbitYaw - dx * 0.005));
      targetOrbitPitch = Math.max(-maxPitch, Math.min(maxPitch, targetOrbitPitch + dy * 0.004));
    });

    function endDrag(e) {
      if (!isDragging) return;
      isDragging = false;
      if (canvasEl.releasePointerCapture && e && e.pointerId !== undefined) {
        try { canvasEl.releasePointerCapture(e.pointerId); } catch (_) { }
      }
    }

    canvasEl.addEventListener('pointerup', endDrag);
    canvasEl.addEventListener('pointercancel', endDrag);

    canvasEl.addEventListener('wheel', function (e) {
      if (!orbitEnabled) return;
      e.preventDefault();
      targetOrbitZoom = Math.max(0.75, Math.min(1.35, targetOrbitZoom + e.deltaY * 0.0006));
    }, { passive: false });
  }

  function init(canvasEl) {
    if (!canvasEl || !window.THREE) {
      console.error('[Scene3D] Missing canvasEl or window.THREE');
      return;
    }
    canvasElement = canvasEl;
    reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvasEl,
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false
      });
    } catch (err) {
      var fb = document.getElementById('webgl-fallback');
      if (fb) fb.hidden = false;
      return;
    }
    var isLowDpr = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isLowDpr ? 1.5 : 2));
    // Three.js r147 sRGB output + ACESFilmic tone mapping
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;

    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b1a30, 0.0042);

    var w = window.innerWidth || 1280;
    var h = window.innerHeight || 720;
    camera = new THREE.PerspectiveCamera(45, w / h, 0.12, 420);
    camera.position.set(16.5, 5.2, 24.0);
    camera.lookAt(currentLookAt);

    // 3-Point Aviation Lighting (no expensive real-time shadow maps)
    hemiLight = new THREE.HemisphereLight(0x7dd3fc, 0x0b192c, 0.95);
    scene.add(hemiLight);

    keyLight = new THREE.DirectionalLight(0xfff7ed, 1.38);
    keyLight.position.set(24, 28, 22);
    scene.add(keyLight);

    rimLight = new THREE.DirectionalLight(0x38bdf8, 0.85);
    rimLight.position.set(-22, 10, -18);
    scene.add(rimLight);

    fillLight = new THREE.DirectionalLight(0x93c5fd, 0.42);
    fillLight.position.set(-14, -8, 18);
    scene.add(fillLight);

    // Instantiate Aircraft & Environment
    aircraft = window.AeroDeck.createAircraft();
    scene.add(aircraft.group);

    env = window.AeroDeck.createEnvironment(scene);

    bindOrbitListeners(canvasEl);
    resize();

    // Jump immediately to Slide 1 initial state
    goToSlide(1, true);

    clock = new THREE.Clock();
    if (rafId) cancelAnimationFrame(rafId);
    animate();
  }

  function resize() {
    if (!renderer || !camera) return;
    var w = window.innerWidth || 1280;
    var h = window.innerHeight || 720;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
  }

  function goToSlide(slideIndex1Based, instant) {
    if (!camera || !aircraft || !env) return;

    var targetIdx = Math.max(1, Math.min(SLIDE_KEYFRAMES.length - 1, Number(slideIndex1Based) || 1));
    var prevIdx = currentSlide;
    var kf = SLIDE_KEYFRAMES[targetIdx];
    currentSlide = targetIdx;

    // Reset user orbit offset smoothly on slide change
    targetOrbitYaw = 0;
    targetOrbitPitch = 0;
    targetOrbitZoom = 1.0;
    if (instant) {
      orbitYaw = 0;
      orbitPitch = 0;
      orbitZoom = 1.0;
    }

    killActiveTweens();

    var dur = instant ? 0 : (reducedMotion ? 0.35 : 1.2);
    var curveKey = prevIdx + '->' + targetIdx;
    var midWp = (!instant && CURVE_WAYPOINTS[curveKey]) ? CURVE_WAYPOINTS[curveKey] : null;

    var toPos = new THREE.Vector3(kf.pos[0], kf.pos[1], kf.pos[2]);
    var toLook = new THREE.Vector3(kf.lookAt[0], kf.lookAt[1], kf.lookAt[2]);

    // Environment transitions
    env.setSkyStage(kf.sky, dur);
    env.setRunwayState(kf.runway[0], kf.runway[1], dur);
    env.setCityNoiseVisible(kf.city);
    env.setCloudState(kf.clouds[0], kf.clouds[1], kf.clouds[2], kf.clouds[3], dur);
    env.setHangarLights(kf.hangar, dur);

    // Aircraft pose targets
    aircraft.state.flightSway = kf.sway;
    aircraft.state.pfdRollOffset = 0;
    aircraft.state.pfdPitchOffset = 0;
    if (aircraft.setSecurityGuardVisible) {
      aircraft.setSecurityGuardVisible(!!kf.guard);
    }

    if (dur === 0 || !window.gsap) {
      baseCamPos.copy(toPos);
      camera.position.copy(toPos);
      currentLookAt.copy(toLook);
      camera.fov = kf.fov;
      camera.updateProjectionMatrix();
      camera.lookAt(currentLookAt);

      animValues.cutaway = kf.cutaway;
      animValues.noise = kf.noise;
      animValues.door = kf.door;
      animValues.hud = kf.hud;
      animValues.gear = kf.gear;
      animValues.interior = kf.interior;
      applyAircraftValues();

      aircraft.state.targetPitch = kf.pitch;
      aircraft.state.targetRoll = kf.roll;
      isTransitioning = false;
      return;
    }

    isTransitioning = true;

    // 1. Camera Position (CatmullRomCurve3 for 3 boundary crossings, GSAP power3.inOut otherwise)
    if (midWp) {
      var curveDur = reducedMotion ? 0.45 : 1.35;
      var fromPos = baseCamPos.clone();
      var curve = new THREE.CatmullRomCurve3([
        fromPos,
        new THREE.Vector3(midWp[0], midWp[1], midWp[2]),
        toPos
      ]);
      var progress = { t: 0 };
      activeTweens.push(
        window.gsap.to(progress, {
          t: 1,
          duration: curveDur,
          ease: 'power2.inOut',
          onUpdate: function () {
            curve.getPoint(progress.t, baseCamPos);
          },
          onComplete: function () {
            baseCamPos.copy(toPos);
            isTransitioning = false;
          }
        })
      );
    } else {
      activeTweens.push(
        window.gsap.to(baseCamPos, {
          x: toPos.x,
          y: toPos.y,
          z: toPos.z,
          duration: dur,
          ease: 'power3.inOut',
          onComplete: function () {
            isTransitioning = false;
          }
        })
      );
    }

    // 2. LookAt & FOV
    activeTweens.push(
      window.gsap.to(currentLookAt, {
        x: toLook.x,
        y: toLook.y,
        z: toLook.z,
        duration: midWp ? (reducedMotion ? 0.45 : 1.35) : dur,
        ease: 'power3.inOut'
      })
    );

    activeTweens.push(
      window.gsap.to(camera, {
        fov: kf.fov,
        duration: dur,
        ease: 'power3.inOut',
        onUpdate: function () {
          camera.updateProjectionMatrix();
        }
      })
    );

    // 3. Aircraft State Scalars
    activeTweens.push(
      window.gsap.to(animValues, {
        cutaway: kf.cutaway,
        noise: kf.noise,
        door: kf.door,
        hud: kf.hud,
        gear: kf.gear,
        interior: kf.interior,
        duration: dur * 0.9,
        ease: 'power2.inOut',
        onUpdate: applyAircraftValues
      })
    );

    // 4. Aircraft Pitch & Roll (+ special Slide 11/12 balance & bank animations)
    activeTweens.push(
      window.gsap.to(aircraft.state, {
        targetPitch: kf.pitch,
        targetRoll: kf.roll,
        duration: dur,
        ease: 'power2.inOut'
      })
    );

    if (kf.pfdBalanceDemo && !reducedMotion) {
      // Slide 11: gentle tilt then level — ECHR balance metaphor
      aircraft.state.pfdRollOffset = 0.16;
      activeTweens.push(
        window.gsap.to(aircraft.state, {
          pfdRollOffset: 0,
          duration: 2.2,
          delay: 0.6,
          ease: 'elastic.out(1, 0.55)'
        })
      );
    }

    if (kf.bankDemo && !reducedMotion) {
      // Slide 12: bank +-4 deg then level back to 0 deg
      var tl = window.gsap.timeline({ delay: 0.9 });
      tl.to(aircraft.state, { targetRoll: 0.07, duration: 1.4, ease: 'sine.inOut' })
        .to(aircraft.state, { targetRoll: -0.07, duration: 1.6, ease: 'sine.inOut' })
        .to(aircraft.state, { targetRoll: 0.0, duration: 1.4, ease: 'power2.out' });
      activeTweens.push(tl);
    }
  }

  function setOrbitEnabled(enabled) {
    orbitEnabled = !!enabled;
    if (canvasElement) {
      canvasElement.style.cursor = orbitEnabled ? 'grab' : 'default';
    }
    if (!orbitEnabled) {
      isDragging = false;
      targetOrbitYaw = 0;
      targetOrbitPitch = 0;
      targetOrbitZoom = 1.0;
    }
  }

  function setSlotSpinning(spinning) {
    isSlotSpinning = !!spinning;
  }

  function setTheme(theme) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    var dur = reducedMotion ? 0.25 : 0.7;

    if (env && env.setTheme) {
      env.setTheme(currentTheme, dur);
    }
    if (!scene || !hemiLight || !keyLight || !rimLight || !renderer) return;

    var isLight = currentTheme === 'light';
    var targetFogColor = new THREE.Color(isLight ? 0xbae6fd : 0x0b1a30);
    var targetFogDensity = isLight ? 0.0024 : 0.0042;
    var targetHemiSky = new THREE.Color(isLight ? 0xe0f2fe : 0x7dd3fc);
    var targetHemiGnd = new THREE.Color(isLight ? 0x64748b : 0x0b192c);

    if (window.gsap && dur > 0) {
      if (scene.fog) {
        window.gsap.to(scene.fog.color, {
          r: targetFogColor.r, g: targetFogColor.g, b: targetFogColor.b,
          duration: dur, ease: 'power2.inOut', overwrite: 'auto'
        });
        window.gsap.to(scene.fog, {
          density: targetFogDensity,
          duration: dur, ease: 'power2.inOut', overwrite: 'auto'
        });
      }
      window.gsap.to(hemiLight.color, {
        r: targetHemiSky.r, g: targetHemiSky.g, b: targetHemiSky.b,
        duration: dur, ease: 'power2.inOut', overwrite: 'auto'
      });
      window.gsap.to(hemiLight.groundColor, {
        r: targetHemiGnd.r, g: targetHemiGnd.g, b: targetHemiGnd.b,
        duration: dur, ease: 'power2.inOut', overwrite: 'auto'
      });
      window.gsap.to(hemiLight, {
        intensity: isLight ? 1.28 : 0.95,
        duration: dur, ease: 'power2.inOut', overwrite: 'auto'
      });
      window.gsap.to(keyLight, {
        intensity: isLight ? 1.65 : 1.38,
        duration: dur, ease: 'power2.inOut', overwrite: 'auto'
      });
      window.gsap.to(rimLight, {
        intensity: isLight ? 0.55 : 0.85,
        duration: dur, ease: 'power2.inOut', overwrite: 'auto'
      });
      window.gsap.to(renderer, {
        toneMappingExposure: isLight ? 1.12 : 1.06,
        duration: dur, ease: 'power2.inOut', overwrite: 'auto'
      });
    } else {
      if (scene.fog) {
        scene.fog.color.copy(targetFogColor);
        scene.fog.density = targetFogDensity;
      }
      hemiLight.color.copy(targetHemiSky);
      hemiLight.groundColor.copy(targetHemiGnd);
      hemiLight.intensity = isLight ? 1.28 : 0.95;
      keyLight.intensity = isLight ? 1.65 : 1.38;
      rimLight.intensity = isLight ? 0.55 : 0.85;
      renderer.toneMappingExposure = isLight ? 1.12 : 1.06;
    }
  }

  function triggerShake(intensity) {
    var clamped = Math.max(0.1, Math.min(1.5, Number(intensity) || 0.5));
    if (reducedMotion) clamped *= 0.2;
    shakeState.active = true;
    shakeState.intensity = clamped;
    shakeState.elapsed = 0;
    shakeState.duration = 0.20 + clamped * 0.16; // ~0.25s at 0.3, ~0.36s at 1.0
  }

  var tmpOffset = new THREE.Vector3();
  var tmpSpherical = new THREE.Spherical();
  var UP_AXIS = new THREE.Vector3(0, 1, 0);
  var tmpShakeRight = new THREE.Vector3();
  var tmpShakeUp = new THREE.Vector3();

  function animate() {
    rafId = requestAnimationFrame(animate);
    if (!renderer || !scene || !camera) return;

    var dt = Math.min(clock.getDelta(), 0.05);
    var elapsed = clock.elapsedTime;
    var kf = SLIDE_KEYFRAMES[currentSlide] || SLIDE_KEYFRAMES[1];

    // Update Aircraft & Environment
    aircraft.update(dt, elapsed, {
      reducedMotion: reducedMotion,
      throttled: isSlotSpinning,
      updatePfd: !!kf.pfdActive
    });

    env.update(dt, elapsed, {
      reducedMotion: reducedMotion,
      throttled: isSlotSpinning
    });

    // Smoothly damp user orbit offsets
    var damp = Math.min(1, dt * 7.5);
    orbitYaw += (targetOrbitYaw - orbitYaw) * damp;
    orbitPitch += (targetOrbitPitch - orbitPitch) * damp;
    orbitZoom += (targetOrbitZoom - orbitZoom) * damp;

    // Compose final camera position (baseCamPos + subtle idle drift / orbit)
    tmpOffset.copy(baseCamPos).sub(currentLookAt);

    if (!isTransitioning && !reducedMotion && !isSlotSpinning) {
      if (kf.orbitAuto && !orbitEnabled) {
        // Slide 14: slow cinematic orbit above clouds
        var autoAngle = Math.sin(elapsed * 0.18) * 0.24;
        tmpOffset.applyAxisAngle(UP_AXIS, autoAngle);
      } else if (!orbitEnabled) {
        // Gentle breathing drift so background feels alive without dizziness
        var driftScale = kf.interiorCam ? 0.035 : 0.22;
        tmpOffset.x += Math.sin(elapsed * 0.45) * driftScale;
        tmpOffset.y += Math.cos(elapsed * 0.38) * driftScale * 0.55;
      }
    }

    // Apply interactive orbit offset if non-zero
    if (Math.abs(orbitYaw) > 0.0005 || Math.abs(orbitPitch) > 0.0005 || Math.abs(orbitZoom - 1.0) > 0.0005) {
      tmpSpherical.setFromVector3(tmpOffset);
      tmpSpherical.theta += orbitYaw;
      tmpSpherical.phi = Math.max(0.18, Math.min(Math.PI - 0.18, tmpSpherical.phi + orbitPitch));
      tmpSpherical.radius *= orbitZoom;
      tmpOffset.setFromSpherical(tmpSpherical);
    }

    camera.position.copy(currentLookAt).add(tmpOffset);
    camera.lookAt(currentLookAt);

    // Apply synchronized damped 3D camera shake (Slot Machine reel locks)
    if (shakeState.active) {
      shakeState.elapsed += dt;
      if (shakeState.elapsed >= shakeState.duration) {
        shakeState.active = false;
      } else {
        var norm = shakeState.elapsed / shakeState.duration;
        var decay = Math.pow(1 - norm, 2.0);
        var amp = shakeState.intensity * 0.42 * decay;
        var freq = 52.0;
        var sx = Math.sin(shakeState.elapsed * freq) * amp;
        var sy = Math.cos(shakeState.elapsed * freq * 1.27) * amp * 0.78;
        tmpShakeRight.setFromMatrixColumn(camera.matrix, 0);
        tmpShakeUp.setFromMatrixColumn(camera.matrix, 1);
        camera.position.addScaledVector(tmpShakeRight, sx);
        camera.position.addScaledVector(tmpShakeUp, sy);
        camera.rotation.z += Math.sin(shakeState.elapsed * freq * 0.85) * shakeState.intensity * 0.018 * decay;
      }
    }

    renderer.render(scene, camera);
  }

  var INSPECT_PRESETS = {
    engine: { pos: [9.8, -0.8, 6.2], lookAt: [5.6, -1.25, 1.5], fov: 40, noise: 1.0 },
    wing: { pos: [-14.5, 4.2, -7.5], lookAt: [-6.5, 0.0, -1.2], fov: 44, noise: 0.4 },
    overview: { pos: [20.5, 6.2, 22.0], lookAt: [0.0, 0.5, 0.0], fov: 45, noise: 0.2 },
    runway: { pos: [-14.0, 12.0, 18.0], lookAt: [1.5, -3.5, -1.0], fov: 48, noise: 1.0 }
  };

  function setInspectView(viewName) {
    var preset = INSPECT_PRESETS[viewName];
    if (!preset || !camera) return;

    orbitYaw = targetOrbitYaw = 0;
    orbitPitch = targetOrbitPitch = 0;
    orbitZoom = targetOrbitZoom = 1;
    isTransitioning = true;

    if (window.gsap) {
      window.gsap.to(baseCamPos, {
        x: preset.pos[0], y: preset.pos[1], z: preset.pos[2],
        duration: 1.0, ease: 'power3.inOut', overwrite: 'auto',
        onComplete: function () { isTransitioning = false; }
      });
      window.gsap.to(currentLookAt, {
        x: preset.lookAt[0], y: preset.lookAt[1], z: preset.lookAt[2],
        duration: 1.0, ease: 'power3.inOut', overwrite: 'auto'
      });
      window.gsap.to(camera, {
        fov: preset.fov, duration: 1.0, ease: 'power3.inOut', overwrite: 'auto',
        onUpdate: function () { camera.updateProjectionMatrix(); }
      });
      window.gsap.to(animValues, {
        noise: preset.noise, cutaway: 0, interior: 0,
        duration: 0.75, ease: 'power2.out', overwrite: 'auto',
        onUpdate: applyAircraftValues
      });
    }
  }

  var projVec = new THREE.Vector3();
  var NOISE_ANCHORS = {
    fan: new THREE.Vector3(5.8, -1.25, 3.3),
    exhaust: new THREE.Vector3(5.8, -1.25, -0.6),
    airframe: new THREE.Vector3(-9.5, 0.05, -2.0)
  };

  function getNoiseCalloutPositions() {
    if (!camera || !aircraft || !aircraft.group) return null;
    aircraft.group.updateMatrixWorld(true);
    var out = {};
    var w = window.innerWidth;
    var h = window.innerHeight;
    for (var key in NOISE_ANCHORS) {
      if (!Object.prototype.hasOwnProperty.call(NOISE_ANCHORS, key)) continue;
      projVec.copy(NOISE_ANCHORS[key]).applyMatrix4(aircraft.group.matrixWorld).project(camera);
      var visible = projVec.z < 1 && projVec.x > -0.92 && projVec.x < 0.92 && projVec.y > -0.82 && projVec.y < 0.82;
      out[key] = {
        x: (projVec.x * 0.5 + 0.5) * w,
        y: (-projVec.y * 0.5 + 0.5) * h,
        visible: visible
      };
    }
    return out;
  }

  window.AeroDeck.Scene3D = {
    init: init,
    goToSlide: goToSlide,
    setOrbitEnabled: setOrbitEnabled,
    setInspectView: setInspectView,
    getNoiseCalloutPositions: getNoiseCalloutPositions,
    setSlotSpinning: setSlotSpinning,
    setTheme: setTheme,
    triggerShake: triggerShake,
    resize: resize
  };
})();
