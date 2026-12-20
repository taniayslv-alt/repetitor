// Тема 1: Существительные. Еда.
// Типы заданий: listen-pick, pick, sort, fill-letter, build-word, type
window.TOPICS.push({
  id: "eda",
  title: "Еда",
  subtitle: "Существительные",
  icon: "🍎",
  tasks: [
    {
      id: "t1", type: "listen-pick", title: "Послушай и найди",
      instruction: "Нажми на динамик и послушай слово. Выбери картинку.",
      items: [
        { say: "яблоко", options: ["🍎", "🍌", "🥕", "🧀"], answer: "🍎" },
        { say: "хлеб", options: ["🥛", "🍞", "🐟", "🍋"], answer: "🍞" },
        { say: "рыба", options: ["🐟", "🥚", "🍐", "🥒"], answer: "🐟" },
        { say: "молоко", options: ["🍹", "🍵", "🥛", "💧"], answer: "🥛" },
        { say: "морковь", options: ["🍅", "🥕", "🥦", "🍌"], answer: "🥕" }
      ]
    },
    {
      id: "t2", type: "pick", title: "Что это?",
      instruction: "Посмотри на картинку. Выбери слово.",
      items: [
        { prompt: "🧀", say: "сыр", options: ["суп", "сыр", "сок"], answer: "сыр" },
        { prompt: "🥒", say: "огурец", options: ["огурец", "лимон", "банан"], answer: "огурец" },
        { prompt: "🥚", say: "яйцо", options: ["яблоко", "яйцо", "мясо"], answer: "яйцо" },
        { prompt: "🍐", say: "груша", options: ["груша", "каша", "рыба"], answer: "груша" },
        { prompt: "🍦", say: "мороженое", options: ["молоко", "мороженое", "морковь"], answer: "мороженое" }
      ]
    },
    {
      id: "t3", type: "sort", title: "Он, она или оно?",
      instruction: "Куда подходит слово? Выбери: ОН, ОНА или ОНО.",
      hint: "Слово кончается на -а или -я? Это ОНА. На -о или -е? Это ОНО. Нет окончания? Это ОН.",
      baskets: [
        { id: "он", label: "ОН" },
        { id: "она", label: "ОНА" },
        { id: "оно", label: "ОНО" }
      ],
      items: [
        { word: "хлеб", emoji: "🍞", basket: "он" },
        { word: "каша", emoji: "🥣", basket: "она" },
        { word: "молоко", emoji: "🥛", basket: "оно" },
        { word: "сыр", emoji: "🧀", basket: "он" },
        { word: "рыба", emoji: "🐟", basket: "она" },
        { word: "яблоко", emoji: "🍎", basket: "оно" },
        { word: "суп", emoji: "🍲", basket: "он" },
        { word: "груша", emoji: "🍐", basket: "она" },
        { word: "яйцо", emoji: "🥚", basket: "оно" }
      ]
    },
    {
      id: "t4", type: "pick", title: "Единственное и множественное число",
      instruction: "Один предмет — единственное число. Несколько предметов — множественное число. Посмотри на картинку и выбери слово.",
      hint: "После букв г, к, х, ж, ш, ч, щ пишем И, а не Ы.",
      items: [
        { prompt: "🍌 🍌 🍌", sub: "Это …", options: ["бананы", "банана", "бананов"], answer: "бананы" },
        { prompt: "🍐 🍐 🍐", sub: "Это …", options: ["грушы", "груши", "грушаы"], answer: "груши" },
        { prompt: "🥒 🥒 🥒", sub: "Это …", options: ["огурецы", "огурцы", "огурци"], answer: "огурцы" },
        { prompt: "🍎 🍎 🍎", sub: "Это …", options: ["яблокы", "яблоко", "яблоки"], answer: "яблоки" },
        { prompt: "🍅 🍅 🍅", sub: "Это …", options: ["помидоры", "помидори", "помидора"], answer: "помидоры" }
      ],
      promptClass: "emoji"
    },
    {
      id: "t5", type: "fill-letter", title: "Вставь букву",
      instruction: "Какая буква потерялась? Нажми на динамик и послушай слово.",
      hint: "Безударную гласную слышно плохо. Запомни, как пишется слово.",
      items: [
        { word: "м_локо", full: "молоко", options: ["а", "о"], answer: "о" },
        { word: "к_пуста", full: "капуста", options: ["а", "о"], answer: "а" },
        { word: "п_мидор", full: "помидор", options: ["а", "о"], answer: "о" },
        { word: "к_ртошка", full: "картошка", options: ["а", "о"], answer: "а" },
        { word: "л_мон", full: "лимон", options: ["и", "е"], answer: "и" }
      ]
    },
    {
      id: "t6", type: "build-word", title: "Собери слово",
      instruction: "Нажимай на буквы по порядку и собери слово.",
      items: [
        { emoji: "🍲", answer: "суп" },
        { emoji: "🧀", answer: "сыр" },
        { emoji: "🍵", answer: "чай" },
        { emoji: "🍞", answer: "хлеб" },
        { emoji: "🍋", answer: "лимон" }
      ]
    },
    {
      id: "t7", type: "sort", title: "Едят или пьют?",
      instruction: "Что мы едим, а что пьём? Выбери.",
      baskets: [
        { id: "едят", label: "🍽️ ЕДЯТ" },
        { id: "пьют", label: "🥤 ПЬЮТ" }
      ],
      items: [
        { word: "суп", emoji: "🍲", basket: "едят" },
        { word: "сок", emoji: "🍹", basket: "пьют" },
        { word: "хлеб", emoji: "🍞", basket: "едят" },
        { word: "чай", emoji: "🍵", basket: "пьют" },
        { word: "каша", emoji: "🥣", basket: "едят" },
        { word: "вода", emoji: "💧", basket: "пьют" },
        { word: "сыр", emoji: "🧀", basket: "едят" },
        { word: "молоко", emoji: "🥛", basket: "пьют" }
      ]
    },
    {
      id: "t8", type: "sort", title: "Фрукты или овощи?",
      instruction: "Это фрукт или овощ? Выбери.",
      baskets: [
        { id: "фрукты", label: "🍎 ФРУКТЫ" },
        { id: "овощи", label: "🥕 ОВОЩИ" }
      ],
      items: [
        { word: "яблоко", emoji: "🍎", basket: "фрукты" },
        { word: "огурец", emoji: "🥒", basket: "овощи" },
        { word: "банан", emoji: "🍌", basket: "фрукты" },
        { word: "помидор", emoji: "🍅", basket: "овощи" },
        { word: "груша", emoji: "🍐", basket: "фрукты" },
        { word: "морковь", emoji: "🥕", basket: "овощи" },
        { word: "лимон", emoji: "🍋", basket: "фрукты" },
        { word: "капуста", emoji: "🥦", basket: "овощи" }
      ]
    },
    {
      id: "t9", type: "pick", title: "Мой, моя или моё?",
      instruction: "Выбери правильное слово. Вспомни задание про ОН, ОНА, ОНО.",
      hint: "ОН → мой. ОНА → моя. ОНО → моё.",
      promptClass: "text",
      items: [
        { prompt: "___ суп", say: "суп", options: ["мой", "моя", "моё"], answer: "мой" },
        { prompt: "___ каша", say: "каша", options: ["мой", "моя", "моё"], answer: "моя" },
        { prompt: "___ молоко", say: "молоко", options: ["мой", "моя", "моё"], answer: "моё" },
        { prompt: "___ груша", say: "груша", options: ["мой", "моя", "моё"], answer: "моя" },
        { prompt: "___ сыр", say: "сыр", options: ["мой", "моя", "моё"], answer: "мой" },
        { prompt: "___ яблоко", say: "яблоко", options: ["мой", "моя", "моё"], answer: "моё" }
      ]
    },
    {
      id: "t10", type: "type", title: "Диктант",
      instruction: "Нажми на динамик, послушай слово и напиши его.",
      items: [
        { emoji: "🍞", answer: "хлеб" },
        { emoji: "🐟", answer: "рыба" },
        { emoji: "🥛", answer: "молоко" },
        { emoji: "🍌", answer: "банан" },
        { emoji: "🥚", answer: "яйцо" }
      ]
    }
  ]
});
