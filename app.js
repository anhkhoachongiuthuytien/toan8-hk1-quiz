(() => {
  const DATA = window.QUIZ_DATA;
  const STORAGE_SESSION = 'toan8_hk1_active_session_v2';
  const STORAGE_HISTORY = 'toan8_hk1_history_v2';
  const STORAGE_THEME = 'toan8_hk1_theme_v1';

  const LEVEL_NAMES = {
    NB: 'Nhận biết',
    TH: 'Thông hiểu',
    VD: 'Vận dụng',
    VDC: 'Vận dụng cao'
  };

  const MODE_LABELS = {
    full: 'Đề chuẩn đầy đủ (50 câu)',
    ch1: 'Chương 1: Đa thức & hằng đẳng thức',
    ch2: 'Chương 2: Phân thức đại số',
    hard: 'Câu phân loại 8–10 điểm',
    retry: 'Làm lại câu sai'
  };

  const FLAG_ICON_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`;
  const ELIM_ICON_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>`;

  // ==================== STATE ====================
  let state = {
    screen: 'home',       // 'home' | 'quiz' | 'results'
    selectedMode: 'full',
    options: {
      timer: true,
      shuffleQ: false,
      shuffleOpt: false,
      allowTheory: true
    },
    session: null,
    viewMode: 'list',     // 'list' (Azota paper default) | 'focus' (Study4 single-question)
    omrMode: 'grid',      // 'grid' (compact cells with letter) | 'sheet' (Azota A-D bubble rows)
    navFilter: 'all',
    reviewFilter: 'all',
    fontScale: 1,
    timerInterval: null
  };

  const $ = (id) => document.getElementById(id);

  // ==================== HELPERS ====================
  function renderMath(el) {
    if (!el) return;
    if (typeof window.renderMathInElement === 'function') {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false,
        strict: false
      });
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function formatPromptHtml(text) {
    return escapeHtml(text).replace(/\n/g, '<br>');
  }

  function formatScoreVN(num) {
    return num.toFixed(1).replace('.', ',');
  }

  function formatTime(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds));
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  let toastTimer = null;
  function showToast(msg) {
    const t = $('toast');
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add('hidden'), 2600);
  }

  // ==================== THEME & FONT SCALE ====================
  function initTheme() {
    applyTheme(localStorage.getItem(STORAGE_THEME) || 'light');
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    $('icon-moon').classList.toggle('hidden', theme === 'dark');
    $('icon-sun').classList.toggle('hidden', theme !== 'dark');
    localStorage.setItem(STORAGE_THEME, theme);
  }

  function adjustFontScale(delta) {
    state.fontScale = Math.min(1.25, Math.max(0.88, Math.round((state.fontScale + delta) * 100) / 100));
    document.documentElement.style.setProperty('--exam-font-scale', String(state.fontScale));
    showToast(`Cỡ chữ đề thi: ${Math.round(state.fontScale * 100)}%`);
  }

  // ==================== THEORY DRAWER ====================
  function renderTheory() {
    const container = $('theory-content');
    container.innerHTML = DATA.theory.map((ch) => {
      const sectionsHtml = ch.sections.map((sec) => {
        if (sec.formulas) {
          const rows = sec.formulas.map((f, idx) => `
            <div class="formula-row">
              <div class="formula-label">${idx + 1}. ${escapeHtml(f.name)}</div>
              <div class="formula-expr">$${escapeHtml(f.latex)}$</div>
            </div>
          `).join('');
          return `
            <div class="theory-sec">
              <h4>${escapeHtml(sec.heading)}</h4>
              <div class="formula-list">${rows}</div>
            </div>
          `;
        }
        return `
          <div class="theory-sec">
            <h4>${escapeHtml(sec.heading)}</h4>
            <p>${escapeHtml(sec.body)}</p>
          </div>
        `;
      }).join('');
      return `
        <div class="theory-chapter">
          <h3>${escapeHtml(ch.title)}</h3>
          ${sectionsHtml}
        </div>
      `;
    }).join('');
    renderMath(container);
  }

  function openTheory() {
    if (state.screen === 'quiz' && state.session && !state.session.submitted && !state.session.allowTheory) {
      showToast('Chế độ thi hiện tại đã khóa tra cứu Lý thuyết.');
      return;
    }
    $('drawer-theory').classList.remove('hidden');
  }

  function closeTheory() {
    $('drawer-theory').classList.add('hidden');
  }

  // ==================== PERSISTENCE ====================
  function loadHistory() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_HISTORY) || '[]');
    } catch {
      return [];
    }
  }

  function saveHistoryItem(item) {
    const list = loadHistory();
    list.unshift(item);
    localStorage.setItem(STORAGE_HISTORY, JSON.stringify(list.slice(0, 15)));
    renderHistory();
  }

  function renderHistory() {
    const list = loadHistory();
    const container = $('history-list');
    const clearBtn = $('btn-clear-history');
    if (!list.length) {
      clearBtn.classList.add('hidden');
      container.innerHTML = `<div class="empty-box">Chưa có bài nộp nào. Hoàn thành một lượt thi để lưu điểm và theo dõi tiến bộ tại đây.</div>`;
      return;
    }
    clearBtn.classList.remove('hidden');
    container.innerHTML = list.map((h) => `
      <div class="history-row">
        <div>
          <strong>${escapeHtml(h.modeLabel)} — ${h.correct}/${h.total} câu đúng</strong>
          <span>${escapeHtml(h.student)} · ${escapeHtml(h.dateStr)} · Thời gian ${formatTime(h.elapsedSec)}</span>
        </div>
        <div class="history-score">${formatScoreVN(h.score)} điểm</div>
      </div>
    `).join('');
  }

  function saveActiveSession() {
    if (state.session && !state.session.submitted) {
      localStorage.setItem(STORAGE_SESSION, JSON.stringify(state.session));
    }
  }

  function clearActiveSession() {
    localStorage.removeItem(STORAGE_SESSION);
  }

  function checkSavedSession() {
    try {
      const raw = localStorage.getItem(STORAGE_SESSION);
      if (!raw) {
        $('resume-banner').classList.add('hidden');
        return;
      }
      const sess = JSON.parse(raw);
      if (!sess || sess.submitted || !Array.isArray(sess.items) || !sess.items.length) {
        $('resume-banner').classList.add('hidden');
        return;
      }
      const answeredCount = Object.keys(sess.answers || {}).length;
      $('resume-detail').textContent = `${MODE_LABELS[sess.mode] || 'Đề ôn tập'} · Đã chọn ${answeredCount}/${sess.items.length} câu`;
      $('resume-banner').classList.remove('hidden');
    } catch {
      $('resume-banner').classList.add('hidden');
    }
  }

  // ==================== SESSION BUILDER ====================
  function buildSession({ mode, customQuestions = null }) {
    let pool;
    if (customQuestions) {
      pool = customQuestions.slice();
    } else if (mode === 'ch1') {
      pool = DATA.questions.filter((q) => q.chapter === 1);
    } else if (mode === 'ch2') {
      pool = DATA.questions.filter((q) => q.chapter === 2);
    } else if (mode === 'hard') {
      pool = DATA.questions.filter((q) => q.level === 'VD' || q.level === 'VDC');
    } else {
      pool = DATA.questions.slice();
    }

    const shuffledQ = !!(state.options.shuffleQ && !customQuestions);
    if (shuffledQ) pool = shuffleArray(pool);

    const letters = ['A', 'B', 'C', 'D'];
    const items = pool.map((q) => {
      const origKeys = state.options.shuffleOpt ? shuffleArray(letters) : letters.slice();
      const displayOptions = origKeys.map((origKey, idx) => ({
        key: letters[idx],
        origKey,
        text: q.options[origKey]
      }));
      const correctDisplayKey = displayOptions.find((o) => o.origKey === q.answer).key;
      return {
        origId: q.id,
        chapter: q.chapter,
        level: q.level,
        question: q.question,
        displayOptions,
        correctKey: correctDisplayKey,
        explanation: q.explanation
      };
    });

    const totalSec = state.options.timer
      ? Math.max(10, Math.round((items.length / 50) * DATA.durationMinutes)) * 60
      : 0;

    return {
      mode,
      shuffledQ,
      studentName: $('input-name').value.trim() || 'Thí sinh tự do',
      studentClass: $('input-class').value.trim(),
      allowTheory: state.options.allowTheory,
      hasTimer: state.options.timer,
      totalSec,
      remainingSec: totalSec,
      elapsedSec: 0,
      currentIndex: 0,
      items,
      answers: {},     // idx -> 'A'|'B'|'C'|'D'
      flags: {},       // idx -> true
      eliminated: {},  // idx -> { A: true, ... }
      submitted: false
    };
  }

  // ==================== SCREEN CONTROL ====================
  function switchScreen(screenName) {
    state.screen = screenName;
    $('screen-home').classList.toggle('hidden', screenName !== 'home');
    $('screen-quiz').classList.toggle('hidden', screenName !== 'quiz');
    $('screen-results').classList.toggle('hidden', screenName !== 'results');

    const isQuiz = screenName === 'quiz';
    $('exam-status-bar').classList.toggle('hidden', !isQuiz);
    $('font-stepper').classList.toggle('hidden', !isQuiz);
    $('btn-toggle-view').classList.toggle('hidden', !isQuiz);
    $('btn-scratchpad').classList.toggle('hidden', !isQuiz);
    $('btn-submit-top').classList.toggle('hidden', !isQuiz);

    if (!isQuiz) {
      $('scratchpad').classList.add('hidden');
      $('btn-scratchpad').classList.remove('active-tool');
      stopTimer();
    }

    if (screenName === 'home') {
      $('topbar-subtitle').textContent = 'Đề cương ôn tập 50 câu';
      checkSavedSession();
      renderHistory();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startQuizSession(session) {
    if (!session.eliminated) session.eliminated = {};
    state.session = session;
    state.navFilter = 'all';
    state.viewMode = 'list'; // Azota vertical exam paper default
    state.omrMode = 'grid';

    const who = session.studentClass
      ? `${session.studentName} · Lớp ${session.studentClass}`
      : session.studentName;
    $('student-chip').textContent = who;
    $('paper-student-badge').textContent = who;
    $('paper-mode-title').textContent = `${MODE_LABELS[session.mode] || 'Đề ôn tập'} (${session.items.length} câu)`;
    $('topbar-subtitle').textContent = who;

    $('timer-pill').classList.toggle('hidden', !session.hasTimer);
    updateTimerDisplay();
    updateViewModeUI();
    updateOmrModeUI();

    switchScreen('quiz');
    renderQuizAll();
    startTimer();
    saveActiveSession();
  }

  // ==================== TIMER ====================
  function startTimer() {
    stopTimer();
    state.timerInterval = setInterval(() => {
      if (!state.session || state.session.submitted) {
        stopTimer();
        return;
      }
      state.session.elapsedSec += 1;
      if (state.session.hasTimer) {
        state.session.remainingSec -= 1;
        updateTimerDisplay();
        if (state.session.remainingSec <= 0) {
          stopTimer();
          showToast('Hết thời gian làm bài. Hệ thống tự động nộp và chấm điểm.');
          finalizeAndGrade();
          return;
        }
      }
      if (state.session.elapsedSec % 5 === 0) {
        saveActiveSession();
      }
    }, 1000);
  }

  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function updateTimerDisplay() {
    if (!state.session || !state.session.hasTimer) return;
    const rem = state.session.remainingSec;
    $('timer-value').textContent = formatTime(rem);
    const pill = $('timer-pill');
    pill.classList.remove('warning', 'danger');
    if (rem <= 180) pill.classList.add('danger');
    else if (rem <= 600) pill.classList.add('warning');
  }

  // ==================== EXAM RENDERING (ANSWERS STRICTLY HIDDEN) ====================
  function renderOptionMarkup(idx, opt, picked, elimMap) {
    const isSelected = picked === opt.key;
    const isElim = !!(elimMap && elimMap[opt.key]);
    return `
      <div class="option-wrap">
        <button type="button" class="option-btn ${isSelected ? 'selected' : ''} ${isElim ? 'eliminated' : ''}" data-qidx="${idx}" data-key="${opt.key}">
          <span class="opt-bubble">${opt.key}</span>
          <span class="opt-text">${escapeHtml(opt.text)}</span>
        </button>
        <button type="button" class="elim-btn ${isElim ? 'active' : ''}" data-elim-qidx="${idx}" data-elim-key="${opt.key}" title="Gạch bỏ phương án loại trừ" aria-label="Loại trừ đáp án ${opt.key}">
          ${ELIM_ICON_SVG}
        </button>
      </div>
    `;
  }

  function renderQuizAll() {
    updateProgressUI();
    renderNavigator();
    if (state.viewMode === 'focus') {
      renderFocusQuestion();
    } else {
      renderListView();
    }
  }

  function updateProgressUI() {
    const sess = state.session;
    const total = sess.items.length;
    const answered = Object.keys(sess.answers).length;
    const flagged = Object.keys(sess.flags).filter((k) => sess.flags[k]).length;

    $('progress-text').textContent = `${answered}/${total}`;
    $('progress-fill').style.width = `${(answered / total) * 100}%`;
    $('stat-answered').textContent = answered;
    $('stat-unanswered').textContent = total - answered;
    $('stat-flagged').textContent = flagged;
    $('fab-progress').textContent = `${answered}/${total}`;
  }

  function renderListView() {
    const sess = state.session;
    const container = $('list-questions-container');
    let lastLevel = null;
    const blocks = [];

    sess.items.forEach((item, idx) => {
      // Show clear section dividers when in natural blueprint order
      if (!sess.shuffledQ && sess.mode === 'full' && item.level !== lastLevel) {
        lastLevel = item.level;
        blocks.push(`
          <div class="paper-section-divider">
            <span>Phần mức độ: ${LEVEL_NAMES[item.level]}</span>
          </div>
        `);
      }

      const picked = sess.answers[idx];
      const isFlagged = !!sess.flags[idx];
      const elimMap = sess.eliminated[idx] || {};
      const optsHtml = item.displayOptions.map((o) => renderOptionMarkup(idx, o, picked, elimMap)).join('');

      blocks.push(`
        <article class="surface q-card" id="list-q-${idx}">
          <div class="q-head">
            <div class="q-head-left">
              <span class="q-index">Câu ${idx + 1}</span>
              <span class="q-chip">${item.chapter === 1 ? 'Chương 1' : 'Chương 2'}</span>
              <span class="q-chip level-${item.level}">${LEVEL_NAMES[item.level]}</span>
            </div>
            <button type="button" class="flag-toggle ${isFlagged ? 'flagged' : ''}" data-flagidx="${idx}">
              ${FLAG_ICON_SVG}
              <span>${isFlagged ? 'Đã đánh dấu' : 'Đánh dấu'}</span>
            </button>
          </div>
          <div class="q-stem">${formatPromptHtml(item.question)}</div>
          <div class="options-grid">${optsHtml}</div>
        </article>
      `);
    });

    container.innerHTML = blocks.join('');
    bindQuestionInteractions(container, true);
    renderMath(container);
  }

  function renderFocusQuestion() {
    const sess = state.session;
    const idx = sess.currentIndex;
    const item = sess.items[idx];
    const picked = sess.answers[idx];
    const isFlagged = !!sess.flags[idx];
    const elimMap = sess.eliminated[idx] || {};

    $('q-number-badge').textContent = `Câu ${idx + 1} / ${sess.items.length}`;
    $('q-chapter-badge').textContent = item.chapter === 1 ? 'Chương 1: Đa thức' : 'Chương 2: Phân thức';

    const lvl = $('q-level-badge');
    lvl.textContent = LEVEL_NAMES[item.level];
    lvl.className = `q-chip level-${item.level}`;

    $('btn-flag-current').classList.toggle('flagged', isFlagged);
    $('flag-label').textContent = isFlagged ? 'Đã đánh dấu' : 'Đánh dấu';

    $('q-prompt').innerHTML = formatPromptHtml(item.question);

    const optGrid = $('options-grid');
    optGrid.innerHTML = item.displayOptions.map((o) => renderOptionMarkup(idx, o, picked, elimMap)).join('');
    bindQuestionInteractions(optGrid, false);

    $('btn-prev').disabled = idx === 0;
    $('btn-next').textContent = idx === sess.items.length - 1 ? 'Nộp bài & chấm điểm' : 'Câu tiếp theo';

    renderMath($('question-card'));
  }

  function bindQuestionInteractions(root, inListView) {
    root.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qIdx = Number(btn.dataset.qidx);
        const key = btn.dataset.key;
        selectAnswer(qIdx, key, inListView);
      });
    });

    root.querySelectorAll('.elim-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const qIdx = Number(btn.dataset.elimQidx);
        const key = btn.dataset.elimKey;
        toggleEliminate(qIdx, key, inListView);
      });
    });

    if (inListView) {
      root.querySelectorAll('.flag-toggle').forEach((btn) => {
        btn.addEventListener('click', () => {
          toggleFlag(Number(btn.dataset.flagidx), true);
        });
      });
    }
  }

  function renderNavigator() {
    const sess = state.session;
    const grid = $('nav-grid');
    const sheet = $('omr-sheet');
    const gridHtml = [];
    const sheetHtml = [];
    const letters = ['A', 'B', 'C', 'D'];

    sess.items.forEach((_, idx) => {
      const picked = sess.answers[idx];
      const flagged = !!sess.flags[idx];
      if (state.navFilter === 'unanswered' && picked) return;
      if (state.navFilter === 'flagged' && !flagged) return;

      // 1. Compact grid cell (shows "1 B" when answered)
      const classes = ['nav-cell'];
      if (picked) classes.push('answered');
      if (flagged) classes.push('flagged');
      if (state.viewMode === 'focus' && idx === sess.currentIndex) classes.push('current');
      gridHtml.push(`
        <button type="button" class="${classes.join(' ')}" data-idx="${idx}" title="Câu ${idx + 1}${picked ? ' (Đã chọn ' + picked + ')' : ''}">
          <span>${idx + 1}</span>${picked ? `<span class="cell-ans">${picked}</span>` : ''}
        </button>
      `);

      // 2. Azota Bubble Sheet row (direct A B C D selection!)
      const bubbles = letters.map((L) => `
        <button type="button" class="omr-bubble ${picked === L ? 'picked' : ''}" data-omr-idx="${idx}" data-omr-key="${L}" aria-label="Câu ${idx + 1} đáp án ${L}">${L}</button>
      `).join('');
      sheetHtml.push(`
        <div class="omr-row ${flagged ? 'is-flagged' : ''}">
          <button type="button" class="omr-qnum" data-idx="${idx}">Câu ${idx + 1}</button>
          <div class="omr-bubbles">${bubbles}</div>
        </div>
      `);
    });

    const emptyMsg = `<div style="grid-column:1/-1;text-align:center;font-size:0.82rem;color:var(--ink-muted);padding:14px 6px;">Không có câu nào thuộc bộ lọc này.</div>`;
    grid.innerHTML = gridHtml.length ? gridHtml.join('') : emptyMsg;
    sheet.innerHTML = sheetHtml.length ? sheetHtml.join('') : emptyMsg;

    grid.querySelectorAll('.nav-cell').forEach((btn) => {
      btn.addEventListener('click', () => {
        jumpToQuestion(Number(btn.dataset.idx));
        $('quiz-sidebar').classList.remove('mobile-open');
      });
    });

    sheet.querySelectorAll('.omr-qnum').forEach((btn) => {
      btn.addEventListener('click', () => {
        jumpToQuestion(Number(btn.dataset.idx));
        $('quiz-sidebar').classList.remove('mobile-open');
      });
    });

    sheet.querySelectorAll('.omr-bubble').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.omrIdx);
        const key = btn.dataset.omrKey;
        selectAnswer(idx, key, state.viewMode === 'list');
      });
    });
  }

  function selectAnswer(idx, key, inListView = false) {
    // Selecting an eliminated option automatically clears its strikethrough
    if (state.session.eliminated[idx] && state.session.eliminated[idx][key]) {
      delete state.session.eliminated[idx][key];
    }
    state.session.answers[idx] = key;
    state.session.currentIndex = idx;
    saveActiveSession();
    updateProgressUI();
    renderNavigator();

    syncQuestionDomState(idx, inListView);
  }

  function toggleEliminate(idx, key, inListView = false) {
    if (!state.session.eliminated[idx]) state.session.eliminated[idx] = {};
    const next = !state.session.eliminated[idx][key];
    state.session.eliminated[idx][key] = next;
    // If user strikes out currently selected option, deselect it
    if (next && state.session.answers[idx] === key) {
      delete state.session.answers[idx];
      updateProgressUI();
      renderNavigator();
    }
    saveActiveSession();
    syncQuestionDomState(idx, inListView);
  }

  function syncQuestionDomState(idx, inListView) {
    const picked = state.session.answers[idx];
    const elimMap = state.session.eliminated[idx] || {};
    const scope = inListView ? $(`list-q-${idx}`) : (state.session.currentIndex === idx ? $('options-grid') : null);
    if (!scope) return;
    scope.querySelectorAll('.option-btn').forEach((b) => {
      const k = b.dataset.key;
      b.classList.toggle('selected', picked === k);
      b.classList.toggle('eliminated', !!elimMap[k]);
    });
    scope.querySelectorAll('.elim-btn').forEach((b) => {
      const k = b.dataset.elimKey;
      b.classList.toggle('active', !!elimMap[k]);
    });
  }

  function toggleFlag(idx, inListView = false) {
    state.session.flags[idx] = !state.session.flags[idx];
    saveActiveSession();
    updateProgressUI();
    renderNavigator();
    const f = !!state.session.flags[idx];
    if (inListView) {
      const btn = document.querySelector(`[data-flagidx="${idx}"]`);
      if (btn) {
        btn.classList.toggle('flagged', f);
        btn.querySelector('span').textContent = f ? 'Đã đánh dấu' : 'Đánh dấu';
      }
    } else {
      $('btn-flag-current').classList.toggle('flagged', f);
      $('flag-label').textContent = f ? 'Đã đánh dấu' : 'Đánh dấu';
    }
  }

  function jumpToQuestion(idx) {
    state.session.currentIndex = idx;
    if (state.viewMode === 'focus') {
      renderFocusQuestion();
      renderNavigator();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const target = $(`list-q-${idx}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }

  function updateViewModeUI() {
    const isFocus = state.viewMode === 'focus';
    $('focus-view').classList.toggle('hidden', !isFocus);
    $('list-view').classList.toggle('hidden', isFocus);
    $('view-mode-label').textContent = isFocus ? 'Đề đầy đủ' : 'Từng câu';
  }

  function updateOmrModeUI() {
    const isSheet = state.omrMode === 'sheet';
    $('nav-grid').classList.toggle('hidden', isSheet);
    $('omr-sheet').classList.toggle('hidden', !isSheet);
    document.querySelectorAll('[data-omrmode]').forEach((t) => {
      const active = t.dataset.omrmode === state.omrMode;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
  }

  // ==================== SUBMIT & GRADING ====================
  function openSubmitModal() {
    const sess = state.session;
    const total = sess.items.length;
    const answered = Object.keys(sess.answers).length;
    const unanswered = total - answered;
    const flagged = Object.keys(sess.flags).filter((k) => sess.flags[k]).length;

    $('submit-modal-desc').textContent = unanswered > 0
      ? `Bạn còn ${unanswered} câu chưa chọn đáp án. Sau khi nộp bài, hệ thống sẽ chốt điểm và hiển thị toàn bộ đáp án kèm hướng dẫn giải.`
      : 'Bạn đã chọn đủ tất cả câu hỏi. Nhấn "Nộp bài & xem đáp án" để hệ thống chấm điểm và mở khóa lời giải chi tiết.';

    $('submit-modal-stats').innerHTML = `
      <div class="counter-item"><strong>${answered}</strong><span>Đã làm</span></div>
      <div class="counter-item"><strong>${unanswered}</strong><span>Chưa làm</span></div>
      <div class="counter-item warn"><strong>${flagged}</strong><span>Đánh dấu</span></div>
    `;
    $('modal-submit').classList.remove('hidden');
  }

  function closeSubmitModal() {
    $('modal-submit').classList.add('hidden');
  }

  function finalizeAndGrade() {
    closeSubmitModal();
    stopTimer();
    const sess = state.session;
    sess.submitted = true;
    clearActiveSession();

    const total = sess.items.length;
    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    const chStats = { 1: { c: 0, t: 0 }, 2: { c: 0, t: 0 } };
    const lvlStats = { NB: { c: 0, t: 0 }, TH: { c: 0, t: 0 }, VD: { c: 0, t: 0 }, VDC: { c: 0, t: 0 } };

    sess.items.forEach((item, idx) => {
      const picked = sess.answers[idx];
      chStats[item.chapter].t += 1;
      lvlStats[item.level].t += 1;
      if (!picked) {
        skipped += 1;
      } else if (picked === item.correctKey) {
        correct += 1;
        chStats[item.chapter].c += 1;
        lvlStats[item.level].c += 1;
      } else {
        wrong += 1;
      }
    });

    const rawScore = total === 50 ? correct * 0.2 : (correct / total) * 10;
    const score = Math.round(rawScore * 10) / 10;

    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const studentFull = sess.studentClass ? `${sess.studentName} (${sess.studentClass})` : sess.studentName;

    saveHistoryItem({
      modeLabel: MODE_LABELS[sess.mode] || 'Đề ôn tập',
      student: studentFull,
      score,
      correct,
      total,
      elapsedSec: sess.elapsedSec,
      dateStr
    });

    renderResults({ score, correct, wrong, skipped, total, chStats, lvlStats });
    switchScreen('results');
  }

  function renderResults({ score, correct, wrong, skipped, total, chStats, lvlStats }) {
    const sess = state.session;
    $('res-score').textContent = formatScoreVN(score);
    $('res-correct').textContent = correct;
    $('res-wrong').textContent = wrong;
    $('res-skipped').textContent = skipped;
    $('res-time').textContent = formatTime(sess.elapsedSec);

    const who = sess.studentClass
      ? `${sess.studentName} · Lớp ${sess.studentClass}`
      : sess.studentName;
    const pctTotal = Math.round((correct / total) * 100);
    $('res-student-meta').textContent = `${who} · ${MODE_LABELS[sess.mode]} · Chính xác ${correct}/${total} câu (${pctTotal}%)`;

    const gradeEl = $('res-rank-pill');
    gradeEl.className = 'grade-tag';
    if (score >= 8.5) {
      gradeEl.textContent = 'Xếp loại: Giỏi — Xuất sắc';
      gradeEl.classList.add('good');
      $('res-headline').textContent = 'Bài làm đạt kết quả rất cao';
    } else if (score >= 6.5) {
      gradeEl.textContent = 'Xếp loại: Khá';
      $('res-headline').textContent = 'Hoàn thành tốt, có thể nâng điểm thêm';
    } else if (score >= 5.0) {
      gradeEl.textContent = 'Xếp loại: Đạt yêu cầu';
      gradeEl.classList.add('warn');
      $('res-headline').textContent = 'Đã hoàn thành bài kiểm tra';
    } else {
      gradeEl.textContent = 'Cần ôn tập thêm';
      gradeEl.classList.add('low');
      $('res-headline').textContent = 'Cần củng cố lại kiến thức trọng tâm';
    }

    const missedCount = wrong + skipped;
    const retryWrongBtn = $('btn-retry-wrong');
    retryWrongBtn.classList.toggle('hidden', missedCount === 0);
    retryWrongBtn.textContent = `Làm lại ${missedCount} câu chưa đúng`;

    const chRows = [
      { label: 'Chương 1: Đa thức & hằng đẳng thức', ...chStats[1], color: '#1d4ed8' },
      { label: 'Chương 2: Phân thức đại số', ...chStats[2], color: '#0284c7' }
    ].filter((r) => r.t > 0);
    $('analytics-chapters').innerHTML = chRows.map((r) => {
      const pct = Math.round((r.c / r.t) * 100);
      return `
        <div>
          <div class="diag-row-top"><span>${r.label}</span><strong class="mono">${r.c}/${r.t} (${pct}%)</strong></div>
          <div class="diag-track"><div class="diag-fill" style="width:${pct}%;background:${r.color}"></div></div>
        </div>
      `;
    }).join('');

    const lvlRows = [
      { label: 'Nhận biết', ...lvlStats.NB, color: '#15803d' },
      { label: 'Thông hiểu', ...lvlStats.TH, color: '#1d4ed8' },
      { label: 'Vận dụng', ...lvlStats.VD, color: '#d97706' },
      { label: 'Vận dụng cao', ...lvlStats.VDC, color: '#dc2626' }
    ].filter((r) => r.t > 0);
    $('analytics-levels').innerHTML = lvlRows.map((r) => {
      const pct = Math.round((r.c / r.t) * 100);
      return `
        <div>
          <div class="diag-row-top"><span>${r.label}</span><strong class="mono">${r.c}/${r.t} (${pct}%)</strong></div>
          <div class="diag-track"><div class="diag-fill" style="width:${pct}%;background:${r.color}"></div></div>
        </div>
      `;
    }).join('');

    if (missedCount === 0) {
      $('coach-tip').innerHTML = '<strong>Nhận xét:</strong> Bạn trả lời chính xác toàn bộ câu hỏi trong lượt này. Có thể bật tính năng đảo câu hỏi và đảo đáp án ở cổng đề thi để kiểm tra lại tốc độ xử lý.';
    } else {
      const weakestLvl = lvlRows.slice().sort((a, b) => (a.c / a.t) - (b.c / b.t))[0];
      const weakestCh = chRows.slice().sort((a, b) => (a.c / a.t) - (b.c / b.t))[0];
      $('coach-tip').innerHTML = `<strong>Trọng tâm cần xem lại:</strong> Tỉ lệ đúng thấp nhất nằm ở <strong>${weakestCh.label}</strong> và mức <strong>${weakestLvl.label}</strong> (${weakestLvl.c}/${weakestLvl.t} câu đúng). Hãy lọc mục "Câu sai" bên dưới để đọc hướng dẫn giải rồi chọn "Làm lại ${missedCount} câu chưa đúng".`;
    }

    state.reviewFilter = 'all';
    document.querySelectorAll('#review-filters .pill-filter').forEach((b) => {
      b.classList.toggle('active', b.dataset.rfilter === 'all');
    });
    renderReviewPalette();
    renderReviewList();
  }

  function renderReviewPalette() {
    const sess = state.session;
    const grid = $('review-nav-grid');
    grid.innerHTML = sess.items.map((item, idx) => {
      const picked = sess.answers[idx];
      let cls = 'is-skipped';
      if (picked) cls = picked === item.correctKey ? 'is-correct' : 'is-wrong';
      return `<button type="button" class="rev-cell ${cls}" data-ridx="${idx}" title="Câu ${idx + 1}">${idx + 1}</button>`;
    }).join('');

    grid.querySelectorAll('.rev-cell').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ridx = btn.dataset.ridx;
        let el = $(`rev-q-${ridx}`);
        if (!el) {
          state.reviewFilter = 'all';
          document.querySelectorAll('#review-filters .pill-filter').forEach((b) => {
            b.classList.toggle('active', b.dataset.rfilter === 'all');
          });
          renderReviewList();
          el = $(`rev-q-${ridx}`);
        }
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  }

  function renderReviewList() {
    const sess = state.session;
    const container = $('review-list');
    const blocks = [];

    sess.items.forEach((item, idx) => {
      const picked = sess.answers[idx];
      const flagged = !!sess.flags[idx];
      const status = !picked ? 'skipped' : (picked === item.correctKey ? 'correct' : 'wrong');

      if (state.reviewFilter === 'wrong' && status !== 'wrong') return;
      if (state.reviewFilter === 'skipped' && status !== 'skipped') return;
      if (state.reviewFilter === 'correct' && status !== 'correct') return;
      if (state.reviewFilter === 'flagged' && !flagged) return;

      const statusText = status === 'correct'
        ? 'Đúng (+0,2đ)'
        : status === 'wrong'
          ? `Sai — Bạn chọn ${picked}, đáp án đúng ${item.correctKey}`
          : `Chưa làm — Đáp án đúng ${item.correctKey}`;

      const optsHtml = item.displayOptions.map((opt) => {
        const isCorrect = opt.key === item.correctKey;
        const isPicked = opt.key === picked;
        let cls = '';
        let tag = '';
        if (isCorrect) {
          cls = 'opt-correct';
          tag = `<span class="rev-tag right">Đáp án đúng</span>`;
        } else if (isPicked && !isCorrect) {
          cls = 'opt-wrong';
          tag = `<span class="rev-tag picked-wrong">Bạn chọn</span>`;
        }
        return `
          <div class="rev-opt ${cls}">
            <span class="opt-bubble">${opt.key}</span>
            <span class="opt-text">${escapeHtml(opt.text)}</span>
            ${tag}
          </div>
        `;
      }).join('');

      blocks.push(`
        <article class="surface review-card status-${status}" id="rev-q-${idx}">
          <div class="q-head">
            <div class="q-head-left">
              <span class="q-index">Câu ${idx + 1}</span>
              <span class="q-chip">${item.chapter === 1 ? 'Chương 1' : 'Chương 2'}</span>
              <span class="q-chip level-${item.level}">${LEVEL_NAMES[item.level]}</span>
              ${flagged ? '<span class="q-chip">Đã đánh dấu</span>' : ''}
            </div>
            <span class="status-badge ${status}">${statusText}</span>
          </div>
          <div class="q-stem">${formatPromptHtml(item.question)}</div>
          <div class="review-options">${optsHtml}</div>
          <div class="solution-box">
            <strong>Hướng dẫn giải:</strong> ${escapeHtml(item.explanation)}
          </div>
        </article>
      `);
    });

    container.innerHTML = blocks.length
      ? blocks.join('')
      : `<div class="surface empty-box">Không có câu hỏi nào thuộc mục lọc này.</div>`;

    renderMath(container);
  }

  // ==================== SCRATCHPAD ====================
  function initScratchpad() {
    const canvas = $('draw-canvas');
    const ctx = canvas.getContext('2d');
    let drawing = false;
    let color = '#0f172a';
    let erasing = false;

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: (e.clientX - rect.left) * (canvas.width / rect.width),
        y: (e.clientY - rect.top) * (canvas.height / rect.height)
      };
    }

    canvas.addEventListener('pointerdown', (e) => {
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      const p = getPos(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!drawing) return;
      const p = getPos(e);
      ctx.lineWidth = erasing ? 18 : 2.2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = erasing ? '#ffffff' : color;
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });

    const stopDraw = () => { drawing = false; ctx.closePath(); };
    canvas.addEventListener('pointerup', stopDraw);
    canvas.addEventListener('pointercancel', stopDraw);

    document.querySelectorAll('.pen-swatch').forEach((dot) => {
      dot.addEventListener('click', () => {
        erasing = false;
        $('btn-eraser').classList.remove('active');
        color = dot.dataset.color;
        document.querySelectorAll('.pen-swatch').forEach((d) => d.classList.remove('active'));
        dot.classList.add('active');
      });
    });

    $('btn-eraser').addEventListener('click', () => {
      erasing = !erasing;
      $('btn-eraser').classList.toggle('active', erasing);
    });

    $('btn-clear-canvas').addEventListener('click', () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    });

    document.querySelectorAll('[data-sptab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('[data-sptab]').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        const isDraw = tab.dataset.sptab === 'draw';
        $('sp-draw-pane').classList.toggle('hidden', !isDraw);
        $('sp-text-pane').classList.toggle('hidden', isDraw);
      });
    });
  }

  // ==================== EVENTS ====================
  function bindEvents() {
    $('btn-theme').addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });

    $('btn-font-dec').addEventListener('click', () => adjustFontScale(-0.08));
    $('btn-font-inc').addEventListener('click', () => adjustFontScale(0.08));

    $('brand-home-btn').addEventListener('click', () => {
      if (state.screen === 'quiz' && state.session && !state.session.submitted) {
        saveActiveSession();
        showToast('Đã lưu tạm bài làm hiện tại.');
      }
      switchScreen('home');
    });

    document.querySelectorAll('.scope-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        document.querySelectorAll('.scope-option').forEach((c) => c.classList.remove('active'));
        opt.classList.add('active');
        state.selectedMode = opt.dataset.mode;
      });
    });

    $('opt-timer').addEventListener('change', (e) => { state.options.timer = e.target.checked; });
    $('opt-shuffle-q').addEventListener('change', (e) => { state.options.shuffleQ = e.target.checked; });
    $('opt-shuffle-opt').addEventListener('change', (e) => { state.options.shuffleOpt = e.target.checked; });
    $('opt-allow-theory').addEventListener('change', (e) => { state.options.allowTheory = e.target.checked; });

    $('btn-start-quiz').addEventListener('click', () => {
      startQuizSession(buildSession({ mode: state.selectedMode }));
    });

    $('btn-resume').addEventListener('click', () => {
      try {
        const sess = JSON.parse(localStorage.getItem(STORAGE_SESSION));
        if (sess && !sess.submitted) startQuizSession(sess);
      } catch {
        clearActiveSession();
        checkSavedSession();
      }
    });

    $('btn-discard-saved').addEventListener('click', () => {
      clearActiveSession();
      checkSavedSession();
      showToast('Đã hủy bài làm tạm trước đó.');
    });

    $('btn-clear-history').addEventListener('click', () => {
      localStorage.removeItem(STORAGE_HISTORY);
      renderHistory();
      showToast('Đã xóa lịch sử nộp bài.');
    });

    $('btn-theory-open').addEventListener('click', openTheory);
    $('btn-home-theory').addEventListener('click', openTheory);
    $('btn-close-theory').addEventListener('click', closeTheory);
    $('drawer-theory').addEventListener('click', (e) => {
      if (e.target === $('drawer-theory')) closeTheory();
    });

    $('btn-toggle-view').addEventListener('click', () => {
      state.viewMode = state.viewMode === 'list' ? 'focus' : 'list';
      updateViewModeUI();
      renderQuizAll();
    });

    document.querySelectorAll('[data-omrmode]').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.omrMode = tab.dataset.omrmode;
        updateOmrModeUI();
      });
    });

    $('btn-scratchpad').addEventListener('click', () => {
      const hidden = $('scratchpad').classList.toggle('hidden');
      $('btn-scratchpad').classList.toggle('active-tool', !hidden);
    });
    $('btn-close-scratchpad').addEventListener('click', () => {
      $('scratchpad').classList.add('hidden');
      $('btn-scratchpad').classList.remove('active-tool');
    });

    $('btn-prev').addEventListener('click', () => {
      if (state.session.currentIndex > 0) jumpToQuestion(state.session.currentIndex - 1);
    });
    $('btn-next').addEventListener('click', () => {
      if (state.session.currentIndex < state.session.items.length - 1) {
        jumpToQuestion(state.session.currentIndex + 1);
      } else {
        openSubmitModal();
      }
    });
    $('btn-flag-current').addEventListener('click', () => {
      toggleFlag(state.session.currentIndex, false);
    });

    document.querySelectorAll('#nav-filters .pill-filter').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#nav-filters .pill-filter').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.navFilter = btn.dataset.filter;
        renderNavigator();
      });
    });

    $('btn-open-nav').addEventListener('click', () => $('quiz-sidebar').classList.add('mobile-open'));
    $('btn-close-nav').addEventListener('click', () => $('quiz-sidebar').classList.remove('mobile-open'));
    $('quiz-sidebar').addEventListener('click', (e) => {
      if (e.target === $('quiz-sidebar')) $('quiz-sidebar').classList.remove('mobile-open');
    });

    ['btn-submit-top', 'btn-submit-sidebar', 'btn-submit-list-bottom'].forEach((id) => {
      $(id).addEventListener('click', openSubmitModal);
    });
    $('btn-cancel-submit').addEventListener('click', closeSubmitModal);
    $('modal-submit').addEventListener('click', (e) => {
      if (e.target === $('modal-submit')) closeSubmitModal();
    });
    $('btn-confirm-submit').addEventListener('click', finalizeAndGrade);

    document.querySelectorAll('#review-filters .pill-filter').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#review-filters .pill-filter').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.reviewFilter = btn.dataset.rfilter;
        renderReviewList();
      });
    });

    $('btn-retry-wrong').addEventListener('click', () => {
      const sess = state.session;
      const missedOrigIds = new Set();
      sess.items.forEach((item, idx) => {
        const picked = sess.answers[idx];
        if (!picked || picked !== item.correctKey) missedOrigIds.add(item.origId);
      });
      const subset = DATA.questions.filter((q) => missedOrigIds.has(q.id));
      if (!subset.length) return;
      startQuizSession(buildSession({ mode: 'retry', customQuestions: subset }));
      showToast(`Bắt đầu làm lại ${subset.length} câu chưa đúng.`);
    });

    $('btn-retry-all').addEventListener('click', () => {
      startQuizSession(buildSession({ mode: state.session.mode === 'retry' ? 'full' : state.session.mode }));
    });

    $('btn-go-home').addEventListener('click', () => switchScreen('home'));

    // Keyboard shortcuts (Focus mode)
    document.addEventListener('keydown', (e) => {
      if (state.screen !== 'quiz' || !state.session || state.session.submitted) return;
      const tag = (e.target && e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;
      if (!$('modal-submit').classList.contains('hidden')) return;

      if (state.viewMode === 'focus') {
        const k = e.key.toLowerCase();
        const keyMap = { '1': 'A', '2': 'B', '3': 'C', '4': 'D', 'a': 'A', 'b': 'B', 'c': 'C', 'd': 'D' };
        if (keyMap[k]) {
          e.preventDefault();
          selectAnswer(state.session.currentIndex, keyMap[k], false);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          if (state.session.currentIndex < state.session.items.length - 1) {
            jumpToQuestion(state.session.currentIndex + 1);
          }
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          if (state.session.currentIndex > 0) {
            jumpToQuestion(state.session.currentIndex - 1);
          }
        } else if (k === 'f') {
          e.preventDefault();
          toggleFlag(state.session.currentIndex, false);
        }
      }
    });
  }

  // ==================== INIT ====================
  function init() {
    initTheme();
    renderTheory();
    initScratchpad();
    bindEvents();
    checkSavedSession();
    renderHistory();

    window.addEventListener('load', () => {
      renderMath($('theory-content'));
      if (state.screen === 'quiz') renderMath($('screen-quiz'));
      else if (state.screen === 'results') renderMath($('screen-results'));
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
