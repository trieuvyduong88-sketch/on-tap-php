/* ==========================================================================
   Ôn tập PHP — Interactive Spaced-Repetition Study Workbench
   120 verified questions · 7 chapters · Local GSAP 3.15.1 (Flip + CustomEase)
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "php_mastery_v1";
  const DAY_MS = 86400000;
  const MIN_MS = 60000;
  const BANK_BATCH = 24;

  const CHAPTERS = window.PHP_CHAPTERS || [];
  const QUESTIONS = window.PHP_QUESTIONS || [];
  const Q_BY_ID = new Map(QUESTIONS.map((q) => [q.id, q]));
  const CHAPTER_BY_ID = new Map(CHAPTERS.map((c) => [c.id, c]));

  // Register local GSAP plugins safely
  const hasGsap = typeof window.gsap !== "undefined";
  const hasFlip = typeof window.Flip !== "undefined";
  const hasCustomEase = typeof window.CustomEase !== "undefined";
  let activeGsapCtx = null;

  if (hasGsap) {
    const plugins = [];
    if (hasFlip) plugins.push(window.Flip);
    if (hasCustomEase) plugins.push(window.CustomEase);
    if (plugins.length) window.gsap.registerPlugin(...plugins);
    if (hasCustomEase) {
      window.CustomEase.create("swissOut", "0.16, 1, 0.3, 1");
    }
  }

  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function clearGsapContext() {
    if (activeGsapCtx) {
      activeGsapCtx.revert();
      activeGsapCtx = null;
    }
  }

  // ---- Icons (uniform Lucide stroke 1.75, zero emojis) ----
  const ICONS = {
    bookmark: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>`,
    bookmarkFill: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>`,
    arrowRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>`,
    arrowLeft: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>`,
    check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
    x: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,
    shuffle: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"></polyline><line x1="4" y1="20" x2="21" y2="3"></line><polyline points="21 16 21 21 16 21"></polyline><line x1="15" y1="15" x2="21" y2="21"></line><line x1="4" y1="4" x2="9" y2="9"></line></svg>`,
    search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,
    rotate: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>`,
    eye: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`,
    eyeOff: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`,
  };

  // ---- Utilities ----
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function todayKey(offsetDays = 0) {
    const d = new Date(Date.now() + offsetDays * DAY_MS);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function formatTimer(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function formatRelativeDate(ts) {
    if (!ts) return "—";
    const diff = ts - Date.now();
    if (diff <= 0) return "Đến hạn ngay";
    if (diff < 60 * MIN_MS) return `${Math.max(1, Math.round(diff / MIN_MS))} phút`;
    if (diff < DAY_MS) return `${Math.round(diff / (60 * MIN_MS))} giờ`;
    return `${Math.round(diff / DAY_MS)} ngày`;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Lightweight calm PHP/HTML/SQL syntax highlighter (tokenizes raw text FIRST, then escapes HTML)
  const RAW_TOKEN_RE = /(<\?php|\?>|\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\$[a-zA-Z_][a-zA-Z0-9_]*|<\/?(?:form|input|button|b|p|br|div|span)\b|\b(?:if|else|elseif|for|foreach|while|do|switch|case|default|break|continue|as|function|static|global|const|return|new|echo|print|include|require|SELECT|FROM|WHERE|SET|UPDATE|COUNT|AS|LIMIT|OFFSET|CREATE|DATABASE|INSERT|INTO|VALUES|ORDER|BY)\b|\b(?:isset|unset|empty|count|array|array_push|array_pop|explode|implode|substr|str_replace|str_word_count|ucfirst|ucwords|gettype|settype|var_dump|print_r|is_array|define|filter_var|fopen|fwrite|fclose|file_exists|basename|getimagesize|move_uploaded_file|mysqli_connect|mysqli_select_db|mysqli_query|mysqli_num_rows|mysqli_fetch_assoc|mysqli_fetch_row|session_start|session_destroy|setcookie|time|round|PDO)\b|\b\d+(?:\.\d+)?\b)/g;
  const FN_SET = new Set([
    "isset", "unset", "empty", "count", "array", "array_push", "array_pop", "explode", "implode",
    "substr", "str_replace", "str_word_count", "ucfirst", "ucwords", "gettype", "settype",
    "var_dump", "print_r", "is_array", "define", "filter_var", "fopen", "fwrite", "fclose",
    "file_exists", "basename", "getimagesize", "move_uploaded_file", "mysqli_connect",
    "mysqli_select_db", "mysqli_query", "mysqli_num_rows", "mysqli_fetch_assoc", "mysqli_fetch_row",
    "session_start", "session_destroy", "setcookie", "time", "round", "PDO",
  ]);

  function highlightCode(raw) {
    const src = String(raw ?? "");
    let out = "";
    let last = 0;
    RAW_TOKEN_RE.lastIndex = 0;
    let m;
    while ((m = RAW_TOKEN_RE.exec(src)) !== null) {
      if (m.index > last) out += escapeHtml(src.slice(last, m.index));
      const tok = m[0];
      let cls = "tok-kw";
      if (tok === "<?php" || tok === "?>" || tok.startsWith("<")) cls = "tok-tag";
      else if (tok.startsWith("//") || tok.startsWith("/*")) cls = "tok-com";
      else if (tok.startsWith('"') || tok.startsWith("'")) cls = "tok-str";
      else if (tok.startsWith("$")) cls = "tok-var";
      else if (/^\d/.test(tok)) cls = "tok-num";
      else if (FN_SET.has(tok)) cls = "tok-fn";
      out += `<span class="${cls}">${escapeHtml(tok)}</span>`;
      last = m.index + tok.length;
    }
    if (last < src.length) out += escapeHtml(src.slice(last));
    return out;
  }

  function renderSegments(segments, compact = false) {
    const cls = compact ? "code-block code-block-compact" : "code-block";
    return segments
      .map((seg, idx) => {
        if (seg.type === "code") {
          return `<pre class="${cls}"><code>${highlightCode(seg.value)}</code></pre>`;
        }
        const afterCode = idx > 0 && segments[idx - 1].type === "code";
        return `<p class="q-stem${afterCode ? " q-stem-after-code" : ""}">${escapeHtml(seg.value)}</p>`;
      })
      .join("");
  }

  // ---- Progress Store (localStorage) ----
  function defaultState() {
    const theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    return {
      version: 1,
      progress: {}, // { [id]: { attempts, correct, wrong, streak, lastResult, lastSeen, flagged, box, ease, intervalDays, dueAt } }
      dailyLog: {}, // { "YYYY-MM-DD": count }
      examHistory: [], // [{ date, score, total, minutes, label }]
      settings: {
        theme,
        shuffleQ: false,
        shuffleOpt: false,
        sound: false,
        bankShowAnswers: true,
        flashShowOptions: false,
        overviewBatchSize: 20,
        practiceBatchSize: 20,
        flashBatchSize: 20,
        cramBatchSize: 20,
        cramMask: false,
      },
      cramDone: {}, // { [id]: true }
    };
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      return {
        ...base,
        ...parsed,
        settings: { ...base.settings, ...(parsed.settings || {}) },
        progress: parsed.progress && typeof parsed.progress === "object" ? parsed.progress : {},
        dailyLog: parsed.dailyLog && typeof parsed.dailyLog === "object" ? parsed.dailyLog : {},
        examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
        cramDone: parsed.cramDone && typeof parsed.cramDone === "object" ? parsed.cramDone : {},
      };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage full or unavailable
    }
  }

  function getProg(id) {
    if (!state.progress[id]) {
      return {
        attempts: 0,
        correct: 0,
        wrong: 0,
        streak: 0,
        lastResult: null,
        lastSeen: 0,
        flagged: false,
        box: 0,
        ease: 2.5,
        intervalDays: 0,
        dueAt: 0,
      };
    }
    return state.progress[id];
  }

  function ensureProg(id) {
    if (!state.progress[id]) {
      state.progress[id] = getProg(id);
    }
    return state.progress[id];
  }

  function isMastered(p) {
    return p.box >= 2 || (p.streak >= 2 && p.lastResult === "correct");
  }

  function isWeak(p) {
    return p.attempts > 0 && (p.lastResult === "wrong" || p.wrong > p.correct);
  }

  function isDue(p) {
    return p.attempts > 0 && p.dueAt > 0 && p.dueAt <= Date.now();
  }

  function recordAttempt(id, correct) {
    const p = ensureProg(id);
    p.attempts += 1;
    p.lastSeen = Date.now();
    p.lastResult = correct ? "correct" : "wrong";

    if (correct) {
      p.correct += 1;
      p.streak += 1;
      p.box = Math.min(4, p.box + 1);
      const intervals = [0, 1, 3, 7, 14];
      p.intervalDays = intervals[p.box] || 14;
      p.dueAt = Date.now() + p.intervalDays * DAY_MS;
    } else {
      p.wrong += 1;
      p.streak = 0;
      p.box = 0;
      p.intervalDays = 0;
      p.dueAt = Date.now() + 10 * MIN_MS;
    }

    const dk = todayKey();
    state.dailyLog[dk] = (state.dailyLog[dk] || 0) + 1;
    saveState();
    playTone(correct);
    updateGlobalProgressChrome();
  }

  // SM-2 confidence fine-tune: quality 1=Quên, 2=Khó, 3=Ổn, 4=Rất dễ
  function applySrsGrade(id, quality) {
    const p = ensureProg(id);
    p.lastSeen = Date.now();
    if (quality === 1) {
      p.box = 0;
      p.streak = 0;
      p.ease = Math.max(1.3, p.ease - 0.2);
      p.intervalDays = 0;
      p.dueAt = Date.now() + 10 * MIN_MS;
      p.lastResult = "wrong";
    } else if (quality === 2) {
      p.box = Math.max(1, Math.min(4, p.box));
      p.ease = Math.max(1.3, p.ease - 0.12);
      p.intervalDays = 1;
      p.dueAt = Date.now() + 1 * DAY_MS;
      if (p.attempts === 0) {
        p.attempts = 1;
        p.correct = 1;
        p.lastResult = "correct";
      }
    } else if (quality === 3) {
      p.box = Math.min(4, Math.max(1, p.box + 1));
      const baseDays = [1, 1, 3, 7, 14][p.box];
      p.intervalDays = Math.max(2, Math.round(baseDays * (p.ease / 2.5)));
      p.dueAt = Date.now() + p.intervalDays * DAY_MS;
      if (p.attempts === 0) {
        p.attempts = 1;
        p.correct = 1;
        p.lastResult = "correct";
      }
    } else {
      p.box = Math.min(4, Math.max(2, p.box + 2));
      p.ease = Math.min(3.0, p.ease + 0.15);
      p.intervalDays = Math.max(7, Math.round((p.intervalDays || 4) * p.ease));
      p.dueAt = Date.now() + p.intervalDays * DAY_MS;
      if (p.attempts === 0) {
        p.attempts = 1;
        p.correct = 1;
        p.lastResult = "correct";
      }
    }
    const dk = todayKey();
    state.dailyLog[dk] = (state.dailyLog[dk] || 0) + 1;
    saveState();
    updateGlobalProgressChrome();
  }

  function toggleFlag(id) {
    const p = ensureProg(id);
    p.flagged = !p.flagged;
    saveState();
    showToast(p.flagged ? `Đã đánh dấu Câu ${id}` : `Đã bỏ đánh dấu Câu ${id}`);
    return p.flagged;
  }

  function computeStats() {
    let attempted = 0;
    let mastered = 0;
    let weak = 0;
    let due = 0;
    let flagged = 0;
    let totalCorrect = 0;
    let totalAttempts = 0;

    for (const q of QUESTIONS) {
      const p = getProg(q.id);
      if (p.attempts > 0) attempted += 1;
      if (isMastered(p)) mastered += 1;
      if (isWeak(p)) weak += 1;
      if (isDue(p)) due += 1;
      if (p.flagged) flagged += 1;
      totalCorrect += p.correct;
      totalAttempts += p.attempts;
    }

    // Daily streak
    let streakDays = 0;
    for (let i = 0; i < 365; i++) {
      const count = state.dailyLog[todayKey(-i)] || 0;
      if (count > 0) {
        streakDays += 1;
      } else if (i === 0) {
        // Still allow counting yesterday's streak if user hasn't studied yet today
        continue;
      } else {
        break;
      }
    }

    const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
    const todayCount = state.dailyLog[todayKey()] || 0;

    return {
      total: QUESTIONS.length,
      attempted,
      mastered,
      masteredPct: Math.round((mastered / QUESTIONS.length) * 100),
      weak,
      due,
      flagged,
      accuracy,
      todayCount,
      streakDays,
    };
  }

  // Optional gentle Web Audio feedback (off by default)
  let audioCtx = null;
  function playTone(ok) {
    if (!state.settings.sound) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = ok ? 587 : 260;
      gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.14);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.15);
    } catch {
      // Ignore audio failures
    }
  }

  // ---- Toast ----
  function showToast(msg) {
    const region = document.getElementById("toast-region");
    if (!region) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    region.appendChild(el);
    if (hasGsap && !reducedMotion()) {
      window.gsap.fromTo(el, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.22, ease: "power3.out" });
    }
    setTimeout(() => {
      if (hasGsap && !reducedMotion()) {
        window.gsap.to(el, {
          opacity: 0,
          y: 6,
          duration: 0.18,
          onComplete: () => el.remove(),
        });
      } else {
        el.remove();
      }
    }, 2200);
  }

  // ---- Runtime App State ----
  let currentView = "overview";
  const practice = {
    chapter: "all",
    status: "all", // all | new | weak | due | mastered | flagged | supp
    pool: QUESTIONS.map((q) => q.id),
    batchSize: state.settings.practiceBatchSize ?? 20, // 0 = all, or 20 / 40 / 60
    batchIndex: 0,
    queue: QUESTIONS.slice(0, (state.settings.practiceBatchSize ?? 20) || QUESTIONS.length).map((q) => q.id),
    index: 0,
    answers: {}, // { [id]: { picked, correct, optionOrder, graded } }
  };

  const exam = {
    mode: "setup", // setup | active | result
    presetCount: 40,
    presetMinutes: 30,
    chapter: "all",
    queue: [],
    index: 0,
    answers: {}, // { [id]: "A".."D" }
    flags: {},
    startedAt: 0,
    endsAt: 0,
    totalSeconds: 0,
    timerId: null,
    resultFilter: "all", // all | wrong | blank | flagged
    lastSummary: null,
  };

  const flash = {
    chapter: "all",
    deck: "all", // all | due | weak | flagged | new
    pool: QUESTIONS.map((q) => q.id),
    batchSize: state.settings.flashBatchSize ?? 20,
    batchIndex: 0,
    queue: QUESTIONS.slice(0, (state.settings.flashBatchSize ?? 20) || QUESTIONS.length).map((q) => q.id),
    index: 0,
    flipped: false,
    sessionGraded: 0,
  };

  const bank = {
    query: "",
    chapter: "all",
    status: "all", // all | mastered | weak | due | flagged | supp | note
    renderedCount: BANK_BATCH,
    observer: null,
  };

  const cram = {
    tab: "sheet", // sheet | collisions
    filter: "all", // all | safe | trap | dup | todo
    chapter: "all",
    batchSize: state.settings.cramBatchSize ?? 20,
    batchIndex: 0,
    revealed: {}, // temporary reveals when cramMask is ON
  };

  // Precompute answer duplicates & cross-question collisions live from QUESTIONS
  function analyzeAnswerCollisions() {
    const norm = (s) => String(s ?? "").replace(/\s+/g, " ").trim().toLowerCase();
    const byRight = new Map();
    const byWrong = new Map();

    for (const q of QUESTIONS) {
      const rightTxt = q.options[q.answer].text;
      const rk = norm(rightTxt);
      if (!byRight.has(rk)) byRight.set(rk, { label: rightTxt, rightIds: [] });
      byRight.get(rk).rightIds.push(q.id);

      for (const k of ["A", "B", "C", "D"]) {
        if (k === q.answer) continue;
        const wk = norm(q.options[k].text);
        if (!byWrong.has(wk)) byWrong.set(wk, []);
        byWrong.get(wk).push(q.id);
      }
    }

    const qMeta = new Map(); // id -> { dupRightWith: [], wrongIn: [], isTrap, isDup }
    for (const q of QUESTIONS) {
      const rk = norm(q.options[q.answer].text);
      const dupRightWith = byRight.get(rk).rightIds.filter((id) => id !== q.id);
      const wrongIn = Array.from(new Set((byWrong.get(rk) || []).filter((id) => id !== q.id))).sort((a, b) => a - b);
      qMeta.set(q.id, {
        dupRightWith,
        wrongIn,
        isDup: dupRightWith.length > 0,
        isTrap: wrongIn.length > 0,
      });
    }

    const groups = [];
    for (const [k, info] of byRight.entries()) {
      const wrongSet = Array.from(new Set((byWrong.get(k) || []).filter((id) => !info.rightIds.includes(id)))).sort((a, b) => a - b);
      if (info.rightIds.length > 1 || wrongSet.length > 0) {
        groups.push({
          key: k,
          label: info.label,
          rightIds: info.rightIds.slice().sort((a, b) => a - b),
          wrongIds: wrongSet,
        });
      }
    }
    groups.sort((a, b) => (b.wrongIds.length + b.rightIds.length) - (a.wrongIds.length + a.rightIds.length));

    const safeCount = QUESTIONS.filter((q) => !qMeta.get(q.id).isTrap && !qMeta.get(q.id).isDup).length;
    const trapCount = QUESTIONS.filter((q) => qMeta.get(q.id).isTrap).length;
    const dupCount = QUESTIONS.filter((q) => qMeta.get(q.id).isDup).length;

    return { qMeta, groups, safeCount, trapCount, dupCount };
  }

  const COLLISIONS = analyzeAnswerCollisions();

  // ---- Theme ----
  function applyTheme(theme) {
    state.settings.theme = theme;
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    saveState();
    const sun = document.getElementById("theme-icon-sun");
    const moon = document.getElementById("theme-icon-moon");
    const lbl = document.getElementById("theme-label");
    if (theme === "dark") {
      if (sun) sun.hidden = true;
      if (moon) moon.hidden = false;
      if (lbl) lbl.textContent = "Giao diện sáng";
    } else {
      if (sun) sun.hidden = false;
      if (moon) moon.hidden = true;
      if (lbl) lbl.textContent = "Giao diện tối";
    }
  }

  // ---- Global Chrome Update ----
  function updateGlobalProgressChrome() {
    const s = computeStats();
    const mLbl = document.getElementById("rail-mastered-label");
    const mPct = document.getElementById("rail-mastered-pct");
    const mFill = document.getElementById("rail-meter-fill");
    const wStat = document.getElementById("rail-wrong-stat");
    const stStat = document.getElementById("rail-streak-stat");
    const dueBadge = document.getElementById("nav-due-count");

    if (mLbl) mLbl.textContent = `${s.mastered} / ${s.total} câu thuộc`;
    if (mPct) mPct.textContent = `${s.masteredPct}%`;
    if (mFill) mFill.style.transform = `scaleX(${s.mastered / s.total})`;
    if (wStat) wStat.textContent = `${s.weak} cần ôn`;
    if (stStat) stStat.textContent = `Chuỗi ${s.streakDays} ngày`;
    if (dueBadge) {
      const pending = s.due + s.weak;
      dueBadge.hidden = pending === 0;
      dueBadge.textContent = pending > 99 ? "99+" : String(pending);
    }
  }

  function moveNavIndicator(activeBtn) {
    const ind = document.getElementById("nav-indicator");
    const nav = document.getElementById("rail-nav");
    if (!ind || !nav || !activeBtn) return;
    const navRect = nav.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const y = btnRect.top - navRect.top + (btnRect.height - 20) / 2;
    if (hasGsap && !reducedMotion()) {
      window.gsap.to(ind, { y, opacity: 1, duration: 0.28, ease: "swissOut" });
    } else {
      ind.style.transform = `translateY(${y}px)`;
      ind.style.opacity = "1";
    }
  }

  const VIEW_META = {
    overview: ["Tổng quan", "120 câu hỏi trắc nghiệm PHP · Nguồn đã loại trùng"],
    practice: ["Luyện tập", "Lặp lại ngắt quãng & giải thích chi tiết từng câu"],
    exam: ["Thi thử", "Mô phỏng đề thi bấm giờ, chấm điểm theo chương"],
    flashcard: ["Flashcard", "Ôn phản xạ nhanh bằng thẻ lật 3D"],
    cram: ["Học vẹt", "Chỉ nhớ cặp từ khóa → đáp án đúng & tránh bẫy trùng"],
    quick: ["Tìm nhanh", "Gõ từ khóa hoặc mã câu — chỉ hiện câu hỏi và đáp án đúng"],
    bank: ["Tra cứu", "Tìm kiếm toàn văn 120 câu, mã PHP và ghi chú kỹ thuật"],
  };

  function setView(view, opts = {}) {
    if (!VIEW_META[view]) view = "overview";
    clearGsapContext();
    if (currentView === "bank" && view !== "bank" && bank.observer) {
      bank.observer.disconnect();
      bank.observer = null;
    }
    currentView = view;

    // Close mobile rail if open
    closeMobileRail();

    document.querySelectorAll(".nav-item").forEach((btn) => {
      const active = btn.dataset.view === view;
      btn.classList.toggle("is-active", active);
      if (active) moveNavIndicator(btn);
    });

    document.querySelectorAll(".view").forEach((sec) => {
      const match = sec.id === `view-${view}`;
      sec.hidden = !match;
      sec.classList.toggle("is-active", match);
    });

    const [t, sub] = VIEW_META[view];
    document.getElementById("topbar-title").textContent = t;
    document.getElementById("topbar-subtitle").textContent = sub;

    if (view === "overview") renderOverview();
    if (view === "practice") renderPractice();
    if (view === "exam") renderExam();
    if (view === "flashcard") renderFlashcard();
    if (view === "cram") renderCram();
    if (view === "quick") renderQuickSearch();
    if (view === "bank") renderBank();

    if (!opts.skipScroll) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  function animateViewEntrance(container) {
    if (!hasGsap || !container) return;
    activeGsapCtx = window.gsap.context(() => {
      const mm = window.gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        window.gsap.from("[data-reveal]", {
          opacity: 0,
          scale: 0.992,
          duration: 0.34,
          stagger: 0.04,
          ease: hasCustomEase ? "swissOut" : "power3.out",
          clearProps: "transform,opacity",
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        window.gsap.set("[data-reveal]", { opacity: 1, scale: 1 });
      });
    }, container);
  }

  // ---- Ultra-fast diacritic-insensitive Vietnamese Search Engine ----
  function stripVi(str) {
    return String(str ?? "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase();
  }

  const SEARCH_INDEX = QUESTIONS.map((q) => {
    const qText = q.segments.map((s) => s.value).join("\n");
    const ansText = q.options[q.answer].text;
    return {
      q,
      qText,
      qNorm: qText.toLowerCase(),
      qFold: stripVi(qText).replace(/\s+/g, " "),
      ansNorm: ansText.toLowerCase(),
      ansFold: stripVi(ansText).replace(/\s+/g, " "),
    };
  });

  function searchQuestionsFast(rawQuery) {
    const raw = String(rawQuery ?? "").trim();
    if (!raw) return [];
    const qNorm = raw.toLowerCase();
    const qFold = stripVi(raw).replace(/\s+/g, " ").trim();
    const tokens = qFold.split(" ").filter(Boolean);
    const idMatch = qFold.match(/^(?:c|cau\s*)(\d+)$/) || (/^\d+$/.test(qFold) ? [null, qFold] : null);
    const ttMatch = qFold.match(/^tt\s*(\d+)$/);
    const wantedNum = idMatch ? Number(idMatch[1]) : null;
    const wantedTt = ttMatch ? Number(ttMatch[1]) : null;

    const scored = [];
    for (const entry of SEARCH_INDEX) {
      let score = 0;
      const { q } = entry;

      if (wantedTt !== null && q.tt === wantedTt) score = Math.max(score, 1000);
      if (wantedNum !== null && q.id === wantedNum) score = Math.max(score, 1000);
      if (wantedNum !== null && q.tt === wantedNum) score = Math.max(score, 900);

      // Exact phrase match in question prose/code (highest text signal)
      if (entry.qNorm.includes(qNorm)) {
        score = Math.max(score, 560);
      } else if (qFold.length >= 2 && entry.qFold.includes(qFold)) {
        score = Math.max(score, 500);
      } else if (tokens.length > 0 && tokens.every((t) => entry.qFold.includes(t))) {
        // Every query token appears inside question/code
        score = Math.max(score, 320 + tokens.filter((t) => entry.qNorm.includes(t)).length * 10);
      } else if (qFold.length >= 2 && entry.ansFold.includes(qFold)) {
        // Match inside the RIGHT answer only (never wrong distractors)
        score = Math.max(score, 220);
      } else if (tokens.length > 0 && tokens.every((t) => entry.qFold.includes(t) || entry.ansFold.includes(t))) {
        score = Math.max(score, 160);
      } else if (tokens.length >= 2) {
        const hitCount = tokens.filter((t) => entry.qFold.includes(t)).length;
        if (hitCount >= Math.ceil(tokens.length * 0.6)) {
          score = Math.max(score, 50 + hitCount * 20);
        }
      }

      if (score > 0) scored.push({ q, score });
    }

    scored.sort((a, b) => b.score - a.score || a.q.id - b.q.id);
    return scored.map((x) => x.q);
  }

  // Highlight query tokens while preserving original Vietnamese diacritics
  function highlightQueryText(raw, query) {
    const src = String(raw ?? "").normalize("NFC");
    const qFold = stripVi(query || "").trim();
    if (!qFold) return escapeHtml(src);
    const tokens = Array.from(new Set(qFold.split(/\s+/).filter((t) => t.length >= 2 || /^\d+$/.test(t))));
    if (!tokens.length) return escapeHtml(src);

    const chars = Array.from(src);
    const folded = chars.map((ch) => stripVi(ch)).join("");
    // Build mask only if 1:1 char length matches
    if (folded.length !== chars.length) return escapeHtml(src);

    const mark = new Uint8Array(chars.length);
    for (const tok of tokens) {
      let from = 0;
      while (from < folded.length) {
        const idx = folded.indexOf(tok, from);
        if (idx === -1) break;
        for (let i = idx; i < idx + tok.length; i++) mark[i] = 1;
        from = idx + tok.length;
      }
    }

    let out = "";
    let inMark = false;
    for (let i = 0; i < chars.length; i++) {
      if (mark[i] && !inMark) {
        out += '<mark class="qs-hl">';
        inMark = true;
      } else if (!mark[i] && inMark) {
        out += "</mark>";
        inMark = false;
      }
      out += escapeHtml(chars[i]);
    }
    if (inMark) out += "</mark>";
    return out;
  }

  // ---- Helper: Filter questions ----
  function filterQuestions(chapter, status, query = "") {
    const qLower = query.trim().toLowerCase();
    return QUESTIONS.filter((q) => {
      if (chapter !== "all" && q.chapter !== chapter) return false;
      const p = getProg(q.id);
      if (status === "new" && p.attempts > 0) return false;
      if (status === "weak" && !isWeak(p)) return false;
      if (status === "due" && !isDue(p)) return false;
      if (status === "mastered" && !isMastered(p)) return false;
      if (status === "flagged" && !p.flagged) return false;
      if (status === "supp" && !q.supplemented) return false;
      if (status === "note" && !q.note) return false;
      if (qLower) {
        const hay = `${q.searchText} câu ${q.id} tt ${q.tt}`.toLowerCase();
        return hay.includes(qLower);
      }
      return true;
    });
  }

  // ---- Helper: Batch / Chunk slicing (20 / 40 / 60 / all) ----
  function getBatchMeta(pool, batchSize, batchIndex) {
    const total = pool.length;
    if (!batchSize || batchSize <= 0 || total === 0) {
      return { totalParts: 1, index: 0, start: 0, end: total, slice: pool.slice() };
    }
    const totalParts = Math.max(1, Math.ceil(total / batchSize));
    const safeIdx = Math.max(0, Math.min(totalParts - 1, batchIndex));
    const start = safeIdx * batchSize;
    const end = Math.min(total, start + batchSize);
    return { totalParts, index: safeIdx, start, end, slice: pool.slice(start, end) };
  }

  function buildBatchBarHtml(prefix, pool, batchSize, batchIndex) {
    const meta = getBatchMeta(pool, batchSize, batchIndex);
    const sizeBtns = [
      [0, "Tất cả"],
      [20, "20"],
      [40, "40"],
      [60, "60"],
    ]
      .map(
        ([sz, lbl]) =>
          `<button type="button" class="chip${batchSize === sz ? " is-active" : ""}" data-${prefix}-bsize="${sz}">${lbl}</button>`
      )
      .join("");

    let navRight = `<span class="batch-label tabular">Đang mở trọn ${pool.length} câu</span>`;
    if (batchSize > 0 && meta.totalParts > 1) {
      const opts = [];
      for (let i = 0; i < meta.totalParts; i++) {
        const s = i * batchSize;
        const e = Math.min(pool.length, s + batchSize);
        const sub = pool.slice(s, e);
        const done = sub.filter((id) => isMastered(getProg(id))).length;
        opts.push(
          `<option value="${i}"${i === meta.index ? " selected" : ""}>Phần ${i + 1}/${meta.totalParts} (${s + 1}–${e}) · ${done}/${sub.length} thuộc</option>`
        );
      }
      navRight = `
        <button type="button" class="icon-btn" id="${prefix}-part-prev" aria-label="Phần trước"${meta.index === 0 ? " disabled" : ""}>${ICONS.arrowLeft}</button>
        <label for="${prefix}-part-sel" class="sr-only">Chọn phần</label>
        <select id="${prefix}-part-sel" class="select-input">${opts.join("")}</select>
        <button type="button" class="icon-btn" id="${prefix}-part-next" aria-label="Phần tiếp theo"${meta.index >= meta.totalParts - 1 ? " disabled" : ""}>${ICONS.arrowRight}</button>
      `;
    } else if (batchSize > 0) {
      navRight = `<span class="batch-label tabular">Chỉ có 1 phần (${pool.length} câu)</span>`;
    }

    return `
      <div class="batch-bar">
        <div class="batch-bar-left">
          <span class="batch-label">Chia lần ôn:</span>
          ${sizeBtns}
        </div>
        <div class="batch-bar-right">${navRight}</div>
      </div>
    `;
  }

  function startPracticePreset({ chapter = "all", status = "all", limit = 0, shuffle = state.settings.shuffleQ, startId = null, batchSize = undefined, batchIndex = 0 } = {}) {
    practice.chapter = chapter;
    practice.status = status;
    let ids = filterQuestions(chapter, status).map((q) => q.id);
    if (shuffle) ids = shuffleArray(ids);
    if (limit > 0 && ids.length > limit) ids = ids.slice(0, limit);
    practice.pool = ids;
    if (batchSize !== undefined) {
      practice.batchSize = batchSize;
      state.settings.practiceBatchSize = batchSize;
      saveState();
    }
    const activeBatchSize = limit > 0 ? 0 : practice.batchSize;
    let targetBatchIdx = batchIndex;
    if (startId && ids.includes(startId) && activeBatchSize > 0) {
      targetBatchIdx = Math.floor(ids.indexOf(startId) / activeBatchSize);
    }
    const meta = getBatchMeta(ids, activeBatchSize, targetBatchIdx);
    practice.batchIndex = meta.index;
    practice.queue = meta.slice;
    practice.answers = {};
    if (startId && practice.queue.includes(startId)) {
      practice.index = practice.queue.indexOf(startId);
    } else {
      practice.index = 0;
    }
    setView("practice");
  }

  function switchPracticeBatch(newSize, newIdx = 0) {
    practice.batchSize = newSize;
    state.settings.practiceBatchSize = newSize;
    saveState();
    const meta = getBatchMeta(practice.pool, newSize, newIdx);
    practice.batchIndex = meta.index;
    practice.queue = meta.slice;
    practice.index = 0;
    practice.answers = {};
    renderPractice();
  }

  function startFlashPreset({ chapter = "all", deck = "all", batchSize = undefined, batchIndex = 0 } = {}) {
    flash.chapter = chapter;
    flash.deck = deck;
    flash.pool = filterQuestions(chapter, deck).map((q) => q.id);
    if (batchSize !== undefined) {
      flash.batchSize = batchSize;
      state.settings.flashBatchSize = batchSize;
      saveState();
    }
    const meta = getBatchMeta(flash.pool, flash.batchSize, batchIndex);
    flash.batchIndex = meta.index;
    flash.queue = meta.slice;
    flash.index = 0;
    flash.flipped = false;
    setView("flashcard");
  }

  function switchFlashBatch(newSize, newIdx = 0) {
    flash.batchSize = newSize;
    state.settings.flashBatchSize = newSize;
    saveState();
    const meta = getBatchMeta(flash.pool, newSize, newIdx);
    flash.batchIndex = meta.index;
    flash.queue = meta.slice;
    flash.index = 0;
    flash.flipped = false;
    renderFlashcard();
  }

  // ==========================================================================
  // VIEW 1: OVERVIEW
  // ==========================================================================
  function renderOverview() {
    const el = document.getElementById("view-overview");
    const s = computeStats();
    const radius = 36;
    const circ = 2 * Math.PI * radius;
    const offset = circ * (1 - s.mastered / s.total);

    const chapterRows = CHAPTERS.map((ch) => {
      const list = QUESTIONS.filter((q) => q.chapter === ch.id);
      const m = list.filter((q) => isMastered(getProg(q.id))).length;
      const w = list.filter((q) => isWeak(getProg(q.id))).length;
      const pct = Math.round((m / list.length) * 100);
      return `
        <button type="button" class="chapter-row" data-drill-chapter="${ch.id}">
          <span class="chapter-name-group">
            <span class="chapter-title">${escapeHtml(ch.name)}</span>
            <span class="chapter-sub">${list.length} câu${w > 0 ? ` · ${w} câu cần ôn lại` : ""}</span>
          </span>
          <span class="meter-track" aria-hidden="true">
            <span class="meter-fill${pct === 100 ? " meter-fill-ok" : ""}" style="transform: scaleX(${pct / 100})"></span>
          </span>
          <span class="chapter-metric">${m}/${list.length} (${pct}%)</span>
          <span class="chapter-arrow" aria-hidden="true">${ICONS.arrowRight}</span>
        </button>`;
    }).join("");

    const historyHtml = state.examHistory.length
      ? state.examHistory
          .slice(0, 5)
          .map((h) => {
            const pct = Math.round((h.score / h.total) * 100);
            const dt = new Date(h.date).toLocaleString("vi-VN", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
            return `
              <div class="history-row">
                <div>
                  <strong>${escapeHtml(h.label)}</strong>
                  <span style="color: var(--ink-muted); margin-left: 8px;">${dt}</span>
                </div>
                <span class="history-score" style="color: ${pct >= 70 ? "var(--ok)" : "var(--accent)"}">${h.score}/${h.total} (${pct}%)</span>
              </div>`;
          })
          .join("")
      : `<p style="font-size:13px; color:var(--ink-muted); padding: 10px 0;">Chưa có lần thi thử nào. Bấm "Thi thử 40 câu" để đo sức sẵn sàng.</p>`;

    const suppCount = QUESTIONS.filter((q) => q.supplemented).length;
    const newCount = s.total - s.attempted;

    const ovBatch = [20, 40, 60].includes(state.settings.overviewBatchSize) ? state.settings.overviewBatchSize : 20;
    const ovPartsCount = Math.ceil(QUESTIONS.length / ovBatch);
    const ovBatchCards = [];
    for (let i = 0; i < ovPartsCount; i++) {
      const sIdx = i * ovBatch;
      const eIdx = Math.min(QUESTIONS.length, sIdx + ovBatch);
      const slice = QUESTIONS.slice(sIdx, eIdx);
      const m = slice.filter((q) => isMastered(getProg(q.id))).length;
      const w = slice.filter((q) => isWeak(getProg(q.id))).length;
      const pct = Math.round((m / slice.length) * 100);
      ovBatchCards.push(`
        <button type="button" class="batch-card${pct === 100 ? " is-done" : ""}" data-ov-batch-idx="${i}">
          <span class="batch-card-top">
            <span class="batch-card-title">Lần ${i + 1}</span>
            <span class="batch-card-range">Câu ${sIdx + 1}–${eIdx}</span>
          </span>
          <span class="meter-track" aria-hidden="true">
            <span class="meter-fill${pct === 100 ? " meter-fill-ok" : ""}" style="transform:scaleX(${pct / 100})"></span>
          </span>
          <span class="batch-card-foot">
            <span>${m}/${slice.length} thuộc (${pct}%)</span>
            <span style="color:${w > 0 ? "var(--accent)" : "var(--ink-muted)"};">${w > 0 ? `${w} cần ôn` : pct === 100 ? "Hoàn tất" : "Sẵn sàng"}</span>
          </span>
        </button>`);
    }

    el.innerHTML = `
      <div class="overview-hero" data-reveal>
        <div>
          <h1>Nắm vững toàn bộ 120 câu PHP</h1>
          <p class="overview-lead">
            Dữ liệu đã loại trùng từ 2 file nguồn và bổ sung giải thích cho cả 120 câu.
            Hệ thống tự nhắc lại câu bạn làm sai hoặc sắp quên theo lịch lặp lại ngắt quãng.
          </p>
          <div class="overview-cta-row">
            <button type="button" class="btn btn-primary btn-lg" id="ov-start-smart">
              ${s.due + s.weak > 0 ? `Ôn ngay ${s.due + s.weak} câu ưu tiên` : "Bắt đầu luyện tập"}
            </button>
            <button type="button" class="btn btn-secondary btn-lg" id="ov-start-exam">
              Thi thử 40 câu / 30 phút
            </button>
            <button type="button" class="btn btn-ghost btn-lg" id="ov-start-flash">
              Lật Flashcard
            </button>
          </div>
        </div>
        <div class="readiness-panel">
          <div class="readiness-ring">
            <svg viewBox="0 0 84 84" aria-hidden="true">
              <circle class="ring-track" cx="42" cy="42" r="${radius}" fill="none" stroke-width="7"></circle>
              <circle class="ring-fill" cx="42" cy="42" r="${radius}" fill="none" stroke-width="7" stroke-linecap="round"
                stroke-dasharray="${circ.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}"></circle>
            </svg>
            <span class="readiness-ring-val">${s.masteredPct}%</span>
          </div>
          <div class="readiness-meta">
            <span class="readiness-label">Mức độ thuộc bài</span>
            <span class="readiness-big">${s.mastered} / ${s.total} câu</span>
            <span class="readiness-sub">Hôm nay đã luyện ${s.todayCount} lượt</span>
          </div>
        </div>
      </div>

      <div class="kpi-strip" data-reveal>
        <div class="kpi-cell">
          <div class="kpi-label">Đã tiếp cận</div>
          <div class="kpi-value">${s.attempted}<span style="font-size:15px;font-weight:500;color:var(--ink-muted)">/${s.total}</span></div>
          <div class="kpi-hint">${newCount} câu chưa làm</div>
        </div>
        <div class="kpi-cell">
          <div class="kpi-label">Độ chính xác</div>
          <div class="kpi-value">${s.attempted > 0 ? `${s.accuracy}%` : "—"}</div>
          <div class="kpi-hint">Tính trên mọi lượt trả lời</div>
        </div>
        <div class="kpi-cell">
          <div class="kpi-label">Cần ôn lại</div>
          <div class="kpi-value" style="color:${s.weak > 0 ? "var(--accent)" : "var(--ink)"}">${s.weak}</div>
          <div class="kpi-hint">${s.due} câu đến hạn theo lịch</div>
        </div>
        <div class="kpi-cell">
          <div class="kpi-label">Chuỗi ngày học</div>
          <div class="kpi-value">${s.streakDays}</div>
          <div class="kpi-hint">${s.flagged} câu đang đánh dấu</div>
        </div>
      </div>

      <div class="batch-section" data-reveal>
        <div class="section-head">
          <h2>Chia nhỏ 120 câu theo lần ôn</h2>
          <div class="batch-size-tabs" role="tablist" aria-label="Chọn số câu mỗi lần">
            <button type="button" class="batch-tab${ovBatch === 20 ? " is-active" : ""}" data-ov-bsize="20">20 câu × 6</button>
            <button type="button" class="batch-tab${ovBatch === 40 ? " is-active" : ""}" data-ov-bsize="40">40 câu × 3</button>
            <button type="button" class="batch-tab${ovBatch === 60 ? " is-active" : ""}" data-ov-bsize="60">60 câu × 2</button>
          </div>
        </div>
        <div class="batch-grid${ovBatch === 60 ? " cols-2" : ""}">${ovBatchCards.join("")}</div>
      </div>

      <div class="overview-grid">
        <div data-reveal>
          <div class="section-head">
            <h2>Tiến độ theo 7 chương</h2>
            <span class="section-note">Bấm vào chương để luyện ngay</span>
          </div>
          <div class="chapter-ledger">${chapterRows}</div>
        </div>

        <div data-reveal>
          <div class="section-head">
            <h2>Phiên ôn đề xuất</h2>
          </div>
          <div class="drill-list">
            <button type="button" class="drill-item" id="ov-drill-weak">
              <span>
                <span class="drill-title">Xử lý câu hay sai</span>
                <span class="drill-desc">Luyện lại riêng các câu làm sai gần nhất</span>
              </span>
              <span class="drill-count">${s.weak} câu</span>
            </button>
            <button type="button" class="drill-item" id="ov-drill-new">
              <span>
                <span class="drill-title">Học câu mới chưa làm</span>
                <span class="drill-desc">Quét phủ đều toàn bộ ngân hàng</span>
              </span>
              <span class="drill-count">${newCount} câu</span>
            </button>
            <button type="button" class="drill-item" id="ov-drill-quick">
              <span>
                <span class="drill-title">Khởi động nhanh 15 câu</span>
                <span class="drill-desc">Trộn ngẫu nhiên câu từ 7 chương</span>
              </span>
              <span class="drill-count">15 câu</span>
            </button>
            <button type="button" class="drill-item" id="ov-drill-supp">
              <span>
                <span class="drill-title">34 câu bổ sung đáp án</span>
                <span class="drill-desc">Nhóm câu file gốc để trống đáp án</span>
              </span>
              <span class="drill-count">${suppCount} câu</span>
            </button>
            <button type="button" class="drill-item" id="ov-drill-flagged">
              <span>
                <span class="drill-title">Câu đã đánh dấu</span>
                <span class="drill-desc">Xem lại các câu cần nhớ đặc biệt</span>
              </span>
              <span class="drill-count">${s.flagged} câu</span>
            </button>
          </div>

          <div class="history-block">
            <div class="section-head">
              <h2>Lịch sử thi thử</h2>
            </div>
            <div class="history-list">${historyHtml}</div>
          </div>
        </div>
      </div>

      <div class="shortcut-strip" data-reveal>
        <span class="shortcut-item"><kbd>A</kbd><kbd>B</kbd><kbd>C</kbd><kbd>D</kbd> Chọn đáp án</span>
        <span class="shortcut-item"><kbd>←</kbd><kbd>→</kbd> Câu trước / sau</span>
        <span class="shortcut-item"><kbd>Space</kbd> Lật Flashcard</span>
        <span class="shortcut-item"><kbd>F</kbd> Đánh dấu</span>
        <span class="shortcut-item"><kbd>Ctrl K</kbd> Tìm nhanh</span>
      </div>
    `;

    el.querySelector("#ov-start-smart").addEventListener("click", () => {
      if (s.weak > 0) startPracticePreset({ status: "weak", shuffle: true });
      else if (s.due > 0) startPracticePreset({ status: "due", shuffle: true });
      else if (newCount > 0) startPracticePreset({ status: "new", shuffle: false });
      else startPracticePreset({ status: "all", shuffle: true });
    });
    el.querySelector("#ov-start-exam").addEventListener("click", () => {
      exam.presetCount = 40;
      exam.presetMinutes = 30;
      exam.chapter = "all";
      exam.mode = "setup";
      setView("exam");
    });
    el.querySelector("#ov-start-flash").addEventListener("click", () => startFlashPreset({ deck: "all" }));

    el.querySelectorAll("[data-ov-bsize]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.settings.overviewBatchSize = Number(btn.dataset.ovBsize);
        saveState();
        renderOverview();
      });
    });
    el.querySelectorAll("[data-ov-batch-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.ovBatchIdx);
        startPracticePreset({ chapter: "all", status: "all", shuffle: false, batchSize: ovBatch, batchIndex: idx });
      });
    });

    el.querySelectorAll("[data-drill-chapter]").forEach((btn) => {
      btn.addEventListener("click", () => startPracticePreset({ chapter: btn.dataset.drillChapter, status: "all" }));
    });
    el.querySelector("#ov-drill-weak").addEventListener("click", () => startPracticePreset({ status: "weak", shuffle: true }));
    el.querySelector("#ov-drill-new").addEventListener("click", () => startPracticePreset({ status: "new", shuffle: false }));
    el.querySelector("#ov-drill-quick").addEventListener("click", () => startPracticePreset({ status: "all", limit: 15, shuffle: true }));
    el.querySelector("#ov-drill-supp").addEventListener("click", () => startPracticePreset({ status: "supp", shuffle: false }));
    el.querySelector("#ov-drill-flagged").addEventListener("click", () => startPracticePreset({ status: "flagged", shuffle: false }));

    animateViewEntrance(el);
  }

  // ==========================================================================
  // VIEW 2: PRACTICE (Smart Spaced Repetition Drill)
  // ==========================================================================
  function getOptionOrder(q, cache) {
    if (cache && cache.optionOrder) return cache.optionOrder;
    const base = ["A", "B", "C", "D"];
    return state.settings.shuffleOpt ? shuffleArray(base) : base;
  }

  function renderPractice() {
    const el = document.getElementById("view-practice");

    const chapterOpts = [`<option value="all">Tất cả chương (120)</option>`]
      .concat(
        CHAPTERS.map((ch) => {
          const n = QUESTIONS.filter((q) => q.chapter === ch.id).length;
          return `<option value="${ch.id}"${practice.chapter === ch.id ? " selected" : ""}>${escapeHtml(ch.short)} (${n})</option>`;
        })
      )
      .join("");

    const statusFilters = [
      ["all", "Tất cả"],
      ["new", "Chưa làm"],
      ["weak", "Hay sai"],
      ["due", "Đến hạn"],
      ["mastered", "Đã thuộc"],
      ["flagged", "Đánh dấu"],
      ["supp", "Bổ sung"],
    ];

    const statusChips = statusFilters
      .map(
        ([key, label]) =>
          `<button type="button" class="chip${practice.status === key ? " is-active" : ""}" data-p-status="${key}">${label}</button>`
      )
      .join("");

    const toolbar = `
      <div class="toolbar">
        <div class="toolbar-group">
          <label for="p-chapter" class="sr-only">Chọn chương</label>
          <select id="p-chapter" class="select-input">${chapterOpts}</select>
          ${statusChips}
        </div>
        <div class="toolbar-group">
          <button type="button" class="chip${state.settings.shuffleQ ? " is-active" : ""}" id="p-shuffle-q" title="Trộn thứ tự câu hỏi">${ICONS.shuffle} Trộn câu</button>
          <button type="button" class="chip${state.settings.shuffleOpt ? " is-active" : ""}" id="p-shuffle-opt" title="Trộn vị trí đáp án A–D">Trộn đáp án</button>
        </div>
      </div>
    `;

    const batchBar = buildBatchBarHtml("p", practice.pool, practice.batchSize, practice.batchIndex);
    const pMeta = getBatchMeta(practice.pool, practice.batchSize, practice.batchIndex);

    if (practice.queue.length === 0) {
      el.innerHTML =
        toolbar +
        `<div class="empty-state">
          <h3>Không có câu hỏi nào khớp bộ lọc</h3>
          <p>Hiện chưa có câu thuộc nhóm này. Chuyển về "Tất cả" để tiếp tục luyện tập.</p>
          <button type="button" class="btn btn-primary" id="p-reset-filter">Hiện tất cả 120 câu</button>
        </div>`;
      bindPracticeToolbar(el);
      el.querySelector("#p-reset-filter").addEventListener("click", () => startPracticePreset({ chapter: "all", status: "all" }));
      return;
    }

    if (practice.index >= practice.queue.length) practice.index = 0;
    const qId = practice.queue[practice.index];
    const q = Q_BY_ID.get(qId);
    const p = getProg(qId);
    const ch = CHAPTER_BY_ID.get(q.chapter);
    let sessionRec = practice.answers[qId];
    const order = getOptionOrder(q, sessionRec);
    const letters = ["A", "B", "C", "D"];

    const optionsHtml = order
      .map((origKey, dispIdx) => {
        const dispLetter = letters[dispIdx];
        const opt = q.options[origKey];
        let cls = "option-btn";
        let statusText = "";
        if (sessionRec) {
          if (origKey === q.answer) {
            cls += " is-correct";
            statusText = ICONS.check + " Đúng";
          } else if (origKey === sessionRec.picked) {
            cls += " is-wrong";
            statusText = ICONS.x + " Sai";
          }
        }
        const content = opt.multiline
          ? `<span class="option-code">${highlightCode(opt.text)}</span>`
          : `<span>${escapeHtml(opt.text)}</span>`;
        return `
          <button type="button" class="${cls}" data-orig-key="${origKey}"${sessionRec ? " disabled" : ""}>
            <span class="option-key">${dispLetter}</span>
            <span class="option-content">${content}</span>
            <span class="option-status">${statusText}</span>
          </button>`;
      })
      .join("");

    let feedbackHtml = "";
    if (sessionRec) {
      const ok = sessionRec.correct;
      const pickedIdx = order.indexOf(q.answer);
      const dispAns = letters[pickedIdx] || q.answer;
      const gradeBtns = [
        [1, "Quên rồi", "10 phút"],
        [2, "Khó", "1 ngày"],
        [3, "Ổn", "3–7 ngày"],
        [4, "Rất dễ", "7+ ngày"],
      ]
        .map(
          ([g, label, iv]) =>
            `<button type="button" class="srs-btn${sessionRec.graded === g ? " is-picked" : ""}" data-srs-grade="${g}">${label}<small>${iv}</small></button>`
        )
        .join("");

      feedbackHtml = `
        <div class="feedback-box${ok ? "" : " is-wrong"}" id="p-feedback">
          <div class="feedback-title">${ok ? `Chính xác — Đáp án ${dispAns}` : `Chưa đúng — Đáp án đúng là ${dispAns}`}</div>
          <div class="feedback-text">${escapeHtml(q.explanation)}</div>
          ${q.note ? `<div class="tech-note">${escapeHtml(q.note)}</div>` : ""}
          <div class="srs-row">
            <span class="srs-prompt">Mức độ nhớ câu này? (đặt lịch ôn lại)</span>
            <div class="srs-buttons">${gradeBtns}</div>
          </div>
        </div>
      `;
    }

    const matrixCells = practice.queue
      .map((id, idx) => {
        const rec = practice.answers[id];
        const mp = getProg(id);
        let cls = "matrix-cell";
        if (idx === practice.index) cls += " is-current";
        if (rec) cls += rec.correct ? " is-ok" : " is-bad";
        else if (isMastered(mp)) cls += " is-ok";
        else if (isWeak(mp)) cls += " is-bad";
        if (mp.flagged) cls += " is-flagged";
        return `<button type="button" class="${cls}" data-jump-idx="${idx}" aria-label="Câu ${id}">${id}</button>`;
      })
      .join("");

    const answeredIds = practice.queue.filter((id) => !!practice.answers[id]);
    const answeredInSession = answeredIds.length;
    const partWrongIds = answeredIds.filter((id) => !practice.answers[id].correct);
    const partRightCount = answeredInSession - partWrongIds.length;
    let partDoneHtml = "";
    if (practice.queue.length > 0 && answeredInSession === practice.queue.length) {
      const hasNextPart = practice.batchSize > 0 && pMeta.index < pMeta.totalParts - 1;
      const partLabel = practice.batchSize > 0 && pMeta.totalParts > 1 ? `Phần ${pMeta.index + 1}/${pMeta.totalParts}` : `${practice.queue.length} câu`;
      partDoneHtml = `
        <div class="part-done-banner">
          <div>
            <div class="part-done-title">Hoàn thành ${partLabel}</div>
            <div class="part-done-sub">Đúng ${partRightCount}/${practice.queue.length} câu (${Math.round((partRightCount / practice.queue.length) * 100)}%)${partWrongIds.length > 0 ? ` · ${partWrongIds.length} câu sai` : ""}</div>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            ${partWrongIds.length > 0 ? `<button type="button" class="btn btn-secondary btn-sm" id="p-retry-part-wrong">Ôn lại ${partWrongIds.length} câu sai</button>` : ""}
            ${hasNextPart ? `<button type="button" class="btn btn-primary btn-sm" id="p-go-next-part">Sang Phần ${pMeta.index + 2} ${ICONS.arrowRight}</button>` : ""}
          </div>
        </div>
      `;
    }

    el.innerHTML = `
      ${toolbar}
      ${batchBar}
      <div class="workbench-grid">
        <div>
        <article class="question-sheet" id="p-sheet">
          <div class="q-meta-bar">
            <div class="q-meta-left">
              <span class="q-number">Câu ${q.id}</span>
              <span class="q-orig">TT gốc: ${q.tt}</span>
              <span class="tag tag-muted">${escapeHtml(ch ? ch.short : "")}</span>
              ${q.supplemented ? `<span class="tag tag-warn">Bổ sung</span>` : ""}
              ${isMastered(p) ? `<span class="tag tag-ok">Đã thuộc</span>` : ""}
              ${!isMastered(p) && isWeak(p) ? `<span class="tag tag-bad">Cần ôn</span>` : ""}
            </div>
            <button type="button" class="icon-btn${p.flagged ? " is-flagged" : ""}" id="p-flag-btn" aria-label="${p.flagged ? "Bỏ đánh dấu câu này" : "Đánh dấu câu này (F)"}">
              ${p.flagged ? ICONS.bookmarkFill : ICONS.bookmark}
            </button>
          </div>

          <div class="q-body">${renderSegments(q.segments)}</div>
          <div class="options-list" id="p-options">${optionsHtml}</div>
          ${feedbackHtml}

          <div class="q-footer-nav">
            <button type="button" class="btn btn-secondary btn-sm" id="p-prev"${practice.index === 0 ? " disabled" : ""}>
              ${ICONS.arrowLeft} Câu trước
            </button>
            <span class="q-progress-inline">
              Vị trí ${practice.index + 1}/${practice.queue.length} · Đã trả lời phiên này: ${answeredInSession}
            </span>
            <button type="button" class="btn btn-primary btn-sm" id="p-next"${practice.index >= practice.queue.length - 1 ? " disabled" : ""}>
              Câu sau ${ICONS.arrowRight}
            </button>
          </div>
        </article>
        ${partDoneHtml}
        </div>

        <aside class="matrix-panel" aria-label="Bản đồ câu hỏi">
          <div class="matrix-head">
            <h3>${practice.batchSize > 0 && pMeta.totalParts > 1 ? `Phần ${pMeta.index + 1}/${pMeta.totalParts} (${pMeta.start + 1}–${pMeta.end})` : `Danh sách (${practice.queue.length} câu)`}</h3>
            <button type="button" class="btn btn-ghost btn-sm" id="p-restart" title="Làm lại phiên hiện tại">${ICONS.rotate}</button>
          </div>
          <div class="matrix-grid">${matrixCells}</div>
          <div class="matrix-legend">
            <span><i class="legend-dot" style="background:var(--ok)"></i>Thuộc/Đúng</span>
            <span><i class="legend-dot" style="background:var(--bad)"></i>Yếu/Sai</span>
            <span><i class="legend-dot" style="background:var(--warn)"></i>Đánh dấu</span>
          </div>
        </aside>
      </div>
    `;

    bindPracticeToolbar(el);

    el.querySelector("#p-flag-btn").addEventListener("click", () => {
      toggleFlag(q.id);
      renderPractice();
    });

    el.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (practice.answers[q.id]) return;
        const origKey = btn.dataset.origKey;
        const ok = origKey === q.answer;
        practice.answers[q.id] = { picked: origKey, correct: ok, optionOrder: order, graded: ok ? 3 : 1 };
        recordAttempt(q.id, ok);
        renderPractice();
        const fb = document.getElementById("p-feedback");
        if (fb && hasGsap && !reducedMotion()) {
          window.gsap.fromTo(fb, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.24, ease: "power3.out", clearProps: "transform" });
        }
      });
    });

    el.querySelectorAll("[data-srs-grade]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const g = Number(btn.dataset.srsGrade);
        if (practice.answers[q.id]) practice.answers[q.id].graded = g;
        applySrsGrade(q.id, g);
        showToast(`Đã lên lịch ôn Câu ${q.id}: ${formatRelativeDate(getProg(q.id).dueAt)}`);
        renderPractice();
      });
    });

    el.querySelector("#p-prev").addEventListener("click", () => {
      if (practice.index > 0) {
        practice.index -= 1;
        renderPractice();
      }
    });
    el.querySelector("#p-next").addEventListener("click", () => {
      if (practice.index < practice.queue.length - 1) {
        practice.index += 1;
        renderPractice();
      }
    });
    el.querySelector("#p-restart").addEventListener("click", () => {
      practice.answers = {};
      practice.index = 0;
      if (state.settings.shuffleQ) practice.queue = shuffleArray(practice.queue);
      renderPractice();
    });
    const retryWrong = el.querySelector("#p-retry-part-wrong");
    if (retryWrong) {
      retryWrong.addEventListener("click", () => {
        practice.pool = partWrongIds.slice();
        practice.queue = partWrongIds.slice();
        practice.batchIndex = 0;
        practice.index = 0;
        practice.answers = {};
        renderPractice();
      });
    }
    const nextPartBtn = el.querySelector("#p-go-next-part");
    if (nextPartBtn) {
      nextPartBtn.addEventListener("click", () => {
        switchPracticeBatch(practice.batchSize, pMeta.index + 1);
      });
    }
    el.querySelectorAll("[data-jump-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        practice.index = Number(btn.dataset.jumpIdx);
        renderPractice();
      });
    });
  }

  function bindPracticeToolbar(el) {
    const chSel = el.querySelector("#p-chapter");
    if (chSel) {
      chSel.addEventListener("change", () => startPracticePreset({ chapter: chSel.value, status: practice.status }));
    }
    el.querySelectorAll("[data-p-status]").forEach((btn) => {
      btn.addEventListener("click", () => startPracticePreset({ chapter: practice.chapter, status: btn.dataset.pStatus }));
    });
    const shQ = el.querySelector("#p-shuffle-q");
    if (shQ) {
      shQ.addEventListener("click", () => {
        state.settings.shuffleQ = !state.settings.shuffleQ;
        saveState();
        startPracticePreset({ chapter: practice.chapter, status: practice.status, shuffle: state.settings.shuffleQ });
      });
    }
    const shOpt = el.querySelector("#p-shuffle-opt");
    if (shOpt) {
      shOpt.addEventListener("click", () => {
        state.settings.shuffleOpt = !state.settings.shuffleOpt;
        saveState();
        // Reset current unanswered options order
        const qId = practice.queue[practice.index];
        if (practice.answers[qId]) showToast("Áp dụng trộn đáp án từ câu tiếp theo");
        else renderPractice();
      });
    }
    el.querySelectorAll("[data-p-bsize]").forEach((btn) => {
      btn.addEventListener("click", () => switchPracticeBatch(Number(btn.dataset.pBsize), 0));
    });
    const pPartSel = el.querySelector("#p-part-sel");
    if (pPartSel) {
      pPartSel.addEventListener("change", () => switchPracticeBatch(practice.batchSize, Number(pPartSel.value)));
    }
    const pPartPrev = el.querySelector("#p-part-prev");
    if (pPartPrev) {
      pPartPrev.addEventListener("click", () => switchPracticeBatch(practice.batchSize, practice.batchIndex - 1));
    }
    const pPartNext = el.querySelector("#p-part-next");
    if (pPartNext) {
      pPartNext.addEventListener("click", () => switchPracticeBatch(practice.batchSize, practice.batchIndex + 1));
    }
  }

  // ==========================================================================
  // VIEW 3: EXAM SIMULATOR
  // ==========================================================================
  function stopExamTimer() {
    if (exam.timerId) {
      clearInterval(exam.timerId);
      exam.timerId = null;
    }
  }

  function startExamSession() {
    stopExamTimer();
    let pool = exam.chapter === "all" ? QUESTIONS.slice() : QUESTIONS.filter((q) => q.chapter === exam.chapter);
    pool = shuffleArray(pool);
    const count = Math.min(exam.presetCount, pool.length);
    exam.queue = pool.slice(0, count).map((q) => q.id);
    exam.index = 0;
    exam.answers = {};
    exam.flags = {};
    exam.totalSeconds = exam.presetMinutes * 60;
    exam.startedAt = Date.now();
    exam.endsAt = exam.startedAt + exam.totalSeconds * 1000;
    exam.mode = "active";

    exam.timerId = setInterval(() => {
      const rem = Math.max(0, Math.ceil((exam.endsAt - Date.now()) / 1000));
      const tv = document.getElementById("exam-timer-val");
      const tf = document.getElementById("exam-timer-fill");
      if (tv) {
        tv.textContent = formatTimer(rem);
        tv.classList.toggle("is-urgent", rem <= 60);
      }
      if (tf) {
        tf.style.transform = `scaleX(${Math.max(0, rem / exam.totalSeconds)})`;
      }
      if (rem <= 0) {
        finishExam(true);
      }
    }, 500);

    renderExam();
  }

  function finishExam(autoSubmitted = false) {
    stopExamTimer();
    let score = 0;
    const wrongIds = [];
    const byChapter = {};

    for (const qId of exam.queue) {
      const q = Q_BY_ID.get(qId);
      const picked = exam.answers[qId] || null;
      const ok = picked === q.answer;
      if (!byChapter[q.chapter]) byChapter[q.chapter] = { right: 0, total: 0 };
      byChapter[q.chapter].total += 1;
      if (ok) {
        score += 1;
        byChapter[q.chapter].right += 1;
      } else {
        wrongIds.push(qId);
      }
      if (picked !== null) recordAttempt(qId, ok);
    }

    const usedSec = Math.min(exam.totalSeconds, Math.max(1, Math.round((Date.now() - exam.startedAt) / 1000)));
    const label = exam.chapter === "all" ? `Đề ${exam.queue.length} câu` : `${CHAPTER_BY_ID.get(exam.chapter).short} (${exam.queue.length} câu)`;
    state.examHistory.unshift({
      date: Date.now(),
      score,
      total: exam.queue.length,
      minutes: exam.presetMinutes,
      label,
    });
    state.examHistory = state.examHistory.slice(0, 15);
    saveState();

    exam.lastSummary = { score, total: exam.queue.length, wrongIds, byChapter, usedSec, autoSubmitted };
    exam.resultFilter = wrongIds.length > 0 ? "wrong" : "all";
    exam.mode = "result";
    renderExam();
    if (autoSubmitted) showToast("Hết giờ làm bài — hệ thống đã tự động nộp bài");
  }

  function renderExam() {
    const el = document.getElementById("view-exam");

    if (exam.mode === "setup") {
      const presets = [
        [20, 15, "Đề ngắn — khởi động trước giờ học"],
        [40, 30, "Đề chuẩn — cân bằng tốc độ và độ phủ"],
        [60, 45, "Đề nâng cao — rèn sức bền 45 phút"],
        [120, 90, "Toàn bộ ngân hàng 120 câu"],
      ];
      const chOpts = [`<option value="all">Trộn đều 7 chương (120 câu)</option>`]
        .concat(
          CHAPTERS.map((c) => {
            const n = QUESTIONS.filter((q) => q.chapter === c.id).length;
            return `<option value="${c.id}"${exam.chapter === c.id ? " selected" : ""}>Chỉ chương: ${escapeHtml(c.name)} (${n} câu)</option>`;
          })
        )
        .join("");

      el.innerHTML = `
        <div class="exam-setup" data-reveal>
          <h1>Thi thử có bấm giờ</h1>
          <p class="exam-setup-lead">Chọn độ dài đề thi và phạm vi. Kết quả chỉ hiện sau khi nộp bài, kèm thống kê từng chương và nút ôn lại các câu sai.</p>
          <div class="preset-grid">
            ${presets
              .map(
                ([cnt, mins, desc]) => `
              <button type="button" class="preset-card${exam.presetCount === cnt ? " is-selected" : ""}" data-preset="${cnt}:${mins}">
                <span class="preset-title">${cnt} câu · ${mins} phút</span>
                <span class="preset-meta">${desc}</span>
              </button>`
              )
              .join("")}
          </div>
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:12px;">
            <label for="exam-chapter" class="sr-only">Phạm vi chương</label>
            <select id="exam-chapter" class="select-input" style="height:42px; padding:0 12px;">${chOpts}</select>
            <button type="button" class="btn btn-primary btn-lg" id="exam-start-btn">Bắt đầu làm bài</button>
          </div>
        </div>
      `;
      el.querySelectorAll("[data-preset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const [c, m] = btn.dataset.preset.split(":").map(Number);
          exam.presetCount = c;
          exam.presetMinutes = m;
          renderExam();
        });
      });
      el.querySelector("#exam-chapter").addEventListener("change", (e) => {
        exam.chapter = e.target.value;
      });
      el.querySelector("#exam-start-btn").addEventListener("click", startExamSession);
      animateViewEntrance(el);
      return;
    }

    if (exam.mode === "active") {
      const qId = exam.queue[exam.index];
      const q = Q_BY_ID.get(qId);
      const ch = CHAPTER_BY_ID.get(q.chapter);
      const picked = exam.answers[qId] || null;
      const isFlagged = !!exam.flags[qId];
      const rem = Math.max(0, Math.ceil((exam.endsAt - Date.now()) / 1000));
      const answeredCount = Object.keys(exam.answers).length;

      const optionsHtml = ["A", "B", "C", "D"]
        .map((k) => {
          const opt = q.options[k];
          const content = opt.multiline
            ? `<span class="option-code">${highlightCode(opt.text)}</span>`
            : `<span>${escapeHtml(opt.text)}</span>`;
          return `
            <button type="button" class="option-btn${picked === k ? " is-selected" : ""}" data-exam-pick="${k}">
              <span class="option-key">${k}</span>
              <span class="option-content">${content}</span>
              <span class="option-status"></span>
            </button>`;
        })
        .join("");

      const cells = exam.queue
        .map((id, i) => {
          let cls = "matrix-cell";
          if (i === exam.index) cls += " is-current";
          if (exam.answers[id]) cls += " is-answered";
          if (exam.flags[id]) cls += " is-flagged";
          return `<button type="button" class="${cls}" data-exam-jump="${i}">${i + 1}</button>`;
        })
        .join("");

      el.innerHTML = `
        <div class="workbench-grid">
          <article class="question-sheet">
            <div class="q-meta-bar">
              <div class="q-meta-left">
                <span class="q-number">Câu ${exam.index + 1} / ${exam.queue.length}</span>
                <span class="q-orig">Mã ngân hàng: #${q.id} (TT ${q.tt})</span>
                <span class="tag tag-muted">${escapeHtml(ch ? ch.short : "")}</span>
              </div>
              <button type="button" class="icon-btn${isFlagged ? " is-flagged" : ""}" id="exam-flag-btn" aria-label="Đánh dấu xem lại câu này">
                ${isFlagged ? ICONS.bookmarkFill : ICONS.bookmark}
              </button>
            </div>
            <div class="q-body">${renderSegments(q.segments)}</div>
            <div class="options-list">${optionsHtml}</div>
            <div class="q-footer-nav">
              <button type="button" class="btn btn-secondary btn-sm" id="exam-prev"${exam.index === 0 ? " disabled" : ""}>${ICONS.arrowLeft} Câu trước</button>
              <span class="q-progress-inline">Đã chọn: ${answeredCount}/${exam.queue.length}</span>
              ${
                exam.index < exam.queue.length - 1
                  ? `<button type="button" class="btn btn-primary btn-sm" id="exam-next">Câu sau ${ICONS.arrowRight}</button>`
                  : `<button type="button" class="btn btn-primary btn-sm" id="exam-submit-inline">Nộp bài</button>`
              }
            </div>
          </article>

          <aside class="matrix-panel">
            <div class="exam-timer-bar">
              <div class="exam-timer-display">
                <span style="font-size:12px; color:var(--ink-muted); font-weight:600;">Thời gian còn lại</span>
                <span class="timer-value${rem <= 60 ? " is-urgent" : ""}" id="exam-timer-val">${formatTimer(rem)}</span>
              </div>
              <div class="meter-track"><div class="meter-fill" id="exam-timer-fill" style="transform:scaleX(${rem / exam.totalSeconds})"></div></div>
            </div>
            <div class="matrix-head">
              <h3>Phiếu trả lời</h3>
              <span style="font-size:12px; color:var(--ink-muted);" class="tabular">${answeredCount}/${exam.queue.length}</span>
            </div>
            <div class="matrix-grid">${cells}</div>
            <div style="margin-top:14px; display:flex; flex-direction:column; gap:6px;">
              <button type="button" class="btn btn-primary" id="exam-submit-btn" style="width:100%;">Nộp bài & chấm điểm</button>
              <button type="button" class="btn btn-ghost btn-sm" id="exam-cancel-btn" style="width:100%;">Hủy đề thi</button>
            </div>
          </aside>
        </div>
      `;

      el.querySelectorAll("[data-exam-pick]").forEach((btn) => {
        btn.addEventListener("click", () => {
          exam.answers[qId] = btn.dataset.examPick;
          renderExam();
        });
      });
      el.querySelector("#exam-flag-btn").addEventListener("click", () => {
        exam.flags[qId] = !exam.flags[qId];
        renderExam();
      });
      el.querySelector("#exam-prev").addEventListener("click", () => {
        if (exam.index > 0) {
          exam.index -= 1;
          renderExam();
        }
      });
      const nxt = el.querySelector("#exam-next");
      if (nxt) nxt.addEventListener("click", () => { exam.index += 1; renderExam(); });
      const subInline = el.querySelector("#exam-submit-inline");
      if (subInline) subInline.addEventListener("click", promptSubmitExam);
      el.querySelector("#exam-submit-btn").addEventListener("click", promptSubmitExam);
      el.querySelector("#exam-cancel-btn").addEventListener("click", () => {
        openConfirmModal({
          title: "Hủy bài thi hiện tại?",
          message: "Các câu đã chọn trong đề thi này sẽ không được chấm điểm.",
          confirmLabel: "Hủy bài thi",
          danger: true,
          onConfirm: () => {
            stopExamTimer();
            exam.mode = "setup";
            renderExam();
          },
        });
      });
      el.querySelectorAll("[data-exam-jump]").forEach((btn) => {
        btn.addEventListener("click", () => {
          exam.index = Number(btn.dataset.examJump);
          renderExam();
        });
      });
      return;
    }

    // Exam Result View
    const sum = exam.lastSummary;
    const pct = Math.round((sum.score / sum.total) * 100);
    const scale10 = ((sum.score / sum.total) * 10).toFixed(2);
    const blankCount = exam.queue.filter((id) => !exam.answers[id]).length;
    const flaggedCount = exam.queue.filter((id) => exam.flags[id]).length;

    const chBars = CHAPTERS.filter((c) => sum.byChapter[c.id])
      .map((c) => {
        const d = sum.byChapter[c.id];
        const cp = Math.round((d.right / d.total) * 100);
        return `
          <div class="chapter-row" style="margin:0; padding:10px 0; cursor:default;">
            <span class="chapter-title">${escapeHtml(c.short)}</span>
            <span class="meter-track"><span class="meter-fill${cp >= 70 ? " meter-fill-ok" : ""}" style="transform:scaleX(${cp / 100})"></span></span>
            <span class="chapter-metric">${d.right}/${d.total} (${cp}%)</span>
            <span></span>
          </div>`;
      })
      .join("");

    const filteredIds = exam.queue.filter((id) => {
      const q = Q_BY_ID.get(id);
      const picked = exam.answers[id] || null;
      if (exam.resultFilter === "wrong") return picked !== q.answer;
      if (exam.resultFilter === "blank") return picked === null;
      if (exam.resultFilter === "flagged") return !!exam.flags[id];
      return true;
    });

    const reviewCards = filteredIds
      .map((id) => {
        const q = Q_BY_ID.get(id);
        const picked = exam.answers[id] || null;
        const ok = picked === q.answer;
        const optHtml = ["A", "B", "C", "D"]
          .map((k) => {
            const opt = q.options[k];
            let cls = "bank-opt";
            if (k === q.answer) cls += " is-correct";
            else if (k === picked) cls += " is-wrong";
            return `<div class="${cls}"><strong>${k}.</strong> ${
              opt.multiline ? `<span class="bank-opt-code">${highlightCode(opt.text)}</span>` : escapeHtml(opt.text)
            }</div>`;
          })
          .join("");
        return `
          <div class="review-card">
            <div class="bank-item-head">
              <div class="q-meta-left">
                <span class="q-number">Câu ${q.id}</span>
                <span class="q-orig">TT ${q.tt}</span>
                <span class="tag ${ok ? "tag-ok" : "tag-bad"}">${ok ? "Đúng" : picked ? `Bạn chọn ${picked}` : "Bỏ trống"}</span>
              </div>
              <span style="font-size:12px; color:var(--ok); font-weight:600;">Đáp án: ${q.answer}</span>
            </div>
            ${renderSegments(q.segments, true)}
            <div class="bank-options">${optHtml}</div>
            <div class="bank-expl">${escapeHtml(q.explanation)}${q.note ? `<div class="tech-note">${escapeHtml(q.note)}</div>` : ""}</div>
          </div>`;
      })
      .join("");

    el.innerHTML = `
      <div class="exam-result-hero" data-reveal>
        <div>
          <div class="score-big">${scale10}<span class="score-denom"> / 10</span></div>
          <div style="font-size:13.5px; color:var(--ink-secondary); margin-top:4px;" class="tabular">
            Đúng ${sum.score}/${sum.total} câu (${pct}%) · Thời gian ${formatTimer(sum.usedSec)}
          </div>
        </div>
        <div>
          <h2 style="font-size:18px; margin-bottom:10px;">
            ${pct >= 85 ? "Kết quả rất vững" : pct >= 65 ? "Nền tảng tốt, cần siết câu sai" : "Cần ôn thêm trước khi thi thật"}
          </h2>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            ${sum.wrongIds.length > 0 ? `<button type="button" class="btn btn-primary" id="ex-drill-wrong">Ôn lại ${sum.wrongIds.length} câu sai/bỏ trống</button>` : ""}
            <button type="button" class="btn btn-secondary" id="ex-new-btn">Làm đề mới</button>
          </div>
        </div>
      </div>

      <div style="margin-bottom:24px;" data-reveal>
        <div class="section-head"><h2>Kết quả theo chương</h2></div>
        <div class="chapter-ledger">${chBars}</div>
      </div>

      <div class="toolbar">
        <div class="toolbar-group">
          <button type="button" class="chip${exam.resultFilter === "wrong" ? " is-active" : ""}" data-res-filter="wrong">Sai / Bỏ trống (${sum.wrongIds.length})</button>
          <button type="button" class="chip${exam.resultFilter === "blank" ? " is-active" : ""}" data-res-filter="blank">Bỏ trống (${blankCount})</button>
          <button type="button" class="chip${exam.resultFilter === "flagged" ? " is-active" : ""}" data-res-filter="flagged">Đánh dấu (${flaggedCount})</button>
          <button type="button" class="chip${exam.resultFilter === "all" ? " is-active" : ""}" data-res-filter="all">Tất cả (${sum.total})</button>
        </div>
      </div>
      <div>${reviewCards || `<div class="empty-state"><h3>Không có câu nào trong mục này</h3><p>Tuyệt vời — bạn không mắc lỗi ở bộ lọc này.</p></div>`}</div>
    `;

    const drillBtn = el.querySelector("#ex-drill-wrong");
    if (drillBtn) {
      drillBtn.addEventListener("click", () => {
        practice.chapter = "all";
        practice.status = "weak";
        practice.queue = sum.wrongIds.slice();
        practice.index = 0;
        practice.answers = {};
        setView("practice");
      });
    }
    el.querySelector("#ex-new-btn").addEventListener("click", () => {
      exam.mode = "setup";
      renderExam();
    });
    el.querySelectorAll("[data-res-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        exam.resultFilter = btn.dataset.resFilter;
        renderExam();
      });
    });
    animateViewEntrance(el);
  }

  function promptSubmitExam() {
    const blank = exam.queue.filter((id) => !exam.answers[id]).length;
    openConfirmModal({
      title: "Nộp bài thi?",
      message:
        blank > 0
          ? `Bạn còn <strong>${blank} câu chưa chọn đáp án</strong>. Vẫn muốn nộp bài và xem kết quả ngay?`
          : `Bạn đã trả lời đủ ${exam.queue.length} câu. Xác nhận nộp bài để chấm điểm?`,
      confirmLabel: "Nộp bài ngay",
      onConfirm: () => finishExam(false),
    });
  }

  // ==========================================================================
  // VIEW 4: FLASHCARD (3D Active Recall Deck)
  // ==========================================================================
  function animateFlashFlip(flipped) {
    const card = document.getElementById("flash-card");
    if (!card) return;
    if (hasGsap && !reducedMotion()) {
      window.gsap.to(card, {
        rotateY: flipped ? 180 : 0,
        duration: 0.46,
        ease: hasCustomEase ? "swissOut" : "power3.out",
      });
    } else {
      card.style.transform = flipped ? "rotateY(180deg)" : "rotateY(0deg)";
    }
  }

  function renderFlashcard() {
    const el = document.getElementById("view-flashcard");
    const chOpts = [`<option value="all">Tất cả 7 chương</option>`]
      .concat(CHAPTERS.map((c) => `<option value="${c.id}"${flash.chapter === c.id ? " selected" : ""}>${escapeHtml(c.name)}</option>`))
      .join("");
    const deckChips = [
      ["all", "Tất cả"],
      ["weak", "Hay sai"],
      ["due", "Đến hạn"],
      ["new", "Chưa làm"],
      ["flagged", "Đánh dấu"],
    ]
      .map(([k, l]) => `<button type="button" class="chip${flash.deck === k ? " is-active" : ""}" data-f-deck="${k}">${l}</button>`)
      .join("");

    const toolbar = `
      <div class="toolbar">
        <div class="toolbar-group">
          <label for="f-chapter" class="sr-only">Chọn chương flashcard</label>
          <select id="f-chapter" class="select-input">${chOpts}</select>
          ${deckChips}
        </div>
        <div class="toolbar-group">
          <button type="button" class="chip${state.settings.flashShowOptions ? " is-active" : ""}" id="f-toggle-opts">
            ${state.settings.flashShowOptions ? ICONS.eye : ICONS.eyeOff} Hiện gợi ý A–D
          </button>
          <button type="button" class="chip" id="f-shuffle">${ICONS.shuffle} Trộn thẻ</button>
        </div>
      </div>
    `;

    const fBatchBar = buildBatchBarHtml("f", flash.pool, flash.batchSize, flash.batchIndex);
    const fMeta = getBatchMeta(flash.pool, flash.batchSize, flash.batchIndex);

    if (flash.queue.length === 0) {
      el.innerHTML =
        toolbar +
        `<div class="empty-state">
          <h3>Không có thẻ nào trong bộ lọc</h3>
          <p>Chuyển sang "Tất cả" để lật toàn bộ 120 câu hỏi PHP.</p>
          <button type="button" class="btn btn-primary" id="f-reset">Mở tất cả 120 thẻ</button>
        </div>`;
      bindFlashToolbar(el);
      el.querySelector("#f-reset").addEventListener("click", () => startFlashPreset({ chapter: "all", deck: "all" }));
      return;
    }

    if (flash.index >= flash.queue.length) flash.index = 0;
    const q = Q_BY_ID.get(flash.queue[flash.index]);
    const p = getProg(q.id);
    const ch = CHAPTER_BY_ID.get(q.chapter);
    const ansOpt = q.options[q.answer];

    const optsPreview = state.settings.flashShowOptions
      ? `<div class="flash-options-preview">
          ${["A", "B", "C", "D"]
            .map((k) => `<div class="flash-opt-item"><strong>${k}.</strong> ${escapeHtml(q.options[k].text.slice(0, 90))}${q.options[k].text.length > 90 ? "…" : ""}</div>`)
            .join("")}
        </div>`
      : "";

    el.innerHTML = `
      ${toolbar}
      ${fBatchBar}
      <div class="flash-shell">
        <div class="meter-track" style="margin-bottom:8px;">
          <div class="meter-fill" style="transform:scaleX(${(flash.index + 1) / flash.queue.length})"></div>
        </div>
        <div style="display:flex; justify-content:space-between; font-size:12px; color:var(--ink-muted);" class="tabular">
          <span>${flash.batchSize > 0 && fMeta.totalParts > 1 ? `Phần ${fMeta.index + 1}/${fMeta.totalParts} · ` : ""}Thẻ ${flash.index + 1} / ${flash.queue.length}</span>
          <span>Đã tự chấm trong phiên: ${flash.sessionGraded}</span>
        </div>

        <div class="flash-stage">
          <div class="flash-card" id="flash-card" role="button" tabindex="0" aria-label="Bấm hoặc nhấn Space để lật thẻ"
               style="transform:${flash.flipped ? "rotateY(180deg)" : "rotateY(0deg)"};">
            <div class="flash-face flash-front">
              <div class="flash-face-head">
                <div class="q-meta-left">
                  <span class="q-number">Câu ${q.id}</span>
                  <span class="q-orig">TT ${q.tt}</span>
                  <span class="tag tag-muted">${escapeHtml(ch ? ch.short : "")}</span>
                </div>
                <span class="tag ${p.flagged ? "tag-warn" : "tag-muted"}">${p.flagged ? "Đánh dấu" : "Mặt trước"}</span>
              </div>
              <div class="flash-content">
                ${renderSegments(q.segments)}
                ${optsPreview}
              </div>
              <div class="flash-hint-line">
                <span>Bấm vào thẻ hoặc nhấn <kbd>Space</kbd> để xem đáp án</span>
                <span>Hộp nhớ: ${p.box}/4</span>
              </div>
            </div>

            <div class="flash-face flash-back">
              <div class="flash-face-head">
                <div class="q-meta-left">
                  <span class="q-number">Câu ${q.id}</span>
                  <span class="tag tag-ok">Đáp án</span>
                </div>
                <span style="font-size:12px; color:var(--ink-muted);">Nhấn <kbd>Space</kbd> lật lại</span>
              </div>
              <div class="flash-content">
                <div class="flash-answer-banner">${ICONS.check} ${q.answer}. ${ansOpt.multiline ? "" : escapeHtml(ansOpt.text)}</div>
                ${ansOpt.multiline ? `<pre class="code-block code-block-compact"><code>${highlightCode(ansOpt.text)}</code></pre>` : ""}
                <p style="font-size:14.5px; color:var(--ink-secondary); line-height:1.55;">${escapeHtml(q.explanation)}</p>
                ${q.note ? `<div class="tech-note">${escapeHtml(q.note)}</div>` : ""}
              </div>
              <div class="flash-hint-line">
                <span>Tự đánh giá bằng phím <kbd>1</kbd>–<kbd>4</kbd> để sang thẻ tiếp theo</span>
              </div>
            </div>
          </div>
        </div>

        <div class="flash-controls">
          <button type="button" class="btn btn-secondary btn-sm" id="f-prev"${flash.index === 0 ? " disabled" : ""}>${ICONS.arrowLeft} Thẻ trước</button>
          <button type="button" class="btn btn-secondary btn-sm" id="f-flag">${p.flagged ? ICONS.bookmarkFill : ICONS.bookmark} ${p.flagged ? "Đã đánh dấu" : "Đánh dấu (F)"}</button>
          <button type="button" class="btn btn-secondary btn-sm" id="f-next"${flash.index >= flash.queue.length - 1 ? " disabled" : ""}>Thẻ sau ${ICONS.arrowRight}</button>
        </div>

        <div class="flash-grade-row">
          <button type="button" class="srs-btn" data-f-grade="1">1 · Chưa nhớ<small>Ôn lại sau 10 phút</small></button>
          <button type="button" class="srs-btn" data-f-grade="2">2 · Mơ hồ<small>Ôn lại sau 1 ngày</small></button>
          <button type="button" class="srs-btn" data-f-grade="3">3 · Nhớ<small>Ôn lại sau 3–7 ngày</small></button>
          <button type="button" class="srs-btn" data-f-grade="4">4 · Thuộc lòng<small>Ôn lại sau 7+ ngày</small></button>
        </div>
      </div>
    `;

    bindFlashToolbar(el);
    const card = el.querySelector("#flash-card");
    const flipAction = () => {
      flash.flipped = !flash.flipped;
      animateFlashFlip(flash.flipped);
    };
    card.addEventListener("click", flipAction);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        flipAction();
      }
    });

    el.querySelector("#f-prev").addEventListener("click", () => {
      if (flash.index > 0) {
        flash.index -= 1;
        flash.flipped = false;
        renderFlashcard();
      }
    });
    el.querySelector("#f-next").addEventListener("click", () => {
      if (flash.index < flash.queue.length - 1) {
        flash.index += 1;
        flash.flipped = false;
        renderFlashcard();
      }
    });
    el.querySelector("#f-flag").addEventListener("click", () => {
      toggleFlag(q.id);
      renderFlashcard();
    });
    el.querySelectorAll("[data-f-grade]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const g = Number(btn.dataset.fGrade);
        applySrsGrade(q.id, g);
        flash.sessionGraded += 1;
        if (flash.index < flash.queue.length - 1) {
          flash.index += 1;
          flash.flipped = false;
        } else {
          flash.flipped = false;
          showToast("Bạn đã hoàn thành lượt xem hết bộ thẻ");
        }
        renderFlashcard();
      });
    });
  }

  function bindFlashToolbar(el) {
    const ch = el.querySelector("#f-chapter");
    if (ch) ch.addEventListener("change", () => startFlashPreset({ chapter: ch.value, deck: flash.deck }));
    el.querySelectorAll("[data-f-deck]").forEach((btn) => {
      btn.addEventListener("click", () => startFlashPreset({ chapter: flash.chapter, deck: btn.dataset.fDeck }));
    });
    const tog = el.querySelector("#f-toggle-opts");
    if (tog) {
      tog.addEventListener("click", () => {
        state.settings.flashShowOptions = !state.settings.flashShowOptions;
        saveState();
        renderFlashcard();
      });
    }
    const sh = el.querySelector("#f-shuffle");
    if (sh) {
      sh.addEventListener("click", () => {
        flash.pool = shuffleArray(flash.pool);
        switchFlashBatch(flash.batchSize, 0);
      });
    }
    el.querySelectorAll("[data-f-bsize]").forEach((btn) => {
      btn.addEventListener("click", () => switchFlashBatch(Number(btn.dataset.fBsize), 0));
    });
    const fPartSel = el.querySelector("#f-part-sel");
    if (fPartSel) {
      fPartSel.addEventListener("change", () => switchFlashBatch(flash.batchSize, Number(fPartSel.value)));
    }
    const fPartPrev = el.querySelector("#f-part-prev");
    if (fPartPrev) {
      fPartPrev.addEventListener("click", () => switchFlashBatch(flash.batchSize, flash.batchIndex - 1));
    }
    const fPartNext = el.querySelector("#f-part-next");
    if (fPartNext) {
      fPartNext.addEventListener("click", () => switchFlashBatch(flash.batchSize, flash.batchIndex + 1));
    }
  }

  // ==========================================================================
  // VIEW 5: CRAM MODE ("Học vẹt" — Answer-only sheet + live collision alerts)
  // ==========================================================================
  const CRAM_ANCHORS = {
    1: 'print("Hello") + echo $x -> có thêm số 1 ở cuối -> Hello1',
    5: "$a = 5; echo $a++; (hậu tố in trước) -> giữ 5",
    15: "while ($i < 3) in từ 0 -> 3 số 012",
    25: "Hỏi BIẾN tồn tại -> isset()",
    39: "array_push($arr, 4); echo $arr[3]; -> 4",
    40: 'substr("Hello World", 0, 5) -> cắt đúng Hello (không có 1)',
    41: 'Mảng "ten", "tuoi" hỏi count($arr) -> 2',
    42: "Hỏi FILE hoặc THƯ MỤC tồn tại -> file_exists()",
    45: "basename() -> trả về Tên file",
    47: "$_FILES[...]['tmp_name'] -> Đường dẫn file tạm",
    54: "Hỏi SỐ BẢN GHI trong kết quả -> mysqli_num_rows()",
    56: "Hỏi MẢNG KẾT HỢP -> mysqli_fetch_assoc()",
    86: "is_array(array()) -> yes",
    89: "static $n = 0; gọi f(); f(); f(); -> 012",
    92: "[1,2,3] có array_pop trong for -> echo 2 lần",
    93: "while ($a++ < 3) echo $a; (tăng trước khi echo) -> 123",
    95: "Có 2 lệnh echo $i; (trong và ngoài for) -> thêm 3 thành 0123",
    96: 'foreach + $arr[] = "w" (duyệt bản sao) -> 3 ký tự',
    102: "page.php?x=5&y=2, cộng $_GET -> 7",
    105: 'FILTER_VALIDATE_IP, "127.0.0.1" -> Yes',
    119: "session_destroy() lần 3, hỏi lần 4 -> reset về 1",
  };

  function getTrapQuestionIds() {
    return QUESTIONS.filter((q) => {
      const m = COLLISIONS.qMeta.get(q.id);
      return m.isTrap || m.isDup;
    }).map((q) => q.id);
  }

  function startTrapDrill() {
    const trapIds = getTrapQuestionIds();
    practice.chapter = "all";
    practice.status = "all";
    practice.pool = shuffleArray(trapIds);
    practice.batchSize = 0;
    practice.batchIndex = 0;
    practice.queue = practice.pool.slice();
    practice.index = 0;
    practice.answers = {};
    state.settings.shuffleOpt = true;
    saveState();
    setView("practice");
    showToast(`Đã trộn ${trapIds.length} câu bẫy trùng & đảo vị trí A–D`);
  }

  function getCramPool() {
    return QUESTIONS.filter((q) => {
      if (cram.chapter !== "all" && q.chapter !== cram.chapter) return false;
      const m = COLLISIONS.qMeta.get(q.id);
      if (cram.filter === "safe" && (m.isTrap || m.isDup)) return false;
      if (cram.filter === "trap" && !m.isTrap) return false;
      if (cram.filter === "dup" && !m.isDup) return false;
      if (cram.filter === "todo" && state.cramDone[q.id]) return false;
      return true;
    }).map((q) => q.id);
  }

  function renderCram() {
    const el = document.getElementById("view-cram");
    const doneTotal = QUESTIONS.filter((q) => !!state.cramDone[q.id]).length;

    const tabsHtml = `
      <div class="toolbar">
        <div class="toolbar-group">
          <div class="batch-size-tabs" role="tablist" aria-label="Chế độ học vẹt">
            <button type="button" class="batch-tab${cram.tab === "sheet" ? " is-active" : ""}" data-cram-tab="sheet">Cặp đáp án (${QUESTIONS.length})</button>
            <button type="button" class="batch-tab${cram.tab === "collisions" ? " is-active" : ""}" data-cram-tab="collisions">Bẫy trùng đáp án (${COLLISIONS.groups.length} nhóm)</button>
          </div>
        </div>
        <div class="toolbar-group">
          <div class="cram-stats-inline">
            <span class="tag tag-ok">${COLLISIONS.safeCount} an toàn</span>
            <span class="tag tag-warn">${COLLISIONS.trapCount} bẫy chéo</span>
            <span class="tag tag-muted">Đã nạp ${doneTotal}/120</span>
          </div>
        </div>
      </div>
    `;

    const trapIdsCount = getTrapQuestionIds().length;
    const tipHtml = `
      <div class="cram-note-bar">
        <span><strong>Mẹo tránh nhầm:</strong> Học theo <strong>khóa neo câu hỏi → nội dung đáp án đúng</strong> (đừng học vẹt chữ cái A/B/C/D vì đề thi có thể đảo vị trí đáp án).</span>
        <div class="cram-bar-actions">
          <button type="button" class="btn btn-primary btn-sm" id="cram-drill-traps">Luyện trộn ${trapIdsCount} câu bẫy</button>
          ${cram.tab === "sheet" ? `<button type="button" class="btn btn-secondary btn-sm" id="cram-toggle-mask">${state.settings.cramMask ? ICONS.eye + " Hiện tất cả" : ICONS.eyeOff + " Che đáp án"}</button>` : ""}
        </div>
      </div>
    `;

    if (cram.tab === "collisions") {
      const cards = COLLISIONS.groups
        .map((g) => {
          const rightItems = g.rightIds
            .map((id) => {
              const q = Q_BY_ID.get(id);
              const cue = q.segments.map((s) => s.value).join(" ").replace(/\s+/g, " ").trim();
              const anchor = CRAM_ANCHORS[id];
              return `
                <button type="button" class="collision-mini-item" data-cram-jump="${id}">
                  <span>
                    <strong>C${id}</strong> (TT ${q.tt}) — ${escapeHtml(cue.slice(0, 110))}${cue.length > 110 ? "…" : ""}
                    ${anchor ? `<span class="cram-anchor-line">Khóa neo: ${escapeHtml(anchor)}</span>` : ""}
                  </span>
                  ${ICONS.arrowRight}
                </button>`;
            })
            .join("");

          const wrongItems = g.wrongIds.length
            ? g.wrongIds
                .map((id) => {
                  const q = Q_BY_ID.get(id);
                  const realAns = q.options[q.answer].text;
                  const anchor = CRAM_ANCHORS[id];
                  return `
                    <button type="button" class="collision-mini-item" data-cram-jump="${id}">
                      <span>
                        <strong>C${id}</strong> — đáp án đúng thật là <strong style="color:var(--ok);">${escapeHtml(realAns.slice(0, 40))}</strong>
                        ${anchor ? `<span class="cram-anchor-line">Khóa neo: ${escapeHtml(anchor)}</span>` : ""}
                      </span>
                      ${ICONS.arrowRight}
                    </button>`;
                })
                .join("")
            : `<span style="font-size:12.5px; color:var(--ink-muted);">Không xuất hiện làm đáp án sai ở câu khác (chỉ trùng đáp án đúng giữa ${g.rightIds.map((i) => "C" + i).join(" & ")}).</span>`;

          return `
            <div class="collision-card">
              <div class="collision-head">
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                  <span class="collision-token">${escapeHtml(g.label)}</span>
                  ${g.rightIds.length > 1 ? `<span class="tag tag-accent">Trùng đúng ${g.rightIds.length} câu</span>` : ""}
                  ${g.wrongIds.length > 0 ? `<span class="tag tag-warn">Nhiễu ở ${g.wrongIds.length} câu khác</span>` : ""}
                </div>
              </div>
              <div class="collision-body">
                <div class="collision-side">
                  <span class="collision-side-label" style="color:var(--ok);">ĐÚNG ở câu</span>
                  ${rightItems}
                </div>
                <div class="collision-side">
                  <span class="collision-side-label" style="color:var(--bad);">NHƯNG SAI ở câu</span>
                  ${wrongItems}
                </div>
              </div>
            </div>`;
        })
        .join("");

      el.innerHTML = `${tabsHtml}${tipHtml}<div class="collision-list">${cards}</div>`;
      bindCramCommon(el);
      el.querySelectorAll("[data-cram-jump]").forEach((btn) => {
        btn.addEventListener("click", () => {
          startPracticePreset({ chapter: "all", status: "all", shuffle: false, startId: Number(btn.dataset.cramJump) });
        });
      });
      return;
    }

    // Sheet tab
    const pool = getCramPool();
    const meta = getBatchMeta(pool, cram.batchSize, cram.batchIndex);
    cram.batchIndex = meta.index;
    const batchBar = buildBatchBarHtml("c", pool, cram.batchSize, cram.batchIndex);

    const chOpts = [`<option value="all">Tất cả chương (120)</option>`]
      .concat(CHAPTERS.map((ch) => `<option value="${ch.id}"${cram.chapter === ch.id ? " selected" : ""}>${escapeHtml(ch.short)}</option>`))
      .join("");
    const filterChips = [
      ["all", "Tất cả"],
      ["safe", `An toàn (${COLLISIONS.safeCount})`],
      ["trap", `Bẫy chéo (${COLLISIONS.trapCount})`],
      ["dup", `Trùng đúng (${COLLISIONS.dupCount})`],
      ["todo", "Chưa nạp"],
    ]
      .map(([k, l]) => `<button type="button" class="chip${cram.filter === k ? " is-active" : ""}" data-cram-filter="${k}">${l}</button>`)
      .join("");

    const filterRow = `
      <div class="bank-filter-row" style="margin-bottom:14px;">
        <label for="c-chapter" class="sr-only">Chọn chương học vẹt</label>
        <select id="c-chapter" class="select-input">${chOpts}</select>
        ${filterChips}
      </div>
    `;

    const rowsHtml = meta.slice.length
      ? meta.slice
          .map((id) => {
            const q = Q_BY_ID.get(id);
            const ch = CHAPTER_BY_ID.get(q.chapter);
            const m = COLLISIONS.qMeta.get(id);
            const isDone = !!state.cramDone[id];
            const ansOpt = q.options[q.answer];
            const masked = state.settings.cramMask && !cram.revealed[id];

            const stemText = q.segments.filter((s) => s.type === "text").map((s) => s.value).join(" ");
            const codeText = q.segments.filter((s) => s.type === "code").map((s) => s.value).join("\n");

            const warnParts = [];
            if (m.isDup) warnParts.push(`Trùng đáp án đúng với ${m.dupRightWith.map((i) => "C" + i).join(", ")}`);
            if (m.isTrap) warnParts.push(`Là đáp án SAI ở ${m.wrongIn.map((i) => "C" + i).join(", ")}`);
            const anchor = CRAM_ANCHORS[id];

            const ansContent = ansOpt.multiline ? `<code>${highlightCode(ansOpt.text)}</code>` : escapeHtml(ansOpt.text);

            return `
              <div class="cram-row${isDone ? " is-done" : ""}">
                <div class="cram-id-col">
                  <span class="q-number">C${q.id}</span>
                  <span class="q-orig">${escapeHtml(ch ? ch.short : "")}</span>
                </div>
                <div class="cram-q-col">
                  <div>${escapeHtml(stemText || "Đoạn mã sau in ra gì?")}</div>
                  ${codeText ? `<pre class="cram-q-code">${highlightCode(codeText)}</pre>` : ""}
                  ${anchor ? `<span class="cram-anchor-line">Khóa neo: ${escapeHtml(anchor)}</span>` : ""}
                </div>
                <div class="cram-a-col">
                  ${
                    masked
                      ? `<button type="button" class="cram-answer-pill is-masked" data-cram-reveal="${q.id}">Bấm để xem đáp án</button>`
                      : `<span class="cram-answer-pill">${ansContent}</span>`
                  }
                  ${warnParts.length ? `<span class="cram-warn-line">${escapeHtml(warnParts.join(" · "))}</span>` : ""}
                </div>
                <button type="button" class="cram-check-btn${isDone ? " is-done" : ""}" data-cram-done="${q.id}" aria-label="${isDone ? "Bỏ đánh dấu đã nạp" : "Đánh dấu đã nạp"}">
                  ${ICONS.check}
                </button>
              </div>`;
          })
          .join("")
      : `<div class="empty-state"><h3>Không có câu nào khớp bộ lọc</h3><p>Đổi bộ lọc để tiếp tục xem danh sách học vẹt.</p></div>`;

    el.innerHTML = `${tabsHtml}${tipHtml}${filterRow}${batchBar}<div class="cram-ledger">${rowsHtml}</div>`;
    bindCramCommon(el);

    const chSel = el.querySelector("#c-chapter");
    if (chSel) {
      chSel.addEventListener("change", () => {
        cram.chapter = chSel.value;
        cram.batchIndex = 0;
        renderCram();
      });
    }
    el.querySelectorAll("[data-cram-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        cram.filter = btn.dataset.cramFilter;
        cram.batchIndex = 0;
        renderCram();
      });
    });
    el.querySelectorAll("[data-c-bsize]").forEach((btn) => {
      btn.addEventListener("click", () => {
        cram.batchSize = Number(btn.dataset.cBsize);
        state.settings.cramBatchSize = cram.batchSize;
        cram.batchIndex = 0;
        saveState();
        renderCram();
      });
    });
    const cSel = el.querySelector("#c-part-sel");
    if (cSel) {
      cSel.addEventListener("change", () => {
        cram.batchIndex = Number(cSel.value);
        renderCram();
      });
    }
    const cPrev = el.querySelector("#c-part-prev");
    if (cPrev) {
      cPrev.addEventListener("click", () => {
        cram.batchIndex = Math.max(0, cram.batchIndex - 1);
        renderCram();
      });
    }
    const cNext = el.querySelector("#c-part-next");
    if (cNext) {
      cNext.addEventListener("click", () => {
        cram.batchIndex += 1;
        renderCram();
      });
    }
    el.querySelectorAll("[data-cram-reveal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        cram.revealed[Number(btn.dataset.cramReveal)] = true;
        renderCram();
      });
    });
    el.querySelectorAll("[data-cram-done]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.cramDone);
        if (state.cramDone[id]) delete state.cramDone[id];
        else state.cramDone[id] = true;
        saveState();
        renderCram();
      });
    });
  }

  function bindCramCommon(el) {
    el.querySelectorAll("[data-cram-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        cram.tab = btn.dataset.cramTab;
        renderCram();
      });
    });
    const drillTrapsBtn = el.querySelector("#cram-drill-traps");
    if (drillTrapsBtn) {
      drillTrapsBtn.addEventListener("click", startTrapDrill);
    }
    const maskBtn = el.querySelector("#cram-toggle-mask");
    if (maskBtn) {
      maskBtn.addEventListener("click", () => {
        state.settings.cramMask = !state.settings.cramMask;
        cram.revealed = {};
        saveState();
        renderCram();
      });
    }
  }

  const quick = {
    query: "",
    showRelated: false,
  };

  function findRelatedQuestions(rawQuery, primaryMatches, limit = 8) {
    const exclude = new Set(primaryMatches.map((m) => m.id));
    const qFold = stripVi(rawQuery || "").replace(/\s+/g, " ").trim();
    const tokens = Array.from(new Set(qFold.split(" ").filter((t) => t.length >= 2 || /^\d+$/.test(t))));

    if (!qFold) {
      // Empty query + Enter -> surface the 16 high-priority trap/duplicate questions
      return getTrapQuestionIds().map((id) => Q_BY_ID.get(id)).filter(Boolean);
    }

    const topChapters = new Set(primaryMatches.slice(0, 3).map((m) => m.chapter));
    const refTokens = new Set(tokens);
    // Also gather short PHP function/keyword cues from the top match if present
    if (primaryMatches.length > 0) {
      const refText = primaryMatches[0].segments.map((s) => s.value).join(" ");
      const codeWords = refText.match(/\$[a-zA-Z_][a-zA-Z0-9_]*|\b[a-z_][a-z0-9_]{3,}\b/gi) || [];
      const stop = new Set(["trong", "doan", "code", "nhung", "duoc", "phai", "khong", "hoac", "nhieu", "echo", "print", "true", "false", "null", "from", "select", "where"]);
      for (const w of codeWords) {
        const wf = stripVi(w);
        if (!stop.has(wf) && wf.length >= 4) refTokens.add(wf);
      }
    }

    const scored = [];
    for (const entry of SEARCH_INDEX) {
      if (exclude.has(entry.q.id)) continue;
      let score = 0;
      for (const t of tokens) {
        if (entry.qFold.includes(t)) score += 30;
        else if (entry.ansFold.includes(t)) score += 16;
      }
      for (const rt of refTokens) {
        if (entry.qFold.includes(rt)) score += 10;
      }
      if (topChapters.has(entry.q.chapter)) score += 12;
      if (score >= 12) scored.push({ q: entry.q, score });
    }
    scored.sort((a, b) => b.score - a.score || a.q.id - b.q.id);
    return scored.slice(0, limit).map((x) => x.q);
  }

  function unescapeHtmlEntities(str) {
    return String(str ?? "")
      .replace(/&#39;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&gt;/g, ">")
      .replace(/&lt;/g, "<")
      .replace(/&amp;/g, "&");
  }

  // Highlight query tokens INSIDE already syntax-highlighted HTML without touching tags
  function highlightInsideHtml(html, query) {
    const q = String(query ?? "").trim();
    if (!q) return html;
    return String(html)
      .split(/(<[^>]+>)/g)
      .map((part) => {
        if (!part || part.startsWith("<")) return part;
        return highlightQueryText(unescapeHtmlEntities(part), q);
      })
      .join("");
  }

  function renderQuickItemHtml(item, highlightQuery, kind = "exact") {
    const ch = CHAPTER_BY_ID.get(item.chapter);
    const ansOpt = item.options[item.answer];
    const m = COLLISIONS.qMeta.get(item.id);
    const anchor = CRAM_ANCHORS[item.id];
    const isRel = kind === "related";

    const stemParts = item.segments
      .map((seg) => {
        if (seg.type === "code") {
          const codeHtml = highlightQuery
            ? highlightInsideHtml(highlightCode(seg.value), highlightQuery)
            : highlightCode(seg.value);
          return `<pre class="qs-code"><code>${codeHtml}</code></pre>`;
        }
        return `<div class="qs-question">${highlightQuery ? highlightQueryText(seg.value, highlightQuery) : escapeHtml(seg.value)}</div>`;
      })
      .join("");

    const warnBits = [];
    if (m.isDup) warnBits.push(`Trùng đáp án đúng với ${m.dupRightWith.map((i) => "C" + i).join(", ")}`);
    if (m.isTrap) warnBits.push(`Nhiễu ở ${m.wrongIn.map((i) => "C" + i).join(", ")}`);
    if (anchor && (m.isDup || m.isTrap)) warnBits.push(anchor);

    const ansHtml = ansOpt.multiline
      ? `<code>${highlightQuery ? highlightInsideHtml(highlightCode(ansOpt.text), highlightQuery) : highlightCode(ansOpt.text)}</code>`
      : (highlightQuery ? highlightQueryText(ansOpt.text, highlightQuery) : escapeHtml(ansOpt.text));

    const kindBadge = isRel
      ? `<span class="tag tag-muted">Liên quan</span>`
      : kind === "exact"
      ? `<span class="tag tag-accent">Chính xác</span>`
      : "";

    return `
      <article class="qs-item${isRel ? " qs-item-related" : ""}">
        <div class="qs-item-meta">
          <span class="qs-meta-left">${kindBadge}<strong>Câu ${item.id}</strong> · TT ${item.tt} · ${escapeHtml(ch ? ch.short : "")}</span>
          <button type="button" class="qs-open-link" data-qs-open="${item.id}">Xem đủ 4 đáp án ${ICONS.arrowRight}</button>
        </div>
        ${stemParts}
        <div class="qs-answer">${ICONS.check}<span>${ansHtml}</span></div>
        ${warnBits.length ? `<div class="qs-trap">${escapeHtml(warnBits.join(" · "))}</div>` : ""}
      </article>`;
  }

  function renderQuickResults(el) {
    const q = quick.query.trim();
    const resEl = el.querySelector("#qs-results-wrap");
    const countEl = el.querySelector("#qs-count");
    const clearBtn = el.querySelector("#qs-clear");
    if (clearBtn) clearBtn.hidden = !q;

    const bindOpenLinks = () => {
      resEl.querySelectorAll("[data-qs-open]").forEach((btn) => {
        btn.addEventListener("click", () => {
          startPracticePreset({ chapter: "all", status: "all", shuffle: false, startId: Number(btn.dataset.qsOpen) });
        });
      });
    };

    if (!q && !quick.showRelated) {
      if (countEl) countEl.textContent = "120 câu";
      const samples = ["bien cuc bo", "array_pop", "session_destroy", "limit 0,5", "TT 115"];
      resEl.innerHTML = `
        <div class="qs-idle">
          <p>Gõ vài từ bất kỳ trong câu hỏi, đoạn code hoặc số câu — nhấn <kbd>Enter</kbd> để xem thêm câu liên quan.</p>
          <div class="qs-examples">
            ${samples.map((s) => `<button type="button" class="chip" data-qs-sample="${escapeHtml(s)}">${escapeHtml(s)}</button>`).join("")}
          </div>
        </div>
      `;
      resEl.querySelectorAll("[data-qs-sample]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const inp = el.querySelector("#qs-input");
          quick.query = btn.dataset.qsSample;
          quick.showRelated = false;
          inp.value = quick.query;
          renderQuickResults(el);
          inp.focus();
        });
      });
      return;
    }

    if (!q && quick.showRelated) {
      const suggested = findRelatedQuestions("", []);
      if (countEl) countEl.textContent = `${suggested.length} gợi ý`;
      resEl.innerHTML = `
        <section class="qs-group qs-group-related" id="qs-group-related">
          <div class="qs-group-head">
            <span class="qs-group-title">Gợi ý · ${suggested.length} câu dễ nhầm nhất</span>
            <span class="qs-group-sub">Các câu trùng/bẫy chéo nên liếc lại trước khi thi</span>
          </div>
          <div class="qs-results">${suggested.map((item) => renderQuickItemHtml(item, "", "related")).join("")}</div>
        </section>
      `;
      bindOpenLinks();
      return;
    }

    const matches = searchQuestionsFast(q);
    const directSlice = matches.slice(0, 30);
    const related = quick.showRelated ? findRelatedQuestions(q, directSlice, 8) : [];

    if (countEl) {
      countEl.textContent = related.length
        ? `${matches.length} chính xác · ${related.length} liên quan`
        : `${matches.length} chính xác`;
    }

    if (matches.length === 0 && related.length === 0) {
      resEl.innerHTML = `<div class="qs-idle"><p>Không tìm thấy câu nào khớp "<strong>${escapeHtml(q)}</strong>". Nhấn <kbd>Enter</kbd> để tìm câu gần giống.</p></div>`;
      return;
    }

    const jumpNavHtml = directSlice.length > 0 && related.length > 0
      ? `<div class="qs-group-nav">
           <button type="button" class="qs-jump-pill is-exact" data-qs-jump="#qs-group-exact">Khớp chính xác (${directSlice.length})</button>
           <button type="button" class="qs-jump-pill" data-qs-jump="#qs-group-related">Câu liên quan (${related.length})</button>
         </div>`
      : "";

    const directHtml = directSlice.length
      ? `<section class="qs-group qs-group-exact" id="qs-group-exact">
           <div class="qs-group-head">
             <span class="qs-group-title">Khớp chính xác (${directSlice.length})</span>
             <span class="qs-group-sub">Chứa từ khóa hoặc mã câu bạn tìm</span>
           </div>
           <div class="qs-results">${directSlice.map((item) => renderQuickItemHtml(item, q, "exact")).join("")}</div>
         </section>`
      : `<div class="qs-idle" style="padding:18px 4px;"><p style="margin-bottom:0;">Không có câu khớp chính xác cho "<strong>${escapeHtml(q)}</strong>" — xem nhóm câu liên quan bên dưới.</p></div>`;

    const extraNote = matches.length > 30 ? `<div class="qs-idle" style="padding:14px 0;"><p>Đang hiện 30 câu khớp nhất trong ${matches.length} kết quả.</p></div>` : "";

    const relatedHtml = related.length
      ? `<section class="qs-group qs-group-related" id="qs-group-related">
           <div class="qs-group-head">
             <span class="qs-group-title">Câu liên quan (${related.length})</span>
             <span class="qs-group-sub">Cùng chương hoặc từ khóa gần (không trùng đúng cụm bạn gõ)</span>
           </div>
           <div class="qs-results">${related.map((item) => renderQuickItemHtml(item, q, "related")).join("")}</div>
         </section>`
      : (!quick.showRelated ? `<div class="qs-enter-hint">Nhấn <kbd>Enter</kbd> để hiện thêm các câu liên quan</div>` : "");

    resEl.innerHTML = `${jumpNavHtml}${directHtml}${extraNote}${relatedHtml}`;
    resEl.querySelectorAll("[data-qs-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = resEl.querySelector(btn.dataset.qsJump);
        if (target) target.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
      });
    });
    bindOpenLinks();
  }

  function renderQuickSearch() {
    const el = document.getElementById("view-quick");
    el.innerHTML = `
      <div class="qs-shell">
        <div class="qs-box">
          ${ICONS.search}
          <label for="qs-input" class="sr-only">Tìm nhanh câu hỏi PHP</label>
          <input type="text" id="qs-input" placeholder="Tìm câu hỏi, đoạn code hoặc số câu (vd: bien cuc bo, TT 115)…" value="${escapeHtml(quick.query)}" autocomplete="off" spellcheck="false" />
          <span class="qs-count" id="qs-count">120 câu</span>
          <button type="button" class="icon-btn" id="qs-clear" aria-label="Xóa từ khóa"${quick.query ? "" : " hidden"}>${ICONS.x}</button>
        </div>
        <div id="qs-results-wrap"></div>
      </div>
    `;

    renderQuickResults(el);

    const inp = el.querySelector("#qs-input");
    const clr = el.querySelector("#qs-clear");
    inp.addEventListener("input", () => {
      quick.query = inp.value;
      quick.showRelated = false;
      renderQuickResults(el);
    });
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        quick.query = inp.value;
        quick.showRelated = true;
        renderQuickResults(el);
        const firstSection = el.querySelector("#qs-group-related");
        if (firstSection && searchQuestionsFast(quick.query).length === 0) {
          firstSection.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "nearest" });
        }
        return;
      }
      if (e.key === "Escape" && (inp.value || quick.showRelated)) {
        e.stopPropagation();
        quick.query = "";
        quick.showRelated = false;
        inp.value = "";
        renderQuickResults(el);
      }
    });
    clr.addEventListener("click", () => {
      quick.query = "";
      quick.showRelated = false;
      inp.value = "";
      renderQuickResults(el);
      inp.focus();
    });
    setTimeout(() => inp.focus(), 20);
  }

  // ==========================================================================
  // VIEW 6: SEARCHABLE BANK (Batch-mounted via IntersectionObserver, U25)
  // ==========================================================================
  function renderBankItemHtml(q) {
    const p = getProg(q.id);
    const ch = CHAPTER_BY_ID.get(q.chapter);
    const showAns = state.settings.bankShowAnswers;
    const opts = ["A", "B", "C", "D"]
      .map((k) => {
        const opt = q.options[k];
        const cls = showAns && k === q.answer ? "bank-opt is-correct" : "bank-opt";
        return `<div class="${cls}"><strong>${k}.</strong> ${
          opt.multiline ? `<span class="bank-opt-code">${highlightCode(opt.text)}</span>` : escapeHtml(opt.text)
        }</div>`;
      })
      .join("");

    return `
      <article class="bank-item" data-bank-id="${q.id}">
        <div class="bank-item-head">
          <div class="q-meta-left">
            <span class="q-number">Câu ${q.id}</span>
            <span class="q-orig">TT gốc: ${q.tt}</span>
            <span class="tag tag-muted">${escapeHtml(ch ? ch.short : "")}</span>
            ${q.supplemented ? `<span class="tag tag-warn">Bổ sung</span>` : ""}
            ${isMastered(p) ? `<span class="tag tag-ok">Đã thuộc</span>` : ""}
            ${!isMastered(p) && isWeak(p) ? `<span class="tag tag-bad">Hay sai</span>` : ""}
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <button type="button" class="btn btn-ghost btn-sm" data-bank-drill="${q.id}">Luyện câu này</button>
            <button type="button" class="icon-btn${p.flagged ? " is-flagged" : ""}" data-bank-flag="${q.id}" aria-label="Đánh dấu Câu ${q.id}">
              ${p.flagged ? ICONS.bookmarkFill : ICONS.bookmark}
            </button>
          </div>
        </div>
        ${renderSegments(q.segments, true)}
        <div class="bank-options">${opts}</div>
        ${
          showAns
            ? `<div class="bank-expl"><strong style="color:var(--ok);">Đáp án ${q.answer}:</strong> ${escapeHtml(q.explanation)}${
                q.note ? `<div class="tech-note">${escapeHtml(q.note)}</div>` : ""
              }</div>`
            : ""
        }
      </article>
    `;
  }

  function renderBankListItems(container, matches) {
    const slice = matches.slice(0, bank.renderedCount);
    const listEl = container.querySelector("#bank-list");
    const sentinel = container.querySelector("#bank-sentinel");
    const countEl = container.querySelector("#bank-count-label");
    if (countEl) countEl.textContent = `Hiển thị ${slice.length} / ${matches.length} câu`;

    if (matches.length === 0) {
      listEl.innerHTML = `<div class="empty-state"><h3>Không tìm thấy câu hỏi phù hợp</h3><p>Thử xóa bộ lọc hoặc tìm bằng từ khóa khác (vd: session, mysqli, isset, TT 115).</p><button type="button" class="btn btn-secondary" id="bank-clear-btn">Xóa bộ lọc</button></div>`;
      const clr = listEl.querySelector("#bank-clear-btn");
      if (clr) {
        clr.addEventListener("click", () => {
          bank.query = "";
          bank.chapter = "all";
          bank.status = "all";
          renderBank();
        });
      }
      if (sentinel) sentinel.hidden = true;
      return;
    }

    listEl.innerHTML = slice.map(renderBankItemHtml).join("");
    bindBankItemActions(listEl);

    if (sentinel) {
      sentinel.hidden = bank.renderedCount >= matches.length;
    }
  }

  function bindBankItemActions(listEl) {
    listEl.querySelectorAll("[data-bank-drill]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.bankDrill);
        startPracticePreset({ chapter: "all", status: "all", shuffle: false, startId: id });
      });
    });
    listEl.querySelectorAll("[data-bank-flag]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.bankFlag);
        const flagged = toggleFlag(id);
        btn.classList.toggle("is-flagged", flagged);
        btn.innerHTML = flagged ? ICONS.bookmarkFill : ICONS.bookmark;
      });
    });
  }

  function renderBank() {
    const el = document.getElementById("view-bank");
    const matches = filterQuestions(bank.chapter, bank.status, bank.query);
    bank.renderedCount = Math.min(Math.max(BANK_BATCH, bank.renderedCount), Math.max(BANK_BATCH, matches.length));

    const chOpts = [`<option value="all">Tất cả 7 chương</option>`]
      .concat(CHAPTERS.map((c) => `<option value="${c.id}"${bank.chapter === c.id ? " selected" : ""}>${escapeHtml(c.name)}</option>`))
      .join("");
    const chips = [
      ["all", "Tất cả"],
      ["weak", "Hay sai"],
      ["mastered", "Đã thuộc"],
      ["flagged", "Đánh dấu"],
      ["supp", "Bổ sung (34)"],
      ["note", "Có lưu ý kỹ thuật"],
    ]
      .map(([k, l]) => `<button type="button" class="chip${bank.status === k ? " is-active" : ""}" data-b-status="${k}">${l}</button>`)
      .join("");

    el.innerHTML = `
      <div class="bank-search-bar">
        <div class="bank-search-input-wrap">
          ${ICONS.search}
          <label for="bank-search" class="sr-only">Tìm trong ngân hàng 120 câu</label>
          <input type="text" id="bank-search" placeholder="Tìm theo từ khóa PHP, số câu (vd: 42), hoặc TT gốc (vd: TT 115)…" value="${escapeHtml(bank.query)}" />
        </div>
        <select id="bank-chapter" class="select-input" style="height:38px;">${chOpts}</select>
        <button type="button" class="btn btn-secondary" id="bank-toggle-ans">
          ${state.settings.bankShowAnswers ? ICONS.eyeOff : ICONS.eye}
          ${state.settings.bankShowAnswers ? "Ẩn đáp án" : "Hiện đáp án"}
        </button>
      </div>
      <div class="bank-filter-row">
        ${chips}
        <span style="margin-left:auto; font-size:12px; color:var(--ink-muted);" class="tabular" id="bank-count-label"></span>
      </div>
      <div class="bank-list" id="bank-list"></div>
      <div id="bank-sentinel" style="padding:18px; text-align:center;" hidden>
        <button type="button" class="btn btn-secondary btn-sm" id="bank-load-more">Tải thêm câu hỏi</button>
      </div>
    `;

    renderBankListItems(el, matches);

    // Progressive batch mount via IntersectionObserver (never content-visibility: auto, U25)
    if (bank.observer) bank.observer.disconnect();
    const sentinel = el.querySelector("#bank-sentinel");
    if (sentinel && "IntersectionObserver" in window) {
      bank.observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            const curMatches = filterQuestions(bank.chapter, bank.status, bank.query);
            if (bank.renderedCount < curMatches.length) {
              bank.renderedCount += BANK_BATCH;
              renderBankListItems(el, curMatches);
            }
          }
        },
        { rootMargin: "300px" }
      );
      bank.observer.observe(sentinel);
    }

    const loadMoreBtn = el.querySelector("#bank-load-more");
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", () => {
        const curMatches = filterQuestions(bank.chapter, bank.status, bank.query);
        bank.renderedCount += BANK_BATCH;
        renderBankListItems(el, curMatches);
      });
    }

    const searchInput = el.querySelector("#bank-search");
    let timer = null;
    searchInput.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        bank.query = searchInput.value;
        bank.renderedCount = BANK_BATCH;
        renderBankListItems(el, filterQuestions(bank.chapter, bank.status, bank.query));
      }, 90);
    });

    el.querySelector("#bank-chapter").addEventListener("change", (e) => {
      bank.chapter = e.target.value;
      bank.renderedCount = BANK_BATCH;
      const runUpdate = () => renderBankListItems(el, filterQuestions(bank.chapter, bank.status, bank.query));
      if (hasFlip && !reducedMotion()) {
        const flipState = window.Flip.getState("#bank-list .bank-item");
        runUpdate();
        window.Flip.from(flipState, { duration: 0.28, ease: "power2.out", prune: true });
      } else {
        runUpdate();
      }
    });

    el.querySelectorAll("[data-b-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        bank.status = btn.dataset.bStatus;
        bank.renderedCount = BANK_BATCH;
        el.querySelectorAll("[data-b-status]").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderBankListItems(el, filterQuestions(bank.chapter, bank.status, bank.query));
      });
    });

    el.querySelector("#bank-toggle-ans").addEventListener("click", () => {
      state.settings.bankShowAnswers = !state.settings.bankShowAnswers;
      saveState();
      renderBank();
    });
  }

  // ==========================================================================
  // MODALS: Command Palette, Settings/Backup, Confirm (Esc focus trap)
  // ==========================================================================
  let lastFocusedEl = null;

  function openModal(id) {
    lastFocusedEl = document.activeElement;
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = false;
    const panel = modal.querySelector(".modal-panel");
    if (panel && hasGsap && !reducedMotion()) {
      window.gsap.fromTo(panel, { opacity: 0, y: -10, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.2, ease: "power3.out", clearProps: "transform" });
    }
    const firstInput = modal.querySelector("input, button:not([data-close-modal])");
    if (firstInput) setTimeout(() => firstInput.focus(), 20);
  }

  function closeModal(id, restoreFocus = true) {
    const modal = document.getElementById(id);
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    const prev = lastFocusedEl;
    lastFocusedEl = null;
    if (restoreFocus && prev && typeof prev.focus === "function") {
      setTimeout(() => prev.focus(), 0);
    }
  }

  function closeTopModal() {
    for (const id of ["confirm-modal", "settings-modal", "cmd-modal"]) {
      const m = document.getElementById(id);
      if (m && !m.hidden) {
        closeModal(id);
        return true;
      }
    }
    return false;
  }

  function openConfirmModal({ title, message, confirmLabel = "Xác nhận", danger = false, onConfirm }) {
    document.getElementById("confirm-title").textContent = title;
    document.getElementById("confirm-body").innerHTML = `<p style="font-size:14px; color:var(--ink-secondary);">${message}</p>`;
    const foot = document.getElementById("confirm-foot");
    foot.innerHTML = `
      <button type="button" class="btn btn-secondary btn-sm" data-close-modal="confirm-modal">Quay lại</button>
      <button type="button" class="btn ${danger ? "btn-danger" : "btn-primary"} btn-sm" id="confirm-ok-btn">${escapeHtml(confirmLabel)}</button>
    `;
    foot.querySelector("[data-close-modal]").addEventListener("click", () => closeModal("confirm-modal"));
    foot.querySelector("#confirm-ok-btn").addEventListener("click", () => {
      closeModal("confirm-modal");
      onConfirm();
    });
    openModal("confirm-modal");
  }

  const cmdState = { items: [], selectedIdx: -1 };

  function openCmdPalette() {
    const input = document.getElementById("cmd-input");
    input.value = "";
    cmdState.selectedIdx = -1;
    renderCmdResults("");
    openModal("cmd-modal");
  }

  function syncCmdHighlight() {
    const res = document.getElementById("cmd-results");
    res.querySelectorAll("[data-cmd-idx]").forEach((btn) => {
      const active = Number(btn.dataset.cmdIdx) === cmdState.selectedIdx;
      btn.classList.toggle("is-active", active);
      if (active) btn.scrollIntoView({ block: "nearest" });
    });
  }

  function renderCmdResults(query) {
    const res = document.getElementById("cmd-results");
    const q = query.trim().toLowerCase();
    const items = [];
    cmdState.selectedIdx = -1;

    if (!q) {
      items.push(
        { label: "Tổng quan tiến độ", sub: "Xem biểu đồ 7 chương và chuỗi ngày học", action: () => setView("overview") },
        { label: "Luyện tập câu hay sai", sub: "Tập trung xử lý các câu làm sai gần nhất", action: () => startPracticePreset({ status: "weak", shuffle: true }) },
        { label: "Thi thử 40 câu / 30 phút", sub: "Mô phỏng đề thi bấm giờ chuẩn", action: () => { exam.presetCount = 40; exam.presetMinutes = 30; exam.mode = "setup"; setView("exam"); } },
        { label: "Flashcard 3D phản xạ nhanh", sub: "Lật thẻ Space, chấm nhớ bằng phím 1–4", action: () => startFlashPreset({ deck: "all" }) },
        { label: "Học vẹt — chỉ học đáp án", sub: `${COLLISIONS.safeCount} câu an toàn · cảnh báo ${COLLISIONS.trapCount} câu bẫy trùng`, action: () => setView("cram") },
        { label: "Tìm nhanh (tối giản)", sub: "Gõ không dấu, chỉ hiện câu hỏi và đáp án đúng", action: () => setView("quick") },
        { label: "Tra cứu toàn bộ 120 câu", sub: "Tìm từ khóa, lọc câu bổ sung & lưu ý", action: () => setView("bank") }
      );
      CHAPTERS.forEach((c) => {
        items.push({ label: `Chương: ${c.name}`, sub: "Mở luyện tập riêng chương này", action: () => startPracticePreset({ chapter: c.id }) });
      });
    } else {
      const qMatches = searchQuestionsFast(q).slice(0, 10);
      qMatches.forEach((item) => {
        const stem = item.segments.map((s) => s.value).join(" ").replace(/\s+/g, " ").trim();
        const ansTxt = item.options[item.answer].text.replace(/\s+/g, " ").trim();
        items.push({
          label: `Câu ${item.id} · TT ${item.tt} · ${CHAPTER_BY_ID.get(item.chapter)?.short || ""}`,
          sub: stem.slice(0, 110),
          answer: ansTxt,
          multiline: item.options[item.answer].multiline,
          action: () => startPracticePreset({ chapter: "all", status: "all", shuffle: false, startId: item.id }),
        });
      });
    }

    cmdState.items = items;

    if (items.length === 0) {
      res.innerHTML = `<div style="padding:20px; text-align:center; font-size:13px; color:var(--ink-muted);">Không khớp trực tiếp cho "${escapeHtml(query)}" — nhấn <kbd>Enter</kbd> để xem các câu liên quan.</div>`;
      return;
    }

    res.innerHTML = items
      .map(
        (it, i) => `
      <button type="button" class="cmd-item" data-cmd-idx="${i}">
        <span style="min-width:0; flex:1;">
          <strong style="display:block; font-weight:600; font-size:12.5px; color:var(--ink-muted);">${escapeHtml(it.label)}</strong>
          <span class="cmd-item-sub" style="color:var(--ink); font-size:13.5px; white-space:normal;">${it.answer ? highlightQueryText(it.sub, q) : escapeHtml(it.sub)}</span>
          ${it.answer ? `<span class="cmd-ans-line">${ICONS.check} ${it.multiline ? `<code>${highlightQueryText(it.answer.slice(0, 90), q)}</code>` : highlightQueryText(it.answer, q)}</span>` : ""}
        </span>
        ${ICONS.arrowRight}
      </button>`
      )
      .join("") + (q ? `<div style="padding:8px 12px 4px; font-size:11.5px; color:var(--ink-muted); border-top:1px solid var(--line); margin-top:4px;">Nhấn <kbd>↑</kbd><kbd>↓</kbd> để chọn 1 câu, hoặc <kbd>Enter</kbd> để mở toàn bộ kết quả liên quan.</div>` : "");

    res.querySelectorAll("[data-cmd-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const fn = items[Number(btn.dataset.cmdIdx)].action;
        closeModal("cmd-modal", false);
        fn();
      });
    });
  }

  function openSettingsModal() {
    const body = document.getElementById("settings-body");
    let resetArmed = false;

    const renderBody = (errorMsg = "") => {
      body.innerHTML = `
        <div class="setting-row">
          <div>
            <div class="setting-title">Âm báo nhẹ khi trả lời</div>
            <div class="setting-desc">Phát tiếng tick/bíp êm khi chọn đáp án trong chế độ Luyện tập</div>
          </div>
          <button type="button" class="chip${state.settings.sound ? " is-active" : ""}" id="set-sound-btn">${state.settings.sound ? "Đang bật" : "Đang tắt"}</button>
        </div>
        <div class="setting-row">
          <div>
            <div class="setting-title">Sao lưu tiến độ</div>
            <div class="setting-desc">Xuất hoặc nhập file JSON để giữ lại lịch sử học trên máy khác</div>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="btn btn-secondary btn-sm" id="set-export-btn">Xuất JSON</button>
            <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
              Nhập JSON
              <input type="file" id="set-import-input" accept="application/json" class="sr-only" />
            </label>
          </div>
        </div>
        ${errorMsg ? `<div class="inline-error" role="alert">${escapeHtml(errorMsg)}</div>` : ""}
        <div class="setting-row">
          <div>
            <div class="setting-title">Xóa toàn bộ tiến độ</div>
            <div class="setting-desc">Đưa cả 120 câu, lịch ôn và lịch sử thi thử về trạng thái ban đầu</div>
          </div>
          <button type="button" class="btn btn-danger btn-sm" id="set-reset-btn">${resetArmed ? "Bấm lần nữa để xóa" : "Đặt lại"}</button>
        </div>
        <div>
          <div class="setting-title" style="margin-bottom:8px;">Phím tắt nhanh</div>
          <div class="shortcut-table">
            <span><kbd>A</kbd>–<kbd>D</kbd> / <kbd>1</kbd>–<kbd>4</kbd> Chọn đáp án</span>
            <span><kbd>←</kbd> / <kbd>→</kbd> Câu trước / sau</span>
            <span><kbd>Space</kbd> Lật Flashcard</span>
            <span><kbd>1</kbd>–<kbd>4</kbd> Chấm mức nhớ</span>
            <span><kbd>F</kbd> Đánh dấu câu hỏi</span>
            <span><kbd>Ctrl K</kbd> hoặc <kbd>/</kbd> Tìm nhanh</span>
          </div>
        </div>
      `;

      body.querySelector("#set-sound-btn").addEventListener("click", () => {
        state.settings.sound = !state.settings.sound;
        saveState();
        renderBody();
      });

      body.querySelector("#set-export-btn").addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `tien-do-on-tap-php-${todayKey()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast("Đã xuất file sao lưu tiến độ JSON");
      });

      body.querySelector("#set-import-input").addEventListener("change", (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result));
            if (!parsed || typeof parsed !== "object" || !parsed.progress) {
              renderBody("File JSON không đúng định dạng sao lưu của trang ôn tập.");
              return;
            }
            const base = defaultState();
            state = {
              ...base,
              ...parsed,
              settings: { ...base.settings, ...(parsed.settings || {}) },
            };
            saveState();
            applyTheme(state.settings.theme);
            updateGlobalProgressChrome();
            setView(currentView, { skipScroll: true });
            closeModal("settings-modal");
            showToast("Đã khôi phục tiến độ từ file JSON");
          } catch {
            renderBody("Không đọc được file JSON. Vui lòng kiểm tra lại file đã chọn.");
          }
        };
        reader.readAsText(file, "utf-8");
      });

      body.querySelector("#set-reset-btn").addEventListener("click", () => {
        if (!resetArmed) {
          resetArmed = true;
          renderBody();
          return;
        }
        const keepTheme = state.settings.theme;
        state = defaultState();
        state.settings.theme = keepTheme;
        saveState();
        practice.answers = {};
        flash.sessionGraded = 0;
        exam.mode = "setup";
        updateGlobalProgressChrome();
        setView(currentView, { skipScroll: true });
        closeModal("settings-modal");
        showToast("Đã đặt lại toàn bộ tiến độ học");
      });
    };

    renderBody();
    openModal("settings-modal");
  }

  // ---- Mobile Rail Drawer ----
  function openMobileRail() {
    document.getElementById("nav-rail").classList.add("is-open");
    document.getElementById("rail-backdrop").hidden = false;
  }

  function closeMobileRail() {
    document.getElementById("nav-rail").classList.remove("is-open");
    document.getElementById("rail-backdrop").hidden = true;
  }

  // ---- Global Keyboard Shortcuts ----
  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    const inInput = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openCmdPalette();
      return;
    }

    if (e.key === "Escape") {
      if (closeTopModal()) {
        e.preventDefault();
        return;
      }
      closeMobileRail();
      return;
    }

    // Any modal open -> ignore view shortcuts
    if (!document.getElementById("cmd-modal").hidden || !document.getElementById("settings-modal").hidden || !document.getElementById("confirm-modal").hidden) {
      return;
    }

    if (inInput) return;

    if (e.key === "/") {
      e.preventDefault();
      openCmdPalette();
      return;
    }

    const key = e.key.toLowerCase();

    if (currentView === "practice" && practice.queue.length > 0) {
      const qId = practice.queue[practice.index];
      const rec = practice.answers[qId];
      if (key === "arrowright" || key === "n") {
        if (practice.index < practice.queue.length - 1) {
          practice.index += 1;
          renderPractice();
        }
      } else if (key === "arrowleft" || key === "p") {
        if (practice.index > 0) {
          practice.index -= 1;
          renderPractice();
        }
      } else if (key === "f" || key === "s") {
        toggleFlag(qId);
        renderPractice();
      } else if (!rec && ["a", "b", "c", "d", "1", "2", "3", "4"].includes(key)) {
        const idxMap = { a: 0, b: 1, c: 2, d: 3, 1: 0, 2: 1, 3: 2, 4: 3 };
        const btn = document.querySelectorAll("#p-options .option-btn")[idxMap[key]];
        if (btn) btn.click();
      } else if (rec && ["1", "2", "3", "4"].includes(key)) {
        const gBtn = document.querySelector(`[data-srs-grade="${key}"]`);
        if (gBtn) gBtn.click();
      }
    } else if (currentView === "exam" && exam.mode === "active") {
      if (key === "arrowright") {
        if (exam.index < exam.queue.length - 1) { exam.index += 1; renderExam(); }
      } else if (key === "arrowleft") {
        if (exam.index > 0) { exam.index -= 1; renderExam(); }
      } else if (key === "f") {
        const qId = exam.queue[exam.index];
        exam.flags[qId] = !exam.flags[qId];
        renderExam();
      } else if (["a", "b", "c", "d", "1", "2", "3", "4"].includes(key)) {
        const map = { a: "A", b: "B", c: "C", d: "D", 1: "A", 2: "B", 3: "C", 4: "D" };
        const btn = document.querySelector(`[data-exam-pick="${map[key]}"]`);
        if (btn) btn.click();
      }
    } else if (currentView === "flashcard" && flash.queue.length > 0) {
      if (e.code === "Space") {
        e.preventDefault();
        flash.flipped = !flash.flipped;
        animateFlashFlip(flash.flipped);
      } else if (key === "arrowright") {
        if (flash.index < flash.queue.length - 1) { flash.index += 1; flash.flipped = false; renderFlashcard(); }
      } else if (key === "arrowleft") {
        if (flash.index > 0) { flash.index -= 1; flash.flipped = false; renderFlashcard(); }
      } else if (key === "f") {
        toggleFlag(flash.queue[flash.index]);
        renderFlashcard();
      } else if (["1", "2", "3", "4"].includes(key)) {
        const btn = document.querySelector(`[data-f-grade="${key}"]`);
        if (btn) btn.click();
      }
    }
  });

  // ---- Wire Static Listeners ----
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => setView(btn.dataset.view));
  });
  document.querySelector(".brand").addEventListener("click", (e) => {
    e.preventDefault();
    setView("overview");
  });
  document.getElementById("btn-theme-toggle").addEventListener("click", () => {
    applyTheme(state.settings.theme === "dark" ? "light" : "dark");
  });
  document.getElementById("btn-open-settings").addEventListener("click", openSettingsModal);
  document.getElementById("btn-open-cmd").addEventListener("click", openCmdPalette);
  document.getElementById("btn-open-cmd-mobile").addEventListener("click", openCmdPalette);
  document.getElementById("btn-open-rail").addEventListener("click", openMobileRail);
  document.getElementById("btn-close-rail").addEventListener("click", closeMobileRail);
  document.getElementById("rail-backdrop").addEventListener("click", closeMobileRail);

  const cmdInputEl = document.getElementById("cmd-input");
  cmdInputEl.addEventListener("input", (e) => renderCmdResults(e.target.value));
  cmdInputEl.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (cmdState.items.length > 0) {
        cmdState.selectedIdx = Math.min(cmdState.items.length - 1, cmdState.selectedIdx + 1);
        syncCmdHighlight();
      }
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdState.items.length > 0) {
        cmdState.selectedIdx = cmdState.selectedIdx <= 0 ? -1 : cmdState.selectedIdx - 1;
        syncCmdHighlight();
      }
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      e.stopPropagation();
      if (cmdState.selectedIdx >= 0 && cmdState.items[cmdState.selectedIdx]) {
        const fn = cmdState.items[cmdState.selectedIdx].action;
        closeModal("cmd-modal", false);
        fn();
      } else {
        // No specific question selected -> open Tìm nhanh with query + related results
        const q = cmdInputEl.value;
        closeModal("cmd-modal", false);
        quick.query = q;
        quick.showRelated = true;
        setView("quick");
      }
    }
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });
  document.querySelectorAll(".modal-overlay").forEach((ov) => {
    ov.addEventListener("click", (e) => {
      if (e.target === ov) closeModal(ov.id);
    });
  });

  window.addEventListener("beforeunload", clearGsapContext);

  // ---- Boot ----
  applyTheme(state.settings.theme);
  updateGlobalProgressChrome();
  setView("overview", { skipScroll: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      const act = document.querySelector(".nav-item.is-active");
      if (act) moveNavIndicator(act);
    });
  }
})();
