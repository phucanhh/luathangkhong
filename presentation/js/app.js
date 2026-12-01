/* ==========================================================================
   Main Deck Controller — 24 Slides (6 Chuyên đề), Spatial Open-Center Zones,
   3 Presenters, 3D Camera Sync, Theme Toggle (T), 3D Inspect (H),
   Fullscreen (F), Settings Modal (R), Cockpit Quiz & Slot Machine (Slide 24).
   ========================================================================== */

(function (global) {
  'use strict';

  var AeroDeck = (global.AeroDeck = global.AeroDeck || {});
  var STORAGE_THEME_KEY = 'aerodeck_theme_v1';

  /* ---- 24-Slide Spatial Zone Map (Synced 1:1 with camera-rig.js) ---- */
  var SLIDE_ZONES = {
    1: 'bottom-left',
    2: 'top-bottom',
    3: 'split-wings',
    4: 'left',
    5: 'right',
    6: 'top-bottom',
    7: 'left',
    8: 'right',
    9: 'left',
    10: 'left',
    11: 'right',
    12: 'left',
    13: 'right',
    14: 'split-wings',
    15: 'right',
    16: 'top-bottom',
    17: 'right',
    18: 'left',
    19: 'right',
    20: 'left',
    21: 'right',
    22: 'left',
    23: 'top-bottom',
    24: 'cockpit-quiz'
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
    return escapeHtml(str)
      .replace(/\*\*(.+?)\*\*/g, '<strong class="penalty-num">$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  }

  function renderCaseImage(slide) {
    if (!slide || !slide.image) return '';
    if (AeroDeck.getSlideVisual && AeroDeck.getSlideVisual(slide.id)) return '';
    return (
      '<figure class="case-media">' +
      '<img class="case-media-img" src="' + escapeHtml(slide.image) + '" alt="' + escapeHtml(slide.imageCaption || slide.title) + '">' +
      (slide.imageCaption ? '<figcaption class="case-media-cap">' + escapeHtml(slide.imageCaption) + '</figcaption>' : '') +
      '</figure>'
    );
  }

  function getSectionTitle(slideId) {
    var id = Number(slideId);
    if (id === 1) return 'Giới thiệu đề tài';
    if (id === 2) return 'Nội dung chính';
    if (id >= 3 && id <= 6) return '1. Nghị định & Điều luật Trách nhiệm';
    if (id >= 7 && id <= 9) return '2. Phương pháp Đo & Bản đồ Tiếng ồn';
    if (id >= 10 && id <= 12) return '3. Tiêu chuẩn Tiếng ồn Từng Loại Máy bay';
    if (id >= 13 && id <= 15) return '4. Mức Xử phạt Vi phạm Tiếng ồn HK';
    if (id >= 16 && id <= 18) return '5. Biện pháp Giảm thiểu Tiếng ồn';
    if (id >= 19 && id <= 22) return '6. Các Vụ kiện Thực tế & Liên hệ Việt Nam';
    if (id === 23) return 'Kết luận & Kiến nghị';
    if (id === 24) return 'Minigame Ôn tập Pháp lý';
    return '';
  }

  function createSideVisualPanel(slide, zone) {
    if (zone !== 'left' && zone !== 'right') return null;
    if (!AeroDeck.getSlideVisual) return null;
    var vis = AeroDeck.getSlideVisual(slide.id);
    if (!vis) return null;

    var aside = document.createElement('aside');
    aside.className = 'slide-visual-panel zone-panel' + (vis.compact ? ' is-compact' : '');
    aside.setAttribute('aria-label', vis.title || 'Minh họa nội dung');

    var mediaHtml = vis.image
      ? '<div class="sv-img-wrap"><img class="sv-img" src="' + escapeHtml(vis.image) + '" alt="' + escapeHtml(vis.title) + '"></div>'
      : '<div class="sv-svg-wrap">' + (vis.svg || '') + '</div>';

    aside.innerHTML =
      '<div class="sv-header">' +
      (vis.kicker ? '<span class="sv-kicker">' + escapeHtml(vis.kicker) + '</span>' : '') +
      '<h3 class="sv-title">' + escapeHtml(vis.title) + '</h3>' +
      '</div>' +
      mediaHtml +
      (vis.caption ? '<p class="sv-caption">' + escapeHtml(vis.caption) + '</p>' : '');

    return aside;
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

  function renderCitation(slideOrText, compact) {
    var slideObj = slideOrText && typeof slideOrText === 'object' ? slideOrText : null;
    var citationText = slideObj ? slideObj.citation : slideOrText;
    var links = slideObj && Array.isArray(slideObj.citations) ? slideObj.citations : null;
    var hasLegalText = Boolean(
      slideObj && slideObj.id && AeroDeck.LEGAL_TEXTS && Array.isArray(AeroDeck.LEGAL_TEXTS[slideObj.id]) && AeroDeck.LEGAL_TEXTS[slideObj.id].length
    );
    if (!citationText && (!links || !links.length) && !hasLegalText) return '';
    var cls = compact ? 'zone-citation-bar' : 'slide-citation';
    var legalBtnHtml = hasLegalText
      ? '<button class="btn-legal-detail" type="button" data-legal-slide="' + Number(slideObj.id) + '" title="Xem đầy đủ nội dung điều luật (Phím L)">' +
        '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 7h14"/><path d="m5 7-2 7h4l-2-7Z"/><path d="m19 7-2 7h4l-2-7Z"/><path d="M8 21h8"/></svg>' +
        '<span>Xem điều luật đầy đủ (L)</span>' +
        '</button>'
      : '';

    if (links && links.length) {
      var linksHtml = links.map(function (c) {
        var tagCls = c.type === 'VN' ? 'citation-tag--vn' : 'citation-tag--intl';
        var tagLbl = c.type === 'VN' ? 'VN' : 'QT';
        return (
          '<a class="citation-link" href="' + escapeHtml(c.url) + '" target="_blank" rel="noopener noreferrer" title="Mở cổng văn bản chính thức">' +
          '<span class="citation-tag ' + tagCls + '">' + tagLbl + '</span>' +
          '<span>' + escapeHtml(c.text) + '</span>' +
          '</a>'
        );
      }).join('');
      return (
        '<div class="' + cls + ' has-links">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>' +
        '<div class="citation-links-wrap">' + linksHtml + '</div>' +
        legalBtnHtml +
        '</div>'
      );
    }

    return (
      '<div class="' + cls + '">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>' +
      '<span>' + escapeHtml(citationText || '') + '</span>' +
      legalBtnHtml +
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
        renderCitation(slide, false) +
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
        renderCitation(slide, true) +
        '</div>'
      );
    }

    /* ---- Zone: top-bottom (S02 Centered TOC, S06, S16, S23) ---- */
    if (zone === 'top-bottom') {
      if (slide.layout === 'toc') {
        var tocHtml = (slide.tocItems || [])
          .map(function (item) {
            var accentCls = item.accent ? ' content-block--' + item.accent : ' content-block--cyan';
            return (
              '<button class="toc-card content-block' + accentCls + '" type="button" data-target-slide="' + Number(item.targetSlide) + '">' +
              '<div class="toc-card-top">' +
              '<span class="toc-num">' + escapeHtml(item.num) + '</span>' +
              '</div>' +
              '<h3 class="block-title toc-card-title">' + escapeHtml(item.title) + '</h3>' +
              '<p class="block-body toc-card-desc">' + escapeHtml(item.desc) + '</p>' +
              '</button>'
            );
          })
          .join('');
        return (
          '<div class="toc-shell">' +
          '<div class="zone-panel zone-header-bar toc-header-bar">' +
          '<h1 class="slide-title">' + escapeHtml(slide.title) + '</h1>' +
          '</div>' +
          '<div class="toc-grid" role="navigation" aria-label="Nội dung chính 6 phần">' + tocHtml + '</div>' +
          '</div>'
        );
      }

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
        renderCitation(slide, true) +
        '</div>' +
        '</div>'
      );
    }

    /* ---- Zones: left / right ---- */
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
            '<span><strong>' + escapeHtml(b.heading) + ':</strong> ' + formatRichText(b.text) + '</span>' +
            '</li>'
          );
        })
        .join('');

      return (
        header +
        '<div class="stat-row-compact">' + statHtml + '</div>' +
        '<ul class="bullet-list">' + listHtml + '</ul>' +
        renderCitation(slide, false)
      );
    }

    if (slide.layout === 'stat-table') {
      var t = slide.table || { headers: [], rows: [] };
      var statsInline = Array.isArray(slide.heroStat) ? slide.heroStat : [];
      var inlineStatHtml = statsInline.length
        ? '<div class="stat-row-compact stat-row-inline">' +
          statsInline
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
            .join('') +
          '</div>'
        : '';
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

      var blkList = slide.blocks || [];
      var blkCls = blkList.length === 1 ? 'stack-col' : 'grid-2';
      return (
        header +
        inlineStatHtml +
        '<table class="data-table"><thead>' + headHtml + '</thead><tbody>' + rowsHtml + '</tbody></table>' +
        '<div class="' + blkCls + '">' + blkList.map(renderBlock).join('') + '</div>' +
        renderCitation(slide, false)
      );
    }

    // Side panel: use horizontal grids for multi-column/timeline/case layouts for zero vertical scroll
    var containerCls =
      slide.layout === 'two-col' || slide.layout === 'case-split' || slide.layout === 'timeline'
        ? 'grid-2'
        : 'stack-col';
    return (
      header +
      renderCaseImage(slide) +
      '<div class="' + containerCls + '">' + (slide.blocks || []).map(renderBlock).join('') + '</div>' +
      renderCitation(slide, false)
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
      start: 24,
      end: 24,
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
      camEl.textContent = getSectionTitle(slide.id);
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

  /* ---- Acoustic Simulator (Slide 02 & Slide 04: dB Meter + Spectrum + 3 Presets) ---- */
  var ACOUSTIC_PRESETS = {
    urban: {
      label: 'Đô thị (~60 dB)',
      targetDb: 60,
      gain: 0.08,
      bpStart: 120,
      bpPeak: 220,
      bpEnd: 140,
      lpFreq: 420,
      rumbleFreq: 52,
      color: '#10B981'
    },
    chapter14: {
      label: 'Chapter 14 (~85 dB)',
      targetDb: 85,
      gain: 0.16,
      bpStart: 320,
      bpPeak: 480,
      bpEnd: 290,
      lpFreq: 950,
      rumbleFreq: 145,
      color: '#F59E0B'
    },
    takeoff: {
      label: 'Cất cánh (~135 dB)',
      targetDb: 135,
      gain: 0.28,
      bpStart: 190,
      bpPeak: 780,
      bpEnd: 150,
      lpFreq: 1400,
      rumbleFreq: 74,
      color: '#EF4444'
    }
  };

  var audioSim = {
    ctx: null,
    analyser: null,
    activeNodes: [],
    timer: null,
    rafId: null,
    playedSlides: {},
    isPlaying: false,
    activeSlideId: null,
    activePreset: 'chapter14',
    startTime: 0
  };

  function updateAcousticMeterUI(dbVal, colorHex, statusText) {
    var dbEl = document.getElementById('acoustic-db-value');
    var fillEl = document.getElementById('acoustic-meter-fill');
    var statusEl = document.getElementById('acoustic-status-text');
    if (dbEl) dbEl.textContent = String(Math.round(dbVal));
    if (fillEl) {
      var pct = Math.max(8, Math.min(100, ((dbVal - 30) / 115) * 100));
      fillEl.style.width = pct.toFixed(1) + '%';
      fillEl.style.background = colorHex || '#38BDF8';
    }
    if (statusEl && statusText) statusEl.textContent = statusText;
    document.querySelectorAll('.acoustic-preset-btn').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-preset') === audioSim.activePreset);
    });
  }

  function drawAcousticIdle(presetKey) {
    var canvas = document.getElementById('acoustic-canvas');
    if (!canvas) return;
    var ctx2d = canvas.getContext('2d');
    if (!ctx2d) return;
    var w = canvas.width;
    var h = canvas.height;
    ctx2d.clearRect(0, 0, w, h);
    var p = ACOUSTIC_PRESETS[presetKey] || ACOUSTIC_PRESETS.chapter14;
    var bars = 28;
    var bw = (w - (bars - 1) * 3) / bars;
    ctx2d.fillStyle = p.color;
    ctx2d.globalAlpha = 0.35;
    for (var i = 0; i < bars; i++) {
      var bh = 4 + Math.sin(i * 0.65) * 3;
      ctx2d.fillRect(i * (bw + 3), h - bh, bw, bh);
    }
    ctx2d.globalAlpha = 1;
  }

  function startAcousticVisualizer(presetKey) {
    if (audioSim.rafId) cancelAnimationFrame(audioSim.rafId);
    var preset = ACOUSTIC_PRESETS[presetKey] || ACOUSTIC_PRESETS.chapter14;
    var freqData = audioSim.analyser ? new Uint8Array(audioSim.analyser.frequencyBinCount) : null;

    function frame() {
      if (!audioSim.isPlaying) return;
      audioSim.rafId = requestAnimationFrame(frame);

      var elapsed = (performance.now() - audioSim.startTime) / 1000;
      var env = elapsed < 0.7 ? (elapsed / 0.7) : (elapsed > 2.4 ? Math.max(0, 1 - (elapsed - 2.4) / 1.1) : 1);
      var jitter = Math.sin(elapsed * 19) * 2.5 + Math.cos(elapsed * 11) * 1.5;
      var liveDb = 42 + (preset.targetDb - 42) * env + jitter * env;
      updateAcousticMeterUI(liveDb, preset.color, 'Đang mô phỏng: ' + preset.label);

      var canvas = document.getElementById('acoustic-canvas');
      if (!canvas) return;
      var ctx2d = canvas.getContext('2d');
      if (!ctx2d) return;
      var w = canvas.width;
      var h = canvas.height;
      ctx2d.clearRect(0, 0, w, h);

      var bars = 28;
      var bw = (w - (bars - 1) * 3) / bars;
      if (audioSim.analyser && freqData) {
        audioSim.analyser.getByteFrequencyData(freqData);
      }

      for (var i = 0; i < bars; i++) {
        var norm = freqData && freqData.length > i ? freqData[i] / 255 : 0;
        var fallback = (0.25 + 0.65 * Math.abs(Math.sin(elapsed * 8 + i * 0.45))) * env * (preset.targetDb / 135);
        var val = Math.max(norm, fallback);
        var bh = Math.max(4, val * (h - 4));
        ctx2d.fillStyle = preset.color;
        ctx2d.fillRect(i * (bw + 3), h - bh, bw, bh);
      }
    }
    audioSim.rafId = requestAnimationFrame(frame);
  }

  function stopAudioSimulation() {
    if (audioSim.timer) {
      clearTimeout(audioSim.timer);
      audioSim.timer = null;
    }
    if (audioSim.rafId) {
      cancelAnimationFrame(audioSim.rafId);
      audioSim.rafId = null;
    }
    while (audioSim.activeNodes.length) {
      var node = audioSim.activeNodes.pop();
      try {
        if (typeof node.stop === 'function') node.stop();
        if (typeof node.disconnect === 'function') node.disconnect();
      } catch (_) { }
    }
    audioSim.isPlaying = false;
    var p = ACOUSTIC_PRESETS[audioSim.activePreset] || ACOUSTIC_PRESETS.chapter14;
    updateAcousticMeterUI(p.targetDb, p.color, 'Chọn ngưỡng để nghe thử (3.5s)');
    drawAcousticIdle(audioSim.activePreset);
  }

  function playAcousticPreset(presetKey, slideId) {
    stopAudioSimulation();
    var preset = ACOUSTIC_PRESETS[presetKey] || ACOUSTIC_PRESETS.chapter14;
    audioSim.activePreset = presetKey;
    audioSim.activeSlideId = slideId || appState.currentIndex + 1;

    if (AeroDeck.SlotMachine && typeof AeroDeck.SlotMachine.isMuted === 'function' && AeroDeck.SlotMachine.isMuted()) {
      updateAcousticMeterUI(preset.targetDb, preset.color, 'Đang tắt tiếng · ' + preset.label);
      drawAcousticIdle(presetKey);
      return;
    }

    audioSim.isPlaying = true;
    audioSim.startTime = performance.now();

    var Ctx = global.AudioContext || global.webkitAudioContext;
    if (Ctx) {
      try {
        if (!audioSim.ctx) audioSim.ctx = new Ctx();
        var ctx = audioSim.ctx;
        if (ctx.state === 'suspended') {
          ctx.resume().catch(function () { });
        }
        if (!audioSim.analyser) {
          audioSim.analyser = ctx.createAnalyser();
          audioSim.analyser.fftSize = 64;
        }
        var dur = 3.5;
        var now = ctx.currentTime;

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
        masterGain.gain.linearRampToValueAtTime(preset.gain, now + 0.65);
        masterGain.gain.setValueAtTime(preset.gain * 0.92, now + 2.4);
        masterGain.gain.exponentialRampToValueAtTime(0.001, now + dur);

        var bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.Q.setValueAtTime(presetKey === 'chapter14' ? 1.6 : 1.1, now);
        bp.frequency.setValueAtTime(preset.bpStart, now);
        bp.frequency.exponentialRampToValueAtTime(preset.bpPeak, now + 1.3);
        bp.frequency.exponentialRampToValueAtTime(preset.bpEnd, now + dur);

        var lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(preset.lpFreq, now);

        var rumble = ctx.createOscillator();
        rumble.type = presetKey === 'chapter14' ? 'triangle' : 'sawtooth';
        rumble.frequency.setValueAtTime(preset.rumbleFreq, now);
        rumble.frequency.exponentialRampToValueAtTime(Math.max(40, preset.rumbleFreq * 0.65), now + dur);
        var rumbleGain = ctx.createGain();
        rumbleGain.gain.setValueAtTime(presetKey === 'urban' ? 0.06 : 0.16, now);

        noiseSrc.connect(bp);
        bp.connect(lp);
        rumble.connect(rumbleGain);
        rumbleGain.connect(lp);
        lp.connect(masterGain);
        masterGain.connect(audioSim.analyser);
        audioSim.analyser.connect(ctx.destination);

        noiseSrc.start(now);
        noiseSrc.stop(now + dur);
        rumble.start(now);
        rumble.stop(now + dur);
        audioSim.activeNodes.push(noiseSrc, rumble, bp, lp, rumbleGain, masterGain);
      } catch (_) { }
    }

    startAcousticVisualizer(presetKey);
    audioSim.timer = setTimeout(stopAudioSimulation, 3550);
  }

  function triggerSlideAudioSimulation(slideId) {
    stopAudioSimulation();
    var panel = document.getElementById('acoustic-panel');
    var showPanel = slideId === 7 || slideId === 10;
    if (panel) panel.hidden = !showPanel;
    if (!showPanel) return;

    var defaultPreset = slideId === 7 ? 'takeoff' : 'chapter14';
    audioSim.activePreset = defaultPreset;
    var p = ACOUSTIC_PRESETS[defaultPreset];
    updateAcousticMeterUI(p.targetDb, p.color, 'Chọn ngưỡng để nghe thử (3.5s)');
    drawAcousticIdle(defaultPreset);

    if (!audioSim.playedSlides[slideId]) {
      audioSim.playedSlides[slideId] = true;
      playAcousticPreset(defaultPreset, slideId);
    }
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
      var visualEl = createSideVisualPanel(slide, zone);
      var hasAcoustic = slide.id === 7 || slide.id === 10;
      stage.className =
        'slide-stage zone-' +
        zone +
        (visualEl ? ' has-side-visual' : '') +
        (hasAcoustic ? ' has-acoustic' : '');

      var card = document.createElement('section');
      var isTransparent =
        zone === 'split-wings' || zone === 'top-bottom' || zone === 'cockpit-quiz';
      var isWideSide =
        (zone === 'left' || zone === 'right') &&
        (slide.layout === 'two-col' || slide.layout === 'case-split' || slide.layout === 'timeline' || slide.layout === 'stat-table');
      card.className =
        'slide-card slide-card--' +
        zone +
        (isWideSide ? ' slide-card--wide' : '') +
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
        if (visualEl && zone === 'right') {
          stage.appendChild(visualEl);
        }
        stage.appendChild(card);
        if (visualEl && zone === 'left') {
          stage.appendChild(visualEl);
        }
        card.querySelectorAll('.toc-card[data-target-slide]').forEach(function (tocBtn) {
          tocBtn.addEventListener('click', function () {
            var targetSlide = Number(tocBtn.getAttribute('data-target-slide'));
            if (targetSlide >= 1) goToSlide(targetSlide - 1);
          });
        });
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
    } catch (_) { }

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

  /* ---- Toast Notification Helper ---- */
  var toastTimer = null;
  function showToast(msg, type) {
    var el = document.getElementById('toast-msg');
    if (!el) return;
    el.textContent = msg;
    el.className = 'toast-msg' + (type === 'error' ? ' is-error' : ' is-success');
    el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.hidden = true;
    }, 3200);
  }

  /* ---- 3D Inspect Mode (Phím H) + Live Projected Noise Callouts ---- */
  var inspectRafId = null;

  function updateInspectCalloutLoop() {
    if (!appState.hideCard) {
      inspectRafId = null;
      return;
    }
    inspectRafId = requestAnimationFrame(updateInspectCalloutLoop);
    if (!AeroDeck.Scene3D || typeof AeroDeck.Scene3D.getNoiseCalloutPositions !== 'function') return;
    var coords = AeroDeck.Scene3D.getNoiseCalloutPositions();
    if (!coords) return;
    document.querySelectorAll('.noise-pin').forEach(function (pin) {
      var key = pin.getAttribute('data-source');
      var pt = coords[key];
      if (!pt || !pt.visible) {
        pin.style.opacity = '0';
        return;
      }
      pin.style.opacity = '1';
      pin.style.transform = 'translate3d(' + pt.x.toFixed(1) + 'px, ' + pt.y.toFixed(1) + 'px, 0)';
    });
  }

  function toggleHideCard() {
    appState.hideCard = !appState.hideCard;
    document.body.classList.toggle('hide-card', appState.hideCard);
    var btn = document.getElementById('btn-toggle-3d');
    if (btn) btn.classList.toggle('is-active', appState.hideCard);
    if (AeroDeck.Scene3D && typeof AeroDeck.Scene3D.setOrbitEnabled === 'function') {
      AeroDeck.Scene3D.setOrbitEnabled(appState.hideCard);
    }
    if (appState.hideCard) {
      if (!inspectRafId) inspectRafId = requestAnimationFrame(updateInspectCalloutLoop);
    } else if (inspectRafId) {
      cancelAnimationFrame(inspectRafId);
      inspectRafId = null;
    }
  }

  /* ---- Quick Slide Navigator Drawer (Phím G / Click 01/24) ---- */
  var SLIDE_CHAPTERS = [
    { title: '0. Bìa & Mục lục tổng quan', ids: [1, 2] },
    { title: '1. Nghị định & Điều luật Trách nhiệm', ids: [3, 4, 5, 6] },
    { title: '2. Phương pháp Đo & Bản đồ Tiếng ồn', ids: [7, 8, 9] },
    { title: '3. Tiêu chuẩn Tiếng ồn Từng Loại Máy bay', ids: [10, 11, 12] },
    { title: '4. Mức Xử phạt Vi phạm Tiếng ồn HK', ids: [13, 14, 15] },
    { title: '5. Biện pháp Giảm thiểu Tiếng ồn', ids: [16, 17, 18] },
    { title: '6. Án lệ Thực tế, Kết luận & Minigame', ids: [19, 20, 21, 22, 23, 24] }
  ];

  function openSlideDrawer() {
    var drawer = document.getElementById('slide-drawer');
    var body = document.getElementById('slide-drawer-body');
    if (!drawer || !body) return;

    var slides = AeroDeck.SLIDES || [];
    var presenters = AeroDeck.PRESENTERS || [];
    body.innerHTML = SLIDE_CHAPTERS.map(function (chap) {
      var cards = chap.ids.map(function (id) {
        var idx = id - 1;
        var s = slides[idx];
        if (!s) return '';
        var p = presenters[s.presenterIndex];
        var activeCls = idx === appState.currentIndex ? ' is-current' : '';
        return (
          '<button class="drawer-slide-item' + activeCls + '" data-slide-idx="' + idx + '" type="button">' +
          '<span class="drawer-slide-num">' + String(s.id).padStart(2, '0') + '</span>' +
          '<span class="drawer-slide-meta">' +
          '<strong>' + escapeHtml(s.title) + '</strong>' +
          '<small>' + escapeHtml(p ? (p.role ? p.role + ' · ' + p.name : p.name) : 'Tổ bay') + ' · ' + escapeHtml(getSectionTitle(s.id)) + '</small>' +
          '</span>' +
          '</button>'
        );
      }).join('');
      return (
        '<section class="drawer-chapter">' +
        '<h3 class="drawer-chapter-title">' + escapeHtml(chap.title) + '</h3>' +
        '<div class="drawer-slide-grid">' + cards + '</div>' +
        '</section>'
      );
    }).join('');

    body.querySelectorAll('.drawer-slide-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = Number(btn.getAttribute('data-slide-idx'));
        if (typeof drawer.close === 'function' && drawer.open) drawer.close();
        goToSlide(idx);
      });
    });

    if (typeof drawer.showModal === 'function') {
      if (!drawer.open) drawer.showModal();
    } else {
      drawer.setAttribute('open', 'open');
    }
  }

  function toggleSlideDrawer() {
    var drawer = document.getElementById('slide-drawer');
    if (!drawer) return;
    if (drawer.open) {
      drawer.close();
    } else {
      openSlideDrawer();
    }
  }

  /* ---- Verified Primary References Modal ---- */
  function openReferencesModal() {
    var modal = document.getElementById('references-modal');
    var body = document.getElementById('references-body');
    if (!modal || !body) return;

    var refs = AeroDeck.REFERENCES || [];
    body.innerHTML = refs.map(function (group) {
      var tagCls = group.badge === 'VN' ? 'citation-tag--vn' : 'citation-tag--intl';
      var list = (group.items || []).map(function (item) {
        return (
          '<li>' +
          '<a class="ref-item-link" href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="citation-tag ' + tagCls + '">' + escapeHtml(group.badge) + '</span>' +
          '<span>' + escapeHtml(item.title) + '</span>' +
          '</a>' +
          '</li>'
        );
      }).join('');
      return (
        '<section class="drawer-chapter">' +
        '<h3 class="drawer-chapter-title">' + escapeHtml(group.category) + '</h3>' +
        '<ul class="refs-list">' + list + '</ul>' +
        '</section>'
      );
    }).join('');

    if (typeof modal.showModal === 'function') {
      if (!modal.open) modal.showModal();
    } else {
      modal.setAttribute('open', 'open');
    }
  }

  /* ---- Full Legal Article Modal (Per-Slide Complete Legal Provisions) ---- */
  function closeLegalModal() {
    var modal = document.getElementById('legal-text-modal');
    if (!modal) return;
    if (typeof modal.close === 'function' && modal.open) {
      modal.close();
    } else {
      modal.removeAttribute('open');
    }
  }

  function formatLegalRichText(str) {
    return escapeHtml(str)
      .replace(/\*\*(.+?)\*\*/g, '<mark class="legal-highlight">$1</mark>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  }

  function renderLegalArticlesHtml(entries) {
    return entries.map(function (entry) {
      var tagCls = entry.badge === 'VN' ? 'citation-tag--vn' : 'citation-tag--intl';
      var tagLbl = entry.badge === 'VN' ? 'PHÁP LUẬT VIỆT NAM' : 'QUỐC TẾ & ÁN LỆ';
      var clausesHtml = (entry.clauses || []).map(function (cl) {
        return '<li class="legal-clause-item">' + formatLegalRichText(cl) + '</li>';
      }).join('');
      return (
        '<article class="legal-article-card">' +
        '<div class="legal-article-head">' +
        '<span class="citation-tag ' + tagCls + '">' + tagLbl + '</span>' +
        '<span class="legal-article-doc">' + escapeHtml(entry.citationTitle) + '</span>' +
        '</div>' +
        '<h3 class="legal-article-title">' + escapeHtml(entry.articleTitle) + '</h3>' +
        '<ul class="legal-clause-list">' + clausesHtml + '</ul>' +
        '</article>'
      );
    }).join('');
  }

  function openLegalModal(slideId) {
    var modal = document.getElementById('legal-text-modal');
    var titleEl = document.getElementById('legal-modal-title');
    var body = document.getElementById('legal-modal-body');
    var linksEl = document.getElementById('legal-modal-links');
    if (!modal || !body) return;

    var slides = AeroDeck.SLIDES || [];
    var targetId = Number(slideId || (slides[appState.currentIndex] && slides[appState.currentIndex].id));
    var slide = slides.find(function (s) { return Number(s.id) === targetId; }) || slides[appState.currentIndex];
    var entries = AeroDeck.LEGAL_TEXTS && AeroDeck.LEGAL_TEXTS[targetId];
    if (!entries || !entries.length) {
      showToast('Slide này không có văn bản điều luật chi tiết.', 'error');
      return;
    }

    if (titleEl && slide) {
      titleEl.textContent = slide.title;
    }

    body.innerHTML = renderLegalArticlesHtml(entries);

    if (linksEl) {
      var links = (slide && Array.isArray(slide.citations)) ? slide.citations : [];
      linksEl.innerHTML = links.map(function (c) {
        var tagCls = c.type === 'VN' ? 'citation-tag--vn' : 'citation-tag--intl';
        var tagLbl = c.type === 'VN' ? 'VN' : 'QT';
        return (
          '<a class="citation-link" href="' + escapeHtml(c.url) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="citation-tag ' + tagCls + '">' + tagLbl + '</span>' +
          '<span>Nguồn gốc: ' + escapeHtml(c.text) + '</span>' +
          '</a>'
        );
      }).join('');
    }

    if (typeof modal.showModal === 'function') {
      if (!modal.open) modal.showModal();
    } else {
      modal.setAttribute('open', 'open');
    }
  }

  var QUIZ_LEGAL_FALLBACK = { 1: [4], 2: [8], 3: [7, 10], 4: [13], 5: [16, 21] };

  function openLegalModalForQuiz(questionObj) {
    var modal = document.getElementById('legal-text-modal');
    var titleEl = document.getElementById('legal-modal-title');
    var body = document.getElementById('legal-modal-body');
    var linksEl = document.getElementById('legal-modal-links');
    if (!modal || !body) return;

    var q = questionObj || {};
    var slideIds = Array.isArray(q.legalRefSlides) && q.legalRefSlides.length
      ? q.legalRefSlides
      : (QUIZ_LEGAL_FALLBACK[Number(q.id)] || [4]);

    var entries = [];
    var allLinks = [];
    var seenUrls = {};
    var slides = AeroDeck.SLIDES || [];

    slideIds.forEach(function (sid) {
      var list = AeroDeck.LEGAL_TEXTS && AeroDeck.LEGAL_TEXTS[Number(sid)];
      if (Array.isArray(list)) {
        list.forEach(function (e) { entries.push(e); });
      }
      var sObj = slides.find(function (s) { return Number(s.id) === Number(sid); });
      if (sObj && Array.isArray(sObj.citations)) {
        sObj.citations.forEach(function (c) {
          if (!seenUrls[c.url]) {
            seenUrls[c.url] = true;
            allLinks.push(c);
          }
        });
      }
    });

    if (!entries.length) {
      showToast('Câu hỏi này chưa có văn bản điều luật liên kết.', 'error');
      return;
    }

    if (titleEl) {
      titleEl.textContent = 'Câu ' + String(q.id || 1).padStart(2, '0') + ' · ' + (q.topic || 'Căn cứ pháp lý');
    }

    body.innerHTML = renderLegalArticlesHtml(entries);

    if (linksEl) {
      linksEl.innerHTML = allLinks.map(function (c) {
        var tagCls = c.type === 'VN' ? 'citation-tag--vn' : 'citation-tag--intl';
        var tagLbl = c.type === 'VN' ? 'VN' : 'QT';
        return (
          '<a class="citation-link" href="' + escapeHtml(c.url) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="citation-tag ' + tagCls + '">' + tagLbl + '</span>' +
          '<span>Nguồn gốc: ' + escapeHtml(c.text) + '</span>' +
          '</a>'
        );
      }).join('');
    }

    if (typeof modal.showModal === 'function') {
      if (!modal.open) modal.showModal();
    } else {
      modal.setAttribute('open', 'open');
    }
  }

  function toggleLegalModal() {
    var modal = document.getElementById('legal-text-modal');
    if (modal && modal.open) {
      closeLegalModal();
      return;
    }
    var slides = AeroDeck.SLIDES || [];
    var currentSlide = slides[appState.currentIndex];
    if (currentSlide && currentSlide.layout === 'slot-machine' && AeroDeck.SlotMachine) {
      var st = AeroDeck.SlotMachine.getState();
      var q = st && st.questions ? st.questions[st.currentQ] : null;
      if (q) openLegalModalForQuiz(q);
      return;
    }
    if (currentSlide && AeroDeck.LEGAL_TEXTS && AeroDeck.LEGAL_TEXTS[currentSlide.id]) {
      openLegalModal(currentSlide.id);
    }
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(function () { });
    } else {
      document.exitFullscreen().catch(function () { });
    }
  }

  /* ---- Event Listeners & Keyboard Shortcuts ---- */
  function bindControls() {
    var btnPrev = document.getElementById('btn-prev');
    var btnNext = document.getElementById('btn-next');
    var btn3d = document.getElementById('btn-toggle-3d');
    var btnTheme = document.getElementById('btn-toggle-theme');
    var btnDrawer = document.getElementById('btn-open-drawer');
    var btnCloseDrawer = document.getElementById('btn-close-drawer');
    var btnRefs = document.getElementById('btn-open-refs');
    var btnCloseRefs = document.getElementById('btn-close-refs');
    var hudCounter = document.getElementById('hud-counter');
    var btnSettings = document.getElementById('btn-open-settings');
    var btnFs = document.getElementById('btn-fullscreen');

    if (btnPrev) btnPrev.addEventListener('click', function () { goToSlide(appState.currentIndex - 1); });
    if (btnNext) btnNext.addEventListener('click', function () { goToSlide(appState.currentIndex + 1); });
    if (btn3d) btn3d.addEventListener('click', toggleHideCard);
    if (btnTheme) btnTheme.addEventListener('click', toggleTheme);
    if (btnDrawer) btnDrawer.addEventListener('click', toggleSlideDrawer);
    if (hudCounter) hudCounter.addEventListener('click', toggleSlideDrawer);
    if (btnCloseDrawer) {
      btnCloseDrawer.addEventListener('click', function () {
        var d = document.getElementById('slide-drawer');
        if (d && d.open) d.close();
      });
    }
    if (btnRefs) btnRefs.addEventListener('click', openReferencesModal);
    if (btnCloseRefs) {
      btnCloseRefs.addEventListener('click', function () {
        var r = document.getElementById('references-modal');
        if (r && r.open) r.close();
      });
    }

    var btnCloseLegal = document.getElementById('btn-close-legal');
    var btnContinueSlide = document.getElementById('btn-continue-slide');
    var legalModal = document.getElementById('legal-text-modal');
    var stageEl = document.getElementById('slide-stage');
    if (btnCloseLegal) btnCloseLegal.addEventListener('click', closeLegalModal);
    if (btnContinueSlide) btnContinueSlide.addEventListener('click', closeLegalModal);
    if (legalModal) {
      legalModal.addEventListener('click', function (e) {
        if (e.target === legalModal) closeLegalModal();
      });
    }
    if (stageEl) {
      stageEl.addEventListener('click', function (e) {
        var legalBtn = e.target.closest('.btn-legal-detail');
        if (!legalBtn) return;
        e.preventDefault();
        openLegalModal(legalBtn.getAttribute('data-legal-slide'));
      });
    }
    if (btnFs) btnFs.addEventListener('click', toggleFullscreen);
    if (btnSettings) {
      btnSettings.addEventListener('click', function () {
        if (AeroDeck.SlotMachine) AeroDeck.SlotMachine.openSettingsModal();
      });
    }

    document.querySelectorAll('.inspect-cam-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var view = btn.getAttribute('data-view');
        document.querySelectorAll('.inspect-cam-btn').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        if (AeroDeck.Scene3D && typeof AeroDeck.Scene3D.setInspectView === 'function') {
          AeroDeck.Scene3D.setInspectView(view);
        }
      });
    });

    document.querySelectorAll('.acoustic-preset-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        playAcousticPreset(btn.getAttribute('data-preset'));
      });
    });

    document.addEventListener('keydown', function (e) {
      var tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (AeroDeck.SlotMachine && AeroDeck.SlotMachine.isModalOpen()) return;
      var drawer = document.getElementById('slide-drawer');
      var refsModal = document.getElementById('references-modal');
      var legalModalEl = document.getElementById('legal-text-modal');
      if (drawer && drawer.open && e.key !== 'g' && e.key !== 'G' && e.key !== 'Escape') return;
      if (refsModal && refsModal.open && e.key !== 'Escape') return;
      if (legalModalEl && legalModalEl.open && e.key !== 'l' && e.key !== 'L' && e.key !== 'Escape') return;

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
      } else if (e.key === 'g' || e.key === 'G') {
        e.preventDefault();
        toggleSlideDrawer();
      } else if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        toggleTheme();
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        if (AeroDeck.SlotMachine) AeroDeck.SlotMachine.openSettingsModal();
      } else if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        toggleLegalModal();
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
    } catch (_) { }
    applyTheme(savedTheme);

    buildProgressBar();
    bindControls();
    goToSlide(0, true);
  }

  AeroDeck.App = {
    goToSlide: goToSlide,
    toggleTheme: toggleTheme,
    toggleHideCard: toggleHideCard,
    toggleSlideDrawer: toggleSlideDrawer,
    openReferencesModal: openReferencesModal,
    openLegalModal: openLegalModal,
    openLegalModalForQuiz: openLegalModalForQuiz,
    closeLegalModal: closeLegalModal,
    playAcousticPreset: playAcousticPreset,
    showToast: showToast,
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
