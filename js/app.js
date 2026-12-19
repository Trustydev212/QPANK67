/* QPAN Quiz — application logic (no dependencies) */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
   * Config
   * ------------------------------------------------------------------ */
  var MODES = {
    practice: { label: "Luyện tập", timer: 0, lives: 0, powerups: false, ranked: false, explain: true },
    exam: { label: "Thi thử", count: 30, timer: 30, lives: 0, powerups: false, ranked: true, explain: true },
    survival: { label: "Sinh tồn", count: Infinity, timer: 20, lives: 3, powerups: true, ranked: true, explain: true }
  };
  var POINTS = { base: 100, speedMax: 50, comboStep: 10, comboCap: 50 };
  var POWERUPS = [
    { id: "double", label: "x2 Điểm", icon: "zap", color: "var(--gold)", uses: 2 },
    { id: "fifty", label: "50:50", icon: "split", color: "var(--blue)", uses: 1 },
    { id: "time", label: "+10 giây", icon: "timer-plus", color: "var(--brand)", uses: 1 },
    { id: "shield", label: "Khiên", icon: "shield", color: "var(--blue)", uses: 1 },
    { id: "skip", label: "Bỏ qua", icon: "skip", color: "var(--red)", uses: 1 }
  ];
  var LB_MAX = 50;
  var KEYS = { player: "qpan.player", settings: "qpan.settings", lb: "qpan.lb.", stats: "qpan.stats", prefs: "qpan.prefs" };
  var LETTERS = "ABCDEF";

  /* ------------------------------------------------------------------
   * Helpers
   * ------------------------------------------------------------------ */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function icon(name, cls) { return '<svg class="i ' + (cls || "") + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function fmt(n) { return Number(n || 0).toLocaleString("vi-VN"); }
  function initials(name) {
    var parts = String(name || "?").trim().split(/\s+/);
    return (parts[parts.length - 1] || "?").charAt(0).toUpperCase();
  }
  function fmtDate(ts) {
    try { return new Date(ts).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" }); }
    catch (e) { return ""; }
  }
  function normalizeName(raw) {
    return String(raw || "").replace(/[\u0000-\u001f<>]/g, "").replace(/\s+/g, " ").trim().normalize("NFC");
  }
  function validateName(name) {
    if (name.length < 2) return "Tên cần ít nhất 2 ký tự.";
    if (name.length > 24) return "Tên tối đa 24 ký tự.";
    if (!/[\p{L}\p{N}]/u.test(name)) return "Tên cần có chữ hoặc số.";
    return "";
  }

  /* Safe storage: falls back to memory if localStorage is blocked (private mode, quota). */
  var Store = (function () {
    var mem = {};
    var ok = (function () { try { var k = "__t"; localStorage.setItem(k, "1"); localStorage.removeItem(k); return true; } catch (e) { return false; } })();
    return {
      get: function (key, def) {
        try {
          var raw = ok ? localStorage.getItem(key) : mem[key];
          if (raw == null) return def;
          return JSON.parse(raw);
        } catch (e) { return def; }
      },
      set: function (key, val) {
        var raw = JSON.stringify(val);
        try { if (ok) localStorage.setItem(key, raw); else mem[key] = raw; } catch (e) { mem[key] = raw; }
      },
      del: function (key) { try { if (ok) localStorage.removeItem(key); delete mem[key]; } catch (e) { /* ignore */ } }
    };
  })();

  /* ------------------------------------------------------------------
   * Question bank — validated once at boot
   * ------------------------------------------------------------------ */
  var DATA = window.QPAN_DATA || { topics: [], bank: [] };
  var TOPIC_MAP = {};
  DATA.topics.forEach(function (t) { TOPIC_MAP[t.id] = t; });

  var BANK = (function () {
    var seen = {};
    var out = [];
    DATA.bank.forEach(function (q) {
      var problems = [];
      if (!q || typeof q.q !== "string" || !q.q.trim()) problems.push("thiếu nội dung câu hỏi");
      if (!Array.isArray(q.options) || q.options.length < 2 || q.options.length > 6) problems.push("số phương án không hợp lệ");
      var idx = typeof q.answer === "string" ? LETTERS.indexOf(q.answer.toUpperCase()) : q.answer;
      if (!(idx >= 0 && q.options && idx < q.options.length)) problems.push("đáp án không hợp lệ");
      if (!TOPIC_MAP[q.topic]) problems.push("chủ đề không tồn tại");
      var key = (q.q || "").toLowerCase().replace(/\s+/g, " ").trim() + "|" + (q.options || []).join("|").toLowerCase();
      if (seen[key]) problems.push("trùng lặp");
      if (problems.length) { console.warn("[QPAN] Bỏ qua câu", q && q.id, problems.join(", ")); return; }
      seen[key] = 1;
      var opts = q.options.map(function (o) { return String(o).trim(); });
      // Options that refer to other options by position must keep their order.
      var fixed = opts.some(function (o) { return /^(cả|tất cả)\s/i.test(o); });
      out.push({ id: q.id, topic: q.topic, q: q.q.trim(), options: opts, answer: idx, note: q.note || "", fixed: fixed });
    });
    return out;
  })();

  /* ------------------------------------------------------------------
   * State
   * ------------------------------------------------------------------ */
  var player = Store.get(KEYS.player, null);
  var settings = Object.assign({ sound: true, vibrate: true, theme: "auto" }, Store.get(KEYS.settings, {}));
  var prefs = Object.assign({ topic: "all", count: 20, shuffle: true }, Store.get(KEYS.prefs, {}));
  var game = null;
  var lastResult = null;
  var current = null; // current screen
  var lbFrom = "home";
  var lbTab = "exam";

  /* ------------------------------------------------------------------
   * Theme, sound, haptics
   * ------------------------------------------------------------------ */
  function applyTheme() {
    var t = settings.theme;
    if (t === "auto") t = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", t);
    var meta = document.querySelector('meta[name="theme-color"]:not([media])');
    if (!meta) { meta = document.createElement("meta"); meta.name = "theme-color"; document.head.appendChild(meta); }
    meta.content = t === "dark" ? "#0e1612" : "#f3f5f0";
  }
  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var onMq = function () { if (settings.theme === "auto") applyTheme(); };
    if (mq.addEventListener) mq.addEventListener("change", onMq); else if (mq.addListener) mq.addListener(onMq);
  }

  var audioCtx = null;
  function beep(type) {
    if (!settings.sound) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      var seq = { ok: [[660, 0], [880, 0.08]], bad: [[220, 0], [170, 0.1]], tick: [[1200, 0]], power: [[520, 0], [780, 0.06], [1040, 0.12]], end: [[523, 0], [659, 0.1], [784, 0.2], [1046, 0.3]] }[type] || [];
      seq.forEach(function (n) {
        var o = audioCtx.createOscillator(); var g = audioCtx.createGain();
        o.type = type === "bad" ? "sawtooth" : "sine";
        o.frequency.value = n[0];
        var t0 = audioCtx.currentTime + n[1];
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(type === "tick" ? 0.04 : 0.12, t0 + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + (type === "tick" ? 0.05 : 0.16));
        o.connect(g).connect(audioCtx.destination);
        o.start(t0); o.stop(t0 + 0.2);
      });
    } catch (e) { /* audio unavailable */ }
  }
  function buzz(p) { if (settings.vibrate && navigator.vibrate) { try { navigator.vibrate(p); } catch (e) { /* ignore */ } } }

  /* ------------------------------------------------------------------
   * Toast & modal
   * ------------------------------------------------------------------ */
  var toastTimer;
  function toast(msg) {
    var el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2200);
  }

  var modalOpen = false;
  var modalOnClose = null;
  var lastFocus = null;
  /* opts: { icon, tone, title, body(html), actions:[{label, cls, onClick, close:true}], dismissible } */
  function openModal(opts) {
    var m = $("#modal");
    lastFocus = document.activeElement;
    $("#modalIcon").className = "modal-icon" + (opts.tone ? " tone-" + opts.tone : "");
    $("#modalIcon").innerHTML = opts.icon ? icon(opts.icon) : "";
    $("#modalTitle").textContent = opts.title || "";
    $("#modalBody").innerHTML = opts.body || "";
    var acts = $("#modalActions");
    acts.innerHTML = "";
    (opts.actions || []).forEach(function (a) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "btn btn-block " + (a.cls || "btn-ghost");
      b.innerHTML = (a.icon ? icon(a.icon) : "") + "<span>" + esc(a.label) + "</span>";
      b.addEventListener("click", function () {
        var keep = a.onClick ? a.onClick() === false : false;
        if (!keep && a.close !== false) closeModal(true);
      });
      acts.appendChild(b);
    });
    modalOnClose = opts.onDismiss || null;
    m.dataset.dismissible = opts.dismissible === false ? "0" : "1";
    m.hidden = false;
    modalOpen = true;
    var first = opts.focus ? $(opts.focus, m) : acts.querySelector("button");
    setTimeout(function () { if (first) first.focus(); }, 30);
  }
  function closeModal(byAction) {
    if (!modalOpen) return;
    $("#modal").hidden = true;
    modalOpen = false;
    var cb = modalOnClose; modalOnClose = null;
    if (!byAction && cb) cb();
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) { /* ignore */ } }
  }
  $("#modal").addEventListener("click", function (e) {
    if (e.target.hasAttribute("data-close") && this.dataset.dismissible !== "0") closeModal(false);
  });

  /* ------------------------------------------------------------------
   * Navigation
   * ------------------------------------------------------------------ */
  function show(name) {
    if (current === "quiz" && name !== "quiz") stopTimer();
    $$(".screen").forEach(function (s) { s.hidden = s.getAttribute("data-screen") !== name; });
    current = name;
    var scr = $('[data-screen="' + name + '"]');
    var sc = scr && scr.querySelector(".scroll");
    if (sc) sc.scrollTop = 0;
    if (name === "home") renderHome();
  }
  $$("[data-nav]").forEach(function (b) {
    b.addEventListener("click", function () { show(b.getAttribute("data-nav")); });
  });

  // Android back button / browser back: keep the user inside the app and confirm leaving a quiz.
  history.replaceState({ app: 1 }, "");
  history.pushState({ app: 2 }, "");
  window.addEventListener("popstate", function () {
    history.pushState({ app: 2 }, "");
    if (modalOpen) { if ($("#modal").dataset.dismissible !== "0") closeModal(false); return; }
    if (current === "quiz") confirmQuit();
    else if (current === "review") show("result");
    else if (current === "leaderboard") show(lbFrom);
    else if (current === "setup" || current === "result") show("home");
  });

  /* ------------------------------------------------------------------
   * Onboarding / profile
   * ------------------------------------------------------------------ */
  function bindNameField(input, hint) {
    input.addEventListener("input", function () {
      input.classList.remove("is-invalid");
      hint.classList.remove("is-error");
      hint.textContent = "Từ 2 đến 24 ký tự.";
    });
  }
  bindNameField($("#nameInput"), $("#nameHint"));

  $("#nameForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var input = $("#nameInput");
    var name = normalizeName(input.value);
    var err = validateName(name);
    if (err) {
      input.classList.add("is-invalid");
      $("#nameHint").textContent = err;
      $("#nameHint").classList.add("is-error");
      input.focus();
      buzz(60);
      return;
    }
    player = { name: name, id: (player && player.id) || ("p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7)) };
    Store.set(KEYS.player, player);
    input.blur();
    show("home");
  });

  function editName() {
    openModal({
      icon: "user", tone: "green", title: "Đổi tên hiển thị",
      body: '<div class="field"><svg class="i field-icon"><use href="#i-user"/></svg><input id="renameInput" class="input" type="text" maxlength="24" autocomplete="nickname" value="' + esc(player.name) + '"></div><p class="field-hint" id="renameHint" style="text-align:left">Tên mới chỉ áp dụng cho các lượt chơi sau.</p>',
      focus: "#renameInput",
      actions: [
        { label: "Lưu", cls: "btn-primary", onClick: function () {
          var inp = $("#renameInput");
          var name = normalizeName(inp.value);
          var err = validateName(name);
          if (err) { inp.classList.add("is-invalid"); $("#renameHint").textContent = err; $("#renameHint").classList.add("is-error"); buzz(60); return false; }
          player.name = name;
          Store.set(KEYS.player, player);
          renderHome();
          toast("Đã đổi tên thành " + name);
        } },
        { label: "Huỷ", cls: "btn-text" }
      ]
    });
    var inp = $("#renameInput");
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); $("#modalActions .btn-primary").click(); } });
    inp.addEventListener("input", function () { inp.classList.remove("is-invalid"); $("#renameHint").classList.remove("is-error"); });
  }
  $("#profileBtn").addEventListener("click", editName);

  function openSettings() {
    function row(id, ic, label, on) {
      return '<label class="set-row">' + icon(ic) + '<span class="set-text">' + label + '</span><input type="checkbox" class="switch" id="' + id + '"' + (on ? " checked" : "") + "></label>";
    }
    var themeSeg = '<div class="set-row">' + icon("moon") + '<span class="set-text">Giao diện</span></div>' +
      '<div class="seg" id="themeSeg" style="margin-bottom:6px">' +
      ["auto:Tự động", "light:Sáng", "dark:Tối"].map(function (x) {
        var p = x.split(":");
        return '<button type="button" data-theme="' + p[0] + '" class="' + (settings.theme === p[0] ? "is-active" : "") + '">' + p[1] + "</button>";
      }).join("") + "</div>";
    openModal({
      icon: "settings", tone: "green", title: "Cài đặt",
      body: '<div style="text-align:left">' + row("setSound", "volume", "Âm thanh", settings.sound) + row("setVibrate", "vibrate", "Rung khi trả lời sai", settings.vibrate) + themeSeg + "</div>",
      actions: [
        { label: "Xoá toàn bộ dữ liệu trên máy", cls: "btn-text", icon: "trash", close: false, onClick: function () { confirmReset(); return false; } },
        { label: "Xong", cls: "btn-primary" }
      ]
    });
    $("#setSound").addEventListener("change", function () { settings.sound = this.checked; Store.set(KEYS.settings, settings); if (settings.sound) beep("ok"); });
    $("#setVibrate").addEventListener("change", function () { settings.vibrate = this.checked; Store.set(KEYS.settings, settings); buzz(30); });
    $$("#themeSeg button").forEach(function (b) {
      b.addEventListener("click", function () {
        settings.theme = b.getAttribute("data-theme");
        Store.set(KEYS.settings, settings);
        $$("#themeSeg button").forEach(function (x) { x.classList.toggle("is-active", x === b); });
        applyTheme();
      });
    });
  }
  $("#settingsBtn").addEventListener("click", openSettings);

  function confirmReset() {
    openModal({
      icon: "alert", tone: "red", title: "Xoá toàn bộ dữ liệu?",
      body: "<p>Tên, thống kê và bảng xếp hạng trên máy này sẽ bị xoá. Không thể hoàn tác.</p>",
      actions: [
        { label: "Xoá dữ liệu", cls: "btn-danger", onClick: function () {
          [KEYS.player, KEYS.stats, KEYS.prefs, KEYS.lb + "exam", KEYS.lb + "survival"].forEach(Store.del);
          player = null;
          $("#nameInput").value = "";
          show("onboarding");
          toast("Đã xoá dữ liệu");
        } },
        { label: "Huỷ", cls: "btn-text" }
      ]
    });
  }

  /* ------------------------------------------------------------------
   * Home
   * ------------------------------------------------------------------ */
  function getStats() { return Object.assign({ answered: 0, correct: 0, games: 0 }, Store.get(KEYS.stats, {})); }

  function renderHome() {
    if (!player) return;
    $("#playerName").textContent = player.name;
    $("#avatar").textContent = initials(player.name);
    var st = getStats();
    var best = 0;
    ["exam", "survival"].forEach(function (m) {
      getBoard(m).forEach(function (r) { if (r.pid === player.id && r.score > best) best = r.score; });
    });
    $("#statBest").textContent = fmt(best);
    $("#statAcc").textContent = st.answered ? Math.round(st.correct / st.answered * 100) + "%" : "–";
    $("#statDone").textContent = fmt(st.answered);
    $("#examDesc").textContent = Math.min(MODES.exam.count, BANK.length) + " câu ngẫu nhiên, " + MODES.exam.timer + " giây mỗi câu. Trả lời nhanh được thưởng điểm.";
    $("#bankInfo").textContent = BANK.length + " câu hỏi · " + DATA.topics.length + " chuyên đề" + (DATA.source ? " · " + DATA.source : "");
  }

  $$(".mode[data-mode]").forEach(function (b) {
    b.addEventListener("click", function () {
      var m = b.getAttribute("data-mode");
      if (!BANK.length) { toast("Chưa có câu hỏi nào."); return; }
      if (m === "practice") { renderSetup(); show("setup"); }
      else startGame(m, BANK);
    });
  });
  $("#openLeaderboard").addEventListener("click", function () { openLeaderboard("exam", "home"); });

  /* ------------------------------------------------------------------
   * Practice setup
   * ------------------------------------------------------------------ */
  function topicCount(id) { return id === "all" ? BANK.length : BANK.filter(function (q) { return q.topic === id; }).length; }

  function renderSetup() {
    if (prefs.topic !== "all" && !TOPIC_MAP[prefs.topic]) prefs.topic = "all";
    var items = [{ id: "all", short: "Trộn tất cả chuyên đề", name: "Ngẫu nhiên mọi chuyên đề", icon: "grid", tone: "gold" }].concat(DATA.topics);
    $("#topicList").innerHTML = items.map(function (t) {
      var n = topicCount(t.id);
      if (!n) return "";
      var on = prefs.topic === t.id;
      return '<button type="button" role="radio" aria-checked="' + on + '" title="' + esc(t.name) + '" class="card topic' + (t.id === "all" ? " topic-all" : "") + (on ? " is-active" : "") + '" data-topic="' + esc(t.id) + '">' +
        '<span class="mode-icon tone-' + esc(t.tone || "green") + '">' + icon(t.icon || "book") + "</span>" +
        '<span class="topic-body"><span class="topic-name">' + esc(t.short) + '</span><span class="topic-count">' + n + " câu" + (t.id === "all" ? " · " + esc(t.name.toLowerCase()) : "") + "</span></span></button>";
    }).join("");
    $$("#topicList .topic").forEach(function (b) {
      b.addEventListener("click", function () { prefs.topic = b.getAttribute("data-topic"); Store.set(KEYS.prefs, prefs); renderSetup(); });
    });
    var max = topicCount(prefs.topic);
    var counts = [10, 20, 30].filter(function (c) { return c < max; }).concat([0]);
    if (counts.indexOf(prefs.count) < 0) prefs.count = counts.indexOf(20) >= 0 ? 20 : 0;
    $("#countSeg").innerHTML = counts.map(function (c) {
      return '<button type="button" role="radio" aria-checked="' + (prefs.count === c) + '" class="' + (prefs.count === c ? "is-active" : "") + '" data-count="' + c + '">' + (c ? c : "Tất cả") + "</button>";
    }).join("");
    $$("#countSeg button").forEach(function (b) {
      b.addEventListener("click", function () { prefs.count = +b.getAttribute("data-count"); Store.set(KEYS.prefs, prefs); renderSetup(); });
    });
    $("#startLabel").textContent = "Bắt đầu · " + (prefs.count || max) + " câu";
    $("#shuffleToggle").checked = !!prefs.shuffle;
  }
  $("#shuffleToggle").addEventListener("change", function () { prefs.shuffle = this.checked; Store.set(KEYS.prefs, prefs); });
  $("#startPractice").addEventListener("click", function () {
    var pool = prefs.topic === "all" ? BANK : BANK.filter(function (q) { return q.topic === prefs.topic; });
    if (!pool.length) { toast("Chủ đề này chưa có câu hỏi."); return; }
    startGame("practice", pool, { count: prefs.count || pool.length, shuffleOptions: prefs.shuffle, topic: prefs.topic });
  });

  /* ------------------------------------------------------------------
   * Game engine
   * ------------------------------------------------------------------ */
  function prepareQuestion(q, shuffleOptions) {
    var order = q.options.map(function (_, i) { return i; });
    if (shuffleOptions && !q.fixed) order = shuffle(order);
    return {
      src: q,
      options: order.map(function (i) { return q.options[i]; }),
      answer: order.indexOf(q.answer),
      picked: null,
      correct: false,
      points: 0,
      removed: []
    };
  }

  function startGame(mode, pool, opts) {
    opts = opts || {};
    var cfg = MODES[mode];
    var count = Math.min(opts.count || cfg.count || pool.length, pool.length);
    var shuffleOptions = opts.shuffleOptions !== false;
    var qs = shuffle(pool).slice(0, count).map(function (q) { return prepareQuestion(q, shuffleOptions); });
    game = {
      mode: mode, cfg: cfg, qs: qs, i: 0, score: 0, streak: 0, bestStreak: 0,
      lives: cfg.lives, locked: false, deadline: 0, limit: cfg.timer, startedAt: Date.now(),
      boost: false, shield: false, opts: opts, finished: false,
      pu: {}
    };
    POWERUPS.forEach(function (p) { game.pu[p.id] = cfg.powerups ? p.uses : 0; });

    $("#hudLives").hidden = !cfg.lives;
    $("#timer").hidden = !cfg.timer;
    $("#powerups").hidden = !cfg.powerups;
    $("#progress").setAttribute("aria-valuemax", String(qs.length));
    show("quiz");
    renderQuestion();
  }

  function renderHud() {
    $("#scoreVal").textContent = fmt(game.score);
    var combo = $("#hudCombo");
    combo.hidden = game.streak < 2;
    $("#comboVal").textContent = "x" + game.streak;
    if (game.cfg.lives) {
      var h = "";
      for (var i = 0; i < game.cfg.lives; i++) h += icon("heart", i < game.lives ? "is-full" : "is-lost");
      $("#hudLives").innerHTML = h;
      $("#hudLives").setAttribute("aria-label", "Còn " + game.lives + " mạng");
    }
    $("#boostChip").hidden = !game.boost;
    $("#shieldChip").hidden = !game.shield;
  }

  function renderPowerups() {
    if (!game.cfg.powerups) return;
    $("#powerups").innerHTML = POWERUPS.map(function (p) {
      var left = game.pu[p.id];
      var active = (p.id === "double" && game.boost) || (p.id === "shield" && game.shield);
      var disabled = game.locked || left <= 0 || active ||
        (p.id === "fifty" && (game.qs[game.i].removed.length > 0 || game.qs[game.i].options.length < 3));
      return '<button type="button" class="pu' + (active ? " is-on" : "") + '" data-pu="' + p.id + '" style="--pu-color:' + p.color + '"' + (disabled ? " disabled" : "") + ' aria-label="' + p.label + ", còn " + left + ' lượt">' +
        icon(p.icon) + "<span>" + p.label + '</span><span class="pu-count">' + left + "</span></button>";
    }).join("");
  }

  function renderQuestion() {
    var cq = game.qs[game.i];
    var total = game.qs.length;
    game.locked = false;

    $("#counter").textContent = game.mode === "survival" ? "Câu " + (game.i + 1) : (game.i + 1) + "/" + total;
    $("#progressFill").style.width = (game.i / total * 100) + "%";
    $("#progress").setAttribute("aria-valuenow", String(game.i));
    var t = TOPIC_MAP[cq.src.topic];
    $("#qTopic").textContent = t ? t.short : "";
    $("#qTopic").title = t ? t.name : "";
    $("#qText").textContent = cq.src.q;
    $("#explain").hidden = true;
    $("#nextBtn").hidden = true;

    var box = $("#options");
    box.innerHTML = cq.options.map(function (o, i) {
      return '<button type="button" class="opt" data-i="' + i + '"><span class="opt-key">' + LETTERS[i] + '</span><span class="opt-text">' + esc(o) + '</span><svg class="i opt-mark" aria-hidden="true"><use href="#i-check"/></svg></button>';
    }).join("");

    renderHud();
    renderPowerups();
    $("#quizBody").scrollTop = 0;
    try { $("#qText").focus({ preventScroll: true }); } catch (e) { /* ignore */ }

    if (game.cfg.timer) startTimer(game.limit);
  }

  $("#options").addEventListener("click", function (e) {
    var btn = e.target.closest(".opt");
    if (!btn || btn.disabled || !game || game.locked) return;
    answer(+btn.getAttribute("data-i"));
  });

  // Keyboard shortcuts (desktop): 1-6 / A-F to answer, Enter to continue.
  document.addEventListener("keydown", function (e) {
    if (current !== "quiz" || modalOpen || !game || e.ctrlKey || e.metaKey || e.altKey) return;
    var tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (!game.locked) {
      var k = e.key.toUpperCase();
      var idx = /^[1-6]$/.test(k) ? +k - 1 : LETTERS.indexOf(k);
      var cq = game.qs[game.i];
      if (k.length === 1 && idx >= 0 && idx < cq.options.length && cq.removed.indexOf(idx) < 0) { e.preventDefault(); answer(idx); }
    } else if (e.key === "Enter" && !$("#nextBtn").hidden) { e.preventDefault(); next(); }
  });

  /* Timer — deadline based, so it stays accurate even when the tab is throttled. */
  var timerId = null;
  var lastTick = -1;
  var CIRC = 2 * Math.PI * 17;
  function startTimer(seconds) {
    stopTimer();
    game.deadline = Date.now() + seconds * 1000;
    game.limit = seconds;
    lastTick = -1;
    tick();
    timerId = setInterval(tick, 100);
  }
  function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }
  function remaining() { return Math.max(0, game.deadline - Date.now()); }
  function tick() {
    if (!game) return stopTimer();
    var ms = remaining();
    var total = game.limit * 1000;
    var s = Math.ceil(ms / 1000);
    $("#timerVal").textContent = s;
    $("#timerBar").style.strokeDasharray = CIRC;
    $("#timerBar").style.strokeDashoffset = CIRC * (1 - ms / total);
    var tm = $("#timer");
    tm.classList.toggle("is-warn", ms <= total * 0.5 && s > 5);
    tm.classList.toggle("is-danger", s <= 5);
    if (s <= 5 && s !== lastTick && s > 0) { beep("tick"); lastTick = s; }
    if (ms <= 0) { stopTimer(); answer(-1); }
  }

  function answer(picked) {
    if (game.locked) return;
    game.locked = true;
    var cq = game.qs[game.i];
    var timeLeft = game.cfg.timer ? remaining() : 0;
    stopTimer();

    cq.picked = picked;
    cq.correct = picked === cq.answer;
    var gained = 0;
    var shielded = false;

    if (cq.correct) {
      game.streak++;
      game.bestStreak = Math.max(game.bestStreak, game.streak);
      gained = POINTS.base;
      if (game.cfg.timer) gained += Math.round(POINTS.speedMax * timeLeft / (game.limit * 1000));
      gained += Math.min(POINTS.comboCap, Math.max(0, game.streak - 1) * POINTS.comboStep);
      if (game.boost) gained *= 2;
      beep("ok");
    } else {
      if (game.shield) { shielded = true; game.shield = false; }
      else {
        game.streak = 0;
        if (game.cfg.lives) { game.lives--; var hl = $("#hudLives"); hl.classList.remove("shake"); void hl.offsetWidth; hl.classList.add("shake"); }
      }
      beep("bad");
      buzz([40, 40, 40]);
    }
    game.boost = false;
    cq.points = gained;
    game.score += gained;

    // Paint options
    $$("#options .opt").forEach(function (b) {
      var i = +b.getAttribute("data-i");
      b.disabled = true;
      if (i === cq.answer) b.classList.add("is-correct");
      else if (i === picked) { b.classList.add("is-wrong"); b.querySelector("use").setAttribute("href", "#i-x"); }
      else b.classList.add("is-dim");
    });

    if (gained) floatPoints("+" + fmt(gained));

    // Feedback panel
    var ex = $("#explain");
    var head;
    if (cq.correct) head = '<div class="explain-head ok">' + icon("check-circle") + "Chính xác!" + (gained ? " +" + fmt(gained) + " điểm" : "") + "</div>";
    else if (picked === -2) head = '<div class="explain-head">' + icon("skip") + "Đã bỏ qua câu này</div>";
    else if (picked === -1) head = '<div class="explain-head bad">' + icon("clock") + "Hết giờ!" + (shielded ? " Khiên đã bảo vệ bạn." : "") + "</div>";
    else head = '<div class="explain-head bad">' + icon("x-circle") + "Chưa đúng." + (shielded ? " Khiên đã bảo vệ bạn." : "") + "</div>";
    var body = cq.correct ? "" : "<div>Đáp án đúng: <strong>" + LETTERS[cq.answer] + ". " + esc(cq.options[cq.answer]) + "</strong></div>";
    if (cq.src.note) body += '<div style="margin-top:6px;display:flex;gap:6px">' + icon("lightbulb", "i-sm") + "<span>" + esc(cq.src.note) + "</span></div>";
    ex.innerHTML = head + body;
    ex.hidden = false;

    var over = game.cfg.lives && game.lives <= 0;
    var last = game.i >= game.qs.length - 1;
    $("#nextLabel").textContent = over || last ? "Xem kết quả" : "Câu tiếp theo";
    $("#nextBtn").hidden = false;
    renderHud();
    renderPowerups();
    // Bring feedback into view on small screens without jumping.
    setTimeout(function () {
      try { ex.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (e) { /* ignore */ }
    }, 60);
  }

  function floatPoints(text) {
    var f = $("#floatPoints");
    f.textContent = text;
    f.classList.remove("go"); void f.offsetWidth; f.classList.add("go");
  }

  var nextGuard = 0;
  function next() {
    if (!game || !game.locked) return;
    var now = Date.now();
    if (now - nextGuard < 300) return; // prevent double taps skipping a question
    nextGuard = now;
    var over = game.cfg.lives && game.lives <= 0;
    if (over || game.i >= game.qs.length - 1) return finish();
    game.i++;
    renderQuestion();
  }
  $("#nextBtn").addEventListener("click", next);

  /* Power-ups */
  $("#powerups").addEventListener("click", function (e) {
    var b = e.target.closest(".pu");
    if (!b || b.disabled || !game || game.locked) return;
    var id = b.getAttribute("data-pu");
    if (game.pu[id] <= 0) return;
    var cq = game.qs[game.i];
    if (id === "double") { game.boost = true; toast("Câu này được nhân đôi điểm"); }
    else if (id === "shield") { game.shield = true; toast("Khiên: lần sai tiếp theo không mất mạng"); }
    else if (id === "time") { game.deadline += 10000; game.limit += 10; toast("Thêm 10 giây"); }
    else if (id === "fifty") {
      var wrong = cq.options.map(function (_, i) { return i; }).filter(function (i) { return i !== cq.answer; });
      var removeN = cq.options.length >= 4 ? 2 : 1;
      cq.removed = shuffle(wrong).slice(0, removeN);
      cq.removed.forEach(function (i) {
        var ob = $('#options .opt[data-i="' + i + '"]');
        if (ob) { ob.classList.add("is-removed"); ob.disabled = true; ob.setAttribute("aria-hidden", "true"); }
      });
    } else if (id === "skip") {
      game.pu[id]--;
      beep("power");
      skipQuestion();
      return;
    }
    game.pu[id]--;
    beep("power");
    buzz(20);
    renderHud();
    renderPowerups();
  });

  function skipQuestion() {
    // Skipping: no points, no life lost, streak kept.
    game.locked = true;
    stopTimer();
    var cq = game.qs[game.i];
    cq.picked = -2;
    cq.correct = false;
    cq.skipped = true;
    $$("#options .opt").forEach(function (b) {
      var i = +b.getAttribute("data-i");
      b.disabled = true;
      if (i === cq.answer) b.classList.add("is-correct"); else b.classList.add("is-dim");
    });
    var ex = $("#explain");
    ex.innerHTML = '<div class="explain-head">' + icon("skip") + "Đã bỏ qua câu này</div><div>Đáp án đúng: <strong>" + LETTERS[cq.answer] + ". " + esc(cq.options[cq.answer]) + "</strong></div>";
    ex.hidden = false;
    $("#nextLabel").textContent = game.i >= game.qs.length - 1 ? "Xem kết quả" : "Câu tiếp theo";
    $("#nextBtn").hidden = false;
    renderPowerups();
  }

  function confirmQuit() {
    if (!game || game.finished) return show("home");
    var wasRunning = !!timerId;
    var left = wasRunning ? remaining() : 0;
    stopTimer();
    openModal({
      icon: "alert", tone: "red", title: "Dừng bài làm?",
      body: "<p>Tiến độ lượt này sẽ không được lưu" + (game.cfg.ranked ? " và không lên bảng xếp hạng" : "") + ".</p>",
      actions: [
        { label: "Tiếp tục làm bài", cls: "btn-primary", onClick: resume },
        { label: "Thoát", cls: "btn-ghost", onClick: function () { game = null; show("home"); } }
      ],
      onDismiss: resume
    });
    function resume() {
      if (game && !game.locked && wasRunning) {
        game.deadline = Date.now() + left;
        stopTimer();
        timerId = setInterval(tick, 100);
      }
    }
  }
  $("#quitBtn").addEventListener("click", confirmQuit);

  /* ------------------------------------------------------------------
   * Finish & results
   * ------------------------------------------------------------------ */
  function finish() {
    stopTimer();
    game.finished = true;
    var answered = game.qs.filter(function (q) { return q.picked !== null; });
    var correct = answered.filter(function (q) { return q.correct; }).length;
    var total = game.mode === "survival" ? answered.length : game.qs.length;
    var acc = total ? Math.round(correct / total * 100) : 0;

    var st = getStats();
    st.answered += answered.filter(function (q) { return !q.skipped; }).length;
    st.correct += correct;
    st.games += 1;
    Store.set(KEYS.stats, st);

    var rank = 0;
    var isBest = false;
    if (game.cfg.ranked && player) {
      var entry = {
        pid: player.id, name: player.name, score: game.score, correct: correct, total: total,
        streak: game.bestStreak, ts: Date.now(), dur: Math.round((Date.now() - game.startedAt) / 1000)
      };
      var r = addToBoard(game.mode, entry);
      rank = r.rank; isBest = r.isBest;
      submitOnline(game.mode, entry);
    }

    lastResult = { entry: entry || null, mode: game.mode, qs: game.qs, score: game.score, correct: correct, total: total, acc: acc, rank: rank, opts: game.opts, pool: null };

    $("#resultMode").textContent = game.cfg.label + (game.mode === "practice" && game.opts.topic && TOPIC_MAP[game.opts.topic] ? " · " + TOPIC_MAP[game.opts.topic].short : "");
    var title, badge = "trophy", low = false;
    if (game.mode === "survival" && game.lives <= 0) { title = "Hết mạng!"; badge = "heart"; low = acc < 50; }
    else if (acc >= 90) title = "Xuất sắc!";
    else if (acc >= 75) title = "Rất tốt!";
    else if (acc >= 50) { title = "Khá ổn!"; badge = "medal"; }
    else { title = "Cố gắng thêm nhé!"; badge = "book"; low = true; }
    $("#resultTitle").textContent = title;
    $("#resultBadge").innerHTML = icon(badge);
    $("#resultBadge").classList.toggle("is-low", low);
    $("#resultScore").textContent = fmt(game.score);
    $("#rCorrect").textContent = correct + "/" + total;
    $("#rAcc").textContent = acc + "%";
    $("#rStreak").textContent = game.bestStreak;

    var rk = $("#resultRank");
    if (rank) {
      rk.hidden = false;
      rk.innerHTML = icon("trophy", "i-sm") + (isBest ? "Kỷ lục mới · " : "") + "Hạng " + rank + " trên bảng " + game.cfg.label;
    } else if (game.cfg.ranked) {
      rk.hidden = false;
      rk.innerHTML = icon("info", "i-sm") + "Chưa vào top " + LB_MAX;
    } else rk.hidden = true;

    $("#resultLbBtn").hidden = !game.cfg.ranked;
    $("#reviewBtn").parentElement.style.gridTemplateColumns = game.cfg.ranked ? "" : "1fr";
    var wrongCount = game.qs.filter(function (q) { return q.picked !== null && !q.correct; }).length;
    reviewFilter = wrongCount ? "wrong" : "all";

    show("result");
    beep("end");
    game = null;
  }

  function submitOnline(mode, entry) {
    if (!Online.enabled) return;
    var label = MODES[mode].label;
    var rk = $("#resultRank");
    Online.submit(mode, entry).then(function (res) {
      if (!lastResult || lastResult.entry !== entry) return;
      if (res && res.rank) {
        rk.hidden = false;
        rk.innerHTML = icon("users", "i-sm") + (res.best ? "Kỷ lục mới · " : "") + "Hạng " + res.rank + " toàn bộ người chơi " + label;
      }
    }, function (err) {
      if (!lastResult || lastResult.entry !== entry) return;
      if (err && err.status === 429) toast("Gửi điểm quá nhanh, điểm sẽ được gửi lại sau.");
      else if (err && err.status && err.status < 500) toast("Điểm này không được ghi lên bảng chung.");
      else toast("Chưa gửi được điểm lên bảng chung, sẽ thử lại khi có mạng.");
    });
  }

  $("#againBtn").addEventListener("click", function () {
    if (!lastResult) return show("home");
    if (lastResult.mode === "practice") {
      var pool = lastResult.opts.topic && lastResult.opts.topic !== "all" ? BANK.filter(function (q) { return q.topic === lastResult.opts.topic; }) : BANK;
      startGame("practice", pool, lastResult.opts);
    } else startGame(lastResult.mode, BANK);
  });
  $("#resultLbBtn").addEventListener("click", function () { openLeaderboard(lastResult ? lastResult.mode : "exam", "result"); });

  /* Review */
  var reviewFilter = "wrong";
  function renderReview() {
    if (!lastResult) return;
    $$("#reviewFilter button").forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-filter") === reviewFilter); b.setAttribute("aria-selected", b.classList.contains("is-active")); });
    var list = lastResult.qs.map(function (q, n) { return { q: q, n: n }; }).filter(function (x) {
      if (x.q.picked === null) return false;
      return reviewFilter === "all" || !x.q.correct;
    });
    if (!list.length) {
      $("#reviewList").innerHTML = '<div class="empty"><span class="mode-icon tone-green">' + icon("check-circle") + "</span><h3>Không có câu sai</h3><p>Bạn đã trả lời đúng tất cả các câu đã làm.</p></div>";
      return;
    }
    $("#reviewList").innerHTML = list.map(function (x) {
      var q = x.q;
      var status = q.correct ? '<div class="rv-head ok">' + icon("check-circle", "i-sm") + "Câu " + (x.n + 1) + " · Đúng" + (q.points ? " · +" + fmt(q.points) : "") + "</div>"
        : q.picked === -2 ? '<div class="rv-head">' + icon("skip", "i-sm") + "Câu " + (x.n + 1) + " · Bỏ qua</div>"
        : q.picked === -1 ? '<div class="rv-head bad">' + icon("clock", "i-sm") + "Câu " + (x.n + 1) + " · Hết giờ</div>"
        : '<div class="rv-head bad">' + icon("x-circle", "i-sm") + "Câu " + (x.n + 1) + " · Sai</div>";
      var html = '<article class="card rv">' + status + '<p class="rv-q">' + esc(q.src.q) + "</p>";
      if (!q.correct && q.picked >= 0) html += '<div class="rv-a bad">' + icon("x") + "<span><strong>" + LETTERS[q.picked] + ".</strong> " + esc(q.options[q.picked]) + "</span></div>";
      html += '<div class="rv-a ok">' + icon("check") + "<span><strong>" + LETTERS[q.answer] + ".</strong> " + esc(q.options[q.answer]) + "</span></div>";
      if (q.src.note) html += '<p class="rv-ex">' + esc(q.src.note) + "</p>";
      return html + "</article>";
    }).join("");
  }
  $("#reviewBtn").addEventListener("click", function () { renderReview(); show("review"); });
  $$("#reviewFilter button").forEach(function (b) {
    b.addEventListener("click", function () { reviewFilter = b.getAttribute("data-filter"); renderReview(); $("#reviewList").scrollTop = 0; });
  });

  /* ------------------------------------------------------------------
   * Leaderboard (stored on this device)
   * ------------------------------------------------------------------ */
  /* ------------------------------------------------------------------
   * Online leaderboard (Supabase REST). Optional: disabled when js/config.js has no url.
   * ------------------------------------------------------------------ */
  var Online = (function () {
    var cfg = window.QPAN_ONLINE || {};
    var base = String(cfg.url || "").replace(/\/+$/, "");
    var key = String(cfg.key || "");
    var enabled = /^https:\/\//.test(base) && key.length > 20 && typeof fetch === "function";
    var PENDING = "qpan.pending";
    var cache = {};

    function req(path, opts) {
      var ctrl = typeof AbortController === "function" ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 9000) : 0;
      opts = opts || {};
      var hd = { apikey: key, "Content-Type": "application/json" };
      if (/^eyJ/.test(key)) hd.Authorization = "Bearer " + key; // legacy anon JWT; new publishable keys go in apikey only
      opts.headers = Object.assign(hd, opts.headers || {});
      if (ctrl) opts.signal = ctrl.signal;
      return fetch(base + path, opts).then(function (res) {
        clearTimeout(timer);
        return res.text().then(function (txt) {
          var data = null;
          try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = null; }
          if (!res.ok) { var err = new Error((data && data.message) || ("HTTP " + res.status)); err.status = res.status; throw err; }
          return data;
        });
      }, function (e) { clearTimeout(timer); throw e; });
    }

    function board(mode) {
      return req("/rest/v1/scores?mode=eq." + encodeURIComponent(mode) +
        "&select=pid,name,score,correct,total,streak,dur,updated_at&order=score.desc,updated_at.asc&limit=" + LB_MAX)
        .then(function (rows) {
          var list = (Array.isArray(rows) ? rows : []).filter(function (r) { return r && typeof r.score === "number" && typeof r.name === "string"; })
            .map(function (r) { return { pid: r.pid, name: r.name, score: r.score, correct: r.correct, total: r.total, streak: r.streak, dur: r.dur, ts: Date.parse(r.updated_at) || 0 }; });
          cache[mode] = { list: list, at: Date.now() };
          return list;
        });
    }

    function send(mode, e) {
      return req("/rest/v1/rpc/submit_score", {
        method: "POST",
        body: JSON.stringify({ p_mode: mode, p_pid: e.pid, p_name: e.name, p_score: e.score, p_correct: e.correct, p_total: e.total, p_streak: e.streak || 0, p_dur: e.dur || 0 })
      }).then(function (r) { if (cache[mode]) delete cache[mode]; return r || {}; });
    }

    // Keep the best unsent score per mode, so a lost connection does not lose a record.
    function queue(mode, e) {
      var q = Store.get(PENDING, {}) || {};
      if (!q[mode] || e.score > q[mode].score) q[mode] = e;
      Store.set(PENDING, q);
    }
    function unqueue(mode, e) {
      var q = Store.get(PENDING, {}) || {};
      if (q[mode] && q[mode].score <= e.score) { delete q[mode]; Store.set(PENDING, q); }
    }
    function submit(mode, e) {
      if (!enabled) return Promise.reject(new Error("offline"));
      return send(mode, e).then(function (r) { unqueue(mode, e); return r; }, function (err) {
        // 4xx other than rate limiting means the score was rejected: do not retry it.
        if (!err.status || err.status >= 500 || err.status === 429 || err.status === 404) queue(mode, e); else unqueue(mode, e);
        throw err;
      });
    }
    function flush() {
      if (!enabled) return;
      var q = Store.get(PENDING, {}) || {};
      Object.keys(q).forEach(function (mode) {
        if (!MODES[mode] || !q[mode]) return;
        var e = q[mode];
        if (player) e.name = player.name;
        send(mode, e).then(function () { unqueue(mode, e); }, function (err) { if (err.status && err.status < 500 && err.status !== 429 && err.status !== 404) unqueue(mode, e); });
      });
    }
    return { enabled: enabled, board: board, submit: submit, flush: flush, cached: function (m) { return cache[m]; } };
  })();

  function getBoard(mode) {
    var list = Store.get(KEYS.lb + mode, []);
    if (!Array.isArray(list)) return [];
    return list.filter(function (r) { return r && typeof r.score === "number" && typeof r.name === "string"; });
  }
  function sortBoard(list) {
    return list.sort(function (a, b) {
      return b.score - a.score || (b.correct / (b.total || 1)) - (a.correct / (a.total || 1)) || (a.dur || 0) - (b.dur || 0) || a.ts - b.ts;
    });
  }
  function addToBoard(mode, entry) {
    var list = getBoard(mode);
    var prevBest = list.filter(function (r) { return r.pid === entry.pid; }).reduce(function (m, r) { return Math.max(m, r.score); }, -1);
    list.push(entry);
    list = sortBoard(list).slice(0, LB_MAX);
    Store.set(KEYS.lb + mode, list);
    var idx = list.indexOf(entry);
    return { rank: idx >= 0 ? idx + 1 : 0, isBest: idx >= 0 && entry.score > prevBest && prevBest >= 0 };
  }

  function openLeaderboard(tab, from) {
    lbTab = tab === "survival" ? "survival" : "exam";
    lbFrom = from || "home";
    renderLeaderboard();
    show("leaderboard");
  }
  $("#lbBack").addEventListener("click", function () { show(lbFrom); });
  $$("#lbTabs button").forEach(function (b) {
    b.addEventListener("click", function () { lbTab = b.getAttribute("data-lb"); renderLeaderboard(); });
  });
  $("#lbClear").addEventListener("click", function () {
    openModal({
      icon: "trash", tone: "red", title: "Xoá bảng " + MODES[lbTab].label + "?",
      body: "<p>Toàn bộ thứ hạng của chế độ này trên máy sẽ bị xoá.</p>",
      actions: [
        { label: "Xoá bảng xếp hạng", cls: "btn-danger", onClick: function () { Store.del(KEYS.lb + lbTab); renderLeaderboard(); toast("Đã xoá"); } },
        { label: "Huỷ", cls: "btn-text" }
      ]
    });
  });

  var lbScope = Online.enabled ? "online" : "local";
  var lbSeq = 0;
  $$("#lbScope button").forEach(function (b) {
    b.addEventListener("click", function () { lbScope = b.getAttribute("data-scope"); renderLeaderboard(); });
  });

  function renderLeaderboard() {
    $$("#lbTabs button").forEach(function (b) { var on = b.getAttribute("data-lb") === lbTab; b.classList.toggle("is-active", on); b.setAttribute("aria-selected", on); });
    $("#lbScope").hidden = !Online.enabled;
    $$("#lbScope button").forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-scope") === lbScope); });
    var seq = ++lbSeq;
    if (lbScope === "online" && Online.enabled) {
      $("#lbClear").hidden = true;
      var c = Online.cached(lbTab);
      if (c && Date.now() - c.at < 15000) { drawBoard(c.list, true); return; }
      $("#lbList").innerHTML = '<div class="lb-loading" aria-busy="true" aria-label="Đang tải"><div class="lb-skel"></div><div class="lb-skel"></div><div class="lb-skel"></div><div class="lb-skel"></div></div>';
      Online.board(lbTab).then(function (list) {
        if (seq === lbSeq) drawBoard(list, true);
      }, function () {
        if (seq !== lbSeq) return;
        $("#lbList").innerHTML = '<div class="empty"><span class="mode-icon tone-red">' + icon("alert") + "</span><h3>Không tải được bảng chung</h3><p>Kiểm tra kết nối mạng rồi thử lại.</p>" +
          '<button type="button" class="btn btn-primary" id="lbRetry">' + icon("rotate") + "<span>Thử lại</span></button></div>";
        $("#lbRetry").addEventListener("click", renderLeaderboard);
      });
      return;
    }
    var list = getBoard(lbTab);
    $("#lbClear").hidden = !list.length;
    drawBoard(list, false);
  }

  function drawBoard(list, online) {
    if (!list.length) {
      $("#lbList").innerHTML = '<div class="empty"><span class="mode-icon tone-gold">' + icon("trophy") + "</span><h3>Chưa có ai trên bảng</h3><p>Hoàn thành một lượt " + MODES[lbTab].label + " để ghi danh.</p>" +
        '<button type="button" class="btn btn-primary" id="lbPlay">' + icon("arrow-right") + "<span>Chơi " + MODES[lbTab].label + "</span></button></div>";
      $("#lbPlay").addEventListener("click", function () { startGame(lbTab, BANK); });
      return;
    }
    var me = player && player.id;
    var top = list.slice(0, 3);
    var podiumOrder = [top[1], top[0], top[2]];
    var podClass = ["pod-2", "pod-1", "pod-3"];
    var podRank = [2, 1, 3];
    var podium = '<div class="podium">' + podiumOrder.map(function (r, k) {
      if (!r) return "<div></div>";
      return '<div class="pod ' + podClass[k] + '"><div class="pod-avatar">' + esc(initials(r.name)) + '<span class="pod-rank">' + podRank[k] + '</span></div><div class="pod-name">' + esc(r.name) + '</div><div class="pod-score">' + fmt(r.score) + '</div><div class="pod-base"></div></div>';
    }).join("") + "</div>";
    var rows = list.map(function (r, i) {
      return '<div class="lb-row' + (r.pid === me ? " is-me" : "") + '"><span class="lb-pos">' + (i + 1) + '</span><span class="lb-info"><div class="lb-name">' + esc(r.name) + (r.pid === me ? ' <span class="tag">Bạn</span>' : "") + '</div><div class="lb-sub">' + esc(r.correct) + "/" + esc(r.total) + " câu đúng · " + fmtDate(r.ts) + '</div></span><span class="lb-score">' + fmt(r.score) + "</span></div>";
    }).join("");
    var note = online ? "Bảng chung của mọi người chơi · mỗi người giữ điểm cao nhất · Top " + LB_MAX : "Bảng xếp hạng lưu trên thiết bị này · Top " + LB_MAX;
    $("#lbList").innerHTML = podium + '<div class="card lb-list">' + rows + '</div><p class="foot-note">' + note + "</p>";
  }

  /* ------------------------------------------------------------------
   * Boot
   * ------------------------------------------------------------------ */
  applyTheme();
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && modalOpen && $("#modal").dataset.dismissible !== "0") closeModal(false); });
  window.addEventListener("error", function (e) { console.error("[QPAN]", e.message); });

  if (player && player.name && !validateName(player.name)) show("home");
  else { player = null; show("onboarding"); }
  if (player) setTimeout(Online.flush, 1500);
  window.addEventListener("online", function () { if (player) Online.flush(); });

  if ("serviceWorker" in navigator && location.protocol === "https:") {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () { /* offline cache optional */ }); });
  }
})();
