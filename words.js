/* ------------------------------------------------------------------
   WORD DATA FILE
   Every word in the game is in this one file.

   One word = one line:
     id    : unique name. A recorded sound file must use this name,
             for example audio/dog.mp3
     bg    : the Bulgarian word (Cyrillic)
     tr    : how to say it. Capital letters show the strong part.
     en    : the English word
     pic   : an emoji picture
     img   : (optional) a picture file, for example "pics/dog.png".
             If img is set, the game shows it and ignores pic.
     color : (optional) draws a paint splash in this colour
     num   : (optional) draws this number with stars to count

   To add a word, copy a line and change it.
   To add a topic, add an entry to TOPICS and use its id in the words.
------------------------------------------------------------------- */

window.TOPICS = [
  { id: "animals", en: "Animals", bg: "Животни",   pic: "🐶", tint: "#ffb23e" },
  { id: "food",    en: "Food",    bg: "Храна",     pic: "🍓", tint: "#ff5f7e" },
  { id: "colours", en: "Colours", bg: "Цветове",   pic: "🎨", tint: "#9b6bff" },
  { id: "family",  en: "Family",  bg: "Семейство", pic: "👵", tint: "#2fd3c2" },
  { id: "body",    en: "Body",    bg: "Тяло",      pic: "👂", tint: "#ff8a4c" },
  { id: "home",    en: "Home",    bg: "Дом",       pic: "🏠", tint: "#4ea8ff" },
  { id: "clothes", en: "Clothes", bg: "Дрехи",     pic: "👗", tint: "#ff62c0" },
  { id: "numbers", en: "Numbers", bg: "Числа",     pic: "🔢", tint: "#63d34a" },
  { id: "numbers2", en: "Numbers 11 to 20", bg: "Числа от 11 до 20", pic: "🧮", tint: "#3fbf6a" },
  { id: "numbers3", en: "Numbers 21 to 30", bg: "Числа от 21 до 30", pic: "🎲", tint: "#2ea86e" },
  { id: "weather",  en: "Weather",         bg: "Времето",            pic: "🌦️", tint: "#38b6ff" },
  { id: "transport", en: "Transport",      bg: "Транспорт",          pic: "🚗", tint: "#ff7043" },
  { id: "zoo",      en: "Zoo",             bg: "Зоопарк",            pic: "🦁", tint: "#ffb300" },
  { id: "fruitveg", en: "Fruit and veg",   bg: "Плодове и зеленчуци", pic: "🥕", tint: "#7cc242" },
  { id: "toys",     en: "Toys",            bg: "Играчки",            pic: "🧸", tint: "#b468d8" },
  { id: "feelings", en: "Feelings",        bg: "Чувства",            pic: "😊", tint: "#ffcf3f" },
  { id: "actions",  en: "Actions",         bg: "Действия",           pic: "🏃‍♀️", tint: "#21c4d6" },
  { id: "school",   en: "School",          bg: "Училище",            pic: "🎒", tint: "#6273d9" },
  { id: "sea",      en: "Sea",             bg: "Морето",             pic: "🐬", tint: "#1fa3e0" },
  { id: "party",    en: "Music and party", bg: "Музика и празник",   pic: "🎤", tint: "#ec407a" }
];

window.WORDS = [
  /* Animals */
  { id: "dog",     topic: "animals", bg: "куче",   tr: "KOO-cheh",   en: "dog",    pic: "🐶" },
  { id: "cat",     topic: "animals", bg: "котка",  tr: "KOT-ka",     en: "cat",    pic: "🐱" },
  { id: "horse",   topic: "animals", bg: "кон",    tr: "kon",        en: "horse",  pic: "🐴" },
  { id: "cow",     topic: "animals", bg: "крава",  tr: "KRA-va",     en: "cow",    pic: "🐮" },
  { id: "bird",    topic: "animals", bg: "птица",  tr: "PTEE-tsa",   en: "bird",   pic: "🐦" },
  { id: "fish",    topic: "animals", bg: "риба",   tr: "REE-ba",     en: "fish",   pic: "🐟" },
  { id: "bear",    topic: "animals", bg: "мечка",  tr: "MECH-ka",    en: "bear",   pic: "🐻" },
  { id: "rabbit",  topic: "animals", bg: "заек",   tr: "ZA-ek",      en: "rabbit", pic: "🐰" },
  { id: "sheep",   topic: "animals", bg: "овца",   tr: "ov-TSA",     en: "sheep",  pic: "🐑" },
  { id: "pig",     topic: "animals", bg: "прасе",  tr: "pra-SEH",    en: "pig",    pic: "🐷" },

  /* Food */
  { id: "apple",      topic: "food", bg: "ябълка",   tr: "YA-bul-ka",    en: "apple",      pic: "🍎" },
  { id: "banana",     topic: "food", bg: "банан",    tr: "ba-NAN",       en: "banana",     pic: "🍌" },
  { id: "bread",      topic: "food", bg: "хляб",     tr: "hlyab",        en: "bread",      pic: "🍞" },
  { id: "milk",       topic: "food", bg: "мляко",    tr: "MLYA-ko",      en: "milk",       pic: "🥛" },
  { id: "water",      topic: "food", bg: "вода",     tr: "vo-DA",        en: "water",      pic: "💧" },
  { id: "cheese",     topic: "food", bg: "сирене",   tr: "SEE-reh-neh",  en: "cheese",     pic: "🧀" },
  { id: "egg",        topic: "food", bg: "яйце",     tr: "yay-TSEH",     en: "egg",        pic: "🥚" },
  { id: "cake",       topic: "food", bg: "торта",    tr: "TOR-ta",       en: "cake",       pic: "🎂" },
  { id: "strawberry", topic: "food", bg: "ягода",    tr: "YA-go-da",     en: "strawberry", pic: "🍓" },
  { id: "icecream",   topic: "food", bg: "сладолед", tr: "sla-do-LED",   en: "ice cream",  pic: "🍦" },

  /* Colours */
  { id: "red",    topic: "colours", bg: "червено",  tr: "cher-VEH-no",    en: "red",    color: "#ef2d3f" },
  { id: "blue",   topic: "colours", bg: "синьо",    tr: "SEEN-yo",        en: "blue",   color: "#2b6bff" },
  { id: "green",  topic: "colours", bg: "зелено",   tr: "zeh-LEH-no",     en: "green",  color: "#2bb84a" },
  { id: "yellow", topic: "colours", bg: "жълто",    tr: "ZHUL-to",        en: "yellow", color: "#ffd61f" },
  { id: "pink",   topic: "colours", bg: "розово",   tr: "RO-zo-vo",       en: "pink",   color: "#ff7ac3" },
  { id: "purple", topic: "colours", bg: "лилаво",   tr: "lee-LA-vo",      en: "purple", color: "#8e44d9" },
  { id: "orange", topic: "colours", bg: "оранжево", tr: "o-RAN-zheh-vo",  en: "orange", color: "#ff8a1f" },
  { id: "black",  topic: "colours", bg: "черно",    tr: "CHER-no",        en: "black",  color: "#1d1b22" },
  { id: "white",  topic: "colours", bg: "бяло",     tr: "BYA-lo",         en: "white",  color: "#ffffff" },
  { id: "brown",  topic: "colours", bg: "кафяво",   tr: "ka-FYA-vo",      en: "brown",  color: "#8a5a34" },

  /* Family */
  { id: "mum",     topic: "family", bg: "мама",      tr: "MA-ma",         en: "mum",     pic: "👩" },
  { id: "dad",     topic: "family", bg: "татко",     tr: "TAT-ko",        en: "dad",     pic: "👨" },
  { id: "grandma", topic: "family", bg: "баба",      tr: "BA-ba",         en: "grandma", pic: "👵" },
  { id: "grandpa", topic: "family", bg: "дядо",      tr: "DYA-do",        en: "grandpa", pic: "👴" },
  { id: "sister",  topic: "family", bg: "сестра",    tr: "ses-TRA",       en: "sister",  pic: "👧" },
  { id: "brother", topic: "family", bg: "брат",      tr: "brat",          en: "brother", pic: "👦" },
  { id: "baby",    topic: "family", bg: "бебе",      tr: "BEH-beh",       en: "baby",    pic: "👶" },
  { id: "family",  topic: "family", bg: "семейство", tr: "seh-MEY-stvo",  en: "family",  pic: "👪" },

  /* Body */
  { id: "eye",    topic: "body", bg: "око",   tr: "o-KO",    en: "eye",    pic: "👁️" },
  { id: "ear",    topic: "body", bg: "ухо",   tr: "oo-HO",   en: "ear",    pic: "👂" },
  { id: "nose",   topic: "body", bg: "нос",   tr: "nos",     en: "nose",   pic: "👃" },
  { id: "mouth",  topic: "body", bg: "уста",  tr: "oos-TA",  en: "mouth",  pic: "👄" },
  { id: "hand",   topic: "body", bg: "ръка",  tr: "ru-KA",   en: "hand",   pic: "✋" },
  { id: "leg",    topic: "body", bg: "крак",  tr: "krak",    en: "leg",    pic: "🦵" },
  { id: "tooth",  topic: "body", bg: "зъб",   tr: "zub",     en: "tooth",  pic: "🦷" },
  { id: "heart",  topic: "body", bg: "сърце", tr: "sur-TSEH", en: "heart", pic: "❤️" },
  { id: "finger", topic: "body", bg: "пръст", tr: "prust",   en: "finger", pic: "☝️" },

  /* Home */
  { id: "house",  topic: "home", bg: "къща",     tr: "KUSH-ta",      en: "house",  pic: "🏠" },
  { id: "door",   topic: "home", bg: "врата",    tr: "vra-TA",       en: "door",   pic: "🚪" },
  { id: "bed",    topic: "home", bg: "легло",    tr: "leg-LO",       en: "bed",    pic: "🛏️" },
  { id: "chair",  topic: "home", bg: "стол",     tr: "stol",         en: "chair",  pic: "🪑" },
  { id: "window", topic: "home", bg: "прозорец", tr: "pro-ZO-rets",  en: "window", pic: "🪟" },
  { id: "sofa",   topic: "home", bg: "диван",    tr: "dee-VAN",      en: "sofa",   pic: "🛋️" },
  { id: "key",    topic: "home", bg: "ключ",     tr: "klyooch",      en: "key",    pic: "🔑" },
  { id: "bath",   topic: "home", bg: "вана",     tr: "VA-na",        en: "bath",   pic: "🛁" },
  { id: "clock",  topic: "home", bg: "часовник", tr: "cha-SOV-neek", en: "clock",  pic: "⏰" },
  { id: "book",   topic: "home", bg: "книга",    tr: "KNEE-ga",      en: "book",   pic: "📖" },

  /* Clothes */
  { id: "dress",    topic: "clothes", bg: "рокля",     tr: "ROK-lya",        en: "dress",    pic: "👗" },
  { id: "shoes",    topic: "clothes", bg: "обувки",    tr: "o-BOOV-kee",     en: "shoes",    pic: "👟" },
  { id: "hat",      topic: "clothes", bg: "шапка",     tr: "SHAP-ka",        en: "hat",      pic: "🧢" },
  { id: "socks",    topic: "clothes", bg: "чорапи",    tr: "cho-RA-pee",     en: "socks",    pic: "🧦" },
  { id: "trousers", topic: "clothes", bg: "панталони", tr: "pan-ta-LO-nee",  en: "trousers", pic: "👖" },
  { id: "tshirt",   topic: "clothes", bg: "тениска",   tr: "TEH-nees-ka",    en: "T-shirt",  pic: "👕" },
  { id: "jacket",   topic: "clothes", bg: "яке",       tr: "YA-keh",         en: "jacket",   pic: "🧥" },
  { id: "scarf",    topic: "clothes", bg: "шал",       tr: "shal",           en: "scarf",    pic: "🧣" },
  { id: "gloves",   topic: "clothes", bg: "ръкавици",  tr: "ru-ka-VEE-tsee", en: "gloves",   pic: "🧤" },
  { id: "glasses",  topic: "clothes", bg: "очила",     tr: "o-chee-LA",      en: "glasses",  pic: "👓" },

  /* Numbers 1 to 10 */
  { id: "one",   topic: "numbers", bg: "едно",   tr: "ed-NO",        en: "one",   num: 1 },
  { id: "two",   topic: "numbers", bg: "две",    tr: "dveh",         en: "two",   num: 2 },
  { id: "three", topic: "numbers", bg: "три",    tr: "tree",         en: "three", num: 3 },
  { id: "four",  topic: "numbers", bg: "четири", tr: "CHEH-tee-ree", en: "four",  num: 4 },
  { id: "five",  topic: "numbers", bg: "пет",    tr: "pet",          en: "five",  num: 5 },
  { id: "six",   topic: "numbers", bg: "шест",   tr: "shest",        en: "six",   num: 6 },
  { id: "seven", topic: "numbers", bg: "седем",  tr: "SEH-dem",      en: "seven", num: 7 },
  { id: "eight", topic: "numbers", bg: "осем",   tr: "O-sem",        en: "eight", num: 8 },
  { id: "nine",  topic: "numbers", bg: "девет",  tr: "DEH-vet",      en: "nine",  num: 9 },
  { id: "ten",   topic: "numbers", bg: "десет",  tr: "DEH-set",      en: "ten",   num: 10 },

  /* Numbers 11 to 20 */
  { id: "n11", topic: "numbers2", bg: "единадесет", tr: "e-dee-NA-de-set", en: "eleven", num: 11 },
  { id: "n12", topic: "numbers2", bg: "дванадесет", tr: "dva-NA-de-set", en: "twelve", num: 12 },
  { id: "n13", topic: "numbers2", bg: "тринадесет", tr: "tree-NA-de-set", en: "thirteen", num: 13 },
  { id: "n14", topic: "numbers2", bg: "четиринадесет", tr: "che-tee-ree-NA-de-set", en: "fourteen", num: 14 },
  { id: "n15", topic: "numbers2", bg: "петнадесет", tr: "pet-NA-de-set", en: "fifteen", num: 15 },
  { id: "n16", topic: "numbers2", bg: "шестнадесет", tr: "shest-NA-de-set", en: "sixteen", num: 16 },
  { id: "n17", topic: "numbers2", bg: "седемнадесет", tr: "se-dem-NA-de-set", en: "seventeen", num: 17 },
  { id: "n18", topic: "numbers2", bg: "осемнадесет", tr: "o-sem-NA-de-set", en: "eighteen", num: 18 },
  { id: "n19", topic: "numbers2", bg: "деветнадесет", tr: "de-vet-NA-de-set", en: "nineteen", num: 19 },
  { id: "n20", topic: "numbers2", bg: "двадесет", tr: "DVA-de-set", en: "twenty", num: 20 },

  /* Numbers 21 to 30 */
  { id: "n21", topic: "numbers3", bg: "двадесет и едно", tr: "DVA-de-set ee ed-NO", en: "twenty-one", num: 21 },
  { id: "n22", topic: "numbers3", bg: "двадесет и две", tr: "DVA-de-set ee dveh", en: "twenty-two", num: 22 },
  { id: "n23", topic: "numbers3", bg: "двадесет и три", tr: "DVA-de-set ee tree", en: "twenty-three", num: 23 },
  { id: "n24", topic: "numbers3", bg: "двадесет и четири", tr: "DVA-de-set ee CHEH-tee-ree", en: "twenty-four", num: 24 },
  { id: "n25", topic: "numbers3", bg: "двадесет и пет", tr: "DVA-de-set ee pet", en: "twenty-five", num: 25 },
  { id: "n26", topic: "numbers3", bg: "двадесет и шест", tr: "DVA-de-set ee shest", en: "twenty-six", num: 26 },
  { id: "n27", topic: "numbers3", bg: "двадесет и седем", tr: "DVA-de-set ee SEH-dem", en: "twenty-seven", num: 27 },
  { id: "n28", topic: "numbers3", bg: "двадесет и осем", tr: "DVA-de-set ee O-sem", en: "twenty-eight", num: 28 },
  { id: "n29", topic: "numbers3", bg: "двадесет и девет", tr: "DVA-de-set ee DEH-vet", en: "twenty-nine", num: 29 },
  { id: "n30", topic: "numbers3", bg: "тридесет", tr: "TREE-de-set", en: "thirty", num: 30 },

  /* Weather */
  { id: "sun",       topic: "weather", bg: "слънце",     tr: "SLUN-tseh",        en: "sun",       pic: "☀️" },
  { id: "rain",      topic: "weather", bg: "дъжд",       tr: "duzhd",            en: "rain",      pic: "🌧️" },
  { id: "snow",      topic: "weather", bg: "сняг",       tr: "snyag",            en: "snow",      pic: "❄️" },
  { id: "cloud",     topic: "weather", bg: "облак",      tr: "OB-lak",           en: "cloud",     pic: "☁️" },
  { id: "wind",      topic: "weather", bg: "вятър",      tr: "VYA-tur",          en: "wind",      pic: "🌬️" },
  { id: "rainbow",   topic: "weather", bg: "дъга",       tr: "du-GA",            en: "rainbow",   pic: "🌈" },
  { id: "umbrella",  topic: "weather", bg: "чадър",      tr: "cha-DUR",          en: "umbrella",  pic: "☂️" },
  { id: "star",      topic: "weather", bg: "звезда",     tr: "zvez-DA",          en: "star",      pic: "⭐" },
  { id: "moon",      topic: "weather", bg: "луна",       tr: "loo-NA",           en: "moon",      pic: "🌙" },
  { id: "lightning", topic: "weather", bg: "светкавица", tr: "svet-KA-vee-tsa",  en: "lightning", pic: "⚡" },

  /* Transport */
  { id: "car",        topic: "transport", bg: "кола",       tr: "ko-LA",         en: "car",        pic: "🚗" },
  { id: "bus",        topic: "transport", bg: "автобус",    tr: "av-to-BOOS",    en: "bus",        pic: "🚌" },
  { id: "train",      topic: "transport", bg: "влак",       tr: "vlak",          en: "train",      pic: "🚆" },
  { id: "plane",      topic: "transport", bg: "самолет",    tr: "sa-mo-LET",     en: "plane",      pic: "✈️" },
  { id: "boat",       topic: "transport", bg: "лодка",      tr: "LOD-ka",        en: "boat",       pic: "⛵" },
  { id: "bike",       topic: "transport", bg: "колело",     tr: "ko-leh-LO",     en: "bike",       pic: "🚲" },
  { id: "ship",       topic: "transport", bg: "кораб",      tr: "KO-rab",        en: "ship",       pic: "🚢" },
  { id: "helicopter", topic: "transport", bg: "хеликоптер", tr: "heh-lee-KOP-ter", en: "helicopter", pic: "🚁" },
  { id: "tractor",    topic: "transport", bg: "трактор",    tr: "TRAK-tor",      en: "tractor",    pic: "🚜" },
  { id: "rocket",     topic: "transport", bg: "ракета",     tr: "ra-KEH-ta",     en: "rocket",     pic: "🚀" },

  /* Zoo */
  { id: "lion",      topic: "zoo", bg: "лъв",       tr: "luv",          en: "lion",      pic: "🦁" },
  { id: "tiger",     topic: "zoo", bg: "тигър",     tr: "TEE-gur",      en: "tiger",     pic: "🐯" },
  { id: "elephant",  topic: "zoo", bg: "слон",      tr: "slon",         en: "elephant",  pic: "🐘" },
  { id: "monkey",    topic: "zoo", bg: "маймуна",   tr: "may-MOO-na",   en: "monkey",    pic: "🐵" },
  { id: "giraffe",   topic: "zoo", bg: "жираф",     tr: "zhee-RAF",     en: "giraffe",   pic: "🦒" },
  { id: "zebra",     topic: "zoo", bg: "зебра",     tr: "ZEB-ra",       en: "zebra",     pic: "🦓" },
  { id: "penguin",   topic: "zoo", bg: "пингвин",   tr: "peen-GVEEN",   en: "penguin",   pic: "🐧" },
  { id: "crocodile", topic: "zoo", bg: "крокодил",  tr: "kro-ko-DEEL",  en: "crocodile", pic: "🐊" },
  { id: "snake",     topic: "zoo", bg: "змия",      tr: "zmee-YA",      en: "snake",     pic: "🐍" },
  { id: "fox",       topic: "zoo", bg: "лисица",    tr: "lee-SEE-tsa",  en: "fox",       pic: "🦊" },

  /* Fruit and vegetables */
  { id: "orange-fruit", topic: "fruitveg", bg: "портокал",   tr: "por-to-KAL",      en: "orange",     pic: "🍊" },
  { id: "grapes",       topic: "fruitveg", bg: "грозде",     tr: "GROZ-deh",        en: "grapes",     pic: "🍇" },
  { id: "cherry",       topic: "fruitveg", bg: "череша",     tr: "cheh-REH-sha",    en: "cherry",     pic: "🍒" },
  { id: "pear",         topic: "fruitveg", bg: "круша",      tr: "KROO-sha",        en: "pear",       pic: "🍐" },
  { id: "lemon",        topic: "fruitveg", bg: "лимон",      tr: "lee-MON",         en: "lemon",      pic: "🍋" },
  { id: "watermelon",   topic: "fruitveg", bg: "диня",       tr: "DEE-nya",         en: "watermelon", pic: "🍉" },
  { id: "carrot",       topic: "fruitveg", bg: "морков",     tr: "MOR-kov",         en: "carrot",     pic: "🥕" },
  { id: "tomato",       topic: "fruitveg", bg: "домат",      tr: "do-MAT",          en: "tomato",     pic: "🍅" },
  { id: "potato",       topic: "fruitveg", bg: "картоф",     tr: "kar-TOF",         en: "potato",     pic: "🥔" },
  { id: "cucumber",     topic: "fruitveg", bg: "краставица", tr: "KRA-sta-vee-tsa", en: "cucumber",   pic: "🥒" },

  /* Toys */
  { id: "ball",    topic: "toys", bg: "топка",     tr: "TOP-ka",      en: "ball",        pic: "⚽" },
  { id: "teddy",   topic: "toys", bg: "мече",      tr: "MEH-cheh",    en: "teddy bear",  pic: "🧸" },
  { id: "balloon", topic: "toys", bg: "балон",     tr: "ba-LON",      en: "balloon",     pic: "🎈" },
  { id: "kite",    topic: "toys", bg: "хвърчило",  tr: "hvur-CHEE-lo", en: "kite",       pic: "🪁" },
  { id: "blocks",  topic: "toys", bg: "кубчета",   tr: "KOOB-cheh-ta", en: "blocks",     pic: "🧱" },
  { id: "puzzle",  topic: "toys", bg: "пъзел",     tr: "PU-zel",      en: "puzzle",      pic: "🧩" },
  { id: "robot",   topic: "toys", bg: "робот",     tr: "RO-bot",      en: "robot",       pic: "🤖" },
  { id: "doll",    topic: "toys", bg: "кукла",     tr: "KOOK-la",     en: "doll",        pic: "🪆" },

  /* Feelings. The words are in the girl form (-а), because the players are girls. */
  { id: "happy",     topic: "feelings", bg: "весела",     tr: "VEH-seh-la",       en: "happy",     pic: "😀" },
  { id: "sad",       topic: "feelings", bg: "тъжна",      tr: "TUZH-na",          en: "sad",       pic: "😢" },
  { id: "angry",     topic: "feelings", bg: "ядосана",    tr: "ya-DO-sa-na",      en: "angry",     pic: "😠" },
  { id: "scared",    topic: "feelings", bg: "уплашена",   tr: "oo-PLA-sheh-na",   en: "scared",    pic: "😨" },
  { id: "tired",     topic: "feelings", bg: "уморена",    tr: "oo-mo-REH-na",     en: "tired",     pic: "😩" },
  { id: "surprised", topic: "feelings", bg: "изненадана", tr: "eez-neh-NA-da-na", en: "surprised", pic: "😮" },
  { id: "hungry",    topic: "feelings", bg: "гладна",     tr: "GLAD-na",          en: "hungry",    pic: "😋" },
  { id: "ill",       topic: "feelings", bg: "болна",      tr: "BOL-na",           en: "ill",       pic: "🤒" },

  /* Actions. Bulgarian has no "to ..." form, so the words mean "I ...". */
  { id: "run",   topic: "actions", bg: "тичам",    tr: "TEE-cham",    en: "I run",   pic: "🏃‍♀️" },
  { id: "jump",  topic: "actions", bg: "скачам",   tr: "SKA-cham",    en: "I jump",  pic: "🤸‍♀️" },
  { id: "sing",  topic: "actions", bg: "пея",      tr: "PEH-ya",      en: "I sing",  pic: "👩‍🎤" },
  { id: "dance", topic: "actions", bg: "танцувам", tr: "tan-TSOO-vam", en: "I dance", pic: "💃" },
  { id: "sleep", topic: "actions", bg: "спя",      tr: "spya",        en: "I sleep", pic: "😴" },
  { id: "eat",   topic: "actions", bg: "ям",       tr: "yam",         en: "I eat",   pic: "🍽️" },
  { id: "drink", topic: "actions", bg: "пия",      tr: "PEE-ya",      en: "I drink", pic: "🥤" },
  { id: "swim",  topic: "actions", bg: "плувам",   tr: "PLOO-vam",    en: "I swim",  pic: "🏊‍♀️" },
  { id: "draw",  topic: "actions", bg: "рисувам",  tr: "ree-SOO-vam", en: "I draw",  pic: "🖍️" },
  { id: "read",  topic: "actions", bg: "чета",     tr: "cheh-TA",     en: "I read",  pic: "📚" },

  /* School */
  { id: "school",   topic: "school", bg: "училище",   tr: "oo-CHEE-lee-shteh", en: "school",   pic: "🏫" },
  { id: "teacher",  topic: "school", bg: "учителка",  tr: "oo-CHEE-tel-ka",    en: "teacher",  pic: "👩‍🏫" },
  { id: "pencil",   topic: "school", bg: "молив",     tr: "MO-leev",           en: "pencil",   pic: "✏️" },
  { id: "backpack", topic: "school", bg: "раница",    tr: "RA-nee-tsa",        en: "backpack", pic: "🎒" },
  { id: "scissors", topic: "school", bg: "ножица",    tr: "NO-zhee-tsa",       en: "scissors", pic: "✂️" },
  { id: "ruler",    topic: "school", bg: "линийка",   tr: "lee-NEEY-ka",       en: "ruler",    pic: "📏" },
  { id: "notebook", topic: "school", bg: "тетрадка",  tr: "teh-TRAD-ka",       en: "notebook", pic: "📓" },
  { id: "computer", topic: "school", bg: "компютър",  tr: "kom-PYOO-tur",      en: "computer", pic: "💻" },

  /* Sea */
  { id: "sea",     topic: "sea", bg: "море",       tr: "mo-REH",         en: "sea",     pic: "🌊" },
  { id: "beach",   topic: "sea", bg: "плаж",       tr: "plazh",          en: "beach",   pic: "🏖️" },
  { id: "shell",   topic: "sea", bg: "мида",       tr: "MEE-da",         en: "shell",   pic: "🐚" },
  { id: "crab",    topic: "sea", bg: "рак",        tr: "rak",            en: "crab",    pic: "🦀" },
  { id: "octopus", topic: "sea", bg: "октопод",    tr: "ok-to-POD",      en: "octopus", pic: "🐙" },
  { id: "whale",   topic: "sea", bg: "кит",        tr: "keet",           en: "whale",   pic: "🐳" },
  { id: "dolphin", topic: "sea", bg: "делфин",     tr: "del-FEEN",       en: "dolphin", pic: "🐬" },
  { id: "shark",   topic: "sea", bg: "акула",      tr: "a-KOO-la",       en: "shark",   pic: "🦈" },
  { id: "turtle",  topic: "sea", bg: "костенурка", tr: "kos-teh-NOOR-ka", en: "turtle", pic: "🐢" },

  /* Music and party */
  { id: "present",    topic: "party", bg: "подарък",  tr: "po-DA-ruk",  en: "present",    pic: "🎁" },
  { id: "candle",     topic: "party", bg: "свещ",     tr: "svesht",     en: "candle",     pic: "🕯️" },
  { id: "party",      topic: "party", bg: "парти",    tr: "PAR-tee",    en: "party",      pic: "🎉" },
  { id: "microphone", topic: "party", bg: "микрофон", tr: "mee-kro-FON", en: "microphone", pic: "🎤" },
  { id: "guitar",     topic: "party", bg: "китара",   tr: "kee-TA-ra",  en: "guitar",     pic: "🎸" },
  { id: "piano",      topic: "party", bg: "пиано",    tr: "pee-A-no",   en: "piano",      pic: "🎹" },
  { id: "drum",       topic: "party", bg: "барабан",  tr: "ba-ra-BAN",  en: "drum",       pic: "🥁" },
  { id: "crown",      topic: "party", bg: "корона",   tr: "ko-RO-na",   en: "crown",      pic: "👑" }
];

/* ------------------------------------------------------------------
   RECORDED SOUND FILES
   To use your own voice for a word:
     1. Record the word and save it as audio/<id>.mp3 (for example audio/dog.mp3).
     2. Add the id to this list: ["dog", "cat"]
   The game plays the recording and does not use the computer voice for that word.
   You can also record the words in the recording studio (Grown-ups area).
   Those recordings are saved in the app and play before these files.
------------------------------------------------------------------- */
window.RECORDED_AUDIO = [];
