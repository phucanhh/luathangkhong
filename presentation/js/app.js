/* ==========================================================================
   Main Deck Controller — 15 Slides, Spatial Open-Center Zones,
   3 Presenters, 3D Camera Sync, Theme Toggle (T), 3D Inspect (H),
   Fullscreen (F), Settings Modal (R), Cockpit Quiz & Slot Machine (Slide 15).
   ========================================================================== */

(function (global) {
  'use strict';

  var AeroDeck = (global.AeroDeck = global.AeroDeck || {});
  var STORAGE_THEME_KEY = 'aerodeck_theme_v1';

  /* ---- 15-Slide Spatial Zone Map (Synced 1:1 with builder-3d camera-rig) ---- */
  var SLIDE_ZONES = {
    1: 'bottom-left',
    2: 'left',
    3: 'split-wings',
    4: 'left',
    5: 'top-bottom',
    6: 'right',
    7: 'split-wings',
    8: 'left',
    9: 'split-wings',
    10: 'split-wings',
    11: 'right',
    12: 'left',
    13: 'right',
    14: 'top-bottom',
    15: 'cockpit-quiz'
  };

  /* ---- Crisp Inline SVG Icon Library (No Emoji) ---- */
  var ICONS = {
    plane:
      '<svg class="block-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>',
    sound:
      '<svg class="block-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
    shield:
      '<svg class="block-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    scale:
      '<svg class="block-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>',
    book:
      '<svg class="block-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    gear:
      '<svg class="block-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    leaf:
      '<svg class="block-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    lock:
      '<svg class="block-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    clock:
      '<svg class="block-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    court:
      '<svg class="block-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18"/><path d="M5 21V10"/><path d="M9 21V10"/><path d="M15 21V10"/><path d="M19 21V10"/><path d="M2 10h20"/><path d="M12 3 2 8v2h20V8l-10-5Z"/></svg>'
  };

  var appState = {
    currentIndex: 0,
    hideCard: false,
    theme: 'dark',
    transitionToken: 0,
    mountTimer: null
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatRichText(str) {
    return escapeHtml(str).replace(/\*\*(.+?)\*\*/g, '<strong class="penalty-num">$1</strong>');
  }

  function renderCaseImage(slide) {
    if (!slide || !slide.image) return '';
    return (
      '<figure class="case-media">' +
        '<img class="case-media-img" src="' + escapeHtml(slide.image) + '" alt="' + escapeHtml(slide.imageCaption || slide.title) + '">' +
        (slide.imageCaption ? '<figcaption class="case-media-cap">' + escapeHtml(slide.imageCaption) + '</figcaption>' : '') +
      '</figure>'
    );
  }

  function getIcon(name) {
    return ICONS[name] || ICONS.plane;
  }

  function getAccentClass(accent) {
    if (accent === 'amber') return ' content-block--amber';
    if (accent === 'red') return ' content-block--red';
    if (accent === 'green') return ' content-block--green';
    return ' content-block--cyan';
  }

  function getStatAccentClass(accent) {
    if (accent === 'amber') return ' stat-value--amber';
    if (accent === 'red') return ' stat-value--red';
    if (accent === 'green') return ' stat-value--green';
    return '';
  }

  function renderBlock(block) {
    var accentCls = getAccentClass(block.accent);
    var headerHtml =
      '<div class="block-header">' +
        (block.label ? '<span class="block-label">' + escapeHtml(block.label) + '</span>' : '<span></span>') +
        getIcon(block.icon) +
      '</div>';

    var bodyHtml = '';
    if (Array.isArray(block.items) && block.items.length > 0) {
      bodyHtml =
        '<ul class="bullet-list">' +
        block.items
          .map(function (item) {
            return (
              '<li class="bullet-item">' +
                '<span class="bullet-marker" aria-hidden="true"></span>' +
                '<span>' + formatRichText(item) + '</span>' +
              '</li>'
            );
          })
          .join('') +
        '</ul>';
    } else if (block.text) {
      bodyHtml = '<p class="block-body">' + formatRichText(block.text) + '</p>';
    }

    return (
      '<article class="content-block' + accentCls + '">' +
        headerHtml +
        (block.heading ? '<h3 class="block-title">' + escapeHtml(block.heading) + '</h3>' : '') +
        bodyHtml +
      '</article>'
    );
  }

  function renderCitation(citation, compact) {
    if (!citation) return '';
    var cls = compact ? 'zone-citation-bar' : 'slide-citation';
    return (
      '<div class="' + cls + '">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>' +
        '<span>' + escapeHtml(citation) + '</span>' +
      '</div>'
    );
  }

  function renderSlideInner(slide, zone) {
    var presenters = AeroDeck.PRESENTERS || [];

    /* ---- Zone: bottom-left (Slide 01 Cover) ---- */
    if (slide.layout === 'hero-cover') {
      var chipsHtml = presenters
        .map(function (p) {
          var roleLabel = p.role ? '<strong>' + escapeHtml(p.role) + '</strong> · ' : '';
          return (
            '<div class="presenter-chip">' +
              '<span class="presenter-chip-dot" style="background:' + escapeHtml(p.color) + '"></span>' +
              '<span>' + roleLabel + escapeHtml(p.fullName) + '</span>' +
              '<span class="presenter-chip-id">' + escapeHtml(p.id) + '</span>' +
            '</div>'
          );
        })
        .join('');

      return (
        '<div class="layout-hero">' +
          '<div class="hero-kicker">Môn Luật Hàng không · Đại học Bách khoa Hà Nội (HUST)</div>' +
          '<h1 class="hero-title">' + escapeHtml(slide.title) + '</h1>' +
          '<p class="hero-subtitle">' + formatRichText(slide.subtitle) + '</p>' +
          '<div class="hero-presenters">' + chipsHtml + '</div>' +
          renderCitation(slide.citation, false) +
        '</div>'
      );
    }

    /* ---- Zone: split-wings (S03, S07, S09, S10 — Center 100% Open) ---- */
    if (zone === 'split-wings') {
      var blocks = slide.blocks || [];
      var leftBlocks = [];
      var rightBlocks = [];
      var bottomBlock = null;

      if (blocks.length === 4) {
        leftBlocks = blocks.slice(0, 2);
        rightBlocks = blocks.slice(2, 4);
      } else if (blocks.length === 3) {
        leftBlocks = [blocks[0]];
        rightBlocks = [blocks[1]];
        bottomBlock = blocks[2];
      } else {
        leftBlocks = blocks.slice(0, 1);
        rightBlocks = blocks.slice(1);
      }

      return (
        '<div class="split-wings-shell">' +
          '<div class="zone-panel zone-header-bar">' +
            '<h1 class="slide-title">' + escapeHtml(slide.title) + '</h1>' +
            (slide.subtitle ? '<p class="slide-subtitle">' + formatRichText(slide.subtitle) + '</p>' : '') +
          '</div>' +
          '<div class="split-wings-middle">' +
            '<div class="wing-col">' + leftBlocks.map(renderBlock).join('') + '</div>' +
            '<div class="wing-col">' + rightBlocks.map(renderBlock).join('') + '</div>' +
          '</div>' +
          (bottomBlock ? '<div class="wing-bottom-strip">' + renderBlock(bottomBlock) + '</div>' : '') +
          renderCitation(slide.citation, true) +
        '</div>'
      );
    }

    /* ---- Zone: top-bottom (S05, S14 — Middle Aircraft Band 100% Open) ---- */
    if (zone === 'top-bottom') {
      var tbBlocks = slide.blocks || [];
      var gridCls = tbBlocks.length >= 4 ? 'grid-4' : 'grid-3';
      return (
        '<div class="top-bottom-shell">' +
          '<div class="zone-panel zone-header-bar">' +
            '<h1 class="slide-title">' + escapeHtml(slide.title) + '</h1>' +
            (slide.subtitle ? '<p class="slide-subtitle">' + formatRichText(slide.subtitle) + '</p>' : '') +
          '</div>' +
          '<div class="top-bottom-deck">' +
            '<div class="' + gridCls + '">' + tbBlocks.map(renderBlock).join('') + '</div>' +
            renderCitation(slide.citation, true) +
          '</div>' +
        '</div>'
      );
    }

    /* ---- Zones: left / right (S02, S04, S06, S08, S11, S12, S13) ---- */
    var header =
      '<h1 class="slide-title">' + escapeHtml(slide.title) + '</h1>' +
      (slide.subtitle ? '<p class="slide-subtitle">' + formatRichText(slide.subtitle) + '</p>' : '');

    if (slide.layout === 'big-stat') {
      var stats = Array.isArray(slide.heroStat) ? slide.heroStat : [];
      var statHtml = stats
        .map(function (st) {
          return (
            '<div class="stat-panel">' +
              '<div class="stat-value' + getStatAccentClass(st.accent) + '">' +
                escapeHtml(st.value) +
                (st.unit ? '<span class="stat-unit">' + escapeHtml(st.unit) + '</span>' : '') +
              '</div>' +
              '<div class="stat-label">' + escapeHtml(st.label) + '</div>' +
            '</div>'
          );
        })
        .join('');

      var listHtml = (slide.blocks || [])
        .map(function (b) {
          return (
            '<li class="bullet-item">' +
              '<span class="bullet-marker" aria-hidden="true"></span>' +
              '<span><strong>' + escapeHtml(b.heading) + ':</strong> ' + escapeHtml(b.text) + '</span>' +
            '</li>'
          );
        })
        .join('');

      return (
        header +
        '<div class="stat-row-compact">' + statHtml + '</div>' +
        '<ul class="bullet-list">' + listHtml + '</ul>' +
        renderCitation(slide.citation, false)
      );
    }

    if (slide.layout === 'stat-table') {
      var t = slide.table || { headers: [], rows: [] };
      var headHtml =
        '<tr>' +
        t.headers.map(function (h) { return '<th>' + escapeHtml(h) + '</th>'; }).join('') +
        '</tr>';
      var rowsHtml = t.rows
        .map(function (row, rIdx) {
          var hl = rIdx === 1 ? ' class="is-highlight"' : '';
          return (
            '<tr' + hl + '>' +
            row.map(function (cell) { return '<td>' + escapeHtml(cell) + '</td>'; }).join('') +
            '</tr>'
          );
        })
        .join('');

      return (
        header +
        '<table class="data-table"><thead>' + headHtml + '</thead><tbody>' + rowsHtml + '</tbody></table>' +
        '<div class="grid-2">' + (slide.blocks || []).map(renderBlock).join('') + '</div>' +
        renderCitation(slide.citation, false)
      );
    }

    // Side panel: use horizontal grids for S06, S11 (grid-2) and S12 (grid-3) for zero vertical scroll!
    var containerCls =
      slide.id === 12
        ? 'grid-3'
        : slide.id === 6 || slide.id === 11
          ? 'grid-2'
          : 'stack-col';
    return (
      header +
      renderCaseImage(slide) +
      '<div class="' + containerCls + '">' + (slide.blocks || []).map(renderBlock).join('') + '</div>' +
      renderCitation(slide.citation, false)
    );
  }

  /* ---- HUD & Segmented Progress Bar ---- */
  function buildProgressBar() {
    var container = document.getElementById('progress-segments');
    if (!container) return;

    var presenters = AeroDeck.PRESENTERS || [];
    var groups = presenters.map(function (p) {
      return {
        label: (p.shortRole || p.role) + ' · ' + p.fullName,
        start: p.slideRange[0],
        end: p.slideRange[1],
        color: p.color
      };
    });
    groups.push({
      label: 'Tổ bay · Mini-game',
      start: 15,
      end: 15,
      color: '#F59E0B'
    });

    container.innerHTML = groups
      .map(function (g, gIdx) {
        var dots = [];
        for (var s = g.start; s <= g.end; s++) {
          dots.push(
            '<button class="progress-dot" type="button" data-slide="' +
              s +
              '" style="--seg-color:' +
              g.color +
              '" title="Chuyển tới Slide ' +
              String(s).padStart(2, '0') +
              '" aria-label="Slide ' +
              s +
              '"></button>'
          );
        }
        return (
          '<div class="progress-group" data-group="' + gIdx + '">' +
            '<div class="progress-group-label">' + escapeHtml(g.label) + '</div>' +
            '<div class="progress-dots">' + dots.join('') + '</div>' +
          '</div>'
        );
      })
      .join('');

    container.addEventListener('click', function (e) {
      var btn = e.target.closest('.progress-dot');
      if (!btn) return;
      var slideNum = Number(btn.getAttribute('data-slide'));
      if (slideNum >= 1) goToSlide(slideNum - 1);
    });
  }

  function updateHud(slide, idx, total) {
    var presenters = AeroDeck.PRESENTERS || [];
    var presenter = slide.presenterIndex >= 0 ? presenters[slide.presenterIndex] : null;

    var counterEl = document.getElementById('hud-counter');
    if (counterEl) {
      counterEl.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');
    }

    var camEl = document.getElementById('hud-camera-label');
    if (camEl) {
      camEl.textContent = slide.id === 15 ? 'Khoang lái · Pilot POV Quiz' : (slide.cameraLabel || '');
    }

    var badgeEl = document.getElementById('hud-presenter-badge');
    var nameEl = document.getElementById('hud-presenter-name');
    if (badgeEl && nameEl) {
      var dot = badgeEl.querySelector('.presenter-dot');
      if (presenter) {
        nameEl.textContent = presenter.role + ' · ' + presenter.fullName;
        if (dot) dot.style.background = presenter.color;
      } else {
        nameEl.textContent = 'Tổ bay · Cơ trưởng & 2 Cơ phó';
        if (dot) dot.style.background = '#F59E0B';
      }
    }

    var slideNum = idx + 1;
    document.querySelectorAll('.progress-dot').forEach(function (dot) {
      var s = Number(dot.getAttribute('data-slide'));
      dot.classList.toggle('is-active', s === slideNum);
      dot.classList.toggle('is-done', s < slideNum);
    });
    document.querySelectorAll('.progress-group').forEach(function (grp) {
      var hasActive = Boolean(grp.querySelector('.progress-dot.is-active'));
      grp.classList.toggle('is-current', hasActive);
    });

    var prevBtn = document.getElementById('btn-prev');
    var nextBtn = document.getElementById('btn-next');
    if (prevBtn) prevBtn.disabled = idx === 0;
    if (nextBtn) nextBtn.disabled = idx >= total - 1;
  }

  /* ---- 3-Second One-Shot Aviation Audio Simulation (Slide 02 & Slide 04) ---- */
  var audioSim = {
    ctx: null,
    activeNodes: [],
    timer: null,
    playedSlides: {},
    isPlaying: false,
    activeSlideId: null
  };

  function stopAudioSimulation() {
    if (audioSim.timer) {
      clearTimeout(audioSim.timer);
      audioSim.timer = null;
    }
    while (audioSim.activeNodes.length) {
      var node = audioSim.activeNodes.pop();
      try {
        if (typeof node.stop === 'function') node.stop();
        if (typeof node.disconnect === 'function') node.disconnect();
      } catch (_) {}
    }
    audioSim.isPlaying = false;
    audioSim.activeSlideId = null;
    var badge = document.getElementById('audio-sim-badge');
    if (badge) badge.hidden = true;
  }

  function triggerSlideAudioSimulation(slideId) {
    stopAudioSimulation();
    if (slideId !== 2 && slideId !== 4) return;
    if (audioSim.playedSlides[slideId]) return;
    if (AeroDeck.SlotMachine && typeof AeroDeck.SlotMachine.isMuted === 'function' && AeroDeck.SlotMachine.isMuted()) {
      return;
    }

    audioSim.playedSlides[slideId] = true;
    audioSim.isPlaying = true;
    audioSim.activeSlideId = slideId;

    var badge = document.getElementById('audio-sim-badge');
    var badgeText = document.getElementById('audio-sim-text');
    if (badge && badgeText) {
      badgeText.textContent =
        slideId === 2
          ? 'Đang mô phỏng âm thanh cất cánh / bay qua (3s)...'
          : 'Đang mô phỏng tiếng ồn động cơ Turbofan (3s)...';
      badge.hidden = false;
    }

    var Ctx = global.AudioContext || global.webkitAudioContext;
    if (Ctx) {
      try {
        if (!audioSim.ctx) audioSim.ctx = new Ctx();
        var ctx = audioSim.ctx;
        if (ctx.state === 'suspended') {
          ctx.resume().catch(function () {});
        }
        var dur = 3.0;
        var now = ctx.currentTime;

        // Generate 3-second noise buffer (non-looping)
        var bufLen = Math.floor(ctx.sampleRate * dur);
        var noiseBuf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
        var ch = noiseBuf.getChannelData(0);
        var lastOut = 0;
        for (var i = 0; i < bufLen; i++) {
          var white = Math.random() * 2 - 1;
          ch[i] = (lastOut + 0.04 * white) / 1.04;
          lastOut = ch[i];
          ch[i] *= 2.4;
        }

        var noiseSrc = ctx.createBufferSource();
        noiseSrc.buffer = noiseBuf;
        noiseSrc.loop = false;

        var masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(0.001, now);
        masterGain.gain.linearRampToValueAtTime(slideId === 2 ? 0.24 : 0.18, now + 0.65);
        masterGain.gain.setValueAtTime(slideId === 2 ? 0.22 : 0.17, now + 2.1);
        masterGain.gain.exponentialRampToValueAtTime(0.001, now + dur);

        if (slideId === 2) {
          // Slide 02: Jet Flyover Doppler Roar (3.0s)
          var bp = ctx.createBiquadFilter();
          bp.type = 'bandpass';
          bp.Q.setValueAtTime(1.1, now);
          bp.frequency.setValueAtTime(190, now);
          bp.frequency.exponentialRampToValueAtTime(660, now + 1.15);
          bp.frequency.exponentialRampToValueAtTime(135, now + dur);

          var lp = ctx.createBiquadFilter();
          lp.type = 'lowpass';
          lp.frequency.setValueAtTime(1100, now);
          lp.frequency.exponentialRampToValueAtTime(380, now + dur);

          var rumble = ctx.createOscillator();
          rumble.type = 'sawtooth';
          rumble.frequency.setValueAtTime(74, now);
          rumble.frequency.exponentialRampToValueAtTime(46, now + dur);
          var rumbleGain = ctx.createGain();
          rumbleGain.gain.setValueAtTime(0.14, now);

          noiseSrc.connect(bp);
          bp.connect(lp);
          lp.connect(masterGain);
          rumble.connect(rumbleGain);
          rumbleGain.connect(lp);
          masterGain.connect(ctx.destination);

          noiseSrc.start(now);
          noiseSrc.stop(now + dur);
          rumble.start(now);
          rumble.stop(now + dur);
          audioSim.activeNodes.push(noiseSrc, rumble, bp, lp, rumbleGain, masterGain);
        } else {
          // Slide 04: High-Bypass Turbofan Blade Pass + Intake Whine (3.0s)
          var fanFilter = ctx.createBiquadFilter();
          fanFilter.type = 'bandpass';
          fanFilter.frequency.setValueAtTime(340, now);
          fanFilter.Q.setValueAtTime(1.6, now);

          var bladeOsc = ctx.createOscillator();
          bladeOsc.type = 'triangle';
          bladeOsc.frequency.setValueAtTime(145, now);
          bladeOsc.frequency.linearRampToValueAtTime(168, now + 1.5);
          bladeOsc.frequency.linearRampToValueAtTime(138, now + dur);

          var lfo = ctx.createOscillator();
          lfo.type = 'sine';
          lfo.frequency.setValueAtTime(22, now);
          var lfoDepth = ctx.createGain();
          lfoDepth.gain.setValueAtTime(0.08, now);

          var bladeGain = ctx.createGain();
          bladeGain.gain.setValueAtTime(0.22, now);

          var whine = ctx.createOscillator();
          whine.type = 'sine';
          whine.frequency.setValueAtTime(1120, now);
          whine.frequency.linearRampToValueAtTime(1240, now + 1.4);
          whine.frequency.linearRampToValueAtTime(980, now + dur);
          var whineGain = ctx.createGain();
          whineGain.gain.setValueAtTime(0.035, now);

          lfo.connect(lfoDepth);
          lfoDepth.connect(bladeGain.gain);
          bladeOsc.connect(bladeGain);
          bladeGain.connect(fanFilter);
          noiseSrc.connect(fanFilter);
          fanFilter.connect(masterGain);
          whine.connect(whineGain);
          whineGain.connect(masterGain);
          masterGain.connect(ctx.destination);

          noiseSrc.start(now);
          noiseSrc.stop(now + dur);
          bladeOsc.start(now);
          bladeOsc.stop(now + dur);
          lfo.start(now);
          lfo.stop(now + dur);
          whine.start(now);
          whine.stop(now + dur);
          audioSim.activeNodes.push(
            noiseSrc,
            bladeOsc,
            lfo,
            whine,
            fanFilter,
            lfoDepth,
            bladeGain,
            whineGain,
            masterGain
          );
        }
      } catch (_) {}
    }

    audioSim.timer = setTimeout(stopAudioSimulation, 3050);
  }

  /* ---- Slide Navigation & Spatial Continuity Animation ---- */
  function goToSlide(index, instant) {
    var slides = AeroDeck.SLIDES || [];
    if (slides.length === 0) return;

    var targetIdx = Math.max(0, Math.min(slides.length - 1, index));
    if (!instant && targetIdx === appState.currentIndex && document.querySelector('.slide-card')) {
      return;
    }

    appState.currentIndex = targetIdx;
    var token = ++appState.transitionToken;
    if (appState.mountTimer) {
      clearTimeout(appState.mountTimer);
      appState.mountTimer = null;
    }

    var slide = slides[targetIdx];
    var zone = SLIDE_ZONES[slide.id] || 'left';
    var stage = document.getElementById('slide-stage');
    if (!stage) return;

    triggerSlideAudioSimulation(slide.id);

    if (global.gsap) {
      global.gsap.killTweensOf(stage.querySelectorAll('.slide-card'));
    }

    if (AeroDeck.Scene3D && typeof AeroDeck.Scene3D.goToSlide === 'function') {
      AeroDeck.Scene3D.goToSlide(targetIdx + 1, Boolean(instant));
    }

    updateHud(slide, targetIdx, slides.length);

    function mountNewCard() {
      if (token !== appState.transitionToken) return;
      appState.mountTimer = null;

      document.body.setAttribute('data-zone', zone);
      stage.className = 'slide-stage zone-' + zone;

      var card = document.createElement('section');
      var isTransparent =
        zone === 'split-wings' || zone === 'top-bottom' || zone === 'cockpit-quiz';
      card.className =
        'slide-card slide-card--' +
        zone +
        (isTransparent ? ' slide-card--transparent' : '');
      card.setAttribute('data-slide-id', String(slide.id));
      card.setAttribute('data-zone', zone);

      if (slide.layout === 'slot-machine' && AeroDeck.SlotMachine) {
        stage.innerHTML = '';
        stage.appendChild(card);
        AeroDeck.SlotMachine.render(card);
      } else {
        card.innerHTML = renderSlideInner(slide, zone);
        stage.innerHTML = '';
        stage.appendChild(card);
      }

      if (!instant && global.gsap) {
        global.gsap.fromTo(
          card,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out' }
        );
      }
    }

    var oldCard = stage.querySelector('.slide-card');
    var oldOpacity = oldCard ? parseFloat(global.getComputedStyle(oldCard).opacity) : 0;
    if (!instant && oldCard && oldOpacity > 0.75 && global.gsap) {
      global.gsap.to(oldCard, {
        opacity: 0,
        y: -10,
        duration: 0.15,
        ease: 'power2.in',
        onComplete: function () {
          if (token !== appState.transitionToken) return;
          appState.mountTimer = setTimeout(mountNewCard, 70);
        }
      });
    } else {
      mountNewCard();
    }
  }

  /* ---- Theme Toggle (Phím T) ---- */
  function applyTheme(theme) {
    appState.theme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', appState.theme);
    try {
      global.localStorage.setItem(STORAGE_THEME_KEY, appState.theme);
    } catch (_) {}

    var labelEl = document.getElementById('hud-theme-label');
    if (labelEl) {
      labelEl.textContent = appState.theme === 'light' ? 'Tối (T)' : 'Sáng (T)';
    }
    var btn = document.getElementById('btn-toggle-theme');
    if (btn) btn.classList.toggle('is-active', appState.theme === 'light');

    if (AeroDeck.Scene3D && typeof AeroDeck.Scene3D.setTheme === 'function') {
      AeroDeck.Scene3D.setTheme(appState.theme);
    }
  }

  function toggleTheme() {
    applyTheme(appState.theme === 'dark' ? 'light' : 'dark');
  }

  /* ---- 3D Inspect Mode (Phím H) ---- */
  function toggleHideCard() {
    appState.hideCard = !appState.hideCard;
    document.body.classList.toggle('hide-card', appState.hideCard);
    var btn = document.getElementById('btn-toggle-3d');
    if (btn) btn.classList.toggle('is-active', appState.hideCard);
    if (AeroDeck.Scene3D && typeof AeroDeck.Scene3D.setOrbitEnabled === 'function') {
      AeroDeck.Scene3D.setOrbitEnabled(appState.hideCard);
    }
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(function () {});
    } else {
      document.exitFullscreen().catch(function () {});
    }
  }

  /* ---- Event Listeners & Keyboard Shortcuts ---- */
  function bindControls() {
    var btnPrev = document.getElementById('btn-prev');
    var btnNext = document.getElementById('btn-next');
    var btn3d = document.getElementById('btn-toggle-3d');
    var btnTheme = document.getElementById('btn-toggle-theme');
    var btnSettings = document.getElementById('btn-open-settings');
    var btnFs = document.getElementById('btn-fullscreen');

    if (btnPrev) btnPrev.addEventListener('click', function () { goToSlide(appState.currentIndex - 1); });
    if (btnNext) btnNext.addEventListener('click', function () { goToSlide(appState.currentIndex + 1); });
    if (btn3d) btn3d.addEventListener('click', toggleHideCard);
    if (btnTheme) btnTheme.addEventListener('click', toggleTheme);
    if (btnFs) btnFs.addEventListener('click', toggleFullscreen);
    if (btnSettings) {
      btnSettings.addEventListener('click', function () {
        if (AeroDeck.SlotMachine) AeroDeck.SlotMachine.openSettingsModal();
      });
    }

    document.addEventListener('keydown', function (e) {
      var tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (AeroDeck.SlotMachine && AeroDeck.SlotMachine.isModalOpen()) return;

      var slides = AeroDeck.SLIDES || [];
      var currentSlide = slides[appState.currentIndex];

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goToSlide(appState.currentIndex + 1);
      } else if (e.key === ' ') {
        if (currentSlide && currentSlide.layout === 'slot-machine') return;
        e.preventDefault();
        goToSlide(appState.currentIndex + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goToSlide(appState.currentIndex - 1);
      } else if (e.key === 'h' || e.key === 'H') {
        e.preventDefault();
        toggleHideCard();
      } else if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        toggleTheme();
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        if (AeroDeck.SlotMachine) AeroDeck.SlotMachine.openSettingsModal();
      } else if (e.key === 'Enter') {
        if (currentSlide && currentSlide.layout === 'slot-machine' && AeroDeck.SlotMachine) {
          e.preventDefault();
          AeroDeck.SlotMachine.spin();
        }
      }
    });
  }

  /* ---- Bootstrap ---- */
  function init() {
    var canvas = document.getElementById('bg-3d');
    if (AeroDeck.Scene3D && typeof AeroDeck.Scene3D.init === 'function' && canvas) {
      AeroDeck.Scene3D.init(canvas);
    }

    var savedTheme = 'dark';
    try {
      var t = global.localStorage.getItem(STORAGE_THEME_KEY);
      if (t === 'light' || t === 'dark') savedTheme = t;
    } catch (_) {}
    applyTheme(savedTheme);

    buildProgressBar();
    bindControls();
    goToSlide(0, true);
  }

  AeroDeck.App = {
    goToSlide: goToSlide,
    toggleTheme: toggleTheme,
    toggleHideCard: toggleHideCard,
    getState: function () { return appState; },
    getAudioSimState: function () {
      return {
        playedSlides: Object.keys(audioSim.playedSlides).map(Number),
        isPlaying: audioSim.isPlaying,
        activeSlideId: audioSim.activeSlideId
      };
    },
    SLIDE_ZONES: SLIDE_ZONES
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
