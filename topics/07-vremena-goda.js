// Тема 7: Времена года. 5 страниц со словами и 50 заданий.
// Слова и фразы с картинками, соединить, собрать слово, кроссворд, составить фразу.
//
// Чтобы добавить слово: допиши его в список сезона (СЛОВО, эмодзи).
// Чтобы добавить фразу: допиши в PH (текст, эмодзи, сезон, глагол, две неправильные формы глагола).
(function () {
  function mk(s, a) { return a.map(function (x) { return { w: x[0], e: x[1], s: s }; }); }
  var Z = mk("з", [["снег", "❄️"], ["мороз", "⛄"], ["лыжи", "🎿"], ["санки", "🛷"], ["коньки", "⛸️"], ["шарф", "🧣"], ["варежки", "🧤"], ["ёлка", "🎄"], ["подарок", "🎁"], ["лёд", "svg:лёд"], ["метель", "🌨️"]]);
  var V = mk("в", [["тюльпан", "🌷"], ["капля", "💧"], ["радуга", "🌈"], ["птица", "🐦"], ["бабочка", "🦋"], ["пчела", "🐝"], ["трава", "🌱"], ["гнездо", "svg:гнездо"], ["солнце", "☀️"], ["цыплёнок", "🐥"]]);
  var L = mk("л", [["море", "🌊"], ["пляж", "🏖️"], ["арбуз", "🍉"], ["мороженое", "🍦"], ["жара", "🌡️"], ["шорты", "svg:шорты"], ["кепка", "🧢"], ["клубника", "🍓"], ["палатка", "⛺"], ["костёр", "🔥"], ["велосипед", "🚲"]]);
  var O = mk("о", [["лист", "🍂"], ["дождь", "🌧️"], ["зонт", "☂️"], ["гриб", "🍄"], ["ветер", "💨"], ["тыква", "🎃"], ["яблоко", "🍎"], ["виноград", "🍇"], ["туман", "🌫️"], ["сапоги", "👢"], ["школа", "🏫"]]);
  var ALLW = Z.concat(V, L, O);
  var BY = {}; ALLW.forEach(function (o) { BY[o.w] = o; });
  function names(a) { return a.map(function (x) { return BY[x]; }); }
  function take(l, s, n) { var r = []; for (var i = 0; i < n; i++) r.push(l[(s + i) % l.length]); return r; }
  function mixed(s, n) { // слова из разных времён года по очереди
    var r = [], lists = [Z, V, L, O];
    for (var i = 0; i < n; i++) r.push(lists[i % 4][(s + Math.floor(i / 4)) % lists[i % 4].length]);
    return r;
  }

  var SEASON = { "з": "ЗИМА", "в": "ВЕСНА", "л": "ЛЕТО", "о": "ОСЕНЬ" };
  var S_BASKETS = [{ id: "з", label: "☃️ ЗИМА" }, { id: "в", label: "🌸 ВЕСНА" }, { id: "л", label: "🌴 ЛЕТО" }, { id: "о", label: "🍁 ОСЕНЬ" }];
  var S_OPTS = ["ЗИМА", "ВЕСНА", "ЛЕТО", "ОСЕНЬ"];

  // Фразы: [текст, эмодзи, сезон, глагол, неправильные формы]
  var PH = {
    "з": [["снег идёт", "❄️", "идёт", ["идут", "иду"]], ["дети катаются на санках", "🛷", "катаются", ["катается", "катаюсь"]], ["мы катаемся на лыжах", "🎿", "катаемся", ["катаются", "катаюсь"]],
      ["я надеваю шарф", "🧣", "надеваю", ["надевает", "надеваем"]], ["ёлка стоит дома", "🎄", "стоит", ["стоят", "стою"]], ["лёд блестит", "svg:лёд", "блестит", ["блестят", "блестишь"]]],
    "в": [["снег тает", "💧", "тает", ["тают", "таю"]], ["птицы поют", "🐦", "поют", ["поёт", "пою"]], ["трава растёт", "🌱", "растёт", ["растут", "расту"]],
      ["цветы цветут", "🌷", "цветут", ["цветёт", "цвету"]], ["бабочка летает", "🦋", "летает", ["летают", "летаю"]], ["радуга появляется", "🌈", "появляется", ["появляются", "появляюсь"]]],
    "л": [["солнце светит", "☀️", "светит", ["светят", "свечу"]], ["мы плаваем в море", "🌊", "плаваем", ["плавают", "плаваю"]], ["мы едим арбуз", "🍉", "едим", ["едят", "ем"]],
      ["мы едим мороженое", "🍦", "едим", ["едят", "ем"]], ["горит костёр", "🔥", "горит", ["горят", "горю"]], ["дети играют на пляже", "🏖️", "играют", ["играет", "играю"]]],
    "о": [["дождь идёт", "🌧️", "идёт", ["идут", "иду"]], ["ветер дует", "💨", "дует", ["дуют", "дую"]], ["листья падают", "🍂", "падают", ["падает", "падаю"]],
      ["я иду в школу", "🏫", "иду", ["идёт", "идут"]], ["мы собираем грибы", "🍄", "собираем", ["собирают", "собираю"]], ["я беру зонт", "☂️", "беру", ["берёт", "берут"]]]
  };
  var PHL = [];
  ["з", "в", "л", "о"].forEach(function (s) { PH[s].forEach(function (p) { PHL.push({ t: p[0], e: p[1], s: s, v: p[2], wr: p[3] }); }); });
  function phs(s) { return PHL.filter(function (p) { return p.s === s; }); }
  function phMix(start, n) { var r = [], ss = ["з", "в", "л", "о"]; for (var i = 0; i < n; i++) { var l = phs(ss[i % 4]); r.push(l[(start + Math.floor(i / 4)) % l.length]); } return r; }

  var cnt = {};
  function T(b) { cnt[b] = (cnt[b] || 0) + 1; return b + " " + cnt[b]; }
  var tasks = [], n = 0;
  function add(t) { t.id = "v" + (n++); tasks.push(t); }

  /* ---------- слова ---------- */
  function matchT(prefix, rounds) {
    add({
      type: "match", title: T(prefix + ": соедини картинку и слово"), instruction: "Соедини картинку и слово. Нажми на картинку, потом на слово.",
      items: rounds.map(function (r) { return { pairs: r.map(function (o) { return { e: o.e, w: o.w }; }) }; })
    });
  }
  function pickT(prefix, objs, pool, hard) {
    var N = pool.length;
    add({
      type: "pick", title: T(prefix + ": что это?"), instruction: "Посмотри на картинку. Выбери слово.",
      items: objs.map(function (o) {
        var i = pool.indexOf(o), a = hard ? 13 : 3, b = hard ? 29 : 7;
        return { prompt: o.e, say: o.w, options: [o.w, pool[(i + a) % N].w, pool[(i + b) % N].w], answer: o.w };
      })
    });
  }
  function listenT(prefix, objs, pool) {
    var N = pool.length;
    add({
      type: "listen-pick", title: T(prefix + ": послушай и найди"), instruction: "Нажми на динамик и послушай слово. Выбери картинку.",
      items: objs.map(function (o) {
        var i = pool.indexOf(o);
        return { say: o.w, options: [o.e, pool[(i + 2) % N].e, pool[(i + 5) % N].e, pool[(i + 8) % N].e], answer: o.e };
      })
    });
  }
  function buildT(prefix, objs) {
    add({
      type: "build-word", title: T(prefix + ": собери слово"), instruction: "Нажимай на буквы по порядку и собери слово.",
      items: objs.map(function (o) { return { emoji: o.e, answer: o.w }; })
    });
  }
  function typeT(prefix, objs) {
    add({
      type: "type", title: T(prefix + ": диктант"), instruction: "Посмотри на картинку, послушай слово и напиши его.",
      items: objs.map(function (o) { return { emoji: o.e, answer: o.w }; })
    });
  }
  function crossT(prefix, puzzles) {
    add({
      type: "crossword", title: T(prefix + ": кроссворд"),
      instruction: "Напиши слова по картинкам. В жёлтых клетках получится новое слово.",
      hint: "Каждая буква — в свою клетку. Слово в жёлтых клетках читай сверху вниз.",
      items: puzzles.map(function (p) { return { key: p[0], rows: names(p[1]).map(function (o) { return { e: o.e, w: o.w }; }) }; })
    });
  }
  function sortSeasonT(objs) {
    add({
      type: "sort", title: T("Какое время года? Сортируем слова"), instruction: "Когда это бывает? Выбери время года.",
      hint: "Зимой: снег, мороз. Весной: цветы, птицы. Летом: жара, море. Осенью: дождь, листья.", baskets: S_BASKETS,
      items: objs.map(function (o) { return { word: o.w, emoji: o.e, basket: o.s }; })
    });
  }
  function seasonPickT(objs) {
    add({
      type: "pick", title: T("Когда это бывает?"), instruction: "Посмотри на картинку. Когда это бывает? Выбери время года.", hint: "Зима — снег. Весна — цветы. Лето — жара. Осень — дождь.",
      items: objs.map(function (o) { return { prompt: o.e, sub: o.w, say: o.w, options: S_OPTS, answer: SEASON[o.s], fixed: true }; })
    });
  }
  function oddT(groups) {
    add({
      type: "pick", title: T("Найди лишнее слово"), instruction: "Три слова про одно время года, а одно про другое. Найди лишнее слово.", promptClass: "text",
      hint: "Подумай: когда это бывает?",
      items: groups.map(function (g) { return { prompt: "Какое слово лишнее?", options: g[0].concat(g[1]).map(function (o) { return o.w; }), answer: g[1][0].w }; })
    });
  }

  /* ---------- фразы ---------- */
  var H_PH = "Глагол говорит, что делает предмет: снег идёт, птицы поют, дети катаются.";
  function phPickT(list) {
    add({
      type: "pick", title: T("Выбери фразу к картинке"), instruction: "Посмотри на картинку. Выбери правильную фразу.", hint: H_PH,
      items: list.map(function (p, i) { return { prompt: p.e, options: [p.t, list[(i + 2) % list.length].t, list[(i + 4) % list.length].t], answer: p.t }; })
    });
  }
  function phOrderT(list) {
    add({
      type: "order", title: T("Составь фразу"), instruction: "Нажимай на слова по порядку и составь фразу.", hint: H_PH,
      items: list.map(function (p) { return { emoji: p.e, answer: p.t }; })
    });
  }
  function phFillT(list) {
    add({
      type: "pick", title: T("Вставь глагол"), instruction: "Выбери глагол, который подходит к фразе.", hint: "Смотри на слово перед глаголом: снег — идёт, дети — катаются, я — иду, мы — едим.",
      items: list.map(function (p) { return { prompt: p.e, sub: p.t.replace(p.v, "___"), options: [p.v, p.wr[0], p.wr[1]], answer: p.v }; })
    });
  }
  function phMatchT(rounds) {
    add({
      type: "match", title: T("Соедини картинку и фразу"), instruction: "Соедини картинку и фразу. Нажми на картинку, потом на фразу.",
      items: rounds.map(function (r) { return { pairs: r.map(function (p) { return { e: p.e, w: p.t }; }) }; })
    });
  }
  function phTypeT(list) {
    add({
      type: "type", title: T("Диктант: фраза"), instruction: "Посмотри на картинку, послушай фразу и напиши её.", hint: H_PH,
      items: list.map(function (p) { return { emoji: p.e, answer: p.t }; })
    });
  }
  function phSortT(list) {
    add({
      type: "sort", title: T("Когда так говорят? Сортируем фразы"), instruction: "Когда это бывает? Выбери время года.",
      hint: "Зимой: снег идёт. Весной: птицы поют. Летом: мы плаваем. Осенью: дождь идёт.", baskets: S_BASKETS,
      items: list.map(function (p) { return { word: p.t, emoji: p.e, basket: p.s }; })
    });
  }
  function phSeasonT(list) {
    add({
      type: "pick", title: T("Когда так говорят?"), instruction: "Прочитай фразу. Когда это бывает? Выбери время года.", promptClass: "text",
      items: list.map(function (p) { return { prompt: p.t, say: p.t, options: S_OPTS, answer: SEASON[p.s], fixed: true }; })
    });
  }

  /* ---------- страницы со словами ---------- */
  function cards(l) { return l.map(function (o) { return { e: o.e, w: o.w }; }); }
  add({
    type: "info", title: "Времена года: слова",
    pages: [
      { title: "☃️ Зима", lines: ["Зимой холодно. Идёт снег. Мы катаемся на лыжах и на санках.", "Послушай слова. Нажми на динамик."], examples: cards(Z) },
      { title: "🌸 Весна", lines: ["Весной тает снег. Птицы поют. Цветут цветы.", "Послушай слова. Нажми на динамик."], examples: cards(V) },
      { title: "🌴 Лето", lines: ["Летом жарко. Светит солнце. Мы плаваем в море.", "Послушай слова. Нажми на динамик."], examples: cards(L) },
      { title: "🍁 Осень", lines: ["Осенью идёт дождь. Дует ветер. Падают листья.", "Послушай слова. Нажми на динамик."], examples: cards(O) },
      {
        title: "Фразы: что происходит?",
        lines: ["Слово + глагол = фраза. Глагол говорит, что делает предмет.", "Снег идёт. Птицы поют. Дождь идёт. Мы плаваем в море."],
        examples: [{ e: "❄️", w: "снег идёт" }, { e: "🐦", w: "птицы поют" }, { e: "🌧️", w: "дождь идёт" }, { e: "🌊", w: "мы плаваем в море" }, { e: "🍂", w: "листья падают" }, { e: "🎿", w: "мы катаемся на лыжах" }]
      }
    ]
  });

  /* ---------- 1–20: по временам года ---------- */
  matchT("Зима", [Z.slice(0, 5), Z.slice(5, 10)]);
  pickT("Зима", take(Z, 0, 6), Z);
  listenT("Зима", take(Z, 5, 5), Z);
  buildT("Зима", names(["снег", "лыжи", "санки", "шарф", "лёд"]));
  crossT("Зима", [["зима", ["мороз", "лыжи", "метель", "санки"]]]);

  matchT("Весна", [V.slice(0, 5), V.slice(5, 10)]);
  pickT("Весна", take(V, 0, 6), V);
  listenT("Весна", take(V, 5, 5), V);
  buildT("Весна", names(["трава", "пчела", "капля", "птица", "гнездо"]));
  crossT("Весна", [["весна", ["трава", "гнездо", "солнце", "тюльпан", "капля"]]]);

  matchT("Лето", [L.slice(0, 5), L.slice(5, 10)]);
  pickT("Лето", take(L, 0, 6), L);
  listenT("Лето", take(L, 5, 5), L);
  buildT("Лето", names(["море", "пляж", "арбуз", "шорты", "кепка"]));
  crossT("Лето", [["лето", ["клубника", "море", "шорты", "костёр"]]]);

  matchT("Осень", [O.slice(0, 5), O.slice(5, 10)]);
  pickT("Осень", take(O, 0, 6), O);
  listenT("Осень", take(O, 5, 5), O);
  buildT("Осень", names(["лист", "зонт", "гриб", "ветер", "дождь"]));
  crossT("Осень", [["осень", ["зонт", "сапоги", "ветер", "туман", "дождь"]]]);

  /* ---------- 21–29: все слова вместе ---------- */
  sortSeasonT(mixed(0, 12));
  seasonPickT(mixed(3, 8));
  oddT([[take(Z, 0, 3), [V[2]]], [take(V, 3, 3), [O[1]]], [take(L, 2, 3), [Z[3]]], [take(O, 0, 3), [L[1]]], [take(Z, 5, 3), [O[4]]], [take(L, 6, 3), [V[0]]]]);
  matchT("Все времена года", [mixed(4, 6), mixed(8, 6)]);
  listenT("Все времена года", mixed(6, 6), ALLW);
  buildT("Все времена года", names(["санки", "бабочка", "арбуз", "тыква", "радуга", "коньки"]));
  typeT("Все времена года", mixed(10, 6));
  crossT("Все времена года", [["год", ["гнездо", "море", "дождь"]], ["снег", ["санки", "коньки", "метель", "гриб"]]]);
  pickT("Все времена года", mixed(2, 8), ALLW, true);

  /* ---------- 30–50: фразы с глаголами ---------- */
  phPickT(phs("з"));
  phPickT(phs("в"));
  phPickT(phs("л"));
  phPickT(phs("о"));
  phOrderT(phs("з").slice(0, 5));
  phOrderT(phs("в").slice(0, 5));
  phOrderT(phs("л").slice(0, 5));
  phOrderT(phs("о").slice(0, 5));
  phFillT(phs("з"));
  phFillT(phs("в"));
  phFillT(phs("л"));
  phFillT(phs("о"));
  phMatchT([phs("з").slice(0, 3).concat(phs("в").slice(0, 2)), phs("з").slice(3, 6).concat(phs("в").slice(2, 4))]);
  phMatchT([phs("л").slice(0, 3).concat(phs("о").slice(0, 2)), phs("л").slice(3, 6).concat(phs("о").slice(2, 4))]);
  phTypeT(phMix(0, 6));
  phSortT(phMix(0, 12));
  phSortT(phMix(1, 12));
  phSeasonT(phMix(2, 8));
  phTypeT(phMix(1, 6));
  phOrderT(phMix(3, 6));
  phPickT(phMix(2, 8));

  window.TOPICS.push({
    id: "vremena-goda",
    title: "Времена года",
    subtitle: "Слова и фразы",
    icon: "🍁",
    tasks: tasks
  });
})();
