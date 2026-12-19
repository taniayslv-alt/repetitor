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
    h += backFn ? '<button class="btn small" id="back">← ' + esc(backLabel) + '</button>' : '<span></span>';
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
    topic.tasks.forEach(function (t, i) {
      var d = tp[t.id];
      h += '<button class="task-row' + (d ? " done" : "") + '" data-i="' + i + '"><span class="num">' + (d ? "✓" : i + 1) + '</span><span class="tt">' + esc(t.title) +
        '</span><span class="stars">' + (d ? starStr(taskStars(d.mistakes)) : "") + '</span></button>';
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
        qs.push({ kind: "choice", prompt: it.emoji + " " + it.word, promptClass: "text", say: it.word, options: baskets, answer: idToLabel[it.basket], basket: true, hint: task.hint });
      });
    } else if (task.type === "build-word") {
      task.items.forEach(function (it) { qs.push({ kind: "build", prompt: it.emoji, promptClass: "emoji", say: it.answer, answer: it.answer, hint: task.hint }); });
    } else if (task.type === "type") {
      task.items.forEach(function (it) { qs.push({ kind: "type", prompt: it.emoji, promptClass: "emoji", say: it.answer, answer: it.answer, hint: task.hint, autoSay: true }); });
    } else if (task.type === "fill-letter") {
      task.items.forEach(function (it) { qs.push({ kind: "choice", prompt: it.word, promptClass: "text", say: it.full, options: it.options, answer: it.answer, shuffle: true, hint: task.hint, autoSay: true }); });
    } else if (task.type === "listen-pick") {
      task.items.forEach(function (it) { qs.push({ kind: "choice", prompt: "🔊", promptClass: "emoji", say: it.say, options: it.options, answer: it.answer, shuffle: true, big: true, hint: task.hint, autoSay: true, listen: true }); });
    } else { // pick
      task.items.forEach(function (it) {
        qs.push({ kind: "choice", prompt: it.prompt, promptClass: isEmoji(it.prompt) && it.prompt.length < 5 ? "emoji" : (task.promptClass || "text"), say: it.say, options: it.options, answer: it.answer, shuffle: true, hint: it.hint || task.hint });
      });
    }
    return qs;
  }

  /* ---------- прохождение задания ---------- */
  function runTask(topic, ti) {
    var task = topic.tasks[ti];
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
      else {
        h += '<div class="prompt ' + (q.promptClass || "") + '">' + esc(q.prompt) + '</div>';
        if (q.say) h += '<div><button class="say" id="say-q" title="Послушать">🔊</button></div><br>';
      }
      if (q.kind === "choice") {
        h += '<div class="options">';
        var opts = q.shuffle ? shuffle(q.options) : q.options;
        opts.forEach(function (o) { h += '<button class="opt' + (q.big ? " big" : "") + (q.basket ? " basket" : "") + '" data-v="' + esc(o) + '">' + esc(o) + '</button>'; });
        h += '</div>';
      } else if (q.kind === "build") {
        h += '<div class="slots" id="slots"></div><div class="options" id="pool"></div><div class="actions"><button class="btn small" id="erase">⌫ Стереть</button></div>';
      } else if (q.kind === "type") {
        h += '<input class="typein" id="typein" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="actions"><button class="btn primary" id="check">Проверить</button></div>';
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
      } else if (q.kind === "type") {
        var inp = document.getElementById("typein");
        inp.focus();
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
