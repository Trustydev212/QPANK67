/* QPAN Quiz — application logic (no dependencies) */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
   * Config
   * ------------------------------------------------------------------ */
  var MODES = {
    learn: { label: "Học thông minh", timer: 0, lives: 0, powerups: false, ranked: false, explain: true },
    practice: { label: "Luyện tập", timer: 0, lives: 0, powerups: false, ranked: false, explain: true },
    exam: { label: "Thi thử", count: 25, timer: 30, lives: 0, powerups: false, ranked: true, explain: true },
    survival: { label: "Sinh tồn", count: Infinity, timer: 20, lives: 3, powerups: true, ranked: true, explain: true },
    trap: { label: "Soi bẫy", timer: 0, lives: 0, powerups: false, ranked: false, explain: true }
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
  var KEYS = { player: "qpan.player", settings: "qpan.settings", lb: "qpan.lb.", stats: "qpan.stats", prefs: "qpan.prefs", mastery: "qpan.mastery", run: "qpan.run", live: "qpan.live", examSeen: "qpan.examSeen", duty: "qpan.duty", oral: "qpan.oral", greet: "qpan.greet", done: "qpan.done", qlog: "qpan.qlog", qstat: "qpan.qstat" };
  var LETTERS = "ABCDEF";
  // Học phần (TT 05/2020/TT-BGDĐT). A module is available as soon as its question file is loaded.
  var MODULES = [
    { id: "hp1", num: "I", name: "Đường lối quốc phòng và an ninh của Đảng Cộng sản Việt Nam", kind: "Lý luận" },
    { id: "hp2", num: "II", name: "Công tác quốc phòng và an ninh", kind: "Lý luận" },
    { id: "hp3", num: "III", name: "Quân sự chung", kind: "Thao trường" },
    { id: "hp4", num: "IV", name: "Kỹ thuật chiến đấu bộ binh và chiến thuật", kind: "Thao trường" }
  ];

  /* ------------------------------------------------------------------
   * Helpers
   * ------------------------------------------------------------------ */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  // Binds only if the element exists, so one missing element (e.g. a page cached from an older release) cannot stop the rest of the app.
  function on(sel, ev, fn, opt) { var el = typeof sel === "string" ? $(sel) : sel; if (el) el.addEventListener(ev, fn, opt); }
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
  // Keep short tails ("Chuyên đề 4", "– ANND", ", HCM") on the same line as the word before.
  function glue(s) {
    return esc(s).replace(/ ([–-]) /g, "&nbsp;$1 ").replace(/\s(\S{1,4})$/, "&nbsp;$1");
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
    if (isBadName(name)) return "Tên có từ ngữ không phù hợp. Hãy đặt tên khác nhé.";
    return "";
  }

  /* Bộ lọc tên tục / phản cảm. Cùng danh sách với server/names.sql: sửa một bên thì sửa cả bên kia.
   * Chỉ chặn nguyên từ (không chặn "Lợn", "Du", "Đèo"...), vì bỏ dấu tiếng Việt dễ trùng tên thật. */
  var BAD_WORDS = ["lồn", "lìn", "loz", "buồi", "cặc", "cặk", "địt", "đjt", "djt", "dit", "đụ", "đĩ", "đéo", "dái", "cứt", "nứng",
    "đm", "đmm", "dm", "dmm", "đcm", "dcm", "đkm", "dkm", "cđm", "cdm", "vcl", "vkl", "vl", "cl", "clm", "cmm", "dume", "ditme", "djtme",
    "fuck", "fck", "fuk", "shit", "bitch", "dick", "pussy", "cunt", "porn", "sex", "xxx", "nigga", "nigger", "hitler", "epstein", "kimochi", "yamete", "yamate"];
  var BAD_PHRASES = ["mẹ mày", "má mày", "chó đẻ", "óc chó", "bú cu", "đụ má", "địt mẹ", "cái lồn", "con cặc", "dit me", "du ma", "oc cho", "cho de", "bu cu", "cai lon", "a sục", "trứng dái"];
  var BAD_INSIDE = ["lồn", "buồi", "cặc", "địt", "fuck", "shit", "bitch", "pussy", "nigg", "hitler", "epstein", "ditme", "djtme", "cailon", "occho"];
  function deaccent(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d"); }
  function isBadName(name) {
    // Bỏ ký tự chèn để lách (l.ồ.n, l_ồ_n), đổi số thành chữ (sh1t, l0n). Xét cả bản gốc lẫn bản gộp chữ lặp (lồnnn),
    // vì gộp chữ lặp làm mất từ có sẵn chữ đôi (nigg, xxx).
    var t = String(name || "").toLowerCase().normalize("NFC")
      .replace(/[0@]/g, "o").replace(/1/g, "i").replace(/3/g, "e").replace(/\$/g, "s")
      .replace(/[^\p{L}\p{N}\s]/gu, "").replace(/\s+/g, " ").trim();
    return badText(t) || badText(t.replace(/(\p{L})\1+/gu, "$1"));
  }
  function badText(t) {
    var words = t.split(" "), plain = deaccent(t), pwords = plain.split(" ");
    var squash = t.replace(/ /g, ""), psquash = plain.replace(/ /g, "");
    for (var i = 0; i < BAD_WORDS.length; i++) {
      var w = BAD_WORDS[i];
      if (words.indexOf(w) >= 0 || (w === deaccent(w) && pwords.indexOf(w) >= 0)) return true;
    }
    for (i = 0; i < BAD_PHRASES.length; i++) {
      var ph = BAD_PHRASES[i];
      if ((" " + t + " ").indexOf(" " + ph + " ") >= 0 || (ph === deaccent(ph) && (" " + plain + " ").indexOf(" " + ph + " ") >= 0)) return true;
    }
    for (i = 0; i < BAD_INSIDE.length; i++) {
      var b = BAD_INSIDE[i];
      if (squash.indexOf(b) >= 0 || (b === deaccent(b) && psquash.indexOf(b) >= 0)) return true;
    }
    return false;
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
  DATA.topics.forEach(function (t) { if (!t.module) t.module = "hp1"; TOPIC_MAP[t.id] = t; });

  var ALL_BANK = (function () {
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
      var fixed = opts.some(isAll);
      var ex = (window.QPAN_EXPLAIN || {})[q.id] || {};
      out.push({ id: q.id, topic: q.topic, q: q.q.trim(), options: opts, answer: idx, note: q.note || "", fixed: fixed,
        why: typeof ex.w === "string" ? ex.w : "", key: typeof ex.k === "string" ? ex.k : "",
        xs: ex.x && typeof ex.x === "object" ? ex.x : {} });
    });
    return out;
  })();

  /* ------------------------------------------------------------------
   * State
   * ------------------------------------------------------------------ */
  var player = Store.get(KEYS.player, null);
  var settings = Object.assign({ sound: true, vibrate: true, theme: "auto" }, Store.get(KEYS.settings, {}));
  var prefs = Object.assign({ topic: "all", count: 20, shuffle: true, learnCount: 15, module: "hp1" }, Store.get(KEYS.prefs, {}));
  // The current học phần: every mode, topic list and the wrong book work inside it.
  var BANK = [], TOPICS = [];
  function moduleOf(id) { for (var i = 0; i < MODULES.length; i++) if (MODULES[i].id === id) return MODULES[i]; return MODULES[0]; }
  function moduleCount(id) { return ALL_BANK.filter(function (q) { return TOPIC_MAP[q.topic].module === id; }).length; }
  // Oral-exam modules (vấn đáp) have đề with open questions instead of a multiple-choice bank.
  var ORAL = window.QPAN_ORAL || {};
  function oralDeck(id) { return ORAL[id] || []; }
  function oralTotal(id) { return oralDeck(id).reduce(function (n, d) { return n + d.items.length; }, 0); }
  function moduleAvail(id) { return moduleCount(id) || oralTotal(id); }
  function setModule(id) {
    if (!moduleAvail(id)) id = "hp1";
    prefs.module = id;
    TOPICS = DATA.topics.filter(function (t) { return t.module === id; });
    BANK = ALL_BANK.filter(function (q) { return TOPIC_MAP[q.topic].module === id; });
    if (prefs.topic !== "all" && (!TOPIC_MAP[prefs.topic] || TOPIC_MAP[prefs.topic].module !== id)) prefs.topic = "all";
    Store.set(KEYS.prefs, prefs);
  }
  setModule(prefs.module);
  var game = null;
  var lastResult = null;
  var current = null; // current screen
  var lbFrom = "home";
  var lbTab = "exam";

  /* ------------------------------------------------------------------
   * Theme, sound, haptics
   * ------------------------------------------------------------------ */
  // Effects level: full (default), lite (no motion-heavy extras) or off, chosen in Cài đặt.
  function fxLevel() {
    if (settings.fx === "full" || settings.fx === "lite" || settings.fx === "off") return settings.fx;
    return "full"; // on by default; players turn it down in Cài đặt
  }
  function applyFx() {
    document.documentElement.setAttribute("data-fx", fxLevel());
    var c = document.getElementById("hudCombo");
    if (c) c.removeAttribute("data-tier");
  }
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
  // The icon follows the message: a warning, a rank, a power-up, a resume, or a plain confirmation.
  function toastKind(msg) {
    if (/^(Chưa|Không|Máy chủ|Bạn đã gửi quá|Gửi điểm quá|Điểm này không|Bộ câu hỏi đã|Chủ đề này chưa)|đang được cập nhật/.test(msg)) return ["alert", "is-warn"];
    if (/^Thăng cấp/.test(msg)) return ["medal", "is-gold"];
    if (/^(Câu này được nhân đôi|Khiên|Thêm 10 giây)/.test(msg)) return ["zap", "is-gold"];
    if (/^(Đã mở lại|Tiếp tục từ)/.test(msg)) return ["rotate", ""];
    return ["check-circle", "is-ok"];
  }
  function toast(msg) {
    var el = $("#toast"), k = toastKind(msg);
    el.className = "toast " + k[1] + (current === "quiz" || current === "oral" ? " is-top" : "");
    el.innerHTML = icon(k[0], "i-sm") + "<span>" + esc(msg) + "</span>";
    void el.offsetWidth;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, Math.min(4200, 1800 + msg.length * 30));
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
    $(".modal-sheet", m).classList.toggle("is-greet", !!opts.greet);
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
  on("#modal", "click", function (e) {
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
    if (name === "home") { renderHome(); if (typeof flushDuty === "function") flushDuty(); loadQstat(); maybeGreet(); maybeDone(); }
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
    else if (current === "wrongbook" || current === "guide" || current === "oral") show("home");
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
  var keepId = null;

  on("#nameForm", "submit", function (e) {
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
    player = { name: name, id: (player && player.id) || keepId || ("p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7)) };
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
  on("#profileBtn", "click", editName);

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
    var fxSeg = '<div class="set-row">' + icon("flame") + '<span class="set-text">Hiệu ứng chuỗi</span></div>' +
      '<div class="seg" id="fxSeg" style="margin-bottom:6px">' +
      ["full:Đầy đủ", "lite:Nhẹ", "off:Tắt"].map(function (x) {
        var p = x.split(":");
        return '<button type="button" data-fx="' + p[0] + '" class="' + (fxLevel() === p[0] ? "is-active" : "") + '">' + p[1] + "</button>";
      }).join("") + "</div>";
    openModal({
      icon: "settings", tone: "green", title: "Cài đặt",
      body: '<div style="text-align:left">' + row("setSound", "volume", "Âm thanh", settings.sound) + row("setVibrate", "vibrate", "Rung khi trả lời sai", settings.vibrate) + themeSeg + fxSeg + "</div>",
      actions: [
        { label: "Xoá toàn bộ dữ liệu trên máy", cls: "btn-text", icon: "trash", close: false, onClick: function () { confirmReset(); return false; } },
        { label: "Xong", cls: "btn-primary" }
      ]
    });
    on("#setSound", "change", function () { settings.sound = this.checked; Store.set(KEYS.settings, settings); if (settings.sound) beep("ok"); });
    on("#setVibrate", "change", function () { settings.vibrate = this.checked; Store.set(KEYS.settings, settings); buzz(30); });
    $$("#themeSeg button").forEach(function (b) {
      b.addEventListener("click", function () {
        settings.theme = b.getAttribute("data-theme");
        Store.set(KEYS.settings, settings);
        $$("#themeSeg button").forEach(function (x) { x.classList.toggle("is-active", x === b); });
        applyTheme();
      });
    });
  }
  $(".modal").addEventListener("click", function (e) {
    var b = e.target.closest("#fxSeg button");
    if (!b) return;
    settings.fx = b.getAttribute("data-fx");
    Store.set(KEYS.settings, settings);
    $$("#fxSeg button").forEach(function (x) { x.classList.toggle("is-active", x === b); });
    applyFx();
  });
  on("#settingsBtn", "click", openSettings);

  function openModules() {
    if (!prefs.hpSeen) { prefs.hpSeen = 1; Store.set(KEYS.prefs, prefs); var hs = $("#hpSwitch"); if (hs) hs.classList.remove("is-hint"); }
    var rows = MODULES.map(function (m) {
      var n = moduleAvail(m.id), on = m.id === prefs.module, oral = !moduleCount(m.id) && n;
      var topics = DATA.topics.filter(function (t) { return t.module === m.id; }).length;
      return '<button type="button" class="hp-row' + (on ? " is-active" : "") + (n ? "" : " is-locked") + '" data-hp="' + m.id + '">' +
        '<span class="hp-num">' + m.num + "</span>" +
        '<span class="hp-body"><span class="hp-kicker">Học phần ' + m.num + " · " + m.kind + "</span>" +
        '<span class="hp-name">' + esc(m.name) + "</span>" +
        '<span class="hp-meta">' + (oral ? n + " câu vấn đáp · " + oralDeck(m.id).length + " đề" : n ? n + " câu · " + topics + " chủ đề" : "Đang cập nhật câu hỏi") + "</span></span>" +
        (on ? icon("check", "hp-check") : n ? "" : '<span class="tag">Sắp có</span>') + "</button>";
    }).join("");
    openModal({ icon: "book", tone: "green", title: "Chọn học phần", body: '<div class="hp-list">' + rows + "</div>", actions: [{ label: "Đóng", cls: "btn-ghost" }] });
    $$("#modal .hp-row").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-hp");
        if (!moduleAvail(id)) { toast("Học phần " + moduleOf(id).num + " đang được cập nhật, sẽ có sớm."); return; }
        if (id !== prefs.module) { setModule(id); renderHome(); toast("Đã chuyển sang Học phần " + moduleOf(id).num); }
        closeModal(true);
      });
    });
  }
  on("#hpSwitch", "click", openModules);

  function confirmReset() {
    openModal({
      icon: "alert", tone: "red", title: "Xoá toàn bộ dữ liệu?",
      body: "<p>Tên, thống kê và bảng xếp hạng trên máy này sẽ bị xoá. Không thể hoàn tác.</p>",
      actions: [
        { label: "Xoá dữ liệu", cls: "btn-danger", onClick: function () {
          [KEYS.player, KEYS.stats, KEYS.prefs, KEYS.mastery, KEYS.examSeen, KEYS.duty, KEYS.oral, KEYS.greet, KEYS.done, KEYS.qlog, KEYS.lb + "exam", KEYS.lb + "survival", "qpan.pending"].forEach(Store.del);
          mastery = {};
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
   * Chiến sĩ chăm chỉ: study points from every answer in every mode, with military ranks.
   * 1 point per answer, +2 when right, +5 when a question becomes "đã thuộc".
   * Days and weeks follow Vietnam time (UTC+7), weeks start on Monday, like the server.
   * ------------------------------------------------------------------ */
  var RANKS = [[0, "Binh nhì"], [150, "Binh nhất"], [400, "Hạ sĩ"], [800, "Trung sĩ"], [1300, "Thượng sĩ"], [2000, "Thiếu úy"],
    [3000, "Trung úy"], [4200, "Thượng úy"], [5600, "Đại úy"], [7500, "Thiếu tá"], [10000, "Trung tá"], [13000, "Thượng tá"], [17000, "Đại tá"]];
  function rankOf(xp) {
    var i = 0;
    while (i + 1 < RANKS.length && xp >= RANKS[i + 1][0]) i++;
    return { i: i, name: RANKS[i][1], min: RANKS[i][0], next: RANKS[i + 1] || null };
  }
  function vnDate(t) { return new Date((t || Date.now()) + 7 * 3600 * 1000); }
  function vnDay(t) { return vnDate(t).toISOString().slice(0, 10); }
  function vnWeek(t) { var d = vnDate(t); d.setUTCDate(d.getUTCDate() - (d.getUTCDay() + 6) % 7); return d.toISOString().slice(0, 10); }
  function liveDays(days, last) { return last === vnDay() || last === vnDay(Date.now() - 864e5) ? days || 0 : 0; }
  function getDuty() {
    var d = Object.assign({ xp: 0, wxp: 0, wk: "", days: 0, last: "", pend: null }, Store.get(KEYS.duty, {}) || {});
    if (d.wk !== vnWeek()) { d.wxp = 0; d.wk = vnWeek(); }
    return d;
  }
  function earnDuty(pts, secs, streak) {
    var d = getDuty(), before = rankOf(d.xp).i, today = vnDay();
    d.xp += pts; d.wxp += pts;
    if (streak > (d.bs || 0)) { d.bs = streak; d.bsAt = Date.now(); }
    if (d.last !== today) { d.days = d.last === vnDay(Date.now() - 864e5) ? d.days + 1 : 1; d.last = today; }
    d.pend = d.pend || { xp: 0, n: 0, dur: 0 };
    d.pend.xp += pts; d.pend.n += 1; d.pend.dur += secs;
    d.n = (d.n || 0) + 1;
    if (d.td !== today) { d.td = today; d.tn = 0; }
    d.tn = (d.tn || 0) + 1;
    Store.set(KEYS.duty, d);
    var after = rankOf(d.xp);
    return after.i > before ? after : null;
  }
  // Shoulder board like the real cấp hiệu: gold board with red piping and a button.
  // Binh: V marks, sĩ: bars, úy: one stripe with stars, tá: two stripes with stars.
  function starPts(cx, cy, R) {
    var pts = [];
    for (var a = 0; a < 10; a++) { var rr = a % 2 ? R * 0.42 : R, ang = -Math.PI / 2 + a * Math.PI / 5; pts.push((cx + rr * Math.cos(ang)).toFixed(2) + "," + (cy + rr * Math.sin(ang)).toFixed(2)); }
    return pts.join(" ");
  }
  function insignia(i, cls) {
    var tier = i < 2 ? 0 : i < 5 ? 1 : i < 9 ? 2 : 3;
    var n = tier === 0 ? i + 1 : tier === 1 ? i - 1 : tier === 2 ? i - 4 : i - 8;
    var k, out = '<svg class="insignia' + (cls ? " " + cls : "") + '" viewBox="0 0 32 50" role="img" aria-label="' + RANKS[i][1] + '">' +
      '<path class="ins-board" d="M5 47.5V13.2c0-1 .5-1.9 1.3-2.5L16 3l9.7 7.7c.8.6 1.3 1.5 1.3 2.5v34.3z"/>' +
      '<path class="ins-shine" d="M7.5 45V14l8.5-7v38z"/>';
    if (tier === 0) for (k = 0; k < n; k++) out += '<path class="ins-mark" d="M9.5 ' + (31 + k * 6) + 'l6.5 5 6.5-5"/>';
    else if (tier === 1) for (k = 0; k < n; k++) out += '<path class="ins-mark" d="M9 ' + (41 - k * 5.5) + 'h14"/>';
    else {
      out += tier === 2 ? '<path class="ins-stripe" d="M16 13v34"/>' : '<path class="ins-stripe" d="M12 14v33M20 14v33"/>';
      for (k = 0; k < n; k++) out += '<polygon class="ins-star" points="' + starPts(16, 40.5 - k * 7.6, 3.7) + '"/>';
    }
    return out + '<circle class="ins-btn" cx="16" cy="10.6" r="2.5"/></svg>';
  }
  // The rank card used on home and on the Chăm chỉ board.
  function dutyCardHtml(du, extra, kicker) {
    var rk = rankOf(du.xp), dd = liveDays(du.days, du.last);
    var pct = rk.next ? Math.min(100, Math.max(2, (du.xp - rk.min) / (rk.next[0] - rk.min) * 100)) : 100;
    return '<div class="duty-top"><span class="duty-badge">' + insignia(rk.i) + '</span><span class="duty-head"><span class="duty-kicker">' + (kicker || "Chiến sĩ chăm chỉ") + '</span>' +
      '<strong class="duty-rank">' + rk.name + '</strong><span class="duty-xp"><b>' + fmt(du.xp) + "</b> điểm</span></span>" + (extra || "") + "</div>" +
      '<div class="duty-prog"><span class="duty-bar"><i style="width:' + pct.toFixed(1) + '%"></i></span><span class="duty-next">' +
      (rk.next ? "<span>Còn <b>" + fmt(rk.next[0] - du.xp) + "</b> điểm</span><span>lên " + rk.next[1] + insignia(rk.i + 1, "ins-mini") + "</span>"
        : "<span>Cấp bậc cao nhất</span><span>Đại tá</span>") + "</span></div>" +
      '<div class="duty-chips"><span><b>' + icon("clock", "i-xs") + "+" + fmt(du.wxp) + "</b>tuần này</span>" +
      '<span class="' + (dd > 1 ? "is-hot" : "") + '"><b>' + icon("flame", "i-xs") + Math.max(dd, du.last === vnDay() ? 1 : 0) + "</b>ngày liền</span>" +
      "<span><b>" + icon("check", "i-xs") + fmt(du.n || 0) + "</b>câu đã làm</span></div>";
  }

  /* ------------------------------------------------------------------
   * Mastery: spaced repetition per question (Leitner boxes 0-5), shared by every mode.
   * ------------------------------------------------------------------ */
  var MIN = 60 * 1000, DAY = 24 * 60 * MIN;
  var REVIEW_AFTER = [0, 10 * MIN, DAY, 3 * DAY, 7 * DAY, 21 * DAY];
  var MASTERED_BOX = 3;
  var mastery = Store.get(KEYS.mastery, {}) || {};
  if (typeof mastery !== "object" || Array.isArray(mastery)) mastery = {};

  // conf: "guess" (a lucky hit does not count as known) or "sure" (a confident miss is flagged as a trap).
  // slow: right, but after a long think. It moves up, yet only a quick right answer makes it "đã thuộc".
  function recordMastery(id, ok, conf, slow) {
    var m = mastery[id] || { b: 0, d: 0, n: 0, w: 0 };
    m.n++;
    if (ok && conf === "guess") { m.g = (m.g || 0) + 1; m.d = Date.now() + REVIEW_AFTER[1]; mastery[id] = m; Store.set(KEYS.mastery, mastery); return m; }
    if (ok && slow) { if (m.b < MASTERED_BOX) m.b = Math.min(MASTERED_BOX - 1, m.b + 1); m.s = (m.s || 0) + 1; }
    else if (ok) m.b = Math.min(5, m.b + 1); else { m.b = 0; m.w++; if (conf === "sure") m.t = (m.t || 0) + 1; }
    m.d = Date.now() + REVIEW_AFTER[m.b];
    mastery[id] = m;
    Store.set(KEYS.mastery, mastery);
    return m;
  }
  function masterySummary(pool) {
    var now = Date.now(), s = { total: pool.length, mastered: 0, learning: 0, seen: 0, due: 0, weak: 0 };
    pool.forEach(function (q) {
      var m = mastery[q.id];
      if (!m || !m.n) return;
      s.seen++;
      if (m.b >= MASTERED_BOX) s.mastered++;
      else if (m.b > 0) s.learning++;
      if (m.b === 0) s.weak++;
      else if (m.d <= now) s.due++;
    });
    return s;
  }
  // Reading time grows with the text: about 12 s plus 1 s per 14 characters of question and options.
  function slowLimit(cq) {
    var len = (cq.src.q || "").length + cq.options.reduce(function (a, o) { return a + o.length; }, 0);
    return 12 + len / 14;
  }

  /* ------------------------------------------------------------------
   * Anonymous per-question statistics: what the whole class gets right, and which wrong option traps them.
   * Only the question id, right/wrong and the original option index are sent, never a name.
   * ------------------------------------------------------------------ */
  var QSTAT_MIN = 12, qstat = null, qlogBusy = false, qlogOff = false, qstatBusy = false;
  (function () { var c = Store.get(KEYS.qstat, null); if (c && c.m && typeof c.m === "object") qstat = c; })();
  function logAnswer(id, ok, p) {
    var q = Store.get(KEYS.qlog, []);
    if (!Array.isArray(q)) q = [];
    q.push({ q: id, ok: ok ? 1 : 0, p: p >= 0 && p <= 5 ? p : -1 });
    if (q.length > 400) q = q.slice(-400);
    Store.set(KEYS.qlog, q);
  }
  function syncQlog() {
    if (!Online.enabled || !player || qlogBusy || qlogOff) return;
    var q = Store.get(KEYS.qlog, []);
    if (!Array.isArray(q) || !q.length) return;
    var d = getDuty();
    if (d.pend && d.pend.n) return;
    var batch = q.slice(0, 60);
    qlogBusy = true;
    Online.logAnswers({ p_pid: player.id, p_items: batch }).then(function () {
      qlogBusy = false;
      var cur = Store.get(KEYS.qlog, []);
      Store.set(KEYS.qlog, Array.isArray(cur) ? cur.slice(batch.length) : []);
    }, function (err) {
      qlogBusy = false;
      if (!err || err.status === 404) { qlogOff = true; return; }
      // Rejected as invalid or beyond the answers sent: drop this batch so it does not block the queue.
      if (err.status === 400 && /bad|implausible/i.test(err.message || "")) { var cur = Store.get(KEYS.qlog, []); Store.set(KEYS.qlog, Array.isArray(cur) ? cur.slice(batch.length) : []); }
      else qlogOff = true;
    });
  }
  function loadQstat(force) {
    if (typeof Online === "undefined" || !Online || !Online.enabled || qstatBusy) return;
    if (!force && qstat && Date.now() - qstat.at < 2 * 3600 * 1000) return;
    qstatBusy = true;
    Online.qstats().then(function (rows) {
      qstatBusy = false;
      var m = {};
      rows.forEach(function (r) { if (r && typeof r.qid === "string" && r.n > 0) m[r.qid] = [r.n, r.ok, Array.isArray(r.picks) ? r.picks : []]; });
      qstat = { at: Date.now(), m: m };
      Store.set(KEYS.qstat, qstat);
      if (current === "home") { renderToday(); renderPredict(); }
    }, function () { qstatBusy = false; });
  }
  function statOf(id) {
    var r = qstat && qstat.m[id];
    return r && r[0] >= QSTAT_MIN ? { n: r[0], ok: r[1], rate: r[1] / r[0], picks: r[2] } : null;
  }
  // The wrong option most people pick, if it is a real pattern (at least a fifth of answers).
  function commonTrap(q, st) {
    var best = -1, bn = 0;
    (st.picks || []).forEach(function (c, i) { if (i !== q.answer && i < q.options.length && c > bn) { bn = c; best = i; } });
    return best >= 0 && bn >= 4 && bn / st.n >= 0.2 ? { i: best, share: bn / st.n } : null;
  }
  function crowdHtml(cq, picked) {
    var st = statOf(cq.src.id);
    if (!st) return "";
    var pct = Math.round(st.rate * 100), tr = commonTrap(cq.src, st), shown = tr && cq.order ? cq.order.indexOf(tr.i) : -1;
    var lvl = pct < 45 ? "is-hard" : pct < 70 ? "is-mid" : "is-easy";
    return '<div class="fb-crowd ' + lvl + '">' + icon("users", "i-sm") + '<span class="fb-crowd-txt">Cả khóa <b>' + pct + "%</b> trả lời đúng" +
      (shown >= 0 ? (shown === picked ? " · bạn nhầm giống <b>" + Math.round(tr.share * 100) + "%</b> mọi người" : " · hay nhầm sang <b>" + LETTERS[shown] + "</b> (" + Math.round(tr.share * 100) + "%)") : "") +
      '</span><span class="fb-crowd-bar"><i style="width:' + pct + '%"></i></span></div>';
  }
  // The questions the class gets wrong most in this học phần (enough answers to be fair).
  function hardList(max) {
    return BANK.map(function (q) { return { q: q, st: statOf(q.id) }; })
      .filter(function (x) { return x.st && x.st.rate < 0.75; })
      .sort(function (a, b) { return a.st.rate - b.st.rate; })
      .slice(0, max || 20);
  }

  /* Ôn hôm nay: one tap for a short mixed session (wrong, due, then new questions from every topic),
   * a daily goal, and how much of the bank has been seen. After 21h it becomes a shorter review before sleep. */
  var DAY_GOAL = 30;

  /* Dự báo điểm thi: the chance of answering each question right, from how well it is known on this device
   * (mastered, learning, wrong, unseen; unseen ones lean on how the class does on them), averaged to a 10-point score. */
  function predict() {
    var tot = BANK.length, sum = 0, gains = [], ms = masterySummary(BANK);
    BANK.forEach(function (q) {
      var m = mastery[q.id], st = statOf(q.id), pr;
      if (!m || !m.n) pr = st ? Math.min(0.7, Math.max(0.25, st.rate * 0.8)) : 0.45;
      else if (m.b >= MASTERED_BOX) pr = 0.95;
      else if (m.b > 0) pr = 0.75;
      else pr = 0.35;
      sum += pr;
      if (pr < 0.95) gains.push(0.95 - pr);
    });
    var score = tot ? sum / tot * 10 : 0, target = score < 8 ? 8 : score < 9 ? 9 : 10, need = 0, acc = score;
    gains.sort(function (a, b) { return b - a; });
    while (acc < target - 1e-9 && need < gains.length) { acc += gains[need] / tot * 10; need++; }
    if (acc < target - 1e-9) need = 0;
    return { score: score, target: target, need: need, ms: ms };
  }
  function examDate() { var d = prefs.examDates && prefs.examDates[prefs.module]; return /^\d{4}-\d\d-\d\d$/.test(d || "") ? d : ""; }
  function daysLeft(d) { return Math.round((Date.parse(d + "T00:00:00Z") - Date.parse(vnDay() + "T00:00:00Z")) / DAY); }
  // With an exam date the daily goal follows what is left to master: about 3 right answers spread over the days per question.
  function dayGoal() {
    var d = examDate(), left = d ? daysLeft(d) : -1;
    if (left < 1) return DAY_GOAL;
    var ms = masterySummary(BANK), rest = ms.total - ms.mastered;
    return Math.max(DAY_GOAL, Math.min(200, Math.ceil(rest * 3 / left / 5) * 5));
  }
  function fmt1(x) { return (Math.round(x * 10) / 10).toFixed(1).replace(".", ","); }
  function renderPredict() {
    var el = $("#predictCard");
    if (!el) return;
    if (!BANK.length) { el.hidden = true; return; }
    el.hidden = false;
    var pr = predict(), ed = examDate(), left = ed ? daysLeft(ed) : null, few = pr.ms.seen < 10;
    var lvl = pr.score >= 8 ? "is-good" : pr.score >= 6.5 ? "is-mid" : "is-low";
    var when = !ed ? "Chạm để đặt ngày thi và nhận kế hoạch mỗi ngày"
      : left > 1 ? "Còn <b>" + left + " ngày</b> · nên làm khoảng <b>" + dayGoal() + " câu</b> mỗi ngày"
      : left === 1 ? "<b>Thi ngày mai</b> · ôn câu sai và câu đến hạn là đủ"
      : left === 0 ? "<b>Hôm nay thi</b> · chúc bạn làm bài thật tốt!"
      : "Ngày thi đã qua · chạm để đặt ngày mới";
    var head = few ? "Làm ít nhất 10 câu để có dự báo"
      : pr.need ? "Thuộc thêm <b>" + pr.need + " câu</b> để lên " + pr.target + " điểm"
      : pr.score >= 9 ? "Rất vững, giữ phong độ đến ngày thi" : "Ôn đều để giữ mức này";
    el.innerHTML = '<span class="pred-score ' + (few ? "is-none" : lvl) + '"><b>' + (few ? "–" : fmt1(pr.score)) + "</b><small>/10</small></span>" +
      '<span class="pred-body"><span class="today-kicker">Dự báo điểm thi</span><strong>' + head + "</strong><small>" + when + "</small></span>" +
      icon("chevron-right", "muted");
  }
  function openExamDate() {
    var pr = predict(), ed = examDate();
    openModal({
      icon: "clock", tone: "blue", title: "Ngày thi Học phần " + moduleOf(prefs.module).num,
      body: '<p>Đặt ngày thi để app chia số câu cần làm mỗi ngày, đủ để mỗi câu được ôn khoảng 3 lần trước hôm thi.</p>' +
        '<input class="input" type="date" id="examDateIn" value="' + ed + '" min="' + vnDay() + '">' +
        '<p class="pred-note">Dự báo hiện tại: <b>' + (pr.ms.seen < 10 ? "chưa đủ dữ liệu" : fmt1(pr.score) + "/10") + "</b>. Cách tính: câu đã thuộc tính khả năng đúng 95%, câu đang nhớ 75%, câu đang sai 35%, " +
        "câu chưa gặp dựa theo tỉ lệ đúng của cả khóa (khoảng 45%). Đây chỉ là ước tính để biết cần ôn thêm bao nhiêu.</p>",
      focus: "#examDateIn",
      actions: [
        { label: "Lưu ngày thi", cls: "btn-primary", icon: "check", onClick: function () {
          var v = ($("#examDateIn") || {}).value || "";
          if (!/^\d{4}-\d\d-\d\d$/.test(v)) { toast("Chưa chọn ngày thi."); return false; }
          prefs.examDates = prefs.examDates || {}; prefs.examDates[prefs.module] = v; Store.set(KEYS.prefs, prefs);
          renderHome(); toast("Đã lưu ngày thi " + v.split("-").reverse().join("/"));
        } }
      ].concat(ed ? [{ label: "Xoá ngày thi", cls: "btn-ghost", onClick: function () { delete prefs.examDates[prefs.module]; Store.set(KEYS.prefs, prefs); renderHome(); } }] : [])
    });
  }
  on("#predictCard", "click", openExamDate);

  function todayPlan() {
    var ms = masterySummary(BANK), night = new Date().getHours() >= 21 || new Date().getHours() < 3;
    var bed = night && ms.weak + ms.due > 0, size = Math.min(bed ? 10 : 20, BANK.length);
    var weak = Math.min(size, ms.weak), due = Math.min(size - weak, ms.due), fresh = Math.min(size - weak - due, ms.total - ms.seen);
    return { ms: ms, bed: bed, size: size, weak: weak, due: due, fresh: fresh, more: size - weak - due - fresh };
  }
  function renderToday() {
    var el = $("#todayCard");
    if (!el) return;
    if (!BANK.length) { el.hidden = true; $("#hardCard").hidden = true; return; }
    el.hidden = false;
    var pl = todayPlan(), ms = pl.ms, du = getDuty(), tn = du.td === vnDay() ? du.tn || 0 : 0, goal = dayGoal();
    var goalPct = Math.min(100, tn / goal * 100), met = tn >= goal;
    var mins = Math.max(2, Math.round(pl.size * 25 / 60));
    var chips = [];
    if (pl.weak) chips.push('<span class="is-red"><b>' + pl.weak + "</b>câu sai</span>");
    if (pl.due) chips.push('<span class="is-gold"><b>' + pl.due + "</b>đến hạn ôn</span>");
    if (pl.fresh) chips.push('<span class="is-blue"><b>' + pl.fresh + "</b>câu mới</span>");
    if (pl.more) chips.push("<span><b>" + pl.more + "</b>ôn củng cố</span>");
    el.innerHTML = '<span class="today-top"><span class="mode-icon ' + (pl.bed ? "tone-blue" : "tone-green") + '">' + icon(pl.bed ? "moon" : "target") + "</span>" +
      '<span class="today-head"><span class="today-kicker">' + (pl.bed ? "Ôn trước khi ngủ" : met ? "Đã đạt mục tiêu hôm nay" : "Ôn hôm nay") + "</span>" +
      "<strong>" + pl.size + " câu</strong>" +
      "<small>Khoảng " + mins + " phút · " + (pl.bed ? "ôn lại câu sai ngay trước khi ngủ giúp nhớ lâu hơn" : "trộn mọi chủ đề, ưu tiên câu hay sai") + "</small></span>" +
      '<span class="today-goal-wrap" aria-label="Mục tiêu hôm nay: ' + tn + "/" + goal + ' câu"><span class="today-goal' + (met ? " is-met" : "") + '" style="--p:' + goalPct.toFixed(1) + '"><b>' + (met ? icon("check", "i-sm") : tn) + "</b><small>/" + goal + "</small></span>" +
      '<span class="today-goal-lbl">' + (met ? "Đạt mục tiêu" : "câu hôm nay") + "</span></span></span>" +
      (chips.length ? '<span class="today-chips">' + chips.join("") + "</span>" : "") +
      '<span class="today-cov"><span class="today-bar"><i class="is-seen" style="width:' + (ms.seen / ms.total * 100).toFixed(1) + '%"></i><i style="width:' + (ms.mastered / ms.total * 100).toFixed(1) + '%"></i></span>' +
      '<span class="today-cov-txt"><span>Đã gặp <b>' + ms.seen + "/" + ms.total + "</b> câu</span><span>Đã thuộc <b>" + ms.mastered + "</b></span></span></span>" +
      '<span class="today-go">' + icon("arrow-right", "i-sm") + "<span>" + (met && !pl.bed ? "Ôn thêm" : "Bắt đầu ôn") + "</span></span>";
    var hl = hardList(20), hc = $("#hardCard");
    hc.hidden = hl.length < 5;
    if (hl.length >= 5) {
      var lowest = Math.round(hl[0].st.rate * 100);
      $("#hardDesc").textContent = hl.length + " câu tỉ lệ đúng thấp nhất của cả khóa, có câu chỉ " + lowest + "% làm đúng";
    }
  }
  on("#todayCard", "click", function () {
    var pl = todayPlan();
    startLearn("all", pl.size);
  });
  on("#hardCard", "click", function () {
    var hl = hardList(20).map(function (x) { return x.q; });
    if (!hl.length) return;
    startGame("learn", shuffle(hl), { count: hl.length, shuffleOptions: true, topic: "all", keepOrder: true, learnCount: hl.length });
  });

  // Session order: questions answered wrong, then those due for review, then new ones, then the rest.
  function pickLearn(pool, n) {
    var now = Date.now(), weak = [], due = [], fresh = [], rest = [];
    shuffle(pool).forEach(function (q) {
      var m = mastery[q.id];
      if (!m || !m.n) fresh.push(q);
      else if (m.b === 0) weak.push(q);
      else if (m.d <= now) due.push(q);
      else rest.push(q);
    });
    var byDue = function (a, b) { return mastery[a.id].d - mastery[b.id].d; };
    due.sort(byDue); rest.sort(byDue);
    return weak.concat(due, fresh, rest).slice(0, n);
  }
  function reviewText(m) {
    var ms = REVIEW_AFTER[m.b];
    if (!ms) return "ôn lại ngay";
    if (ms < DAY) return "ôn lại sau " + Math.round(ms / MIN) + " phút";
    return "ôn lại sau " + Math.round(ms / DAY) + " ngày";
  }
  function dots(b) {
    var h = '<span class="fb-dots" aria-hidden="true">';
    for (var i = 1; i <= 5; i++) h += '<i class="' + (i <= b ? "on" : "") + '"></i>';
    return h + "</span>";
  }

  /* ------------------------------------------------------------------
   * Soi bẫy: the distractor that reads most like the right answer
   * ------------------------------------------------------------------ */
  var TRAP_MIN = 0.5;
  // "Cả A và B", "Tất cả…", "Đáp án A và B", "A, B đúng": options that point at other options by letter.
  function isAll(s) { s = String(s || "").trim(); return /^(cả|tất cả)\s/i.test(s) || /^(đáp án\s+)?[A-D](\s*(,|và|hoặc)\s*[A-D])+\b/i.test(s); }
  function trapOf(q) {
    if (q._trap) return q._trap;
    var right = q.options[q.answer], best = -1, r = 0;
    if (isAll(right)) return (q._trap = { all: true, i: -1, r: 1 });
    q.options.forEach(function (o, i) {
      if (i === q.answer || isAll(o)) return;
      var d = wordDiff(o, right), x = d ? d.ratio : 0;
      if (x > r) { r = x; best = i; }
    });
    return (q._trap = { all: false, i: best, r: r });
  }
  function hasTrap(q) { var t = trapOf(q); return t.all || (t.i >= 0 && t.r >= TRAP_MIN); }
  function trapPool(id) { return topicPool(id).filter(hasTrap); }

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
    var du = getDuty();
    $(".profile-hello").textContent = rankOf(du.xp).name;
    $("#dutyCard").innerHTML = dutyCardHtml(du, '<span class="duty-cta" aria-hidden="true">' + icon("chevron-right", "i-sm") + "</span>");
    $("#examDesc").textContent = Math.min(MODES.exam.count, BANK.length) + " câu như đề thật, trải đều các chủ đề, " + MODES.exam.timer + " giây mỗi câu. Trả lời nhanh được thưởng điểm.";
    var wb = wrongList();
    $("#wrongBadge").hidden = !wb.length;
    $("#wrongBadge").textContent = wb.length;
    $("#wrongDesc").textContent = wb.length ? wb.length + " câu cần ôn lại" : "Chưa có câu sai nào";
    var ms = masterySummary(BANK);
    $("#learnFill").style.width = (ms.total ? ms.mastered / ms.total * 100 : 0) + "%";
    $("#learnFill2").style.width = (ms.total ? ms.learning / ms.total * 100 : 0) + "%";
    $("#learnTxt").textContent = "Đã thuộc " + ms.mastered + "/" + ms.total + (ms.learning ? " · đang nhớ " + ms.learning : "") + (ms.weak + ms.due ? " · " + (ms.weak + ms.due) + " cần ôn" : "");
    $("#bankInfo").textContent = "Học phần " + moduleOf(prefs.module).num + " · " + BANK.length + " câu hỏi · " + TOPICS.length + " chủ đề · TT 05/2020/TT-BGDĐT";
    var md = moduleOf(prefs.module);
    $("#hpNum").textContent = md.num;
    $("#hpKicker").textContent = "Học phần " + md.num + (window.innerWidth >= 400 ? " · " + md.kind : "");
    $("#hpName").textContent = md.name;
    $("#hpSwitch").classList.toggle("is-hint", !prefs.hpSeen);
    var oral = !BANK.length && oralTotal(prefs.module) > 0;
    $('[data-screen="home"]').classList.toggle("is-oral", oral);
    $("#oralHome").hidden = !oral;
    if (oral) {
      renderOralHome();
      $("#bankInfo").textContent = "Học phần " + md.num + " · " + oralDeck(prefs.module).length + " đề · " + oralTotal(prefs.module) + " câu vấn đáp";
    }
    renderToday();
    renderPredict();
    renderResume();
  }

  $$("[data-mode]").forEach(function (b) {
    b.addEventListener("click", function () {
      var m = b.getAttribute("data-mode");
      if (!BANK.length) { toast("Chưa có câu hỏi nào."); return; }
      if (m === "practice" || m === "learn" || m === "trap") { setupMode = m; renderSetup(); show("setup"); }
      else startGame(m, BANK);
    });
  });
  on("#openLeaderboard", "click", function () { openLeaderboard("exam", "home"); });
  on("#dutyCard", "click", function () { openLeaderboard("duty", "home"); });

  /* ------------------------------------------------------------------
   * Practice setup
   * ------------------------------------------------------------------ */
  function topicCount(id) { return id === "all" ? BANK.length : BANK.filter(function (q) { return q.topic === id; }).length; }

  var setupMode = "practice";
  function topicPool(id) { return id === "all" ? BANK : BANK.filter(function (q) { return q.topic === id; }); }
  function renderSetup() {
    var trapMode = setupMode === "trap";
    var learn = setupMode === "learn" || trapMode;
    if (prefs.topic !== "all" && !TOPIC_MAP[prefs.topic]) prefs.topic = "all";
    if (trapMode && !trapPool(prefs.topic).length) prefs.topic = "all";
    var poolOf = trapMode ? trapPool : topicPool;
    $("#setupTitle").textContent = trapMode ? "Soi bẫy" : learn ? "Học thông minh" : "Luyện tập";
    $("#shuffleRow").hidden = learn;
    $("#setupHint").hidden = !learn;
    $("#setupMascot").innerHTML = learn ? mascot(trapMode ? "scan" : "study") : "";
    $("#setupHintText").textContent = trapMode ? "Mỗi câu chỉ còn 2 phương án: đáp án đúng và phương án bẫy giống nó nhất, thường chỉ khác vài chữ. Chọn xong sẽ thấy ngay chữ khác nhau. Câu dạng “Cả A và B” vẫn giữ đủ phương án." : "Trước khi chọn, cho biết bạn chắc chắn hay chỉ đoán. Đoán trúng chưa tính là thuộc, chắc chắn mà sai sẽ được đánh dấu bẫy và hỏi lại sớm. Câu đúng được hẹn ôn sau 10 phút, 1, 3, 7 rồi 21 ngày. Đúng 1–2 lần là “đang nhớ”, đúng 3 lần liên tiếp qua các lần ôn mới tính là “đã thuộc”.";
    $("#setupModule").textContent = "Học phần " + moduleOf(prefs.module).num + " · Chọn chủ đề";
    var items = [{ id: "all", short: "Trộn tất cả chủ đề", name: "Ngẫu nhiên mọi chủ đề", icon: "grid", tone: "gold" }].concat(TOPICS);
    $("#topicList").innerHTML = items.map(function (t) {
      var n = poolOf(t.id).length;
      if (!n) return "";
      var on = prefs.topic === t.id;
      var sm = masterySummary(poolOf(t.id));
      var bar = '<span class="mastery"><span class="mastery-bar"><span class="mastery-fill" style="width:' + (sm.mastered / n * 100) + '%"></span></span></span>';
      return '<button type="button" role="radio" aria-checked="' + on + '" title="' + esc(t.name) + '" class="card topic' + (t.id === "all" ? " topic-all" : "") + (on ? " is-active" : "") + '" data-topic="' + esc(t.id) + '">' +
        '<span class="mode-icon tone-' + esc(t.tone || "green") + '">' + icon(t.icon || "book") + "</span>" +
        '<span class="topic-body"><span class="topic-name">' + glue(t.short) + '</span><span class="topic-count">' + (trapMode ? n + " câu có bẫy" : learn ? "Thuộc " + sm.mastered + "/" + n : n + " câu") + (t.id === "all" ? " · " + esc(t.name.toLowerCase()) : "") + "</span>" + bar + "</span></button>";
    }).join("");
    $$("#topicList .topic").forEach(function (b) {
      b.addEventListener("click", function () { prefs.topic = b.getAttribute("data-topic"); Store.set(KEYS.prefs, prefs); renderSetup(); });
    });
    var max = poolOf(prefs.topic).length;
    var key = trapMode ? "trapCount" : learn ? "learnCount" : "count";
    var counts = learn ? [10, 20].filter(function (c) { return c < max; }).concat([0]) : [10, 20, 30].filter(function (c) { return c < max; }).concat([0]);
    if (!counts.length) counts = [max];
    if (counts.indexOf(prefs[key]) < 0) prefs[key] = learn ? (counts.indexOf(20) >= 0 ? 20 : 0) : (counts.indexOf(20) >= 0 ? 20 : 0);
    $("#countSeg").innerHTML = counts.map(function (c) {
      return '<button type="button" role="radio" aria-checked="' + (prefs[key] === c) + '" class="' + (prefs[key] === c ? "is-active" : "") + '" data-count="' + c + '">' + (c ? c : "Tất cả") + "</button>";
    }).join("");
    $$("#countSeg button").forEach(function (b) {
      b.addEventListener("click", function () { prefs[key] = +b.getAttribute("data-count"); Store.set(KEYS.prefs, prefs); renderSetup(); });
    });
    $("#startLabel").textContent = (trapMode ? "Bắt đầu soi · " : learn ? "Bắt đầu học · " : "Bắt đầu · ") + (prefs[key] || max) + " câu";
    $("#shuffleToggle").checked = !!prefs.shuffle;
  }
  on("#shuffleToggle", "change", function () { prefs.shuffle = this.checked; Store.set(KEYS.prefs, prefs); });
  function startLearn(topic, count) {
    var pool = topicPool(topic);
    if (!pool.length) { toast("Chủ đề này chưa có câu hỏi."); return; }
    var picked = pickLearn(pool, count || pool.length);
    startGame("learn", picked, { count: picked.length, shuffleOptions: true, topic: topic, keepOrder: true, learnCount: count });
  }
  function startTrap(topic, count) {
    var pool = trapPool(topic);
    if (!pool.length) { toast("Chủ đề này chưa có câu bẫy."); return; }
    var picked = pickLearn(pool, count || pool.length);
    startGame("trap", picked, { count: picked.length, shuffleOptions: true, topic: topic, keepOrder: true, trapCount: count });
  }
  on("#startPractice", "click", function () {
    if (setupMode === "learn") return startLearn(prefs.topic, prefs.learnCount);
    if (setupMode === "trap") return startTrap(prefs.topic, prefs.trapCount);
    var pool = topicPool(prefs.topic);
    if (!pool.length) { toast("Chủ đề này chưa có câu hỏi."); return; }
    startGame("practice", pool, { count: prefs.count || pool.length, shuffleOptions: prefs.shuffle, topic: prefs.topic });
  });

  /* ------------------------------------------------------------------
   * Game engine
   * ------------------------------------------------------------------ */
  function prepareQuestion(q, shuffleOptions, mode) {
    var order = q.options.map(function (_, i) { return i; });
    var trap = null;
    if (mode === "trap") {
      trap = trapOf(q);
      // "Cả A và B" names letters, so those keep every option in the original order.
      if (!trap.all && trap.i >= 0) order = shuffle([q.answer, trap.i]);
      else trap = { all: true, i: -1 };
    } else if (shuffleOptions && !q.fixed) order = shuffle(order);
    return {
      src: q,
      options: order.map(function (i) { return q.options[i]; }),
      answer: order.indexOf(q.answer),
      order: order,
      picked: null,
      correct: false,
      points: 0,
      removed: [],
      trap: trap
    };
  }

  function startGame(mode, pool, opts) {
    opts = opts || {};
    var cfg = MODES[mode];
    var count = Math.min(opts.count || cfg.count || pool.length, pool.length);
    var saved = loadRun(), replaceOk = opts.replaceOk;
    delete opts.replaceOk;
    if (saved && SAVE_MODES[mode] && count > SAVE_MIN && !replaceOk) {
      openModal({
        icon: "alert", tone: "gold", title: "Bạn đang làm dở một bộ",
        body: "<p>" + esc(runLabel(saved)) + ", đã tới câu " + Math.min(saved.i + 1, saved.qs.length) + "/" + saved.qs.length + ". Bắt đầu bộ mới sẽ thay thế tiến độ này.</p>",
        actions: [
          { label: "Làm tiếp bộ cũ", cls: "btn-primary", onClick: function () { resumeRun(); } },
          { label: "Bắt đầu bộ mới", cls: "btn-ghost", onClick: function () { opts.replaceOk = true; startGame(mode, pool, opts); } }
        ]
      });
      return;
    }
    clearTimeout(saveSoon);
    var shuffleOptions = opts.shuffleOptions !== false;
    var list = opts.keepOrder ? pool.slice() : mode === "exam" ? examPick(pool, count) : shuffle(pool);
    var qs = list.slice(0, count).map(function (q) { return prepareQuestion(q, shuffleOptions, mode); });
    beginGame({
      mode: mode, cfg: cfg, qs: qs, i: 0, score: 0, streak: 0, bestStreak: 0,
      lives: cfg.lives, locked: false, deadline: 0, limit: cfg.timer, startedAt: Date.now(),
      boost: false, shield: false, opts: opts, finished: false, conf: "sure",
      masteredBefore: SAVE_MODES[mode] ? masterySummary(topicPool(opts.topic || "all")).mastered : 0,
      ranked: !!cfg.ranked && prefs.module === "hp1",
      size0: qs.length, module: prefs.module,
      pu: {}
    });
  }

  /* Thi thử: every topic gets its share of the paper (like the real exam), and within a topic
   * the questions shown least often in earlier papers come first, so repeated papers walk the whole bank. */
  function examPick(pool, count) {
    var seen = Store.get(KEYS.examSeen, {}) || {};
    var groups = {}, order = [];
    shuffle(pool).forEach(function (q) { if (!groups[q.topic]) { groups[q.topic] = []; order.push(q.topic); } groups[q.topic].push(q); });
    order.forEach(function (t) { groups[t].sort(function (a, b) { return (seen[a.id] || 0) - (seen[b.id] || 0); }); });
    var total = pool.length, quota = {}, used = 0;
    var parts = order.map(function (t) { var exact = count * groups[t].length / total; quota[t] = Math.min(groups[t].length, Math.max(count >= order.length ? 1 : 0, Math.floor(exact))); used += quota[t]; return { t: t, f: exact - Math.floor(exact) }; });
    parts.sort(function (a, b) { return b.f - a.f || Math.random() - 0.5; });
    for (var k = 0; used < count && k < parts.length * 4; k++) { var t = parts[k % parts.length].t; if (quota[t] < groups[t].length) { quota[t]++; used++; } }
    var out = [];
    order.forEach(function (t) { out = out.concat(groups[t].slice(0, quota[t])); });
    out = shuffle(out).slice(0, count);
    out.forEach(function (q) { seen[q.id] = (seen[q.id] || 0) + 1; });
    Store.set(KEYS.examSeen, seen);
    return out;
  }

  /* ------------------------------------------------------------------
   * Save and resume long runs (Luyện tập, Học thông minh, Soi bẫy with more than SAVE_MIN questions).
   * Thi thử and Sinh tồn are timed and ranked, so they are never saved.
   * ------------------------------------------------------------------ */
  var SAVE_MODES = { practice: 1, learn: 1, trap: 1 }, SAVE_MIN = 10, saveSoon = 0, LIVE_TTL = 12 * 3600 * 1000;
  // canTrack: any Luyện tập / Học thông minh / Soi bẫy run survives a reload. canSave: long runs also get the home card.
  function canTrack(g) { return !!(g && !g.finished && SAVE_MODES[g.mode]); }
  function canSave(g) { return canTrack(g) && g.size0 > SAVE_MIN; }
  function validRun(r) { return r && r.v === 1 && r.qs && r.qs.length && MODES[r.mode] ? r : null; }
  function loadRun() { return validRun(Store.get(KEYS.run, null)); }
  function clearRun() { Store.set(KEYS.run, null); }
  function clearLive() { Store.set(KEYS.live, null); }
  function saveRun() {
    if (!canTrack(game)) return;
    var idx = game.locked ? game.i + 1 : game.i;
    if (idx >= game.qs.length) { if (canSave(game)) clearRun(); clearLive(); return; }
    var snap = snapshot(idx);
    if (canSave(game)) Store.set(KEYS.run, snap);
    if (current === "quiz") Store.set(KEYS.live, snap);
  }
  function snapshot(idx) {
    return ({
      v: 1, mode: game.mode, module: game.module, opts: game.opts, i: idx, score: game.score, streak: game.streak,
      bestStreak: game.bestStreak, cleared: game.cleared || 0, startedAt: game.startedAt, size0: game.size0,
      masteredBefore: game.masteredBefore, savedAt: Date.now(),
      qs: game.qs.map(function (q) {
        var o = {};
        for (var k in q) if (k !== "src" && k !== "options" && k !== "answer") o[k] = q[k];
        o.id = q.src.id;
        return o;
      })
    });
  }
  function runLabel(r) {
    var t = r.opts && r.opts.topic && TOPIC_MAP[r.opts.topic];
    return MODES[r.mode].label + " · " + (r.opts && r.opts.fromWrong ? "Sổ câu sai" : t ? t.short : "Tất cả chủ đề");
  }
  function agoText(ts) {
    var m = Math.round((Date.now() - ts) / 60000);
    if (m < 1) return "vừa xong";
    if (m < 60) return m + " phút trước";
    var h = Math.round(m / 60);
    if (h < 24) return h + " giờ trước";
    return Math.round(h / 24) + " ngày trước";
  }
  function resumeRun(given, quiet) {
    var r = validRun(given) || loadRun();
    if (!r) { renderHome(); return; }
    var byId = {};
    ALL_BANK.forEach(function (q) { byId[q.id] = q; });
    var ok = true;
    var qs = r.qs.map(function (s, n) {
      var src = byId[s.id];
      if (!src || !s.order || s.order.length !== src.options.length) { ok = false; return null; }
      // Bộ lưu từ bản cũ có thể đã xáo câu "A và B": câu chưa làm thì trả về thứ tự gốc.
      if (src.fixed && r.mode !== "trap" && n >= r.i) s.order = src.options.map(function (_, i) { return i; });
      var q = { src: src, options: s.order.map(function (i) { return src.options[i]; }), answer: s.order.indexOf(src.answer) };
      for (var k in s) if (k !== "id") q[k] = s[k];
      return q;
    });
    if (!ok || r.i >= qs.length) { clearRun(); clearLive(); toast("Bộ câu hỏi đã được cập nhật nên không thể làm tiếp. Hãy bắt đầu bộ mới."); renderHome(); return; }
    if (r.module && r.module !== prefs.module && moduleCount(r.module)) setModule(r.module);
    var cfg = MODES[r.mode];
    beginGame({
      mode: r.mode, cfg: cfg, qs: qs, i: r.i, score: r.score, streak: r.streak, bestStreak: r.bestStreak,
      lives: cfg.lives, locked: false, deadline: 0, limit: cfg.timer, startedAt: r.startedAt,
      boost: false, shield: false, opts: r.opts || {}, finished: false, conf: "sure", cleared: r.cleared,
      masteredBefore: r.masteredBefore || 0, ranked: false, size0: r.size0 || qs.length, module: r.module || prefs.module,
      pu: {}
    });
    toast(quiet ? "Đã mở lại bài đang làm" : "Tiếp tục từ câu " + (r.i + 1) + "/" + qs.length);
  }
  function renderResume() {
    var r = loadRun(), card = $("#resumeCard");
    card.hidden = !r;
    if (!r) return;
    var done = Math.min(r.i, r.qs.length);
    $("#resumeTitle").textContent = runLabel(r);
    $("#resumeFill").style.width = (done / r.qs.length * 100) + "%";
    var md = r.module && r.module !== prefs.module ? " · Học phần " + moduleOf(r.module).num : "";
    $("#resumeMeta").textContent = "Đã làm " + done + "/" + r.qs.length + " câu · " + agoText(r.savedAt) + md;
  }
  on("#resumeBtn", "click", function () { resumeRun(); });
  on("#resumeDrop", "click", function () {
    var r = loadRun(); if (!r) return;
    openModal({
      icon: "trash", tone: "red", title: "Bỏ bộ đang làm dở?",
      body: "<p>" + esc(runLabel(r)) + " sẽ không làm tiếp được nữa. Kết quả từng câu đã ghi vào Học thông minh và Sổ câu sai vẫn được giữ.</p>",
      actions: [
        { label: "Giữ lại", cls: "btn-primary" },
        { label: "Bỏ bộ này", cls: "btn-ghost", onClick: function () { clearRun(); renderResume(); } }
      ]
    });
  });
  // Closing the tab or switching apps keeps the latest position.
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") { if (current === "quiz") saveRun(); flushDuty(); } });
  window.addEventListener("pagehide", function () { if (current === "quiz") saveRun(); });

  function beginGame(g) {
    game = g;
    var cfg = g.cfg;
    POWERUPS.forEach(function (p) { game.pu[p.id] = cfg.powerups ? p.uses : 0; });

    $("#hudLives").hidden = !cfg.lives;
    $("#timer").hidden = !cfg.timer;
    $("#powerups").hidden = !cfg.powerups;
    $("#progress").setAttribute("aria-valuemax", String(g.qs.length));
    show("quiz");
    renderQuestion();
    if (canTrack(game)) saveRun(); else clearLive();
  }

  function renderHud() {
    $("#scoreVal").textContent = fmt(game.score);
    var combo = $("#hudCombo");
    if (!combo.classList.contains("is-out")) combo.hidden = game.streak < 2;
    var tier = game.streak >= 2 ? tierOf(game.streak) : 0;
    if (combo.getAttribute("data-tier") !== String(tier)) {
      combo.setAttribute("data-tier", String(tier));
      $("#comboFlame").innerHTML = flameImg(tier);
    }
    combo.className = "hud-item hud-combo" + (tier ? " t" + tier : "") + (combo.classList.contains("is-out") ? " is-out" : "") + (combo.classList.contains("is-frozen") ? " is-frozen" : "");
    if (!combo.classList.contains("is-out")) {
      if ($("#comboVal").textContent !== "x" + game.streak && game.streak >= 2) { combo.classList.remove("bump"); void combo.offsetWidth; combo.classList.add("bump"); }
      $("#comboVal").textContent = "x" + game.streak;
    }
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
    game.shownAt = Date.now();
    var total = game.qs.length;
    game.locked = false;

    // Re-asked questions (learn, trap) do not count as new ones: the counter follows the original set.
    var base = 0, seen = 0;
    game.qs.forEach(function (q, k) { if (!q.again) { base++; if (k <= game.i) seen++; } });
    $("#counter").textContent = game.mode === "survival" ? "Câu " + (game.i + 1) : seen + "/" + base;
    $("#progressFill").style.width = (game.i / total * 100) + "%";
    $("#progress").setAttribute("aria-valuenow", String(game.i));
    var t = TOPIC_MAP[cq.src.topic];
    $("#qTopic").textContent = t ? t.short : "";
    $("#qTopic").title = t ? t.name : "";
    $("#qText").textContent = cq.src.q;
    var again = $("#againChip");
    if (again) again.hidden = !cq.again;
    $("#explain").hidden = true;
    $("#nextBtn").hidden = true;
    $("#nextBtn").classList.remove("is-auto");
    clearTimeout(autoNext);
    setConf("sure");
    $("#conf").hidden = game.mode !== "learn";
    var hint = qHintFor(cq.src.q), hb = $("#qHint");
    hb.hidden = !hint || (game.mode !== "learn" && game.mode !== "practice");
    hb.open = false;
    if (hint) { $("#qHintType").textContent = hint.t; $("#qHintText").textContent = hint.d; }
    var th = $("#trapHint");
    th.hidden = game.mode !== "trap";
    if (game.mode === "trap") th.innerHTML = icon("scan", "i-sm") + "<span>" + (cq.trap && cq.trap.all ? "Câu dạng “Cả…”: kiểm tra từng phương án trước khi chọn" : "Hai phương án gần như giống nhau. Soi kỹ từng chữ!") + "</span>";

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

  function setConf(c) {
    if (game) game.conf = c;
    $$("#conf button").forEach(function (b) {
      var on = b.getAttribute("data-conf") === c;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-checked", String(on));
    });
  }
  $$("#conf button").forEach(function (b) {
    b.addEventListener("click", function () { if (game && !game.locked) { setConf(b.getAttribute("data-conf")); beep("tick"); } });
  });
  var autoNext = 0;
  function cancelAuto() { if (autoNext) { clearTimeout(autoNext); autoNext = 0; $("#nextBtn").classList.remove("is-auto"); } }
  on("#quizBody", "pointerdown", function (e) { if (!e.target.closest("#nextBtn")) cancelAuto(); });
  on("#quizBody", "touchmove", cancelAuto, { passive: true });
  on("#quizBody", "wheel", cancelAuto, { passive: true });

  on("#options", "click", function (e) {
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
    cq.conf = game.mode === "learn" && picked >= 0 ? game.conf : null;
    var hadStreak = game.streak;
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
      buzz(15);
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

    // Spaced repetition record (timeouts count as wrong; skips are not recorded).
    var wasWrong = picked !== -2 && inWrongBook(cq.src.id);
    var secs = Math.max(1, Math.min(120, Math.round((Date.now() - (game.shownAt || Date.now())) / 1000)));
    cq.slow = cq.correct && !game.cfg.timer && secs > slowLimit(cq);
    var mrec = picked === -2 ? null : recordMastery(cq.src.id, cq.correct, cq.conf, cq.slow);
    if (picked !== -2) {
      if (game.mode !== "trap" && !cq.again) logAnswer(cq.src.id, cq.correct, picked >= 0 && cq.order ? cq.order[picked] : -1);
      var dpts = 1 + (cq.correct ? 2 : 0) + (cq.correct && cq.conf !== "guess" && mrec && mrec.b === MASTERED_BOX ? 5 : 0);
      var up = earnDuty(dpts, secs, game.streak);
      game.duty = (game.duty || 0) + dpts;
      if (up) { game.rankUp = up; setTimeout(function () { toast("Thăng cấp " + up.name + "!"); }, 400); }
    }
    cq.wb = null;
    if (picked !== -2) {
      if (cq.correct && wasWrong && !inWrongBook(cq.src.id)) { game.cleared = (game.cleared || 0) + 1; cq.wb = { cleared: true, left: wrongList().length }; }
      else if (cq.correct && wasWrong) cq.wb = { lucky: true };
      else if (!cq.correct && !wasWrong) cq.wb = { added: true };
    }
    var maxTries = game.mode === "learn" ? 2 : game.mode === "trap" ? 1 : 0;
    if (!cq.correct && (cq.tries || 0) < maxTries) {
      var redo = prepareQuestion(cq.src, true, game.mode);
      redo.again = true; redo.tries = (cq.tries || 0) + 1;
      game.qs.splice(Math.min(game.i + (cq.conf === "sure" ? 2 : game.mode === "trap" ? 3 : 4), game.qs.length), 0, redo);
    }
    if (!cq.correct && !shielded && hadStreak >= 3) extinguish(hadStreak);
    if (shielded && game.streak >= 2) { renderHud(); freezeStreak(game.streak); }

    // Paint options
    $$("#options .opt").forEach(function (b) {
      var i = +b.getAttribute("data-i");
      b.disabled = true;
      if (i === cq.answer) b.classList.add("is-correct");
      else if (i === picked) { b.classList.add("is-wrong"); b.querySelector("use").setAttribute("href", "#i-x"); }
      else b.classList.add("is-dim");
    });

    $("#options").classList.toggle("no-clamp", /^(cả|tất cả)/i.test(cq.options[cq.answer]));
    if (cq.correct) celebrate($('#options .opt[data-i="' + cq.answer + '"]'));
    else flashBad();
    renderHud();
    if (gained) floatPoints("+" + fmt(gained));
    saveRun();
    if (cq.correct && STREAK_WORDS[game.streak]) { beep("power"); buzz([20, 30, 20]); }

    var ex = $("#explain");
    ex.innerHTML = feedbackHtml(cq, picked, gained, shielded, mrec);
    ex.hidden = false;

    var over = game.cfg.lives && game.lives <= 0;
    var last = game.i >= game.qs.length - 1;
    last = game.i >= game.qs.length - 1;
    $("#nextLabel").textContent = over || last ? "Xem kết quả" : "Câu tiếp theo";
    // Soi bẫy keeps a fast pace: a right answer moves on by itself unless the player touches the screen.
    if (game.mode === "trap" && cq.correct && !over && !last) {
      var nb = $("#nextBtn");
      nb.classList.remove("is-auto"); void nb.offsetWidth; nb.classList.add("is-auto");
      autoNext = setTimeout(function () { autoNext = 0; nb.classList.remove("is-auto"); next(); }, 1800);
    }
    $("#nextBtn").hidden = false;
    renderHud();
    renderPowerups();
    // Bring feedback into view on small screens without jumping.
    setTimeout(function () {
      try { ex.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (e) { /* ignore */ }
    }, 60);
  }

  /* ------------------------------------------------------------------
   * Answer feedback: what was picked, the right answer, the exact words that differ.
   * ------------------------------------------------------------------ */
  function tokens(s) { return String(s).split(/\s+/).filter(Boolean); }
  function normTok(t) { return t.toLowerCase().replace(/[.,;:!?“”"'()…\-–]/g, ""); }
  // Longest common subsequence over words: marks words of each option that the other lacks.
  function wordDiff(a, b) {
    var A = tokens(a), B = tokens(b), na = A.map(normTok), nb = B.map(normTok);
    var n = A.length, m = B.length;
    if (!n || !m || n * m > 40000) return null;
    var L = [];
    for (var i = 0; i <= n; i++) { L.push(new Array(m + 1).fill(0)); }
    for (i = n - 1; i >= 0; i--) for (var k = m - 1; k >= 0; k--)
      L[i][k] = na[i] === nb[k] ? L[i + 1][k + 1] + 1 : Math.max(L[i + 1][k], L[i][k + 1]);
    var keepA = new Array(n).fill(false), keepB = new Array(m).fill(false);
    i = 0; k = 0;
    while (i < n && k < m) {
      if (na[i] === nb[k]) { keepA[i] = keepB[k] = true; i++; k++; }
      else if (L[i + 1][k] >= L[i][k + 1]) i++; else k++;
    }
    var common = L[0][0];
    return { A: A, B: B, keepA: keepA, keepB: keepB, ratio: common / Math.max(n, m) };
  }
  function markup(words, keep, tag) {
    var out = "", open = false;
    words.forEach(function (w, i) {
      if (!keep[i] && normTok(w)) { if (!open) { out += (out ? " " : "") + "<" + tag + ">"; open = true; } else out += " "; out += esc(w); }
      else { if (open) { out += "</" + tag + ">"; open = false; } out += (out ? " " : "") + esc(w); }
    });
    return out + (open ? "</" + tag + ">" : "");
  }
  // Explanations name options by their original letters; rename them to the letters shown after shuffling.
  function relabel(text, cq) {
    var s = esc(text);
    if (!cq.order) return s;
    var n = cq.options.length;
    return s.replace(/(^|[^A-Za-zÀ-ỹ])([A-F])(?=$|[^A-Za-zÀ-ỹ])/g, function (all, pre, L) {
      var orig = LETTERS.indexOf(L), shown = orig >= 0 && orig < n ? cq.order.indexOf(orig) : -1;
      if (shown < 0) return all;
      return pre + LETTERS[shown];
    });
  }
  // Why a shown option is wrong, from the explanation keyed by original letters.
  function whyNot(cq, shownIdx) {
    var orig = cq.order ? cq.order[shownIdx] : shownIdx;
    var t = cq.src.xs && cq.src.xs[LETTERS[orig]];
    return typeof t === "string" ? t : "";
  }
  function othersHtml(cq, skip) {
    var rows = cq.options.map(function (_, i) { return i; }).filter(function (i) { return i !== cq.answer && i !== skip && whyNot(cq, i); });
    if (!rows.length) return "";
    return '<details class="fb-others"><summary>' + icon("chevron-down", "i-xs") + (skip >= 0 ? "Còn các phương án khác thì sao?" : "Các phương án khác sai ở đâu?") + "</summary><ul>" +
      rows.map(function (i) { return '<li><b>' + LETTERS[i] + "</b><span>" + relabel(whyNot(cq, i), cq) + "</span></li>"; }).join("") + "</ul></details>";
  }
  function feedbackHtml(cq, picked, gained, shielded, mrec) {
    var right = cq.options[cq.answer];
    var html;
    var two = game.mode === "trap" && cq.trap && !cq.trap.all;
    if (cq.correct && cq.conf === "guess") {
      html = '<div class="fb-banner fb-ok fb-guess">' + icon("check-circle") + "<div><strong>Đúng, nhưng là đoán</strong><span>Chưa tính là thuộc, câu này sẽ được hỏi lại sớm</span></div>" +
        (gained ? '<span class="fb-pts">+' + fmt(gained) + "</span>" : "") + "</div>";
    } else if (cq.correct && STREAK_WORDS[game.streak] && fxLevel() !== "off") {
      html = '<div class="fb-banner fb-ok fb-streak t' + tierOf(game.streak) + '">' + mascot(game.streak >= 5 ? "fire" : "hello", "fb-mascot") +
        "<div><strong>" + STREAK_WORDS[game.streak] + "</strong><span>Chuỗi " + game.streak + " câu đúng liên tiếp</span></div>" +
        (gained ? '<span class="fb-pts">+' + fmt(gained) + "</span>" : "") + "</div>";
    } else if (cq.correct) {
      html = '<div class="fb-banner fb-ok">' + icon("check-circle") + "<div><strong>" + (two ? "Tinh mắt!" : "Chính xác!") + "</strong><span>" +
        (game.streak >= 2 ? "Chuỗi " + game.streak + " câu đúng liên tiếp" : two ? "Bạn đã không mắc bẫy" : "Bạn đã chọn đúng đáp án " + LETTERS[cq.answer]) + "</span></div>" +
        (gained ? '<span class="fb-pts">+' + fmt(gained) + "</span>" : "") + "</div>";
    } else if (picked === -2) {
      html = '<div class="fb-banner">' + icon("skip") + "<div><strong>Đã bỏ qua</strong><span>Đáp án đúng là " + LETTERS[cq.answer] + "</span></div></div>";
    } else if (picked === -1) {
      html = '<div class="fb-banner fb-bad">' + icon("clock") + "<div><strong>Hết giờ!</strong><span>" + (shielded ? "Khiên đã bảo vệ bạn. " : "") + "Đáp án đúng là " + LETTERS[cq.answer] + "</span></div></div>";
    } else if (cq.conf === "sure") {
      html = '<div class="fb-banner fb-bad fb-trap">' + icon("alert") + "<div><strong>" + (two ? "Dính bẫy!" : "Bẫy nguy hiểm!") + "</strong><span>Bạn chắc chắn nhưng chọn sai. Câu này được đánh dấu và hỏi lại sớm</span></div></div>";
    } else {
      html = '<div class="fb-banner fb-bad">' + icon("x-circle") + "<div><strong>" + (two ? "Dính bẫy!" : "Chưa đúng") + "</strong><span>Bạn chọn " + LETTERS[picked] + ", đáp án đúng là " + LETTERS[cq.answer] + (shielded ? ". Khiên đã bảo vệ bạn" : "") + "</span></div></div>";
    }

    if (two) {
      var trapText = cq.src.options[cq.trap.i], dd = wordDiff(trapText, right);
      var hasDiff = dd && dd.keepB.some(function (x) { return !x; });
      html += '<div class="fb-block fb-cmp"><div class="fb-label">' + icon("scan", "i-sm") + "Soi chỗ khác nhau</div>" +
        '<div class="cmp-row cmp-ok"><span class="cmp-tag">' + icon("check", "i-xs") + "Đúng</span><div>" + (hasDiff ? markup(dd.B, dd.keepB, "mark") : esc(right)) + "</div></div>" +
        '<div class="cmp-row cmp-bad"><span class="cmp-tag">' + icon("x", "i-xs") + "Bẫy</span><div>" + (hasDiff ? markup(dd.A, dd.keepA, "del") : esc(trapText)) + "</div></div></div>";
      var noL = /(^|[^A-Za-zÀ-ỹ])[A-F](?=$|[^A-Za-zÀ-ỹ])/;
      var trapWhy = cq.src.xs && cq.src.xs[LETTERS[cq.trap.i]];
      if (trapWhy && !noL.test(trapWhy)) html += '<div class="fb-block fb-tip"><div class="fb-label">' + icon("alert", "i-sm") + "Vì sao là bẫy</div>" + esc(trapWhy) + "</div>";
      var key = cq.src.key && !noL.test(cq.src.key) ? cq.src.key : "";
      if (key) html += '<div class="fb-block fb-tip"><div class="fb-label">' + icon("lightbulb", "i-sm") + "Ghi nhớ</div>" + esc(key) + "</div>";
      if (cq.wb && cq.wb.cleared) html += '<div class="fb-wb is-cleared">' + icon(cq.wb.left ? "notebook" : "trophy", "i-sm") + "<span><strong>" + (cq.wb.left ? "Đã gỡ khỏi Sổ câu sai" : "Tuyệt vời! Sổ câu sai đã trống") + "</strong>" + (cq.wb.left ? "Còn " + cq.wb.left + " câu cần ôn lại" : "Bạn đã sửa hết mọi câu từng làm sai") + "</span></div>";
      return html;
    }

    if (!cq.correct) {
      var d = picked >= 0 ? wordDiff(cq.options[picked], right) : null;
      var useDiff = d && d.ratio >= 0.35 && d.keepB.some(function (x) { return !x; });
      if (picked >= 0) {
        html += '<div class="fb-block fb-wrong"><div class="fb-label">' + icon("x", "i-sm") + "Bạn chọn " + LETTERS[picked] + "</div>" +
          (useDiff ? markup(d.A, d.keepA, "del") : esc(cq.options[picked])) +
          (whyNot(cq, picked) ? '<div class="fb-whynot"><strong>Vì sao chưa đúng:</strong> ' + relabel(whyNot(cq, picked), cq) + "</div>" : "") + "</div>";
      }
      html += '<div class="fb-block fb-right"><div class="fb-label">' + icon("check", "i-sm") + "Đáp án đúng " + LETTERS[cq.answer] + "</div>" +
        (useDiff ? markup(d.B, d.keepB, "mark") : esc(right)) +
        (useDiff ? '<div class="fb-small">Phần tô xanh là chỗ khác so với phương án bạn chọn, phần gạch đỏ là chỗ sai hoặc thừa.</div>' : "") + "</div>";
    }

    html += crowdHtml(cq, picked);
    if (cq.src.why || cq.src.key) {
      html += '<div class="fb-block fb-tip"><div class="fb-label">' + icon("lightbulb", "i-sm") + "Vì sao " + LETTERS[cq.answer] + " đúng</div>" + relabel(cq.src.why, cq) +
        (cq.src.key ? '<div class="fb-key-row">' + icon("bookmark", "i-xs") + "<span>" + relabel(cq.src.key, cq) + "</span></div>" : "") +
        othersHtml(cq, cq.correct ? -1 : picked) + "</div>";
    } else if (/^(cả \d|tất cả)/i.test(right) && !/sai/i.test(right) && cq.options.length > 2) {
      var others = cq.options.map(function (_, i) { return LETTERS[i]; }).filter(function (_, i) { return i !== cq.answer && !/^(cả|tất cả)\b/i.test(cq.options[i]); });
      html += '<div class="fb-block fb-tip"><div class="fb-label">' + icon("lightbulb", "i-sm") + "Mẹo nhớ</div>Các phương án " + others.join(", ") +
        " đều là nội dung đúng, nên đáp án là “" + esc(right) + "”.</div>";
    }
    if (cq.src.note) html += '<div class="fb-block fb-tip"><div class="fb-label">' + icon("info", "i-sm") + "Ghi chú</div>" + relabel(cq.src.note, cq) + "</div>";

    if (cq.wb && cq.wb.cleared) {
      html += '<div class="fb-wb is-cleared">' + icon(cq.wb.left ? "notebook" : "trophy", "i-sm") + "<span><strong>" +
        (cq.wb.left ? "Đã gỡ khỏi Sổ câu sai" : "Tuyệt vời! Sổ câu sai đã trống") + "</strong>" +
        (cq.wb.left ? "Còn " + cq.wb.left + " câu cần ôn lại" : "Bạn đã sửa hết mọi câu từng làm sai") + "</span></div>";
    } else if (cq.wb && cq.wb.lucky) {
      html += '<div class="fb-wb">' + icon("notebook", "i-sm") + "<span><strong>Vẫn giữ trong Sổ câu sai</strong>Đoán trúng chưa được tính. Chọn “Chắc chắn” và trả lời đúng để gỡ câu này</span></div>";
    } else if (cq.wb && cq.wb.added) {
      html += '<div class="fb-wb">' + icon("notebook", "i-sm") + "<span><strong>Đã ghi vào Sổ câu sai</strong>Làm lại đúng một lần là câu này được gỡ khỏi sổ</span></div>";
    }
    if (mrec && game.mode === "learn") {
      html += '<div class="fb-small">Mức nhớ' + dots(mrec.b) + " · " + (cq.correct ? (cq.conf === "guess" ? "đoán trúng, ôn lại sau 10 phút" : (cq.slow ? "nghĩ hơi lâu, cần trả lời nhanh hơn mới tính là thuộc · " : "") + reviewText(mrec)) : "câu này sẽ được hỏi lại sau vài câu") + "</div>";
    }
    return html;
  }

  function celebrate(btn) {
    if (!btn) return;
    if (fxLevel() === "off") return;
    btn.classList.remove("fx"); void btn.offsetWidth; btn.classList.add("fx");
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var colors = ["#22c55e", "#facc15", "#3b82f6", "#f97316", "#10b981"];
    var b = document.createElement("span");
    b.className = "burst";
    for (var i = 0; i < 14; i++) {
      var a = (Math.PI * 2 * i) / 14 + Math.random() * 0.4, r = 60 + Math.random() * 70;
      var p = document.createElement("i");
      p.style.setProperty("--x", Math.round(Math.cos(a) * r * 1.6) + "px");
      p.style.setProperty("--y", Math.round(Math.sin(a) * r * 0.7) + "px");
      p.style.setProperty("--r", Math.round(Math.random() * 360) + "deg");
      p.style.setProperty("--c", colors[i % colors.length]);
      b.appendChild(p);
    }
    btn.appendChild(b);
    setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 900);
  }
  function flashBad() {
    var s = $('[data-screen="quiz"]');
    s.classList.remove("hit-bad"); void s.offsetWidth; s.classList.add("hit-bad");
  }
  // Animated flame art per streak tier: 1 small orange, 2 fierce orange, 3 blue.
  function flameImg(tier) {
    if (fxLevel() === "off") return icon("flame");
    return '<img src="assets/fire-' + (tier || 1) + '.webp" alt="" decoding="async" draggable="false">';
  }
  // Warm the image cache so the first streak shows instantly.
  [1, 2, 3].forEach(function (t) { var im = new Image(); im.src = "assets/fire-" + t + ".webp"; });
  function mascot(pose, cls) {
    return '<img class="mascot ' + (cls || "") + '" src="assets/mascot-' + pose + '.webp" alt="" width="240" height="240" decoding="async" draggable="false">';
  }
  function tierOf(n) { return n >= 10 ? 3 : n >= 5 ? 2 : 1; }
  var STREAK_WORDS = { 3: "Khởi động!", 5: "Đang nóng!", 10: "Bùng cháy!", 15: "Không thể cản!", 20: "Huyền thoại!", 30: "Huyền thoại!" };
  // A broken streak of 3+ puffs out in the HUD.
  function extinguish(n) {
    var c = $("#hudCombo");
    c.hidden = false;
    c.classList.remove("is-out"); void c.offsetWidth; c.classList.add("is-out");
    $("#comboVal").textContent = "x" + n;
    setTimeout(function () { c.classList.remove("is-out"); if (!game || game.streak < 2) c.hidden = true; if (game) renderHud(); }, 900);
  }
  // 3. Shield saves the streak: the flame freezes over instead of going out.
  function freezeStreak(n) {
    var c = $("#hudCombo");
    c.classList.remove("is-frozen"); void c.offsetWidth; c.classList.add("is-frozen");
    clearTimeout(freezeStreak.t);
    freezeStreak.t = setTimeout(function () { c.classList.remove("is-frozen"); }, 1800);
  }

  function floatPoints(text) {
    var f = $("#floatPoints");
    f.textContent = text;
    // Sit just right of the last visible HUD chip (score, streak flame, lives) so it never covers them.
    var scrRect = $('[data-screen="quiz"]').getBoundingClientRect(), right = 0, top = 0;
    $$(".hud > .hud-item").forEach(function (el) {
      if (el.hidden) return;
      var r = el.getBoundingClientRect();
      if (r.width && r.right > right) { right = r.right; top = r.top + r.height / 2; }
    });
    if (right) {
      var left = right - scrRect.left + 8, y = top - scrRect.top;
      f.style.left = Math.round(left) + "px"; f.style.top = Math.round(y) + "px";
      // Narrow screens: no room after the chips, so tuck it under the right edge of the HUD row instead.
      var w = f.offsetWidth, limit = scrRect.width - 6, tm = $("#timer");
      if (tm && !tm.hidden) limit = Math.min(limit, tm.getBoundingClientRect().left - scrRect.left - 6);
      if (left + w > limit) { f.style.left = Math.round(Math.max(6, limit - w)) + "px"; f.style.top = Math.round(y + 26) + "px"; }
    }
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
  on("#nextBtn", "click", next);

  /* Power-ups */
  on("#powerups", "click", function (e) {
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
    ex.innerHTML = feedbackHtml(cq, -2, 0, false, null);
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
    if (canSave(game)) {
      var at = Math.min((game.locked ? game.i + 1 : game.i) + 1, game.qs.length);
      openModal({
        icon: "rotate", tone: "green", title: "Tạm dừng bài làm?",
        body: "<p>Tiến độ được lưu tới câu " + at + "/" + game.qs.length + ". Lần sau bấm <strong>Làm tiếp</strong> ở trang chủ để học tiếp đúng chỗ này.</p>",
        actions: [
          { label: "Tiếp tục làm bài", cls: "btn-primary", onClick: resume },
          { label: "Lưu và thoát", cls: "btn-ghost", onClick: function () { saveRun(); clearLive(); game = null; show("home"); } }
        ],
        onDismiss: resume
      });
      return;
    }
    openModal({
      icon: "alert", tone: "red", title: "Dừng bài làm?",
      body: "<p>Tiến độ lượt này sẽ không được lưu" + (game.ranked ? " và không lên bảng xếp hạng" : "") + ".</p>",
      actions: [
        { label: "Tiếp tục làm bài", cls: "btn-primary", onClick: resume },
        { label: "Thoát", cls: "btn-ghost", onClick: function () { clearLive(); game = null; show("home"); } }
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
  on("#quitBtn", "click", confirmQuit);
  on("#reportBtn", "click", function () {
    if (!game) return;
    var cq = game.qs[game.i];
    var wasRunning = !!timerId && !game.locked;
    var left = wasRunning ? remaining() : 0;
    if (wasRunning) stopTimer();
    openReport(cq.src, function () {
      if (game && !game.locked && wasRunning) { game.deadline = Date.now() + left; stopTimer(); timerId = setInterval(tick, 100); }
    });
  });

  /* ------------------------------------------------------------------
   * Finish & results
   * ------------------------------------------------------------------ */
  function finish() {
    stopTimer();
    if (canSave(game)) clearRun();
    clearLive();
    game.finished = true;
    var answered = game.qs.filter(function (q) { return q.picked !== null; });
    var correct = answered.filter(function (q) { return q.correct; }).length;
    var total = game.mode === "survival" ? answered.length : game.qs.length;
    // Learn and trap re-ask missed questions; score the result on first attempts so 20 questions read as 20.
    var firsts = game.qs.filter(function (q) { return !q.again; });
    var redos = game.qs.filter(function (q) { return q.again && q.picked !== null; });
    var firstTry = firsts.length < game.qs.length;
    if (firstTry) {
      correct = firsts.filter(function (q) { return q.correct; }).length;
      total = firsts.length;
    }
    var acc = total ? Math.round(correct / total * 100) : 0;

    var st = getStats();
    st.answered += answered.filter(function (q) { return !q.skipped; }).length;
    st.correct += correct;
    st.games += 1;
    Store.set(KEYS.stats, st);

    var rank = 0;
    var isBest = false;
    if (game.ranked && player) {
      var entry = {
        pid: player.id, name: player.name, score: game.score, correct: correct, total: total,
        streak: game.bestStreak, ts: Date.now(), dur: Math.round((Date.now() - game.startedAt) / 1000)
      };
      var r = addToBoard(game.mode, entry);
      rank = r.rank; isBest = r.isBest;
      submitOnline(game.mode, entry);
    }

    var dEl = $("#resultDuty");
    if (game.duty) {
      var dr = rankOf(getDuty().xp);
      var dxp = getDuty().xp, dpct = dr.next ? Math.min(100, Math.max(3, (dxp - dr.min) / (dr.next[0] - dr.min) * 100)) : 100;
      dEl.classList.toggle("is-up", !!game.rankUp);
      dEl.innerHTML = '<span class="rd-badge">' + insignia(dr.i) + "</span>" +
        '<span class="rd-body"><span class="rd-top"><b>+' + fmt(game.duty) + '</b> điểm chăm chỉ<span class="rd-rank">' + (game.rankUp ? "Thăng cấp!" : dr.name) + "</span></span>" +
        '<span class="duty-bar"><i style="width:' + dpct.toFixed(1) + '%"></i></span>' +
        '<span class="rd-sub">' + (game.rankUp ? "Chúc mừng, bạn đã lên <strong>" + dr.name + "</strong>" : dr.next ? "Còn <strong>" + fmt(dr.next[0] - dxp) + "</strong> điểm lên " + dr.next[1] : "Cấp bậc cao nhất") + "</span></span>";
      dEl.hidden = false;
    } else dEl.hidden = true;
    flushDuty();

    lastResult = { entry: entry || null, mode: game.mode, qs: game.qs, score: game.score, correct: correct, total: total, acc: acc, rank: rank, opts: game.opts, pool: null };

    $("#resultMode").textContent = game.cfg.label + ((game.mode === "practice" || game.mode === "learn" || game.mode === "trap") && game.opts.topic && TOPIC_MAP[game.opts.topic] ? " · " + TOPIC_MAP[game.opts.topic].short : "");
    var title, badge = "trophy", low = false;
    if (game.mode === "survival" && game.lives <= 0) { title = "Hết mạng!"; badge = "heart"; low = acc < 50; }
    else if (acc >= 90) title = "Xuất sắc!";
    else if (acc >= 75) title = "Rất tốt!";
    else if (acc >= 50) { title = "Khá ổn!"; badge = "medal"; }
    else { title = "Cố gắng thêm nhé!"; badge = "book"; low = true; }
    $("#resultTitle").textContent = title;
    var pose = low ? "sad" : acc >= 90 ? "trophy" : game.mode === "trap" ? "scan" : game.mode === "learn" ? "study" : game.bestStreak >= 5 ? "fire" : "hello";
    $("#resultBadge").innerHTML = mascot(pose);
    $("#resultBadge").classList.toggle("is-low", low);
    $("#resultScore").textContent = fmt(game.score);
    $("#rCorrect").textContent = correct + "/" + total;
    $("#rCorrectLbl").textContent = firstTry ? "Đúng lần đầu" : "Câu đúng";
    var rd = $("#resultRedo");
    rd.hidden = !redos.length;
    if (redos.length) {
      var fixedN = redos.filter(function (q) { return q.correct; }).length;
      rd.innerHTML = icon("rotate", "i-sm") + "<span>" + total + " câu, cộng " + redos.length + " lượt hỏi lại câu đã sai · làm lại đúng " + fixedN + "/" + redos.length + "</span>";
    }
    $("#rAcc").textContent = acc + "%";
    $("#rStreak").textContent = game.bestStreak;

    var rk = $("#resultRank");
    if (SAVE_MODES[game.mode] && !game.opts.fromWrong) {
      var after = masterySummary(topicPool(game.opts.topic || "all"));
      var gainedM = Math.max(0, after.mastered - game.masteredBefore);
      rk.hidden = false;
      rk.innerHTML = icon("lightbulb", "i-sm") + "<span>Đã thuộc " + after.mastered + "/" + after.total + (gainedM ? " (+" + gainedM + ")" : "") + (after.learning ? " · đang nhớ " + after.learning : "") + "</span>";
    } else if (rank) {
      rk.hidden = false;
      rk.innerHTML = icon("trophy", "i-sm") + (isBest ? "Kỷ lục mới · " : "") + "Hạng " + rank + " trên bảng " + game.cfg.label;
    } else if (game.ranked) {
      rk.hidden = false;
      rk.innerHTML = icon("info", "i-sm") + "Chưa vào top " + LB_MAX;
    } else rk.hidden = true;

    var wbEl = $("#resultWb"), cleared = game.cleared || 0, wbLeft = wrongList().length, wbAll = false;
    if (game.opts.fromWrong && !wbLeft) {
      wbAll = true;
      $("#resultTitle").textContent = "Sổ câu sai đã sạch!";
      $("#resultBadge").innerHTML = mascot("trophy");
      $("#resultBadge").classList.remove("is-low");
      wbEl.innerHTML = icon("check-circle", "i-sm") + "Chúc mừng! Bạn đã sửa hết " + cleared + " câu từng làm sai";
    } else if (cleared) {
      wbEl.innerHTML = icon("notebook", "i-sm") + "Đã gỡ " + cleared + " câu khỏi Sổ câu sai · còn " + wbLeft + " câu";
    } else if (game.opts.fromWrong) {
      wbEl.innerHTML = icon("notebook", "i-sm") + "Sổ câu sai còn " + wbLeft + " câu, làm lại để gỡ dần nhé";
    }
    wbEl.hidden = !(wbAll || cleared || game.opts.fromWrong);
    wbEl.classList.toggle("is-done", !!(wbAll || cleared));
    lastResult.wbAll = wbAll;
    $("#againBtn span").textContent = wbAll ? "Mở Sổ câu sai" : "Chơi lại";

    $("#resultLbBtn").hidden = !game.ranked;
    $("#reviewBtn").parentElement.style.gridTemplateColumns = game.ranked ? "" : "1fr";
    var wrongCount = game.qs.filter(function (q) { return q.picked !== null && !q.correct; }).length;
    reviewFilter = wrongCount ? "wrong" : "all";

    show("result");
    maybeDone();
    beep("end");
    if (wbAll || acc >= 90) setTimeout(function () { celebrate($("#resultBadge")); }, 350);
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

  on("#againBtn", "click", function () {
    if (!lastResult) return show("home");
    if (lastResult.opts.fromWrong) return startWrongQuiz();
    if (lastResult.mode === "trap") return startTrap(lastResult.opts.topic || "all", lastResult.opts.trapCount);
    if (lastResult.mode === "learn") return startLearn(lastResult.opts.topic || "all", lastResult.opts.learnCount);
    if (lastResult.mode === "practice") {
      var pool = lastResult.opts.topic && lastResult.opts.topic !== "all" ? BANK.filter(function (q) { return q.topic === lastResult.opts.topic; }) : BANK;
      startGame("practice", pool, lastResult.opts);
    } else startGame(lastResult.mode, BANK);
  });
  on("#resultLbBtn", "click", function () { openLeaderboard(lastResult ? lastResult.mode : "exam", "result"); });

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
      if (!q.correct && q.picked >= 0 && whyNot(q, q.picked)) html += '<p class="rv-why rv-whynot"><strong>' + LETTERS[q.picked] + " chưa đúng vì:</strong> " + relabel(whyNot(q, q.picked), q) + "</p>";
      if (q.src.why) html += '<p class="rv-why">' + relabel(q.src.why, q) + "</p>";
      if (q.src.key) html += '<span class="rv-key">' + relabel(q.src.key, q) + "</span>";
      if (q.src.note) html += '<p class="rv-ex">' + relabel(q.src.note, q) + "</p>";
      return html + "</article>";
    }).join("");
  }
  on("#reviewBtn", "click", function () { renderReview(); show("review"); });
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
    function dutyBoard(period) {
      var q = period === "week" ? "&wk=eq." + vnWeek() + "&order=wxp.desc,updated_at.asc" : "&order=xp.desc,updated_at.asc";
      return req("/rest/v1/duty?select=pid,name,xp,wxp,days,day,answered,updated_at" + q + "&limit=" + LB_MAX).then(function (rows) {
        var list = (Array.isArray(rows) ? rows : []).filter(function (x) { return x && typeof x.xp === "number" && typeof x.name === "string"; });
        cache["duty-" + period] = { list: list, at: Date.now() };
        return list;
      });
    }
    function streakBoard() {
      return req("/rest/v1/duty?select=pid,name,xp,best_streak&best_streak=gt.0&order=best_streak.desc,streak_at.asc&limit=" + LB_MAX).then(function (rows) {
        var list = (Array.isArray(rows) ? rows : []).filter(function (x) { return x && typeof x.best_streak === "number" && typeof x.name === "string"; });
        cache.streak = { list: list, at: Date.now() };
        return list;
      });
    }
    function qstats() {
      return req("/rest/v1/qstat?select=qid,n,ok,picks&limit=3000").then(function (rows) { return Array.isArray(rows) ? rows : []; });
    }
    function logAnswers(e) {
      return req("/rest/v1/rpc/log_answers", { method: "POST", body: JSON.stringify(e) });
    }
    function setStreak(e) {
      return req("/rest/v1/rpc/set_streak", { method: "POST", body: JSON.stringify(e) }).then(function (r) { delete cache.streak; return r || {}; });
    }
    function addXp(e) {
      return req("/rest/v1/rpc/add_xp", { method: "POST", body: JSON.stringify(e) }).then(function (r) { delete cache["duty-week"]; delete cache["duty-all"]; return r || {}; });
    }
    function report(r) {
      if (!enabled) return Promise.reject(new Error("offline"));
      return req("/rest/v1/rpc/submit_report", { method: "POST", body: JSON.stringify(r) });
    }
    return { enabled: enabled, board: board, dutyBoard: dutyBoard, streakBoard: streakBoard, setStreak: setStreak, qstats: qstats, logAnswers: logAnswers, addXp: addXp, submit: submit, flush: flush, report: report, cached: function (m) { return cache[m]; } };
  })();

  var dutyBusy = false, dutyNext = 0, streakBusy = false, streakOff = false;
  // The record goes up after the points, because the server checks it against the answers it has seen.
  function syncStreak() {
    if (!Online.enabled || !player || streakBusy || streakOff) return;
    var d = getDuty(), bs = d.bs || 0;
    if (bs <= (d.bsSent || 0) || (d.pend && d.pend.n)) return;
    streakBusy = true;
    Online.setStreak({ p_pid: player.id, p_streak: Math.min(bs, 2000) }).then(function () {
      streakBusy = false;
      var cur = getDuty(); cur.bsSent = Math.max(cur.bsSent || 0, bs); Store.set(KEYS.duty, cur);
    }, function (err) {
      streakBusy = false;
      // Not set up on the server yet: stop trying until the next visit.
      if (!err || err.status === 404) { streakOff = true; return; }
      if (err.status === 400 && /bad|implausible/i.test(err.message || "")) { var cur = getDuty(); cur.bsSent = Math.max(cur.bsSent || 0, bs); Store.set(KEYS.duty, cur); }
      else streakOff = true;
    });
  }
  function flushDuty() {
    if (!Online.enabled || !player || dutyBusy || Date.now() < dutyNext) return;
    var d = getDuty(), pd = d.pend;
    if (!pd || !pd.n) { syncStreak(); syncQlog(); return; }
    var sent = { xp: pd.xp, n: pd.n, dur: pd.dur };
    dutyBusy = true;
    Online.addXp({ p_pid: player.id, p_name: player.name, p_xp: sent.xp, p_answered: sent.n, p_dur: sent.dur }).then(function () {
      dutyBusy = false;
      var cur = getDuty();
      if (cur.pend) { cur.pend.xp -= sent.xp; cur.pend.n -= sent.n; cur.pend.dur -= sent.dur; if (cur.pend.n <= 0) cur.pend = null; }
      Store.set(KEYS.duty, cur);
      syncStreak();
      setTimeout(syncQlog, 5500);
    }, function (err) {
      dutyBusy = false;
      dutyNext = Date.now() + 15000;
      // Rejected as invalid: drop it so it does not block later points. Anything else is retried later.
      if (err && err.status === 400 && /bad|implausible/i.test(err.message || "")) { var cur = getDuty(); cur.pend = null; Store.set(KEYS.duty, cur); }
    });
  }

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
    lbTab = tab === "survival" || tab === "duty" || tab === "streak" ? tab : "exam";
    lbFrom = from || "home";
    renderLeaderboard();
    show("leaderboard");
  }
  on("#lbBack", "click", function () { show(lbFrom); });
  $$("#lbTabs button").forEach(function (b) {
    b.addEventListener("click", function () { lbTab = b.getAttribute("data-lb"); renderLeaderboard(); });
  });
  on("#lbClear", "click", function () {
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

  var lbPeriod = "week";
  $$("#lbPeriod button").forEach(function (b) {
    b.addEventListener("click", function () { lbPeriod = b.getAttribute("data-period"); renderLeaderboard(); });
  });
  function renderLeaderboard() {
    $$("#lbTabs button").forEach(function (b) { var on = b.getAttribute("data-lb") === lbTab; b.classList.toggle("is-active", on); b.setAttribute("aria-selected", on); });
    $("#lbPeriod").hidden = lbTab !== "duty";
    if (lbTab === "duty") { $("#lbScope").hidden = true; $("#lbClear").hidden = true; renderDuty(); return; }
    if (lbTab === "streak") { $("#lbScope").hidden = true; $("#lbClear").hidden = true; renderStreak(); return; }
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
        on("#lbRetry", "click", renderLeaderboard);
      });
      return;
    }
    var list = getBoard(lbTab);
    $("#lbClear").hidden = !list.length;
    drawBoard(list, false);
  }

  function renderDuty() {
    $$("#lbPeriod button").forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-period") === lbPeriod); });
    var seq = ++lbSeq, period = lbPeriod;
    if (!Online.enabled) { drawDuty(null, period); return; }
    flushDuty();
    var c = Online.cached("duty-" + period);
    if (c && Date.now() - c.at < 15000) { drawDuty(c.list, period); return; }
    $("#lbList").innerHTML = '<div class="lb-loading" aria-busy="true" aria-label="Đang tải"><div class="lb-skel"></div><div class="lb-skel"></div><div class="lb-skel"></div><div class="lb-skel"></div></div>';
    Online.dutyBoard(period).then(function (list) { if (seq === lbSeq) drawDuty(list, period); }, function () { if (seq === lbSeq) drawDuty(null, period); });
  }
  function renderStreak() {
    var seq = ++lbSeq;
    if (!Online.enabled) { drawStreak(null); return; }
    flushDuty();
    var c = Online.cached("streak");
    if (c && Date.now() - c.at < 15000) { drawStreak(c.list); return; }
    $("#lbList").innerHTML = '<div class="lb-loading" aria-busy="true" aria-label="Đang tải"><div class="lb-skel"></div><div class="lb-skel"></div><div class="lb-skel"></div><div class="lb-skel"></div></div>';
    Online.streakBoard().then(function (list) { if (seq === lbSeq) drawStreak(list); }, function (err) { if (seq === lbSeq) drawStreak(null, err && (err.status === 400 || err.status === 404)); });
  }
  function drawStreak(list, notReady) {
    var du = getDuty(), me = player && player.id, bs = du.bs || 0, myPos = 0;
    (list || []).forEach(function (x, i) { if (x.pid === me && !myPos) myPos = i + 1; });
    var head = '<div class="card streak-head"><span class="streak-flame">' + icon("flame") + '</span><span class="streak-head-txt"><span class="duty-kicker">Kỷ lục của bạn</span>' +
      "<strong><b>" + fmt(bs) + "</b> câu đúng liên tiếp</strong>" +
      "<small>" + (bs ? (du.bsAt ? "Lập ngày " + fmtDate(du.bsAt) : "Giữ chuỗi càng dài, thứ hạng càng cao") : "Trả lời đúng liên tiếp để lập kỷ lục") + "</small></span>" +
      (myPos ? '<span class="duty-pos"><b>#' + myPos + "</b>toàn bảng</span>" : "") + "</div>";
    var foot = '<p class="foot-note">Tính chuỗi đúng dài nhất ở mọi chế độ. Trả lời sai hoặc hết giờ thì chuỗi về 0, khiên chắn giữ được chuỗi. Mỗi người giữ kỷ lục cao nhất · Top ' + LB_MAX + ".</p>";
    var body;
    if (!list) {
      body = notReady
        ? '<div class="empty"><span class="mode-icon tone-gold">' + icon("clock") + "</span><h3>Bảng đang được chuẩn bị</h3><p>Kỷ lục của bạn vẫn được lưu trên máy và sẽ tự gửi lên khi bảng mở.</p></div>"
        : '<div class="empty"><span class="mode-icon tone-red">' + icon("alert") + "</span><h3>Chưa tải được bảng chung</h3><p>Kỷ lục vẫn được lưu trên máy và tự gửi lên khi có mạng.</p></div>";
    } else if (!list.length) {
      body = '<div class="empty"><span class="mode-icon tone-gold">' + icon("flame") + "</span><h3>Chưa có kỷ lục nào</h3><p>Trả lời đúng liên tiếp ở bất kỳ chế độ nào để ghi tên.</p></div>";
    } else {
      var top = list.slice(0, 3), order = [top[1], top[0], top[2]], pc = ["pod-2", "pod-1", "pod-3"], pr = [2, 1, 3];
      var podium = '<div class="podium">' + order.map(function (x, k) {
        if (!x) return "<div></div>";
        return '<div class="pod ' + pc[k] + (x.pid === me ? " is-me" : "") + '"><div class="pod-avatar">' + esc(initials(x.name)) + '<span class="pod-rank">' + pr[k] + '</span></div><div class="pod-name">' + esc(x.name) +
          '</div><div class="pod-score pod-streak">' + icon("flame", "i-xs") + fmt(x.best_streak) + '</div><div class="pod-base"></div></div>';
      }).join("") + "</div>";
      var rows = list.map(function (x, i) {
        var rk = rankOf(x.xp || 0);
        return '<div class="lb-row' + (x.pid === me ? " is-me" : "") + '"><span class="lb-pos">' + (i + 1) + '</span><span class="lb-info"><div class="lb-name">' + esc(x.name) + (x.pid === me ? ' <span class="tag">Bạn</span>' : "") +
          '</div><div class="lb-sub">' + rk.name + '</div></span><span class="lb-score lb-streak">' + icon("flame", "i-xs") + fmt(x.best_streak) + "</span></div>";
      }).join("");
      body = podium + '<div class="card lb-list">' + rows + "</div>";
    }
    $("#lbList").innerHTML = head + body + foot;
  }
  function rankLadder(xp) {
    var cur = rankOf(xp).i;
    return '<h3 class="section-title">Thang quân hàm</h3><div class="ladder" id="ladder">' + RANKS.map(function (r, i) {
      return '<div class="ladder-step' + (i === cur ? " is-cur" : i < cur ? " is-done" : "") + '">' + insignia(i) + "<strong>" + r[1] + "</strong><span>" + (r[0] ? fmt(r[0]) : "Bắt đầu") + "</span></div>";
    }).join("") + "</div>";
  }
  function drawDuty(list, period) {
    var du = getDuty(), me = player && player.id;
    var val = function (x) { return period === "week" ? x.wxp : x.xp; };
    var shown = (list || []).filter(function (x) { return val(x) > 0; });
    var myPos = 0;
    shown.forEach(function (x, i) { if (x.pid === me && !myPos) myPos = i + 1; });
    var badge = myPos ? '<span class="duty-pos"><b>#' + myPos + "</b>" + (period === "week" ? "tuần này" : "mọi lúc") + "</span>" : "";
    var head = '<div class="card duty-card is-static">' + dutyCardHtml(du, badge, "Bạn đang là") + "</div>";
    var rules = '<div class="duty-rules"><span><b>+1</b>mỗi câu trả lời</span><span><b>+2</b>khi trả lời đúng</span><span><b>+5</b>khi thuộc hẳn một câu</span></div>';
    var foot = rules + rankLadder(du.xp) + '<p class="foot-note">Điểm tính ở mọi chế độ, tối đa 3.000 điểm mỗi ngày. Bảng tuần tính lại từ thứ Hai.</p>';
    var body;
    if (!list) {
      body = '<div class="empty"><span class="mode-icon tone-red">' + icon("alert") + "</span><h3>Chưa tải được bảng chung</h3><p>Điểm chăm chỉ vẫn được lưu trên máy và tự gửi lên khi có mạng.</p></div>";
    } else if (!shown.length) {
      body = '<div class="empty"><span class="mode-icon tone-gold">' + icon("trophy") + "</span><h3>" + (period === "week" ? "Tuần này chưa có ai" : "Chưa có ai trên bảng") + "</h3><p>Làm bài ở bất kỳ chế độ nào để có tên trên bảng.</p></div>";
    } else {
      var top = shown.slice(0, 3), order = [top[1], top[0], top[2]], pc = ["pod-2", "pod-1", "pod-3"], pr = [2, 1, 3];
      var podium = '<div class="podium duty-podium">' + order.map(function (x, k) {
        if (!x) return "<div></div>";
        var rk = rankOf(x.xp);
        return '<div class="pod ' + pc[k] + (x.pid === me ? " is-me" : "") + '"><div class="pod-ins">' + insignia(rk.i) + '<span class="pod-rank">' + pr[k] + '</span></div><div class="pod-name">' + esc(x.name) +
          '</div><div class="pod-title">' + rk.name + '</div><div class="pod-score">' + fmt(val(x)) + '</div><div class="pod-base"></div></div>';
      }).join("") + "</div>";
      var rows = shown.map(function (x, i) {
        var rk = rankOf(x.xp), days = liveDays(x.days, x.day);
        return '<div class="lb-row duty-row' + (x.pid === me ? " is-me" : "") + '"><span class="lb-pos">' + (i + 1) + "</span>" + insignia(rk.i, "ins-row") +
          '<span class="lb-info"><div class="lb-name">' + esc(x.name) + (x.pid === me ? ' <span class="tag">Bạn</span>' : "") + '</div><div class="lb-sub">' + rk.name +
          (days > 1 ? ' · <span class="lb-hot">' + icon("flame", "i-xs") + days + " ngày</span>" : "") + " · " + fmt(x.answered) + ' câu</div></span><span class="lb-score">' + fmt(val(x)) + "</span></div>";
      }).join("");
      body = podium + '<div class="card lb-list">' + rows + "</div>";
    }
    $("#lbList").innerHTML = head + body + foot;
    var cur = $("#ladder .is-cur");
    if (cur) { var lad = $("#ladder"); lad.scrollLeft = Math.max(0, cur.offsetLeft - lad.clientWidth / 2 + cur.offsetWidth / 2); }
  }

  function drawBoard(list, online) {
    if (!list.length) {
      $("#lbList").innerHTML = '<div class="empty"><span class="mode-icon tone-gold">' + icon("trophy") + "</span><h3>Chưa có ai trên bảng</h3><p>Hoàn thành một lượt " + MODES[lbTab].label + " để ghi danh.</p>" +
        '<button type="button" class="btn btn-primary" id="lbPlay">' + icon("arrow-right") + "<span>Chơi " + MODES[lbTab].label + "</span></button></div>";
      on("#lbPlay", "click", function () { startGame(lbTab, BANK); });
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
   * Report a problem with a question
   * ------------------------------------------------------------------ */
  var REASONS = [["answer", "Đáp án sai"], ["typo", "Lỗi chính tả, sai chữ"], ["unclear", "Câu hỏi hoặc phương án khó hiểu"], ["other", "Lỗi khác"]];
  function openReport(src, after) {
    var body = '<p class="report-q">' + esc(src.q) + '</p><div class="report-reasons" role="radiogroup">' +
      REASONS.map(function (r, i) { return '<label><input type="radio" name="rp" value="' + r[0] + '"' + (i ? "" : " checked") + ">" + r[1] + "</label>"; }).join("") +
      '</div><textarea class="report-note" id="reportNote" maxlength="500" placeholder="Mô tả thêm (không bắt buộc), ví dụ: đáp án đúng phải là B"></textarea>';
    openModal({
      icon: "flag", tone: "gold", title: "Báo lỗi câu hỏi", body: body,
      actions: [
        { label: "Gửi báo lỗi", cls: "btn-primary", icon: "arrow-right", onClick: function () {
          var r = $('#modal input[name="rp"]:checked');
          var payload = { p_qid: src.id, p_reason: r ? r.value : "other", p_detail: normalizeName($("#reportNote").value).slice(0, 500),
            p_pid: player ? player.id : "panon000", p_name: player ? player.name : "", p_question: src.q.slice(0, 600) };
          sendReport(payload);
          if (after) after();
        } },
        { label: "Huỷ", cls: "btn-text", onClick: function () { if (after) after(); } }
      ],
      onDismiss: after
    });
  }
  function sendReport(payload) {
    if (!Online.enabled) { toast("Chưa kết nối máy chủ, chưa gửi được báo lỗi."); return; }
    Online.report(payload).then(function () { toast("Đã gửi báo lỗi. Cảm ơn bạn!"); }, function (err) {
      if (err && err.status === 404) toast("Máy chủ chưa sẵn sàng nhận báo lỗi.");
      else if (err && err.status && err.status < 500) toast("Bạn đã gửi quá nhiều báo lỗi, thử lại sau.");
      else toast("Không gửi được, kiểm tra kết nối mạng.");
    });
  }

  /* ------------------------------------------------------------------
   * Wrong book: questions answered wrong that are not yet mastered again
   * ------------------------------------------------------------------ */
  function inWrongBook(id) { var m = mastery[id]; return !!(m && m.w > 0 && m.b === 0); }
  function wrongList() {
    return BANK.filter(function (q) { return inWrongBook(q.id); })
      .sort(function (a, b) { var ma = mastery[a.id], mb = mastery[b.id]; return (mb.t ? 1 : 0) - (ma.t ? 1 : 0) || mb.w - ma.w || mb.d - ma.d; });
  }
  function renderWrongBook() {
    var list = wrongList();
    $("#wbBar").hidden = !list.length;
    if (!list.length) {
      $("#wbList").innerHTML = '<div class="empty">' + mascot("trophy", "empty-mascot") + "<h3>Sổ câu sai đang trống</h3><p>Các câu bạn trả lời sai ở mọi chế độ sẽ được ghi vào đây. Làm lại đúng một lần là câu đó được gỡ khỏi sổ.</p></div>";
      return;
    }
    var n = Math.min(20, list.length);
    $("#wbQuizLabel").textContent = "Làm lại " + n + " câu";
    $("#wbList").innerHTML = '<div class="card wb-summary"><span class="mode-icon tone-red">' + icon("notebook") + "</span><div><strong>" + list.length + "</strong><span> câu cần ôn lại · sắp xếp theo số lần sai</span></div></div>" +
      list.map(function (q) {
        var m = mastery[q.id], t = TOPIC_MAP[q.topic];
        return '<article class="card rv wb-item"><div class="rv-head"><span>' + esc(t ? t.short : "") + '</span>' + (m.t ? '<span class="wb-trap">' + icon("alert", "i-xs") + "Chắc mà sai</span>" : "") + '<span class="wb-times">Sai ' + m.w + " lần</span></div>" +
          '<p class="rv-q">' + esc(q.q) + "</p>" +
          '<div class="rv-a ok">' + icon("check") + "<span>" + esc(q.options[q.answer]) + "</span></div>" +
          (q.why ? '<p class="rv-why">' + esc(q.why) + "</p>" : "") +
          (q.key ? '<span class="rv-key">' + esc(q.key) + "</span>" : "") + "</article>";
      }).join("");
  }
  on("#openWrong", "click", function () { renderWrongBook(); show("wrongbook"); });

  /* ------------------------------------------------------------------
   * Cẩm nang học (js/guide.js): cách học, khung nhớ từng chủ đề, bảng số liệu
   * ------------------------------------------------------------------ */
  var GUIDE = window.QPAN_GUIDE || null;
  var QTYPES = GUIDE ? GUIDE.qtypes.map(function (x) { return { re: new RegExp(x.re, "i"), t: x.t, d: x.d }; }) : [];
  function qHintFor(text) {
    if (!GUIDE) return null;
    for (var i = 0; i < QTYPES.length; i++) if (QTYPES[i].re.test(text)) return QTYPES[i];
    return GUIDE.fallback;
  }
  var guideTab = "method", guideOpen = null;
  function renderGuide() {
    $$("#guideSeg button").forEach(function (b) { var on = b.getAttribute("data-gtab") === guideTab; b.classList.toggle("is-active", on); b.setAttribute("aria-selected", String(on)); });
    var html = "";
    if (!GUIDE) html = '<div class="empty"><h3>Chưa có cẩm nang</h3></div>';
    else if (guideTab === "method") {
      html = '<div class="card g-intro">' + mascot("study", "g-mascot") + "<p>Ôn để <strong>hiểu và nhớ lâu</strong>, không phải để học vẹt. Bảy thói quen dưới đây giúp bạn học ít mà chắc.</p></div>" +
        '<ol class="g-steps">' + GUIDE.method.map(function (m, i) {
          return '<li class="card g-step"><span class="g-step-num">' + (i + 1) + '</span><div><h3>' + esc(m.t) + "</h3><p>" + esc(m.d) + "</p></div></li>";
        }).join("") + "</ol>" +
        '<h2 class="section-title">Gợi ý theo dạng câu hỏi</h2><div class="card g-types">' +
        GUIDE.qtypes.map(function (q) { return '<details class="g-type"><summary>' + esc(q.t) + icon("chevron-right", "i-xs g-chev") + "</summary><p>" + esc(q.d) + "</p></details>"; }).join("") + "</div>" +
        '<p class="foot-note">Trong Học thông minh và Luyện tập, bấm “Gợi ý cách nghĩ” dưới câu hỏi để xem gợi ý cho đúng dạng câu đó.</p>';
    } else if (guideTab === "topics") {
      var list = TOPICS.filter(function (t) { return GUIDE.topics[t.id]; });
      if (!list.length) html = '<div class="empty"><h3>Học phần này chưa có cẩm nang</h3><p>Cẩm nang sẽ được bổ sung cùng câu hỏi.</p></div>';
      html += list.map(function (t) {
        var g = GUIDE.topics[t.id], n = topicCount(t.id);
        var nums = GUIDE.numbers.filter(function (x) { return x.topic === t.id; });
        return '<details class="card g-topic" data-topic="' + t.id + '"' + (guideOpen === t.id ? " open" : "") + ">" +
          '<summary><span class="mode-icon tone-' + t.tone + '">' + icon(t.icon) + '</span><span class="g-topic-name"><strong>' + esc(t.short) + "</strong><span>" + esc(t.name) + '</span></span>' + icon("chevron-right", "i-sm g-chev") + "</summary>" +
          '<div class="g-topic-body">' +
          '<div class="g-core"><span class="fb-label">' + icon("lightbulb", "i-sm") + "Ý chính</span><p>" + esc(g.core) + "</p></div>" +
          '<div class="fb-label">' + icon("layers", "i-sm") + 'Khung nhớ</div><ul class="g-frames">' +
          g.frames.map(function (f) { return "<li><strong>" + esc(f.t) + "</strong><span>" + esc(f.d) + "</span></li>"; }).join("") + "</ul>" +
          (g.confuse && g.confuse.length ? '<div class="fb-label">' + icon("alert", "i-sm") + 'Dễ nhầm</div>' + g.confuse.map(function (c) {
            return '<div class="g-pair"><div class="g-pair-row"><span>' + esc(c.a) + '</span><span class="g-vs">khác</span><span>' + esc(c.b) + '</span></div><p>' + esc(c.tip) + "</p></div>";
          }).join("") : "") +
          (nums.length ? '<div class="fb-label">' + icon("list", "i-sm") + 'Con số cần nhớ</div><div class="g-nums">' + nums.map(numRow).join("") + "</div>" : "") +
          '<button type="button" class="btn btn-primary g-learn" data-learn="' + t.id + '">' + icon("lightbulb") + "<span>Học " + n + " câu chủ đề này</span></button>" +
          "</div></details>";
      }).join("");
    } else {
      var ids = {}; TOPICS.forEach(function (t) { ids[t.id] = 1; });
      var rows = GUIDE.numbers.filter(function (x) { return ids[x.topic]; });
      html = rows.length ? '<p class="g-lead">Đừng học số trơn. Đọc kỹ phần mô tả: số nào cũng gắn với một danh sách bạn có thể kể tên.</p><div class="card g-nums">' + rows.map(numRow).join("") + "</div>"
        : '<div class="empty"><h3>Chưa có số liệu cho học phần này</h3></div>';
    }
    $("#guideBody").innerHTML = html;
  }
  function numRow(x) {
    var t = TOPIC_MAP[x.topic];
    return '<div class="g-num"><span class="g-num-v">' + esc(x.v) + '</span><span class="g-num-d">' + esc(x.d) + (t ? '<em>' + esc(t.short) + "</em>" : "") + "</span></div>";
  }
  on("#openGuide", "click", function () { renderGuide(); show("guide"); });

  /* ------------------------------------------------------------------
   * Ôn vấn đáp (oral exam): answer aloud first, then open the model answer and rate yourself.
   * ------------------------------------------------------------------ */
  var oral = null;
  function oralKey(m, de, cau) { return m + "|" + de + "|" + cau; }
  function oralGet() { return Store.get(KEYS.oral, {}) || {}; }
  function oralState(m, de, cau) { return oralGet()[oralKey(m, de, cau)] || null; }
  function oralAll(m) {
    var out = [];
    oralDeck(m).forEach(function (d) { d.items.forEach(function (it) { out.push({ de: d.de, it: it }); }); });
    return out;
  }
  function oralDeLabel(de) { return "Đề " + de.replace(/\s*,\s*/g, " · "); }
  function renderOralHome() {
    var m = prefs.module, all = oralAll(m), st = oralGet();
    var known = all.filter(function (x) { var s = st[oralKey(m, x.de, x.it.cau)]; return s && s.r; }).length;
    var todo = all.length - known;
    var head = '<div class="card oral-intro">' +
      '<div class="oral-intro-top">' + mascot("study") +
      '<div class="oral-intro-txt"><span class="oral-kicker">Ôn vấn đáp</span>' +
      '<strong class="oral-big">Đã nhớ ' + known + "/" + all.length + " câu</strong>" +
      '<span class="oral-sub">Tự trả lời thành tiếng trước, rồi mở đáp án mẫu và tự chấm.</span></div></div>' +
      '<span class="oral-meter"><i style="width:' + (all.length ? known / all.length * 100 : 0) + '%"></i></span>' +
      '<div class="btn-row oral-intro-btns">' +
      '<button class="btn btn-ghost" type="button" data-oral="shuffle">' + icon("shuffle") + "<span>Hỏi ngẫu nhiên</span></button>" +
      '<button class="btn btn-primary" type="button" data-oral="todo"' + (todo ? "" : " disabled") + ">" + icon("rotate") + "<span>" + (todo ? "Ôn câu chưa nhớ (" + todo + ")" : "Đã nhớ hết") + "</span></button>" +
      "</div></div>" +
      '<h2 class="section-title">Chọn đề</h2>';
    var list = oralDeck(m).map(function (d, di) {
      var rows = d.items.map(function (it) {
        var s = st[oralKey(m, d.de, it.cau)];
        var cls = !s ? "" : s.r ? " is-ok" : " is-bad";
        var lbl = !s ? "Chưa ôn" : s.r ? "Đã nhớ" : "Chưa nhớ";
        return '<span class="oral-q"><span class="oral-dot' + cls + '" title="' + lbl + '" aria-label="' + lbl + '"></span><span class="oral-q-txt"><b>Câu ' + it.cau + ".</b> " + esc(it.q) + "</span></span>";
      }).join("");
      return '<button type="button" class="card oral-de" data-de="' + di + '">' +
        '<span class="oral-de-head"><span class="oral-de-name">' + esc(oralDeLabel(d.de)) + "</span>" + icon("chevron-right", "i-sm muted") + "</span>" + rows + "</button>";
    }).join("");
    $("#oralHome").innerHTML = head + '<div class="oral-list">' + list + "</div>";
    $$("#oralHome [data-de]").forEach(function (b) {
      b.addEventListener("click", function () {
        var d = oralDeck(m)[+b.getAttribute("data-de")];
        startOral(oralDeLabel(d.de), d.items.map(function (it) { return { de: d.de, it: it }; }));
      });
    });
    $$("#oralHome [data-oral]").forEach(function (b) {
      b.addEventListener("click", function () {
        var kind = b.getAttribute("data-oral"), pool = oralAll(m);
        if (kind === "todo") pool = pool.filter(function (x) { var s = st[oralKey(m, x.de, x.it.cau)]; return !s || !s.r; });
        if (!pool.length) return;
        startOral(kind === "todo" ? "Câu chưa nhớ" : "Hỏi ngẫu nhiên", shuffle(pool.slice()));
      });
    });
  }
  function oralLine(l) {
    var t = esc(l).replace(/“([^”]+)”/g, '<strong class="oral-cmd">“$1”</strong>');
    if (/^- /.test(l)) return '<li class="ol-b">' + t.slice(2) + "</li>";
    if (/^\+ /.test(l)) return '<li class="ol-s">' + t.slice(2) + "</li>";
    if (/^[a-zđ]\)\s/.test(l)) return '<li class="ol-h">' + t + "</li>";
    return '<li class="ol-p">' + t + "</li>";
  }
  function oralAnswerHtml(it) {
    return it.answer.map(function (sec) {
      var body = sec.lines.length ? '<ul class="oral-lines">' + sec.lines.map(oralLine).join("") + "</ul>" :
        '<p class="oral-note">Phần này chấm qua thái độ: tư thế nghiêm túc, chào và báo cáo đúng điều lệnh khi bắt đầu và khi kết thúc.</p>';
      return '<section class="oral-sec"><h3 class="oral-sec-h">' + esc(sec.h) + "</h3>" + body + "</section>";
    }).join("");
  }
  function startOral(title, queue) {
    oral = { title: title, queue: queue, i: 0, shown: false, t: Date.now(), m: prefs.module };
    $("#oralTitle").textContent = title;
    show("oral");
    renderOral();
  }
  function renderOral() {
    var x = oral.queue[oral.i], it = x.it, s = oralState(oral.m, x.de, it.cau);
    $("#oralCount").textContent = (oral.i + 1) + "/" + oral.queue.length;
    $("#oralFill").style.width = ((oral.i + (oral.shown ? 1 : 0)) / oral.queue.length * 100) + "%";
    var prev = s ? '<span class="tag ' + (s.r ? "tag-new" : "tag-hot") + '">' + (s.r ? "Lần trước: đã nhớ" : "Lần trước: chưa nhớ") + "</span>" : "";
    $("#oralBody").innerHTML =
      '<div class="card oral-card">' +
      '<span class="oral-card-kicker">' + esc(oralDeLabel(x.de)) + " · Câu " + it.cau + "</span>" + prev +
      '<p class="oral-question">' + esc(it.q) + "</p></div>" +
      (oral.shown ? '<div class="card oral-answer">' + oralAnswerHtml(it) + "</div>" :
        '<div class="oral-tip">' + icon("info", "i-sm") + "<span>Trả lời thành tiếng như đang đứng trước giáo viên: chào, báo cáo, nêu ý chính rồi đến chi tiết. Với câu thực hành, hô to khẩu lệnh và đếm từng cử động. Xong mới bấm xem đáp án.</span></div>");
    $("#oralAsk").hidden = oral.shown;
    $("#oralRate").hidden = !oral.shown;
    var sc = $('[data-screen="oral"] .scroll'); if (sc) sc.scrollTop = 0;
  }
  on("#oralReveal", "click", function () { if (!oral) return; oral.shown = true; renderOral(); });
  function rateOral(ok) {
    if (!oral) return;
    var x = oral.queue[oral.i], st = oralGet(), k = oralKey(oral.m, x.de, x.it.cau), prev = st[k];
    st[k] = { r: ok ? 1 : 0, t: Date.now(), n: (prev && prev.n || 0) + 1 };
    Store.set(KEYS.oral, st);
    var secs = Math.max(1, Math.min(300, Math.round((Date.now() - oral.t) / 1000)));
    var up = earnDuty(ok ? 3 : 1, secs);
    if (up) toast("Thăng cấp " + up.name + "!");
    if (oral.i + 1 < oral.queue.length) {
      oral.i++; oral.shown = false; oral.t = Date.now(); renderOral();
    } else {
      var n = oral.queue.length;
      oral = null;
      show("home");
      toast("Xong " + n + " câu vấn đáp. Tiếp tục giữ phong độ!");
    }
  }
  on("#oralYes", "click", function () { rateOral(true); });
  on("#oralNo", "click", function () { rateOral(false); });
  on("#guideSeg", "click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    guideTab = b.getAttribute("data-gtab"); renderGuide(); $("#guideBody").scrollTop = 0;
  });
  on("#guideBody", "toggle", function (e) {
    var d = e.target;
    if (!d.classList || !d.classList.contains("g-topic")) return;
    if (d.open) {
      guideOpen = d.getAttribute("data-topic");
      $$("#guideBody .g-topic[open]").forEach(function (x) { if (x !== d) x.open = false; });
      setTimeout(function () { d.scrollIntoView({ block: "start", behavior: "smooth" }); }, 30);
    } else if (guideOpen === d.getAttribute("data-topic")) guideOpen = null;
  }, true);
  on("#guideBody", "click", function (e) {
    var b = e.target.closest("[data-learn]"); if (!b) return;
    prefs.topic = b.getAttribute("data-learn"); Store.set(KEYS.prefs, prefs);
    setupMode = "learn"; renderSetup(); show("setup");
  });
  function startWrongQuiz() {
    var list = wrongList().slice(0, 20);
    if (!list.length) { renderWrongBook(); show("wrongbook"); return; }
    startGame("learn", list, { count: list.length, shuffleOptions: true, topic: "all", keepOrder: true, learnCount: list.length, fromWrong: true });
  }
  on("#wbQuiz", "click", startWrongQuiz);
  on("#wbTrap", "click", function () {
    var list = wrongList().slice(0, 20);
    if (list.length) startGame("trap", list, { count: list.length, shuffleOptions: true, topic: "all", keepOrder: true, fromWrong: true });
  });


  /* ------------------------------------------------------------------
   * Lời chúc của Tiểu đội 6: shown once per device, reopened from the home footer.
   * ------------------------------------------------------------------ */
  var GREET_V = 1;
  function openGreeting() {
    var name = player && player.name ? esc(player.name) : "bạn";
    openModal({
      greet: true,
      body: '<div class="greet">' +
        '<div class="greet-hero">' + mascot("hello", "greet-mascot") +
        '<span class="greet-spark s1">' + icon("star") + '</span><span class="greet-spark s2">' + icon("star") + '</span><span class="greet-spark s3">' + icon("star") + "</span></div>" +
        '<span class="greet-kicker">Tiểu&nbsp;đội&nbsp;6 · Lớp&nbsp;19 · Tiểu&nbsp;đoàn&nbsp;4</span>' +
        '<h3 class="greet-title">Chúc các đồng chí hoàn thành tốt học phần!</h3>' +
        '<p class="greet-msg">Chào <strong>' + name + "</strong>! Mỗi ngày ôn một chút, đến hôm thi bước vào thật vững vàng. Cả tiểu đội chúc bạn đạt kết quả thật cao.</p>" +
        '<div class="greet-sign"><span class="greet-sign-rule">' + icon("shield-check", "i-sm") + "</span><b>Khóa 67 · K22</b><span><span class='nw'>Trường Đại học FPT</span> · <span class='nw'>Campus Cần Thơ</span></span></div>" +
        "</div>",
      actions: [{ label: "Vào ôn thôi", cls: "btn-primary", icon: "arrow-right" }]
    });
  }
  function maybeGreet() {
    if (!player || Store.get(KEYS.greet, 0) >= GREET_V) return;
    setTimeout(function () {
      if (current !== "home" || modalOpen || !player || Store.get(KEYS.greet, 0) >= GREET_V) return;
      Store.set(KEYS.greet, GREET_V);
      openGreeting();
    }, 600);
  }
  on("#greetLink", "click", openGreeting);
  /* Chúc mừng khi thuộc hết một học phần: once per học phần, from the home or result screen. */
  function moduleBank(id) { return ALL_BANK.filter(function (q) { return TOPIC_MAP[q.topic].module === id; }); }
  function moduleProgress(id) {
    var bank = moduleBank(id);
    if (bank.length) { var ms = masterySummary(bank); return { total: ms.total, known: ms.mastered, oral: false }; }
    var all = oralAll(id), st = oralGet();
    return { total: all.length, known: all.filter(function (x) { var s = st[oralKey(id, x.de, x.it.cau)]; return s && s.r; }).length, oral: true };
  }
  function openDone(id) {
    var md = moduleOf(id), pr = moduleProgress(id), du = getDuty(), rk = rankOf(du.xp);
    var name = player && player.name ? esc(player.name) : "bạn";
    var next = MODULES.filter(function (m) { if (m.id === id || !moduleAvail(m.id)) return false; var p = moduleProgress(m.id); return p.known < p.total; })[0];
    var actions = [{ label: "Tiếp tục ôn", cls: next ? "btn-ghost" : "btn-primary", icon: "rotate" }];
    if (next) actions.unshift({ label: "Sang Học phần " + next.num, cls: "btn-primary", icon: "arrow-right", onClick: function () { setModule(next.id); show("home"); toast("Đã chuyển sang Học phần " + next.num); } });
    openModal({
      greet: true,
      body: '<div class="greet greet-done">' +
        '<div class="greet-hero">' + mascot("trophy", "greet-mascot") +
        '<span class="greet-spark s1">' + icon("star") + '</span><span class="greet-spark s2">' + icon("star") + '</span><span class="greet-spark s3">' + icon("star") + "</span></div>" +
        '<span class="greet-kicker">Học phần ' + md.num + " · Đã thuộc hết</span>" +
        '<h3 class="greet-title">Chúc mừng ' + name + "!</h3>" +
        '<p class="greet-msg">Bạn đã thuộc trọn <strong>' + pr.total + (pr.oral ? " câu vấn đáp" : " câu") + "</strong> của Học phần " + md.num + ". Cả tiểu đội tự hào về bạn! Nhớ ôn lại đôi chút để giữ vững đến ngày thi.</p>" +
        '<div class="done-stats"><span><b>' + pr.total + "/" + pr.total + "</b>đã thuộc</span><span><b>" + fmt(du.xp) + "</b>điểm chăm chỉ</span><span><b>" + esc(rk.name) + "</b>quân hàm</span></div>" +
        '<p class="done-sign"><span class="nw">Tiểu đội 6 · Lớp 19 · Tiểu đoàn 4</span> <span class="nw">Khóa 67 K22 · ĐH FPT Cần Thơ</span></p>' +
        "</div>",
      actions: actions
    });
    setTimeout(function () { celebrate($("#modal .greet-hero")); }, 250);
    buzz([30, 40, 30]);
  }
  function maybeDone() {
    var id = prefs.module, done = Store.get(KEYS.done, {}) || {};
    if (!player || done[id]) return;
    var pr = moduleProgress(id);
    if (!pr.total || pr.known < pr.total) return;
    setTimeout(function () {
      if (modalOpen || (current !== "home" && current !== "result") || prefs.module !== id) return;
      var d = Store.get(KEYS.done, {}) || {};
      if (d[id]) return;
      d[id] = Date.now(); Store.set(KEYS.done, d);
      openDone(id);
    }, 900);
  }


  /* ------------------------------------------------------------------
   * Boot
   * ------------------------------------------------------------------ */
  applyTheme();
  applyFx();
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && modalOpen && $("#modal").dataset.dismissible !== "0") closeModal(false); });
  window.addEventListener("error", function (e) { console.error("[QPAN]", e.message); });

  if (player && player.name && !validateName(player.name)) show("home");
  else {
    var badOld = player && player.name && isBadName(player.name);
    keepId = player && player.id;
    player = null; show("onboarding");
    if (badOld) { $("#nameHint").textContent = "Tên cũ có từ ngữ không phù hợp. Hãy đặt tên khác, tiến độ học vẫn được giữ."; $("#nameHint").classList.add("is-error"); }
  }
  (function () {
    var lv = validRun(Store.get(KEYS.live, null));
    if (player && lv && Date.now() - (lv.savedAt || 0) < LIVE_TTL) resumeRun(lv, true);
    else clearLive();
  })();
  if (player) setTimeout(function () { Online.flush(); flushDuty(); }, 1500);
  window.addEventListener("online", function () { if (player) { Online.flush(); dutyNext = 0; flushDuty(); } });

  if ("serviceWorker" in navigator && location.protocol === "https:") {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () { /* offline cache optional */ }); });
  }
})();
