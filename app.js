(() => {
  const DATA = window.QUIZ_DATA;
  const STORAGE_SESSION = 'toan8_hk1_active_session_v1';
  const STORAGE_HISTORY = 'toan8_hk1_history_v1';
  const STORAGE_THEME = 'toan8_hk1_theme_v1';

  const LEVEL_NAMES = {
    NB: 'Nhận biết',
    TH: 'Thông hiểu',
    VD: 'Vận dụng',
    VDC: 'Vận dụng cao'
  };

  const MODE_LABELS = {
    full: 'Thi chuẩn 50 câu',
    ch1: 'Chương 1: Đa thức',
    ch2: 'Chương 2: Phân thức',
    hard: 'Vận dụng & VDC',
    retry: 'Làm lại câu sai'
  };

  // ==================== STATE ====================
  let state = {
    screen: 'home', // 'home' | 'quiz' | 'results'
    selectedMode: 'full',
    studentName: '',
    studentClass: '',
    options: {
      timer: true,
      shuffleQ: false,
      shuffleOpt: false,
      allowTheory: true
    },
    // Active exam session
    session: null,
    viewMode: 'focus', // 'focus' | 'list'
    navFilter: 'all',
    reviewFilter: 'all',
    timerInterval: null
  };

  // ==================== DOM HELPERS ====================
  const $ = (id) => document.getElementById(id);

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
    // Preserve paragraphs separated by newlines cleanly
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

  // ==================== THEME ====================
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_THEME) || 'light';
    applyTheme(saved);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    $('theme-icon').textContent = theme === 'dark' ? '☀️' : '🌙';
    localStorage.setItem(STORAGE_THEME, theme);
  }

  // ==================== THEORY DRAWER ====================
  function renderTheory() {
    const container = $('theory-content');
    container.innerHTML = DATA.theory.map((ch) => {
      const sectionsHtml = ch.sections.map((sec) => {
        if (sec.formulas) {
          const cards = sec.formulas.map((f, idx) => `
            <div class="formula-card">
              <div class="formula-name">${idx + 1}. ${escapeHtml(f.name)}</div>
              <div class="formula-math">$${escapeHtml(f.latex)}$</div>
            </div>
          `).join('');
          return `
            <div class="theory-sec">
              <h4>${escapeHtml(sec.heading)}</h4>
              <div class="formula-cards">${cards}</div>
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
      showToast('🔒 Bạn đã tắt xem Lý thuyết cho lượt thi nghiêm túc này!');
      return;
    }
    $('drawer-theory').classList.remove('hidden');
  }

  function closeTheory() {
    $('drawer-theory').classList.add('hidden');
  }

  // ==================== HISTORY & PERSISTENCE ====================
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
    localStorage.setItem(STORAGE_HISTORY, JSON.stringify(list.slice(0, 12)));
    renderHistory();
  }

  function renderHistory() {
    const list = loadHistory();
    const container = $('history-list');
    const clearBtn = $('btn-clear-history');
    if (!list.length) {
      clearBtn.classList.add('hidden');
      container.innerHTML = `<div class="empty-state">Chưa có lượt làm bài nào. Hãy thử sức để ghi kỷ lục đầu tiên nhé!</div>`;
      return;
    }
    clearBtn.classList.remove('hidden');
    container.innerHTML = list.map((h) => `
      <div class="history-item">
        <div class="history-left">
          <strong>${escapeHtml(h.modeLabel)} · ${h.correct}/${h.total} câu đúng</strong>
          <span>${escapeHtml(h.student)} · ${escapeHtml(h.dateStr)} · ${formatTime(h.elapsedSec)}</span>
        </div>
        <div class="history-score">${formatScoreVN(h.score)}đ</div>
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

  // ==================== BUILD SESSION ====================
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

    if (state.options.shuffleQ && !customQuestions) {
      pool = shuffleArray(pool);
    }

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
      studentName: $('input-name').value.trim() || 'Học sinh lớp 8',
      studentClass: $('input-class').value.trim(),
      allowTheory: state.options.allowTheory,
      hasTimer: state.options.timer,
      totalSec,
      remainingSec: totalSec,
      elapsedSec: 0,
      currentIndex: 0,
      items,
      answers: {}, // index -> 'A'|'B'|'C'|'D'
      flags: {},   // index -> true
      submitted: false
    };
  }

  // ==================== SCREEN SWITCHING ====================
  function switchScreen(screenName) {
    state.screen = screenName;
    $('screen-home').classList.toggle('hidden', screenName !== 'home');
    $('screen-quiz').classList.toggle('hidden', screenName !== 'quiz');
    $('screen-results').classList.toggle('hidden', screenName !== 'results');

    const isQuiz = screenName === 'quiz';
    $('exam-status-bar').classList.toggle('hidden', !isQuiz);
    $('btn-toggle-view').classList.toggle('hidden', !isQuiz);
    $('btn-scratchpad').classList.toggle('hidden', !isQuiz);
    $('btn-submit-top').classList.toggle('hidden', !isQuiz);

    if (!isQuiz) {
      $('scratchpad').classList.add('hidden');
      $('btn-scratchpad').classList.remove('active-tool');
      stopTimer();
    }

    if (screenName === 'home') {
      checkSavedSession();
      renderHistory();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== START / RESUME QUIZ ====================
  function startQuizSession(session) {
    state.session = session;
    state.navFilter = 'all';
    state.viewMode = 'focus';
    updateViewModeUI();

    const who = session.studentClass
      ? `${session.studentName} · Lớp ${session.studentClass}`
      : session.studentName;
    $('student-chip').textContent = who;

    // Show/hide timer pill
    $('timer-pill').classList.toggle('hidden', !session.hasTimer);
    updateTimerDisplay();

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
          showToast('⏰ Đã hết thời gian làm bài! Hệ thống tự động nộp và chấm điểm.');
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

  // ==================== RENDER QUIZ (ANSWERS STRICTLY HIDDEN) ====================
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

    $('progress-text').textContent = `${answered} / ${total}`;
    $('progress-fill').style.width = `${(answered / total) * 100}%`;
    $('stat-answered').textContent = answered;
    $('stat-unanswered').textContent = total - answered;
    $('stat-flagged').textContent = flagged;
    $('fab-progress').textContent = `${answered}/${total}`;
  }

  function renderFocusQuestion() {
    const sess = state.session;
    const idx = sess.currentIndex;
    const item = sess.items[idx];
    const picked = sess.answers[idx];
    const isFlagged = !!sess.flags[idx];

    $('q-number-badge').textContent = `Câu ${idx + 1} / ${sess.items.length}`;
    $('q-chapter-badge').textContent = item.chapter === 1 ? 'Chương 1 · Đa thức' : 'Chương 2 · Phân thức';

    const lvlBadge = $('q-level-badge');
    lvlBadge.textContent = LEVEL_NAMES[item.level];
    lvlBadge.className = `q-meta-badge level-${item.level}`;

    const flagBtn = $('btn-flag-current');
    flagBtn.classList.toggle('flagged', isFlagged);
    $('flag-label').textContent = isFlagged ? 'Đã gắn cờ' : 'Xem lại';

    const promptEl = $('q-prompt');
    promptEl.innerHTML = formatPromptHtml(item.question);

    const optGrid = $('options-grid');
    optGrid.innerHTML = item.displayOptions.map((opt) => `
      <button type="button" class="option-btn ${picked === opt.key ? 'selected' : ''}" data-key="${opt.key}">
        <span class="option-letter">${opt.key}</span>
        <span class="option-content">${escapeHtml(opt.text)}</span>
      </button>
    `).join('');

    optGrid.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => selectAnswer(idx, btn.dataset.key));
    });

    $('btn-prev').disabled = idx === 0;
    const nextBtn = $('btn-next');
    if (idx === sess.items.length - 1) {
      nextBtn.textContent = '📩 Nộp bài & Chấm điểm';
    } else {
      nextBtn.textContent = 'Câu tiếp theo →';
    }

    renderMath($('question-card'));
  }

  function renderListView() {
    const sess = state.session;
    const container = $('list-questions-container');
    container.innerHTML = sess.items.map((item, idx) => {
      const picked = sess.answers[idx];
      const isFlagged = !!sess.flags[idx];
      const optsHtml = item.displayOptions.map((opt) => `
        <button type="button" class="option-btn ${picked === opt.key ? 'selected' : ''}" data-qidx="${idx}" data-key="${opt.key}">
          <span class="option-letter">${opt.key}</span>
          <span class="option-content">${escapeHtml(opt.text)}</span>
        </button>
      `).join('');

      return `
        <article class="card question-card" id="list-q-${idx}">
          <div class="q-header">
            <div class="q-badges">
              <span class="q-number-badge">Câu ${idx + 1}</span>
              <span class="q-meta-badge">${item.chapter === 1 ? 'Chương 1 · Đa thức' : 'Chương 2 · Phân thức'}</span>
              <span class="q-meta-badge level-${item.level}">${LEVEL_NAMES[item.level]}</span>
            </div>
            <button type="button" class="flag-btn ${isFlagged ? 'flagged' : ''}" data-flagidx="${idx}">
              <span>🚩</span>
              <span>${isFlagged ? 'Đã gắn cờ' : 'Xem lại'}</span>
            </button>
          </div>
          <div class="q-prompt">${formatPromptHtml(item.question)}</div>
          <div class="options-grid">${optsHtml}</div>
        </article>
      `;
    }).join('');

    container.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qIdx = Number(btn.dataset.qidx);
        const key = btn.dataset.key;
        selectAnswer(qIdx, key, true);
      });
    });

    container.querySelectorAll('.flag-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qIdx = Number(btn.dataset.flagidx);
        toggleFlag(qIdx, true);
      });
    });

    renderMath(container);
  }

  function renderNavigator() {
    const sess = state.session;
    const grid = $('nav-grid');
    const html = [];
    sess.items.forEach((_, idx) => {
      const answered = !!sess.answers[idx];
      const flagged = !!sess.flags[idx];
      if (state.navFilter === 'unanswered' && answered) return;
      if (state.navFilter === 'flagged' && !flagged) return;
      const classes = ['nav-dot'];
      if (answered) classes.push('answered');
      if (flagged) classes.push('flagged');
      if (state.viewMode === 'focus' && idx === sess.currentIndex) classes.push('current');
      html.push(`<button type="button" class="${classes.join(' ')}" data-idx="${idx}">${idx + 1}</button>`);
    });

    grid.innerHTML = html.length
      ? html.join('')
      : `<div style="grid-column:1/-1;text-align:center;font-size:0.82rem;color:var(--text-light);padding:12px;">Không có câu nào trong mục này</div>`;

    grid.querySelectorAll('.nav-dot').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        jumpToQuestion(idx);
        $('quiz-sidebar').classList.remove('mobile-open');
      });
    });
  }

  function selectAnswer(idx, key, inListView = false) {
    state.session.answers[idx] = key;
    state.session.currentIndex = idx;
    saveActiveSession();
    updateProgressUI();
    renderNavigator();

    if (inListView) {
      const card = $(`list-q-${idx}`);
      if (card) {
        card.querySelectorAll('.option-btn').forEach((b) => {
          b.classList.toggle('selected', b.dataset.key === key);
        });
      }
    } else {
      $('options-grid').querySelectorAll('.option-btn').forEach((b) => {
        b.classList.toggle('selected', b.dataset.key === key);
      });
    }
  }

  function toggleFlag(idx, inListView = false) {
    state.session.flags[idx] = !state.session.flags[idx];
    saveActiveSession();
    updateProgressUI();
    renderNavigator();
    if (inListView) {
      const btn = document.querySelector(`[data-flagidx="${idx}"]`);
      if (btn) {
        const f = !!state.session.flags[idx];
        btn.classList.toggle('flagged', f);
        btn.querySelector('span:last-child').textContent = f ? 'Đã gắn cờ' : 'Xem lại';
      }
    } else {
      const f = !!state.session.flags[idx];
      $('btn-flag-current').classList.toggle('flagged', f);
      $('flag-label').textContent = f ? 'Đã gắn cờ' : 'Xem lại';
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
    const isList = state.viewMode === 'list';
    $('focus-view').classList.toggle('hidden', isList);
    $('list-view').classList.toggle('hidden', !isList);
    $('view-mode-icon').textContent = isList ? '🎯' : '📄';
    $('view-mode-label').textContent = isList ? 'Từng câu' : 'Tất cả câu';
  }

  // ==================== SUBMIT & GRADING ====================
  function openSubmitModal() {
    const sess = state.session;
    const total = sess.items.length;
    const answered = Object.keys(sess.answers).length;
    const unanswered = total - answered;
    const flagged = Object.keys(sess.flags).filter((k) => sess.flags[k]).length;

    let desc = 'Sau khi nộp bài, hệ thống sẽ chấm điểm ngay và mở khóa toàn bộ đáp án cùng hướng dẫn giải chi tiết.';
    if (unanswered > 0) {
      desc = `Bạn vẫn còn ${unanswered} câu chưa chọn đáp án. Bạn có chắc muốn chốt nộp bài và mở khóa đáp án ngay không?`;
    }
    $('submit-modal-desc').textContent = desc;
    $('submit-modal-stats').innerHTML = `
      <div class="stat-mini"><strong>${answered}</strong><span>Đã làm</span></div>
      <div class="stat-mini"><strong>${unanswered}</strong><span>Bỏ trống</span></div>
      <div class="stat-mini flagged"><strong>${flagged}</strong><span>Đánh dấu</span></div>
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

    // Save history
    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const studentFull = sess.studentClass ? `${sess.studentName} (${sess.studentClass})` : sess.studentName;
    saveHistoryItem({
      modeLabel: MODE_LABELS[sess.mode] || 'Ôn tập',
      student: studentFull,
      score,
      correct,
      total,
      elapsedSec: sess.elapsedSec,
      dateStr
    });

    renderResults({ score, correct, wrong, skipped, total, chStats, lvlStats });
    switchScreen('results');

    if (score >= 5) {
      launchConfetti(score >= 8 ? 130 : 65);
    }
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
    $('res-student-meta').textContent = `${who} · ${MODE_LABELS[sess.mode]} (${total} câu) · Đạt ${Math.round((correct / total) * 100)}%`;

    // Rank & Color
    const ring = $('score-ring-fg');
    const circumference = 2 * Math.PI * 68;
    const offset = circumference * (1 - score / 10);
    let rankText, headline, ringColor;
    if (score >= 9) {
      rankText = '👑 Thủ Khoa Đại Số';
      headline = 'Xuất sắc vượt trội! Bạn nắm cực chắc kiến thức!';
      ringColor = '#10b981';
    } else if (score >= 8) {
      rankText = '🌟 Chiến Thần Hằng Đẳng Thức';
      headline = 'Rất giỏi! Chỉ thêm vài câu vận dụng cao nữa là chạm 10!';
      ringColor = '#10b981';
    } else if (score >= 6.5) {
      rankText = '🚀 Học Sinh Khá Nổi Bật';
      headline = 'Làm tốt lắm! Xem lại các câu sai bên dưới để bứt phá nhé!';
      ringColor = '#4f46e5';
    } else if (score >= 5) {
      rankText = '💪 Đang Trên Đà Tiến Bộ';
      headline = 'Hoàn thành bài thi! Hãy chữa kỹ các câu sai và thử lại nào!';
      ringColor = '#f59e0b';
    } else {
      rankText = '🌱 Khởi Động Ôn Tập';
      headline = 'Đừng nản nhé! Mở Tóm tắt Lý thuyết và chữa từng câu bên dưới!';
      ringColor = '#ef4444';
    }

    $('res-rank-pill').textContent = rankText;
    $('res-headline').textContent = headline;
    ring.style.stroke = ringColor;
    ring.style.strokeDashoffset = circumference;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        ring.style.strokeDashoffset = offset;
      });
    });

    // Retry wrong button visibility
    const retryWrongBtn = $('btn-retry-wrong');
    const missedCount = wrong + skipped;
    retryWrongBtn.classList.toggle('hidden', missedCount === 0);
    retryWrongBtn.textContent = `🔁 Làm lại ${missedCount} câu sai / bỏ trống`;

    // Analytics: Chapters
    const chRows = [
      { label: 'Chương 1: Đa thức & Hằng đẳng thức', ...chStats[1], color: '#4f46e5' },
      { label: 'Chương 2: Phân thức đại số', ...chStats[2], color: '#06b6d4' }
    ].filter((r) => r.t > 0);
    $('analytics-chapters').innerHTML = chRows.map((r) => {
      const pct = Math.round((r.c / r.t) * 100);
      return `
        <div>
          <div class="ab-row-top"><span>${r.label}</span><strong>${r.c}/${r.t} (${pct}%)</strong></div>
          <div class="ab-track"><div class="ab-fill" style="width:${pct}%;background:${r.color}"></div></div>
        </div>
      `;
    }).join('');

    // Analytics: Levels
    const lvlRows = [
      { label: 'Nhận biết', ...lvlStats.NB, color: '#10b981' },
      { label: 'Thông hiểu', ...lvlStats.TH, color: '#3b82f6' },
      { label: 'Vận dụng', ...lvlStats.VD, color: '#f59e0b' },
      { label: 'Vận dụng cao', ...lvlStats.VDC, color: '#ef4444' }
    ].filter((r) => r.t > 0);
    $('analytics-levels').innerHTML = lvlRows.map((r) => {
      const pct = Math.round((r.c / r.t) * 100);
      return `
        <div>
          <div class="ab-row-top"><span>${r.label}</span><strong>${r.c}/${r.t} (${pct}%)</strong></div>
          <div class="ab-track"><div class="ab-fill" style="width:${pct}%;background:${r.color}"></div></div>
        </div>
      `;
    }).join('');

    // Personalized Coach Tip
    let tip = '';
    if (missedCount === 0) {
      tip = '🎉 Tuyệt đối 100%! Bạn đã chinh phục trọn vẹn tất cả các câu hỏi trong bộ đề này. Hãy thử bật tính năng Xáo trộn câu & đáp án để kiểm tra lại phản xạ nhé!';
    } else {
      const weakestLvl = lvlRows.slice().sort((a, b) => (a.c / a.t) - (b.c / b.t))[0];
      const weakestCh = chRows.slice().sort((a, b) => (a.c / a.t) - (b.c / b.t))[0];
      tip = `💡 <strong>Gợi ý ôn tập:</strong> Phần cần chú ý nhất của bạn hiện tại là <strong>${weakestCh.label}</strong> và nhóm câu <strong>${weakestLvl.label}</strong> (${weakestLvl.c}/${weakestLvl.t} đúng). Đọc kỹ hướng dẫn giải bên dưới rồi bấm <em>"Làm lại ${missedCount} câu sai / bỏ trống"</em> để nâng điểm ngay!`;
    }
    $('coach-tip').innerHTML = tip;

    // Render Review Map & List (NOW UNLOCKED!)
    state.reviewFilter = 'all';
    document.querySelectorAll('#review-filters .filter-chip').forEach((b) => {
      b.classList.toggle('active', b.dataset.rfilter === 'all');
    });
    renderReviewMap();
    renderReviewList();
  }

  function renderReviewMap() {
    const sess = state.session;
    const grid = $('review-nav-grid');
    grid.innerHTML = sess.items.map((item, idx) => {
      const picked = sess.answers[idx];
      let cls = 'is-skipped';
      if (picked) cls = picked === item.correctKey ? 'is-correct' : 'is-wrong';
      return `<button type="button" class="rev-dot ${cls}" data-ridx="${idx}" title="Câu ${idx + 1}">${idx + 1}</button>`;
    }).join('');

    grid.querySelectorAll('.rev-dot').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ridx = btn.dataset.ridx;
        // If filtered out, switch back to 'all' first
        let el = $(`rev-q-${ridx}`);
        if (!el) {
          state.reviewFilter = 'all';
          document.querySelectorAll('#review-filters .filter-chip').forEach((b) => {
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
    const html = [];

    sess.items.forEach((item, idx) => {
      const picked = sess.answers[idx];
      const flagged = !!sess.flags[idx];
      const status = !picked ? 'skipped' : (picked === item.correctKey ? 'correct' : 'wrong');

      if (state.reviewFilter === 'wrong' && status !== 'wrong') return;
      if (state.reviewFilter === 'skipped' && status !== 'skipped') return;
      if (state.reviewFilter === 'correct' && status !== 'correct') return;
      if (state.reviewFilter === 'flagged' && !flagged) return;

      const statusLabel = status === 'correct'
        ? '✅ Chính xác (+0,2đ)'
        : status === 'wrong'
          ? `❌ Sai (Bạn chọn ${picked} · Đáp án đúng: ${item.correctKey})`
          : `⬜ Chưa trả lời (Đáp án đúng: ${item.correctKey})`;

      const optsHtml = item.displayOptions.map((opt) => {
        const isCorrect = opt.key === item.correctKey;
        const isPicked = opt.key === picked;
        let optCls = '';
        let tagHtml = '';
        if (isCorrect) {
          optCls = 'opt-correct';
          tagHtml = `<span class="opt-tag right">✓ Đáp án đúng</span>`;
        } else if (isPicked && !isCorrect) {
          optCls = 'opt-wrong';
          tagHtml = `<span class="opt-tag picked-wrong">✗ Bạn chọn</span>`;
        }
        return `
          <div class="rev-opt ${optCls}">
            <span class="option-letter">${opt.key}</span>
            <span class="option-content">${escapeHtml(opt.text)}</span>
            ${tagHtml}
          </div>
        `;
      }).join('');

      html.push(`
        <article class="card review-card status-${status}" id="rev-q-${idx}">
          <div class="q-header">
            <div class="q-badges">
              <span class="q-number-badge">Câu ${idx + 1}</span>
              <span class="q-meta-badge">${item.chapter === 1 ? 'Chương 1 · Đa thức' : 'Chương 2 · Phân thức'}</span>
              <span class="q-meta-badge level-${item.level}">${LEVEL_NAMES[item.level]}</span>
              ${flagged ? '<span class="q-meta-badge">🚩 Đã gắn cờ</span>' : ''}
            </div>
            <span class="status-pill ${status}">${statusLabel}</span>
          </div>
          <div class="q-prompt">${formatPromptHtml(item.question)}</div>
          <div class="review-options">${optsHtml}</div>
          <div class="explanation-box">
            <strong>💡 Hướng dẫn giải:</strong> ${escapeHtml(item.explanation)}
          </div>
        </article>
      `);
    });

    container.innerHTML = html.length
      ? html.join('')
      : `<div class="card" style="padding:28px;text-align:center;color:var(--text-light);">Không có câu hỏi nào thuộc bộ lọc này!</div>`;

    renderMath(container);
  }

  // ==================== SCRATCHPAD (DRAWING + NOTES) ====================
  function initScratchpad() {
    const canvas = $('draw-canvas');
    const ctx = canvas.getContext('2d');
    let drawing = false;
    let color = '#1e293b';
    let erasing = false;

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      return {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY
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
      ctx.lineWidth = erasing ? 18 : 2.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = erasing ? '#ffffff' : color;
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });

    const stopDraw = () => { drawing = false; ctx.closePath(); };
    canvas.addEventListener('pointerup', stopDraw);
    canvas.addEventListener('pointercancel', stopDraw);

    document.querySelectorAll('.color-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        erasing = false;
        $('btn-eraser').classList.remove('active');
        color = dot.dataset.color;
        document.querySelectorAll('.color-dot').forEach((d) => d.classList.remove('active'));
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

    document.querySelectorAll('.sp-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.sp-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        const isDraw = tab.dataset.sptab === 'draw';
        $('sp-draw-pane').classList.toggle('hidden', !isDraw);
        $('sp-text-pane').classList.toggle('hidden', isDraw);
      });
    });
  }

  // ==================== CONFETTI ====================
  function launchConfetti(count = 100) {
    const canvas = $('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 160,
      w: 7 + Math.random() * 6,
      h: 4 + Math.random() * 5,
      vx: (Math.random() - 0.5) * 4,
      vy: 2.5 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1
    }));

    let frames = 0;
    function tick() {
      frames += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.rot += p.vrot;
        if (frames > 95) p.alpha -= 0.015;
        if (p.alpha > 0 && p.y < canvas.height + 40) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      }
      if (alive) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
  }

  // ==================== EVENT LISTENERS ====================
  function bindEvents() {
    // Theme toggle
    $('btn-theme').addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });

    // Home brand button
    $('brand-home-btn').addEventListener('click', () => {
      if (state.screen === 'quiz' && state.session && !state.session.submitted) {
        saveActiveSession();
        showToast('💾 Đã tự động lưu bài làm dở của bạn!');
      }
      switchScreen('home');
    });

    // Mode selection cards
    document.querySelectorAll('.mode-card').forEach((card) => {
      card.addEventListener('click', () => {
        document.querySelectorAll('.mode-card').forEach((c) => c.classList.remove('active'));
        card.classList.add('active');
        state.selectedMode = card.dataset.mode;
      });
    });

    // Option switches
    $('opt-timer').addEventListener('change', (e) => { state.options.timer = e.target.checked; });
    $('opt-shuffle-q').addEventListener('change', (e) => { state.options.shuffleQ = e.target.checked; });
    $('opt-shuffle-opt').addEventListener('change', (e) => { state.options.shuffleOpt = e.target.checked; });
    $('opt-allow-theory').addEventListener('change', (e) => { state.options.allowTheory = e.target.checked; });

    // Start new quiz
    $('btn-start-quiz').addEventListener('click', () => {
      const sess = buildSession({ mode: state.selectedMode });
      startQuizSession(sess);
    });

    // Resume / Discard saved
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
      showToast('Đã xóa bài làm dở.');
    });

    // Clear history
    $('btn-clear-history').addEventListener('click', () => {
      localStorage.removeItem(STORAGE_HISTORY);
      renderHistory();
      showToast('Đã xóa lịch sử làm bài.');
    });

    // Theory Drawer
    $('btn-theory-open').addEventListener('click', openTheory);
    $('btn-home-theory').addEventListener('click', openTheory);
    $('btn-close-theory').addEventListener('click', closeTheory);
    $('drawer-theory').addEventListener('click', (e) => {
      if (e.target === $('drawer-theory')) closeTheory();
    });

    // View mode toggle
    $('btn-toggle-view').addEventListener('click', () => {
      state.viewMode = state.viewMode === 'focus' ? 'list' : 'focus';
      updateViewModeUI();
      renderQuizAll();
    });

    // Scratchpad toggle
    $('btn-scratchpad').addEventListener('click', () => {
      const sp = $('scratchpad');
      const open = sp.classList.toggle('hidden');
      $('btn-scratchpad').classList.toggle('active-tool', !open);
    });
    $('btn-close-scratchpad').addEventListener('click', () => {
      $('scratchpad').classList.add('hidden');
      $('btn-scratchpad').classList.remove('active-tool');
    });

    // Question navigation (Focus mode)
    $('btn-prev').addEventListener('click', () => {
      if (state.session.currentIndex > 0) {
        jumpToQuestion(state.session.currentIndex - 1);
      }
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

    // Nav filters
    document.querySelectorAll('#nav-filters .filter-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#nav-filters .filter-chip').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.navFilter = btn.dataset.filter;
        renderNavigator();
      });
    });

    // Mobile nav drawer
    $('btn-open-nav').addEventListener('click', () => $('quiz-sidebar').classList.add('mobile-open'));
    $('btn-close-nav').addEventListener('click', () => $('quiz-sidebar').classList.remove('mobile-open'));
    $('quiz-sidebar').addEventListener('click', (e) => {
      if (e.target === $('quiz-sidebar')) $('quiz-sidebar').classList.remove('mobile-open');
    });

    // Submit triggers
    ['btn-submit-top', 'btn-submit-sidebar', 'btn-submit-list-top', 'btn-submit-list-bottom'].forEach((id) => {
      $(id).addEventListener('click', openSubmitModal);
    });
    $('btn-cancel-submit').addEventListener('click', closeSubmitModal);
    $('modal-submit').addEventListener('click', (e) => {
      if (e.target === $('modal-submit')) closeSubmitModal();
    });
    $('btn-confirm-submit').addEventListener('click', finalizeAndGrade);

    // Review filters
    document.querySelectorAll('#review-filters .filter-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#review-filters .filter-chip').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.reviewFilter = btn.dataset.rfilter;
        renderReviewList();
      });
    });

    // Post-result actions
    $('btn-retry-wrong').addEventListener('click', () => {
      const sess = state.session;
      const missedOrigIds = new Set();
      sess.items.forEach((item, idx) => {
        const picked = sess.answers[idx];
        if (!picked || picked !== item.correctKey) missedOrigIds.add(item.origId);
      });
      const subset = DATA.questions.filter((q) => missedOrigIds.has(q.id));
      if (!subset.length) return;
      const newSess = buildSession({ mode: 'retry', customQuestions: subset });
      startQuizSession(newSess);
      showToast(`🔁 Bắt đầu làm lại ${subset.length} câu cần cải thiện!`);
    });

    $('btn-retry-all').addEventListener('click', () => {
      const newSess = buildSession({ mode: state.session.mode === 'retry' ? 'full' : state.session.mode });
      startQuizSession(newSess);
    });

    $('btn-go-home').addEventListener('click', () => switchScreen('home'));

    // Keyboard shortcuts in Focus mode
    document.addEventListener('keydown', (e) => {
      if (state.screen !== 'quiz' || !state.session || state.session.submitted) return;
      const tag = (e.target && e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;
      if (!$('modal-submit').classList.contains('hidden')) return;

      const k = e.key.toLowerCase();
      if (state.viewMode === 'focus') {
        const keyMap = { '1': 'A', '2': 'B', '3': 'C', '4': 'D', 'a': 'A', 'b': 'B', 'c': 'C', 'd': 'D' };
        if (keyMap[k]) {
          e.preventDefault();
          selectAnswer(state.session.currentIndex, keyMap[k]);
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
          toggleFlag(state.session.currentIndex);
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

    // Ensure KaTeX renders once deferred scripts finish loading
    window.addEventListener('load', () => {
      renderMath($('theory-content'));
      if (state.screen === 'quiz') {
        renderMath($('screen-quiz'));
      } else if (state.screen === 'results') {
        renderMath($('screen-results'));
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
