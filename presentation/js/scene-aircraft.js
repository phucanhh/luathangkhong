/* ==========================================================================
   scene-aircraft.js — Procedural 3D Commercial Aircraft (A320neo / 737 MAX)
   Namespace: window.AeroDeck.createAircraft()
   Coordinate system: +Z Nose (+18), -Z Tail (-18), +X Starboard, +Y Up
   Budget: ~20k-25k tris, <= 25 draw calls (uses InstancedMesh)
   Compatible with Three.js r147 classic UMD (window.THREE)
   ========================================================================== */
(function () {
  'use strict';

  window.AeroDeck = window.AeroDeck || {};

  function createPfdCanvas() {
    var canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    var ctx = canvas.getContext('2d');
    var texture = new THREE.CanvasTexture(canvas);
    texture.encoding = THREE.sRGBEncoding;
    texture.anisotropy = 4;

    function draw(pitchRad, rollRad, elapsed) {
      var w = canvas.width;
      var h = canvas.height;
      var cx = w * 0.5;
      var cy = h * 0.5;

      ctx.clearRect(0, 0, w, h);

      // Dark avionics bezel background
      ctx.fillStyle = '#060E1A';
      ctx.fillRect(0, 0, w, h);

      // Artificial Horizon clipped region
      var hx = 86;
      var hy = 62;
      var hw = 340;
      var hh = 320;
      var hcx = hx + hw * 0.5;
      var hcy = hy + hh * 0.5;

      ctx.save();
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(hx, hy, hw, hh, 18) : ctx.rect(hx, hy, hw, hh);
      ctx.clip();

      ctx.translate(hcx, hcy);
      ctx.rotate(-rollRad);
      var pitchPx = (pitchRad / (Math.PI / 6)) * 110;
      ctx.translate(0, pitchPx);

      // Sky (ICAO blue)
      var skyGrad = ctx.createLinearGradient(0, -280, 0, 0);
      skyGrad.addColorStop(0, '#0284C7');
      skyGrad.addColorStop(1, '#38BDF8');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(-300, -320, 600, 320);

      // Ground (warm earth amber/brown)
      var gndGrad = ctx.createLinearGradient(0, 0, 0, 280);
      gndGrad.addColorStop(0, '#92400E');
      gndGrad.addColorStop(1, '#451A03');
      ctx.fillStyle = gndGrad;
      ctx.fillRect(-300, 0, 600, 320);

      // Horizon line
      ctx.strokeStyle = '#F8FAFC';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-260, 0);
      ctx.lineTo(260, 0);
      ctx.stroke();

      // Pitch ladder
      ctx.strokeStyle = 'rgba(248, 250, 252, 0.9)';
      ctx.fillStyle = '#F8FAFC';
      ctx.font = 'bold 14px Roboto, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 2;
      for (var deg = -20; deg <= 20; deg += 5) {
        if (deg === 0) continue;
        var yPos = -(deg / 30) * 110;
        var halfLen = deg % 10 === 0 ? 48 : 24;
        ctx.beginPath();
        ctx.moveTo(-halfLen, yPos);
        ctx.lineTo(halfLen, yPos);
        ctx.stroke();
        if (deg % 10 === 0) {
          ctx.fillText(String(Math.abs(deg)), -halfLen - 16, yPos + 5);
          ctx.fillText(String(Math.abs(deg)), halfLen + 16, yPos + 5);
        }
      }
      ctx.restore();

      // Horizon border
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2;
      ctx.strokeRect(hx, hy, hw, hh);

      // Fixed aircraft reference symbol (amber)
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(hcx - 56, hcy);
      ctx.lineTo(hcx - 18, hcy);
      ctx.lineTo(hcx - 18, hcy + 12);
      ctx.moveTo(hcx + 56, hcy);
      ctx.lineTo(hcx + 18, hcy);
      ctx.lineTo(hcx + 18, hcy + 12);
      ctx.stroke();
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(hcx - 4, hcy - 4, 8, 8);

      // Left Airspeed Tape
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(14, hy, 62, hh);
      ctx.strokeStyle = '#475569';
      ctx.strokeRect(14, hy, 62, hh);
      ctx.fillStyle = '#E2E8F0';
      ctx.font = 'bold 16px Roboto, Arial, sans-serif';
      ctx.textAlign = 'right';
      for (var s = 0; s < 5; s++) {
        var spd = 290 - s * 20;
        var sy = hy + 36 + s * 64;
        ctx.fillText(String(spd), 66, sy);
      }
      ctx.fillStyle = '#10B981';
      ctx.fillRect(14, hcy - 16, 62, 32);
      ctx.fillStyle = '#052E16';
      ctx.font = 'bold 20px Roboto, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('250', 45, hcy + 7);

      // Right Altitude Tape
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(436, hy, 62, hh);
      ctx.strokeStyle = '#475569';
      ctx.strokeRect(436, hy, 62, hh);
      ctx.fillStyle = '#E2E8F0';
      ctx.font = 'bold 15px Roboto, Arial, sans-serif';
      ctx.textAlign = 'left';
      for (var a = 0; a < 5; a++) {
        var alt = 340 - a * 10;
        var ay = hy + 36 + a * 64;
        ctx.fillText(String(alt), 444, ay);
      }
      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(436, hcy - 16, 62, 32);
      ctx.fillStyle = '#082F49';
      ctx.font = 'bold 18px Roboto, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('FL320', 467, hcy + 6);

      // Top FMA Status Strip (ICAO / ECHR balanced metaphor)
      ctx.fillStyle = '#0B1626';
      ctx.fillRect(14, 12, 484, 38);
      ctx.strokeStyle = '#1E293B';
      ctx.strokeRect(14, 12, 484, 38);
      ctx.font = 'bold 17px Roboto, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#10B981';
      ctx.fillText('A/THR  ICAO CH.14', 115, 37);
      ctx.fillStyle = '#38BDF8';
      ctx.fillText('ALT CRZ', 265, 37);
      ctx.fillStyle = '#F59E0B';
      var blink = Math.sin((elapsed || 0) * 3.0) > -0.4;
      ctx.fillText(blink ? 'NOISE OK' : 'BALANCED', 415, 37);

      // Bottom Heading Tape
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(86, 404, 340, 88);
      ctx.strokeStyle = '#475569';
      ctx.strokeRect(86, 404, 340, 88);
      ctx.fillStyle = '#38BDF8';
      ctx.font = 'bold 22px Roboto, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('HDG  270°  ·  -17 EPNdB', 256, 456);

      texture.needsUpdate = true;
    }

    draw(0, 0, 0);
    return { canvas: canvas, texture: texture, draw: draw };
  }

  function createNdCanvas() {
    var canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = '#050B14';
    ctx.fillRect(0, 0, 512, 512);

    // Compass rose outer white/cyan arcs (Airbus A320 ND)
    var cx = 256;
    var cy = 395;
    ctx.strokeStyle = '#F8FAFC';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, 295, Math.PI * 1.16, Math.PI * 1.84);
    ctx.stroke();

    // Dashed range rings
    ctx.setLineDash([8, 8]);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
    ctx.lineWidth = 2;
    [145, 220].forEach(function (rad) {
      ctx.beginPath();
      ctx.arc(cx, cy, rad, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    });
    ctx.setLineDash([]);

    // Compass tick marks & headings
    ctx.strokeStyle = '#E2E8F0';
    ctx.fillStyle = '#E2E8F0';
    ctx.font = 'bold 18px Montserrat, Roboto, Arial, sans-serif';
    ctx.textAlign = 'center';
    for (var i = -3; i <= 3; i++) {
      var a = -Math.PI / 2 + i * 0.24;
      var x1 = cx + Math.cos(a) * 295;
      var y1 = cy + Math.sin(a) * 295;
      var x2 = cx + Math.cos(a) * 280;
      var y2 = cy + Math.sin(a) * 280;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    // Active green flight plan route
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx, 225);
    ctx.lineTo(cx + 88, 128);
    ctx.stroke();

    // Yellow aircraft symbol at center bottom
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 18);
    ctx.lineTo(cx, cy + 16);
    ctx.moveTo(cx - 22, cy - 2);
    ctx.lineTo(cx + 22, cy - 2);
    ctx.stroke();

    // Waypoint diamond
    ctx.fillStyle = '#38BDF8';
    ctx.beginPath();
    ctx.moveTo(cx, 212);
    ctx.lineTo(cx + 12, 225);
    ctx.lineTo(cx, 238);
    ctx.lineTo(cx - 12, 225);
    ctx.closePath();
    ctx.fill();

    // Top ND readouts
    ctx.textAlign = 'left';
    ctx.fillStyle = '#10B981';
    ctx.font = 'bold 22px Montserrat, Roboto, Arial, sans-serif';
    ctx.fillText('GS 248  TAS 252', 18, 38);
    ctx.fillStyle = '#38BDF8';
    ctx.fillText('WPT  NOIBAI', 18, 68);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#FF9E2C';
    ctx.fillText('HDG 057°', 494, 38);
    ctx.fillStyle = '#10B981';
    ctx.fillText('40 NM', 494, 68);

    var tex = new THREE.CanvasTexture(canvas);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createEcamUpperCanvas() {
    var canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 480;
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = '#050B14';
    ctx.fillRect(0, 0, 512, 480);

    // Dual Engine N1 & EGT circular gauges
    function drawGauge(gx, gy, r, valText, label, pct, color) {
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(gx, gy, r, Math.PI * 0.75, Math.PI * 2.15);
      ctx.stroke();

      ctx.strokeStyle = color;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(gx, gy, r, Math.PI * 0.75, Math.PI * (0.75 + 1.4 * pct));
      ctx.stroke();

      ctx.fillStyle = '#10B981';
      ctx.font = 'bold 26px Montserrat, Roboto, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(valText, gx, gy + 10);
      ctx.fillStyle = '#94A3B8';
      ctx.font = 'bold 17px Montserrat, Roboto, Arial, sans-serif';
      ctx.fillText(label, gx, gy + r + 20);
    }

    drawGauge(130, 105, 62, '82.4', 'ENG 1 N1%', 0.82, '#10B981');
    drawGauge(382, 105, 62, '82.6', 'ENG 2 N1%', 0.82, '#10B981');
    drawGauge(130, 255, 50, '612°', 'EGT 1', 0.68, '#38BDF8');
    drawGauge(382, 255, 50, '615°', 'EGT 2', 0.69, '#38BDF8');

    // Center E/WD labels
    ctx.fillStyle = '#38BDF8';
    ctx.font = 'bold 20px Montserrat, Roboto, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('CLB  84.5%', 256, 36);
    ctx.fillStyle = '#F8FAFC';
    ctx.fillText('N1', 256, 112);
    ctx.fillText('EGT', 256, 260);

    // Bottom ECAM memo lines
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(20, 345);
    ctx.lineTo(492, 345);
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#10B981';
    ctx.font = 'bold 22px Montserrat, Roboto, Arial, sans-serif';
    ctx.fillText('ICAO CH.14 NOISE  ....  NORM', 28, 386);
    ctx.fillStyle = '#38BDF8';
    ctx.fillText('SEAT BELTS  ...........  ON', 28, 422);
    ctx.fillStyle = '#FF9E2C';
    ctx.fillText('APU BLEED   ...........  AVAIL', 28, 456);

    var tex = new THREE.CanvasTexture(canvas);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createEcamLowerCanvas() {
    var canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 440;
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = '#050B14';
    ctx.fillRect(0, 0, 512, 440);

    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 24px Montserrat, Roboto, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('CABIN PRESS & ACOUSTIC', 256, 38);

    // Schematic bus lines
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 4;
    ctx.strokeRect(54, 74, 150, 110);
    ctx.strokeRect(308, 74, 150, 110);
    ctx.beginPath();
    ctx.moveTo(204, 129);
    ctx.lineTo(308, 129);
    ctx.moveTo(256, 129);
    ctx.lineTo(256, 255);
    ctx.stroke();

    ctx.fillStyle = '#38BDF8';
    ctx.font = 'bold 22px Montserrat, Roboto, Arial, sans-serif';
    ctx.fillText('PACK 1', 129, 118);
    ctx.fillText('PACK 2', 383, 118);
    ctx.fillStyle = '#10B981';
    ctx.fillText('42 dBA', 129, 156);
    ctx.fillText('42 dBA', 383, 156);

    // Cabin silhouette box
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 3;
    ctx.strokeRect(96, 255, 320, 96);
    ctx.fillStyle = '#F8FAFC';
    ctx.fillText('CABIN ALT: 6,200 FT', 256, 296);
    ctx.fillStyle = '#FF9E2C';
    ctx.fillText('TAT +14°C  ·  GW 64.2T', 256, 334);

    ctx.fillStyle = '#10B981';
    ctx.font = 'bold 20px Montserrat, Roboto, Arial, sans-serif';
    ctx.fillText('ALL SYSTEMS NORMAL', 256, 404);

    var tex = new THREE.CanvasTexture(canvas);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createOverheadPanelCanvas() {
    var canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 384;
    var ctx = canvas.getContext('2d');

    // Dark Airbus slate-blue overhead background
    ctx.fillStyle = '#151F2E';
    ctx.fillRect(0, 0, 1024, 384);

    // Subtle panel divider lines
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3;
    [256, 512, 768].forEach(function (x) {
      ctx.beginPath();
      ctx.moveTo(x, 12);
      ctx.lineTo(x, 372);
      ctx.stroke();
    });
    ctx.beginPath();
    ctx.moveTo(12, 192);
    ctx.lineTo(1012, 192);
    ctx.stroke();

    // Illuminated Airbus Amber (#FF9E2C) panel headers & pushbutton legends
    var sections = [
      { x: 128, y: 42, title: 'ADIRS', btns: ['IR 1', 'IR 2', 'IR 3', 'ADR'] },
      { x: 384, y: 42, title: 'ELEC / HYD', btns: ['GEN 1', 'BAT 1', 'BAT 2', 'GEN 2'] },
      { x: 640, y: 42, title: 'CABIN PRESS', btns: ['MODE', 'DITCH', 'MAN', 'LDG'] },
      { x: 896, y: 42, title: 'FUEL / AIR', btns: ['PUMP 1', 'X FEED', 'PACK 1', 'PACK 2'] },
      { x: 128, y: 230, title: 'ANTI ICE', btns: ['WING', 'ENG 1', 'ENG 2', 'PROBE'] },
      { x: 384, y: 230, title: 'APU', btns: ['MASTER', 'START', 'BLEED', 'AVAIL'] },
      { x: 640, y: 230, title: 'EXT LT', btns: ['STROBE', 'BEACON', 'LAND', 'TAXI'] },
      { x: 896, y: 230, title: 'SIGNS / OXY', btns: ['SEAT', 'NO SMK', 'EMER', 'CREW'] }
    ];

    sections.forEach(function (sec) {
      // Glowing amber header
      ctx.fillStyle = '#FF9E2C';
      ctx.font = 'bold 22px Montserrat, Roboto, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(sec.title, sec.x, sec.y);

      // Underline glow
      ctx.strokeStyle = 'rgba(255, 158, 44, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sec.x - 95, sec.y + 10);
      ctx.lineTo(sec.x + 95, sec.y + 10);
      ctx.stroke();

      // 4 pushbutton squares with amber/cyan/green status bars
      for (var b = 0; b < 4; b++) {
        var bx = sec.x - 104 + b * 54;
        var by = sec.y + 26;
        ctx.fillStyle = '#0B121D';
        ctx.fillRect(bx, by, 44, 44);
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 2;
        ctx.strokeRect(bx, by, 44, 44);

        // Glowing top bar on button
        ctx.fillStyle = (b === 1 || b === 2) ? '#38BDF8' : '#FF9E2C';
        ctx.fillRect(bx + 6, by + 6, 32, 9);

        // Button text
        ctx.fillStyle = '#FFD08A';
        ctx.font = 'bold 11px Montserrat, Roboto, Arial, sans-serif';
        ctx.fillText(sec.btns[b], bx + 22, by + 34);

        // Lower indicator strip
        ctx.fillStyle = b % 2 === 0 ? 'rgba(255, 158, 44, 0.85)' : 'rgba(16, 185, 129, 0.85)';
        ctx.fillRect(bx + 8, by + 56, 28, 6);
      }
    });

    var tex = new THREE.CanvasTexture(canvas);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  function createFcuCanvas() {
    var canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 140;
    var ctx = canvas.getContext('2d');

    // Airbus FCU slate housing
    ctx.fillStyle = '#182436';
    ctx.fillRect(0, 0, 1024, 140);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 1020, 136);

    // Helper for glowing amber digital LCD window
    function drawLcd(x, y, w, h, label, value) {
      ctx.fillStyle = '#FF9E2C';
      ctx.font = 'bold 16px Montserrat, Roboto, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label, x + w / 2, y - 8);

      ctx.fillStyle = '#05080F';
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, w, h);

      ctx.fillStyle = '#FF9E2C';
      ctx.font = 'bold 34px Montserrat, Roboto, Arial, sans-serif';
      ctx.fillText(value, x + w / 2, y + h - 12);
    }

    // Left EFIS QNH
    drawLcd(34, 34, 118, 48, 'QNH', '1013');
    // Main FCU 4 windows: SPD / HDG / ALT / V/S
    drawLcd(220, 34, 115, 48, 'SPD / MACH', '240');
    drawLcd(360, 34, 115, 48, 'HDG / TRK', '057');
    drawLcd(555, 34, 150, 48, 'ALTITUDE', '05000');
    drawLcd(730, 34, 108, 48, 'V/S', '+000');
    // Right EFIS QNH
    drawLcd(872, 34, 118, 48, 'QNH', '1013');

    // Illuminated green AP1 / A/THR / AP2 pushbuttons in center
    var btns = [
      { x: 486, y: 92, label: 'AP1', color: '#10B981' },
      { x: 544, y: 92, label: 'A/THR', color: '#10B981' },
      { x: 248, y: 96, label: 'FD', color: '#10B981' },
      { x: 752, y: 96, label: 'LOC', color: '#FF9E2C' }
    ];
    btns.forEach(function (b) {
      ctx.fillStyle = '#0B121D';
      ctx.fillRect(b.x, b.y, 48, 30);
      ctx.strokeStyle = b.color;
      ctx.lineWidth = 2;
      ctx.strokeRect(b.x, b.y, 48, 30);
      ctx.fillStyle = b.color;
      ctx.font = 'bold 13px Montserrat, Roboto, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(b.label, b.x + 24, b.y + 20);
    });

    var tex = new THREE.CanvasTexture(canvas);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  function createHudCanvas() {
    var canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 384;
    var ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, 512, 384);

    // Subtle green-cyan tint edge
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = 3;
    ctx.strokeRect(8, 8, 496, 368);

    // Horizon vector
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(90, 192);
    ctx.lineTo(215, 192);
    ctx.moveTo(297, 192);
    ctx.lineTo(422, 192);
    ctx.stroke();

    // Flight Path Vector (FPV) circle + wings
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(256, 192, 14, 0, Math.PI * 2);
    ctx.moveTo(222, 192);
    ctx.lineTo(242, 192);
    ctx.moveTo(270, 192);
    ctx.lineTo(290, 192);
    ctx.moveTo(256, 178);
    ctx.lineTo(256, 164);
    ctx.stroke();

    // Pitch ticks
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.8)';
    ctx.lineWidth = 2;
    [-64, -32, 32, 64].forEach(function (dy) {
      ctx.beginPath();
      ctx.moveTo(195, 192 + dy);
      ctx.lineTo(225, 192 + dy);
      ctx.moveTo(287, 192 + dy);
      ctx.lineTo(317, 192 + dy);
      ctx.stroke();
    });

    // Left/Right HUD brackets & readouts
    ctx.fillStyle = '#38BDF8';
    ctx.font = 'bold 20px Roboto, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('SPD  250 KT', 28, 110);
    ctx.fillText('NOISE  45 dBA', 28, 286);

    ctx.fillStyle = '#10B981';
    ctx.textAlign = 'right';
    ctx.fillText('ALT  32,000 FT', 484, 110);
    ctx.fillText('CH.14  -17 EPNdB', 484, 286);

    // Top heading scale
    ctx.textAlign = 'center';
    ctx.fillStyle = '#38BDF8';
    ctx.font = 'bold 18px Roboto, Arial, sans-serif';
    ctx.fillText('260   |   270   |   280', 256, 44);
    ctx.fillStyle = '#10B981';
    ctx.fillText('BALANCED APPROACH  ·  ACTIVE', 256, 348);

    var tex = new THREE.CanvasTexture(canvas);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  window.AeroDeck.createAircraft = function createAircraft() {
    var aircraftGroup = new THREE.Group();
    aircraftGroup.name = 'aircraftGroup';

    var exteriorGroup = new THREE.Group();
    exteriorGroup.name = 'exteriorGroup';
    var interiorCabinGroup = new THREE.Group();
    interiorCabinGroup.name = 'interiorCabinGroup';
    var cockpitGroup = new THREE.Group();
    cockpitGroup.name = 'cockpitGroup';

    aircraftGroup.add(exteriorGroup);
    aircraftGroup.add(interiorCabinGroup);
    aircraftGroup.add(cockpitGroup);

    // ------------------------------------------------------------------
    // Shared Materials (Aviation PBR)
    // ------------------------------------------------------------------
    var matBody = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.35,
      roughness: 0.32
    });

    var matBelly = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.42,
      roughness: 0.36
    });

    var matMidShell = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.35,
      roughness: 0.32,
      transparent: true,
      opacity: 1.0,
      depthWrite: true,
      side: THREE.DoubleSide
    });

    var matNavy = new THREE.MeshStandardMaterial({
      color: 0x0f233d,
      metalness: 0.3,
      roughness: 0.42
    });

    var matAccentCyan = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.35,
      metalness: 0.2,
      roughness: 0.35
    });

    var matMetalBright = new THREE.MeshStandardMaterial({
      color: 0xdbeafe,
      metalness: 0.85,
      roughness: 0.18
    });

    var matMetalDark = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.72,
      roughness: 0.38
    });

    var matRibAluminum = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.78,
      roughness: 0.28
    });

    var matInsulation = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      emissive: 0x92400e,
      emissiveIntensity: 0.25,
      metalness: 0.1,
      roughness: 0.72,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide
    });

    var matGlass = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      metalness: 0.1,
      roughness: 0.1,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      side: THREE.DoubleSide
    });

    // ==================================================================
    // 1. EXTERIOR GROUP
    // ==================================================================

    // --- 1A. Fuselage Nose (+5.0 -> +18.0) with seamless closed radome & curved windshield ---
    // Note: LatheGeometry/CylinderGeometry rotated +PI/2 around X maps:
    //   x' = r*sin(phi), y' = -r*cos(phi), z' = y_orig
    //   phi=0 is bottom (-Y), phi=PI is top (+Y). Points MUST have increasing y_orig for outward normals.

    // Forward barrel (z = +5.0 -> +14.20 closed, z = +14.20 -> +15.02 open side-window bay for 4-pane cockpit!)
    var fwdBarrelGeo = new THREE.CylinderGeometry(2.0, 2.0, 9.2, 32, 1, true);
    fwdBarrelGeo.rotateX(Math.PI / 2);
    var fwdBarrel = new THREE.Mesh(fwdBarrelGeo, matBody);
    fwdBarrel.position.z = 9.6;
    exteriorGroup.add(fwdBarrel);

    var fwdSideLowerGeo = new THREE.CylinderGeometry(2.0, 2.0, 0.84, 24, 1, true, -Math.PI * 0.58, Math.PI * 1.16);
    fwdSideLowerGeo.rotateX(Math.PI / 2);
    var fwdSideLower = new THREE.Mesh(fwdSideLowerGeo, matBody);
    fwdSideLower.position.z = 14.61;
    exteriorGroup.add(fwdSideLower);

    var fwdSideRoofGeo = new THREE.CylinderGeometry(2.0, 2.0, 0.84, 18, 1, true, Math.PI * 0.68, Math.PI * 0.64);
    fwdSideRoofGeo.rotateX(Math.PI / 2);
    var fwdSideRoof = new THREE.Mesh(fwdSideRoofGeo, matBody);
    fwdSideRoof.position.z = 14.61;
    exteriorGroup.add(fwdSideRoof);

    // Nose radome tip (z = +16.40 -> +18.0, full 360 closed, increasing y for outward normals)
    var noseTipPoints = [
      new THREE.Vector2(1.52, 16.40),
      new THREE.Vector2(1.28, 16.90),
      new THREE.Vector2(0.92, 17.42),
      new THREE.Vector2(0.46, 17.82),
      new THREE.Vector2(0.01, 18.00)
    ];
    var noseTipGeo = new THREE.LatheGeometry(noseTipPoints, 28);
    noseTipGeo.rotateX(Math.PI / 2);
    var noseTip = new THREE.Mesh(noseTipGeo, matBody);
    exteriorGroup.add(noseTip);

    // Lower cheek & chin fairing under windshield (z = +15.0 -> +16.42, wraps bottom phi = -0.62*PI .. +0.62*PI)
    var noseLowerPoints = [
      new THREE.Vector2(2.00, 15.00),
      new THREE.Vector2(1.94, 15.35),
      new THREE.Vector2(1.76, 15.90),
      new THREE.Vector2(1.52, 16.42)
    ];
    var noseLowerGeo = new THREE.LatheGeometry(noseLowerPoints, 28, -Math.PI * 0.64, Math.PI * 1.28);
    noseLowerGeo.rotateX(Math.PI / 2);
    var noseLower = new THREE.Mesh(noseLowerGeo, matBody);
    exteriorGroup.add(noseLower);

    // Upper cockpit roof fairing (z = +15.0 -> +15.72, wraps top phi = +0.60*PI .. +1.40*PI)
    var noseRoofPoints = [
      new THREE.Vector2(2.00, 15.00),
      new THREE.Vector2(1.94, 15.35),
      new THREE.Vector2(1.82, 15.72)
    ];
    var noseRoofGeo = new THREE.LatheGeometry(noseRoofPoints, 20, Math.PI * 0.60, Math.PI * 0.80);
    noseRoofGeo.rotateX(Math.PI / 2);
    var noseRoof = new THREE.Mesh(noseRoofGeo, matBody);
    exteriorGroup.add(noseRoof);

    // Exterior curved cockpit windshield (z = +15.70 -> +16.42, FrontSide only: sleek dark glass outside, 100% clear from inside!)
    var extWindshieldPoints = [
      new THREE.Vector2(1.82, 15.70),
      new THREE.Vector2(1.70, 16.05),
      new THREE.Vector2(1.52, 16.42)
    ];
    var extWindshieldGeo = new THREE.LatheGeometry(extWindshieldPoints, 20, Math.PI * 0.62, Math.PI * 0.76);
    extWindshieldGeo.rotateX(Math.PI / 2);
    var matExtWindshield = new THREE.MeshStandardMaterial({
      color: 0x0b1d36,
      metalness: 0.75,
      roughness: 0.14,
      transparent: true,
      opacity: 0.88,
      side: THREE.FrontSide
    });
    var extWindshield = new THREE.Mesh(extWindshieldGeo, matExtWindshield);
    exteriorGroup.add(extWindshield);

    // --- 1B. Fuselage Mid Shell (z = -6.0 -> +5.0) with Cutaway opacity & real Hero Window opening ---
    // Split into 3 Z-bands so z in [1.15, 2.45] has a real opening on +X around heroWindowFrame (x=+1.90, y=+0.58, z=+1.8)
    var fuselageMidShell = new THREE.Group();
    fuselageMidShell.name = 'fuselageMidShell';

    // Band 1: z = -6.0 -> +1.15 (length 7.15)
    var midBackGeo = new THREE.CylinderGeometry(2.0, 2.0, 7.15, 32, 1, true);
    midBackGeo.rotateX(Math.PI / 2);
    var midBack = new THREE.Mesh(midBackGeo, matMidShell);
    midBack.position.z = -2.425;
    fuselageMidShell.add(midBack);

    // Band 2: z = +2.45 -> +5.0 (length 2.55)
    var midFrontGeo = new THREE.CylinderGeometry(2.0, 2.0, 2.55, 32, 1, true);
    midFrontGeo.rotateX(Math.PI / 2);
    var midFront = new THREE.Mesh(midFrontGeo, matMidShell);
    midFront.position.z = 3.725;
    fuselageMidShell.add(midFront);

    // Band 3 (Window belt): z = +1.15 -> +2.45 (length 1.30), omitting right-window arc around +X (phi ~ PI/2 - 0.32)
    // In CylinderGeometry rotated +90 deg around X:
    // original (sin(phi), y, cos(phi)) -> after rotateX(+PI/2): (sin(phi), -cos(phi), y)
    // So +X, +Y (1.90, +0.58) has sin(phi) > 0, -cos(phi) > 0 => phi around Math.PI * 0.5 + 0.30 ≈ 1.87 rad.
    // Let's leave a generous clean gap from phi = 1.62 to 2.18 (0.56 rad ≈ 1.1u tall window opening).
    var midWinGeo = new THREE.CylinderGeometry(2.0, 2.0, 1.30, 28, 1, true, 2.18, Math.PI * 2 - 0.56);
    midWinGeo.rotateX(Math.PI / 2);
    var midWin = new THREE.Mesh(midWinGeo, matMidShell);
    midWin.position.z = 1.80;
    fuselageMidShell.add(midWin);

    exteriorGroup.add(fuselageMidShell);

    // --- 1C. Fuselage Cutaway Ribs & Acoustic Insulation (z = -5.5 -> +4.5) ---
    var fuselageCutawayRibs = new THREE.Group();
    fuselageCutawayRibs.name = 'fuselageCutawayRibs';

    // Structural aluminum ring frames using InstancedMesh (1 draw call!)
    var ribGeo = new THREE.TorusGeometry(1.94, 0.045, 8, 32);
    var ribCount = 11;
    var ribsInst = new THREE.InstancedMesh(ribGeo, matRibAluminum, ribCount);
    var dummy = new THREE.Object3D();
    for (var r = 0; r < ribCount; r++) {
      dummy.position.set(0, 0, -5.0 + r * 0.95);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      ribsInst.setMatrixAt(r, dummy.matrix);
    }
    ribsInst.instanceMatrix.needsUpdate = true;
    fuselageCutawayRibs.add(ribsInst);

    // Multi-layer amber acoustic insulation blanket along the cutaway arc (avoiding hero window at z=1.8)
    var insulGeo1 = new THREE.CylinderGeometry(1.91, 1.91, 6.2, 20, 1, true, 1.1, Math.PI * 0.62);
    insulGeo1.rotateX(Math.PI / 2);
    var insulMesh1 = new THREE.Mesh(insulGeo1, matInsulation);
    insulMesh1.position.z = -2.2;
    fuselageCutawayRibs.add(insulMesh1);

    var insulGeo2 = new THREE.CylinderGeometry(1.91, 1.91, 2.2, 16, 1, true, 1.1, Math.PI * 0.62);
    insulGeo2.rotateX(Math.PI / 2);
    var insulMesh2 = new THREE.Mesh(insulGeo2, matInsulation);
    insulMesh2.position.z = 3.6;
    fuselageCutawayRibs.add(insulMesh2);

    fuselageCutawayRibs.visible = false;
    exteriorGroup.add(fuselageCutawayRibs);

    // --- 1D. Fuselage Tail Cone (-18.0 -> -6.0, increasing y for outward normals) ---
    var tailPoints = [
      new THREE.Vector2(0.01, -18.05),
      new THREE.Vector2(0.24, -18.0),
      new THREE.Vector2(0.68, -16.8),
      new THREE.Vector2(1.32, -14.2),
      new THREE.Vector2(1.78, -11.2),
      new THREE.Vector2(1.98, -8.5),
      new THREE.Vector2(2.0, -6.0)
    ];
    var tailGeo = new THREE.LatheGeometry(tailPoints, 28);
    tailGeo.rotateX(Math.PI / 2);
    var fuselageTail = new THREE.Mesh(tailGeo, matBody);
    exteriorGroup.add(fuselageTail);

    // Subtle aviation livery cheatline stripe along fuselage
    var stripeGeo = new THREE.CylinderGeometry(2.012, 2.012, 19.0, 24, 1, true, 1.35, 0.12);
    stripeGeo.rotateX(Math.PI / 2);
    var stripeR = new THREE.Mesh(stripeGeo, matAccentCyan);
    stripeR.position.z = 4.2;
    exteriorGroup.add(stripeR);

    var stripeLGeo = new THREE.CylinderGeometry(2.012, 2.012, 19.0, 24, 1, true, -1.47, 0.12);
    stripeLGeo.rotateX(Math.PI / 2);
    var stripeL = new THREE.Mesh(stripeLGeo, matAccentCyan);
    stripeL.position.z = 4.2;
    exteriorGroup.add(stripeL);

    // Wing-body fairing belly
    var bellyGeo = new THREE.BoxGeometry(3.4, 1.0, 9.5);
    var belly = new THREE.Mesh(bellyGeo, matBelly);
    belly.position.set(0, -1.62, 0.5);
    exteriorGroup.add(belly);

    // --- 1E. Swept Wings + Sharklets + Nav Lights ---
    var wingsGroup = new THREE.Group();
    wingsGroup.name = 'wingsGroup';

    function buildHalfWing(side) {
      var shape = new THREE.Shape();
      // Wing planform in X-Z (extruded in Y)
      shape.moveTo(0, 4.4);       // root leading edge
      shape.lineTo(15.6, -2.4);   // tip leading edge (swept back)
      shape.lineTo(15.6, -4.1);   // tip trailing edge
      shape.lineTo(6.2, -3.1);    // trailing kink
      shape.lineTo(0, -2.2);      // root trailing edge
      shape.closePath();

      var extrudeSettings = {
        depth: 0.34,
        bevelEnabled: true,
        bevelSegments: 2,
        steps: 1,
        bevelSize: 0.08,
        bevelThickness: 0.12
      };
      var wingGeo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      wingGeo.rotateX(Math.PI / 2); // now lies in X-Z, thickness along -Y

      var wingMesh = new THREE.Mesh(wingGeo, matBody);
      wingMesh.position.set(side * 1.8, -0.78, 0.6);
      // Slight dihedral upward
      wingMesh.rotation.z = side * 0.065;
      if (side < 0) {
        wingMesh.scale.x = -1;
      }

      // Sharklet wingtip
      var sharkShape = new THREE.Shape();
      sharkShape.moveTo(0, 0);
      sharkShape.lineTo(1.55, 0);
      sharkShape.lineTo(0.85, 2.05);
      sharkShape.lineTo(0.18, 2.05);
      sharkShape.closePath();

      var sharkGeo = new THREE.ExtrudeGeometry(sharkShape, {
        depth: 0.12,
        bevelEnabled: true,
        bevelSegments: 1,
        bevelSize: 0.03,
        bevelThickness: 0.03
      });
      sharkGeo.rotateY(Math.PI / 2);
      var sharkMesh = new THREE.Mesh(sharkGeo, matNavy);
      sharkMesh.position.set(side * 17.35, 0.16, -2.0);
      sharkMesh.rotation.z = -side * 0.22;

      var halfGroup = new THREE.Group();
      halfGroup.add(wingMesh);
      halfGroup.add(sharkMesh);
      return halfGroup;
    }

    wingsGroup.add(buildHalfWing(1));
    wingsGroup.add(buildHalfWing(-1));

    // Port (Red #EF4444) & Starboard (Green #10B981) Nav Lights + White Strobe
    var portMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    var stbdMat = new THREE.MeshBasicMaterial({ color: 0x10b981 });
    var strobeMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });

    var lightSphereGeo = new THREE.SphereGeometry(0.18, 10, 10);
    var portLight = new THREE.Mesh(lightSphereGeo, portMat);
    portLight.position.set(-17.45, 0.22, -2.1);
    wingsGroup.add(portLight);

    var starboardLight = new THREE.Mesh(lightSphereGeo, stbdMat);
    starboardLight.position.set(17.45, 0.22, -2.1);
    wingsGroup.add(starboardLight);

    var strobeLeft = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), strobeMat);
    strobeLeft.position.set(-17.52, 0.22, -2.8);
    wingsGroup.add(strobeLeft);

    var strobeRight = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), strobeMat);
    strobeRight.position.set(17.52, 0.22, -2.8);
    wingsGroup.add(strobeRight);

    exteriorGroup.add(wingsGroup);

    // --- 1F. Tail Group (Vertical Fin + Horizontal Stabilizers) ---
    var tailGroup = new THREE.Group();
    tailGroup.name = 'tailGroup';

    var finShape = new THREE.Shape();
    finShape.moveTo(0, 0);
    finShape.lineTo(5.8, 0);
    finShape.lineTo(2.4, 6.2);
    finShape.lineTo(0.4, 6.2);
    finShape.closePath();

    var finGeo = new THREE.ExtrudeGeometry(finShape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.06,
      bevelThickness: 0.08
    });
    finGeo.rotateY(Math.PI / 2);
    var finMesh = new THREE.Mesh(finGeo, matNavy);
    finMesh.position.set(-0.14, 1.05, -17.3);
    tailGroup.add(finMesh);

    // Cyan accent stripe on vertical tail
    var finStripeGeo = new THREE.BoxGeometry(0.44, 0.45, 3.6);
    var finStripe = new THREE.Mesh(finStripeGeo, matAccentCyan);
    finStripe.position.set(0, 4.1, -15.3);
    finStripe.rotation.x = 0.55;
    tailGroup.add(finStripe);

    // Horizontal stabilizers
    function buildHStab(side) {
      var hsShape = new THREE.Shape();
      hsShape.moveTo(0, 1.8);
      hsShape.lineTo(5.8, -1.2);
      hsShape.lineTo(5.8, -2.2);
      hsShape.lineTo(0, -1.0);
      hsShape.closePath();

      var hsGeo = new THREE.ExtrudeGeometry(hsShape, {
        depth: 0.16,
        bevelEnabled: true,
        bevelSegments: 1,
        bevelSize: 0.04,
        bevelThickness: 0.05
      });
      hsGeo.rotateX(Math.PI / 2);
      var hs = new THREE.Mesh(hsGeo, matBody);
      hs.position.set(side * 0.45, 0.85, -15.2);
      hs.rotation.z = side * 0.08;
      if (side < 0) hs.scale.x = -1;
      return hs;
    }
    tailGroup.add(buildHStab(1));
    tailGroup.add(buildHStab(-1));

    exteriorGroup.add(tailGroup);

    // --- 1G. High-Bypass Turbofan Engines (Left x=-5.8, Right x=+5.8, y=-1.25, z=+2.0) ---
    var enginesGroup = new THREE.Group();
    enginesGroup.name = 'enginesGroup';

    var fanBlades = [];
    var noiseWaveRings = [];
    var noiseRingMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.0,
      side: THREE.DoubleSide,
      depthWrite: false
    });

    function buildEngine(side) {
      var eng = new THREE.Group();
      eng.position.set(side * 5.8, -1.25, 2.0);

      // Pylon connecting engine to wing
      var pylonGeo = new THREE.BoxGeometry(0.42, 1.1, 3.2);
      var pylon = new THREE.Mesh(pylonGeo, matBelly);
      pylon.position.set(0, 0.95, -0.4);
      eng.add(pylon);

      // Outer Nacelle (High-Bypass R=1.18, increasing y for outward normals)
      var nacPoints = [
        new THREE.Vector2(0.96, -2.05),
        new THREE.Vector2(1.15, -1.2),
        new THREE.Vector2(1.22, 0.5),
        new THREE.Vector2(1.18, 1.85),
        new THREE.Vector2(1.06, 2.15)
      ];
      var nacGeo = new THREE.LatheGeometry(nacPoints, 28);
      nacGeo.rotateX(Math.PI / 2);
      var nacelle = new THREE.Mesh(nacGeo, matBody);
      eng.add(nacelle);

      // Dark inner duct
      var ductGeo = new THREE.CylinderGeometry(1.04, 0.92, 4.0, 24, 1, true);
      ductGeo.rotateX(Math.PI / 2);
      var duct = new THREE.Mesh(ductGeo, matMetalDark);
      duct.material = matMetalDark.clone();
      duct.material.side = THREE.BackSide;
      eng.add(duct);

      // Polished Metallic Intake Lip Ring
      var lipGeo = new THREE.TorusGeometry(1.09, 0.11, 12, 32);
      var intakeRing = new THREE.Mesh(lipGeo, matMetalBright);
      intakeRing.position.z = 2.08;
      eng.add(intakeRing);

      // Spinner Cone + 20 Fan Blades (InstancedMesh = 1 draw call per engine)
      var fanGroup = new THREE.Group();
      fanGroup.position.z = 1.45;

      var spinnerGeo = new THREE.ConeGeometry(0.32, 0.85, 16);
      spinnerGeo.rotateX(Math.PI / 2);
      var spinner = new THREE.Mesh(spinnerGeo, matMetalDark);
      spinner.position.z = 0.25;
      fanGroup.add(spinner);

      var bladeGeo = new THREE.BoxGeometry(0.18, 0.84, 0.045);
      var bladeCount = 20;
      var bladeInst = new THREE.InstancedMesh(bladeGeo, matMetalBright, bladeCount);
      var bDummy = new THREE.Object3D();
      for (var b = 0; b < bladeCount; b++) {
        var ang = (b / bladeCount) * Math.PI * 2;
        bDummy.position.set(Math.cos(ang) * 0.58, Math.sin(ang) * 0.58, 0);
        bDummy.rotation.set(0.32, 0, ang + Math.PI / 2);
        bDummy.updateMatrix();
        bladeInst.setMatrixAt(b, bDummy.matrix);
      }
      bladeInst.instanceMatrix.needsUpdate = true;
      fanGroup.add(bladeInst);
      eng.add(fanGroup);
      fanBlades.push(fanGroup);

      // Exhaust Core Nozzle + 12 Chevron Teeth (InstancedMesh = 1 draw call)
      var coreGeo = new THREE.CylinderGeometry(0.56, 0.42, 1.4, 20);
      coreGeo.rotateX(Math.PI / 2);
      var coreNozzle = new THREE.Mesh(coreGeo, matMetalDark);
      coreNozzle.position.z = -2.3;
      eng.add(coreNozzle);

      var toothGeo = new THREE.ConeGeometry(0.24, 0.52, 3);
      toothGeo.rotateX(-Math.PI / 2);
      var chevCount = 12;
      var chevInst = new THREE.InstancedMesh(toothGeo, matRibAluminum, chevCount);
      var cDummy = new THREE.Object3D();
      for (var c = 0; c < chevCount; c++) {
        var cAng = (c / chevCount) * Math.PI * 2;
        cDummy.position.set(Math.cos(cAng) * 0.94, Math.sin(cAng) * 0.94, -2.18);
        cDummy.rotation.set(0, 0, cAng);
        cDummy.updateMatrix();
        chevInst.setMatrixAt(c, cDummy.matrix);
      }
      chevInst.instanceMatrix.needsUpdate = true;
      eng.add(chevInst);

      // 4 Concentric Noise Wave Rings around engine (for Slide 02 & 04)
      for (var w = 0; w < 4; w++) {
        var ringGeo = new THREE.RingGeometry(1.45 + w * 0.65, 1.54 + w * 0.65, 36);
        var ringMesh = new THREE.Mesh(ringGeo, noiseRingMat.clone());
        ringMesh.position.z = 1.6 - w * 1.1;
        ringMesh.userData.phase = w * 0.25;
        ringMesh.userData.baseZ = ringMesh.position.z;
        ringMesh.visible = false;
        eng.add(ringMesh);
        noiseWaveRings.push(ringMesh);
      }

      return eng;
    }

    enginesGroup.add(buildEngine(-1));
    enginesGroup.add(buildEngine(1));
    exteriorGroup.add(enginesGroup);

    // --- 1H. Landing Gear Group (Deployed at Slide 15) ---
    var landingGearGroup = new THREE.Group();
    landingGearGroup.name = 'landingGearGroup';

    var matTire = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85, metalness: 0.1 });
    var strutGeo = new THREE.CylinderGeometry(0.11, 0.09, 1.65, 10);
    var tireGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.24, 16);
    tireGeo.rotateZ(Math.PI / 2);

    function addGearAssembly(x, z, wheelScale) {
      var g = new THREE.Group();
      g.position.set(x, -1.75, z);
      var strut = new THREE.Mesh(strutGeo, matRibAluminum);
      strut.position.y = -0.3;
      g.add(strut);

      var t1 = new THREE.Mesh(tireGeo, matTire);
      t1.position.set(-0.22 * wheelScale, -1.0, 0);
      t1.scale.setScalar(wheelScale);
      g.add(t1);

      var t2 = new THREE.Mesh(tireGeo, matTire);
      t2.position.set(0.22 * wheelScale, -1.0, 0);
      t2.scale.setScalar(wheelScale);
      g.add(t2);
      return g;
    }

    // Nose gear + 2 Main landing gears (bottom of tires at y ≈ -2.85 when deployed)
    landingGearGroup.add(addGearAssembly(0, 12.8, 0.82));
    landingGearGroup.add(addGearAssembly(-3.2, -0.4, 1.0));
    landingGearGroup.add(addGearAssembly(3.2, -0.4, 1.0));
    landingGearGroup.position.y = 1.6;
    landingGearGroup.visible = false;
    exteriorGroup.add(landingGearGroup);

    // ==================================================================
    // 2. INTERIOR CABIN GROUP (z = -9.5 -> +11.2)
    // ==================================================================
    var matCabinWall = new THREE.MeshStandardMaterial({
      color: 0xdbeafe,
      metalness: 0.08,
      roughness: 0.65,
      side: THREE.BackSide
    });
    var matCabinFloor = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.1,
      roughness: 0.78
    });
    var matOverheadBin = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.12,
      roughness: 0.52
    });
    var matSeat = new THREE.MeshStandardMaterial({
      color: 0x1d3557,
      metalness: 0.08,
      roughness: 0.72
    });
    var cabinLedMaterial = new THREE.MeshBasicMaterial({
      color: 0x38bdf8
    });

    // Inner curved cabin wall (split around hero window at z = 1.8 so view outside is 100% unobstructed!)
    var innerBackGeo = new THREE.CylinderGeometry(1.88, 1.88, 10.65, 28, 1, true);
    innerBackGeo.rotateX(Math.PI / 2);
    var innerBack = new THREE.Mesh(innerBackGeo, matCabinWall);
    innerBack.position.z = -4.175;
    interiorCabinGroup.add(innerBack);

    var innerFrontGeo = new THREE.CylinderGeometry(1.88, 1.88, 8.75, 28, 1, true);
    innerFrontGeo.rotateX(Math.PI / 2);
    var innerFront = new THREE.Mesh(innerFrontGeo, matCabinWall);
    innerFront.position.z = 6.825;
    interiorCabinGroup.add(innerFront);

    // Window belt inner wall with real opening at phi 1.62..2.18
    var innerWinGeo = new THREE.CylinderGeometry(1.88, 1.88, 1.30, 24, 1, true, 2.18, Math.PI * 2 - 0.56);
    innerWinGeo.rotateX(Math.PI / 2);
    var innerWin = new THREE.Mesh(innerWinGeo, matCabinWall);
    innerWin.position.z = 1.80;
    interiorCabinGroup.add(innerWin);

    // Cabin Floor (y = -0.55)
    var floorGeo = new THREE.BoxGeometry(3.5, 0.1, 20.8);
    var aisleFloor = new THREE.Mesh(floorGeo, matCabinFloor);
    aisleFloor.position.set(0, -0.60, 0.8);
    interiorCabinGroup.add(aisleFloor);

    // 2 ICAO Cyan LED Guide Strips along the center aisle
    var ledStripGeo = new THREE.BoxGeometry(0.05, 0.015, 19.6);
    var ledLeft = new THREE.Mesh(ledStripGeo, cabinLedMaterial);
    ledLeft.position.set(-0.42, -0.54, 0.8);
    interiorCabinGroup.add(ledLeft);

    var ledRight = new THREE.Mesh(ledStripGeo, cabinLedMaterial);
    ledRight.position.set(0.42, -0.54, 0.8);
    interiorCabinGroup.add(ledRight);

    // Overhead Luggage Bins (left & right, leaving wide center ceiling aisle)
    var binGeo = new THREE.BoxGeometry(0.72, 0.42, 19.8);
    var binL = new THREE.Mesh(binGeo, matOverheadBin);
    binL.position.set(-1.04, 1.24, 0.8);
    binL.rotation.z = 0.25;
    interiorCabinGroup.add(binL);

    var binR = new THREE.Mesh(binGeo, matOverheadBin);
    binR.position.set(1.04, 1.24, 0.8);
    binR.rotation.z = -0.25;
    interiorCabinGroup.add(binR);

    // 48 Passenger Seats (12 rows x 4 seats, 2-2 layout) — 1 InstancedMesh!
    // Build a clean L-shaped seat profile via ExtrudeGeometry
    var seatShape = new THREE.Shape();
    seatShape.moveTo(0, 0);
    seatShape.lineTo(0.46, 0);
    seatShape.lineTo(0.46, 0.14);
    seatShape.lineTo(0.14, 0.14);
    seatShape.lineTo(0.10, 0.86);
    seatShape.lineTo(0, 0.86);
    seatShape.closePath();

    var seatGeo = new THREE.ExtrudeGeometry(seatShape, {
      depth: 0.42,
      bevelEnabled: true,
      bevelSegments: 1,
      bevelSize: 0.02,
      bevelThickness: 0.02
    });
    // Orient so backrest faces +Z (front of plane) and seat width is along X
    seatGeo.translate(-0.23, 0, -0.21);
    seatGeo.rotateY(-Math.PI / 2);

    var seatsInstancedMesh = new THREE.InstancedMesh(seatGeo, matSeat, 48);
    var seatCols = [-1.34, -0.82, 0.82, 1.34];
    var sIdx = 0;
    var sDummy = new THREE.Object3D();
    for (var row = 0; row < 12; row++) {
      // Z from -7.8 to +9.2; row 6 at z = +1.05, row 7 at z = +2.55 so z = +1.8 (hero window) is right in the legroom!
      var rowZ = -7.95 + row * 1.50;
      for (var col = 0; col < 4; col++) {
        sDummy.position.set(seatCols[col], -0.44, rowZ);
        sDummy.rotation.set(0, 0, 0);
        sDummy.scale.set(1, 1, 1);
        sDummy.updateMatrix();
        seatsInstancedMesh.setMatrixAt(sIdx++, sDummy.matrix);
      }
    }
    seatsInstancedMesh.instanceMatrix.needsUpdate = true;
    interiorCabinGroup.add(seatsInstancedMesh);

    // 28 Cabin Windows (14 per side) — 1 InstancedMesh!
    var winFrameGeo = new THREE.BoxGeometry(0.06, 0.44, 0.34);
    var matWinInterior = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.32
    });
    var cabinWindowsInstanced = new THREE.InstancedMesh(winFrameGeo, matWinInterior, 28);
    var wIdx = 0;
    var wDummy = new THREE.Object3D();
    for (var sideW = -1; sideW <= 1; sideW += 2) {
      for (var wi = 0; wi < 14; wi++) {
        var wz = -7.5 + wi * 1.35;
        // Skip the hero window slot on +X side so it stays crystal clear
        if (sideW === 1 && Math.abs(wz - 1.8) < 0.75) {
          wDummy.scale.set(0.001, 0.001, 0.001);
        } else {
          wDummy.scale.set(1, 1, 1);
        }
        wDummy.position.set(sideW * 1.85, 0.52, wz);
        wDummy.rotation.set(0, 0, sideW * -0.25);
        wDummy.updateMatrix();
        cabinWindowsInstanced.setMatrixAt(wIdx++, wDummy.matrix);
      }
    }
    cabinWindowsInstanced.instanceMatrix.needsUpdate = true;
    interiorCabinGroup.add(cabinWindowsInstanced);

    // Hero Window Frame at (x = +1.90, y = +0.58, z = +1.8) for Slide 08
    var heroWindowFrame = new THREE.Group();
    heroWindowFrame.position.set(1.88, 0.56, 1.80);
    heroWindowFrame.rotation.z = -0.28;

    var hwOuter = new THREE.Shape();
    hwOuter.absellipse(0, 0, 0.56, 0.48, 0, Math.PI * 2, false, 0);
    var hwHole = new THREE.Path();
    hwHole.absellipse(0, 0, 0.40, 0.34, 0, Math.PI * 2, true, 0);
    hwOuter.holes.push(hwHole);

    var hwGeo = new THREE.ExtrudeGeometry(hwOuter, { depth: 0.14, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 });
    hwGeo.rotateY(Math.PI / 2);
    var hwMesh = new THREE.Mesh(hwGeo, matOverheadBin);
    hwMesh.position.x = -0.06;
    heroWindowFrame.add(hwMesh);

    var hwGlassGeo = new THREE.CircleGeometry(0.41, 24);
    hwGlassGeo.rotateY(Math.PI / 2);
    var hwGlass = new THREE.Mesh(hwGlassGeo, matGlass);
    heroWindowFrame.add(hwGlass);
    interiorCabinGroup.add(heroWindowFrame);

    // Forward Bulkhead at z = +11.2 with real center doorway cutout + Sliding Cockpit Door
    var bulkheadMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65, metalness: 0.15 });
    var bhLeft = new THREE.Mesh(new THREE.BoxGeometry(1.06, 1.72, 0.14), bulkheadMat);
    bhLeft.position.set(-1.01, 0.28, 11.2);
    interiorCabinGroup.add(bhLeft);

    var bhRight = new THREE.Mesh(new THREE.BoxGeometry(1.06, 1.72, 0.14), bulkheadMat);
    bhRight.position.set(1.01, 0.28, 11.2);
    interiorCabinGroup.add(bhRight);

    var bhTop = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.42, 0.14), bulkheadMat);
    bhTop.position.set(0, 1.54, 11.2);
    interiorCabinGroup.add(bhTop);

    // Sliding Cockpit Door (slides to x = +0.95 on Slide 10)
    var cockpitDoor = new THREE.Group();
    cockpitDoor.name = 'cockpitDoor';
    cockpitDoor.position.set(0, 0.45, 11.22);

    var doorPanel = new THREE.Mesh(
      new THREE.BoxGeometry(0.96, 1.98, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.35, roughness: 0.45 })
    );
    cockpitDoor.add(doorPanel);

    var doorBadge = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.06, 0.10), matAccentCyan);
    doorBadge.position.set(0, 0.38, 0);
    cockpitDoor.add(doorBadge);

    var doorHandle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.04, 0.12), matMetalBright);
    doorHandle.position.set(-0.32, -0.05, 0);
    cockpitDoor.add(doorHandle);

    interiorCabinGroup.add(cockpitDoor);

    // --- 2B. Aviation Security Guard (Slide 09 only — stands in aisle before cockpit door waving baton) ---
    var securityGuardGroup = new THREE.Group();
    securityGuardGroup.name = 'securityGuardGroup';
    securityGuardGroup.position.set(0, -0.55, 10.35);
    securityGuardGroup.rotation.y = Math.PI; // faces -Z toward cabin aisle camera

    var matGuardNavy = new THREE.MeshStandardMaterial({ color: 0x162a45, roughness: 0.62, metalness: 0.15 });
    var matGuardShirt = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.55, metalness: 0.05 });
    var matGuardGold = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0x92400e, emissiveIntensity: 0.35, metalness: 0.65, roughness: 0.28 });
    var matGuardSkin = new THREE.MeshStandardMaterial({ color: 0xe6b89c, roughness: 0.65, metalness: 0.02 });
    var matGuardBoot = new THREE.MeshStandardMaterial({ color: 0x0b111c, roughness: 0.45, metalness: 0.25 });
    var matBatonTip = new THREE.MeshStandardMaterial({ color: 0xff9e2c, emissive: 0xf97316, emissiveIntensity: 0.65, roughness: 0.3, metalness: 0.2 });

    // Legs & Boots
    var legGeo = new THREE.CylinderGeometry(0.075, 0.065, 0.72, 12);
    var bootGeo = new THREE.BoxGeometry(0.13, 0.11, 0.22);
    for (var sideG = -1; sideG <= 1; sideG += 2) {
      var leg = new THREE.Mesh(legGeo, matGuardNavy);
      leg.position.set(sideG * 0.11, 0.42, 0);
      securityGuardGroup.add(leg);

      var boot = new THREE.Mesh(bootGeo, matGuardBoot);
      boot.position.set(sideG * 0.11, 0.055, 0.04);
      securityGuardGroup.add(boot);
    }

    // Torso, Shirt Collar, Tie, Belt, Epaulettes & Silver Badge
    var torso = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.54, 0.22), matGuardNavy);
    torso.position.set(0, 1.05, 0);
    securityGuardGroup.add(torso);

    var belt = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.06, 0.24), matGuardBoot);
    belt.position.set(0, 0.80, 0);
    securityGuardGroup.add(belt);

    var buckle = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.02), matGuardGold);
    buckle.position.set(0, 0.80, 0.125);
    securityGuardGroup.add(buckle);

    var collar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.09, 0.16), matGuardShirt);
    collar.position.set(0, 1.33, 0.04);
    securityGuardGroup.add(collar);

    var tie = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.28, 0.02), matGuardBoot);
    tie.position.set(0, 1.16, 0.12);
    securityGuardGroup.add(tie);

    // Gold shoulder epaulettes
    var epGeo = new THREE.BoxGeometry(0.12, 0.025, 0.07);
    var epL = new THREE.Mesh(epGeo, matGuardGold);
    epL.position.set(0.17, 1.33, 0);
    securityGuardGroup.add(epL);
    var epR = new THREE.Mesh(epGeo, matGuardGold);
    epR.position.set(-0.17, 1.33, 0);
    securityGuardGroup.add(epR);

    // Silver security chest badge
    var chestBadge = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.015, 6), matMetalBright);
    chestBadge.rotation.x = Math.PI / 2;
    chestBadge.position.set(0.11, 1.18, 0.118);
    securityGuardGroup.add(chestBadge);

    // Head, Aviator Glasses & Kepi Cap with Gold Star
    var guardHeadGroup = new THREE.Group();
    guardHeadGroup.position.set(0, 1.48, 0);

    var headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.135, 16, 14), matGuardSkin);
    guardHeadGroup.add(headMesh);

    var glasses = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.042, 0.045), matGuardBoot);
    glasses.position.set(0, 0.02, 0.122);
    guardHeadGroup.add(glasses);

    var capCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.135, 0.10, 16), matGuardNavy);
    capCrown.position.set(0, 0.12, -0.005);
    guardHeadGroup.add(capCrown);

    var capBand = new THREE.Mesh(new THREE.CylinderGeometry(0.140, 0.140, 0.026, 16), matGuardGold);
    capBand.position.set(0, 0.08, -0.003);
    guardHeadGroup.add(capBand);

    var capBrim = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.018, 0.12), matGuardBoot);
    capBrim.position.set(0, 0.07, 0.115);
    capBrim.rotation.x = 0.18;
    guardHeadGroup.add(capBrim);

    var capStar = new THREE.Mesh(new THREE.OctahedronGeometry(0.026, 0), matGuardGold);
    capStar.position.set(0, 0.135, 0.138);
    guardHeadGroup.add(capStar);
    securityGuardGroup.add(guardHeadGroup);

    // Left Arm Pivot (hierarchical so shoulder, arm & hand stay connected)
    var leftArmPivot = new THREE.Group();
    leftArmPivot.position.set(0.24, 1.27, 0.01);
    leftArmPivot.rotation.z = 0.14;
    var leftArm = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.048, 0.44, 10), matGuardNavy);
    leftArm.position.set(0, -0.21, 0);
    leftArmPivot.add(leftArm);
    var leftHand = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 10), matGuardSkin);
    leftHand.position.set(0, -0.43, 0);
    leftArmPivot.add(leftHand);
    securityGuardGroup.add(leftArmPivot);

    // Right Arm Pivot + Animated Baton (single connected rig anchored inside fist)
    var guardRightArmPivot = new THREE.Group();
    guardRightArmPivot.position.set(-0.24, 1.27, 0.01);

    var rightUpperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.048, 0.44, 10), matGuardNavy);
    rightUpperArm.position.set(0, -0.21, 0);
    guardRightArmPivot.add(rightUpperArm);

    var rightHand = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 10), matGuardSkin);
    rightHand.position.set(0, -0.43, 0);
    guardRightArmPivot.add(rightHand);

    // Security Baton: single rigid assembly pivoted right at the hand center (0, -0.43, 0)
    var guardBatonPivot = new THREE.Group();
    guardBatonPivot.position.set(0, -0.43, 0);

    var batonGroup = new THREE.Group();
    batonGroup.rotation.x = 0.45;
    var batonShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.023, 0.021, 0.32, 10), matGuardBoot);
    batonShaft.position.set(0, 0.14, 0);
    batonGroup.add(batonShaft);
    var batonTip = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.023, 0.14, 10), matBatonTip);
    batonTip.position.set(0, 0.37, 0);
    batonGroup.add(batonTip);
    guardBatonPivot.add(batonGroup);

    guardRightArmPivot.add(guardBatonPivot);
    securityGuardGroup.add(guardRightArmPivot);

    securityGuardGroup.visible = false;
    interiorCabinGroup.add(securityGuardGroup);

    // ==================================================================
    // 3. COCKPIT GROUP — Airbus A320 Glass Cockpit (z = +11.4 -> +16.8)
    //    Overhead Panel (Amber) + Central Pillar + FCU + 6 Screens + Throttle
    // ==================================================================
    // Cockpit Floor
    var ckFloor = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.1, 4.4), matCabinFloor);
    ckFloor.position.set(0, -0.60, 13.4);
    cockpitGroup.add(ckFloor);

    // Pilot Seats (Captain x=-0.78, First Officer x=+0.78, framing bottom corners of 72-deg wide-angle S15)
    function buildPilotSeat(xPos) {
      var ps = new THREE.Group();
      ps.position.set(xPos, -0.52, 12.60);

      var base = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.18, 0.56), matMetalDark);
      base.position.set(0, 0.28, 0.12);
      ps.add(base);

      var back = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.82, 0.14), matSeat);
      back.position.set(0, 0.68, -0.14);
      back.rotation.x = -0.10;
      ps.add(back);

      var head = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.20, 0.12), matMetalDark);
      head.position.set(0, 1.16, -0.18);
      ps.add(head);
      return ps;
    }
    cockpitGroup.add(buildPilotSeat(-0.78));
    cockpitGroup.add(buildPilotSeat(0.78));

    // Airbus Dark Slate Instrument Housing, Airtight Interior Shell & Curved Glare Shield
    var matDash = new THREE.MeshStandardMaterial({ color: 0x0f1826, metalness: 0.28, roughness: 0.58 });
    var matAirbusPanel = new THREE.MeshStandardMaterial({ color: 0x1e2c40, metalness: 0.25, roughness: 0.52 });
    var matMatteBlack = new THREE.MeshStandardMaterial({ color: 0x080d14, metalness: 0.2, roughness: 0.75 });
    var matCockpitShell = new THREE.MeshStandardMaterial({
      color: 0x131d2d,
      metalness: 0.18,
      roughness: 0.80,
      side: THREE.DoubleSide
    });

    // --- Curved Cockpit Inner Liner (hugs fuselage R(z) - 0.05 so NOTHING ever pokes outside!) ---
    var matCockpitLiner = new THREE.MeshStandardMaterial({
      color: 0x131d2d,
      metalness: 0.18,
      roughness: 0.80,
      side: THREE.BackSide
    });

    // 1. Curved barrel liner (z = 11.20 -> 14.20, R = 1.95)
    var innerBarrelGeo = new THREE.CylinderGeometry(1.95, 1.95, 3.00, 32, 1, true);
    innerBarrelGeo.rotateX(Math.PI / 2);
    var innerBarrel = new THREE.Mesh(innerBarrelGeo, matCockpitLiner);
    innerBarrel.position.z = 12.70;
    cockpitGroup.add(innerBarrel);

    // 2. Curved bay lower & roof liners (z = 14.20 -> 15.02, leaves exact 4-pane side windows open)
    var innerBayLowerGeo = new THREE.CylinderGeometry(1.95, 1.95, 0.84, 24, 1, true, -Math.PI * 0.58, Math.PI * 1.16);
    innerBayLowerGeo.rotateX(Math.PI / 2);
    var innerBayLower = new THREE.Mesh(innerBayLowerGeo, matCockpitLiner);
    innerBayLower.position.z = 14.61;
    cockpitGroup.add(innerBayLower);

    var innerBayRoofGeo = new THREE.CylinderGeometry(1.95, 1.95, 0.84, 18, 1, true, Math.PI * 0.68, Math.PI * 0.64);
    innerBayRoofGeo.rotateX(Math.PI / 2);
    var innerBayRoof = new THREE.Mesh(innerBayRoofGeo, matCockpitLiner);
    innerBayRoof.position.z = 14.61;
    cockpitGroup.add(innerBayRoof);

    // 3. Curved forward nose cheek & roof liners (z = 15.00 -> 16.42, R(z) - 0.05)
    var innerNoseLowerGeo = new THREE.LatheGeometry([
      new THREE.Vector2(1.95, 15.00),
      new THREE.Vector2(1.89, 15.35),
      new THREE.Vector2(1.71, 15.90),
      new THREE.Vector2(1.47, 16.42)
    ], 28, -Math.PI * 0.64, Math.PI * 1.28);
    innerNoseLowerGeo.rotateX(Math.PI / 2);
    cockpitGroup.add(new THREE.Mesh(innerNoseLowerGeo, matCockpitLiner));

    var innerNoseRoofGeo = new THREE.LatheGeometry([
      new THREE.Vector2(1.95, 15.00),
      new THREE.Vector2(1.89, 15.35),
      new THREE.Vector2(1.77, 15.72)
    ], 20, Math.PI * 0.60, Math.PI * 0.80);
    innerNoseRoofGeo.rotateX(Math.PI / 2);
    cockpitGroup.add(new THREE.Mesh(innerNoseRoofGeo, matCockpitLiner));

    // 4. Compact Side Consoles & Angled Window Sills (strictly inside R < 1.90)
    var sideConsoleGeo = new THREE.BoxGeometry(0.32, 0.80, 3.40);
    var sideConsoleL = new THREE.Mesh(sideConsoleGeo, matCockpitShell);
    sideConsoleL.position.set(-1.34, -0.18, 13.10);
    cockpitGroup.add(sideConsoleL);

    var sideConsoleR = new THREE.Mesh(sideConsoleGeo, matCockpitShell);
    sideConsoleR.position.set(1.34, -0.18, 13.10);
    cockpitGroup.add(sideConsoleR);

    var sillGeo = new THREE.BoxGeometry(0.28, 0.14, 0.82);
    var sillL = new THREE.Mesh(sillGeo, matMatteBlack);
    sillL.position.set(-1.26, 0.64, 15.00);
    sillL.rotation.y = 0.68;
    cockpitGroup.add(sillL);

    var sillR = new THREE.Mesh(sillGeo, matMatteBlack);
    sillR.position.set(1.26, 0.64, 15.00);
    sillR.rotation.y = -0.68;
    cockpitGroup.add(sillR);

    // Main Lower Instrument Bulkhead (strictly inside R(15.50) = 1.88)
    var mainPanel = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.78, 0.82), matDash);
    mainPanel.position.set(0, 0.16, 15.50);
    cockpitGroup.add(mainPanel);

    // Curved Glare Shield Brow
    var glareCenter = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.08, 0.78), matMatteBlack);
    glareCenter.position.set(0, 0.72, 15.42);
    cockpitGroup.add(glareCenter);

    var glareWingL = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.08, 0.68), matMatteBlack);
    glareWingL.position.set(-1.14, 0.70, 15.12);
    glareWingL.rotation.y = 0.56;
    cockpitGroup.add(glareWingL);

    var glareWingR = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.08, 0.68), matMatteBlack);
    glareWingR.position.set(1.14, 0.70, 15.12);
    glareWingR.rotation.y = -0.56;
    cockpitGroup.add(glareWingR);

    // --- FCU Strip (Illuminated Amber #FF9E2C: 240 / 057 / 05000 / 1013 + 3D Rotary Knobs) ---
    var fcuMat = new THREE.MeshBasicMaterial({ map: createFcuCanvas() });
    var fcuFace = new THREE.Mesh(new THREE.PlaneGeometry(2.38, 0.18), fcuMat);
    fcuFace.position.set(0, 0.575, 15.23);
    fcuFace.rotation.y = Math.PI;
    cockpitGroup.add(fcuFace);

    // 6 Raised 3D FCU Rotary Knobs (1 InstancedMesh)
    var knobGeo = new THREE.CylinderGeometry(0.024, 0.028, 0.052, 12);
    knobGeo.rotateX(Math.PI / 2);
    var fcuKnobXs = [-0.94, -0.52, -0.22, 0.22, 0.52, 0.94];
    var fcuKnobsInst = new THREE.InstancedMesh(knobGeo, matMetalBright, fcuKnobXs.length);
    var kDummy = new THREE.Object3D();
    for (var ki = 0; ki < fcuKnobXs.length; ki++) {
      kDummy.position.set(fcuKnobXs[ki], 0.525, 15.20);
      kDummy.rotation.set(0, 0, 0);
      kDummy.scale.set(1, 1, 1);
      kDummy.updateMatrix();
      fcuKnobsInst.setMatrixAt(ki, kDummy.matrix);
    }
    fcuKnobsInst.instanceMatrix.needsUpdate = true;
    cockpitGroup.add(fcuKnobsInst);

    // --- 6 Glass Cockpit Main Instrument Displays + Standby ISIS ---
    var pfdData = createPfdCanvas();
    var pfdMat = new THREE.MeshBasicMaterial({ map: pfdData.texture });
    var ndMat = new THREE.MeshBasicMaterial({ map: createNdCanvas() });
    var ecamUpperMat = new THREE.MeshBasicMaterial({ map: createEcamUpperCanvas() });
    var ecamLowerMat = new THREE.MeshBasicMaterial({ map: createEcamLowerCanvas() });

    var sqScreenGeo = new THREE.PlaneGeometry(0.36, 0.34);
    var ecamGeo = new THREE.PlaneGeometry(0.32, 0.27);

    function addDisplay(geo, mat, x, y, z) {
      var m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      m.rotation.y = Math.PI;
      m.rotation.x = 0.14;
      cockpitGroup.add(m);
      return m;
    }

    // 1. Captain PFD (leftmost) & 2. Captain ND
    addDisplay(sqScreenGeo, pfdMat, -0.96, 0.30, 15.32);
    addDisplay(sqScreenGeo, ndMat, -0.54, 0.30, 15.32);
    // 3. Upper ECAM (E/WD) & 4. Lower ECAM (SD)
    addDisplay(ecamGeo, ecamUpperMat, 0.0, 0.34, 15.32);
    addDisplay(ecamGeo, ecamLowerMat, 0.0, 0.04, 15.27);
    // 5. First Officer ND & 6. First Officer PFD (rightmost)
    addDisplay(sqScreenGeo, ndMat, 0.54, 0.30, 15.32);
    addDisplay(sqScreenGeo, pfdMat, 0.96, 0.30, 15.32);
    // Standby ISIS Attitude Indicator (compact square between Captain ND & ECAM)
    addDisplay(new THREE.PlaneGeometry(0.14, 0.14), pfdMat, -0.26, 0.35, 15.32);

    // --- Center Pedestal & Airbus Throttle Quadrant ---
    var pedestal = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.56, 1.75), matAirbusPanel);
    pedestal.position.set(0, -0.26, 14.55);
    cockpitGroup.add(pedestal);

    // Throttle Quadrant Raised Housing with Amber Detent Arc
    var quadBox = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.48), matMatteBlack);
    quadBox.position.set(0, 0.06, 14.52);
    cockpitGroup.add(quadBox);

    var detentStripe = new THREE.Mesh(
      new THREE.BoxGeometry(0.33, 0.015, 0.34),
      new THREE.MeshBasicMaterial({ color: 0xff9e2c })
    );
    detentStripe.position.set(0, 0.145, 14.52);
    cockpitGroup.add(detentStripe);

    // Twin Airbus Thrust Levers (CL / FLX / TOGA)
    for (var th = -1; th <= 1; th += 2) {
      var lever = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.30, 0.045), matMetalBright);
      lever.position.set(th * 0.075, 0.20, 14.50);
      lever.rotation.x = 0.22;
      cockpitGroup.add(lever);

      var grip = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.052, 0.082), matMatteBlack);
      grip.position.set(th * 0.075, 0.34, 14.55);
      cockpitGroup.add(grip);
    }

    // --- Overhead Panel (Compact Angled Top Brow strictly inside R < 1.95) ---
    var overheadGroup = new THREE.Group();
    overheadGroup.name = 'overheadPanel';
    overheadGroup.position.set(0, 1.46, 14.55);
    overheadGroup.rotation.x = 0.48;

    var ovhHousing = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.60, 0.09), matAirbusPanel);
    overheadGroup.add(ovhHousing);

    var ovhFace = new THREE.Mesh(
      new THREE.PlaneGeometry(1.68, 0.54),
      new THREE.MeshBasicMaterial({ map: createOverheadPanelCanvas() })
    );
    ovhFace.position.z = -0.048;
    ovhFace.rotation.y = Math.PI;
    overheadGroup.add(ovhFace);

    // 16 Raised 3D Overhead Switches / Knobs (1 InstancedMesh)
    var ovhKnobGeo = new THREE.CylinderGeometry(0.018, 0.022, 0.034, 8);
    ovhKnobGeo.rotateX(Math.PI / 2);
    var ovhKnobsInst = new THREE.InstancedMesh(ovhKnobGeo, matMetalBright, 16);
    var oIdx = 0;
    for (var rowO = 0; rowO < 2; rowO++) {
      for (var colO = 0; colO < 8; colO++) {
        kDummy.position.set(-0.70 + colO * 0.20, 0.10 - rowO * 0.24, -0.065);
        kDummy.rotation.set(0, 0, 0);
        kDummy.scale.set(1, 1, 1);
        kDummy.updateMatrix();
        ovhKnobsInst.setMatrixAt(oIdx++, kDummy.matrix);
      }
    }
    ovhKnobsInst.instanceMatrix.needsUpdate = true;
    overheadGroup.add(ovhKnobsInst);
    cockpitGroup.add(overheadGroup);

    // --- 4-Pane Arched Panoramic Windshield Frame (strictly inside fuselage R(z)) ---
    var centerPillar = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.96, 0.09), matMatteBlack);
    centerPillar.position.set(0, 1.12, 15.64);
    centerPillar.rotation.x = -0.32;
    cockpitGroup.add(centerPillar);

    var upperBrow = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.08, 0.14), matMatteBlack);
    upperBrow.position.set(0, 1.48, 15.32);
    cockpitGroup.add(upperBrow);

    var sideBrowGeo = new THREE.BoxGeometry(0.56, 0.08, 0.11);
    var leftBrow = new THREE.Mesh(sideBrowGeo, matMatteBlack);
    leftBrow.position.set(-1.04, 1.38, 14.94);
    leftBrow.rotation.y = 0.72;
    leftBrow.rotation.z = 0.08;
    cockpitGroup.add(leftBrow);

    var rightBrow = new THREE.Mesh(sideBrowGeo, matMatteBlack);
    rightBrow.position.set(1.04, 1.38, 14.94);
    rightBrow.rotation.y = -0.72;
    rightBrow.rotation.z = -0.08;
    cockpitGroup.add(rightBrow);

    var sidePostGeo = new THREE.BoxGeometry(0.065, 0.94, 0.10);
    var leftPillar = new THREE.Mesh(sidePostGeo, matMatteBlack);
    leftPillar.position.set(-0.92, 1.10, 15.30);
    leftPillar.rotation.x = -0.24;
    leftPillar.rotation.z = -0.08;
    cockpitGroup.add(leftPillar);

    var rightPillar = new THREE.Mesh(sidePostGeo, matMatteBlack);
    rightPillar.position.set(0.92, 1.10, 15.30);
    rightPillar.rotation.x = -0.24;
    rightPillar.rotation.z = 0.08;
    cockpitGroup.add(rightPillar);

    var outerPostGeo = new THREE.BoxGeometry(0.11, 0.84, 0.14);
    var outerLeftPillar = new THREE.Mesh(outerPostGeo, matMatteBlack);
    outerLeftPillar.position.set(-1.28, 1.02, 14.72);
    outerLeftPillar.rotation.z = -0.06;
    cockpitGroup.add(outerLeftPillar);

    var outerRightPillar = new THREE.Mesh(outerPostGeo, matMatteBlack);
    outerRightPillar.position.set(1.28, 1.02, 14.72);
    outerRightPillar.rotation.z = 0.06;
    cockpitGroup.add(outerRightPillar);

    var windshieldGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(1.78, 0.84),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.04,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    windshieldGlass.position.set(0, 1.08, 15.56);
    windshieldGlass.rotation.x = -0.32;
    cockpitGroup.add(windshieldGlass);

    // Cockpit HUD Glass (Slide 12 only; hidden on Slide 15 so windshield quiz is crisp)
    var hudTex = createHudCanvas();
    var hudMat = new THREE.MeshBasicMaterial({
      map: hudTex,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    var cockpitHudGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.72), hudMat);
    cockpitHudGlass.position.set(0, 0.98, 15.18);
    cockpitHudGlass.rotation.y = Math.PI;
    cockpitGroup.add(cockpitHudGlass);

    // ==================================================================
    // 4. INTERIOR LIGHTS (Active only when inside cabin/cockpit)
    // ==================================================================
    var cabinLight1 = new THREE.PointLight(0xdbeafe, 0.0, 14, 1.5);
    cabinLight1.position.set(0, 1.45, -1.5);
    interiorCabinGroup.add(cabinLight1);

    var cabinLight2 = new THREE.PointLight(0xdbeafe, 0.0, 14, 1.5);
    cabinLight2.position.set(0, 1.45, 6.2);
    interiorCabinGroup.add(cabinLight2);

    var cockpitLight = new THREE.PointLight(0x38bdf8, 0.0, 8, 1.6);
    cockpitLight.position.set(0, 1.35, 13.8);
    cockpitGroup.add(cockpitLight);

    // ==================================================================
    // 5. STATE & RUNTIME METHODS
    // ==================================================================
    var state = {
      noiseWaveIntensity: 0,
      pfdTimer: 0,
      pfdRollOffset: 0,
      pfdPitchOffset: 0,
      flightSway: 1.0,
      targetPitch: 0,
      targetRoll: 0
    };

    function setCutaway(amount) {
      // amount: 0 = solid exterior, 1 = cutaway (opacity 0.14)
      var op = 1.0 - amount * 0.86;
      matMidShell.opacity = op;
      matMidShell.depthWrite = op > 0.92;
      fuselageCutawayRibs.visible = amount > 0.05;
      matInsulation.opacity = 0.15 + amount * 0.68;
    }

    function setNoiseWaves(intensity) {
      state.noiseWaveIntensity = intensity;
      for (var i = 0; i < noiseWaveRings.length; i++) {
        noiseWaveRings[i].visible = intensity > 0.02;
      }
    }

    function setCockpitDoor(openAmount) {
      cockpitDoor.position.x = openAmount * 0.95;
    }

    function setHudOpacity(opacity) {
      hudMat.opacity = opacity;
      cockpitHudGlass.visible = opacity > 0.01;
    }

    function setLandingGear(deployedAmount) {
      landingGearGroup.visible = deployedAmount > 0.02;
      landingGearGroup.position.y = (1 - deployedAmount) * 1.65;
    }

    function setInteriorLighting(intensity, ledHex) {
      cabinLight1.intensity = intensity * 1.15;
      cabinLight2.intensity = intensity * 1.15;
      cockpitLight.intensity = intensity * 0.9;
      if (ledHex !== undefined) {
        cabinLedMaterial.color.setHex(ledHex);
      }
    }

    function setSecurityGuardVisible(visible) {
      securityGuardGroup.visible = !!visible;
    }

    function update(dt, elapsed, opts) {
      var reducedMotion = opts && opts.reducedMotion;
      var throttled = opts && opts.throttled;

      // Spin turbofan blades smoothly
      var fanSpeed = throttled ? 2.5 : (state.flightSway > 0.05 ? 14.0 : 1.8);
      for (var f = 0; f < fanBlades.length; f++) {
        fanBlades[f].rotation.z += dt * fanSpeed * (f === 0 ? 1 : -1);
      }

      // Navigation strobe blink
      var strobePulse = (elapsed % 1.4) < 0.12 ? 1.0 : 0.18;
      strobeLeft.scale.setScalar(strobePulse);
      strobeRight.scale.setScalar(strobePulse);

      // Animate acoustic noise wave rings when visible
      if (state.noiseWaveIntensity > 0.02) {
        for (var i = 0; i < noiseWaveRings.length; i++) {
          var ring = noiseWaveRings[i];
          var prog = (elapsed * 0.75 + ring.userData.phase) % 1.0;
          var sc = 0.85 + prog * 1.15;
          ring.scale.set(sc, sc, 1);
          ring.position.z = ring.userData.baseZ - prog * 1.6;
          ring.material.opacity = state.noiseWaveIntensity * Math.sin(prog * Math.PI) * 0.72;
        }
      }

      // Subtle flight motion (pitch/roll sway), disabled when grounded on Slide 15
      var swayAmt = reducedMotion ? 0 : state.flightSway;
      var idleRoll = Math.sin(elapsed * 0.55) * 0.025 * swayAmt;
      var idlePitch = Math.cos(elapsed * 0.42) * 0.014 * swayAmt;
      aircraftGroup.rotation.z = state.targetRoll + idleRoll;
      aircraftGroup.rotation.x = state.targetPitch + idlePitch;
      aircraftGroup.position.y = Math.sin(elapsed * 0.65) * 0.12 * swayAmt;

      // Animate Slide 09 Aviation Security Guard waving baton smoothly
      if (securityGuardGroup.visible) {
        var wave = reducedMotion ? 0 : Math.sin(elapsed * 4.5);
        var waveCos = reducedMotion ? 0 : Math.cos(elapsed * 4.5);
        guardRightArmPivot.rotation.x = -1.15 + waveCos * 0.18;
        guardRightArmPivot.rotation.z = -0.22 + wave * 0.52;
        guardBatonPivot.rotation.z = reducedMotion ? 0 : Math.sin(elapsed * 4.5 - 0.55) * 0.35;
        guardHeadGroup.rotation.y = reducedMotion ? 0 : Math.sin(elapsed * 2.25) * 0.08;
      }

      // Update PFD artificial horizon canvas (~15fps when active in cockpit)
      if (!throttled && opts && opts.updatePfd) {
        state.pfdTimer += dt;
        if (state.pfdTimer > 0.065) {
          state.pfdTimer = 0;
          pfdData.draw(
            -(aircraftGroup.rotation.x) + state.pfdPitchOffset,
            aircraftGroup.rotation.z + state.pfdRollOffset,
            elapsed
          );
        }
      }
    }

    return {
      group: aircraftGroup,
      exteriorGroup: exteriorGroup,
      interiorCabinGroup: interiorCabinGroup,
      cockpitGroup: cockpitGroup,
      state: state,
      refs: {
        fuselageMidShell: fuselageMidShell,
        matMidShell: matMidShell,
        fuselageCutawayRibs: fuselageCutawayRibs,
        fanBlades: fanBlades,
        noiseWaveRings: noiseWaveRings,
        landingGearGroup: landingGearGroup,
        cockpitDoor: cockpitDoor,
        cockpitHudGlass: cockpitHudGlass,
        pfdData: pfdData,
        cabinLedMaterial: cabinLedMaterial
      },
      setCutaway: setCutaway,
      setNoiseWaves: setNoiseWaves,
      setCockpitDoor: setCockpitDoor,
      setHudOpacity: setHudOpacity,
      setLandingGear: setLandingGear,
      setInteriorLighting: setInteriorLighting,
      setSecurityGuardVisible: setSecurityGuardVisible,
      update: update
    };
  };
})();
