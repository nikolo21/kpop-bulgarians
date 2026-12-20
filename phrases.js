/* ------------------------------------------------------------------
   STAGES 2 TO 4: PHRASES, SENTENCES AND STORIES
   Stage 1 is the words in words.js.

   STAGES       : the 4 stages. "char" is the new star (doll) that a
                  stage gives when it opens.
   STAGE_TOPICS : the lessons of stages 2 to 4.
   TILES        : the small word parts that the phrases are made of,
                  when the part is not already a word in words.js.
                  Each tile has a picture and a sound (id = sound name).
   PHRASES      : the phrases, sentences and story pages.
                  parts : the tiles in the correct order (ids from
                          TILES or from words.js)
                  scene : the picture. A text is an emoji.
                          {e:"🍎", n:3} = 3 apples.
                          {doll:"zvezda"} = a doll from dolls.js.
   To add a phrase, copy a line and change it.
------------------------------------------------------------------- */

window.STAGES = [
  { n: 1, id: "words",     en: "Words",     bg: "Думи",      pic: "⭐" },
  { n: 2, id: "phrases",   en: "Phrases",   bg: "Фрази",     pic: "🧩", char: "perla" },
  { n: 3, id: "sentences", en: "Sentences", bg: "Изречения", pic: "💬", char: "tsveta" },
  { n: 4, id: "stories",   en: "Stories",   bg: "Приказки",  pic: "📖", char: "kometa" }
];

window.STAGE_TOPICS = [
  { id: "ph-colour", stage: 2, kind: "phrases",   en: "Colours and things", bg: "Цветни неща",             pic: "🍎", tint: "#ff5f7e" },
  { id: "ph-count",  stage: 2, kind: "phrases",   en: "How many?",          bg: "Колко?",                  pic: "🧸", tint: "#63d34a" },
  { id: "se-who",    stage: 3, kind: "sentences", en: "Who does what?",     bg: "Кой какво прави?",        pic: "🐱", tint: "#21c4d6" },
  { id: "se-me",     stage: 3, kind: "sentences", en: "Me!",                bg: "Аз",                      pic: "🙋‍♀️", tint: "#b468d8" },
  { id: "st-mimi",   stage: 4, kind: "story",     en: "Mimi the cat",       bg: "Котката Мими",            pic: "🐱", tint: "#ffb23e" },
  { id: "st-party",  stage: 4, kind: "story",     en: "Maria's birthday",  bg: "Рожденият ден на Мария", pic: "🎂", tint: "#ec407a" },
  { id: "ph-size",   stage: 2, kind: "phrases",   en: "Big and small",      bg: "Голямо и малко",          pic: "🐘", tint: "#ff8a4c" },
  { id: "se-do",     stage: 3, kind: "sentences", en: "What are they doing?", bg: "Какво правят?",         pic: "🐦", tint: "#38b6ff" },
  { id: "st-rain", stage: 4, kind: "story", en: "Rainy day", bg: "Дъждовен ден", pic: "🌧️", tint: "#38b6ff" },
  { id: "st-zoo", stage: 4, kind: "story", en: "At the zoo", bg: "В зоопарка", pic: "🦁", tint: "#ffb300" },
  { id: "st-snow", stage: 4, kind: "story", en: "The snowman", bg: "Снежният човек", pic: "⛄", tint: "#4ea8ff" },
  { id: "st-beach", stage: 4, kind: "story", en: "At the seaside", bg: "На морето", pic: "🏖️", tint: "#1fa3e0" },
  { id: "st-bear", stage: 4, kind: "story", en: "The little bear", bg: "Малкото мече", pic: "🐻", tint: "#a0673a" },
  { id: "st-bike", stage: 4, kind: "story", en: "The new bike", bg: "Новото колело", pic: "🚲", tint: "#ff62c0" },
  { id: "st-garden", stage: 4, kind: "story", en: "In the garden", bg: "В градината", pic: "🥕", tint: "#7cc242" },
  { id: "st-puppy", stage: 4, kind: "story", en: "The lost puppy", bg: "Изгубеното кученце", pic: "🐶", tint: "#ff9f43" },
  { id: "st-rocket", stage: 4, kind: "story", en: "The rocket", bg: "Ракетата", pic: "🚀", tint: "#6273d9" },
  { id: "st-bedtime", stage: 4, kind: "story", en: "Bedtime", bg: "Време за сън", pic: "🌙", tint: "#7e57c2" }
];

/* Tile words. They are in the studio topic "Tile words". */
window.TILES = [
  { id: "t-chervena", bg: "червена",  tr: "cher-VEH-na",  en: "red",         color: "#ef2d3f" },
  { id: "t-zelena",   bg: "зелена",   tr: "zeh-LEH-na",   en: "green",       color: "#2bb84a" },
  { id: "t-sinya",    bg: "синя",     tr: "SEEN-ya",      en: "blue",        color: "#2b6bff" },
  { id: "t-zhalt",    bg: "жълт",     tr: "zhult",        en: "yellow",      color: "#ffd61f" },
  { id: "t-cherna",   bg: "черна",    tr: "CHER-na",      en: "black",       color: "#1d1b22" },
  { id: "t-edna",     bg: "една",     tr: "ed-NA",        en: "one",         num: 1 },
  { id: "t-dva",      bg: "два",      tr: "dva",          en: "two",         num: 2 },
  { id: "t-yabalki",  bg: "ябълки",   tr: "YA-bul-kee",   en: "apples",      scene: [{ e: "🍎", n: 2 }] },
  { id: "t-kotki",    bg: "котки",    tr: "KOT-kee",      en: "cats",        scene: [{ e: "🐱", n: 2 }] },
  { id: "t-kucheta",  bg: "кучета",   tr: "KOO-cheh-ta",  en: "dogs",        scene: [{ e: "🐶", n: 2 }] },
  { id: "t-zvezdi",   bg: "звезди",   tr: "zvez-DEE",     en: "stars",       scene: [{ e: "⭐", n: 2 }] },
  { id: "t-ribi",     bg: "риби",     tr: "REE-bee",      en: "fish (many)", scene: [{ e: "🐟", n: 2 }] },
  { id: "t-balona",   bg: "балона",   tr: "ba-LO-na",     en: "balloons",    scene: [{ e: "🎈", n: 2 }] },
  { id: "t-mecheta",  bg: "мечета",   tr: "MEH-cheh-ta",  en: "teddy bears", scene: [{ e: "🧸", n: 2 }] },
  { id: "t-kotkata",  bg: "котката",  tr: "KOT-ka-ta",    en: "the cat",     pic: "🐱" },
  { id: "t-kucheto",  bg: "кучето",   tr: "KOO-cheh-to",  en: "the dog",     pic: "🐶" },
  { id: "t-bebeto",   bg: "бебето",   tr: "BEH-beh-to",   en: "the baby",    pic: "👶" },
  { id: "t-ribata",   bg: "рибата",   tr: "REE-ba-ta",    en: "the fish",    pic: "🐟" },
  { id: "t-spi",      bg: "спи",      tr: "spee",         en: "sleeps",      pic: "💤" },
  { id: "t-ticha",    bg: "тича",     tr: "TEE-cha",      en: "runs",        pic: "🏃" },
  { id: "t-pee",      bg: "пее",      tr: "PEH-eh",       en: "sings",       pic: "🎤" },
  { id: "t-chete",    bg: "чете",     tr: "cheh-TEH",     en: "reads",       pic: "📖" },
  { id: "t-pluva",    bg: "плува",    tr: "PLOO-va",      en: "swims",       pic: "🌊" },
  { id: "t-tantsuva", bg: "танцува",  tr: "tan-TSOO-va",  en: "dances",      pic: "💃" },
  { id: "t-yade",     bg: "яде",      tr: "ya-DEH",       en: "eats",        pic: "🍽️" },
  { id: "t-az",       bg: "аз",       tr: "az",           en: "I",           pic: "🙋‍♀️" },
  { id: "t-obicham",  bg: "обичам",   tr: "o-BEE-cham",   en: "I love",      pic: "🥰" },
  /* added 2026-12-20: big and small, what are they doing */
  { id: "t-golyam", bg: "голям", tr: "go-LYAM", en: "big", pic: "🐘" },
  { id: "t-golyama", bg: "голяма", tr: "go-LYA-ma", en: "big", pic: "🐘" },
  { id: "t-golyamo", bg: "голямо", tr: "go-LYA-mo", en: "big", pic: "🐘" },
  { id: "t-malak", bg: "малък", tr: "MA-luk", en: "small", pic: "🐭" },
  { id: "t-malka", bg: "малка", tr: "MAL-ka", en: "small", pic: "🐭" },
  { id: "t-malko", bg: "малко", tr: "MAL-ko", en: "small", pic: "🐭" },
  { id: "t-ptitsata", bg: "птицата", tr: "PTEE-tsa-ta", en: "the bird", pic: "🐦" },
  { id: "t-leti", bg: "лети", tr: "leh-TEE", en: "flies", pic: "🕊️" },
  { id: "t-konyat", bg: "конят", tr: "KO-nyat", en: "the horse", pic: "🐴" },
  { id: "t-maymunata", bg: "маймуната", tr: "may-MOO-na-ta", en: "the monkey", pic: "🐵" },
  { id: "t-mechkata", bg: "мечката", tr: "MECH-ka-ta", en: "the bear", pic: "🐻" },
  { id: "t-slonat", bg: "слонът", tr: "SLO-nut", en: "the elephant", pic: "🐘" },
  { id: "t-pie", bg: "пие", tr: "PEE-eh", en: "drinks", pic: "🥤" },
  { id: "t-plache", bg: "плаче", tr: "PLA-cheh", en: "cries", pic: "😭" },
  { id: "t-delfinat", bg: "делфинът", tr: "del-FEE-nut", en: "the dolphin", pic: "🐬" },
  { id: "t-skacha", bg: "скача", tr: "SKA-cha", en: "jumps", pic: "🤸‍♀️" },
  { id: "t-lae", bg: "лае", tr: "LA-eh", en: "barks", pic: "🐕" },
  { id: "t-gotvi", bg: "готви", tr: "GOT-vee", en: "cooks", pic: "🍳" }
];
window.TILES.forEach(function (t) { t.topic = "tiles"; t.tile = true; });

window.PHRASES = [
  /* Stage 2: colours and things. The colour word changes with the thing (червена ябълка, червено сърце). */
  { id: "p-red-apple",   topic: "ph-colour", bg: "червена ябълка", tr: "cher-VEH-na YA-bul-ka", en: "a red apple",    parts: ["t-chervena", "apple"],  scene: ["🍎"] },
  { id: "p-green-apple", topic: "ph-colour", bg: "зелена ябълка",  tr: "zeh-LEH-na YA-bul-ka",  en: "a green apple",  parts: ["t-zelena", "apple"],    scene: ["🍏"] },
  { id: "p-red-car",     topic: "ph-colour", bg: "червена кола",   tr: "cher-VEH-na ko-LA",     en: "a red car",      parts: ["t-chervena", "car"],    scene: ["🚗"] },
  { id: "p-blue-car",    topic: "ph-colour", bg: "синя кола",      tr: "SEEN-ya ko-LA",         en: "a blue car",     parts: ["t-sinya", "car"],       scene: ["🚙"] },
  { id: "p-red-heart",   topic: "ph-colour", bg: "червено сърце",  tr: "cher-VEH-no sur-TSEH",  en: "a red heart",    parts: ["red", "heart"],         scene: ["❤️"] },
  { id: "p-blue-heart",  topic: "ph-colour", bg: "синьо сърце",    tr: "SEEN-yo sur-TSEH",      en: "a blue heart",   parts: ["blue", "heart"],        scene: ["💙"] },
  { id: "p-yellow-banana", topic: "ph-colour", bg: "жълт банан",   tr: "zhult ba-NAN",          en: "a yellow banana", parts: ["t-zhalt", "banana"],   scene: ["🍌"] },
  { id: "p-black-cat",   topic: "ph-colour", bg: "черна котка",    tr: "CHER-na KOT-ka",        en: "a black cat",    parts: ["t-cherna", "cat"],      scene: ["🐈‍⬛"] },

  /* Stage 2: how many? */
  { id: "c-1-apple",    topic: "ph-count", bg: "една ябълка",   tr: "ed-NA YA-bul-ka",      en: "one apple",        parts: ["t-edna", "apple"],     scene: [{ e: "🍎", n: 1 }] },
  { id: "c-2-apples",   topic: "ph-count", bg: "две ябълки",    tr: "dveh YA-bul-kee",      en: "two apples",       parts: ["two", "t-yabalki"],    scene: [{ e: "🍎", n: 2 }] },
  { id: "c-3-cats",     topic: "ph-count", bg: "три котки",     tr: "tree KOT-kee",         en: "three cats",       parts: ["three", "t-kotki"],    scene: [{ e: "🐱", n: 3 }] },
  { id: "c-2-dogs",     topic: "ph-count", bg: "две кучета",    tr: "dveh KOO-cheh-ta",     en: "two dogs",         parts: ["two", "t-kucheta"],    scene: [{ e: "🐶", n: 2 }] },
  { id: "c-4-stars",    topic: "ph-count", bg: "четири звезди", tr: "CHEH-tee-ree zvez-DEE", en: "four stars",      parts: ["four", "t-zvezdi"],    scene: [{ e: "⭐", n: 4 }] },
  { id: "c-5-fish",     topic: "ph-count", bg: "пет риби",      tr: "pet REE-bee",          en: "five fish",        parts: ["five", "t-ribi"],      scene: [{ e: "🐟", n: 5 }] },
  { id: "c-2-balloons", topic: "ph-count", bg: "два балона",    tr: "dva ba-LO-na",         en: "two balloons",     parts: ["t-dva", "t-balona"],   scene: [{ e: "🎈", n: 2 }] },
  { id: "c-3-teddies",  topic: "ph-count", bg: "три мечета",    tr: "tree MEH-cheh-ta",     en: "three teddy bears", parts: ["three", "t-mecheta"], scene: [{ e: "🧸", n: 3 }] },

  /* Stage 3: who does what? */
  { id: "s-cat-sleeps",    topic: "se-who", bg: "Котката спи.",    tr: "KOT-ka-ta spee",       en: "The cat is sleeping.",   parts: ["t-kotkata", "t-spi"],     scene: ["🐱", "💤"] },
  { id: "s-dog-runs",      topic: "se-who", bg: "Кучето тича.",    tr: "KOO-cheh-to TEE-cha",  en: "The dog is running.",    parts: ["t-kucheto", "t-ticha"],   scene: ["🐶", "🏃"] },
  { id: "s-mum-sings",     topic: "se-who", bg: "Мама пее.",       tr: "MA-ma PEH-eh",         en: "Mum is singing.",        parts: ["mum", "t-pee"],           scene: ["👩", "🎤"] },
  { id: "s-dad-reads",     topic: "se-who", bg: "Татко чете.",     tr: "TAT-ko cheh-TEH",      en: "Dad is reading.",        parts: ["dad", "t-chete"],         scene: ["👨", "📖"] },
  { id: "s-baby-sleeps",   topic: "se-who", bg: "Бебето спи.",     tr: "BEH-beh-to spee",      en: "The baby is sleeping.",  parts: ["t-bebeto", "t-spi"],      scene: ["👶", "💤"] },
  { id: "s-fish-swims",    topic: "se-who", bg: "Рибата плува.",   tr: "REE-ba-ta PLOO-va",    en: "The fish is swimming.",  parts: ["t-ribata", "t-pluva"],    scene: ["🐟", "🌊"] },
  { id: "s-grandma-dances", topic: "se-who", bg: "Баба танцува.",  tr: "BA-ba tan-TSOO-va",    en: "Grandma is dancing.",    parts: ["grandma", "t-tantsuva"],  scene: ["👵", "💃"] },
  { id: "s-cat-eats",      topic: "se-who", bg: "Котката яде.",    tr: "KOT-ka-ta ya-DEH",     en: "The cat is eating.",     parts: ["t-kotkata", "t-yade"],    scene: ["🐱", "🍽️"] },

  /* Stage 3: me! */
  { id: "s-i-eat-apple",    topic: "se-me", bg: "Аз ям ябълка.",       tr: "az yam YA-bul-ka",         en: "I eat an apple.",     parts: ["t-az", "eat", "apple"],          scene: ["🙋‍♀️", "🍽️", "🍎"] },
  { id: "s-i-drink-milk",   topic: "se-me", bg: "Аз пия мляко.",       tr: "az PEE-ya MLYA-ko",        en: "I drink milk.",       parts: ["t-az", "drink", "milk"],         scene: ["🙋‍♀️", "🥤", "🥛"] },
  { id: "s-i-drink-water",  topic: "se-me", bg: "Аз пия вода.",        tr: "az PEE-ya vo-DA",          en: "I drink water.",      parts: ["t-az", "drink", "water"],        scene: ["🙋‍♀️", "🥤", "💧"] },
  { id: "s-i-eat-cake",     topic: "se-me", bg: "Аз ям торта.",        tr: "az yam TOR-ta",            en: "I eat cake.",         parts: ["t-az", "eat", "cake"],           scene: ["🙋‍♀️", "🍽️", "🎂"] },
  { id: "s-i-read-book",    topic: "se-me", bg: "Аз чета книга.",      tr: "az cheh-TA KNEE-ga",       en: "I read a book.",      parts: ["t-az", "read", "book"],          scene: ["🙋‍♀️", "📚", "📖"] },
  { id: "s-i-draw-cat",     topic: "se-me", bg: "Аз рисувам котка.",   tr: "az ree-SOO-vam KOT-ka",    en: "I draw a cat.",       parts: ["t-az", "draw", "cat"],           scene: ["🙋‍♀️", "🖍️", "🐱"] },
  { id: "s-i-love-mum",     topic: "se-me", bg: "Аз обичам мама.",     tr: "az o-BEE-cham MA-ma",      en: "I love Mum.",         parts: ["t-az", "t-obicham", "mum"],      scene: ["🙋‍♀️", "🥰", "👩"] },
  { id: "s-i-love-icecream", topic: "se-me", bg: "Аз обичам сладолед.", tr: "az o-BEE-cham sla-do-LED", en: "I love ice cream.",   parts: ["t-az", "t-obicham", "icecream"], scene: ["🙋‍♀️", "🥰", "🍦"] },

  /* Stage 4: story "Mimi the cat". The pages are in story order. */
  { id: "m1", topic: "st-mimi", bg: "Това е котката Мими.", tr: "TO-va eh KOT-ka-ta MEE-mee",   en: "This is Mimi the cat.",    scene: ["🐱", "✨"] },
  { id: "m2", topic: "st-mimi", bg: "Мими е гладна.",       tr: "MEE-mee eh GLAD-na",           en: "Mimi is hungry.",          scene: ["🐱", "😋"] },
  { id: "m3", topic: "st-mimi", bg: "Мими пие мляко.",      tr: "MEE-mee PEE-eh MLYA-ko",       en: "Mimi drinks milk.",        scene: ["🐱", "🥛"] },
  { id: "m4", topic: "st-mimi", bg: "Мими играе с топка.",  tr: "MEE-mee ee-GRA-eh s TOP-ka",   en: "Mimi plays with a ball.",  scene: ["🐱", "⚽"] },
  { id: "m5", topic: "st-mimi", bg: "Мими е уморена.",      tr: "MEE-mee eh oo-mo-REH-na",      en: "Mimi is tired.",           scene: ["🐱", "🥱"] },
  { id: "m6", topic: "st-mimi", bg: "Мими спи на дивана.",  tr: "MEE-mee spee na dee-VA-na",    en: "Mimi sleeps on the sofa.", scene: ["🐱", "💤", "🛋️"] },
  { id: "m7", topic: "st-mimi", bg: "Лека нощ, Мими!",      tr: "LEH-ka nosht, MEE-mee",        en: "Good night, Mimi!",        scene: ["🌙", "🐱", "⭐"] },

  /* Stage 4: story "Maria's birthday" */
  { id: "z1", topic: "st-party", bg: "Днес е рожденият ден на Мария.", tr: "dnes eh rozh-DEH-nee-yat den na ma-REE-ya", en: "Today is Maria's birthday.",        scene: [{ doll: "zvezda" }, "🎉"] },
  { id: "z2", topic: "st-party", bg: "Мария има голяма торта.",        tr: "ma-REE-ya EE-ma go-LYA-ma TOR-ta",           en: "Maria has a big cake.",             scene: [{ doll: "zvezda" }, "🎂"] },
  { id: "z3", topic: "st-party", bg: "На тортата има шест свещи.",      tr: "na TOR-ta-ta EE-ma shest SVESH-tee",       en: "There are six candles on the cake.", scene: ["🎂", { e: "🕯️", n: 6 }] },
  { id: "z4", topic: "st-party", bg: "Мама и татко носят подарък.",     tr: "MA-ma ee TAT-ko NO-syat po-DA-ruk",        en: "Mum and Dad bring a present.",       scene: ["👩", "👨", "🎁"] },
  { id: "z5", topic: "st-party", bg: "В подаръка има китара!",          tr: "v po-DA-ru-ka EE-ma kee-TA-ra",            en: "There is a guitar in the present!",  scene: ["🎁", "🎸"] },
  { id: "z6", topic: "st-party", bg: "Мария пее и танцува.",           tr: "ma-REE-ya PEH-eh ee tan-TSOO-va",            en: "Maria sings and dances.",           scene: [{ doll: "zvezda" }, "🎤", "💃"] },
  { id: "z7", topic: "st-party", bg: "Мария е много весела!",          tr: "ma-REE-ya eh MNO-go VEH-seh-la",             en: "Maria is very happy!",              scene: [{ doll: "zvezda" }, "😀"] },
  /* Stage 2: Big and small (added 2026-12-20) */
  { id: "p-big-dog", topic: "ph-size", bg: "голямо куче", tr: "go-LYA-mo KOO-cheh", en: "a big dog", parts: ["t-golyamo", "dog"], scene: ["🐕"] },
  { id: "p-small-dog", topic: "ph-size", bg: "малко куче", tr: "MAL-ko KOO-cheh", en: "a small dog", parts: ["t-malko", "dog"], scene: ["🐶"] },
  { id: "p-big-cat", topic: "ph-size", bg: "голяма котка", tr: "go-LYA-ma KOT-ka", en: "a big cat", parts: ["t-golyama", "cat"], scene: ["🐈"] },
  { id: "p-small-cat", topic: "ph-size", bg: "малка котка", tr: "MAL-ka KOT-ka", en: "a small cat", parts: ["t-malka", "cat"], scene: ["🐱"] },
  { id: "p-big-elephant", topic: "ph-size", bg: "голям слон", tr: "go-LYAM slon", en: "a big elephant", parts: ["t-golyam", "elephant"], scene: ["🐘"] },
  { id: "p-small-elephant", topic: "ph-size", bg: "малък слон", tr: "MA-luk slon", en: "a small elephant", parts: ["t-malak", "elephant"], scene: ["🐘"] },
  { id: "p-big-ball", topic: "ph-size", bg: "голяма топка", tr: "go-LYA-ma TOP-ka", en: "a big ball", parts: ["t-golyama", "ball"], scene: ["⚽"] },
  { id: "p-small-ball", topic: "ph-size", bg: "малка топка", tr: "MAL-ka TOP-ka", en: "a small ball", parts: ["t-malka", "ball"], scene: ["⚾"] },
  { id: "p-big-house", topic: "ph-size", bg: "голяма къща", tr: "go-LYA-ma KUSH-ta", en: "a big house", parts: ["t-golyama", "house"], scene: ["🏠"] },
  { id: "p-small-house", topic: "ph-size", bg: "малка къща", tr: "MAL-ka KUSH-ta", en: "a small house", parts: ["t-malka", "house"], scene: ["🏡"] },
  /* Stage 3: What are they doing? (added 2026-12-20) */
  { id: "s-bird-flies", topic: "se-do", bg: "Птицата лети.", tr: "PTEE-tsa-ta leh-TEE", en: "The bird is flying.", parts: ["t-ptitsata", "t-leti"], scene: ["🐦", "🕊️"] },
  { id: "s-horse-runs", topic: "se-do", bg: "Конят тича.", tr: "KO-nyat TEE-cha", en: "The horse is running.", parts: ["t-konyat", "t-ticha"], scene: ["🐴", "🏃"] },
  { id: "s-monkey-eats", topic: "se-do", bg: "Маймуната яде банан.", tr: "may-MOO-na-ta ya-DEH ba-NAN", en: "The monkey is eating a banana.", parts: ["t-maymunata", "t-yade", "banana"], scene: ["🐵", "🍌"] },
  { id: "s-bear-sleeps", topic: "se-do", bg: "Мечката спи.", tr: "MECH-ka-ta spee", en: "The bear is sleeping.", parts: ["t-mechkata", "t-spi"], scene: ["🐻", "💤"] },
  { id: "s-elephant-drinks", topic: "se-do", bg: "Слонът пие вода.", tr: "SLO-nut PEE-eh vo-DA", en: "The elephant is drinking water.", parts: ["t-slonat", "t-pie", "water"], scene: ["🐘", "💧"] },
  { id: "s-grandpa-reads", topic: "se-do", bg: "Дядо чете книга.", tr: "DYA-do cheh-TEH KNEE-ga", en: "Grandpa is reading a book.", parts: ["grandpa", "t-chete", "book"], scene: ["👴", "📖"] },
  { id: "s-baby-cries", topic: "se-do", bg: "Бебето плаче.", tr: "BEH-beh-to PLA-cheh", en: "The baby is crying.", parts: ["t-bebeto", "t-plache"], scene: ["👶", "😭"] },
  { id: "s-dolphin-jumps", topic: "se-do", bg: "Делфинът скача.", tr: "del-FEE-nut SKA-cha", en: "The dolphin is jumping.", parts: ["t-delfinat", "t-skacha"], scene: ["🐬", "💦"] },
  { id: "s-dog-barks", topic: "se-do", bg: "Кучето лае.", tr: "KOO-cheh-to LA-eh", en: "The dog is barking.", parts: ["t-kucheto", "t-lae"], scene: ["🐶", "🔊"] },
  { id: "s-mum-cooks", topic: "se-do", bg: "Мама готви.", tr: "MA-ma GOT-vee", en: "Mum is cooking.", parts: ["mum", "t-gotvi"], scene: ["👩", "🍳"] },
  /* Stage 4: story "Rainy day" (added 2026-12-20) */
  { id: "r1", topic: "st-rain", bg: "Навън вали дъжд.", tr: "na-VUN va-LEE duzhd", en: "It is raining outside.", scene: ["🌧️"] },
  { id: "r2", topic: "st-rain", bg: "Ники обува ботуши.", tr: "NEE-kee o-BOO-va bo-TOO-shee", en: "Niki puts on his boots.", scene: ["👢"] },
  { id: "r3", topic: "st-rain", bg: "Ники взима чадър.", tr: "NEE-kee VZEE-ma cha-DUR", en: "Niki takes an umbrella.", scene: ["☂️"] },
  { id: "r4", topic: "st-rain", bg: "Ники скача в локвата.", tr: "NEE-kee SKA-cha v LOK-va-ta", en: "Niki jumps in the puddle.", scene: ["💦"] },
  { id: "r5", topic: "st-rain", bg: "Слънцето излиза.", tr: "SLUN-tse-to iz-LEE-za", en: "The sun comes out.", scene: ["☀️"] },
  { id: "r6", topic: "st-rain", bg: "Има дъга!", tr: "EE-ma du-GA", en: "There is a rainbow!", scene: ["🌈"] },
  /* Stage 4: story "At the zoo" (added 2026-12-20) */
  { id: "o1", topic: "st-zoo", bg: "Ема и дядо отиват в зоопарка.", tr: "EH-ma ee DYA-do o-TEE-vat v zo-o-PAR-ka", en: "Ema and Grandpa go to the zoo.", scene: ["🎟️"] },
  { id: "o2", topic: "st-zoo", bg: "Лъвът спи на слънце.", tr: "lu-VUT spee na SLUN-tseh", en: "The lion sleeps in the sun.", scene: ["🦁"] },
  { id: "o3", topic: "st-zoo", bg: "Маймуната скача.", tr: "may-MOO-na-ta SKA-cha", en: "The monkey jumps.", scene: ["🐵"] },
  { id: "o4", topic: "st-zoo", bg: "Жирафът е много висок.", tr: "zhee-RA-fut eh MNO-go vee-SOK", en: "The giraffe is very tall.", scene: ["🦒"] },
  { id: "o5", topic: "st-zoo", bg: "Слонът пие вода.", tr: "SLO-nut PEE-eh vo-DA", en: "The elephant drinks water.", scene: ["🐘"] },
  { id: "o6", topic: "st-zoo", bg: "Ема обича зоопарка!", tr: "EH-ma o-BEE-cha zo-o-PAR-ka", en: "Ema loves the zoo!", scene: ["❤️"] },
  /* Stage 4: story "The snowman" (added 2026-12-20) */
  { id: "n1", topic: "st-snow", bg: "Вали сняг.", tr: "va-LEE snyag", en: "It is snowing.", scene: ["❄️"] },
  { id: "n2", topic: "st-snow", bg: "Иво и Лили излизат навън.", tr: "EE-vo ee LEE-lee iz-LEE-zat na-VUN", en: "Ivo and Lili go outside.", scene: ["🧤"] },
  { id: "n3", topic: "st-snow", bg: "Те правят снежен човек.", tr: "teh PRA-vyat SNEH-zhen cho-VEK", en: "They make a snowman.", scene: ["⛄"] },
  { id: "n4", topic: "st-snow", bg: "Лили слага шапка на снежния човек.", tr: "LEE-lee SLA-ga SHAP-ka na SNEZH-nee-ya cho-VEK", en: "Lili puts a hat on the snowman.", scene: ["🎩"] },
  { id: "n5", topic: "st-snow", bg: "Иво слага морков за нос.", tr: "EE-vo SLA-ga MOR-kov za nos", en: "Ivo puts a carrot for a nose.", scene: ["🥕"] },
  { id: "n6", topic: "st-snow", bg: "Снежният човек се усмихва!", tr: "SNEZH-nee-yat cho-VEK seh oos-MEEH-va", en: "The snowman smiles!", scene: ["😊"] },
  /* Stage 4: story "At the seaside" (added 2026-12-20) */
  { id: "b1", topic: "st-beach", bg: "Тео е на морето.", tr: "TEH-o eh na mo-REH-to", en: "Teo is at the seaside.", scene: ["🏖️"] },
  { id: "b2", topic: "st-beach", bg: "Слънцето грее.", tr: "SLUN-tse-to GREH-eh", en: "The sun is shining.", scene: ["☀️"] },
  { id: "b3", topic: "st-beach", bg: "Тео прави пясъчен замък.", tr: "TEH-o PRA-vee PYA-su-chen ZA-muk", en: "Teo makes a sandcastle.", scene: ["🏰"] },
  { id: "b4", topic: "st-beach", bg: "Едно раче ходи по пясъка.", tr: "ed-NO RA-cheh HO-dee po PYA-su-ka", en: "A little crab walks on the sand.", scene: ["🦀"] },
  { id: "b5", topic: "st-beach", bg: "Тео плува в морето.", tr: "TEH-o PLOO-va v mo-REH-to", en: "Teo swims in the sea.", scene: ["🏊"] },
  { id: "b6", topic: "st-beach", bg: "Делфин скача във водата!", tr: "del-FEEN SKA-cha vuv vo-DA-ta", en: "A dolphin jumps in the water!", scene: ["🐬"] },
  /* Stage 4: story "The little bear" (added 2026-12-20) */
  { id: "e1", topic: "st-bear", bg: "Това е мечето Мечо.", tr: "TO-va eh MEH-cheh-to MEH-cho", en: "This is Mecho the bear cub.", scene: ["🐻"] },
  { id: "e2", topic: "st-bear", bg: "Мечо търси мед.", tr: "MEH-cho TUR-see med", en: "Mecho looks for honey.", scene: ["🍯"] },
  { id: "e3", topic: "st-bear", bg: "Мечо вижда пчела.", tr: "MEH-cho VEEZH-da pcheh-LA", en: "Mecho sees a bee.", scene: ["🐝"] },
  { id: "e4", topic: "st-bear", bg: "Пчелата лети към цвете.", tr: "pcheh-LA-ta leh-TEE kum TSVEH-teh", en: "The bee flies to a flower.", scene: ["🌼"] },
  { id: "e5", topic: "st-bear", bg: "Мечо намира мед!", tr: "MEH-cho na-MEE-ra med", en: "Mecho finds honey!", scene: ["🍯"] },
  { id: "e6", topic: "st-bear", bg: "Мечо е щастлив.", tr: "MEH-cho eh shtast-LEEF", en: "Mecho is happy.", scene: ["😊"] },
  /* Stage 4: story "The new bike" (added 2026-12-20) */
  { id: "k1", topic: "st-bike", bg: "Ния има ново колело.", tr: "NEE-ya EE-ma NO-vo ko-leh-LO", en: "Nia has a new bike.", scene: ["🚲"] },
  { id: "k2", topic: "st-bike", bg: "Колелото е розово.", tr: "ko-leh-LO-to eh RO-zo-vo", en: "The bike is pink.", scene: ["🩷"] },
  { id: "k3", topic: "st-bike", bg: "Татко помага на Ния.", tr: "TAT-ko po-MA-ga na NEE-ya", en: "Dad helps Nia.", scene: ["👨"] },
  { id: "k4", topic: "st-bike", bg: "Ния пада.", tr: "NEE-ya PA-da", en: "Nia falls.", scene: ["🤕"] },
  { id: "k5", topic: "st-bike", bg: "Ния опитва пак.", tr: "NEE-ya o-PEET-va pak", en: "Nia tries again.", scene: ["💪"] },
  { id: "k6", topic: "st-bike", bg: "Ния кара сама!", tr: "NEE-ya KA-ra sa-MA", en: "Nia rides by herself!", scene: ["🎉"] },
  /* Stage 4: story "In the garden" (added 2026-12-20) */
  { id: "g1", topic: "st-garden", bg: "Боби и баба са в градината.", tr: "BO-bee ee BA-ba sa v gra-DEE-na-ta", en: "Bobi and Grandma are in the garden.", scene: ["🌻"] },
  { id: "g2", topic: "st-garden", bg: "Баба сади моркови.", tr: "BA-ba sa-DEE MOR-ko-vee", en: "Grandma plants carrots.", scene: ["🥕"] },
  { id: "g3", topic: "st-garden", bg: "Боби полива цветята.", tr: "BO-bee po-LEE-va tsveh-TYA-ta", en: "Bobi waters the flowers.", scene: ["🚿"] },
  { id: "g4", topic: "st-garden", bg: "Доматите са червени.", tr: "do-MA-tee-teh sa cher-VEH-nee", en: "The tomatoes are red.", scene: ["🍅"] },
  { id: "g5", topic: "st-garden", bg: "Боби бере ягоди.", tr: "BO-bee beh-REH YA-go-dee", en: "Bobi picks strawberries.", scene: ["🍓"] },
  { id: "g6", topic: "st-garden", bg: "Баба и Боби ядат салата.", tr: "BA-ba ee BO-bee YA-dat sa-LA-ta", en: "Grandma and Bobi eat a salad.", scene: ["🥗"] },
  /* Stage 4: story "The lost puppy" (added 2026-12-20) */
  { id: "l1", topic: "st-puppy", bg: "Кученцето Рекс се изгубва.", tr: "KOO-chen-tseh-to reks seh iz-GOOB-va", en: "Rex the puppy gets lost.", scene: ["❓"] },
  { id: "l2", topic: "st-puppy", bg: "Вики търси Рекс в парка.", tr: "VEE-kee TUR-see reks v PAR-ka", en: "Viki looks for Rex in the park.", scene: ["🔎"] },
  { id: "l3", topic: "st-puppy", bg: "Рекс не е под пейката.", tr: "reks neh eh pod PAY-ka-ta", en: "Rex is not under the bench.", scene: ["🪑"] },
  { id: "l4", topic: "st-puppy", bg: "Рекс не е зад дървото.", tr: "reks neh eh zad dur-VO-to", en: "Rex is not behind the tree.", scene: ["🌳"] },
  { id: "l5", topic: "st-puppy", bg: "Ето го! Рекс е в кутията!", tr: "EH-to go! reks eh v koo-TEE-ya-ta", en: "There he is! Rex is in the box!", scene: ["📦"] },
  { id: "l6", topic: "st-puppy", bg: "Вики прегръща Рекс.", tr: "VEE-kee preh-GRUSH-ta reks", en: "Viki hugs Rex.", scene: ["🤗"] },
  /* Stage 4: story "The rocket" (added 2026-12-20) */
  { id: "a1", topic: "st-rocket", bg: "Алекс е космонавт.", tr: "A-leks eh kos-mo-NAVT", en: "Alex is an astronaut.", scene: ["👨‍🚀"] },
  { id: "a2", topic: "st-rocket", bg: "Алекс влиза в ракетата.", tr: "A-leks VLEE-za v ra-KEH-ta-ta", en: "Alex gets into the rocket.", scene: ["🚀"] },
  { id: "a3", topic: "st-rocket", bg: "Три, две, едно... старт!", tr: "tree, dveh, ed-NO... start", en: "Three, two, one... go!", scene: ["🔥"] },
  { id: "a4", topic: "st-rocket", bg: "Ракетата лети към Луната.", tr: "ra-KEH-ta-ta leh-TEE kum loo-NA-ta", en: "The rocket flies to the Moon.", scene: ["🌙"] },
  { id: "a5", topic: "st-rocket", bg: "Алекс вижда звезди.", tr: "A-leks VEEZH-da zvez-DEE", en: "Alex sees stars.", scene: ["⭐"] },
  { id: "a6", topic: "st-rocket", bg: "Алекс скача на Луната!", tr: "A-leks SKA-cha na loo-NA-ta", en: "Alex jumps on the Moon!", scene: ["🌕"] },
  /* Stage 4: story "Bedtime" (added 2026-12-20) */
  { id: "t1", topic: "st-bedtime", bg: "Вечер е.", tr: "VEH-cher eh", en: "It is evening.", scene: ["🌆"] },
  { id: "t2", topic: "st-bedtime", bg: "Лора се къпе във ваната.", tr: "LO-ra seh KU-peh vuv VA-na-ta", en: "Lora has a bath.", scene: ["🛁"] },
  { id: "t3", topic: "st-bedtime", bg: "Лора мие зъбите си.", tr: "LO-ra MEE-eh ZU-bee-teh see", en: "Lora brushes her teeth.", scene: ["🪥"] },
  { id: "t4", topic: "st-bedtime", bg: "Мама чете приказка.", tr: "MA-ma cheh-TEH PREE-kaz-ka", en: "Mum reads a story.", scene: ["📖"] },
  { id: "t5", topic: "st-bedtime", bg: "Лора прегръща мечето.", tr: "LO-ra preh-GRUSH-ta MEH-cheh-to", en: "Lora hugs her teddy.", scene: ["🧸"] },
  { id: "t6", topic: "st-bedtime", bg: "Лека нощ, Лора!", tr: "LEH-ka nosht, LO-ra", en: "Good night, Lora!", scene: ["🌙"] }
];
