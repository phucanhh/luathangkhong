/* ==========================================================================
   scene-env.js — SkyDome Shader, Runway, City Noise Contour Map, Clouds, Hangar
   Namespace: window.AeroDeck.createEnvironment(scene)
   Budget: <= 10 draw calls (uses InstancedMesh for lights, city, clouds)
   Compatible with Three.js r147 classic UMD (window.THREE)
   ========================================================================== */
(function () {
  'use strict';

  window.AeroDeck = window.AeroDeck || {};

  // 4 Sky color stages matching docs/slide-blueprint.md (section 2.3)
  var SKY_STAGES_DARK = [
    { top: 0x050c18, horizon: 0x0f233d }, // 0: S01-S05 Dusk exterior
    { top: 0x07111f, horizon: 0x132b4c }, // 1: S06-S12 Interior / Cockpit
    { top: 0x0b1f3a, horizon: 0x124e5b }, // 2: S13-S14 Green Aviation Dawn
    { top: 0x060e1a, horizon: 0x111e32 }  // 3: S15 Hangar / Apron
  ];

  // Bright daylight sky stages for Light theme (bright lecture rooms)
  var SKY_STAGES_LIGHT = [
    { top: 0x1d6fa5, horizon: 0xbae6fd }, // 0: S01-S05 Crisp daytime sky
    { top: 0x2563eb, horizon: 0xdbeafe }, // 1: S06-S12 Bright exterior through cabin/cockpit windows
    { top: 0x0d9488, horizon: 0xccfbf1 }, // 2: S13-S14 Green aviation daylight
    { top: 0x475569, horizon: 0xcbd5e1 }  // 3: S15 Bright sunlit hangar apron
  ];

  window.AeroDeck.createEnvironment = function createEnvironment(scene) {
    var envGroup = new THREE.Group();
    envGroup.name = 'environmentGroup';
    scene.add(envGroup);

    var currentTheme = 'dark';
    var currentStage = 0;

    // ------------------------------------------------------------------
    // 1. SkyDome (Lightweight 2-color gradient ShaderMaterial)
    // ------------------------------------------------------------------
    var skyUniforms = {
      uTopColor: { value: new THREE.Color(SKY_STAGES_DARK[0].top) },
      uHorizonColor: { value: new THREE.Color(SKY_STAGES_DARK[0].horizon) },
      uExponent: { value: 0.65 }
    };

    var skyMat = new THREE.ShaderMaterial({
      uniforms: skyUniforms,
      vertexShader: [
        'varying vec3 vWorldPos;',
        'void main() {',
        '  vec4 worldPosition = modelMatrix * vec4(position, 1.0);',
        '  vWorldPos = worldPosition.xyz;',
        '  gl_Position = projectionMatrix * viewMatrix * worldPosition;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform vec3 uTopColor;',
        'uniform vec3 uHorizonColor;',
        'uniform float uExponent;',
        'varying vec3 vWorldPos;',
        'void main() {',
        '  float h = normalize(vWorldPos).y;',
        '  float t = pow(max(h, 0.0), uExponent);',
        '  vec3 col = mix(uHorizonColor, uTopColor, t);',
        '  gl_FragColor = vec4(col, 1.0);',
        '}'
      ].join('\n'),
      side: THREE.BackSide,
      depthWrite: false
    });

    var skyDome = new THREE.Mesh(new THREE.SphereGeometry(260, 28, 18), skyMat);
    skyDome.name = 'skyDome';
    envGroup.add(skyDome);

    // ------------------------------------------------------------------
    // 2. Runway Group (Asphalt + Dashed Centerline + 40 Edge Lights InstancedMesh)
    // ------------------------------------------------------------------
    var runwayGroup = new THREE.Group();
    runwayGroup.name = 'runwayGroup';
    runwayGroup.position.y = -6.5;

    var runwaySurfaceMat = new THREE.MeshStandardMaterial({
      color: 0x0b1320,
      roughness: 0.88,
      metalness: 0.12
    });
    var runwaySurface = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 340),
      runwaySurfaceMat
    );
    runwaySurface.rotation.x = -Math.PI / 2;
    runwayGroup.add(runwaySurface);

    // Apron / Shoulder ground plane
    var apronMat = new THREE.MeshStandardMaterial({
      color: 0x070f1b,
      roughness: 0.95,
      metalness: 0.05
    });
    var apronPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(180, 340),
      apronMat
    );
    apronPlane.rotation.x = -Math.PI / 2;
    apronPlane.position.y = -0.05;
    runwayGroup.add(apronPlane);

    // Dashed Centerline Markings (InstancedMesh: 24 dashes = 1 draw call)
    var dashGeo = new THREE.PlaneGeometry(0.55, 6.0);
    dashGeo.rotateX(-Math.PI / 2);
    var dashMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0 });
    var dashInst = new THREE.InstancedMesh(dashGeo, dashMat, 24);
    var dummy = new THREE.Object3D();
    for (var d = 0; d < 24; d++) {
      dummy.position.set(0, 0.02, -140 + d * 12.2);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      dashInst.setMatrixAt(d, dummy.matrix);
    }
    dashInst.instanceMatrix.needsUpdate = true;
    runwayGroup.add(dashInst);

    // 40 Runway Edge Lights (20 left, 20 right — 1 InstancedMesh!)
    var rLightGeo = new THREE.SphereGeometry(0.24, 8, 8);
    var rLightMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    var rLightsInst = new THREE.InstancedMesh(rLightGeo, rLightMat, 40);
    var colAmber = new THREE.Color(0xf59e0b);
    var colWhite = new THREE.Color(0xf8fafc);
    var lIdx = 0;
    for (var side = -1; side <= 1; side += 2) {
      for (var li = 0; li < 20; li++) {
        dummy.position.set(side * 10.6, 0.22, -135 + li * 14.2);
        dummy.updateMatrix();
        rLightsInst.setMatrixAt(lIdx, dummy.matrix);
        if (rLightsInst.setColorAt) {
          rLightsInst.setColorAt(lIdx, li % 3 === 0 ? colAmber : colWhite);
        }
        lIdx++;
      }
    }
    rLightsInst.instanceMatrix.needsUpdate = true;
    if (rLightsInst.instanceColor) rLightsInst.instanceColor.needsUpdate = true;
    runwayGroup.add(rLightsInst);

    envGroup.add(runwayGroup);

    // ------------------------------------------------------------------
    // 3. City Noise Grid (60 Buildings InstancedMesh + 3 Noise Contour Rings)
    // ------------------------------------------------------------------
    var cityNoiseGrid = new THREE.Group();
    cityNoiseGrid.name = 'cityNoiseGrid';
    cityNoiseGrid.position.set(14.5, -10.0, -1.0);

    var bldgGeo = new THREE.BoxGeometry(1, 1, 1);
    var bldgMat = new THREE.MeshStandardMaterial({
      color: 0x132238,
      roughness: 0.72,
      metalness: 0.25
    });
    var bldgCount = 60;
    var bldgInst = new THREE.InstancedMesh(bldgGeo, bldgMat, bldgCount);

    // Deterministic pseudo-random city layout (no Math.random flicker on reload)
    for (var bi = 0; bi < bldgCount; bi++) {
      var gx = (bi % 10) - 4.5;
      var gz = Math.floor(bi / 10) - 2.5;
      var seed = Math.sin(bi * 12.9898) * 43758.5453;
      var frac = seed - Math.floor(seed);
      var w = 1.4 + (frac * 1.1);
      var h = 1.0 + ((bi * 7 % 11) * 0.36);
      var depth = 1.4 + (((bi * 13) % 7) * 0.22);

      dummy.position.set(gx * 3.1 + (frac - 0.5) * 0.8, h * 0.5, gz * 3.4);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(w, h, depth);
      dummy.updateMatrix();
      bldgInst.setMatrixAt(bi, dummy.matrix);
    }
    bldgInst.instanceMatrix.needsUpdate = true;
    cityNoiseGrid.add(bldgInst);

    // 3 Concentric Ground Noise Contours: 55 dBA (Red), 50 dBA (Amber), 45 dBA (Cyan)
    var contourSpecs = [
      { inner: 5.0, outer: 5.5, color: 0xef4444, y: 0.14 },  // 55 dBA
      { inner: 9.5, outer: 10.0, color: 0xf59e0b, y: 0.12 }, // 50 dBA
      { inner: 14.5, outer: 15.0, color: 0x38bdf8, y: 0.10 } // 45 dBA
    ];
    var contourMats = [];
    for (var ci = 0; ci < contourSpecs.length; ci++) {
      var spec = contourSpecs[ci];
      var cRingGeo = new THREE.RingGeometry(spec.inner, spec.outer, 48);
      cRingGeo.rotateX(-Math.PI / 2);
      var cRingMat = new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide,
        depthWrite: false
      });
      var cRing = new THREE.Mesh(cRingGeo, cRingMat);
      cRing.position.y = spec.y;
      cityNoiseGrid.add(cRing);
      contourMats.push(cRingMat);
    }

    cityNoiseGrid.visible = false;
    envGroup.add(cityNoiseGrid);

    // ------------------------------------------------------------------
    // 4. Cloud Layer (24 Cloud Clusters = 72 Puffs in 1 InstancedMesh!)
    // ------------------------------------------------------------------
    var cloudClusterCount = 24;
    var puffsPerCluster = 3;
    var totalPuffs = cloudClusterCount * puffsPerCluster;

    var puffGeo = new THREE.IcosahedronGeometry(1.0, 1);
    var cloudMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.92,
      metalness: 0.0,
      transparent: true,
      opacity: 0.36,
      depthWrite: false
    });
    var cloudLayer = new THREE.InstancedMesh(puffGeo, cloudMat, totalPuffs);
    cloudLayer.name = 'cloudLayer';

    var cloudClusters = [];
    for (var cl = 0; cl < cloudClusterCount; cl++) {
      var ang = (cl / cloudClusterCount) * Math.PI * 2;
      var rad = 26 + (cl % 5) * 14;
      var cx = Math.cos(ang) * rad;
      var cy = -9.5 + (cl % 6) * 4.4;
      var cz = -95 + (cl / cloudClusterCount) * 200;
      // Keep central corridor around aircraft clear
      if (Math.abs(cx) < 15 && Math.abs(cy) < 6) {
        cx += cx >= 0 ? 18 : -18;
      }
      cloudClusters.push({
        x: cx,
        y: cy,
        z: cz,
        scale: 2.2 + (cl % 4) * 1.1,
        speed: 0.75 + (cl % 3) * 0.25
      });
    }

    function updateCloudMatrices() {
      var idx = 0;
      for (var i = 0; i < cloudClusters.length; i++) {
        var c = cloudClusters[i];
        // 3 overlapping puffs per cluster
        var offsets = [
          [0, 0, 0, 1.35, 0.55, 1.05],
          [-0.95, -0.15, 0.35, 0.95, 0.45, 0.85],
          [0.95, -0.1, -0.25, 1.05, 0.48, 0.9]
        ];
        for (var p = 0; p < 3; p++) {
          var o = offsets[p];
          dummy.position.set(
            c.x + o[0] * c.scale,
            c.y + o[1] * c.scale,
            c.z + o[2] * c.scale
          );
          dummy.rotation.set(0, i * 0.5, 0);
          dummy.scale.set(o[3] * c.scale, o[4] * c.scale, o[5] * c.scale);
          dummy.updateMatrix();
          cloudLayer.setMatrixAt(idx++, dummy.matrix);
        }
      }
      cloudLayer.instanceMatrix.needsUpdate = true;
    }
    updateCloudMatrices();
    envGroup.add(cloudLayer);

    // ------------------------------------------------------------------
    // 5. Hangar Spotlight Cones (Slide 15)
    // ------------------------------------------------------------------
    var hangarLights = new THREE.Group();
    hangarLights.name = 'hangarLights';

    var coneGeo = new THREE.ConeGeometry(10.5, 28, 24, 1, true);
    var coneMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    });

    var coneLeft = new THREE.Mesh(coneGeo, coneMat);
    coneLeft.position.set(-10, 9.5, 6);
    coneLeft.rotation.z = -0.42;
    coneLeft.rotation.x = 0.15;
    hangarLights.add(coneLeft);

    var coneRight = new THREE.Mesh(coneGeo, coneMat);
    coneRight.position.set(11, 9.5, -4);
    coneRight.rotation.z = 0.44;
    coneRight.rotation.x = -0.12;
    hangarLights.add(coneRight);

    hangarLights.visible = false;
    envGroup.add(hangarLights);

    // ------------------------------------------------------------------
    // 6. Control Methods (GSAP-powered smooth transitions)
    // ------------------------------------------------------------------
    var cloudState = {
      speed: 8.5,
      active: true
    };

    function setSkyStage(stageIndex, duration) {
      var stages = currentTheme === 'light' ? SKY_STAGES_LIGHT : SKY_STAGES_DARK;
      currentStage = Math.max(0, Math.min(stages.length - 1, stageIndex));
      var stage = stages[currentStage];
      var targetTop = new THREE.Color(stage.top);
      var targetHor = new THREE.Color(stage.horizon);
      if (!duration || duration <= 0 || !window.gsap) {
        skyUniforms.uTopColor.value.copy(targetTop);
        skyUniforms.uHorizonColor.value.copy(targetHor);
      } else {
        window.gsap.to(skyUniforms.uTopColor.value, {
          r: targetTop.r, g: targetTop.g, b: targetTop.b,
          duration: duration, ease: 'power2.inOut', overwrite: 'auto'
        });
        window.gsap.to(skyUniforms.uHorizonColor.value, {
          r: targetHor.r, g: targetHor.g, b: targetHor.b,
          duration: duration, ease: 'power2.inOut', overwrite: 'auto'
        });
      }
    }

    function setTheme(theme, duration) {
      currentTheme = theme === 'light' ? 'light' : 'dark';
      var dur = duration !== undefined ? duration : 0.7;
      setSkyStage(currentStage, dur);

      var targetRunway = new THREE.Color(currentTheme === 'light' ? 0x334155 : 0x0b1320);
      var targetApron = new THREE.Color(currentTheme === 'light' ? 0x64748b : 0x070f1b);
      var targetCloud = new THREE.Color(currentTheme === 'light' ? 0xffffff : 0xcbd5e1);
      var targetCloudOp = currentTheme === 'light' ? 0.58 : 0.36;

      if (!dur || dur <= 0 || !window.gsap) {
        runwaySurfaceMat.color.copy(targetRunway);
        apronMat.color.copy(targetApron);
        cloudMat.color.copy(targetCloud);
        if (cloudLayer.visible) cloudMat.opacity = targetCloudOp;
      } else {
        window.gsap.to(runwaySurfaceMat.color, {
          r: targetRunway.r, g: targetRunway.g, b: targetRunway.b,
          duration: dur, ease: 'power2.inOut', overwrite: 'auto'
        });
        window.gsap.to(apronMat.color, {
          r: targetApron.r, g: targetApron.g, b: targetApron.b,
          duration: dur, ease: 'power2.inOut', overwrite: 'auto'
        });
        window.gsap.to(cloudMat.color, {
          r: targetCloud.r, g: targetCloud.g, b: targetCloud.b,
          duration: dur, ease: 'power2.inOut', overwrite: 'auto'
        });
        if (cloudLayer.visible) {
          window.gsap.to(cloudMat, {
            opacity: targetCloudOp,
            duration: dur, ease: 'power2.inOut', overwrite: 'auto'
          });
        }
      }
    }

    function setRunwayState(visible, yPos, duration) {
      runwayGroup.visible = visible;
      if (!duration || duration <= 0 || !window.gsap) {
        runwayGroup.position.y = yPos;
      } else {
        window.gsap.to(runwayGroup.position, {
          y: yPos,
          duration: duration,
          ease: 'power2.inOut',
          overwrite: 'auto'
        });
      }
    }

    function setCityNoiseVisible(visible) {
      cityNoiseGrid.visible = visible;
    }

    function setCloudState(visible, speed, tintHex, opacity, duration) {
      cloudLayer.visible = visible;
      cloudState.active = visible && speed > 0;
      cloudState.speed = speed;
      var effectiveHex = currentTheme === 'light' ? 0xffffff : (tintHex !== undefined ? tintHex : 0xcbd5e1);
      var effectiveOp = currentTheme === 'light'
        ? Math.min(0.65, (opacity !== undefined ? opacity : 0.36) * 1.55)
        : (opacity !== undefined ? opacity : 0.36);
      var targetColor = new THREE.Color(effectiveHex);
      var targetOp = effectiveOp;
      if (!duration || duration <= 0 || !window.gsap) {
        cloudMat.color.copy(targetColor);
        cloudMat.opacity = targetOp;
      } else {
        window.gsap.to(cloudMat.color, {
          r: targetColor.r, g: targetColor.g, b: targetColor.b,
          duration: duration, ease: 'power2.inOut', overwrite: 'auto'
        });
        window.gsap.to(cloudMat, {
          opacity: targetOp,
          duration: duration, ease: 'power2.inOut', overwrite: 'auto'
        });
      }
    }

    function setHangarLights(intensity, duration) {
      if (intensity > 0.01) hangarLights.visible = true;
      if (!duration || duration <= 0 || !window.gsap) {
        coneMat.opacity = intensity * 0.11;
        hangarLights.visible = intensity > 0.01;
      } else {
        window.gsap.to(coneMat, {
          opacity: intensity * 0.11,
          duration: duration,
          ease: 'power2.inOut',
          overwrite: 'auto',
          onComplete: function () {
            if (intensity <= 0.01) hangarLights.visible = false;
          }
        });
      }
    }

    var throttleAcc = 0;

    function update(dt, elapsed, opts) {
      var throttled = opts && opts.throttled;
      var reducedMotion = opts && opts.reducedMotion;

      // Drift clouds toward -Z
      if (cloudState.active && !reducedMotion) {
        if (throttled) {
          throttleAcc += dt;
          if (throttleAcc < 0.1) return;
          dt = throttleAcc;
          throttleAcc = 0;
        }
        var spd = cloudState.speed * (throttled ? 0.35 : 1.0);
        for (var i = 0; i < cloudClusters.length; i++) {
          cloudClusters[i].z -= dt * spd * cloudClusters[i].speed;
          if (cloudClusters[i].z < -105) {
            cloudClusters[i].z += 210;
          }
        }
        updateCloudMatrices();
      }

      // Subtle pulse on city noise contour rings when visible
      if (cityNoiseGrid.visible && !throttled) {
        for (var ci = 0; ci < contourMats.length; ci++) {
          contourMats[ci].opacity = 0.56 + Math.sin(elapsed * 2.2 - ci * 0.9) * 0.18;
        }
      }
    }

    return {
      group: envGroup,
      skyDome: skyDome,
      runwayGroup: runwayGroup,
      cityNoiseGrid: cityNoiseGrid,
      cloudLayer: cloudLayer,
      hangarLights: hangarLights,
      setSkyStage: setSkyStage,
      setTheme: setTheme,
      setRunwayState: setRunwayState,
      setCityNoiseVisible: setCityNoiseVisible,
      setCloudState: setCloudState,
      setHangarLights: setHangarLights,
      update: update
    };
  };
})();
