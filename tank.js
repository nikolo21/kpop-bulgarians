/* Kpop Bulgarians: the fish tank. It opens when the girl has 3 stars in 10 topics.
   move: swim (fish), crawl (shrimp, snails, crab on the sand), float (up and down), sway (plants), stay.
   h = picture height in vmin. bottom = it stands on the sand. Pictures: pics/tank/<id>.webp (Nano Banana 2). */
window.TANK = {
  at: 10,
  max: 40,
  cats: [
    { id: "fish", en: "Fish", pic: "🐠" },
    { id: "small", en: "Shrimp and snails", pic: "🐌" },
    { id: "plants", en: "Plants", pic: "🌿" },
    { id: "build", en: "Buildings", pic: "🏰" },
    { id: "deco", en: "Treasures", pic: "💎" }
  ],
  items: [
    { id: "tk-clown", cat: "fish", en: "Clownfish", bg: "риба клоун", price: 12, move: "swim", h: 12, free: 1 },
    { id: "tk-tang", cat: "fish", en: "Blue fish", bg: "синя рибка", price: 12, move: "swim", h: 12 },
    { id: "tk-gold", cat: "fish", en: "Goldfish", bg: "златна рибка", price: 12, move: "swim", h: 13 },
    { id: "tk-angel", cat: "fish", en: "Angelfish", bg: "риба ангел", price: 15, move: "swim", h: 15 },
    { id: "tk-betta", cat: "fish", en: "Betta fish", bg: "бойна рибка", price: 15, move: "swim", h: 13 },
    { id: "tk-puffer", cat: "fish", en: "Pufferfish", bg: "риба балон", price: 15, move: "swim", h: 12 },
    { id: "tk-guppy", cat: "fish", en: "Rainbow guppy", bg: "гупа", price: 10, move: "swim", h: 9 },
    { id: "tk-tetra", cat: "fish", en: "Neon fish", bg: "неонка", price: 10, move: "swim", h: 8 },
    { id: "tk-seahorse", cat: "fish", en: "Seahorse", bg: "морско конче", price: 18, move: "float", h: 16 },
    { id: "tk-turtle", cat: "fish", en: "Turtle", bg: "костенурка", price: 20, move: "swim", h: 14 },
    { id: "tk-jelly", cat: "fish", en: "Jellyfish", bg: "медуза", price: 18, move: "float", h: 16 },
    { id: "tk-shrimp-red", cat: "small", en: "Red shrimp", bg: "червена скарида", price: 8, move: "swim", h: 7 },
    { id: "tk-shrimp-blue", cat: "small", en: "Blue shrimp", bg: "синя скарида", price: 8, move: "swim", h: 7 },
    { id: "tk-snail-yellow", cat: "small", en: "Yellow snail", bg: "жълт охлюв", price: 8, move: "crawl", h: 8, bottom: 1, face: -1 },
    { id: "tk-snail-zebra", cat: "small", en: "Striped snail", bg: "шарен охлюв", price: 8, move: "crawl", h: 8, bottom: 1 },
    { id: "tk-crab", cat: "small", en: "Hermit crab", bg: "рак", price: 10, move: "crawl", h: 10, bottom: 1 },
    { id: "tk-weed", cat: "plants", en: "Seaweed", bg: "водорасло", price: 6, move: "sway", h: 30, bottom: 1, free: 1 },
    { id: "tk-redplant", cat: "plants", en: "Red plant", bg: "червено растение", price: 6, move: "sway", h: 22, bottom: 1 },
    { id: "tk-lily", cat: "plants", en: "Water lily", bg: "водна лилия", price: 8, move: "sway", h: 34, bottom: 1 },
    { id: "tk-anemone", cat: "plants", en: "Anemone", bg: "актиния", price: 8, move: "sway", h: 16, bottom: 1 },
    { id: "tk-coral", cat: "plants", en: "Coral", bg: "корал", price: 8, move: "stay", h: 22, bottom: 1 },
    { id: "tk-moss", cat: "plants", en: "Moss ball", bg: "топка мъх", price: 5, move: "stay", h: 9, bottom: 1 },
    { id: "tk-castle", cat: "build", en: "Castle", bg: "замък", price: 30, move: "stay", h: 40, bottom: 1 },
    { id: "tk-ship", cat: "build", en: "Pirate ship", bg: "кораб", price: 25, move: "stay", h: 28, bottom: 1 },
    { id: "tk-cottage", cat: "build", en: "Shell house", bg: "къщичка", price: 20, move: "stay", h: 24, bottom: 1 },
    { id: "tk-lighthouse", cat: "build", en: "Lighthouse", bg: "фар", price: 20, move: "stay", h: 32, bottom: 1 },
    { id: "tk-temple", cat: "build", en: "Old columns", bg: "колони", price: 20, move: "stay", h: 26, bottom: 1 },
    { id: "tk-chest", cat: "deco", en: "Treasure chest", bg: "сандък", price: 12, move: "stay", h: 14, bottom: 1 },
    { id: "tk-bubbler", cat: "deco", en: "Pearl shell", bg: "мида с перла", price: 10, move: "stay", h: 12, bottom: 1 },
    { id: "tk-diver", cat: "deco", en: "Diving helmet", bg: "шлем", price: 12, move: "stay", h: 16, bottom: 1 },
    { id: "tk-star", cat: "deco", en: "Starfish", bg: "морска звезда", price: 6, move: "stay", h: 8, bottom: 1 },
    { id: "tk-shells", cat: "deco", en: "Shells", bg: "мидички", price: 5, move: "stay", h: 7, bottom: 1 },
    { id: "tk-anchor", cat: "deco", en: "Anchor", bg: "котва", price: 10, move: "stay", h: 17, bottom: 1 },
    { id: "tk-crystal", cat: "deco", en: "Crystals", bg: "кристали", price: 12, move: "stay", h: 14, bottom: 1 }
  ]
};
/* Prices x2, rounded to 5 (Nikolay, 2026-12-20: things should take longer to collect). Prices above are base prices. */
window.TANK.items.forEach(function (it) { if (it.price && !it.free) it.price = Math.round(it.price * 2 / 5) * 5; });
