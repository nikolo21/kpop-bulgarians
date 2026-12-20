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
  { id: "st-party",  stage: 4, kind: "story",     en: "Maria's birthday",  bg: "Рожденият ден на Мария", pic: "🎂", tint: "#ec407a" }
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
  { id: "t-obicham",  bg: "обичам",   tr: "o-BEE-cham",   en: "I love",      pic: "🥰" }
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
  { id: "z7", topic: "st-party", bg: "Мария е много весела!",          tr: "ma-REE-ya eh MNO-go VEH-seh-la",             en: "Maria is very happy!",              scene: [{ doll: "zvezda" }, "😀"] }
];
