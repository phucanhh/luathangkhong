/* ==========================================================================
   Cockpit Quiz + Slot Machine Engine (Slide 15 — Pilot POV)
   Upper Tier: Windshield HUD with directly clickable A/B/C/D options
     (Right -> Green #10B981 + checkmark + chime + legal basis;
      Wrong -> Red #EF4444 + cross + soft buzz)
   Lower Tier: Cockpit Instrument Console with 3 Reels (Họ | Tên đệm | Tên),
     4+ word name rule (last 2 words in Slot 3), 3-step escalating screen
     shake, mechanical lever, strict 1 spin / question lock, Modal (R).
   ========================================================================== */

(function (global) {
  'use strict';

  var STORAGE_ROSTER_KEY = 'aerodeck_slot_roster_v2';
  var STORAGE_QUESTIONS_KEY = 'aerodeck_slot_questions_v2';
  var STORAGE_NO_REPEAT_KEY = 'aerodeck_slot_norepeat_v2';

  function cryptoRandomInt(max) {
    if (max <= 1) return 0;
    var cryptoObj = global.crypto || global.msCrypto;
    if (cryptoObj && typeof cryptoObj.getRandomValues === 'function') {
      var buf = new Uint32Array(1);
      var limit = Math.floor(0x100000000 / max) * max;
      do {
        cryptoObj.getRandomValues(buf);
      } while (buf[0] >= limit);
      return buf[0] % max;
    }
    return Math.floor(Math.random() * max);
  }

  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = cryptoRandomInt(i + 1);
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  var SVG_CHECK =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
  var SVG_CROSS =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

  function normalizeNameLine(rawLine) {
    return String(rawLine || '')
      .replace(/^\s*(?:\d+[\.\)\-\:\s]+)+/, '')
      .replace(/[\t,;]+/g, ' ')
      .trim()
      .replace(/\s+/g, ' ');
  }

  function splitVietnameseName(rawName) {
    var full = normalizeNameLine(rawName);
    if (!full) return null;
    var words = full.split(' ');
    if (words.length === 1) {
      return { full: full, ho: '—', dem: '—', ten: words[0], wordCount: 1 };
    }
    if (words.length === 2) {
      return { full: full, ho: words[0], dem: '—', ten: words[1], wordCount: 2 };
    }
    if (words.length === 3) {
      return { full: full, ho: words[0], dem: words[1], ten: words[2], wordCount: 3 };
    }
    var ho = words[0];
    var ten = words.slice(-2).join(' ');
    var dem = words.slice(1, -2).join(' ');
    return { full: full, ho: ho, dem: dem, ten: ten, wordCount: words.length };
  }

  function parseRosterText(text) {
    var lines = String(text || '').split(/\r?\n/);
    var result = [];
    for (var i = 0; i < lines.length; i++) {
      var parsed = splitVietnameseName(lines[i]);
      if (parsed) result.push(parsed);
    }
    return result;
  }

  function extractNameString(entry) {
    if (typeof entry === 'string') return entry;
    if (entry && typeof entry === 'object') {
      return entry.fullName || entry.name || entry.full || '';
    }
    return '';
  }

  function normalizeQuestion(q, idx) {
    var rawOpts = Array.isArray(q.options) ? q.options : [];
    var keys = ['A', 'B', 'C', 'D'];
    var options = rawOpts.map(function (opt, i) {
      if (typeof opt === 'string') {
        var match = opt.match(/^([A-D])[\.\)\:\s]+(.*)$/i);
        if (match) {
          return { key: match[1].toUpperCase(), text: match[2].trim() };
        }
        return { key: keys[i] || String(i + 1), text: opt };
      }
      return {
        key: String(opt.key || keys[i] || String(i + 1)).toUpperCase(),
        text: String(opt.text || opt.label || '')
      };
    });
    return {
      id: q.id != null ? q.id : idx + 1,
      topic: q.topic || 'Ôn tập Luật Hàng không',
      question: q.question || '',
      options: options,
      answerKey: String(q.answerKey || q.answer || '').trim().toUpperCase(),
      legalBasis: q.legalBasis || q.citation || ''
    };
  }

  /* ---- Web Audio API SFX (Zero external audio files) ---- */
  var audioCtx = null;
  var soundMuted = false;

  function ensureAudio() {
    if (soundMuted) return null;
    var Ctx = global.AudioContext || global.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      try { audioCtx = new Ctx(); } catch (_) { return null; }
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () { });
    }
    return audioCtx;
  }

  function playLeverClack() {
    var ctx = ensureAudio();
    if (!ctx) return;
    var now = ctx.currentTime;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(68, now + 0.09);
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  function playReelStop(stepIndex) {
    var ctx = ensureAudio();
    if (!ctx) return;
    var now = ctx.currentTime;
    var freqs = [330, 415, 523.25];
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freqs[stepIndex] || 440, now);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  function playWinChime() {
    var ctx = ensureAudio();
    if (!ctx) return;
    var now = ctx.currentTime;
    var notes = [523.25, 659.25, 783.99];
    notes.forEach(function (freq, i) {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.07);
      gain.gain.setValueAtTime(0.14, now + i * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.07);
      osc.stop(now + i * 0.07 + 0.36);
    });
  }

  function playWrongTone() {
    var ctx = ensureAudio();
    if (!ctx) return;
    var now = ctx.currentTime;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.exponentialRampToValueAtTime(145, now + 0.18);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.21);
  }

  /* ---- Runtime State ---- */
  var state = {
    roster: [],
    questions: [],
    currentQ: 0,
    questionStates: [],
    usedWinners: {},
    excludeWinners: true,
    isSpinning: false,
    mountEl: null,
    timers: []
  };

  function createEmptyQuestionState() {
    return {
      hasSpun: false,
      winner: null,
      answerRevealed: false,
      wrongKeys: [],
      solvedCorrect: false
    };
  }

  function getDefaultRoster() {
    var aero = global.AeroDeck || {};
    var raw = Array.isArray(aero.DEFAULT_STUDENTS) ? aero.DEFAULT_STUDENTS : [];
    var parsed = [];
    for (var i = 0; i < raw.length; i++) {
      var item = splitVietnameseName(extractNameString(raw[i]));
      if (item) parsed.push(item);
    }
    return parsed;
  }

  function getDefaultQuestions() {
    var aero = global.AeroDeck || {};
    var raw = Array.isArray(aero.QUESTIONS) ? aero.QUESTIONS : [];
    return raw.map(normalizeQuestion);
  }

  function initData() {
    if (state.roster.length > 0 && state.questions.length > 0) return;

    try {
      var savedNoRepeat = global.localStorage.getItem(STORAGE_NO_REPEAT_KEY);
      if (savedNoRepeat !== null) {
        state.excludeWinners = savedNoRepeat === 'true';
      }
    } catch (_) { }

    var loadedRoster = null;
    try {
      var savedRoster = global.localStorage.getItem(STORAGE_ROSTER_KEY);
      if (savedRoster) {
        var parsed = parseRosterText(savedRoster);
        if (parsed.length > 0) loadedRoster = parsed;
      }
    } catch (_) { }
    state.roster = loadedRoster || getDefaultRoster();

    var loadedQuestions = null;
    try {
      var savedQ = global.localStorage.getItem(STORAGE_QUESTIONS_KEY);
      if (savedQ) {
        var arr = JSON.parse(savedQ);
        if (Array.isArray(arr) && arr.length > 0) {
          loadedQuestions = arr.map(normalizeQuestion);
        }
      }
    } catch (_) { }
    state.questions = loadedQuestions || getDefaultQuestions();

    syncQuestionStates();
  }

  function syncQuestionStates() {
    var next = [];
    for (var i = 0; i < state.questions.length; i++) {
      var prev = state.questionStates[i];
      if (prev) {
        if (!Array.isArray(prev.wrongKeys)) prev.wrongKeys = [];
        next.push(prev);
      } else {
        next.push(createEmptyQuestionState());
      }
    }
    state.questionStates = next;
    if (state.currentQ >= state.questions.length) {
      state.currentQ = Math.max(0, state.questions.length - 1);
    }
  }

  function getWinnerKey(student) {
    return student && student.full ? String(student.full).trim().toLowerCase() : '';
  }

  function getAvailablePool() {
    var askedMap = {};
    for (var i = 0; i < state.questionStates.length; i++) {
      var w = state.questionStates[i] && state.questionStates[i].winner;
      var wk = getWinnerKey(w);
      if (wk) askedMap[wk] = true;
    }
    return state.roster.filter(function (s) {
      var k = getWinnerKey(s);
      if (!k) return false;
      if (askedMap[k]) return false;
      if (state.excludeWinners && state.usedWinners[k]) return false;
      return true;
    });
  }

  function clearSpinTimers() {
    while (state.timers.length) {
      clearTimeout(state.timers.pop());
    }
    var stageEl = document.getElementById('slide-stage');
    if (stageEl) {
      stageEl.classList.remove('shake-spin-1', 'shake-spin-2', 'shake-spin-3');
      stageEl.removeAttribute('data-shake-phase');
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ---- Interactive Answer Option Click ---- */
  function selectOption(optKey) {
    var q = state.questions[state.currentQ];
    var qState = state.questionStates[state.currentQ];
    if (!q || !qState) return;

    var key = String(optKey || '').toUpperCase();
    if (key === q.answerKey) {
      qState.solvedCorrect = true;
      qState.answerRevealed = true;
      playWinChime();
    } else {
      if (qState.wrongKeys.indexOf(key) === -1) {
        qState.wrongKeys.push(key);
      }
      playWrongTone();
    }
    render();
  }

  /* ---- Rendering Slide 15 Pilot POV Stage ---- */
  function render(container) {
    initData();
    if (container) state.mountEl = container;
    if (!state.mountEl) return;

    var q = state.questions[state.currentQ] || {
      id: 1,
      topic: 'Ôn tập',
      question: 'Chưa có câu hỏi. Nhấn R để thêm câu hỏi.',
      options: [],
      answerKey: '',
      legalBasis: ''
    };
    var qState = state.questionStates[state.currentQ] || createEmptyQuestionState();
    var pool = getAvailablePool();
    var canSpin = !state.isSpinning && pool.length > 0;
    var qNum = String(state.currentQ + 1).padStart(2, '0');
    var qTotal = String(state.questions.length).padStart(2, '0');

    var optionsHtml = q.options
      .map(function (opt) {
        var isCorrect = (qState.answerRevealed || qState.solvedCorrect) && opt.key === q.answerKey;
        var isWrong = qState.wrongKeys.indexOf(opt.key) !== -1;
        var cls = 'slot-option' + (isCorrect ? ' is-correct' : '') + (isWrong ? ' is-wrong' : '');
        var mark = isCorrect ? SVG_CHECK : isWrong ? SVG_CROSS : '';
        return (
          '<button class="' + cls + '" type="button" data-option-key="' + escapeHtml(opt.key) + '">' +
          '<span class="slot-option-top">' +
          '<span class="slot-option-key">' + escapeHtml(opt.key) + '</span>' +
          '<span class="slot-option-mark">' + mark + '</span>' +
          '</span>' +
          '<span class="slot-option-body">' + escapeHtml(opt.text) + '</span>' +
          '</button>'
        );
      })
      .join('');

    var basisHtml =
      (qState.answerRevealed || qState.solvedCorrect) && q.legalBasis
        ? '<div class="slot-answer-basis" id="slot-answer-basis"><strong>Đáp án ' +
        escapeHtml(q.answerKey) +
        ' · Căn cứ pháp lý:</strong> ' +
        escapeHtml(q.legalBasis) +
        '</div>'
        : '';

    var slot1Text = qState.winner ? qState.winner.ho : 'HỌ';
    var slot2Text = qState.winner ? qState.winner.dem : 'TÊN ĐỆM';
    var slot3Text = qState.winner ? qState.winner.ten : 'TÊN';
    var idleClass = qState.winner ? '' : ' reel-item--idle';

    var statusText = '';
    var statusClass = 'slot-status-banner';
    if (qState.winner) {
      statusClass += ' is-winner';
      statusText =
        pool.length > 0
          ? 'Sinh viên được chọn: ' + qState.winner.full + ' — Sẵn sàng: Gạt cần (hoặc Enter) để quay tiếp'
          : 'Sinh viên được chọn: ' + qState.winner.full + ' — Đã hết danh sách lớp';
    } else if (pool.length === 0) {
      statusClass += ' is-locked';
      statusText = 'Tất cả sinh viên đã được gọi. Nhấn "Mở lại vòng quay" hoặc phím R.';
    } else {
      statusText =
        'Sẵn sàng — Gạt cần (hoặc Enter) để quay chọn sinh viên · Bấm trực tiếp đáp án trên kính lái';
    }

    state.mountEl.innerHTML =
      '<div class="cockpit-quiz-shell">' +
      /* Top Question Arch above the 4 Curved Windshield Panes */
      '<div class="cockpit-question-arch" id="cockpit-question-arch">' +
      '<div class="slot-top-bar">' +
      '<div class="slot-q-meta">' +
      '<span class="slot-q-badge">CÂU ' + qNum + ' / ' + qTotal + '</span>' +
      '<span class="slot-q-topic">' + escapeHtml(q.topic) + '</span>' +
      '</div>' +
      '<button class="btn-legal-detail btn-legal-detail--slot" id="slot-btn-legal" type="button" title="Xem đầy đủ điều luật liên quan (Phím L)">' +
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 7h14"/><path d="m5 7-2 7h4l-2-7Z"/><path d="m19 7-2 7h4l-2-7Z"/><path d="M8 21h8"/></svg>' +
      '<span>Xem điều luật đầy đủ (L)</span>' +
      '</button>' +
      '</div>' +
      '<p class="slot-question-text">' + escapeHtml(q.question) + '</p>' +
      '</div>' +

      /* 4 Curved 3D Windshield Glass Panes (A · B · C · D) */
      '<div class="windshield-arch-stage" id="cockpit-windshield">' +
      '<div class="slot-options-grid">' + optionsHtml + '</div>' +
      '</div>' +

      /* Open Middle Gap exposing 3D FCU & 6 Glass Cockpit Screens */
      '<div class="cockpit-instrument-gap">' + basisHtml + '</div>' +

      /* Lower Pedestal Console (Slot Machine + Red-Amber Lever) */
      '<div class="cockpit-console" id="cockpit-console">' +
      '<div class="slot-cabinet-row">' +
      '<div class="slot-cabinet' + (qState.winner ? ' is-winner' : '') + '" id="slot-cabinet">' +
      '<div class="slot-reels-wrap">' +
      '<div class="slot-payline" aria-hidden="true"></div>' +
      '<div class="reel-window" id="reel-win-0"><div class="reel-strip" id="reel-strip-0"><div class="reel-item' + idleClass + '">' + escapeHtml(slot1Text) + '</div></div></div>' +
      '<div class="reel-window" id="reel-win-1"><div class="reel-strip" id="reel-strip-1"><div class="reel-item' + idleClass + '">' + escapeHtml(slot2Text) + '</div></div></div>' +
      '<div class="reel-window" id="reel-win-2"><div class="reel-strip" id="reel-strip-2"><div class="reel-item' + idleClass + '">' + escapeHtml(slot3Text) + '</div></div></div>' +
      '</div>' +
      '</div>' +

      '<div class="lever-mount">' +
      '<button class="lever-btn" id="slot-lever-btn" type="button" aria-label="Gạt cần chọn sinh viên"' + (canSpin ? '' : ' disabled') + '>' +
      '<span class="lever-base" aria-hidden="true"></span>' +
      '<span class="lever-arm" aria-hidden="true"><span class="lever-knob"></span></span>' +
      '</button>' +
      '<span class="lever-caption" id="slot-lever-caption">' + (pool.length === 0 ? 'Hết SV' : 'Gạt cần') + '</span>' +
      '</div>' +
      '</div>' +

      '<div class="slot-footer-row">' +
      '<div class="' + statusClass + '" id="slot-status-banner">' + escapeHtml(statusText) + '</div>' +
      '<div class="slot-action-btns">' +
      (pool.length === 0
        ? '<button class="btn-amber" id="slot-btn-refill" type="button">Mở lại vòng quay</button>'
        : '<button class="btn-amber" id="slot-btn-spin" type="button"' + (canSpin ? '' : ' disabled') + '>' + (qState.winner ? 'Quay tiếp (Enter)' : 'Gạt cần quay (Enter)') + '</button>') +
      '<button class="btn-primary" id="slot-btn-reveal" type="button">' + (qState.answerRevealed ? 'Ẩn đáp án' : 'Hiện đáp án &amp; Giải thích pháp lý') + '</button>' +
      '<button class="btn-ghost" id="slot-btn-prev-q" type="button"' + (state.currentQ === 0 ? ' disabled' : '') + '>Câu trước</button>' +
      '<button class="btn-ghost" id="slot-btn-next-q" type="button"' + (state.currentQ >= state.questions.length - 1 ? ' disabled' : '') + '>Câu tiếp</button>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>';

    bindStageEvents();
  }

  function bindStageEvents() {
    var root = state.mountEl;
    if (!root) return;

    root.querySelectorAll('.slot-option').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectOption(btn.getAttribute('data-option-key'));
      });
    });

    var leverBtn = root.querySelector('#slot-lever-btn');
    var spinBtn = root.querySelector('#slot-btn-spin');
    var refillBtn = root.querySelector('#slot-btn-refill');
    var revealBtn = root.querySelector('#slot-btn-reveal');
    var prevQBtn = root.querySelector('#slot-btn-prev-q');
    var nextQBtn = root.querySelector('#slot-btn-next-q');
    var legalBtn = root.querySelector('#slot-btn-legal');
    var muteBtn = root.querySelector('#slot-btn-mute');
    var settingsBtn = root.querySelector('#slot-btn-settings');

    if (leverBtn) leverBtn.addEventListener('click', spin);
    if (legalBtn) {
      legalBtn.addEventListener('click', function () {
        var q = state.questions[state.currentQ];
        if (global.AeroDeck && global.AeroDeck.App && global.AeroDeck.App.openLegalModalForQuiz) {
          global.AeroDeck.App.openLegalModalForQuiz(q);
        }
      });
    }
    if (spinBtn) spinBtn.addEventListener('click', spin);
    if (refillBtn) {
      refillBtn.addEventListener('click', function () {
        state.usedWinners = {};
        render();
      });
    }
    if (revealBtn) {
      revealBtn.addEventListener('click', function () {
        var qs = state.questionStates[state.currentQ];
        if (!qs) return;
        qs.answerRevealed = !qs.answerRevealed;
        if (!qs.answerRevealed) qs.solvedCorrect = false;
        render();
      });
    }
    if (prevQBtn) {
      prevQBtn.addEventListener('click', function () {
        goToQuestion(state.currentQ - 1);
      });
    }
    if (nextQBtn) {
      nextQBtn.addEventListener('click', function () {
        goToQuestion(state.currentQ + 1);
      });
    }
    if (muteBtn) {
      muteBtn.addEventListener('click', function () {
        soundMuted = !soundMuted;
        render();
      });
    }
    if (settingsBtn) {
      settingsBtn.addEventListener('click', openSettingsModal);
    }
  }

  function goToQuestion(idx) {
    if (state.isSpinning) return;
    if (idx < 0 || idx >= state.questions.length) return;
    state.currentQ = idx;
    render();
  }

  function pickRandomValues(field, count, finalValue) {
    var values = [];
    for (var i = 0; i < count - 1; i++) {
      var randStudent = state.roster[cryptoRandomInt(state.roster.length)];
      values.push(randStudent ? randStudent[field] : '—');
    }
    values.push(finalValue);
    return values;
  }

  function spin() {
    initData();
    var qState = state.questionStates[state.currentQ];
    if (!qState || state.isSpinning) return;

    var pool = shuffleArray(getAvailablePool());
    if (pool.length === 0) return;

    state.isSpinning = true;
    qState.hasSpun = true;

    var chosen = pool[cryptoRandomInt(pool.length)];
    var chosenKey = getWinnerKey(chosen);
    if (chosenKey) state.usedWinners[chosenKey] = true;

    var aero = global.AeroDeck || {};
    if (aero.Scene3D && typeof aero.Scene3D.setSlotSpinning === 'function') {
      aero.Scene3D.setSlotSpinning(true);
    }

    playLeverClack();

    var root = state.mountEl;
    var leverBtn = root ? root.querySelector('#slot-lever-btn') : null;
    var spinBtn = root ? root.querySelector('#slot-btn-spin') : null;
    var captionEl = root ? root.querySelector('#slot-lever-caption') : null;
    var statusEl = root ? root.querySelector('#slot-status-banner') : null;
    var cabinetEl = root ? root.querySelector('#slot-cabinet') : null;

    if (leverBtn) {
      leverBtn.disabled = true;
      leverBtn.classList.remove('is-pulled');
      void leverBtn.offsetWidth;
      leverBtn.classList.add('is-pulled');
    }
    if (spinBtn) {
      spinBtn.disabled = true;
      spinBtn.textContent = 'Đang quay...';
    }
    if (captionEl) captionEl.textContent = 'Đang quay';
    if (statusEl) {
      statusEl.className = 'slot-status-banner';
      statusEl.textContent = 'Đang chọn ngẫu nhiên sinh viên cho Câu ' + (state.currentQ + 1) + '...';
    }

    var fields = ['ho', 'dem', 'ten'];
    var durations = [2200, 3400, 4700];
    var spinShakeClasses = ['shake-spin-1', 'shake-spin-2', 'shake-spin-3'];
    var shakeClasses = ['shake-light', 'shake-medium', 'shake-heavy'];
    var shakeIntensities = [0.45, 0.75, 1.0];
    var shakeDurations = [180, 220, 340];
    var itemHeight = 76;
    var stripLen = 42;

    function setContinuousShake(phaseIdx) {
      var stageEl = document.getElementById('slide-stage');
      if (!stageEl) return;
      stageEl.classList.remove('shake-spin-1', 'shake-spin-2', 'shake-spin-3');
      if (phaseIdx >= 0 && spinShakeClasses[phaseIdx]) {
        stageEl.classList.add(spinShakeClasses[phaseIdx]);
        stageEl.setAttribute('data-shake-phase', spinShakeClasses[phaseIdx]);
      } else {
        stageEl.removeAttribute('data-shake-phase');
      }
    }

    function triggerDomShake(stepIdx) {
      var stageEl = document.getElementById('slide-stage');
      var cls = shakeClasses[stepIdx];
      if (stageEl && cls) {
        stageEl.classList.remove('shake-light', 'shake-medium', 'shake-heavy');
        void stageEl.offsetWidth;
        stageEl.classList.add(cls);
        stageEl.setAttribute('data-last-shake', cls);
        var clearClsTimer = setTimeout(function () {
          stageEl.classList.remove(cls);
        }, shakeDurations[stepIdx] + 40);
        state.timers.push(clearClsTimer);
      }
      if (aero.Scene3D && typeof aero.Scene3D.triggerShake === 'function') {
        aero.Scene3D.triggerShake(shakeIntensities[stepIdx]);
      }
    }

    clearSpinTimers();
    setContinuousShake(0);
    if (aero.Scene3D && typeof aero.Scene3D.triggerShake === 'function') {
      aero.Scene3D.triggerShake(0.25);
    }

    fields.forEach(function (field, i) {
      var winEl = root ? root.querySelector('#reel-win-' + i) : null;
      var stripEl = root ? root.querySelector('#reel-strip-' + i) : null;
      if (!winEl || !stripEl) return;

      var items = pickRandomValues(field, stripLen, chosen[field]);
      stripEl.style.transition = 'none';
      stripEl.style.transform = 'translate3d(0, 0, 0)';
      stripEl.innerHTML = items
        .map(function (txt) {
          return '<div class="reel-item">' + escapeHtml(txt) + '</div>';
        })
        .join('');

      winEl.classList.add('is-spinning');
      void stripEl.offsetHeight;

      var targetY = (items.length - 1) * itemHeight;
      stripEl.style.transition =
        'transform ' + durations[i] + 'ms cubic-bezier(0.12, 0.88, 0.2, 1.02)';
      stripEl.style.transform = 'translate3d(0, -' + targetY + 'px, 0)';

      var stopTimer = setTimeout(function () {
        winEl.classList.remove('is-spinning');
        if (i < 2) {
          setContinuousShake(i + 1);
          if (aero.Scene3D && typeof aero.Scene3D.triggerShake === 'function') {
            aero.Scene3D.triggerShake(shakeIntensities[i]);
          }
          playReelStop(i);
        } else {
          setContinuousShake(-1);
          triggerDomShake(i);
        }
      }, durations[i]);
      state.timers.push(stopTimer);
    });

    var pulseTimer1 = setTimeout(function () {
      if (state.isSpinning && aero.Scene3D && typeof aero.Scene3D.triggerShake === 'function') {
        aero.Scene3D.triggerShake(0.35);
      }
    }, 1100);
    var pulseTimer2 = setTimeout(function () {
      if (state.isSpinning && aero.Scene3D && typeof aero.Scene3D.triggerShake === 'function') {
        aero.Scene3D.triggerShake(0.6);
      }
    }, 2800);
    var pulseTimer3 = setTimeout(function () {
      if (state.isSpinning && aero.Scene3D && typeof aero.Scene3D.triggerShake === 'function') {
        aero.Scene3D.triggerShake(0.85);
      }
    }, 4050);
    state.timers.push(pulseTimer1, pulseTimer2, pulseTimer3);

    var doneTimer = setTimeout(function () {
      state.isSpinning = false;
      qState.winner = chosen;
      qState.respinNote = false;
      if (aero.Scene3D && typeof aero.Scene3D.setSlotSpinning === 'function') {
        aero.Scene3D.setSlotSpinning(false);
      }
      playWinChime();

      render();
      var newCab = state.mountEl ? state.mountEl.querySelector('#slot-cabinet') : null;
      if (newCab) {
        newCab.classList.add('is-winner', 'is-winner-flash');
      }
    }, durations[2] + 80);

    state.timers.push(doneTimer);
  }

  /* ---- Settings Modal (Phím R) ---- */
  var modalBound = false;

  function renderRosterPreview(rawText) {
    var list = parseRosterText(rawText);
    var countEl = document.getElementById('roster-count-preview');
    var tbody = document.getElementById('roster-preview-body');
    if (countEl) countEl.textContent = String(list.length);
    if (!tbody) return;

    tbody.innerHTML = list
      .map(function (s, idx) {
        var cls = s.wordCount >= 4 ? ' class="is-four-word"' : '';
        return (
          '<tr' + cls + '>' +
          '<td>' + (idx + 1) + '</td>' +
          '<td>' + escapeHtml(s.ho) + '</td>' +
          '<td>' + escapeHtml(s.dem) + '</td>' +
          '<td>' + escapeHtml(s.ten) + '</td>' +
          '</tr>'
        );
      })
      .join('');
  }

  function bindModalEvents() {
    if (modalBound) return;
    modalBound = true;

    var modal = document.getElementById('settings-modal');
    if (!modal) return;

    var closeBtn = document.getElementById('btn-close-modal');
    var tabs = modal.querySelectorAll('.modal-tab');
    var rosterTa = document.getElementById('roster-textarea');
    var rosterFileInput = document.getElementById('roster-file-input');
    var chkNoRepeat = document.getElementById('chk-no-repeat');
    var btnSaveRoster = document.getElementById('btn-save-roster');
    var btnResetRoster = document.getElementById('btn-reset-roster');
    var btnResetPool = document.getElementById('btn-reset-pool');
    var questionsTa = document.getElementById('questions-textarea');
    var qError = document.getElementById('questions-error');
    var btnSaveQ = document.getElementById('btn-save-questions');
    var btnResetQ = document.getElementById('btn-reset-questions');
    var btnResetSpins = document.getElementById('btn-reset-all-spins');

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        modal.close();
      });
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = tab.getAttribute('data-tab');
        tabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        modal.querySelectorAll('.modal-panel').forEach(function (panel) {
          panel.classList.toggle('is-active', panel.id === 'tab-' + target);
        });
      });
    });

    if (rosterTa) {
      rosterTa.addEventListener('input', function () {
        renderRosterPreview(rosterTa.value);
      });
    }

    if (rosterFileInput) {
      rosterFileInput.addEventListener('change', function (e) {
        var file = e.target.files && e.target.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function (ev) {
          var content = String((ev.target && ev.target.result) || '');
          var lines = content.split(/\r?\n/).filter(function (l) {
            var low = l.trim().toLowerCase();
            return low && low.indexOf('họ và tên') === -1 && low.indexOf('fullname') === -1;
          });
          var cleaned = lines.map(function (l) {
            var parts = l.split(/[,;\t]/).map(function (p) { return p.trim().replace(/^["']|["']$/g, ''); });
            var best = parts[0] || '';
            for (var i = 0; i < parts.length; i++) {
              if (/[a-zA-ZÀ-ỹ]/.test(parts[i]) && parts[i].length >= best.length) {
                best = parts[i];
              }
            }
            return best;
          }).join('\n');
          if (rosterTa) {
            rosterTa.value = cleaned;
            renderRosterPreview(cleaned);
          }
          if (global.AeroDeck && global.AeroDeck.App && global.AeroDeck.App.showToast) {
            global.AeroDeck.App.showToast('Đã nạp ' + parseRosterText(cleaned).length + ' sinh viên từ file ' + file.name, 'success');
          }
        };
        reader.readAsText(file, 'UTF-8');
        rosterFileInput.value = '';
      });
    }

    if (btnSaveRoster) {
      btnSaveRoster.addEventListener('click', function () {
        var parsed = parseRosterText(rosterTa.value);
        if (parsed.length === 0) {
          if (global.AeroDeck && global.AeroDeck.App && global.AeroDeck.App.showToast) {
            global.AeroDeck.App.showToast('Danh sách trống hoặc không hợp lệ — vui lòng nhập ít nhất 1 tên.', 'error');
          }
          return;
        }
        state.roster = parsed;
        state.excludeWinners = Boolean(chkNoRepeat && chkNoRepeat.checked);
        try {
          global.localStorage.setItem(STORAGE_ROSTER_KEY, rosterTa.value);
          global.localStorage.setItem(STORAGE_NO_REPEAT_KEY, String(state.excludeWinners));
        } catch (_) { }
        render();
        modal.close();
        if (global.AeroDeck && global.AeroDeck.App && global.AeroDeck.App.showToast) {
          global.AeroDeck.App.showToast('Đã lưu ' + parsed.length + ' sinh viên vào Slot Machine.', 'success');
        }
      });
    }

    if (btnResetRoster) {
      btnResetRoster.addEventListener('click', function () {
        state.roster = getDefaultRoster();
        state.usedWinners = {};
        try { global.localStorage.removeItem(STORAGE_ROSTER_KEY); } catch (_) { }
        var text = state.roster.map(function (s) { return s.full; }).join('\n');
        if (rosterTa) rosterTa.value = text;
        renderRosterPreview(text);
        render();
      });
    }

    if (btnResetPool) {
      btnResetPool.addEventListener('click', function () {
        state.usedWinners = {};
        render();
        modal.close();
      });
    }

    if (btnSaveQ) {
      btnSaveQ.addEventListener('click', function () {
        if (qError) qError.hidden = true;
        try {
          var arr = JSON.parse(questionsTa.value);
          if (!Array.isArray(arr) || arr.length === 0) {
            throw new Error('Danh sách câu hỏi phải là mảng JSON không rỗng.');
          }
          state.questions = arr.map(normalizeQuestion);
          syncQuestionStates();
          try {
            global.localStorage.setItem(STORAGE_QUESTIONS_KEY, JSON.stringify(state.questions));
          } catch (_) { }
          render();
          modal.close();
        } catch (err) {
          if (qError) {
            qError.textContent = 'Lỗi định dạng JSON: ' + err.message;
            qError.hidden = false;
          }
        }
      });
    }

    if (btnResetQ) {
      btnResetQ.addEventListener('click', function () {
        state.questions = getDefaultQuestions();
        syncQuestionStates();
        try { global.localStorage.removeItem(STORAGE_QUESTIONS_KEY); } catch (_) { }
        if (questionsTa) questionsTa.value = JSON.stringify(state.questions, null, 2);
        render();
      });
    }

    if (btnResetSpins) {
      btnResetSpins.addEventListener('click', function () {
        clearSpinTimers();
        state.isSpinning = false;
        state.usedWinners = {};
        state.questionStates = state.questions.map(createEmptyQuestionState);
        render();
        modal.close();
      });
    }
  }

  function openSettingsModal() {
    initData();
    bindModalEvents();
    var modal = document.getElementById('settings-modal');
    if (!modal) return;

    var rosterTa = document.getElementById('roster-textarea');
    var rosterFileInput = document.getElementById('roster-file-input');
    var chkNoRepeat = document.getElementById('chk-no-repeat');
    var questionsTa = document.getElementById('questions-textarea');

    var rosterText = state.roster.map(function (s) { return s.full; }).join('\n');
    if (rosterTa) rosterTa.value = rosterText;
    if (chkNoRepeat) chkNoRepeat.checked = state.excludeWinners;
    renderRosterPreview(rosterText);

    if (questionsTa) {
      questionsTa.value = JSON.stringify(state.questions, null, 2);
    }

    if (typeof modal.showModal === 'function') {
      if (!modal.open) modal.showModal();
    } else {
      modal.setAttribute('open', 'open');
    }
  }

  function isModalOpen() {
    var modal = document.getElementById('settings-modal');
    return Boolean(modal && modal.open);
  }

  var api = {
    normalizeNameLine: normalizeNameLine,
    splitVietnameseName: splitVietnameseName,
    parseRosterText: parseRosterText,
    render: render,
    spin: spin,
    selectOption: selectOption,
    goToQuestion: goToQuestion,
    openSettingsModal: openSettingsModal,
    isModalOpen: isModalOpen,
    isMuted: function () { return soundMuted; },
    getState: function () { return state; }
  };

  global.AeroDeck = global.AeroDeck || {};
  global.AeroDeck.SlotMachine = api;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
