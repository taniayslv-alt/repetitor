(function () {
  "use strict";
  var app = document.getElementById("app");
  var overlay = document.getElementById("overlay");
  var profile = null;
  var CAT_IMG = "assets/reward/cat.gif";      // крутящийся кот (в конце задания)
  var CAT_STILL = "assets/reward/cat-still.png"; // неподвижный кот (первый кадр гифки)
  var FOX_IMG = "assets/reward/fox.jpg";

  /* ---------- утилиты ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  // Рисунки для слов, у которых нет подходящего эмодзи. В заданиях пишем "svg:стол".
  var ICONS = {
    "стол": '<svg viewBox="0 0 100 100"><rect x="8" y="30" width="84" height="12" rx="3" fill="#b9793f"/><rect x="16" y="42" width="8" height="46" fill="#8a5a2b"/><rect x="76" y="42" width="8" height="46" fill="#8a5a2b"/></svg>',
    "шкаф": '<svg viewBox="0 0 100 100"><rect x="20" y="6" width="60" height="88" rx="4" fill="#b9793f"/><rect x="25" y="11" width="23" height="78" fill="#d69a5d"/><rect x="52" y="11" width="23" height="78" fill="#d69a5d"/><circle cx="44" cy="50" r="2.5" fill="#6b3f17"/><circle cx="56" cy="50" r="2.5" fill="#6b3f17"/></svg>',
    "полка": '<svg viewBox="0 0 100 100"><rect x="14" y="30" width="10" height="30" fill="#e0524d"/><rect x="26" y="22" width="10" height="38" fill="#3fa7ff"/><rect x="38" y="34" width="10" height="26" fill="#46c37b"/><rect x="50" y="26" width="10" height="34" fill="#f0b429"/><rect x="62" y="30" width="10" height="30" fill="#9b6bd6"/><rect x="6" y="60" width="88" height="8" rx="2" fill="#b9793f"/><rect x="14" y="68" width="6" height="12" fill="#8a5a2b"/><rect x="80" y="68" width="6" height="12" fill="#8a5a2b"/></svg>',
    "подушка": '<svg viewBox="0 0 100 100"><rect x="10" y="24" width="80" height="52" rx="20" fill="#7fb8ff"/><circle cx="24" cy="38" r="2.5" fill="#fff"/><circle cx="76" cy="38" r="2.5" fill="#fff"/><circle cx="24" cy="62" r="2.5" fill="#fff"/><circle cx="76" cy="62" r="2.5" fill="#fff"/></svg>',
    "ковёр": '<svg viewBox="0 0 100 100"><rect x="6" y="28" width="88" height="44" fill="#c0504d"/><rect x="13" y="35" width="74" height="30" fill="none" stroke="#f3d27a" stroke-width="3"/><path d="M6 72v8M16 72v8M26 72v8M36 72v8M46 72v8M56 72v8M66 72v8M76 72v8M86 72v8M94 72v8" stroke="#e8cf8a" stroke-width="2"/><path d="M6 28v-8M16 28v-8M26 28v-8M36 28v-8M46 28v-8M56 28v-8M66 28v-8M76 28v-8M86 28v-8M94 28v-8" stroke="#e8cf8a" stroke-width="2"/></svg>',
    "холодильник": '<svg viewBox="0 0 100 100"><rect x="26" y="6" width="48" height="88" rx="5" fill="#dfe8f2" stroke="#98a9bd" stroke-width="3"/><line x1="26" y1="38" x2="74" y2="38" stroke="#98a9bd" stroke-width="3"/><rect x="31" y="16" width="4" height="14" rx="2" fill="#7b8aa0"/><rect x="31" y="48" width="4" height="24" rx="2" fill="#7b8aa0"/></svg>',
    "стул": '<svg viewBox="0 0 100 100"><rect x="26" y="8" width="8" height="48" rx="2" fill="#8a5a2b"/><rect x="66" y="8" width="8" height="48" rx="2" fill="#8a5a2b"/><rect x="26" y="18" width="48" height="8" fill="#b9793f"/><rect x="22" y="50" width="56" height="10" rx="3" fill="#b9793f"/><rect x="26" y="60" width="8" height="32" fill="#8a5a2b"/><rect x="66" y="60" width="8" height="32" fill="#8a5a2b"/></svg>',
    "лестница": '<svg viewBox="0 0 100 100"><rect x="24" y="6" width="9" height="88" rx="2" fill="#b9793f"/><rect x="67" y="6" width="9" height="88" rx="2" fill="#b9793f"/><rect x="33" y="18" width="34" height="6" fill="#8a5a2b"/><rect x="33" y="38" width="34" height="6" fill="#8a5a2b"/><rect x="33" y="58" width="34" height="6" fill="#8a5a2b"/><rect x="33" y="78" width="34" height="6" fill="#8a5a2b"/></svg>',
    "зеркало": '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="46" rx="30" ry="38" fill="#b9793f"/><ellipse cx="50" cy="46" rx="24" ry="32" fill="#cfeaf7"/><path d="M36 30l14-8M34 42l22-14" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect x="40" y="84" width="20" height="10" rx="3" fill="#8a5a2b"/></svg>',
    "окно": '<svg viewBox="0 0 100 100"><rect x="14" y="10" width="72" height="80" rx="4" fill="#b9793f"/><rect x="21" y="17" width="26" height="33" fill="#bfe3f7"/><rect x="53" y="17" width="26" height="33" fill="#bfe3f7"/><rect x="21" y="56" width="26" height="28" fill="#bfe3f7"/><rect x="53" y="56" width="26" height="28" fill="#bfe3f7"/></svg>',
    "стена": '<svg viewBox="0 0 100 100"><rect x="6" y="18" width="88" height="64" fill="#d9694a"/><path d="M6 39h88M6 60h88M28 18v21M62 18v21M17 39v21M51 39v21M85 39v21M28 60v22M62 60v22" stroke="#f2e3d0" stroke-width="3"/></svg>',
    "чайник": '<svg viewBox="0 0 100 100"><path d="M26 44h44v26a14 14 0 0 1-14 14H40a14 14 0 0 1-14-14z" fill="#3fa7ff"/><path d="M70 50c14-4 18 12 4 18" fill="none" stroke="#2b7fcb" stroke-width="5"/><path d="M26 54L10 40" stroke="#2b7fcb" stroke-width="6" stroke-linecap="round"/><rect x="34" y="36" width="28" height="8" rx="3" fill="#2b7fcb"/><circle cx="48" cy="32" r="4" fill="#2b7fcb"/></svg>',
    "ведро": '<svg viewBox="0 0 100 100"><path d="M20 34h60l-8 54H28z" fill="#9aa6b5"/><ellipse cx="50" cy="34" rx="30" ry="7" fill="#c3ccd8"/><path d="M22 34c4-30 52-30 56 0" fill="none" stroke="#6f7c8c" stroke-width="4"/></svg>',
    "мыло": '<svg viewBox="0 0 100 100"><rect x="14" y="34" width="72" height="36" rx="14" fill="#f58ab0"/><rect x="22" y="40" width="30" height="8" rx="4" fill="#fbc0d5"/><circle cx="74" cy="20" r="8" fill="#d5ecfa" stroke="#7fb8ff" stroke-width="2"/><circle cx="58" cy="14" r="5" fill="#d5ecfa" stroke="#7fb8ff" stroke-width="2"/></svg>',
    "щётка": '<svg viewBox="0 0 100 100"><rect x="8" y="58" width="56" height="12" rx="5" fill="#46c37b" transform="rotate(-20 36 64)"/><rect x="50" y="20" width="40" height="14" rx="5" fill="#3fa7ff" transform="rotate(-20 70 27)"/><path d="M52 18l-6-8M60 16l-5-9M68 13l-4-9M76 11l-3-9" stroke="#fff" stroke-width="3" stroke-linecap="round" transform="translate(0 4)"/></svg>',
    "корзина": '<svg viewBox="0 0 100 100"><path d="M16 38h68l-8 48H24z" fill="#d9a35a"/><path d="M30 38l4 48M50 38v48M70 38l-4 48M20 56h60M22 72h56" stroke="#a9742f" stroke-width="3"/><path d="M26 38c0-34 48-34 48 0" fill="none" stroke="#a9742f" stroke-width="5"/></svg>',
    "метла": '<svg viewBox="0 0 100 100"><rect x="46" y="6" width="6" height="56" rx="3" fill="#8a5a2b"/><path d="M30 62h40l10 32H20z" fill="#e0b429"/><path d="M34 70l-6 22M44 70l-3 22M54 70l1 22M64 70l5 22" stroke="#b98a14" stroke-width="3"/></svg>',
    "нога": '<svg viewBox="0 0 100 100"><path d="M36 8h26v50c0 6 4 10 14 14 12 4 12 20 0 20H30c-12 0-12-20-4-24 6-4 10-8 10-16z" fill="#f3c9a0"/><path d="M40 80h30" stroke="#d9a578" stroke-width="3"/></svg>',
    "соль": '<svg viewBox="0 0 100 100"><path d="M30 34h40l4 58H26z" fill="#e8eef5" stroke="#98a9bd" stroke-width="3"/><path d="M30 34c0-14 40-14 40 0z" fill="#98a9bd"/><circle cx="42" cy="24" r="2" fill="#fff"/><circle cx="50" cy="20" r="2" fill="#fff"/><circle cx="58" cy="24" r="2" fill="#fff"/><text x="50" y="72" text-anchor="middle" font-size="26" font-weight="700" fill="#98a9bd" font-family="Arial">Cl</text></svg>',
    "лёд": '<svg viewBox="0 0 100 100"><path d="M20 30l30-14 30 14v44L50 88 20 74z" fill="#bfe8fb" stroke="#6bbbe0" stroke-width="3"/><path d="M20 30l30 14 30-14M50 44v44" stroke="#6bbbe0" stroke-width="3" fill="none"/><path d="M30 46l8 4M30 60l10 5" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>',
    "шорты": '<svg viewBox="0 0 100 100"><path d="M18 18h64l6 56H56l-6-28-6 28H12z" fill="#3fa7ff"/><rect x="18" y="18" width="64" height="9" fill="#2b7fcb"/><path d="M50 27v19" stroke="#2b7fcb" stroke-width="3"/></svg>',
    "гнездо": '<svg viewBox="0 0 100 100"><ellipse cx="34" cy="48" rx="9" ry="12" fill="#bfe3f7" stroke="#6bbbe0" stroke-width="2"/><ellipse cx="52" cy="44" rx="9" ry="12" fill="#bfe3f7" stroke="#6bbbe0" stroke-width="2"/><ellipse cx="68" cy="50" rx="9" ry="12" fill="#bfe3f7" stroke="#6bbbe0" stroke-width="2"/><path d="M8 54c4 34 80 34 84 0-20 10-64 10-84 0z" fill="#b9793f"/><path d="M14 62c20 8 52 8 72 0M20 72c18 6 42 6 60 0" stroke="#8a5a2b" stroke-width="3" fill="none"/></svg>',
    "стоять": '<svg viewBox="0 0 100 100"><circle cx="50" cy="16" r="11" fill="#f3c9a0"/><rect x="36" y="30" width="28" height="36" rx="8" fill="#3fa7ff"/><rect x="38" y="62" width="10" height="30" rx="4" fill="#2b4f8a"/><rect x="52" y="62" width="10" height="30" rx="4" fill="#2b4f8a"/><rect x="24" y="32" width="9" height="32" rx="4" fill="#3fa7ff"/><rect x="67" y="32" width="9" height="32" rx="4" fill="#3fa7ff"/></svg>'
  };
  // Экранирует текст и подставляет рисунки вместо "svg:слово"
  function ic(s) {
    return esc(s).replace(/svg:([а-яё]+)/g, function (m, n) { return '<span class="ic">' + (ICONS[n] || "") + '</span>'; });
  }
  function norm(s) { return String(s).trim().toLowerCase().replace(/ё/g, "е").replace(/\s+/g, ""); }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function isEmoji(s) { return /[\u{1F300}-\u{1FAFF}☀-➿]/u.test(s); }

  /* ---------- озвучка ---------- */
  var ruVoice = null;
  function pickVoice() {
    if (!window.speechSynthesis) return;
    var v = speechSynthesis.getVoices().filter(function (x) { return /^ru/i.test(x.lang); });
    ruVoice = v.filter(function (x) { return /online|svetlana|dariya|natural/i.test(x.name); })[0] || v[0] || null;
  }
  if (window.speechSynthesis) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  function speak(text) {
    if (!window.speechSynthesis || !text) return;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(String(text).replace(/_/g, " "));
    u.lang = "ru-RU"; u.rate = 0.8;
    if (ruVoice) u.voice = ruVoice;
    speechSynthesis.speak(u);
  }

  /* ---------- звуки наград ---------- */
  var ac = null;
  function tone(freqs, dur, type, vol) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = type || "sine";
      var t = ac.currentTime;
      freqs.forEach(function (f, i) { o.frequency.linearRampToValueAtTime(f, t + dur * i / (freqs.length - 1)); });
      g.gain.setValueAtTime(vol || 0.25, t);
      g.gain.linearRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(ac.destination);
      o.start(t); o.stop(t + dur);
    } catch (e) {}
  }
  function playFile(src, fallback) {
    try {
      var a = new Audio(src);
      a.onerror = fallback;
      // В файле cat.mp3 «уииаии» записано дважды: играем только первую половину
      a.onloadedmetadata = function () {
        if (isFinite(a.duration) && src.indexOf("cat.mp3") >= 0) {
          setTimeout(function () { a.pause(); }, a.duration * CAT_SOUND_PART * 1000);
        }
      };
      var p = a.play();
      if (p && p.catch) p.catch(fallback);
      currentAudio = a;
    } catch (e) { fallback(); }
  }
  var currentAudio = null;
  var CAT_SOUND_PART = 0.5; // какую часть файла играть (0.5 = первую половину)
  function catSound() {
    // Можно положить свой звук в assets/reward/cat.mp3, иначе играет «уии-аии»
    playFile("assets/reward/cat.mp3", function () {
      var seq = [[500, 1100], [1100, 700], [700, 1200], [1200, 600]];
      seq.forEach(function (s, i) { setTimeout(function () { tone(s, 0.22, "sawtooth", 0.12); }, i * 220); });
    });
  }
  function foxSound() {
    playFile("assets/reward/fox.mp3", function () { tone([330, 247, 196], 0.7, "triangle", 0.2); });
  }

  /* ---------- награды ---------- */
  var overlayTimer = null;
  function closeOverlay() {
    clearTimeout(overlayTimer);
    overlay.classList.add("hidden");
    overlay.innerHTML = "";
    overlay.onclick = null;
    if (currentAudio) { try { currentAudio.pause(); } catch (e) {} currentAudio = null; }
    if (overlay._after) { var f = overlay._after; overlay._after = null; f(); }
  }
  // mode: "ok"  — верный ответ: кот на зелёном фоне, без вращения и звука
  //       "win" — задание закончено: крутящийся кот со звуком
  //       "bad" — ошибка: лиса
  function showReward(mode, after) {
    overlay.classList.remove("hidden", "green");
    overlay._after = after;
    var ms;
    if (mode === "ok" || mode === "win") overlay.classList.add("green");
    if (mode === "ok") {
      overlay.innerHTML =
        '<div class="cat-wrap still"><img src="' + CAT_STILL + '" alt="" onerror="this.outerHTML=\'<div class=fallback>🐱</div>\'"></div>' +
        '<div class="big-text">Правильно! ✔</div>';
      ms = 1200;
    } else if (mode === "win") {
      overlay.innerHTML =
        '<div class="cat-wrap"><img src="' + CAT_IMG + '?t=' + Date.now() + '" alt="" onerror="this.outerHTML=\'<div class=fallback>🐱</div>\'"></div>' +
        '<div class="big-text">Задание готово! 🎉</div>';
      catSound();
      ms = 2900; // один оборот гифки и одна «уииаии»
    } else {
      overlay.innerHTML =
        '<img class="fox-img" src="' + FOX_IMG + '" alt="" onerror="this.outerHTML=\'<div class=fallback>🦊</div>\'">' +
        '<div class="big-text">Ой… Попробуй ещё раз</div>';
      foxSound();
      ms = 2300;
    }
    overlay.onclick = closeOverlay;
    clearTimeout(overlayTimer);
    overlayTimer = setTimeout(closeOverlay, ms);
  }

  /* ---------- прогресс ---------- */
  function key() { return "repetitor_v1_" + profile.id; }
  function loadProgress() { try { return JSON.parse(localStorage.getItem(key())) || {}; } catch (e) { return {}; } }
  function saveTask(topicId, taskId, mistakes) {
    var p = loadProgress();
    p[topicId] = p[topicId] || {};
    var old = p[topicId][taskId];
    if (!old || mistakes < old.mistakes) p[topicId][taskId] = { mistakes: mistakes };
    try { localStorage.setItem(key(), JSON.stringify(p)); } catch (e) {}
  }
  function taskStars(m) { return m === 0 ? 3 : m <= 2 ? 2 : 1; }
  function topicStars(topic) {
    var tp = (loadProgress()[topic.id]) || {};
    var done = 0, mistakes = 0;
    topic.tasks.forEach(function (t) { if (tp[t.id]) { done++; mistakes += tp[t.id].mistakes; } });
    if (done < topic.tasks.length) return { done: done, stars: 0 };
    return { done: done, stars: mistakes === 0 ? 3 : mistakes <= 5 ? 2 : 1 };
  }
  function starStr(n) { return n ? "⭐".repeat(n) : ""; }

  /* ---------- экраны ---------- */
  function topbar(backLabel, backFn) {
    var h = '<div class="topbar">';
    h += backLabel ? '<button class="btn small" id="back">← ' + esc(backLabel) + '</button>' : '<span></span>';
    if (profile) h += '<button class="btn small who" id="switch"><span class="avatar-sm" style="background:' + profile.color + '">' + esc(profile.name) + '</span> Сменить</button>';
    return h + '</div>';
  }
  function wireTop(backFn) {
    var b = document.getElementById("back"); if (b) b.onclick = backFn;
    var s = document.getElementById("switch"); if (s) s.onclick = function () { profile = null; screenProfiles(); };
  }

  function screenProfiles() {
    var h = '<div class="center"><h1>Кто учится сегодня?</h1><p class="sub">Нажми на своё имя</p></div><div class="profiles">';
    PROFILES.forEach(function (p) {
      h += '<button class="profile" data-id="' + esc(p.id) + '"><div class="avatar" style="background:' + p.color + '">' + esc(p.name) + '</div></button>';
    });
    app.innerHTML = h + "</div>";
    Array.prototype.forEach.call(app.querySelectorAll(".profile"), function (b) {
      b.onclick = function () {
        profile = PROFILES.filter(function (p) { return p.id === b.getAttribute("data-id"); })[0];
        screenTopics();
      };
    });
  }

  function screenTopics() {
    var h = topbar() + '<h1>Темы</h1><p class="sub">Выбери тему</p><div class="grid">';
    TOPICS.forEach(function (t, i) {
      var s = topicStars(t);
      h += '<button class="card" data-i="' + i + '"><div class="ic">' + t.icon + '</div><div class="tt">' + esc(t.title) +
        '</div><div class="st">' + esc(t.subtitle || "") + ' · ' + s.done + ' из ' + t.tasks.length + '</div><div class="stars">' + starStr(s.stars) + '</div></button>';
    });
    app.innerHTML = h + "</div>";
    wireTop();
    Array.prototype.forEach.call(app.querySelectorAll(".card"), function (b) {
      b.onclick = function () { screenTasks(TOPICS[+b.getAttribute("data-i")]); };
    });
  }

  function screenTasks(topic) {
    var tp = loadProgress()[topic.id] || {};
    var s = topicStars(topic);
    var h = topbar("Темы") + '<h1>' + topic.icon + ' ' + esc(topic.title) + '</h1><p class="sub">' + esc(topic.subtitle || "") + ' <span class="stars">' + starStr(s.stars) + '</span></p>';
    var num = 0;
    topic.tasks.forEach(function (t, i) {
      var d = tp[t.id];
      var info = t.type === "info";
      if (!info) num++;
      h += '<button class="task-row' + (d ? " done" : "") + '" data-i="' + i + '"><span class="num">' + (d ? "✓" : info ? "📖" : num) + '</span><span class="tt">' + esc(t.title) +
        '</span><span class="stars">' + (d && !info ? starStr(taskStars(d.mistakes)) : "") + '</span></button>';
    });
    app.innerHTML = h;
    wireTop(screenTopics);
    Array.prototype.forEach.call(app.querySelectorAll(".task-row"), function (b) {
      b.onclick = function () { runTask(topic, +b.getAttribute("data-i")); };
    });
  }

  /* ---------- превращаем задание в список вопросов ---------- */
  function buildQuestions(task) {
    var qs = [];
    if (task.type === "sort") {
      var baskets = task.baskets.map(function (b) { return b.label; });
      var idToLabel = {}; task.baskets.forEach(function (b) { idToLabel[b.id] = b.label; });
      shuffle(task.items).forEach(function (it) {
        qs.push({ kind: "choice", prompt: (it.emoji ? it.emoji + " " : "") + it.word, promptClass: "text", say: it.noSay ? null : it.word, options: baskets, answer: idToLabel[it.basket], basket: true, hint: task.hint });
      });
    } else if (task.type === "build-word") {
      // sub — подпись под картинкой, например «Я …»
      task.items.forEach(function (it) { qs.push({ kind: "build", prompt: it.emoji, sub: it.sub, promptClass: "emoji", say: it.noSay ? null : it.answer, answer: it.answer, hint: task.hint }); });
    } else if (task.type === "type") {
      task.items.forEach(function (it) { qs.push({ kind: "type", prompt: it.emoji, sub: it.sub, promptClass: "emoji", say: it.noSay ? null : it.answer, answer: it.answer, hint: task.hint, autoSay: !it.noSay }); });
    } else if (task.type === "fill-letter") {
      task.items.forEach(function (it) { qs.push({ kind: "choice", prompt: it.word, promptClass: "text", say: it.full, options: it.options, answer: it.answer, shuffle: true, hint: task.hint, autoSay: true }); });
    } else if (task.type === "listen-pick") {
      task.items.forEach(function (it) { qs.push({ kind: "choice", prompt: "🔊", promptClass: "emoji", say: it.say, options: it.options, answer: it.answer, shuffle: true, big: true, hint: task.hint, autoSay: true, listen: true }); });
    } else if (task.type === "match") {
      // items: [{ pairs: [{ e: "🍎", w: "яблоко" }, ...] }] — один раунд на каждый item
      task.items.forEach(function (it) { qs.push({ kind: "match", pairs: it.pairs, hint: task.hint }); });
    } else if (task.type === "crossword") {
      // items: [{ key: "зима", rows: [{ e: "🥶", w: "мороз" }, ...] }] — в каждой строке слово с i-й буквой ключевого слова
      task.items.forEach(function (it) { qs.push({ kind: "crossword", key: it.key, rows: it.rows, hint: task.hint }); });
    } else if (task.type === "order") {
      // items: [{ emoji: "❄️", answer: "снег идёт" }] — составить фразу из слов
      task.items.forEach(function (it) { qs.push({ kind: "order", prompt: it.emoji, promptClass: "emoji", say: it.answer, answer: it.answer, hint: task.hint }); });
    } else { // pick
      task.items.forEach(function (it) {
        qs.push({ kind: "choice", prompt: it.prompt, sub: it.sub, promptClass: (isEmoji(it.prompt) && it.prompt.length < 9) || /^svg:[а-яё]+$/.test(it.prompt) ? "emoji" : (task.promptClass || "text"), say: it.say, options: it.options, answer: it.answer, shuffle: !it.fixed, hint: it.hint || task.hint });
      });
    }
    return qs;
  }

  /* ---------- экранная русская клавиатура ---------- */
  // Для всех заданий, где ребёнок печатает сам. box — пустой div, onKey(буква), onBack(), space — нужна ли кнопка «пробел».
  function virtualKeyboard(box, onKey, onBack, space) {
    if (!box) return;
    var rows = ["йцукенгшщзхъ", "фывапролджэ", "ячсмитьбюё"];
    var h = '<div class="vk">';
    rows.forEach(function (r, i) {
      h += '<div class="vkrow">';
      r.split("").forEach(function (c) { h += '<button type="button" class="vkey" data-k="' + c + '">' + c.toUpperCase() + '</button>'; });
      if (i === 2) h += '<button type="button" class="vkey wide" data-back="1">⌫</button>';
      h += '</div>';
    });
    if (space) h += '<div class="vkrow"><button type="button" class="vkey space" data-k=" ">пробел</button></div>';
    box.innerHTML = h + '</div>';
    Array.prototype.forEach.call(box.querySelectorAll(".vkey"), function (b) {
      b.onmousedown = function (e) { e.preventDefault(); };
      b.onclick = function () { if (b.hasAttribute("data-back")) onBack(); else onKey(b.getAttribute("data-k")); };
    });
  }

  /* ---------- прохождение задания ---------- */
  // Страницы с объяснением: task.type === "info", task.pages = [{ title, lines, examples:[{e,w,l}] }]
  function runInfo(topic, ti) {
    var task = topic.tasks[ti], pages = task.pages, p = 0;
    var CHIP = { "ОН": "m", "ОНА": "f", "ОНО": "n", "ОДИН": "m", "МНОГО": "f", "ЕДИНСТВЕННОЕ": "m", "МНОЖЕСТВЕННОЕ": "f" };
    function render() {
      var pg = pages[p];
      var h = topbar("К заданиям") +
        '<div class="progress"><i style="width:' + Math.round((p + 1) / pages.length * 100) + '%"></i></div>' +
        '<div class="qbox info"><h2>' + ic(pg.title) + '</h2>';
      pg.lines.forEach(function (l) { h += '<p class="info-line">' + ic(l) + '</p>'; });
      if (pg.examples) {
        h += '<div class="exrow">';
        pg.examples.forEach(function (x) {
          h += '<div class="ex"><div class="ex-e">' + ic(x.e) + '</div><div class="ex-w">' + ic(x.w) + '</div>' +
            (x.l ? '<div class="chip chip-' + (CHIP[x.l] || "m") + '">' + esc(x.l) + '</div>' : "") + '</div>';
        });
        h += '</div>';
      }
      h += '<div class="actions"><button class="say" id="say-info" title="Послушать">🔊</button>' +
        (p > 0 ? '<button class="btn" id="prev">← Назад</button>' : "") +
        '<button class="btn primary" id="nextp">' + (p + 1 < pages.length ? "Дальше →" : "Готово ✓") + '</button></div>' +
        '<p class="sub" style="margin:14px 0 0">Страница ' + (p + 1) + ' из ' + pages.length + '</p></div>';
      app.innerHTML = h;
      wireTop(function () { if (window.speechSynthesis) speechSynthesis.cancel(); screenTasks(topic); });
      document.getElementById("say-info").onclick = function () {
        var t = pg.title + ". " + pg.lines.join(" ");
        if (pg.examples) t += " " + pg.examples.map(function (x) { return x.w + (x.l ? " — " + x.l.toLowerCase() : ""); }).join(". ");
        speak(t.replace(/svg:[а-яё]+/g, ""));
      };
      var pv = document.getElementById("prev"); if (pv) pv.onclick = function () { p--; render(); };
      document.getElementById("nextp").onclick = function () {
        if (window.speechSynthesis) speechSynthesis.cancel();
        if (p + 1 < pages.length) { p++; render(); return; }
        saveTask(topic.id, task.id, 0);
        if (ti + 1 < topic.tasks.length) runTask(topic, ti + 1); else screenTasks(topic);
      };
    }
    render();
  }

  function runTask(topic, ti) {
    var task = topic.tasks[ti];
    if (task.type === "info") return runInfo(topic, ti);
    var qs = buildQuestions(task);
    var st = { i: 0, mistakes: 0, wrong: 0 };

    function render() {
      var q = qs[st.i];
      st.wrong = 0;
      var h = topbar("К заданиям") +
        '<div class="progress"><i style="width:' + Math.round(st.i / qs.length * 100) + '%"></i></div>' +
        '<h2>' + esc(task.title) + '</h2>' +
        '<div class="instr"><button class="say" id="say-instr" title="Послушать задание">🔊</button><span>' + esc(task.instruction) + '</span></div>' +
        '<div class="qbox">';
      if (q.listen) h += '<button class="say" id="say-q" style="width:110px;height:110px;font-size:56px;margin-bottom:20px">🔊</button>';
      else if (q.kind !== "match" && q.kind !== "crossword") {
        h += '<div class="prompt ' + (q.promptClass || "") + '">' + ic(q.prompt) + '</div>';
        if (q.sub) h += '<div class="prompt text" style="margin-top:-8px">' + esc(q.sub) + '</div>';
        if (q.say) h += '<div><button class="say" id="say-q" title="Послушать">🔊</button></div><br>';
      }
      if (q.kind === "choice") {
        h += '<div class="options">';
        var opts = q.shuffle ? shuffle(q.options) : q.options;
        opts.forEach(function (o) { h += '<button class="opt' + (q.big ? " big" : "") + (q.basket ? " basket" : "") + '" data-v="' + esc(o) + '">' + ic(o) + '</button>'; });
        h += '</div>';
      } else if (q.kind === "build") {
        h += '<div class="slots" id="slots"></div><div class="options" id="pool"></div><div class="actions"><button class="btn small" id="erase">⌫ Стереть</button></div>';
      } else if (q.kind === "type") {
        h += '<input class="typein" id="typein" inputmode="none" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="actions"><button class="btn primary" id="check">Проверить</button></div><div id="vk"></div>';
      } else if (q.kind === "match") {
        h += '<div class="match" id="match"></div>';
      } else if (q.kind === "order") {
        h += '<div class="sentence" id="oslots"></div><div class="options" id="opool"></div><div class="actions"><button class="btn small" id="oerase">⌫ Стереть</button></div>';
      } else if (q.kind === "crossword") {
        h += '<div id="cross"></div><div class="actions"><button class="btn primary" id="cwcheck">Проверить</button></div><div id="vk"></div>';
      }
      h += '<div id="hint"></div></div>';
      app.innerHTML = h;
      wireTop(function () { speechSynthesis && speechSynthesis.cancel(); screenTasks(topic); });

      document.getElementById("say-instr").onclick = function () { speak(task.instruction); };
      var sq = document.getElementById("say-q"); if (sq) sq.onclick = function () { speak(q.say); };
      if (q.autoSay) setTimeout(function () { speak(q.say); }, 250);

      if (q.kind === "choice") {
        Array.prototype.forEach.call(app.querySelectorAll(".opt"), function (b) {
          b.onclick = function () { answer(b.getAttribute("data-v") === q.answer); };
        });
      } else if (q.kind === "build") {
        initBuild(q);
      } else if (q.kind === "match") {
        initMatch(q);
      } else if (q.kind === "order") {
        initOrder(q);
      } else if (q.kind === "crossword") {
        initCross(q);
      } else if (q.kind === "type") {
        var inp = document.getElementById("typein");
        inp.focus();
        virtualKeyboard(document.getElementById("vk"), function (ch) { inp.value += ch; inp.focus(); }, function () { inp.value = inp.value.slice(0, -1); inp.focus(); }, true);
        var go = function () { if (inp.value.trim()) { var ok = norm(inp.value) === norm(q.answer); if (!ok) inp.value = ""; answer(ok); } };
        document.getElementById("check").onclick = go;
        inp.onkeydown = function (e) { if (e.key === "Enter") go(); };
      }
    }

    function initBuild(q) {
      var letters = q.answer.split("");
      var order = shuffle(letters);
      var tries = 0; while (order.join("") === q.answer && tries++ < 10) order = shuffle(letters);
      var typed = [], used = [];
      var slots = document.getElementById("slots"), pool = document.getElementById("pool");
      function draw() {
        slots.innerHTML = letters.map(function (_, i) { return '<div class="slot">' + (typed[i] ? esc(typed[i]) : "") + '</div>'; }).join("");
        pool.innerHTML = order.map(function (l, i) {
          return '<button class="opt" data-i="' + i + '"' + (used.indexOf(i) >= 0 ? ' style="visibility:hidden"' : "") + '>' + esc(l.toUpperCase()) + '</button>';
        }).join("");
        Array.prototype.forEach.call(pool.querySelectorAll(".opt"), function (b) {
          b.onclick = function () {
            var i = +b.getAttribute("data-i");
            typed.push(order[i]); used.push(i); draw();
            if (typed.length === letters.length) {
              var ok = typed.join("") === q.answer;
              if (!ok) { typed = []; used = []; }
              setTimeout(function () { answer(ok); if (!ok) draw(); }, 200);
            }
          };
        });
      }
      document.getElementById("erase").onclick = function () { typed.pop(); used.pop(); draw(); };
      draw();
    }

    // Соединить картинки со словами: нажми картинку, потом слово
    function initMatch(q) {
      var pairs = q.pairs, selL = null, selR = null, done = 0;
      var idx = pairs.map(function (_, i) { return i; });
      var L = shuffle(idx), R = shuffle(idx);
      var tries = 0; while (R.join() === L.join() && pairs.length > 1 && tries++ < 10) R = shuffle(idx);
      var box = document.getElementById("match");
      box.innerHTML =
        '<div class="mcol">' + L.map(function (i) { return '<button class="opt mL" data-i="' + i + '">' + ic(pairs[i].e) + '</button>'; }).join("") + '</div>' +
        '<div class="mcol">' + R.map(function (i) { return '<button class="opt mR" data-i="' + i + '">' + esc(pairs[i].w) + '</button>'; }).join("") + '</div>';
      function clearSel() { Array.prototype.forEach.call(box.querySelectorAll(".sel"), function (b) { b.classList.remove("sel"); }); selL = selR = null; }
      function check() {
        if (selL === null || selR === null) return;
        if (selL === selR) {
          Array.prototype.forEach.call(box.querySelectorAll('[data-i="' + selL + '"]'), function (b) { b.classList.remove("sel"); b.classList.add("done"); b.disabled = true; });
          selL = selR = null; done++;
          if (done === pairs.length) answer(true);
        } else {
          st.onWrong = clearSel; answer(false);
        }
      }
      Array.prototype.forEach.call(box.querySelectorAll(".opt"), function (b) {
        b.onclick = function () {
          var left = b.classList.contains("mL");
          Array.prototype.forEach.call(box.querySelectorAll(left ? ".mL.sel" : ".mR.sel"), function (x) { x.classList.remove("sel"); });
          b.classList.add("sel");
          if (left) selL = +b.getAttribute("data-i"); else selR = +b.getAttribute("data-i");
          check();
        };
      });
    }

    // Составить фразу из слов
    function initOrder(q) {
      var tokens = q.answer.split(" ");
      var order = shuffle(tokens);
      var tries = 0; while (order.join(" ") === q.answer && tokens.length > 1 && tries++ < 10) order = shuffle(tokens);
      var typed = [], used = [];
      var slots = document.getElementById("oslots"), pool = document.getElementById("opool");
      function draw() {
        slots.textContent = typed.length ? typed.join(" ") : "…";
        pool.innerHTML = order.map(function (w, i) {
          return '<button class="opt" data-i="' + i + '"' + (used.indexOf(i) >= 0 ? ' style="visibility:hidden"' : "") + '>' + esc(w) + '</button>';
        }).join("");
        Array.prototype.forEach.call(pool.querySelectorAll(".opt"), function (b) {
          b.onclick = function () {
            var i = +b.getAttribute("data-i");
            typed.push(order[i]); used.push(i); draw();
            if (typed.length === tokens.length) {
              var ok = typed.join(" ") === q.answer;
              if (!ok) { typed = []; used = []; }
              setTimeout(function () { answer(ok); if (!ok) draw(); }, 200);
            }
          };
        });
      }
      document.getElementById("oerase").onclick = function () { typed.pop(); used.pop(); draw(); };
      draw();
    }

    // Кроссворд с картинками: в жёлтых клетках получается ключевое слово
    function initCross(q) {
      var key = q.key.toLowerCase();
      var rows = q.rows.map(function (r, i) { return { e: r.e, w: r.w.toLowerCase(), at: r.w.toLowerCase().indexOf(key.charAt(i)) }; });
      var maxAt = 0, maxAfter = 0;
      rows.forEach(function (r) { maxAt = Math.max(maxAt, r.at); maxAfter = Math.max(maxAfter, r.w.length - r.at); });
      var cols = maxAt + maxAfter;
      var html = "";
      rows.forEach(function (r, ri) {
        html += '<div class="cwrow"><div class="cwclue">' + ic(r.e) + '</div>';
        for (var c = 0; c < cols; c++) {
          var j = c - (maxAt - r.at);
          if (j < 0 || j >= r.w.length) html += '<div class="cwgap"></div>';
          else html += '<input class="cw' + (j === r.at ? " key" : "") + '" maxlength="1" data-r="' + ri + '" data-j="' + j + '" autocomplete="off" autocapitalize="off" spellcheck="false">';
        }
        html += '</div>';
      });
      var box = document.getElementById("cross");
      box.innerHTML = html;
      var inputs = Array.prototype.slice.call(box.querySelectorAll("input"));
      function at(r, j) { return box.querySelector('input[data-r="' + r + '"][data-j="' + j + '"]'); }
      inputs.forEach(function (inp) {
        var r = +inp.getAttribute("data-r"), j = +inp.getAttribute("data-j");
        inp.oninput = function () { inp.classList.remove("bad"); if (inp.value) { var nx = at(r, j + 1); if (nx) nx.focus(); } };
        inp.onkeydown = function (e) { if (e.key === "Backspace" && !inp.value) { var pv = at(r, j - 1); if (pv) pv.focus(); } };
      });
      if (inputs[0]) inputs[0].focus();
      var activeCell = inputs[0] || null;
      inputs.forEach(function (inp) { inp.setAttribute("inputmode", "none"); inp.onfocus = inp.onclick = function () { activeCell = inp; }; });
      virtualKeyboard(document.getElementById("vk"), function (ch) {
        var c = activeCell || inputs[0]; if (!c) return;
        c.value = ch; c.classList.remove("bad");
        var nx = at(+c.getAttribute("data-r"), +c.getAttribute("data-j") + 1); if (nx) { activeCell = nx; nx.focus(); } else c.focus();
      }, function () {
        var c = activeCell || inputs[0]; if (!c) return;
        if (c.value) { c.value = ""; c.focus(); }
        else { var pv = at(+c.getAttribute("data-r"), +c.getAttribute("data-j") - 1); if (pv) { pv.value = ""; activeCell = pv; pv.focus(); } }
      }, false);
      document.getElementById("cwcheck").onclick = function () {
        var wrong = 0;
        inputs.forEach(function (inp) {
          var r = +inp.getAttribute("data-r"), j = +inp.getAttribute("data-j");
          if (norm(inp.value) !== norm(rows[r].w.charAt(j))) { wrong++; inp.classList.add("bad"); inp.value = ""; }
        });
        if (wrong === 0) answer(true); else answer(false);
      };
    }

    function answer(ok) {
      var q = qs[st.i];
      if (ok) {
        var last = st.i + 1 >= qs.length;
        showReward(last ? "win" : "ok", function () {
          st.i++;
          if (st.i >= qs.length) finish(); else render();
        });
      } else {
        st.mistakes++; st.wrong++;
        showReward("bad", function () {
          if (st.wrong >= 2 && q.hint) {
            var hn = document.getElementById("hint");
            if (hn) hn.innerHTML = '<div class="hint">💡 ' + esc(q.hint) + '</div>';
          }
          var ti = document.getElementById("typein"); if (ti) ti.focus();
          if (st.onWrong) { var f = st.onWrong; st.onWrong = null; f(); }
        });
      }
    }

    function finish() {
      saveTask(topic.id, task.id, st.mistakes);
      var n = taskStars(st.mistakes);
      var h = topbar() + '<div class="result"><h1>Задание готово!</h1><div class="stars">' + starStr(n) + '</div>' +
        '<p class="sub">' + (st.mistakes === 0 ? "Без ошибок! Отлично!" : "Ошибок: " + st.mistakes + ". Можно попробовать ещё раз и получить больше звёзд.") + '</p>' +
        '<div class="actions"><button class="btn" id="again">↻ Ещё раз</button>';
      if (ti + 1 < topic.tasks.length) h += '<button class="btn primary" id="next">Дальше →</button>';
      h += '<button class="btn" id="list">К заданиям</button></div></div>';
      app.innerHTML = h;
      wireTop();
      document.getElementById("again").onclick = function () { runTask(topic, ti); };
      var nx = document.getElementById("next"); if (nx) nx.onclick = function () { runTask(topic, ti + 1); };
      document.getElementById("list").onclick = function () { screenTasks(topic); };
    }

    render();
  }

  /* ---------- запуск: подгружаем файлы тем ---------- */
  function loadTopics(done) {
    var files = (window.TOPIC_FILES || []).slice();
    (function next() {
      var f = files.shift();
      if (!f) return done();
      var s = document.createElement("script");
      s.src = "topics/" + f;
      s.onload = s.onerror = next;
      document.head.appendChild(s);
    })();
  }
  loadTopics(screenProfiles);
})();
