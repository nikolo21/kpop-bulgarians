/* ------------------------------------------------------------------
   BULGARIAN STARS - game code
   words.js  = the words and topics
   dolls.js  = the dolls and the shop items
   game.js   = lessons, sound, coins, shop, grown-ups area (this file)
------------------------------------------------------------------- */
(function () {
  "use strict";

  /* ---------- small helpers ---------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.random() * (i + 1) | 0; var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var dayKey = function (d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  var STAR = "M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z";
  var ICON_SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3z" fill="#fff"/><path d="M15.5 8.5a5 5 0 010 7M18 6a8.5 8.5 0 010 12" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>';

  /* ---------- saved progress (on this device) ---------- */
  /* APP = the tablet app (index.html sets window.KB_APP). It has one player who makes her own profile,
     saves on the tablet and has the recordings as files. The Claude version has Anna and Maya and saves in the app. */
  var APP = !!window.KB_APP;
  var KEY = APP ? "kpop-bulgarians.app.v1" : "bulgarian-stars.v2", OLD_KEY = APP ? "-" : "bulgarian-stars.v1";
  /* "parent" is a test profile with unlimited coins. It opens only from the Grown-ups area. */
  var PLAYERS = APP ? [{ id: "me", name: "" }, { id: "parent", name: "Parent", hidden: true, unlimited: true }]
    : [{ id: "anna", name: "Anna" }, { id: "maya", name: "Maya" }, { id: "parent", name: "Parent", hidden: true, unlimited: true }];
  /* the player that the game opens with: in the app, the one profile (once it has a name) */
  function homePlayer() { return APP && G.players.me.name ? G.players.me : null; }
  var KIDS = PLAYERS.filter(function (p) { return !p.hidden; });
  var UNLIMITED = 999999;
  function isUnlimited() { return !!S && G.players.parent === S; }
  var GAP = [0, 1, 2, 4, 8];            /* lessons to wait before a word comes back, by box */
  var G;                                /* everything that is saved: the two profiles and the shared settings */
  var S = null;                         /* the profile of the girl who plays now (one of G.players) */
  function freshPlayer(name) { return { name: name, doll: null, coins: 0, owned: [], worn: {}, words: {}, lessons: 0, days: [], stage: 1, chars: [], wornBy: {}, stories: {} }; }
  function freshStore() {
    var g = { v: 2, players: {}, mute: false, custom: [], voicePref: "auto", customSynced: false, localClips: {} };
    PLAYERS.forEach(function (p) { g.players[p.id] = freshPlayer(p.name); });
    return g;
  }
  function load(hot) {
    var g = null;
    try { var raw = localStorage.getItem(KEY); if (raw) g = JSON.parse(raw); } catch (e) { /* no storage */ }
    if (!g && hot && hot.v === 2) g = hot;
    if (!g) {
      g = freshStore();
      /* progress from the first version of the game (one profile) goes to one of the girls */
      try {
        var o = JSON.parse(localStorage.getItem(OLD_KEY) || "null");
        if (o && o.doll) {
          var id = /maya/i.test(o.name || "") ? "maya" : "anna", pl = g.players[id];
          ["doll", "coins", "owned", "worn", "words", "lessons", "days"].forEach(function (k) { if (o[k] != null) pl[k] = o[k]; });
          g.mute = !!o.mute; g.custom = o.custom || [];
        }
      } catch (e) { /* no old progress */ }
    }
    g = Object.assign(freshStore(), g);
    PLAYERS.forEach(function (p) {
      var pl = g.players[p.id] = Object.assign(freshPlayer(p.name), g.players[p.id] || {});
      if (!APP || p.hidden) pl.name = p.name;
      if (pl.doll && !pl.rev) pl.rev = 1;
    });
    if (APP) { g.custom = (window.APP_WORDS || []).slice(); g.customSynced = true; }
    return g;
  }
  /* The game keeps a copy on the device (for speed and for offline play) and saves in the app (Sync, below). */
  function saveLocal() { try { localStorage.setItem(KEY, JSON.stringify(G)); } catch (e) { /* no storage */ } }
  function pid(pl) { return PLAYERS.filter(function (p) { return G.players[p.id] === pl; })[0].id; }
  /* Call after each change to the profile of the girl who plays. */
  function save() {
    if (S) { S.rev = (S.rev || 0) + 1; saveLocal(); Sync.push(pid(S)); } else saveLocal();
  }

  function allWords() { return window.WORDS.concat(G.custom); }
  function allTopics() { return G.custom.length ? window.TOPICS.concat([{ id: "mine", en: "My words", bg: "Моите думи", pic: "⭐", tint: "#ff9f43" }]) : window.TOPICS; }
  /* Words, tile words, phrases, sentences and story pages */
  /* Names that are not lesson words but can have a recording: pet names with no word, and fish tank things. */
  var NAME_WORDS = null;
  function nameWords() {
    if (NAME_WORDS) return NAME_WORDS;
    NAME_WORDS = [];
    (window.Doll ? Doll.ITEMS : []).forEach(function (it) {
      if (it.slot === "pet" && !it.word) NAME_WORDS.push({ id: "pn-" + it.id.slice(4), topic: "petnames", bg: it.bg, en: it.name.toLowerCase(), pic: "🐾", img: window.PET_PICS && window.PET_PICS[it.id.slice(4)] });
    });
    ((window.TANK && window.TANK.items) || []).forEach(function (t) {
      NAME_WORDS.push({ id: t.id, topic: "tank", bg: t.bg, en: t.en.toLowerCase(), pic: "🐠", img: "pics/tank/" + t.id + ".webp" });
    });
    return NAME_WORDS;
  }
  function allItems() { return allWords().concat(window.TILES || [], window.PHRASES || [], nameWords()); }
  function wordsOf(topic) { return allItems().filter(function (w) { return w.topic === topic; }); }
  var byIdCache = null;
  function wordById(id) {
    var w = allWords().filter(function (x) { return x.id === id; })[0];
    if (w) return w;
    if (!byIdCache) { byIdCache = {}; (window.TILES || []).concat(window.PHRASES || [], nameWords()).forEach(function (x) { byIdCache[x.id] = x; }); }
    return byIdCache[id];
  }
  function stageTopic(id) { return (window.STAGE_TOPICS || []).filter(function (t) { return t.id === id; })[0]; }
  function isPhrase(w) { return !!(w && w.parts); }
  function doll() { return Doll.get(S.doll); }

  /* ---------- the game logo: "K-POP" between two lightning bolts, "BULGARIANS" in the colours of the Bulgarian flag ---------- */
  function logoSVG(cls) {
    /* the tablet app shows the title as a picture: Safari draws the SVG title text differently */
    if (APP) return '<img class="logo-svg ' + (cls || "") + '" src="logo.png" width="557" height="211" alt="Kpop Bulgarians">';
    var bolt = function (x, flip) {
      return '<g transform="translate(' + x + ' 14)' + (flip ? ' scale(-1 1)' : "") + '"><path d="M30 0 L-6 52 L14 52 L-4 100 L40 40 L19 40 L34 0 Z" fill="#ffd23f" stroke="#2a1746" stroke-width="5" stroke-linejoin="round"/>' +
        '<path d="M27 8 L6 40" stroke="#fff6b8" stroke-width="4" stroke-linecap="round"/></g>';
    };
    var txt = function (t, y, size, len, fill, extra) {
      var base = '<text x="300" y="' + y + '" text-anchor="middle" font-family="Unbounded, Nunito, Arial Black, sans-serif" font-weight="800" font-size="' + size + '" textLength="' + len + '" lengthAdjust="spacingAndGlyphs"';
      return base + ' fill="#2a1746" stroke="#2a1746" stroke-width="10" stroke-linejoin="round" transform="translate(0 6)">' + t + "</text>" +
        base + ' fill="' + fill + '" stroke="#2a1746" stroke-width="8" stroke-linejoin="round" paint-order="stroke"' + (extra || "") + ">" + t + "</text>";
    };
    return '<svg class="logo-svg ' + (cls || "") + '" viewBox="0 0 600 232" role="img" aria-label="Kpop Bulgarians">' +
      '<defs><linearGradient id="kbFlag" gradientUnits="userSpaceOnUse" x1="0" y1="163" x2="0" y2="211">' +
      '<stop offset="0" stop-color="#ffffff"/><stop offset=".34" stop-color="#ffffff"/><stop offset=".34" stop-color="#00966e"/><stop offset=".67" stop-color="#00966e"/><stop offset=".67" stop-color="#d62612"/><stop offset="1" stop-color="#d62612"/></linearGradient>' +
      '<linearGradient id="kbPop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8fd0"/><stop offset="1" stop-color="#ff2e93"/></linearGradient></defs>' +
      bolt(78, false) + bolt(522, true) +
      txt("K-POP", 106, 96, 330, "url(#kbPop)") +
      txt("BULGARIANS", 210, 62, 560, "url(#kbFlag)") +
      "</svg>";
  }

  /* ---------- pictures ---------- */
  /* A picture made of more than one thing: a phrase, a sentence or a story page. */
  function scenePic(sc, cls) {
    var inner = sc.map(function (x) {
      if (typeof x === "string") return "<span>" + esc(x) + "</span>";
      if (x.doll) { var d = Doll.get(x.doll); return '<span class="sd">' + Doll.render(d, Doll.starterSet(d).worn, { stage: false, glow: false }) + "</span>"; }
      if (x.e) { var s = ""; for (var i = 0; i < x.n; i++) s += esc(x.e); return '<span class="grp g' + Math.min(x.n, 6) + '">' + s + "</span>"; }
      return "";
    }).join("");
    return '<span class="pic scene s' + sc.length + " " + (cls || "") + '">' + inner + "</span>";
  }
  /* A drawn picture (pics.js) wins over the emoji. If the file does not load, the emoji shows instead. */
  function picSrc(w) { return w.img || (window.PICS && w.id && Object.prototype.hasOwnProperty.call(window.PICS, w.id) ? window.PICS[w.id] : ""); }
  function pic(w, cls) {
    var inner, src = picSrc(w);
    if (src) {
      var fb = w.scene ? scenePic(w.scene, cls) : pic({ pic: w.pic, color: w.color, num: w.num }, cls);
      return '<span class="pic has-img' + (/\/art\//.test(src) ? " art" : "") + " " + (cls || "") + '"><img src="' + esc(src) + '" alt="" draggable="false"><span class="fb">' + fb + "</span></span>";
    }
    if (w.scene) return scenePic(w.scene, cls);
    if (w.color) inner = '<svg viewBox="0 0 100 100"><path d="M50 8C68 4 84 14 88 32C98 44 96 64 84 74C80 90 60 98 46 90C30 96 12 86 12 68C2 56 6 36 18 28C22 12 38 6 50 8Z" fill="' + esc(w.color) + '" stroke="#2a1746" stroke-width="4" stroke-linejoin="round"/><ellipse cx="36" cy="32" rx="11" ry="6" fill="#fff" opacity=".5" transform="rotate(-30 36 32)"/></svg>';
    else if (w.num > 10) {
      /* 11 to 30: the number, then one bar for each ten and one dot for each one */
      var nt = Math.floor(w.num / 10), no = w.num % 10, cols = Math.ceil(no / 2), bw = 9, gap = 4, dw = 10;
      var tot = nt * (bw + 3) - 3 + (no ? gap + cols * dw : 0), x0 = 50 - tot / 2, g = "", k, j;
      for (k = 0; k < nt; k++) {
        var bx = x0 + k * (bw + 3);
        g += '<rect x="' + bx + '" y="60" width="' + bw + '" height="34" rx="2" fill="#3de8c5" stroke="#2a1746" stroke-width="1.6"/>';
        for (j = 1; j < 10; j++) g += '<line x1="' + bx + '" x2="' + (bx + bw) + '" y1="' + (60 + j * 3.4) + '" y2="' + (60 + j * 3.4) + '" stroke="#2a1746" stroke-width=".7"/>';
      }
      for (k = 0; k < no; k++) g += '<circle cx="' + (x0 + nt * (bw + 3) - 3 + gap + Math.floor(k / 2) * dw + dw / 2) + '" cy="' + (k % 2 ? 85 : 69) + '" r="4.2" fill="#ffd23f" stroke="#2a1746" stroke-width="1.4"/>';
      inner = '<svg viewBox="0 0 100 100"><text x="50" y="50" text-anchor="middle" font-size="48" font-family="Unbounded, Nunito, sans-serif" font-weight="800" fill="#ff4fa3" stroke="#2a1746" stroke-width="2.5">' + w.num + "</text>" + g + "</svg>";
    }
    else if (w.num) {
      var s = "", n = w.num, r1 = Math.min(n, 5), r2 = n - r1, i;
      for (i = 0; i < r1; i++) s += '<path transform="translate(' + (50 - r1 * 8 + i * 16) + ' ' + (r2 ? 64 : 72) + ') scale(.62)" d="' + STAR + '" fill="#ffd23f" stroke="#2a1746" stroke-width="1.6"/>';
      for (i = 0; i < r2; i++) s += '<path transform="translate(' + (50 - r2 * 8 + i * 16) + ' 81) scale(.62)" d="' + STAR + '" fill="#ffd23f" stroke="#2a1746" stroke-width="1.6"/>';
      inner = '<svg viewBox="0 0 100 100"><text x="50" y="' + (r2 ? 56 : 62) + '" text-anchor="middle" font-size="' + (n === 10 ? 56 : 64) + '" font-family="Unbounded, Nunito, sans-serif" font-weight="800" fill="#ff4fa3" stroke="#2a1746" stroke-width="2.5">' + n + "</text>" + s + "</svg>";
    } else inner = esc(w.pic || "❓");
    return '<span class="pic ' + (cls || "") + '">' + inner + "</span>";
  }
  document.addEventListener("error", function (e) {
    var t = e.target;
    if (t && t.tagName === "IMG" && t.parentNode && t.parentNode.classList && t.parentNode.classList.contains("has-img")) t.parentNode.classList.add("noimg");
  }, true);
  function wordline(w) {
    /* English first (the girls read English), then Bulgarian; no phonetic text (Nikolay, 2026-12-20) */
    return '<div class="wordline sticker reveal"><b class="enw">' + esc(w.en) + '</b><span class="bgw" lang="bg">' + esc(w.bg) + "</span></div>";
  }

  /* ---------- sound engine ----------
     All game sound goes through one Web Audio context.
     iPhone and iPad rules that this code handles:
       - sound can start only after a tap, so every tap "unlocks" the engine
       - the silent switch mutes Web Audio, unless the page is in "playback" mode */
  var ac = null, acStuck = false, curSrc = null, bufCache = {}, silentEl = null, spokeOnce = false;
  var IS_IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  /* half a second of silence (WAV), played in a loop on iOS to keep "playback" mode on */
  var SILENT_WAV = (function () {
    var n = 4000, b = new Uint8Array(44 + n), v = new DataView(b.buffer), w = function (o, t) { for (var i = 0; i < t.length; i++) b[o + i] = t.charCodeAt(i); };
    w(0, "RIFF"); v.setUint32(4, 36 + n, true); w(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, "data"); v.setUint32(40, n, true);
    for (var i = 44; i < b.length; i++) b[i] = 128;
    var str = ""; for (var k = 0; k < b.length; k++) str += String.fromCharCode(b[k]);
    return "data:audio/wav;base64," + btoa(str);
  })();
  function unlockAudio(e) {
    /* Not for a tap or a key in a text box: on the iPad, starting sound there closes the keyboard (Nikolay, 2026-12-20). */
    var tg = e && e.target;
    if (tg && tg.closest && tg.closest("input, textarea, select, [contenteditable]")) return;
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) { /* not supported */ }
    /* iOS stops the sound context when another app (for example Voice Memos) uses the sound.
       Such a context often does not start again, so the game makes a new one. */
    if (ac && (ac.state === "interrupted" || ac.state === "closed" || acStuck)) {
      try { ac.close(); } catch (e) { /* ignore */ }
      ac = null; acStuck = false; bufCache = {}; Clips.mem = {};
      if (silentEl) { try { silentEl.pause(); } catch (e) { /* ignore */ } silentEl = null; }
    }
    if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ac = null; } }
    if (ac && ac.state !== "running") { try { ac.resume(); } catch (e) { /* stays suspended */ } }
    if (ac) { try { var s = ac.createBufferSource(); s.buffer = ac.createBuffer(1, 1, 22050); s.connect(ac.destination); s.start(0); } catch (e) { /* ignore */ } }
    if (IS_IOS) {
      try {
        if (!silentEl) { silentEl = new Audio(SILENT_WAV); silentEl.loop = true; silentEl.setAttribute("playsinline", ""); }
        if (silentEl.paused && !document.hidden) { var p = silentEl.play(); if (p && p.catch) p.catch(function () {}); }
      } catch (e) { /* ignore */ }
    }
    /* the first use of the device voice must also come from a tap */
    if (!spokeOnce && "speechSynthesis" in window) {
      try { var u = new SpeechSynthesisUtterance(" "); u.volume = 0; speechSynthesis.speak(u); spokeOnce = true; } catch (e) { /* ignore */ }
    }
  }
  function tone(f, at, dur, type, vol) {
    if (G.mute || !ac) return;
    try {
      var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
      o.type = type || "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + dur + 0.05);
    } catch (e) { /* no sound */ }
  }
  var sfx = {
    coin: function () { tone(988, 0, 0.09, "square", 0.08); tone(1319, 0.08, 0.3, "square", 0.08); },
    wrong: function () { tone(300, 0, 0.18, "sine", 0.14); tone(240, 0.14, 0.28, "sine", 0.12); },
    tap: function () { /* no sound: Nikolay asked for silent taps (2026-12-19) */ },
    buy: function () { /* no sound: Nikolay asked for no sound when buying (2026-12-20) */ },
    win: function () { return Music.finale(); },
    round: function () { return Music.sting(); }
  };

  /* ---------- K-pop jingles ----------
     A small synthesizer made with Web Audio: drums, bass, chord stabs, a lead with echo, and bells.
     All jingles are original. Each step is a 16th note. A song has 2 bars (32 steps) and a final hit.
       chords : one chord for each 8 steps (MIDI note numbers)
       bass   : one root note for each 8 steps
       lead   : [step, length in steps, MIDI note]
       kick, clap, hat : 32 characters, x = hit, o = open hi-hat */
  var Music = (function () {
    var master = null, delay = null, noiseBuf = null, last = -1;
    var SONGS = [
      { name: "Star Power", bpm: 128, stab: [0, 3, 6], bassHits: [0, 3, 6],
        chords: [[57, 60, 65], [59, 62, 67], [59, 64, 67], [57, 60, 64]], bass: [41, 43, 40, 45],
        lead: [[0, 2, 72], [2, 2, 74], [4, 2, 76], [6, 2, 79], [8, 3, 79], [11, 1, 77], [12, 2, 76], [14, 2, 74],
               [16, 2, 76], [18, 2, 72], [20, 3, 76], [23, 1, 74], [24, 2, 72], [26, 2, 69], [28, 4, 71]],
        kick: "x...x...x...x...x...x...x...x.x.", clap: "....x.......x.......x.......x.xx", hat: "..x...x...x...x...x...x...x.xxxx",
        fin: { chord: [60, 64, 67, 72], bass: 36, lead: 72, bells: [84, 88, 91, 96] } },
      { name: "Moon Dance", bpm: 120, stab: [0, 2, 5], bassHits: [0, 3, 5, 6],
        chords: [[57, 60, 64], [57, 60, 65], [55, 60, 64], [55, 59, 62]], bass: [45, 41, 36, 43],
        lead: [[0, 2, 76], [2, 1, 76], [3, 1, 74], [4, 2, 72], [6, 2, 74], [8, 4, 76], [12, 2, 79], [14, 2, 76],
               [16, 2, 81], [18, 2, 79], [20, 2, 76], [22, 2, 74], [24, 3, 72], [27, 1, 74], [28, 4, 76]],
        kick: "x..x..x.x..x..x.x..x..x.x..x.xxx", clap: "....x.......x.......x.......xxxx", hat: "x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.",
        fin: { chord: [60, 64, 67, 72], bass: 36, lead: 79, bells: [79, 84, 88, 91] } },
      { name: "Glow Up", bpm: 132, stab: [0, 3, 4, 6], bassHits: [0, 2, 4, 6],
        chords: [[60, 64, 67], [62, 66, 69], [59, 62, 66], [59, 64, 67]], bass: [36, 38, 35, 40],
        lead: [[0, 1, 79], [1, 1, 81], [2, 2, 83], [4, 2, 81], [6, 2, 79], [8, 2, 78], [10, 2, 74], [12, 4, 76],
               [16, 1, 79], [17, 1, 81], [18, 2, 83], [20, 2, 86], [22, 2, 83], [24, 2, 81], [26, 2, 78], [28, 4, 79]],
        kick: "x...x...x...x...x...x...x...x...", clap: "....x.......x.......x.......xxxx", hat: "..o...o...o...o...o...o...o.....",
        fin: { chord: [62, 67, 71, 74], bass: 43, lead: 83, bells: [86, 91, 95, 98] } },
      { name: "Big Show", bpm: 124, stab: [0, 6], bassHits: [0, 6],
        chords: [[62, 65, 69], [62, 65, 70], [60, 65, 69], [60, 64, 67]], bass: [38, 34, 41, 36],
        lead: [[0, 2, 77], [2, 2, 77], [4, 1, 76], [5, 1, 77], [6, 2, 79], [8, 2, 81], [10, 2, 79], [12, 2, 77],
               [14, 2, 76], [16, 2, 74], [18, 2, 77], [20, 2, 81], [22, 2, 84], [24, 3, 82], [27, 1, 81], [28, 4, 79]],
        kick: "x.........x.....x.........x.x...", clap: "........x...............x...xxxx", hat: "x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.",
        fin: { chord: [65, 69, 72, 77], bass: 41, lead: 81, bells: [81, 84, 89, 93] } }
    ];
    function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
    function out() {
      if (master && master.context === ac) return master;
      noiseBuf = null;
      var comp = ac.createDynamicsCompressor();
      comp.threshold.value = -16; comp.ratio.value = 4; comp.attack.value = 0.004; comp.release.value = 0.2;
      master = ac.createGain(); master.gain.value = 0.6; master.connect(comp); comp.connect(ac.destination);
      delay = ac.createDelay(1); var fb = ac.createGain(), wet = ac.createGain();
      fb.gain.value = 0.3; wet.gain.value = 0.28; delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(master);
      return master;
    }
    function noise() {
      if (!noiseBuf) { noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); var d = noiseBuf.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
      var n = ac.createBufferSource(); n.buffer = noiseBuf; return n;
    }
    function env(g, t, a, peak, dec) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); }
    function filt(type, f, q) { var b = ac.createBiquadFilter(); b.type = type; b.frequency.value = f; if (q) b.Q.value = q; return b; }
    function kick(t) {
      var o = ac.createOscillator(), g = ac.createGain();
      o.frequency.setValueAtTime(165, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.13);
      env(g, t, 0.003, 0.95, 0.3); o.connect(g); g.connect(out()); o.start(t); o.stop(t + 0.4);
    }
    function clap(t) {
      [0, 0.011, 0.022].forEach(function (d, i) {
        var n = noise(), f = filt("bandpass", 1300, 0.9), g = ac.createGain();
        env(g, t + d, 0.001, 0.55, i < 2 ? 0.02 : 0.18); n.connect(f); f.connect(g); g.connect(out()); n.start(t + d); n.stop(t + d + 0.3);
      });
    }
    function hat(t, open) {
      var n = noise(), f = filt("highpass", 7500), g = ac.createGain();
      env(g, t, 0.001, open ? 0.16 : 0.12, open ? 0.22 : 0.035); n.connect(f); f.connect(g); g.connect(out()); n.start(t); n.stop(t + 0.3);
    }
    function crash(t) {
      var n = noise(), f = filt("highpass", 4500), g = ac.createGain();
      env(g, t, 0.004, 0.3, 1.3); n.connect(f); f.connect(g); g.connect(out()); n.start(t); n.stop(t + 1.4);
    }
    function riser(t, len) {
      var n = noise(), f = filt("bandpass", 800, 2), g = ac.createGain();
      f.frequency.setValueAtTime(600, t); f.frequency.exponentialRampToValueAtTime(9000, t + len);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22, t + len); g.gain.exponentialRampToValueAtTime(0.0001, t + len + 0.05);
      n.connect(f); f.connect(g); g.connect(out()); n.start(t); n.stop(t + len + 0.1);
    }
    function bass(t, m, dur) {
      var o = ac.createOscillator(), f = filt("lowpass", 1500, 4), g = ac.createGain();
      o.type = "sawtooth"; o.frequency.value = hz(m);
      f.frequency.setValueAtTime(1600, t); f.frequency.exponentialRampToValueAtTime(260, t + dur);
      env(g, t, 0.005, 0.32, dur); o.connect(f); f.connect(g); g.connect(out()); o.start(t); o.stop(t + dur + 0.05);
    }
    function stab(t, notes, dur) {
      var f = filt("lowpass", 3000, 1), g = ac.createGain();
      f.frequency.setValueAtTime(3600, t); f.frequency.exponentialRampToValueAtTime(900, t + dur);
      env(g, t, 0.004, 0.11, dur); f.connect(g); g.connect(out());
      notes.forEach(function (m) {
        [-11, 11].forEach(function (cents) {
          var o = ac.createOscillator(); o.type = "sawtooth"; o.frequency.value = hz(m); o.detune.value = cents;
          o.connect(f); o.start(t); o.stop(t + dur + 0.05);
        });
      });
    }
    function lead(t, m, dur) {
      var g = ac.createGain(), f = filt("lowpass", 4200, 2), a = ac.createOscillator(), b = ac.createOscillator();
      a.type = "square"; b.type = "sawtooth"; a.frequency.value = hz(m); b.frequency.value = hz(m); b.detune.value = 7;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.13, t + 0.012);
      g.gain.setValueAtTime(0.13, t + Math.max(0.02, dur - 0.05)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      a.connect(f); b.connect(f); f.connect(g); g.connect(out()); g.connect(delay);
      a.start(t); b.start(t); a.stop(t + dur + 0.02); b.stop(t + dur + 0.02);
    }
    function bell(t, m) {
      [1, 2.01].forEach(function (k, i) {
        var o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = hz(m) * k;
        env(g, t, 0.002, i ? 0.03 : 0.1, 0.7); o.connect(g); g.connect(out()); g.connect(delay); o.start(t); o.stop(t + 0.8);
      });
    }
    function ready() {
      if (G.mute || !ac) return false;
      try { if (ac.state !== "running") ac.resume(); } catch (e) { return false; }
      return true;
    }
    /* Play one song. Gives its length in milliseconds (0 = no sound). */
    function play(song, shift) {
      if (!ready()) return 0;
      try {
        var st = 60 / song.bpm / 4, t0 = ac.currentTime + 0.06, k = shift || 0, i;
        out(); delay.delayTime.setValueAtTime(st * 3, t0);
        for (i = 0; i < 32; i++) {
          var t = t0 + i * st;
          if (song.kick[i] === "x") kick(t);
          if (song.clap[i] === "x") clap(t);
          if (song.hat[i] === "x" || song.hat[i] === "o") hat(t, song.hat[i] === "o");
        }
        song.chords.forEach(function (ch, c) {
          song.stab.forEach(function (s) { stab(t0 + (c * 8 + s) * st, ch.map(function (m) { return m + k; }), st * 1.6); });
          song.bassHits.forEach(function (s, j) { bass(t0 + (c * 8 + s) * st, song.bass[c] + k + (j === song.bassHits.length - 1 && j > 1 ? 12 : 0), st * 1.8); });
        });
        song.lead.forEach(function (n) { lead(t0 + n[0] * st, n[2] + k, n[1] * st * 0.95); });
        riser(t0 + 24 * st, 8 * st);
        var te = t0 + 32 * st, f = song.fin;
        kick(te); clap(te); crash(te);
        stab(te, f.chord.map(function (m) { return m + k; }), 1.3);
        bass(te, f.bass + k, 1.1);
        lead(te, f.lead + k, 0.9);
        f.bells.forEach(function (m, j) { bell(te + 0.12 + j * st, m + k + 12); });
        return Math.round((32 * st + 1.5) * 1000);
      } catch (e) { return 0; }
    }
    return {
      SONGS: SONGS,
      /* a full jingle for the end of a lesson (a different one each time) */
      finale: function () {
        var i; do { i = Math.random() * SONGS.length | 0; } while (i === last && SONGS.length > 1);
        last = i; return play(SONGS[i], 0);
      },
      /* a short jingle for the end of a round */
      sting: function () {
        if (!ready()) return 0;
        try {
          var k = [0, 2, 5, 7][Math.random() * 4 | 0], st = 60 / 140 / 4, t0 = ac.currentTime + 0.04;
          out(); delay.delayTime.setValueAtTime(st * 3, t0);
          [72, 76, 79].forEach(function (m, j) { lead(t0 + j * st, m + k, st * 0.9); hat(t0 + j * st); });
          var te = t0 + 4 * st;
          kick(te); clap(te); crash(te);
          stab(te, [60 + k, 64 + k, 67 + k, 72 + k], 0.7); bass(te, 36 + k, 0.6); lead(te, 84 + k, 0.5);
          [84, 88, 91].forEach(function (m, j) { bell(te + 0.1 + j * st, m + k + 12); });
          return 1300;
        } catch (e) { return 0; }
      }
    };
  })();
  /* Load a sound file (or a recording) and play it through the engine. */
  function decode(ab) { return new Promise(function (res) { try { var p = ac.decodeAudioData(ab, res, function () { res(null); }); if (p && p.catch) p.catch(function () { res(null); }); } catch (e) { res(null); } }); }
  function loadBuf(url) {
    if (!ac) return Promise.resolve(null);
    if (!bufCache[url]) {
      bufCache[url] = fetch(url).then(function (r) { if (!r.ok) throw new Error("missing"); return r.arrayBuffer(); }).then(decode)
        .catch(function () { return null; }).then(function (b) { if (!b) delete bufCache[url]; return b; });
    }
    return bufCache[url];
  }
  function stopSound() { if (curSrc) { try { curSrc.onended = null; curSrc.stop(); } catch (e) { /* ended */ } curSrc = null; } if (curAudio) { try { curAudio.pause(); } catch (e) { /* ignore */ } } }
  /* Gives true when the sound context runs. If it does not start in 400 ms, the next tap makes a new one. */
  function acReady() {
    if (!ac) return Promise.resolve(false);
    if (ac.state === "running") return Promise.resolve(true);
    try { ac.resume(); } catch (e) { /* ignore */ }
    return new Promise(function (res) {
      var n = 0, t = setInterval(function () {
        if (ac && ac.state === "running") { clearInterval(t); res(true); }
        else if (++n >= 8) { clearInterval(t); acStuck = true; res(false); }
      }, 50);
    });
  }
  function playBuf(buf) {
    return acReady().then(function (ok) { return ok ? startBuf(buf) : false; });
  }
  function startBuf(buf) {
    return new Promise(function (res) {
      try {
        stopSound();
        var s = ac.createBufferSource(), done = false, fin = function () { if (!done) { done = true; res(true); } };
        s.buffer = buf; s.connect(ac.destination); s.onended = fin; curSrc = s; s.start(0);
        setTimeout(fin, buf.duration * 1000 + 500);
      } catch (e) { res(false); }
    });
  }
  function playFile(url) {
    if (!ac) return playSrc(url);
    return loadBuf(url).then(function (buf) { return buf ? playBuf(buf) : false; });
  }

  /* ---------- a cache of recordings on this device (IndexedDB) ---------- */
  var Rec = {
    db: null,
    open: function () {
      var self = this;
      return new Promise(function (res) {
        try {
          var r = indexedDB.open("bulgarian-stars", 1);
          r.onupgradeneeded = function () { r.result.createObjectStore("audio"); };
          r.onsuccess = function () { self.db = r.result; res(); };
          r.onerror = function () { res(); };
        } catch (e) { res(); }
      });
    },
    tx: function (mode, fn) {
      var self = this;
      return new Promise(function (res) {
        if (!self.db) return res(null);
        try { var q = fn(self.db.transaction("audio", mode).objectStore("audio")); q.onsuccess = function () { res(q.result); }; q.onerror = function () { res(null); }; } catch (e) { res(null); }
      });
    },
    put: function (id, val) { return this.tx("readwrite", function (s) { return s.put(val, id); }); },
    get: function (id) { return this.tx("readonly", function (s) { return s.get(id); }); },
    del: function (id) { return this.tx("readwrite", function (s) { return s.delete(id); }); }
  };

  /* ---------- saved in the app ----------
     The artifact database keeps everything that must work on every device:
       players/anna, players/maya   one document for each profile (coins, doll, clothes, progress)
       words/<id>                   the words that a grown-up added
       voice/<id>                   one recording for each word (WAV as text)
       meta/voice                   the list of recorded words
     Each profile has a counter "rev". The copy with the higher rev is the newer one. */
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  var Sync = {
    db: null, state: "starting", ready: {}, timers: {}, busy: {}, again: {}, vidx: {}, waitOver: false, lastError: "",
    start: function () {
      var self = this;
      setTimeout(function () { if (!self.waitOver) { self.waitOver = true; self.refresh(); } }, 5000);
      if (APP) { this.state = "app"; this.waitOver = true; return; }
      if (!(window.claude && window.claude.use)) { this.state = "off"; this.waitOver = true; return; }
      window.claude.use("db").then(function (db) {
        if (!db) { self.state = "off"; self.waitOver = true; self.refresh(); return; }
        self.db = db; self.state = "loading";
        var fail = function (e) { self.state = "error"; self.lastError = (e && e.code) || "error"; self.waitOver = true; self.refresh(); };
        PLAYERS.forEach(function (p) { db.doc("players/" + p.id).onSnapshot(function (snap) { self.onPlayer(p.id, snap); }, fail); });
        db.collection("words").onSnapshot(function (snap) { self.onWords(snap); }, fail);
        db.doc("meta/voice").onSnapshot(function (snap) { self.onVoice(snap); }, fail);
        setTimeout(function () { if (self.state === "loading") { self.state = "slow"; self.refresh(); } }, 10000);
      }).catch(function () { self.state = "off"; self.waitOver = true; self.refresh(); });
    },
    allReady: function () { var self = this; return PLAYERS.every(function (p) { return self.ready[p.id]; }); },
    canPlay: function () { return this.waitOver || this.state === "off" || this.allReady(); },
    onPlayer: function (id, snap) {
      if (snap.metadata && snap.metadata.hasPendingWrites) return;
      var local = G.players[id], remote = snap.exists ? snap.data() : null;
      if (remote && (remote.rev || 0) > (local.rev || 0)) {
        var copy = clone(remote), base = freshPlayer(local.name), k;
        for (k in base) local[k] = copy[k] != null ? copy[k] : base[k];
        local.rev = copy.rev; local.name = base.name;
        saveLocal(); this.refresh(id);
      }
      if (!(snap.metadata && snap.metadata.fromCache)) {
        var first = !this.ready[id];
        this.ready[id] = true;
        if ((local.rev || 0) > ((remote && remote.rev) || 0)) this.push(id);
        if (this.allReady()) { if (this.state !== "error") this.state = "ok"; if (first) this.refresh(); }
      }
    },
    onWords: function (snap) {
      var definitive = !(snap.metadata && snap.metadata.fromCache), self = this;
      if (!definitive && snap.empty) return;
      var remote = snap.docs.map(function (d) { return clone(d.data()); }).filter(function (w) { return w && w.id && w.bg; });
      if (definitive && !G.customSynced) {
        /* first time: move the words that were only on this device into the app */
        var have = {}; remote.forEach(function (w) { have[w.id] = 1; });
        G.custom.forEach(function (w) { if (!have[w.id]) { remote.push(w); self.db.doc("words/" + w.id).set(clone(w)).catch(function () {}); } });
        G.customSynced = true;
      }
      remote.sort(function (a, b) { return a.id < b.id ? -1 : 1; });
      G.custom = remote; saveLocal(); this.refresh();
    },
    onVoice: function (snap) {
      if (snap.metadata && snap.metadata.hasPendingWrites) return;
      if (snap.exists) { this.vidx = clone(snap.data().v || {}); this.refresh(); }
      if (!(snap.metadata && snap.metadata.fromCache)) Clips.upload();
    },
    /* save one profile in the app, a short time after the last change */
    push: function (id) {
      var self = this;
      if (!this.db || !this.ready[id]) return;
      clearTimeout(this.timers[id]);
      this.timers[id] = setTimeout(function () { self.flush(id); }, 700);
    },
    flush: function (id) {
      var self = this;
      if (this.busy[id]) { this.again[id] = true; return; }
      this.busy[id] = true;
      this.db.doc("players/" + id).set(clone(G.players[id])).then(function () { if (self.state === "error") self.state = "ok"; self.lastError = ""; },
        function (e) { self.lastError = (e && e.code) || "error"; })
        .then(function () { self.busy[id] = false; if (self.again[id]) { self.again[id] = false; self.flush(id); } });
    },
    /* show new data on the screens that can change with no risk */
    refresh: function (id) {
      if (!app) return;
      var typing = document.activeElement && document.activeElement.matches && document.activeElement.matches("input,select,textarea");
      if ((view === "home" || view === "topics" || ((view === "parent" || view === "studio") && !typing)) && !(view === "studio" && P.batch)) {
        /* new data from the app: draw again, but keep the scroll place */
        var m = $("main"), se = document.scrollingElement, ms = m ? m.scrollTop : 0, ds = se ? se.scrollTop : 0;
        render();
        m = $("main"); if (m) m.scrollTop = ms; if (se) se.scrollTop = ds;
      }
      else if (S && id && G.players[id] === S) { var n = $("#coinN"); if (n) n.textContent = S.coins; }
    },
    label: function () {
      if (APP) return "The game saves on this tablet after each change. Make a backup from time to time, so that you can move the progress to a new tablet.";
      if (this.state === "ok") return "Saved in the app. It works on every device with your Claude account.";
      if (this.state === "off") return "This device can not save in the app. The game saves on this device only. Open the game with your Claude account to save in the app.";
      if (this.state === "error") return "The app storage gave an error (" + this.lastError + "). The game saves on this device and tries again.";
      return "The game is loading the saved data from the app.";
    }
  };

  /* ---------- recordings of the words ---------- */
  function bufToB64(ab) { var b = new Uint8Array(ab), out = "", i; for (i = 0; i < b.length; i += 0x8000) out += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(out); }
  function b64ToBuf(t) { var bin = atob(t), b = new Uint8Array(bin.length), i; for (i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i); return b.buffer; }
  var Clips = {
    mem: {},
    stamp: function (id) { return Sync.vidx[id] || (G.localClips && G.localClips[id]) || 0; },
    has: function (id) { return !!this.stamp(id); },
    count: function () { var n = 0; allWords().forEach(function (w) { if (hasRecording(w)) n++; }); return n; },
    /* gives the sound of a recorded word, ready to play */
    get: function (id) {
      var self = this, t = this.stamp(id);
      if (!t || !ac) return Promise.resolve(null);
      if (this.mem[id] && this.mem[id].t === t) return Promise.resolve(this.mem[id].buf);
      return Rec.get(id).then(function (c) {
        if (c && c.wav && (c.t === t || !Sync.db)) return c.wav;
        if (!Sync.db) return null;
        return Sync.db.doc("voice/" + id).get().then(function (snap) {
          if (!snap.exists) return null;
          var d = snap.data(), ab = b64ToBuf(d.wav);
          Rec.put(id, { t: d.t, wav: ab.slice(0) });
          return ab;
        });
      }).then(function (ab) { return ab ? decode(ab.slice(0)) : null; })
        .then(function (buf) { if (buf) self.mem[id] = { t: t, buf: buf }; return buf; })
        .catch(function () { return null; });
    },
    save: function (id, wav, ms) {
      var t = Date.now();
      delete this.mem[id];
      Rec.put(id, { t: t, wav: wav.slice(0) });
      if (!Sync.db) { G.localClips[id] = t; saveLocal(); return Promise.resolve(); }
      return Sync.db.doc("voice/" + id).set({ wav: bufToB64(wav), ms: ms, t: t }).then(function () { Sync.vidx[id] = t; });
    },
    remove: function (id) {
      delete this.mem[id]; Rec.del(id);
      /* also remove a copy saved only on this device, or the word still shows "Saved" (Nikolay, 2026-12-20) */
      if (G.localClips && G.localClips[id]) { delete G.localClips[id]; saveLocal(); }
      if (!Sync.db) return Promise.resolve();
      delete Sync.vidx[id];
      return Sync.db.doc("voice/" + id).delete().then(function () { return Clips.commit(); });
    },
    /* Recordings saved on this device while the app was not connected: move them into the app,
       so every device has them (Nikolay, 2026-12-20). */
    upload: function () {
      var self = this, lc = G.localClips || {}, ids = Object.keys(lc);
      if (!Sync.db || self.uploading || !ids.length) return;
      self.uploading = true;
      var moved = 0, i = 0;
      var next = function () {
        if (i >= ids.length) {
          self.uploading = false; saveLocal();
          return (moved ? self.commit() : Promise.resolve()).catch(function () {}).then(function () { Sync.refresh(); });
        }
        var id = ids[i++], t = lc[id];
        if (Sync.vidx[id]) { delete lc[id]; return next(); }  /* the app already has a recording for this word */
        return Rec.get(id).then(function (c) {
          if (!c || !c.wav) { delete lc[id]; return; }  /* the sound is gone from this device */
          return Sync.db.doc("voice/" + id).set({ wav: bufToB64(c.wav), ms: c.ms || 0, t: t }).then(function () { Sync.vidx[id] = t; delete lc[id]; moved++; });
        }).catch(function () {}).then(next);
      };
      next();
    },
    /* write the list of recorded words. Call one time after a group of saves. */
    commit: function () { return Sync.db ? Sync.db.doc("meta/voice").set({ v: clone(Sync.vidx) }) : Promise.resolve(); }
  };

  /* Cut a recording into words. A pause of about half a second divides two words. */
  function splitSpeech(buf, want) {
    var sr = buf.sampleRate, n = buf.length, x = new Float32Array(n), c, i, d;
    for (c = 0; c < buf.numberOfChannels; c++) { d = buf.getChannelData(c); for (i = 0; i < n; i++) x[i] += d[i] / buf.numberOfChannels; }
    var fr = Math.round(sr * 0.02), nf = Math.floor(n / fr), env = new Float32Array(nf), f, sum;
    for (f = 0; f < nf; f++) { sum = 0; for (i = f * fr; i < (f + 1) * fr; i++) sum += x[i] * x[i]; env[f] = Math.sqrt(sum / fr); }
    var sorted = Array.prototype.slice.call(env).sort(function (a, b) { return a - b; });
    var floor = sorted[Math.floor(nf * 0.15)] || 0, peak = sorted[Math.floor(nf * 0.99)] || 0;
    var thr = Math.max(floor * 3.5, peak * 0.1, 0.003), segs = [], start = -1, last = -1;
    for (f = 0; f < nf; f++) {
      if (env[f] > thr) { if (start < 0) start = f; last = f; }
      else if (start >= 0 && f - last > 22) { segs.push([start, last]); start = -1; }       /* 22 frames = 0.44 s of silence */
    }
    if (start >= 0) segs.push([start, last]);
    segs = segs.filter(function (g) { return g[1] - g[0] >= 5; });                              /* at least 0.12 s of speech */
    /* A comma or a full stop inside one line makes a short pause. When there are more parts than lines,
       join the two parts with the shortest pause between them, until the counts match (Nikolay, 2026-12-20). */
    while (want && segs.length > want) {
      var bi = 0, bg = Infinity;
      for (i = 0; i < segs.length - 1; i++) { var gp = segs[i + 1][0] - segs[i][1]; if (gp < bg) { bg = gp; bi = i; } }
      segs.splice(bi, 2, [segs[bi][0], segs[bi + 1][1]]);
    }
    /* Soft sounds at the start or end of a word (в, ф, с, х) are quieter than the threshold: walk out from each part
       while there is still some sound (up to 0.4 s), so the start and the end of the word are kept (Nikolay, 2026-12-20). */
    var lo = Math.max(floor * 2.5, thr * 0.12);
    function grow(f, dir, stop, max) {
      var best = f, quiet = 0;
      for (var s2 = 1; s2 <= max; s2++) {
        var q = f + dir * s2; if (q < 0 || q >= nf || (dir < 0 ? q <= stop : q >= stop)) break;
        if (env[q] > lo) { best = q; quiet = 0; } else if (++quiet > 3) break;
      }
      return best;
    }
    segs = segs.map(function (g, j) {
      var prevEnd = j ? segs[j - 1][1] + 2 : -1, nextStart = j < segs.length - 1 ? segs[j + 1][0] - 2 : nf;
      return [grow(g[0], -1, prevEnd, 20), grow(g[1], 1, nextStart, 20)];
    });
    return segs.map(function (g) {
      var a = Math.max(0, g[0] * fr - Math.round(sr * 0.08)), b = Math.min(n, (g[1] + 1) * fr + Math.round(sr * 0.2));
      return makeClip(x.subarray(a, Math.min(b, a + Math.round(sr * 10))), sr);
    });
  }
  /* Make a small WAV (22 kHz, mono) from a piece of sound. */
  function makeClip(x, sr) {
    var R = 22050, m = Math.max(1, Math.round(x.length * R / sr)), y = new Float32Array(m), k = sr / R, i, j, a, b, sum, peak = 0;
    for (i = 0; i < m; i++) {
      a = Math.floor(i * k); b = Math.max(a + 1, Math.min(x.length, Math.floor((i + 1) * k))); sum = 0;
      for (j = a; j < b; j++) sum += x[j];
      y[i] = sum / (b - a); if (Math.abs(y[i]) > peak) peak = Math.abs(y[i]);
    }
    var gain = peak > 0 ? Math.min(8, 0.9 / peak) : 1, fade = Math.min(400, m >> 2);
    var wav = new ArrayBuffer(44 + m * 2), v = new DataView(wav), w = function (o, t) { for (var q = 0; q < t.length; q++) v.setUint8(o + q, t.charCodeAt(q)); };
    w(0, "RIFF"); v.setUint32(4, 36 + m * 2, true); w(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, R, true); v.setUint32(28, R * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, "data"); v.setUint32(40, m * 2, true);
    for (i = 0; i < m; i++) {
      var g = gain * (i < fade ? i / fade : 1) * (m - i < fade ? (m - i) / fade : 1), val = Math.max(-1, Math.min(1, y[i] * g));
      y[i] = val; v.setInt16(44 + i * 2, val * 32767, true);
    }
    return { wav: wav, f32: y, ms: Math.round(m / R * 1000) };
  }
  function playClip(clip) {
    if (!ac) return;
    try { var b = ac.createBuffer(1, clip.f32.length, 22050); b.getChannelData(0).set(clip.f32); playBuf(b); } catch (e) { /* no sound */ }
  }

  /* ---------- voices ----------
     Order for a Bulgarian word:
       1. a recording added on this device (Grown-ups area)
       2. a recording file audio/<id>.mp3 listed in RECORDED_AUDIO (words.js)
       3. a game voice file voice/bg/<id>.mp3, if window.GAME_VOICE lists it (none yet)
       4. the Bulgarian voice of the device (bg-BG)
       5. the Claude voice, if this page can use it. The game also changes to this
          voice when the device voice does not start.
       6. no sound: the game shows the word as text
     The Grown-ups area has a setting to use only the device voice or only the Claude voice. */
  var Voice = { bg: null, en: null, tts: null, checked: false, count: 0 };
  var GV = window.GAME_VOICE || { bg: [], en: [] };
  var sayTok = 0, curAudio = null, curUtter = null, synthFails = 0;
  function loadVoices() {
    if (!("speechSynthesis" in window)) { Voice.checked = true; return; }
    var v = speechSynthesis.getVoices() || [];
    Voice.count = v.length;
    if (v.length) Voice.checked = true;
    Voice.bg = v.filter(function (x) { return /^bg/i.test(x.lang); })[0] || null;
    Voice.en = v.filter(function (x) { return /^en[-_]GB/i.test(x.lang); })[0] || v.filter(function (x) { return /^en/i.test(x.lang); })[0] || null;
  }
  /* Speak with the device voice. Gives true if the voice started. */
  function synth(text, lang, voice, rate) {
    return new Promise(function (res) {
      try {
        var u = new SpeechSynthesisUtterance(text), done = false, started = false;
        var fin = function (ok) { if (!done) { done = true; if (!ok) synthFails++; else synthFails = 0; res(ok); } };
        u.lang = lang; if (voice) u.voice = voice; u.rate = rate;
        u.onstart = function () { started = true; };
        u.onend = function () { fin(true); };
        u.onerror = function (e) { fin(started || (e && (e.error === "interrupted" || e.error === "canceled"))); };
        curUtter = u;                       /* keep a reference: Safari can drop the events without it */
        setTimeout(function () { if (!started && !done) { try { speechSynthesis.cancel(); } catch (e) { /* ignore */ } fin(false); } }, 2000);
        setTimeout(function () { fin(true); }, 2500 + text.length * 260);
        if (speechSynthesis.speaking || speechSynthesis.pending) { speechSynthesis.cancel(); setTimeout(function () { speechSynthesis.speak(u); }, 80); }
        else speechSynthesis.speak(u);
        spokeOnce = true;
      } catch (e) { synthFails++; res(false); }
    });
  }
  function claudeSay(text, lang) {
    if (!Voice.tts) return Promise.resolve(false);
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    return Voice.tts.speak(text, lang === "bg" ? { language: "bg", rate: 0.85 } : { language: "en-GB" }).then(function () { return true; }).catch(function () { return false; });
  }
  /* iOS has a Bulgarian voice, but it does not always give the list of voices to a page. */
  function canSynthBg() { return "speechSynthesis" in window && (!!Voice.bg || (Voice.count === 0 && IS_IOS)); }
  function voiceInUse() {
    var pref = G.voicePref;
    if (Voice.tts && (pref === "claude" || (pref !== "device" && (!canSynthBg() || synthFails >= 2)))) return "claude";
    return canSynthBg() ? "device" : "none";
  }
  function playSrc(src) {
    return new Promise(function (res) {
      try {
        stopSound();
        var a = curAudio = new Audio(src), done = false;
        var fin = function (ok) { if (!done) { done = true; res(ok); } };
        a.onended = function () { fin(true); }; a.onerror = function () { fin(false); };
        setTimeout(function () { fin(true); }, 8000);
        var p = a.play(); if (p && p.catch) p.catch(function () { fin(false); });
      } catch (e) { res(false); }
    });
  }
  function hasRecording(w) { return Clips.has(w.id) || (window.RECORDED_AUDIO || []).indexOf(w.id) >= 0; }
  function hasGameVoice(w) { return GV.bg.indexOf(w.id) >= 0; }
  function canSay(w) { return hasRecording(w) || hasGameVoice(w) || canSynthBg() || !!Voice.tts; }
  function deviceBg(text) {
    var use = voiceInUse();
    if (use === "claude") return claudeSay(text, "bg");
    if (use === "device") {
      return synth(text, "bg-BG", Voice.bg, 0.8).then(function (started) { if (!started && G.voicePref !== "device") return claudeSay(text, "bg"); });
    }
    return Promise.resolve();
  }
  /* A short Bulgarian phrase. id = the name of a game voice file, if there is one. */
  function sayBgText(text, id) {
    stopSound();
    if (id && GV.bg.indexOf(id) >= 0) {
      return playFile("voice/bg/" + id + ".mp3").then(function (ok) { if (!ok) return deviceBg(text); });
    }
    return deviceBg(text);
  }
  function sayBg(w) {
    stopSound();
    if (Clips.has(w.id)) {
      /* if the recording can not play, the child hears the device voice */
      return Clips.get(w.id).then(function (buf) { return buf ? playBuf(buf) : false; })
        .then(function (ok) { if (!ok) return sayBgText(w.bg, w.id); });
    }
    if ((window.RECORDED_AUDIO || []).indexOf(w.id) >= 0) {
      return playFile("audio/" + w.id + ".mp3").then(function (ok) { if (!ok) return sayBgText(w.bg, w.id); });
    }
    return sayBgText(w.bg, w.id);
  }
  function sayEn(text, id) {
    if (id && GV.en.indexOf(id) >= 0) {
      return playFile("voice/en/" + id + ".mp3").then(function (ok) { if (!ok) return sayEn(text); });
    }
    var claudeFirst = Voice.tts && (G.voicePref === "claude" || (G.voicePref !== "device" && synthFails >= 2));
    if ("speechSynthesis" in window && !claudeFirst) {
      return synth(text, "en-GB", Voice.en, 0.9).then(function (started) { if (!started && G.voicePref !== "device") return claudeSay(text, "en"); });
    }
    return claudeSay(text, "en");
  }
  function sayBoth(w) {
    var tok = ++sayTok;
    return sayBg(w).then(function () { return wait(300); }).then(function () { if (tok === sayTok) return sayEn(w.en, w.id); });
  }
  /* Get the sound files of a lesson ready, so that they play with no delay. */
  function preload(words) {
    if (!ac) return;
    words.forEach(function (w) {
      if (Clips.has(w.id)) Clips.get(w.id);
      else if ((window.RECORDED_AUDIO || []).indexOf(w.id) >= 0) loadBuf("audio/" + w.id + ".mp3");
      if (hasGameVoice(w)) loadBuf("voice/bg/" + w.id + ".mp3");
      if (GV.en.indexOf(w.id) >= 0) loadBuf("voice/en/" + w.id + ".mp3");
    });
  }

  /* ---------- screens ---------- */
  var app, view = "home";
  var L = null, R = null;     /* the lesson and the round that are open */
  var D = null;               /* dress-up screen state */
  var P = {};                 /* grown-ups area state */
  var downloads = null;

  function bar(title, opts) {
    opts = opts || {};
    return '<header class="bar">' +
      (opts.noHome ? (APP ? '<span class="bar-name">' + esc(S.name) + "</span>" : '<button class="btn small white" data-act="switch">⇄ Switch player</button>') : '<button class="round-btn" data-act="home" aria-label="Home">🏠</button>') +
      '<div class="bar-title">' + esc(title) + "</div>" +
      coinsHTML() +
      '<button class="round-btn" data-act="mute" aria-label="Game sounds on or off">' + (G.mute ? "🔕" : "🔔") + "</button></header>";
  }
  function coinsHTML() { return '<div class="coins" id="coins" aria-label="Coins"><span class="coin"></span><b id="coinN">' + (isUnlimited() ? "∞" : S.coins) + "</b></div>"; }
  function show(v) { view = v; sayTok++; render(); }
  function render() {
    if (view === "parent") return renderParent();
    if (view === "studio") return renderStudio();
    if (!S) return APP ? renderMake() : renderWho();
    if (!S.doll) return renderPick();
    if (view === "topics") return renderTopics();
    if (view === "lesson") return renderStep();
    if (view === "finish") return renderFinish();
    if (view === "dress") return renderDress();
    if (view === "tank") return renderTank();
    if (view === "parent") return renderParent();
    if (view === "studio") return renderStudio();
    renderHome();
  }

  /* --- start: who is playing? --- */
  function renderWho() {
    var okToPlay = Sync.canPlay();
    app.innerHTML = '<main class="pick"><h1 class="logo who-logo">' + logoSVG() + '</h1><h1>Who is playing?</h1>' + (okToPlay ? "" : '<p class="ask" style="font-size:1rem">Loading the saved game...</p>') + '<div class="pick-row who-row">' +
      KIDS.map(function (p) {
        var pl = G.players[p.id];
        var face = pl.doll ? Doll.render(Doll.get(pl.doll), pl.worn) : '<div class="mystery">?</div>';
        return '<button class="pick-doll" data-act="who" data-id="' + p.id + '"' + (okToPlay ? "" : " disabled") + '><div class="doll-frame">' + face + "</div><b>" + esc(p.name) + "</b>" +
          '<i class="who-coins"><span class="coin sm"></span>' + pl.coins + "</i></button>";
      }).join("") + '</div>' + GROWN_BTN + '</main>';
  }

  /* --- tablet app, first start: the child makes her profile --- */
  /* Big letter buttons under a name box: on the iPad the device keyboard did not open (Nikolay, 2026-12-20). */
  function letterPad(forId) {
    return '<div class="letter-pad">' + "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").concat([" ", "⌫"]).map(function (k) {
      return '<button class="btn small white' + (k === " " ? " lp-space" : "") + '" type="button" data-act="padKey" data-for="' + forId + '" data-k="' + k + '"' +
        (k === "⌫" ? ' aria-label="Delete"' : k === " " ? ' aria-label="Space"' : "") + ">" + (k === " " ? "space" : k) + "</button>";
    }).join("") + "</div>";
  }
  function padKey(forId, k) {
    var i = $("#" + forId); if (!i) return;
    var v = i.value, max = i.maxLength > 0 ? i.maxLength : 14;
    if (k === "⌫") v = v.slice(0, -1);
    else if (v.length < max) {
      if (k === " ") { if (v && !/ $/.test(v)) v += " "; }
      else v += (!v || / $/.test(v)) ? k : k.toLowerCase();
    }
    i.value = v;
  }
  function renderMake() {
    app.innerHTML = '<main class="pick"><h1 class="logo who-logo">' + logoSVG() + '</h1><h1>Hello! What is your name?</h1>' +
      '<form class="pick-form make-form" data-form="make"><input class="field" id="makeName" maxlength="14" autocomplete="off" autocapitalize="words" placeholder="Type your name" aria-label="Your name">' +
      '<button class="btn pink" type="button" data-act="makeOk">Next ▶</button></form>' + letterPad("makeName") + GROWN_BTN + "</main>";
  }
  function makeProfile() {
    var i = $("#makeName"), name = i ? i.value.trim().replace(/\s+/g, " ").slice(0, 14) : "";
    if (!name) { if (i) i.focus(); return; }
    var me = G.players.me; me.name = name; S = me; pickSel = null; save(); sfx.tap(); show("home");
  }

  /* --- first time for a girl: choose a doll --- */
  var pickSel = null;
  function renderPick() {
    app.innerHTML = '<header class="bar"><button class="btn small white" data-act="' + (APP ? "rename" : "switch") + '">◀ Not ' + esc(S.name) + '?</button><div class="bar-title"></div></header>' +
      '<main class="pick"><h1>' + esc(S.name) + ', choose your star</h1><div class="pick-row">' +
      Doll.DOLLS.filter(function (d) { return !d.stage; }).map(function (d) {
        var st = Doll.starterSet(d);
        return '<button class="pick-doll' + (pickSel === d.id ? " on" : "") + '" data-act="pickDoll" data-id="' + d.id + '"><div class="doll-frame">' + Doll.render(d, st.worn) + "</div><b>" + d.name + '</b><i><span lang="bg">' + d.bg + "</span> means " + d.means + "</i></button>";
      }).join("") + '</div><div class="pick-form"><button class="btn pink" data-act="startDoll"' + (pickSel ? "" : " disabled") + ">Start ▶</button></div></main>";
  }

  /* --- home --- */
  function streakHTML() {
    var out = "", d = new Date(), i, days = [], run = 0;
    for (i = 6; i >= 0; i--) { var x = new Date(d); x.setDate(d.getDate() - i); days.push(x); }
    days.forEach(function (x) {
      var on = S.days.indexOf(dayKey(x)) >= 0;
      out += '<div class="streak-day"><svg viewBox="0 0 24 24"><path d="' + STAR + '" fill="' + (on ? "#ffd23f" : "#e9defa") + '" stroke="#2a1746" stroke-width="1.6" stroke-linejoin="round"/></svg>' + "SMTWTFS".charAt(x.getDay()) + "</div>";
    });
    for (i = 0; i < 400; i++) { var y = new Date(d); y.setDate(d.getDate() - i); if (S.days.indexOf(dayKey(y)) >= 0) run++; else if (i > 0) break; }
    var cap = run > 1 ? run + " days in a row!" : run === 1 ? "You played today!" : "Play today to light a star";
    return '<div class="streak sticker"><div class="streak-row">' + out + '</div><div class="streak-cap">' + cap + "</div></div>";
  }
  function renderHome() {
    checkTank();
    var d = doll();
    var note = Voice.checked && !GV.bg.length && !canSynthBg() && !Voice.tts ? '<div class="note">Grown-ups: this device has no Bulgarian voice. Tap Grown-ups below for help.</div>' : "";
    app.innerHTML = bar("", { noHome: true }) + '<main class="home">' +
      '<button class="home-stage" data-act="dress" aria-label="Dress up"><div class="doll-frame">' + Doll.render(d, S.worn) + "</div></button>" +
      '<section class="home-side"><h1 class="logo">' + logoSVG() + '</h1>' +
      '<p class="hello"><button class="speaker sm" data-act="hello" aria-label="Hear hello in Bulgarian">' + ICON_SPK + '</button><span><span>Hello, ' + esc(S.name) + '!</span><small lang="bg">Здравей!</small></span></p>' +
      streakHTML() +
      '<button class="btn pink" data-act="topics">▶ Play<small lang="bg">Играй</small></button>' +
      '<button class="btn mint" data-act="dress">👗 Dress up</button>' +
      '<button class="btn aqua" data-act="tank">🐠 Fish tank' + (tankOpen() ? "" : ' <small>🔒 ' + Math.min(tankStars(), TK.at) + " of " + TK.at + " ★★★</small>") + "</button>" + note +
      GROWN_BTN +
      "</section></main>";
  }

  /* --- topics --- */
  /* ---------- stages ----------
     Stage 1 words, 2 phrases, 3 sentences, 4 stories.
     A stage opens when the girl has a star in 2 of 3 topics of the stage before it.
     Each new stage gives a new star (doll) with its own items. */
  var STAGES = window.STAGES || [{ n: 1, id: "words", en: "Words", bg: "Думи", pic: "⭐" }];
  var TS = null;          /* the stage that the topics screen shows */
  var newStage = 0;       /* a stage that opened just now */
  function stageTopics(n) { return n === 1 ? window.TOPICS : (window.STAGE_TOPICS || []).filter(function (t) { return t.stage === n; }); }
  function topicStars(t) {
    if (t.kind === "story") return Math.min(3, (S.stories && S.stories[t.id]) || 0);
    var ws = wordsOf(t.id), good = ws.filter(function (w) { return S.words[w.id] && S.words[w.id].box >= 2; }).length;
    return ws.length ? Math.floor(good / ws.length * 3 + 0.001) : 0;
  }
  function stageNeed(n) { return Math.ceil(stageTopics(n).length * 2 / 3); }
  function stageHave(n) { return stageTopics(n).filter(function (t) { return topicStars(t) >= 1; }).length; }
  function stageOpen(n) { return n === 1 || isUnlimited() || n <= (S.stage || 1); }
  function myChars() {
    if (!S.chars || !S.chars.length) S.chars = S.doll ? [S.doll] : [];
    if (isUnlimited()) Doll.DOLLS.forEach(function (d) { if (S.chars.indexOf(d.id) < 0) S.chars.push(d.id); });
    return S.chars;
  }
  function charOpen(id) { return myChars().indexOf(id) >= 0; }
  function unlockChar(id) {
    var d = id && Doll.get(id);
    if (!d || d.id !== id) return;
    if (myChars().indexOf(id) < 0) S.chars.push(id);
    var st = Doll.starterSet(d);
    st.owned.forEach(function (x) { if (S.owned.indexOf(x) < 0) S.owned.push(x); });
    if (!S.wornBy) S.wornBy = {};
    if (!S.wornBy[id]) S.wornBy[id] = st.worn;
  }
  /* Open the next stages if the girl did enough. Returns the number of the last stage that opened, or 0. */
  function checkStages() {
    var opened = 0;
    if (!S.stage) S.stage = 1;
    while (S.stage < STAGES.length && stageHave(S.stage) >= stageNeed(S.stage)) {
      S.stage++; opened = S.stage; unlockChar(STAGES[S.stage - 1].char);
    }
    if (opened) save();
    return opened;
  }
  function stageCharName(n) { var st = STAGES[n - 1]; return st && st.char ? Doll.get(st.char).name : ""; }

  /* --- topics --- */
  function topicCard(t) {
    var n = topicStars(t), stars = "";
    for (var i = 0; i < 3; i++) stars += '<span class="' + (i < n ? "" : "off") + '">★</span>';
    return '<button class="topic" style="--tint:' + t.tint + '" data-act="lesson" data-id="' + t.id + '"><span class="t-pic">' + t.pic + "</span><b>" + esc(t.en) + '</b><i lang="bg">' + esc(t.bg) + '</i><span class="t-stars" aria-label="' + n + ' of 3 stars">' + stars + "</span></button>";
  }
  function renderTopics() {
    var opened = checkStages();
    if (opened) { newStage = opened; TS = opened; }
    if (!TS) TS = isUnlimited() ? 1 : (S.stage || 1);
    var nav = '<nav class="stages">' + STAGES.map(function (st) {
      var open = stageOpen(st.n);
      return '<button class="stage-tab' + (st.n === TS ? " on" : "") + (open ? "" : " locked") + '" data-act="stageTab" data-n="' + st.n + '"><span class="st-pic">' + (open ? st.pic : "🔒") + "</span><b>" + st.n + ". " + esc(st.en) + '</b><i lang="bg">' + esc(st.bg) + "</i></button>";
    }).join("") + "</nav>";
    var body;
    if (stageOpen(TS)) {
      var banner = "";
      if (newStage === TS && STAGES[TS - 1].char) {
        var cd = Doll.get(STAGES[TS - 1].char);
        banner = '<div class="stage-new sticker"><div class="doll-frame small">' + Doll.render(cd, (S.wornBy && S.wornBy[cd.id]) || Doll.starterSet(cd).worn) + "</div><div><h2>Stage " + TS + " is open!</h2><p>You have a new star: <b>" + esc(cd.name) + '</b> (<span lang="bg">' + esc(cd.bg) + "</span> means " + esc(cd.means) + "). She has new clothes for you.</p>" +
          '<button class="btn small pink" data-act="meetChar" data-id="' + cd.id + '">👗 Dress up ' + esc(cd.name) + "</button></div></div>";
      }
      var ts = TS === 1 ? allTopics() : stageTopics(TS);
      body = banner + ts.map(topicCard).join("");
    } else {
      var prev = TS - 1, have = stageHave(prev), need = stageNeed(prev), ch = STAGES[TS - 1].char, cdl = ch && Doll.get(ch);
      var reachable = stageOpen(prev);
      body = '<div class="stage-lock sticker">' + (cdl ? '<div class="doll-frame small mystery-star">' + Doll.render(cdl, Doll.starterSet(cdl).worn) + "</div>" : "") +
        "<div><h2>" + (cdl ? esc(cdl.name) + " is waiting for you!" : "Stage " + TS + " is locked") + "</h2>" +
        (reachable ? "<p>Get a star (★) in " + need + " topics of stage " + prev + " (" + esc(STAGES[prev - 1].en) + ") to open stage " + TS + ". You have " + have + ".</p>" +
          '<div class="pet-bar"><i style="width:' + Math.round(Math.min(have, need) / need * 100) + '%"></i></div>' +
          '<button class="btn small pink" data-act="stageTab" data-n="' + prev + '">▶ Play stage ' + prev + "</button>"
          : "<p>Open stage " + prev + " first.</p>") + "</div></div>";
    }
    app.innerHTML = bar("Pick a topic") + '<main class="topics">' + nav + body + "</main>";
  }

  /* ---------- lesson ---------- */
  function startStory(tp) {
    var pages = wordsOf(tp.id);
    var steps = pages.map(function (w) { return { t: "page", w: w }; });
    steps.push({ t: "quiz" });
    /* only pages that one picture fits (STORY_QUIZ.noq in phrases.js) */
    var noq = (window.STORY_QUIZ && window.STORY_QUIZ.noq) || [];
    shuffle(pages.filter(function (w) { return noq.indexOf(w.id) < 0; })).slice(0, 4).forEach(function (w) { steps.push({ t: "listen", w: w }); });
    preload(pages);
    newStage = 0;
    L = { topic: tp.id, story: tp.id, steps: steps, i: 0, wrong: {}, retried: false, earned: 0 };
    show("lesson");
  }
  /* Tiles that are not in the answer, from the other phrases of the same topic. */
  function distractTiles(w, n) {
    var ans = w.parts.map(wordById), seen = {}, out = [];
    wordsOf(w.topic).forEach(function (p) { (p.parts || []).forEach(function (id) { if (!seen[id]) { seen[id] = 1; out.push(wordById(id)); } }); });
    out = out.filter(function (t) { return t && ans.every(function (a) { return a.id !== t.id && a.en !== t.en && a.bg !== t.bg; }); });
    return shuffle(out).slice(0, n);
  }
  function startLesson(topicId) {
    var tp = stageTopic(topicId);
    if (tp && tp.kind === "story") return startStory(tp);
    var multi = !!tp;
    newStage = 0;
    var pool = wordsOf(topicId);
    if (!pool.length) return;
    var st = function (w) { return S.words[w.id]; };
    var weak = pool.filter(function (w) { return st(w) && st(w).box <= 1; });
    var newW = pool.filter(function (w) { return !st(w); });
    var rest = pool.filter(function (w) { return st(w) && st(w).box > 1; }).sort(function (a, b) { return st(a).box - st(b).box || st(a).last - st(b).last; });
    var pick = shuffle(weak).slice(0, 4);
    newW.concat(weak, rest).forEach(function (w) { if (pick.length < 8 && pick.indexOf(w) < 0) pick.push(w); });

    /* words from other topics that are due again (spaced repetition) */
    var due = multi ? [] : allWords().filter(function (w) { var s = st(w); return w.topic !== topicId && s && s.box < 4 && S.lessons - s.last >= GAP[s.box]; })
      .sort(function (a, b) { return st(a).box - st(b).box; }).slice(0, 2);

    var steps = [], types = multi ? ["build", "build", "listen", "say"] : ["listen", "choose", "listen", "say"];
    for (var i = 0; i < pick.length; i += 4) {
      var chunk = pick.slice(i, i + 4), ty = shuffle(types);
      chunk.forEach(function (w) { if (!st(w)) steps.push({ t: "intro", w: w }); });
      shuffle(chunk).forEach(function (w, k) { steps.push({ t: ty[k % 4], w: w }); });
    }
    if (pick.length >= 3) steps.push({ t: "pairs", ws: shuffle(pick).slice(0, 4) });
    due.forEach(function (w, k) { steps.push({ t: k % 2 ? "choose" : "listen", w: w }); });

    var parts = [];
    if (multi) pick.forEach(function (w) { (w.parts || []).forEach(function (id) { var t = wordById(id); if (t && parts.indexOf(t) < 0) parts.push(t); }); });
    preload(pick.concat(due, parts));
    L = { topic: topicId, steps: steps, i: 0, wrong: {}, retried: false, earned: 0 };
    show("lesson");
  }
  function storyClash(a, b) {
    return ((window.STORY_QUIZ && window.STORY_QUIZ.clash) || []).some(function (c) { return (c[0] === a && c[1] === b) || (c[0] === b && c[1] === a); });
  }
  function distract(w, n) {
    var tp = stageTopic(w.topic);
    if (tp && tp.kind === "story") {
      /* a story page: other pages of the story whose picture does not also fit, then pages of other stories */
      /* RULE (Nikolay, 2026-12-20): only one picture in a question may fit. A story with no picture check uses no pages of its own as wrong answers. */
      var checked = ((window.STORY_QUIZ && window.STORY_QUIZ.reviewed) || []).indexOf(w.topic) >= 0;
      var mine = checked ? shuffle(wordsOf(w.topic).filter(function (x) { return x.id !== w.id && !storyClash(w.id, x.id); })) : [];
      var others = shuffle((window.PHRASES || []).filter(function (x) { var t2 = stageTopic(x.topic); return x.topic !== w.topic && t2 && t2.kind === "story"; }));
      return mine.concat(others).slice(0, n);
    }
    var same = shuffle(wordsOf(w.topic).filter(function (x) { return x.id !== w.id; }));
    var other = shuffle(allWords().filter(function (x) { return x.id !== w.id && x.topic !== w.topic; }));
    return same.concat(other).slice(0, n);
  }
  function record(w, ok) {
    var s = S.words[w.id] || (S.words[w.id] = { box: 0, seen: 0, right: 0, wrong: 0, last: 0 });
    s.seen++; s.last = S.lessons;
    if (ok) { s.right++; s.box = Math.min(4, s.box + 1); } else { s.wrong++; s.box = 0; }
    save();
  }
  function textIfSilent(w) { return canSay(w) ? "" : '<span class="bgtxt" lang="bg">' + esc(w.bg) + "</span>"; }

  function renderStep() {
    var step = L.steps[L.i], w = step.w, h = "";
    R = { step: step, wrong: false, done: false };
    if (step.t === "intro") {
      var kindTag = isPhrase(w) ? (stageTopic(w.topic).kind === "sentences" ? "New sentence" : "New phrase") : "New word";
      h = '<div class="card-intro sticker"><span class="tag">' + kindTag + "</span>" + pic(w, "xl") +
        '<div class="wordline" style="padding:0"><b class="enw">' + esc(w.en) + '</b><span class="bgw" lang="bg">' + esc(w.bg) + "</span></div>" +
        '<button class="speaker" data-act="say" aria-label="Hear the word">' + ICON_SPK + "</button>" +
        (isPhrase(w) ? '<div class="tiles mini">' + w.parts.map(function (id) { return tileHTML(wordById(id), 'data-act="hearTile" data-id="' + esc(id) + '"'); }).join("") + '</div><p class="tip">Tap a picture to hear one word.</p>' : "") +
        "</div>" + '<div class="next-row"><button class="btn next" data-act="next">Next ▶</button></div>';
    } else if (step.t === "listen") {
      R.opts = shuffle([w].concat(distract(w, 3)));
      h = '<p class="ask">Listen. Tap the picture.</p><button class="speaker huge" data-act="say" aria-label="Hear the word again">' + ICON_SPK + "</button>" +
        '<div id="hint">' + (canSay(w) ? "" : '<div class="hint sticker"><b class="bgw" lang="bg">' + esc(w.bg) + "</b></div>") + "</div>" +
        '<div class="opts n' + R.opts.length + '">' + R.opts.map(function (o) { return '<button class="opt sticker" data-act="pick" data-id="' + esc(o.id) + '" aria-label="picture">' + pic(o) + "</button>"; }).join("") + "</div>" +
        '<div class="next-row" id="nextRow"></div>';
    } else if (step.t === "choose") {
      R.opts = shuffle([w].concat(distract(w, 2)));
      h = '<p class="ask">Tap a speaker. ' + (isPhrase(w) ? "Which one is “" + esc(w.en) + "”?" : "Which one is the " + esc(w.en) + "?") + "</p>" + pic(w, "xl") + '<div id="hint"></div>' +
        '<div class="snds">' + R.opts.map(function (o, i) { return '<button class="snd sticker" data-act="hear" data-id="' + esc(o.id) + '"><span class="speaker sm">' + ICON_SPK + '</span><span class="n">' + (i + 1) + "</span>" + textIfSilent(o) + "</button>"; }).join("") + "</div>" +
        '<div class="next-row" id="nextRow"></div>';
    } else if (step.t === "say") {
      h = '<p class="ask">Say it in Bulgarian!</p>' + pic(w, "xl") + '<div id="hint"><div class="hint sticker enw">' + esc(w.en) + "</div></div>" +
        '<div class="next-row" id="nextRow"><button class="btn pink" data-act="reveal"><span class="speaker sm" style="box-shadow:none;border-width:3px">' + ICON_SPK + "</span>Hear it</button></div>";
    } else if (step.t === "build") {
      R.ans = w.parts.map(wordById); R.pool = shuffle(R.ans.concat(distractTiles(w, 1))); R.placed = []; R.tries = 0;
      h = '<p class="ask">Listen. Tap the pictures in the right order.</p><button class="speaker huge" data-act="say" aria-label="Hear it again">' + ICON_SPK + "</button>" +
        '<div id="hint"></div><div class="slots" id="slots"></div><div class="tiles" id="tiles"></div><div class="next-row" id="nextRow"></div>';
    } else if (step.t === "page") {
      var pages = wordsOf(w.topic), pi = pages.indexOf(w);
      h = '<div class="story sticker"><span class="tag">Page ' + (pi + 1) + " of " + pages.length + "</span>" + pic(w, "xl") +
        '<p class="story-en">' + esc(w.en) + '</p><p class="story-bg" lang="bg">' + esc(w.bg) + "</p>" +
        '<button class="speaker" data-act="say" aria-label="Hear it again">' + ICON_SPK + "</button></div>" +
        '<div class="next-row"><button class="btn next" data-act="next">Next ▶</button></div>';
    } else if (step.t === "quiz") {
      h = '<div class="card-intro sticker"><span class="tag">The end</span><span class="pic xl">🌟</span><p class="story-en">Now a little game about the story!</p></div>' +
        '<div class="next-row"><button class="btn next" data-act="next">Play ▶</button></div>';
    } else if (step.t === "pairs") {
      R.cards = shuffle(step.ws.map(function (x) { return { w: x, k: "p" }; }).concat(step.ws.map(function (x) { return { w: x, k: "s" }; })));
      R.first = null; R.lock = false;
      h = '<p class="ask">Find the pairs: a picture and its sound.</p><div class="pairs" id="pairs"></div><div class="next-row" id="nextRow"></div>';
    }
    app.innerHTML = '<header class="bar"><button class="round-btn" data-act="quit" aria-label="Stop the lesson">✕</button>' +
      '<div class="prog" aria-label="Lesson progress"><i style="width:' + Math.round(L.i / L.steps.length * 100) + '%"></i></div>' + coinsHTML() +
      '<button class="btn help-btn" data-act="help">🛟 Help</button></header><main class="lesson">' + h + "</main>";
    if (step.t === "pairs") drawPairs();
    if (step.t === "build") drawBuild();
    if (step.t === "intro" || step.t === "listen" || step.t === "build" || step.t === "page") { var tok = ++sayTok; wait(350).then(function () { if (tok === sayTok && view === "lesson") sayBg(w); }); }
  }
  function tileHTML(t, attrs) {
    return '<button class="tile sticker" ' + attrs + ' aria-label="picture">' + pic(t, "tp") + '<span class="spk-badge">' + ICON_SPK + "</span>" + textIfSilent(t) + "</button>";
  }
  function drawBuild() {
    var sl = $("#slots"), tl = $("#tiles"), nr = $("#nextRow");
    if (!sl || !tl) return;
    var out = "";
    for (var k = 0; k < R.ans.length; k++) {
      var i = R.placed[k];
      out += i == null ? '<span class="slot"></span>' : tileHTML(R.pool[i], 'data-act="untile" data-k="' + k + '"');
    }
    sl.innerHTML = out;
    sl.className = "slots" + (R.done ? " ok" : "");
    tl.innerHTML = R.done ? "" : R.pool.map(function (t, i) { return R.placed.indexOf(i) >= 0 ? '<span class="slot ghost"></span>' : tileHTML(t, 'data-act="tile" data-i="' + i + '"'); }).join("");
    if (nr && !R.done) nr.innerHTML = R.placed.length === R.ans.length ? '<button class="btn mint" data-act="check">✓ Check</button>' : "";
  }
  function showNext() { R.done = true; var n = $("#nextRow"); if (n) n.innerHTML = '<button class="btn next" data-act="next">Next ▶</button>'; }
  function showHint(w) { var hEl = $("#hint"); if (hEl) hEl.innerHTML = wordline(w); }
  function nextStep() {
    L.i++;
    if (L.i >= L.steps.length) {
      var again = Object.keys(L.wrong).map(wordById).filter(Boolean).slice(0, 4);
      if (again.length && !L.retried) { L.retried = true; again.forEach(function (w) { L.steps.push({ t: "listen", w: w }); }); }
      else return finishLesson();
    }
    renderStep();
  }
  function drawPairs() {
    var el = $("#pairs"); if (!el) return;
    el.innerHTML = R.cards.map(function (c, i) {
      var open = c.open || c.done || R.peek;
      var face = c.k === "p" ? pic(c.w) : '<span class="speaker sm">' + ICON_SPK + "</span>" + textIfSilent(c.w);
      return '<button class="mcard sticker ' + (open ? "" : "back ") + (c.k === "p" ? "kp" : "ks") + (c.done ? " ok" : "") + '" data-act="flip" data-i="' + i + '" aria-label="' + (c.k === "p" ? "picture card" : "sound card") + '">' +
        (open ? face : '<span class="q">' + (c.k === "p" ? "?" : "♪") + "</span>") + "</button>";
    }).join("");
  }

  function award(n, fromEl) {
    S.coins += n; if (L) L.earned += n; save(); sfx.coin();
    var target = $("#coins"), num = $("#coinN");
    if (num) num.textContent = isUnlimited() ? "∞" : S.coins;
    if (!target) return;
    target.classList.remove("bump"); void target.offsetWidth; target.classList.add("bump");
    if (!fromEl || !fromEl.getBoundingClientRect || !document.body.animate) return;
    var a = fromEl.getBoundingClientRect(), b = target.getBoundingClientRect();
    for (var i = 0; i < Math.min(n, 5); i++) {
      (function (i) {
        var c = document.createElement("span"); c.className = "coin flycoin";
        c.style.left = (a.left + a.width / 2 - 19) + "px"; c.style.top = (a.top + a.height / 2 - 19) + "px";
        $("#fx").appendChild(c);
        c.animate([{ transform: "translate(0,0) scale(1.3)" }, { transform: "translate(" + (b.left + 20 - a.left - a.width / 2) + "px," + (b.top + 10 - a.top - a.height / 2) + "px) scale(.7)" }],
          { duration: 600, delay: i * 90, easing: "cubic-bezier(.5,-0.3,.6,1)", fill: "backwards" }).onfinish = function () { c.remove(); };
      })(i);
    }
  }

  function finishLesson() {
    S.lessons++;
    if (!isUnlimited() && S.lessons === PET_AT) L.petNew = true;
    var k = dayKey(new Date()); if (S.days.indexOf(k) < 0) S.days.push(k);
    S.days = S.days.slice(-400);
    if (L.story) { if (!S.stories) S.stories = {}; S.stories[L.story] = (S.stories[L.story] || 0) + 1; }
    S.coins += 5; L.earned += 5; save();
    var opened = checkStages();
    if (opened) { L.stageNew = opened; newStage = opened; TS = opened; }
    if (checkTank()) L.tankNew = true;
    show("finish");
    var ms = sfx.win(); confetti();
    wait(ms ? ms - 600 : 900).then(function () { if (view === "finish") sayBgText("Браво!", "bravo"); });
  }
  function renderFinish() {
    app.innerHTML = bar("") + '<main class="finish"><div class="doll-frame dance">' + Doll.render(doll(), S.worn) + "</div>" +
      '<section class="finish-side"><h1>Well done!</h1><p><span lang="bg">Браво!</span> You finished the lesson.</p>' +
      '<p><span class="coin"></span> You got ' + (L ? L.earned : 5) + " coins. 5 are a bonus.</p>" + streakHTML() +
      (L && L.stageNew && STAGES[L.stageNew - 1].char ? '<p class="pet-new">🎉 Stage ' + L.stageNew + " (" + esc(STAGES[L.stageNew - 1].en) + ") is open! You have a new star: " + esc(stageCharName(L.stageNew)) + ".</p>" +
        '<button class="btn pink" data-act="meetChar" data-id="' + STAGES[L.stageNew - 1].char + '">⭐ Meet ' + esc(stageCharName(L.stageNew)) + "</button>" : "") +
      (L && L.tankNew ? '<p class="pet-new">🐠 You have 3 stars in ' + TK.at + ' topics! Your fish tank is open. A clownfish and some seaweed are waiting for you.</p><button class="btn pink" data-act="tank">🐠 My fish tank</button>' : "") +
      (L && L.petNew ? '<p class="pet-new">🐾 You unlocked a pet! Choose your pet and give it a name.</p><button class="btn pink" data-act="dress" data-tab="pet">🐾 Get my pet</button>' : "") +
      '<button class="btn" data-act="jingle">🎶 Dance again</button><button class="btn mint" data-act="dress">👗 Dress up</button><button class="btn pink" data-act="topics">▶ Play again</button></section></main>';
  }
  function confetti() {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var cols = ["#ff4fa3", "#3de8c5", "#ffd23f", "#58e6ff", "#ffffff", "#9b6bff"], fx = $("#fx");
    for (var i = 0; i < 60; i++) {
      var c = document.createElement("i"); c.className = "confetti";
      c.style.left = Math.random() * 100 + "%"; c.style.background = cols[i % cols.length];
      c.style.animationDuration = (1.8 + Math.random() * 1.8) + "s"; c.style.animationDelay = Math.random() * 0.6 + "s";
      fx.appendChild(c);
      (function (c) { setTimeout(function () { c.remove(); }, 4500); })(c);
    }
  }

  /* ---------- fish tank ----------
     Opens when the girl has 3 stars in TANK.at topics (any stage). Full screen.
     S.tank = { open: true, box: { id: n }, items: [{ k: id, x: %, y: %, f: 0|1 }] }.
     box = things she owns that are not in the tank. Buying puts one thing in the tank. */
  var TK = window.TANK || { at: 10, max: 40, cats: [], items: [] };
  var TK_BY = {}; TK.items.forEach(function (t) { TK_BY[t.id] = t; });
  var TKV = { tray: false, cat: "fish", sel: -1 };
  function tankStars() {
    return (window.TOPICS || []).concat(window.STAGE_TOPICS || []).filter(function (t) { return topicStars(t) >= 3; }).length;
  }
  function tankData() {
    if (!S.tank) S.tank = { open: false, box: {}, items: [] };
    if (!S.tank.box) S.tank.box = {};
    if (!S.tank.items) S.tank.items = [];
    return S.tank;
  }
  function tankOpen() { return isUnlimited() || !!(S.tank && S.tank.open); }
  /* Open the tank if she has enough 3-star topics. A clownfish and a seaweed are a gift. Returns true when it opens now. */
  function checkTank() {
    if (isUnlimited() || (S.tank && S.tank.open) || tankStars() < TK.at) return false;
    var t = tankData(); t.open = true;
    TK.items.forEach(function (it) { if (it.free) t.items.push(tankNew(it)); });
    save();
    return true;
  }
  function tankNew(it) {
    var x = 12 + Math.random() * 76;
    var y = it.bottom ? 90 + Math.random() * 6 : 16 + Math.random() * 22;
    return { k: it.id, x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, f: 0 };
  }
  /* A new thing shows above the tray. A heavy thing (it stands on the sand) then sinks to the bottom. */
  function tankDrop(i) {
    var el = document.querySelector('.tk-thing[data-i="' + i + '"]'), o = tankData().items[i];
    if (!el || !o) return;
    var it = TK_BY[o.k];
    el.classList.add("pop");
    if (!it.bottom) return;
    /* start just above the tray (or the selection bar), so she sees it arrive */
    var tank = $("#tank"), tray = $("#tkTray") || $(".tk-selbar"), th = tank ? tank.getBoundingClientRect() : null, top = 46;
    if (th && tray) top = Math.max(18, Math.min(46, (tray.getBoundingClientRect().top - th.top) / th.height * 100 - 3));
    el.classList.add("sinking");
    el.style.transition = "none"; el.style.top = top.toFixed(1) + "%"; el.style.zIndex = 250;
    void el.offsetWidth;
    setTimeout(function () {
      el.style.transition = "top 2.4s cubic-bezier(.45,.05,.55,1)"; el.style.top = o.y + "%";
      setTimeout(function () { el.style.transition = ""; el.style.zIndex = Math.round(o.y); el.classList.remove("sinking"); }, 2500);
    }, 900);
  }
  function tankSay(it) { ++sayTok; var w = wordById(it.id); if (w) sayBg(w); else sayBgText(it.bg); }
  function tankSeed(i) { return ((i * 7919) % 97) / 97; }
  function tankThing(o, i) {
    var it = TK_BY[o.k]; if (!it) return "";
    var seed = tankSeed(i + o.k.length), dur, mv = it.move, style = "left:" + o.x + "%;top:" + o.y + "%;--h:" + it.h + "vmin;z-index:" + (it.bottom ? Math.round(o.y) : 200) + ";";
    if (mv === "swim") dur = 10 + seed * 8; else if (mv === "crawl") dur = 26 + seed * 14; else if (mv === "float") dur = 5 + seed * 3; else if (mv === "sway") dur = 4 + seed * 3; else dur = 0;
    if (dur) {
      /* the delay follows the clock, so a fish keeps its place when the screen draws again */
      var delay = -((Date.now() / 1000 + seed * 100) % dur);
      style += "--dur:" + dur.toFixed(2) + "s;--delay:" + delay.toFixed(2) + "s;";
    }
    return '<div class="tk-thing mv-' + mv + (o.f ? " flip" : "") + (it.bottom ? " base" : "") + (i === TKV.sel ? " sel" : "") + '" data-i="' + i + '" style="' + style + '">' +
      '<div class="tk-move"><img src="pics/tank/' + it.id + '.webp" alt="' + esc(it.en) + '" draggable="false"></div></div>';
  }
  function tankTray() {
    var t = tankData(), cat = TKV.cat;
    var tabs = TK.cats.map(function (c) {
      return '<button class="tab' + (c.id === cat ? " on" : "") + '" data-act="tankCat" data-id="' + c.id + '"><span>' + c.pic + "</span>" + esc(c.en) + "</button>";
    }).join("");
    var full = t.items.length >= TK.max;
    var tiles = TK.items.filter(function (it) { return it.cat === cat; }).map(function (it) {
      var n = t.box[it.id] || 0, tag;
      if (n) tag = '<span class="price">' + n + " ready</span>";
      else if (isUnlimited()) tag = '<span class="price">Free</span>';
      else tag = '<span class="price' + (S.coins < it.price ? " short" : "") + '"><span class="coin sm"></span>' + it.price + "</span>";
      return '<button class="tk-tile" data-act="tankAdd" data-id="' + it.id + '"' + (full ? " disabled" : "") + '><img src="pics/tank/' + it.id + '.webp" alt="" draggable="false"><span class="nm">' + esc(it.en) + "</span>" + tag + "</button>";
    }).join("");
    return '<nav class="tabs tk-tabs">' + tabs + '</nav>' +
      (full ? '<p class="tk-note">The tank is full. Put something away to add more.</p>' : "") +
      '<div class="tk-items">' + tiles + "</div>";
  }
  function tankSelBar() {
    if (TKV.sel < 0) return "";
    var o = tankData().items[TKV.sel]; if (!o) return "";
    var it = TK_BY[o.k];
    return '<div class="tk-selbar"><b>' + esc(it.en) + ' · <span lang="bg">' + esc(it.bg) + '</span></b>' +
      (it.move === "swim" || it.move === "crawl" ? "" : '<button class="btn small white" data-act="tankFlip">↔ Turn</button>') +
      '<button class="btn small white" data-act="tankAway">📦 Put away</button><button class="btn small mint" data-act="tankDone">✓ Done</button></div>';
  }
  function renderTank() {
    if (!tankOpen()) {
      var n = Math.min(tankStars(), TK.at);
      app.innerHTML = bar("Fish tank") + '<main><div class="pet-lock sticker tk-lock"><div class="pet-lock-pic">🔒🐠</div><h3>A fish tank is waiting for you!</h3>' +
        "<p>Get 3 stars ★★★ in " + TK.at + " topics to open your fish tank. You have " + n + ".</p>" +
        '<div class="pet-bar"><i style="width:' + Math.round(n / TK.at * 100) + '%"></i></div>' +
        '<button class="btn small pink" data-act="topics">▶ Play a lesson</button></div></main>';
      return;
    }
    var t = tankData();
    var bubbles = ""; for (var b = 0; b < 10; b++) bubbles += '<i style="left:' + (5 + b * 9.5) + '%;animation-delay:' + (-b * 1.3) + 's;animation-duration:' + (6 + (b % 4)) + 's"></i>';
    app.innerHTML = '<main class="tank-view"><div class="tank" id="tank"><img class="tank-bg" src="pics/tank/tk-bg.webp" alt="" draggable="false">' +
      '<div class="tk-bubbles" aria-hidden="true">' + bubbles + '</div><div id="tkThings">' + t.items.map(tankThing).join("") + "</div>" +
      (t.items.length ? "" : '<p class="tk-empty">Tap ＋ to fill your fish tank!</p>') + "</div>" +
      '<div class="tk-top"><button class="round-btn" data-act="home" aria-label="Home">🏠</button><span class="tk-title">My fish tank</span>' + coinsHTML() +
      (t.items.length ? '<button class="btn small aqua tk-feedbtn" data-act="tankFeed">🥣 Feed</button>' : "") +
      '<button class="btn small pink tk-addbtn" data-act="tankTray">' + (TKV.tray ? "✕ Close" : "＋ Add") + "</button></div>" +
      '<div id="tkSel">' + tankSelBar() + "</div>" +
      (TKV.tray ? '<section class="tk-tray sticker" id="tkTray">' + tankTray() + "</section>" : "") + "</main>";
    tankWire(); tankAnimStart();
  }
  /* Swimming: each fish picks its own next spot in the water and its own speed, again and again.
     Shrimp, snails and the crab walk along the sand. The seahorse and the jellyfish drift slowly. */
  window.KB_TANK = function () { return S && S.tank && S.tank.items ? S.tank.items : []; };  /* for the "In my aquarium" stage */
  var TKA = { raf: 0, last: 0, st: typeof WeakMap === "function" ? new WeakMap() : null };
  function tankAnimStart() {
    if (TKA.raf || !TKA.st) return;
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    TKA.last = 0;
    TKA.raf = requestAnimationFrame(tankStep);
  }
  function tankPick(st, mv, o) {
    var r = Math.random;
    if (mv === "swim") {
      st.tx = 6 + r() * 88; st.ty = 10 + r() * 62;
      st.vt = r() < 0.18 ? 18 + r() * 12 : 2.5 + r() * 9;    /* sometimes a fast dash, mostly calm */
    } else if (mv === "crawl") {
      st.tx = Math.max(4, Math.min(96, st.x + (r() - 0.5) * 40)); st.ty = o.y;
      st.vt = 0.6 + r() * 2.2;
    } else {
      st.tx = Math.max(6, Math.min(94, st.x + (r() - 0.5) * 30)); st.ty = 12 + r() * 55;
      st.vt = 1 + r() * 2.5;
    }
    st.rest = r() < 0.25 ? 0.5 + r() * 2 : 0;                /* now and then it stops for a moment */
  }
  /* Feeding (2026-12-20, Nikolay): food flakes fall from the top, every fish and shrimp swims up and eats them */
  var TKF = { flakes: [] };
  function tankFeed() {
    var tank = $("#tank"); if (!tank) return;
    var cx = 25 + Math.random() * 50;
    for (var i = 0; i < 18; i++) {
      var el = document.createElement("i"); el.className = "tk-flake"; el.setAttribute("aria-hidden", "true");
      var f = { x: Math.max(4, Math.min(96, cx + (Math.random() - 0.5) * 50)), y: 3 + Math.random() * 5, vy: 1.2 + Math.random() * 1.6, el: el };
      el.style.left = f.x + "%"; el.style.top = f.y + "%"; el.style.animationDelay = (-Math.random()) + "s";
      tank.appendChild(el); TKF.flakes.push(f);
    }
    tankAnimStart();
  }
  function tankFlakes(dt) {
    TKF.flakes = TKF.flakes.filter(function (f) {
      if (!f.el.isConnected) return false;
      f.y += f.vy * dt; f.x += Math.sin(f.y * 0.4) * dt * 0.8;
      if (f.y > 78) { f.el.classList.add("gone"); setTimeout(function () { f.el.remove(); }, 400); return false; }
      f.el.style.left = f.x.toFixed(2) + "%"; f.el.style.top = f.y.toFixed(2) + "%";
      return true;
    });
  }
  function tankStep(now) {
    TKA.raf = 0;
    if (view !== "tank" || !$("#tank")) return;
    var dt = TKA.last ? Math.min(0.1, (now - TKA.last) / 1000) : 0; TKA.last = now;
    var items = tankData().items;
    tankFlakes(dt);
    Array.prototype.forEach.call(document.querySelectorAll(".tk-thing.mv-swim, .tk-thing.mv-crawl, .tk-thing.mv-float"), function (el) {
      var o = items[+el.dataset.i]; if (!o || el.classList.contains("sinking")) return;
      var it = TK_BY[o.k], mv = it.move, st = TKA.st.get(o);
      if (!st) { st = { x: o.x, y: o.y, v: 0, face: 1, t: Math.random() * 10 }; tankPick(st, mv, o); TKA.st.set(o, st); }
      if (el.classList.contains("dragging") || st.dragged) { st.x = o.x; st.y = o.y; st.dragged = el.classList.contains("dragging"); if (!st.dragged) tankPick(st, mv, o); return; }
      st.t += dt;
      if (mv !== "crawl" && TKF.flakes.length) {
        /* food: go to the nearest flake, fast, and eat it */
        var best = null, bd = 1e9;
        TKF.flakes.forEach(function (f) { var q = (f.x - st.x) * (f.x - st.x) + (f.y - st.y) * (f.y - st.y); if (q < bd) { bd = q; best = f; } });
        st.tx = best.x; st.ty = best.y; st.rest = 0; st.vt = st.feedV || (st.feedV = mv === "float" ? 6 + Math.random() * 3 : 7 + Math.random() * 7); st.feeding = true;
        if (Math.sqrt(bd) < 2.4) {
          best.el.classList.add("eaten"); (function (e) { setTimeout(function () { e.remove(); }, 300); })(best.el);
          TKF.flakes.splice(TKF.flakes.indexOf(best), 1);
          var mm = el.firstChild; if (mm) { el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop"); }
        }
      } else if (st.feeding) { st.feeding = false; st.feedV = 0; tankPick(st, mv, o); }
      if (st.rest > 0) { st.rest -= dt; st.v *= 0.9; }
      else {
        st.v += (st.vt - st.v) * Math.min(1, dt * 1.5);
        if (Math.random() < dt * 0.25) st.vt = mv === "swim" ? (Math.random() < 0.15 ? 20 + Math.random() * 10 : 2.5 + Math.random() * 9) : st.vt;
      }
      var dx = st.tx - st.x, dy = (st.ty - st.y) * 0.75, d = Math.sqrt(dx * dx + dy * dy);
      /* snails, shrimp on the sand and the crab only go forward: to go back they first turn round and wait a moment */
      if (mv === "crawl" && d >= 1) { var want = dx > 0 ? 1 : -1; if (want !== st.face) { st.face = want; st.v = 0; st.rest = 0.6; } }
      if (st.rest > 0 && mv === "crawl") { /* turning or resting: no move */ }
      else if (st.feeding) { if (d > 0.3) { var stp = Math.min(d, st.v * dt); st.x += dx / d * stp; st.y += dy / d * stp / 0.75; } }
      else if (d < 1 || Math.random() < dt * 0.08) tankPick(st, mv, o);
      else { st.x += dx / d * st.v * dt; st.y += dy / d * st.v * dt; }
      if (dx > 0.5) st.face = 1; else if (dx < -0.5) st.face = -1;
      var bob = mv === "crawl" ? 0 : Math.sin(st.t * (mv === "float" ? 1.3 : 2.6)) * (mv === "float" ? 1.2 : 0.5);
      el.style.left = st.x.toFixed(2) + "%"; el.style.top = (st.y + bob).toFixed(2) + "%";
      var m = el.firstChild; if (m) m.style.transform = mv === "float" && it.id === "tk-jelly" ? "" : "scaleX(" + st.face * (it.face || 1) + ")";  /* it.face -1: the picture looks left */
    });
    TKA.raf = requestAnimationFrame(tankStep);
  }
  function tankRedraw() {
    var th = $("#tkThings"); if (th) th.innerHTML = tankData().items.map(tankThing).join("");
    var sb = $("#tkSel"); if (sb) sb.innerHTML = tankSelBar();
    var tr = $("#tkTray"); if (tr) tr.innerHTML = tankTray();
    var cn = $("#coinN"); if (cn) cn.textContent = isUnlimited() ? "∞" : S.coins;
    var em = $(".tk-empty"); if (em && tankData().items.length) em.remove();
  }
  /* drag a thing with a finger or the mouse; a tap says its Bulgarian name */
  function tankWire() {
    var tank = $("#tank"); if (!tank) return;
    var drag = null;
    tank.addEventListener("pointerdown", function (e) {
      var el = e.target.closest(".tk-thing");
      if (!el) { if (TKV.sel >= 0) { TKV.sel = -1; tankRedraw(); } return; }
      e.preventDefault();
      var i = +el.dataset.i, r = tank.getBoundingClientRect(), o = tankData().items[i];
      var cur = TKA.st && TKA.st.get(o); if (cur) { o.x = Math.round(cur.x * 10) / 10; o.y = Math.round(cur.y * 10) / 10; }
      drag = { i: i, el: el, sx: e.clientX, sy: e.clientY, ox: o.x, oy: o.y, w: r.width, h: r.height, moved: false };
      el.classList.add("dragging");
      try { tank.setPointerCapture(e.pointerId); } catch (x) { /* old browser */ }
    });
    tank.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
      if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 8) return;
      drag.moved = true;
      var o = tankData().items[drag.i], it = TK_BY[o.k];
      o.x = Math.max(3, Math.min(97, drag.ox + dx / drag.w * 100));
      o.y = Math.max(it.bottom ? 30 : 8, Math.min(99, drag.oy + dy / drag.h * 100));
      drag.el.style.left = o.x + "%"; drag.el.style.top = o.y + "%";
    });
    function end() {
      if (!drag) return;
      var d = drag; drag = null;
      d.el.classList.remove("dragging");
      var o = tankData().items[d.i];
      o.x = Math.round(o.x * 10) / 10; o.y = Math.round(o.y * 10) / 10;
      TKV.sel = d.i;
      if (!d.moved) {
        var it = TK_BY[o.k];
        d.el.classList.remove("pop"); void d.el.offsetWidth; d.el.classList.add("pop");
        tankSay(it);
      }
      save();
      var sb = $("#tkSel"); if (sb) sb.innerHTML = tankSelBar();
      Array.prototype.forEach.call(document.querySelectorAll(".tk-thing"), function (x) { x.classList.toggle("sel", +x.dataset.i === TKV.sel); });
    }
    tank.addEventListener("pointerup", end);
    tank.addEventListener("pointercancel", end);
  }

  /* ---------- dress up and shop ---------- */
  var FIXED = { hair: 1, stage: 1 };   /* slots that always have an item */
  var PET_AT = 10;                     /* lessons to finish before the pet opens */
  function has(it) { return !!it.free || S.owned.indexOf(it.id) >= 0; }
  function petOpen() { return isUnlimited() || S.lessons >= PET_AT; }
  /* Change the star (doll) that the girl plays with. Each star keeps her own clothes. */
  function switchChar(id) {
    if (!charOpen(id) || S.doll === id) return;
    var d = Doll.get(id);
    if (isUnlimited()) unlockChar(id);
    if (!S.wornBy) S.wornBy = {};
    S.wornBy[S.doll] = S.worn;
    S.doll = id;
    S.worn = S.wornBy[id] || Doll.starterSet(d).worn;
    if (S.owned.indexOf(d.hairStyle) < 0) S.owned.push(d.hairStyle);
    save();
  }
  function putOn(worn, it) {
    var w = Object.assign({}, worn); w[it.slot] = it.id;
    if (it.slot === "dress") { delete w.top; delete w.bottom; }
    if ((it.slot === "top" || it.slot === "bottom") && w.dress) {
      delete w.dress;
      var other = it.slot === "top" ? "bottom" : "top";
      var own = Doll.ITEMS.filter(function (x) { return x.slot === other && has(x); })[0];
      if (own) w[other] = own.id;
    }
    return w;
  }
  function renderDress() {
    if (!D) D = { tab: "hair", trying: null };
    var d = doll(), tab = Doll.TABS.filter(function (t) { return t.id === D.tab; })[0];
    if (!tab) { tab = Doll.TABS[0]; D.tab = tab.id; }
    var tryIt = D.trying ? Doll.BY_ID[D.trying] : null;
    var worn = tryIt ? putOn(S.worn, tryIt) : S.worn;
    var items = Doll.ITEMS.filter(function (it) { return tab.slots.indexOf(it.slot) >= 0; })
      .sort(function (a, b) {
        return tab.slots.indexOf(a.slot) - tab.slots.indexOf(b.slot) || (a.slot === "pet" ? 0 : (has(b) - has(a) || a.price - b.price));
      });
    var buy;
    if (tryIt) {
      var need = tryIt.price - S.coins;
      buy = '<p><b>' + esc(tryIt.name) + '</b> <span class="coin sm"></span> ' + tryIt.price + "</p>" +
        (need > 0 ? "<p>You need " + need + " more coin" + (need === 1 ? "" : "s") + '.</p><button class="btn small pink" data-act="topics">▶ Play to get coins</button>'
          : '<button class="btn pink" data-act="buy">Buy</button>');
    } else buy = "";
    var lastSlot = null, multi = tab.slots.length > 1;
    var tiles = items.map(function (it) {
      var owned = has(it), on = S.worn[it.slot] === it.id, trying = D.trying === it.id;
      var short = it.price - S.coins, tile, head = "";
      if (multi && it.slot !== lastSlot) { head = '<h3 class="items-h">' + esc(Doll.SLOT_NAMES[it.slot] || "") + "</h3>"; lastSlot = it.slot; }
      if (it.char && !charOpen(it.char)) {
        var cs = Doll.get(it.char).stage;
        return head + '<div class="item char-lock" role="button" tabindex="0" data-act="item" data-id="' + it.id + '">' + Doll.thumb(d, it, tab, S.worn) + '<span class="nm">' + esc(it.name) + '</span><span class="price">🔒 Stage ' + cs + "</span></div>";
      }
      if (trying && !owned) tile = short > 0 ? '<span class="tile-need">Need ' + short + ' more <span class="coin sm"></span></span>'
        : '<button class="tile-buy" data-act="buy">Buy <span class="coin sm"></span>' + it.price + "</button>";
      else if (it.slot === "pet") tile = '<span class="price" lang="bg">' + esc(it.bg) + "</span>";
      else if (it.free && !on) tile = '<span class="price">Free</span>';
      else tile = owned ? '<span class="price">' + (on ? "Wearing" : "Mine") + "</span>" : '<span class="price"><span class="coin sm"></span>' + it.price + "</span>";
      return head + '<div class="item' + (owned ? " owned" : "") + (on ? " on" : "") + (trying ? " trying" : "") + '" role="button" tabindex="0" data-act="item" data-id="' + it.id + '">' +
        Doll.thumb(d, it, tab, S.worn) + '<span class="nm">' + esc(it.name) + "</span>" + tile +
        (on ? '<span class="badge">✓</span>' : "") + "</div>";
    }).join("");
    if (tab.id === "pet") {
      if (!petOpen()) {
        var done = Math.min(S.lessons, PET_AT);
        tiles = '<div class="pet-lock"><div class="pet-lock-pic">🔒🐾</div><h3>A pet is waiting for you!</h3>' +
          "<p>Finish " + PET_AT + " lessons to get your pet. You finished " + done + ".</p>" +
          '<div class="pet-bar"><i style="width:' + Math.round(done / PET_AT * 100) + '%"></i></div>' +
          '<button class="btn small pink" data-act="topics">▶ Play a lesson</button></div>';
      } else {
        tiles = '<form class="pet-name" data-form="petName"><label for="petName">Pet name</label>' +
          '<input id="petName" maxlength="12" autocomplete="off" autocapitalize="words" placeholder="Type a name" value="' + esc(S.worn.petName || "") + '">' +
          '<button class="btn small pink" type="button" data-act="petName">Save name</button></form>' + letterPad("petName") +
          (S.worn.pet ? "" : '<p class="pet-hint">Tap a pet to choose it.</p>') + tiles;
      }
    }
    app.innerHTML = bar("Dress up") + '<main class="dress"><section class="dress-stage"><div class="doll-frame">' + Doll.render(d, worn) + (tryIt ? '<span class="try-tag">Trying on</span>' : "") + "</div>" +
      '<button class="btn small white" data-act="photo">📸 Photo</button></section>' +
      '<section class="dress-panel sticker">' + charRow() + '<nav class="tabs">' + Doll.TABS.map(function (t) {
        var lock = t.id === "pet" && !petOpen() ? '<em class="tab-lock">🔒</em>' : "";
        return '<button class="tab' + (t.id === D.tab ? " on" : "") + '" data-act="tab" data-id="' + t.id + '"><span>' + t.pic + "</span>" + t.en + lock + "</button>";
      }).join("") + '</nav><div class="items' + (tab.id === "pet" && !petOpen() ? " locked" : "") + '">' + tiles + '</div>' + (buy ? '<div class="buybar">' + buy + "</div>" : "") + "</section></main>";
  }
  function charRow() {
    var list = Doll.DOLLS.filter(function (x) { return x.stage || charOpen(x.id); });
    return '<div class="chars" aria-label="My stars">' + list.map(function (x) {
      var open = charOpen(x.id), w = open ? ((S.doll === x.id ? S.worn : S.wornBy && S.wornBy[x.id]) || Doll.starterSet(x).worn) : Doll.starterSet(x).worn;
      return '<button class="char' + (S.doll === x.id ? " on" : "") + (open ? "" : " locked") + '" data-act="char" data-id="' + x.id + '"><span class="char-face">' + Doll.render(x, w, { stage: false, glow: false }) + "</span><b>" + esc(x.name) + "</b>" +
        (open ? "" : "<i>🔒 Stage " + x.stage + "</i>") + "</button>";
    }).join("") + "</div>";
  }
  /* Draw the shop again, and keep the scroll place of the page and of the item list. */
  function redrawDress(keepItems) {
    var m = $("main.dress"), it = $(".items"), ms = m ? m.scrollTop : 0, is = it ? it.scrollTop : 0;
    renderDress();
    m = $("main.dress"); it = $(".items");
    if (m) m.scrollTop = ms;
    if (it && keepItems !== false) it.scrollTop = is;
  }
  /* a picture file inside the star's SVG (the aquarium stage) must be inline, or the photo leaves it out */
  var INLINE = {};
  function inlinePics(svg) {
    var urls = [], m, re = /href="(pics\/[^"]+)"/g;
    while ((m = re.exec(svg))) if (urls.indexOf(m[1]) < 0) urls.push(m[1]);
    return Promise.all(urls.map(function (u) {
      if (INLINE[u]) return Promise.resolve();
      return fetch(u).then(function (r) { return r.blob(); }).then(function (b) {
        return new Promise(function (res) { var fr = new FileReader(); fr.onload = function () { INLINE[u] = fr.result; res(); }; fr.onerror = function () { res(); }; fr.readAsDataURL(b); });
      }).catch(function () { /* leave it out */ });
    })).then(function () { return svg.replace(re, function (all, u) { return INLINE[u] ? 'href="' + INLINE[u] + '"' : all; }); });
  }
  function photo() {
    inlinePics(Doll.render(doll(), S.worn, { size: [900, 1380] })).then(photoDraw);
  }
  function photoDraw(svg) {
    var img = new Image();
    img.onload = function () {
      try {
        var c = document.createElement("canvas"); c.width = 900; c.height = 1380;
        c.getContext("2d").drawImage(img, 0, 0, 900, 1380);
        var url = c.toDataURL("image/png");
        P.photoCanvas = c;
        openModal('<img src="' + url + '" alt="Photo of your star"><p>' + (downloads ? "Tap Save to keep the photo." : "Press and hold the photo to save it.") + '</p><div class="row">' +
          (downloads ? '<button class="btn small pink" data-act="savePhoto">Save</button>' : "") + '<button class="btn small white" data-act="closeModal">Done</button></div><p class="msg" id="photoMsg"></p>');
      } catch (e) { openModal('<p>The photo did not work on this device.</p><button class="btn small white" data-act="closeModal">Done</button>'); }
    };
    img.onerror = function () { openModal('<p>The photo did not work on this device.</p><button class="btn small white" data-act="closeModal">Done</button>'); };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  function openModal(html) { var m = $("#modal"); m.innerHTML = '<div class="modal-card sticker">' + html + "</div>"; m.hidden = false; }
  function closeModal() { var m = $("#modal"); m.hidden = true; m.innerHTML = ""; }

  /* ---------- the grown-ups gate: a times-table question ---------- */
  var GROWN_BTN = '<button class="grown" data-act="gate">Grown-ups</button>';
  var gateQ = null, gateTyped = "";
  function newGateQ() {
    var f = [6, 7, 8, 9, 11, 12], a = f[Math.random() * f.length | 0], b = f[Math.random() * f.length | 0];
    gateQ = { a: a, b: b, ans: a * b }; gateTyped = "";
  }
  function drawGate(msg) {
    openModal('<form class="gate" data-form="gate"><h2>Grown-ups only</h2><p class="gate-q">' + gateQ.a + ' × ' + gateQ.b + ' = ?</p>' +
      /* number buttons, not the device keyboard: on the tablet the keyboard did not open (Nikolay, 2026-12-20) */
      '<div class="field gate-ans" id="gateIn" aria-live="polite" aria-label="Answer">' + (gateTyped || "&nbsp;") + "</div>" +
      '<div class="gate-keys">' + ["1", "2", "3", "4", "5", "6", "7", "8", "9", "⌫", "0"].map(function (k) {
        return '<button class="btn small white" type="button" data-act="gateKey" data-k="' + k + '"' + (k === "⌫" ? ' aria-label="Delete"' : "") + ">" + k + "</button>";
      }).join("") + "</div>" +
      (msg ? '<p class="msg">' + esc(msg) + "</p>" : "") +
      '<div class="row"><button class="btn small mint" type="button" data-act="gateOk">OK</button><button class="btn small white" type="button" data-act="closeModal">Cancel</button></div></form>');
  }
  function gateKey(k) {
    if (k === "⌫") gateTyped = gateTyped.slice(0, -1);
    else if (gateTyped.length < 4) gateTyped += k;
    var i = $("#gateIn"); if (i) i.innerHTML = gateTyped || "&nbsp;";
  }
  function checkGate() {
    if (!$("#gateIn") || !gateQ) return;
    if (parseInt(gateTyped, 10) === gateQ.ans) { closeModal(); gateQ = null; P = {}; if (!S) S = G.players[KIDS[0].id]; show("parent"); return; }
    newGateQ(); drawGate("That is not right. Try this one.");
  }

  /* ---------- grown-ups area ---------- */
  function soundCheckHTML() {
    var eng = !ac ? "not started" : ac.state, use = voiceInUse();
    var opt = function (v, t) { return '<option value="' + v + '"' + ((G.voicePref || "auto") === v ? " selected" : "") + ">" + t + "</option>"; };
    return '<section class="panel sticker"><h2>Sound check</h2>' +
      "<p>If there is no sound, turn the volume up first. On an iPhone, the game sounds also play when the silent switch is on. Then use the " + (APP ? "two" : "three") + " tests.</p>" +
      '<div class="chips"><span class="chip">Sound engine: ' + esc(eng) + '</span><span class="chip">Device voices: ' + Voice.count + '</span><span class="chip">Bulgarian device voice: ' + (Voice.bg ? esc(Voice.bg.name) : "not in the list") +
      "</span>" + (APP ? "" : '<span class="chip">Claude voice: ' + (Voice.tts ? "ready" : "not available here") + "</span>") + '<span class="chip ' + (use === "none" ? "warn" : "good") + '">Voice in use: ' + use + "</span></div>" +
      '<div class="row" style="margin-top:10px"><button class="btn small" data-act="testCoin">1. Coin sound</button><button class="btn small mint" data-act="testDevice">2. Device voice</button>' + (APP ? "" : '<button class="btn small white" data-act="testClaude">3. Claude voice</button>') + '<span class="msg" id="sndMsg"></span></div>' +
      (APP ? "" : '<div class="form" style="margin-top:10px"><label>Voice for the words<select class="field" id="voicePref">' + opt("auto", "Automatic (device voice, then Claude voice)") + opt("device", "Device voice only") + opt("claude", "Claude voice only") + "</select></label></div>") +
      "<p>To add a device voice: on an iPad or a Mac, open Settings, then Accessibility, then Spoken Content (Read and Speak on newer versions), then Voices. Download a Bulgarian voice. Then open the game again. The menu names can be different on your version.</p></section>";
  }
  /* Draw the Grown-ups area again and keep the scroll place, so a button does not jump away. */
  function renderParent() {
    var m = $("main"), se = document.scrollingElement, ms = m ? m.scrollTop : 0, ds = se ? se.scrollTop : 0, again = !!$(".parent");
    drawParent();
    if (again) { m = $("main"); if (m) m.scrollTop = ms; if (se) se.scrollTop = ds; }
  }
  function drawParent() {
    if (isUnlimited() || !S) S = G.players[KIDS[0].id];
    var seen = allWords().filter(function (w) { return S.words[w.id]; });
    var learnt = seen.filter(function (w) { return S.words[w.id].box >= 3; });
    var practise = seen.filter(function (w) { return S.words[w.id].box === 0; });
    var learning = seen.filter(function (w) { var b = S.words[w.id].box; return b > 0 && b < 3; });
    var chip = function (cls) { return function (w) { return '<span class="chip ' + cls + '">' + esc(w.en) + ' · <span lang="bg">' + esc(w.bg) + "</span></span>"; }; };
    var nRec = Clips.count();
    var whoRow = (APP ? '<section class="panel sticker">' : '<section class="panel sticker"><h2>Child</h2><div class="row">' + KIDS.map(function (p) {
      return '<button class="btn small ' + (G.players[p.id] === S ? "pink" : "white") + '" data-act="parentWho" data-id="' + p.id + '">' + esc(p.name) + "</button>";
    }).join("") + "</div><p>Progress, doll, bonus coins and reset are for the selected child. Sound, recordings and added words are for both.</p>") +
      '<h2' + (APP ? "" : ' style="margin-top:14px"') + '>Parent test player</h2><p>A third player with unlimited coins, to try every outfit and stage. The girls do not see this player.</p>' +
      '<div class="row"><button class="btn small mint" data-act="playParent">👑 Play as Parent (unlimited coins)</button><button class="btn small white" data-act="resetParent">Take off all Parent clothes</button></div></section>';
    app.innerHTML = bar("Grown-ups") + '<main><div class="parent">' + whoRow +
      '<section class="panel sticker"><h2>Progress for ' + esc(S.name) + '</h2><div class="row"><span class="stat">' + S.lessons + '</span> lessons done <span class="stat">' + (S.stage || 1) + '</span> of 4 stages open <span class="stat">' + learnt.length + "</span> of " + allWords().length + ' words learnt <span class="stat">' + S.coins + "</span> coins</div>" +
      "<p>Pet: " + (petOpen() ? "open" : "opens after " + PET_AT + " lessons (" + Math.min(S.lessons, PET_AT) + " of " + PET_AT + " done)") + ".</p>" +
      "<p>Fish tank: " + (S.tank && S.tank.open ? "open (" + S.tank.items.length + " things in it)" : "opens with 3 stars in " + TK.at + " topics (" + Math.min(tankStars(), TK.at) + " of " + TK.at + " done)") + ".</p>" +
      "<p>Words learnt</p><div class=\"chips\">" + (learnt.map(chip("good")).join("") || '<span class="chip">None yet</span>') + "</div>" +
      "<p>Words to practise</p><div class=\"chips\">" + (practise.map(chip("warn")).join("") || '<span class="chip">None</span>') + "</div>" +
      "<p>Words in progress</p><div class=\"chips\">" + (learning.map(chip("")).join("") || '<span class="chip">None yet</span>') + "</div></section>" +

      soundCheckHTML() +

      (APP ? '<section class="panel sticker"><h2>Your own voice</h2><p>' + nRec + " of " + allWords().length + ' words have a recording. The recordings are part of this app. Other words use the voice of the tablet.</p></section>'
        : '<section class="panel sticker"><h2>Your own voice</h2><p>' + nRec + " of " + allWords().length + ' words have a recording. A recording replaces the computer voice for both girls, on every device.</p>' +
      '<div class="row"><button class="btn small pink" data-act="studio">🎙 Open the recording studio</button></div></section>') +

      '<section class="panel sticker"><h2>Where the game saves</h2><p>' + esc(Sync.label()) + "</p>" + backupHTML() + "</section>" +

      (APP ? "" : '<section class="panel sticker"><h2>Add a word</h2><div class="form">' +
      '<label>Bulgarian<input class="field" id="nwBg" lang="bg" autocomplete="off"></label>' +
      '<label>English<input class="field" id="nwEn" autocomplete="off"></label><label>Emoji picture<input class="field" id="nwPic" maxlength="8" autocomplete="off" placeholder="🌞"></label>' +
      '<label>Or a picture file<input type="file" id="nwImg" accept="image/*"></label></div>' +
      '<div class="row" style="margin-top:10px"><button class="btn small mint" data-act="addWord">Add the word</button><span class="msg" id="nwMsg">' + esc(P.msg || "") + "</span></div>" +
      (G.custom.length ? '<p>Your words are in the topic "My words".</p><div class="chips">' + G.custom.map(function (w) { return '<span class="chip">' + esc(w.en) + " · " + esc(w.bg) + ' <button class="btn small white" style="min-height:32px;padding:0 8px;box-shadow:none;border-width:2px" data-act="delWord" data-id="' + esc(w.id) + '">Remove</button></span>'; }).join("") + "</div>" : "") + "</section>") +

      '<section class="panel sticker"><h2>Doll for ' + esc(S.name) + '</h2><div class="form">' +
      '<label>Star<select class="field" id="pDoll">' + (S.doll ? "" : '<option value="" selected>Not chosen yet (she chooses at the start)</option>') +
        Doll.DOLLS.filter(function (d) { return !d.stage || charOpen(d.id); }).map(function (d) { return '<option value="' + d.id + '"' + (d.id === S.doll ? " selected" : "") + ">" + d.name + "</option>"; }).join("") + "</select></label></div>" +
      '<div class="row" style="margin-top:10px"><button class="btn small mint" data-act="savePlayer">Save</button></div></section>' +

      '<section class="panel sticker"><h2>Bonus coins for ' + esc(S.name) + '</h2><div class="row"><button class="btn small" data-act="bonus" data-n="5">+5</button><button class="btn small" data-act="bonus" data-n="10">+10</button><button class="btn small" data-act="bonus" data-n="20">+20</button></div></section>' +

      '<section class="panel sticker"><h2>Reset ' + esc(S.name) + '</h2><p>This deletes the chosen star, the coins, the clothes, the stages and the word progress of ' + esc(S.name) + (APP ? ", on this tablet. The game asks for a name and a star again." : ", on every device. She chooses her star again at the start. The added words and the recordings stay.") + '</p><div class="row">' + (P.resetArmed
        ? '<p class="note" style="margin:0 0 8px;width:100%">Are you sure? This can not be undone.</p><button class="btn small pink" data-act="reset">Yes, reset ' + esc(S.name) + '</button><button class="btn small white" data-act="resetCancel">Cancel</button>'
        : '<button class="btn small white" data-act="reset">Reset this profile</button>') + "</div>" + (P.resetMsg ? '<p class="msg">' + esc(P.resetMsg) + "</p>" : "") + "</section>" +
      "</div></main>";
    P.msg = "";
  }
  /* ---------- backup ----------
     The tablet app saves and loads a backup file of its profile.
     The Claude version saves a backup of the selected child, to load in her tablet app. */
  var BACKUP = "kpop-bulgarians";
  function backupHTML() {
    var msg = P.bkMsg ? '<p class="msg">' + esc(P.bkMsg) + "</p>" : "";
    if (!APP) {
      if (!downloads || !S || !S.doll) return msg;
      return "<p>To move " + esc(S.name) + "'s progress to her tablet app, save a backup here. Then load it in the app (Grown-ups, Load a backup).</p>" +
        '<div class="row"><button class="btn small white" data-act="backupSave">💾 Save a backup of ' + esc(S.name) + "</button></div>" + msg;
    }
    if (P.restore) {
      var r = P.restore.me;
      return '<p class="note" style="margin:0">Load the backup of ' + esc(r.name || "a player") + " (" + (r.coins || 0) + " coins, " + (r.lessons || 0) + " lessons)? It replaces the progress on this tablet.</p>" +
        '<div class="row"><button class="btn small pink" data-act="backupYes">Yes, load it</button><button class="btn small white" data-act="backupNo">Cancel</button></div>' + msg;
    }
    return '<div class="row"><button class="btn small white" data-act="backupSave">💾 Save a backup</button>' +
      '<label class="btn small white">📂 Load a backup<input type="file" id="backupFile" accept=".json,application/json,text/plain" hidden></label></div>' + msg;
  }
  function saveBackup() {
    var me = clone(APP ? G.players.me : S), d = { app: BACKUP, v: 1, t: Date.now(), me: me };
    var fname = "kpop-bulgarians-" + ((me.name || "player").toLowerCase().replace(/[^a-z0-9]+/g, "-")) + "-" + dayKey(new Date()) + ".json";
    var blob = new Blob([JSON.stringify(d)], { type: "application/json" });
    var done = function (m) { P.bkMsg = m; renderParent(); };
    if (!APP) {
      downloads.save({ filename: fname, data: blob }).then(function () { done("Saved the backup file " + fname + "."); }, function () { done("The backup was not saved. Try again."); });
      return;
    }
    try {
      var file = new File([blob], fname, { type: "application/json" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: fname }).then(function () { done("Backup ready. Keep it in Files, or send it to yourself."); }, function () { done(""); });
        return;
      }
    } catch (e) { /* no share: download it */ }
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = fname; document.body.appendChild(a); a.click(); a.remove();
    done("Saved the backup file " + fname + ".");
  }
  function readBackup(input) {
    var f = input.files && input.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      var o = null; try { o = JSON.parse(rd.result); } catch (e) { /* not json */ }
      input.value = "";
      if (!o || o.app !== BACKUP || !o.me || typeof o.me !== "object" || Array.isArray(o.me)) { P.bkMsg = "This is not a Kpop Bulgarians backup file."; renderParent(); return; }
      P.restore = o; P.bkMsg = ""; renderParent();
    };
    rd.readAsText(f);
  }
  function loadBackup() {
    var o = P.restore; if (!o) return;
    var me = Object.assign(freshPlayer(""), clone(o.me));
    me.name = String(me.name || G.players.me.name || "Star").slice(0, 14);
    me.rev = Math.max(me.rev || 0, G.players.me.rev || 0) + 1;
    G.players.me = me; S = me;
    saveLocal(); P.restore = null; P.bkMsg = "Loaded the backup of " + me.name + "."; renderParent();
  }

  function fileToImage(file) {
    return new Promise(function (res) {
      var rd = new FileReader();
      rd.onerror = function () { res(null); };
      rd.onload = function () {
        var img = new Image();
        img.onerror = function () { res(null); };
        img.onload = function () {
          var k = Math.min(1, 240 / Math.max(img.width, img.height)), c = document.createElement("canvas");
          c.width = Math.max(1, Math.round(img.width * k)); c.height = Math.max(1, Math.round(img.height * k));
          var g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
          try { res(c.toDataURL("image/jpeg", 0.85)); } catch (e) { res(null); }
        };
        img.src = rd.result;
      };
      rd.readAsDataURL(file);
    });
  }

  /* ---------- actions ---------- */
  var ACT = {
    tank: function () { TKV.sel = -1; TKV.tray = false; show("tank"); },
    tankTray: function () { TKV.tray = !TKV.tray; TKV.sel = -1; renderTank(); },
    tankCat: function (b) { TKV.cat = b.dataset.id; var tr = $("#tkTray"); if (tr) tr.innerHTML = tankTray(); },
    tankAdd: function (b) {
      var it = TK_BY[b.dataset.id], t = tankData();
      if (!it || t.items.length >= TK.max) return;
      if (t.box[it.id]) { t.box[it.id]--; if (!t.box[it.id]) delete t.box[it.id]; }
      else if (!isUnlimited()) { if (S.coins < it.price) { b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); return; } S.coins -= it.price; }
      t.items.push(tankNew(it)); TKV.sel = t.items.length - 1; save(); tankRedraw(); tankSay(it); tankDrop(TKV.sel);
    },
    tankAway: function () {
      var t = tankData(), o = t.items[TKV.sel]; if (!o) return;
      t.items.splice(TKV.sel, 1); t.box[o.k] = (t.box[o.k] || 0) + 1; TKV.sel = -1; save(); tankRedraw();
    },
    tankFlip: function () { var o = tankData().items[TKV.sel]; if (!o) return; o.f = o.f ? 0 : 1; save(); tankRedraw(); },
    tankFeed: function () { tankFeed(); },
    tankDone: function () { TKV.sel = -1; tankRedraw(); },
    home: function () { L = null; D = null; if (view === "parent" || view === "studio") { S = homePlayer(); pickSel = null; P = {}; } show("home"); },
    rename: function () { G.players.me.name = ""; S = null; pickSel = null; saveLocal(); show("home"); },
    who: function (b) { S = G.players[b.dataset.id]; pickSel = null; sfx.tap(); show("home"); },
    "switch": function () { S = homePlayer(); L = null; D = null; pickSel = null; show("home"); },
    playParent: function () {
      S = G.players.parent; S.coins = UNLIMITED; save(); P = {}; pickSel = null; show("home");
    },
    resetParent: function () {
      var pl = G.players.parent, rev = pl.rev || 0;
      G.players.parent = freshPlayer("Parent"); G.players.parent.rev = rev + 1; G.players.parent.coins = UNLIMITED;
      saveLocal(); Sync.push("parent"); P.msg = ""; renderParent();
    },
    parentWho: function (b) { S = G.players[b.dataset.id]; P = {}; renderParent(); },
    startDoll: function () {
      if (!pickSel) return;
      var d = Doll.get(pickSel), st = Doll.starterSet(d);
      S.doll = d.id; S.owned = st.owned; S.worn = st.worn; S.chars = [d.id]; save(); sfx.buy(); show("home");
    },
    topics: function () { D = null; show("topics"); },
    dress: function (b) { D = null; if (b && b.dataset && b.dataset.tab) D = { tab: b.dataset.tab, trying: null }; show("dress"); },
    mute: function (b) { G.mute = !G.mute; saveLocal(); b.textContent = G.mute ? "🔕" : "🔔"; sfx.tap(); },
    hello: function () { ++sayTok; sayBgText("Здравей!", "hello"); },
    pickDoll: function (b) { pickSel = b.dataset.id; sfx.tap(); renderPick(); },
    lesson: function (b) { startLesson(b.dataset.id); },
    quit: function () { L = null; show("home"); },

    say: function () { ++sayTok; sayBg(R.step.w); },
    help: function () {
      if (!R.step.w && R.step.t !== "pairs") return;
      if (R.step.t === "pairs") {
        if (R.peek) return;
        R.peek = true; drawPairs();
        setTimeout(function () { if (R) { R.peek = false; drawPairs(); } }, 2500);
        return;
      }
      showHint(R.step.w); sayBoth(R.step.w);
    },
    pick: function (b) {
      if (R.done) return;
      var w = R.step.w;
      if (b.dataset.id === w.id) {
        b.classList.add("ok"); record(w, !R.wrong); award(1, b); showHint(w); showNext();
      } else { b.classList.add("no"); b.disabled = true; R.wrong = true; L.wrong[w.id] = 1; sfx.wrong(); }
    },
    hear: function (b) {
      if (R.done) return;
      var o = wordById(b.dataset.id); R.sel = o.id; ++sayTok; sayBg(o);
      Array.prototype.forEach.call(document.querySelectorAll(".snd"), function (x) { x.classList.toggle("sel", x === b); });
      $("#nextRow").innerHTML = '<button class="btn mint" data-act="confirm">✓ This one</button>';
    },
    confirm: function () {
      if (R.done || !R.sel) return;
      var w = R.step.w, b = $('.snd[data-id="' + R.sel + '"]');
      if (R.sel === w.id) { b.classList.remove("sel"); b.classList.add("ok"); record(w, !R.wrong); award(1, b); showHint(w); showNext(); }
      else { b.classList.remove("sel"); b.classList.add("no"); b.disabled = true; R.wrong = true; L.wrong[w.id] = 1; R.sel = null; sfx.wrong(); $("#nextRow").innerHTML = ""; }
    },
    reveal: function () {
      var w = R.step.w; showHint(w); ++sayTok; sayBg(w);
      $("#nextRow").innerHTML = '<div class="faces"><button class="btn mint" data-act="face" data-ok="1">😀 I said it</button><button class="btn white" data-act="face" data-ok="0">🤔 Not yet</button></div>';
    },
    face: function (b) {
      if (R.done) return;
      var w = R.step.w, ok = b.dataset.ok === "1"; R.done = true;
      record(w, ok);
      if (ok) { award(1, b); wait(650).then(function () { if (view === "lesson") nextStep(); }); }
      else { L.wrong[w.id] = 1; sfx.tap(); nextStep(); }
    },
    flip: function (b) {
      var i = +b.dataset.i, c = R.cards[i];
      if (R.lock || R.peek || c.open || c.done) return;
      c.open = true; sfx.tap();
      if (c.k === "s") { ++sayTok; sayBg(c.w); }
      if (R.first == null) { R.first = i; drawPairs(); return; }
      var a = R.cards[R.first]; R.first = null;
      if (a.w.id === c.w.id) {
        a.done = c.done = true; drawPairs();
        award(1, $('.mcard[data-i="' + i + '"]'));
        if (c.k === "p") { ++sayTok; sayBg(c.w); }
        if (R.cards.every(function (x) { return x.done; })) { setTimeout(sfx.round, 450); showNext(); }
      } else {
        R.lock = true; drawPairs();
        var r = R;
        setTimeout(function () { a.open = c.open = false; r.lock = false; if (R === r) drawPairs(); }, 1300);
      }
    },
    next: function () { sfx.tap(); nextStep(); },
    hearTile: function (b) { var t = wordById(b.dataset.id); if (t) { ++sayTok; sayBg(t); } },
    tile: function (b) {
      if (R.done || R.checking) return;
      var i = +b.dataset.i;
      if (R.placed.indexOf(i) >= 0 || R.placed.length >= R.ans.length) return;
      R.placed.push(i); ++sayTok; sayBg(R.pool[i]); drawBuild();
    },
    untile: function (b) { if (R.done || R.checking) return; R.placed.splice(+b.dataset.k, 1); sfx.tap(); drawBuild(); },
    check: function () {
      if (R.done || R.checking || R.placed.length !== R.ans.length) return;
      var w = R.step.w, ok = R.placed.every(function (i, k) { return R.pool[i].bg === R.ans[k].bg; });
      if (ok) {
        R.done = true; drawBuild(); record(w, !R.wrong); award(2, $("#slots")); showHint(w);
        ++sayTok; var tok = sayTok; wait(250).then(function () { if (tok === sayTok && view === "lesson") sayBg(w); });
        setTimeout(sfx.round, 450); showNext();
        return;
      }
      R.wrong = true; R.tries++; L.wrong[w.id] = 1; R.checking = true; sfx.wrong();
      var sl = $("#slots"); if (sl) sl.classList.add("no");
      var r = R;
      setTimeout(function () {
        if (R !== r) return;
        R.checking = false; R.placed = []; drawBuild();
        if (R.tries >= 2) { showHint(w); sayBoth(w); }
      }, 1000);
    },
    stageTab: function (b) { TS = +b.dataset.n; sfx.tap(); if (view !== "topics") show("topics"); else renderTopics(); },
    meetChar: function (b) { switchChar(b.dataset.id); newStage = 0; D = null; show("dress"); },
    char: function (b) {
      var id = b.dataset.id;
      if (!charOpen(id)) { sfx.wrong(); return; }
      switchChar(id); sfx.tap(); D.trying = null; redrawDress();
    },
    jingle: function () { stopSound(); sfx.win(); confetti(); },

    tab: function (b) {
      D.tab = b.dataset.id; D.trying = null; sfx.tap();
      var row = $(".tabs"), rx = row ? row.scrollLeft : 0;
      redrawDress(false);
      row = $(".tabs"); if (row) row.scrollLeft = rx;
      var it = $(".items"); if (it) it.scrollTop = 0;
    },
    item: function (b) {
      var it = Doll.BY_ID[b.dataset.id]; sfx.tap();
      if (it.lock === "pet" && !petOpen()) return;
      if (it.char && !charOpen(it.char)) { sfx.wrong(); return; }
      if (it.slot === "pet") {
        ++sayTok; var pw = it.word && allWords().filter(function (w) { return w.id === it.word; })[0];
        if (!pw) pw = wordById("pn-" + it.id.slice(4));
        if (pw) sayBg(pw); else sayBgText(it.bg);
      }
      if (has(it)) {
        D.trying = null;
        if (S.worn[it.slot] === it.id) { if (!FIXED[it.slot]) delete S.worn[it.slot]; }
        else S.worn = putOn(S.worn, it);
        save();
      } else D.trying = D.trying === it.id ? null : it.id;
      redrawDress();
    },
    petName: function () {
      var inp = $("#petName"); if (!inp) return;
      var v = inp.value.replace(/\s+/g, " ").trim().slice(0, 12);
      if (v) S.worn.petName = v; else delete S.worn.petName;
      save(); sfx.coin(); redrawDress();
    },
    buy: function () {
      var it = Doll.BY_ID[D.trying];
      if (!it || S.coins < it.price) return;
      if (!isUnlimited()) S.coins -= it.price;
      S.owned.push(it.id); S.worn = putOn(S.worn, it); D.trying = null; save(); sfx.buy(); redrawDress();
    },
    photo: function () { photo(); },
    savePhoto: function () {
      if (!downloads || !P.photoCanvas) return;
      P.photoCanvas.toBlob(function (blob) {
        downloads.save({ filename: "my-star.png", data: blob }).then(function () { var m = $("#photoMsg"); if (m) m.textContent = "Saved."; })
          .catch(function () { var m = $("#photoMsg"); if (m) m.textContent = "The photo was not saved. Press and hold the photo to save it."; });
      }, "image/png");
    },
    closeModal: closeModal,
    backupSave: function () { saveBackup(); },
    backupYes: function () { loadBackup(); },
    backupNo: function () { P.restore = null; P.bkMsg = ""; renderParent(); },
    gate: function () { newGateQ(); drawGate(); },
    gateOk: function () { checkGate(); },
    gateKey: function (b) { gateKey(b.dataset.k); },
    padKey: function (b) { padKey(b.dataset.for, b.dataset.k); },
    makeOk: function () { makeProfile(); },

    testCoin: function () { var m = G.mute; G.mute = false; sfx.coin(); G.mute = m; },
    testDevice: function () {
      ++sayTok; stopSound(); var m = $("#sndMsg");
      if (!("speechSynthesis" in window)) { m.textContent = "This device gives no voice to the page."; return; }
      m.textContent = "";
      synth("Здравей", "bg-BG", Voice.bg, 0.8).then(function (ok) { var x = $("#sndMsg"); if (x) x.textContent = ok ? "The device voice started." : "The device voice did not start."; });
    },
    testClaude: function () {
      ++sayTok; stopSound(); var m = $("#sndMsg");
      if (!Voice.tts) { m.textContent = "The Claude voice is not available in this app on this device. The game uses the device voice or your own recordings. You do not need to do anything."; return; }
      m.textContent = "";
      claudeSay("Здравей", "bg").then(function (ok) { var x = $("#sndMsg"); if (x) x.textContent = ok ? "The Claude voice finished." : "The Claude voice did not play."; });
    },
    bonus: function (b) { S.coins += +b.dataset.n; save(); sfx.coin(); renderParent(); },
    savePlayer: function () {
      var id = $("#pDoll").value;
      if (id && id !== S.doll) {
        if (!S.doll) { var st = Doll.starterSet(Doll.get(id)); S.doll = id; S.owned = st.owned; S.worn = st.worn; S.chars = [id]; }
        else if (charOpen(id)) switchChar(id);
        else { var d = Doll.get(id); if (S.wornBy) S.wornBy[S.doll] = S.worn; S.chars[S.chars.indexOf(S.doll)] = id; S.doll = id; S.worn = (S.wornBy && S.wornBy[id]) || Doll.starterSet(d).worn; if (S.owned.indexOf(d.hairStyle) < 0) S.owned.push(d.hairStyle); }
      }
      save(); renderParent();
    },
    reset: function () {
      if (!P.resetArmed) {
        P.resetArmed = true; renderParent();
        var yes = $('[data-act="reset"]'); if (yes && yes.scrollIntoView) yes.scrollIntoView({ block: "center" });
        return;
      }
      var id = PLAYERS.filter(function (p) { return G.players[p.id] === S; })[0].id;
      var rev = S.rev || 0; S = G.players[id] = freshPlayer(APP && id === "me" ? "" : S.name); S.rev = rev + 1000; save();
      if (APP && id === "me") { P = { resetMsg: "The profile is reset. Tap the home button: the game asks for a name and a star again." }; renderParent(); return; }   /* a big jump, so an older copy on another device can not bring the old star back */
      P = { resetMsg: S.name + " is reset. She chooses her star again on the \u201cWho is playing?\u201d page." }; renderParent();
    },
    resetCancel: function () { P.resetArmed = false; renderParent(); },
    addWord: function () {
      var bg = $("#nwBg").value.trim(), en = $("#nwEn").value.trim(), tr = "", em = $("#nwPic").value.trim();
      var imgF = $("#nwImg").files[0], msg = $("#nwMsg");
      if (!bg || !en) { msg.textContent = "Type the Bulgarian word and the English word."; return; }
      if (!em && !imgF) { msg.textContent = "Add an emoji or a picture file."; return; }
      var id = "my-" + Date.now().toString(36);
      (imgF ? fileToImage(imgF) : Promise.resolve(null)).then(function (data) {
        if (imgF && !data) { msg.textContent = "The picture file did not open. Try a different file."; return; }
        var w = { id: id, topic: "mine", bg: bg, tr: tr, en: en };
        if (data) w.img = data; else w.pic = em;
        G.custom.push(w); saveLocal();
        if (Sync.db) Sync.db.doc("words/" + id).set(clone(w)).catch(function () {});
        P.msg = "Added: " + bg + ". You can record it in the recording studio."; renderParent();
      });
    },
    delWord: function (b) {
      var id = b.dataset.id;
      G.custom = G.custom.filter(function (w) { return w.id !== id; });
      PLAYERS.forEach(function (p) { var pl = G.players[p.id]; if (pl.words[id]) { delete pl.words[id]; pl.rev = (pl.rev || 0) + 1; Sync.push(p.id); } });
      saveLocal();
      if (Sync.db) Sync.db.doc("words/" + id).delete().catch(function () {});
      if (Clips.has(id)) Clips.remove(id);
      renderParent();
    },

    /* --- recording studio --- */
    studio: function () { P = { topic: allTopics()[0].id }; show("studio"); },
    parent: function () { P = {}; show("parent"); },
    stTopic: function (b) { P.topic = b.dataset.id; P.batch = null; P.msg = ""; renderStudio(); },
    stPlaySaved: function (b) { var w = wordById(b.dataset.id); if (w) { ++sayTok; sayBg(w); } },
    stPlayNew: function (b) { var c = P.batch && P.batch[+b.dataset.i]; if (c) { stopSound(); playClip(c); } },
    stDrop: function (b) { if (P.batch) { P.batch.splice(+b.dataset.i, 1); renderStudio(); } },
    stClear: function () { P.batch = null; P.msg = ""; renderStudio(); },
    stDel: function (b) {
      var id = b.dataset.id;
      Clips.remove(id).then(function () { P.msg = "Removed."; }, function () { P.msg = "The recording was not removed. Check the connection and try again."; })
        .then(function () { if (view === "studio") renderStudio(); });
    },
    stSave: function () {
      var ws = studioWords(P.topic), clips = P.batch;
      /* fewer parts than words is fine: part 1 goes to word 1 and so on; the other words keep what they have (Nikolay, 2026-12-20) */
      if (!clips || !clips.length || clips.length > ws.length || P.saving) return;
      var n = clips.length;
      P.saving = true; P.msg = "Saving..."; renderStudio();
      var i = 0, failed = 0;
      var next = function () {
        if (i >= n) {
          return Clips.commit().catch(function () { failed++; }).then(function () {
            P.saving = false; P.batch = null;
            P.msg = failed ? "Some recordings were not saved. Try again." : "Saved " + n + " recording" + (n === 1 ? "" : "s") + (Sync.db ? " in the app." : " on this device.");
            if (view === "studio") renderStudio();
          });
        }
        var w = ws[i], c = clips[i]; i++;
        return Clips.save(w.id, c.wav, c.ms).catch(function () { failed++; }).then(next);
      };
      next();
    }
  };

  /* Tile words are recorded in parts, as they were built (Nikolay, 2026-12-20): 27, 18, 12, 9, then new parts of at most 20 */
  function tileParts() {
    var n = (window.TILES || []).length, sizes = [27, 18, 12, 9], out = [], a = 0, i = 0;
    while (a < n) { var k = i < sizes.length ? sizes[i] : 20; out.push([a, Math.min(n, a + k)]); a += k; i++; }
    return out;
  }
  function studioWords(id) {
    var m = /^tiles(\d+)$/.exec(id);
    if (m) { var r = tileParts()[+m[1] - 1]; return r ? window.TILES.slice(r[0], r[1]) : []; }
    return wordsOf(id);
  }
  function studioTopics() {
    return allTopics().concat(tileParts().map(function (r, i) { return { id: "tiles" + (i + 1), en: "Tile words " + (i + 1), bg: "Части " + (i + 1), pic: "🧩" }; }), window.STAGE_TOPICS || [], [{ id: "petnames", en: "Pet names", bg: "Имена на любимци", pic: "🐾" }]);  /* Fish tank names are not recorded (Nikolay, 2026-12-20): a tap says the name with the device voice. */
  }
  /* The recording studio (in the Grown-ups area). */
  /* Draw the studio again and keep the scroll place (the studio redraws after each file, play and save). */
  function renderStudio() {
    var m = $("main"), se = document.scrollingElement, ms = m ? m.scrollTop : 0, ds = se ? se.scrollTop : 0, again = view === "studio" && !!$(".st-list");
    drawStudio();
    if (again) { m = $("main"); if (m) m.scrollTop = ms; if (se) se.scrollTop = ds; }
  }
  function drawStudio() {
    var topics = studioTopics(), t = topics.filter(function (x) { return x.id === P.topic; })[0] || topics[0], ws = studioWords(t.id), clips = P.batch;
    var rows = ws.map(function (w, i) {
      var c = clips && clips[i];
      return '<li class="st-row' + (c || Clips.has(w.id) ? "" : " st-miss") + '"><span class="st-n">' + (i + 1) + "</span>" + pic(w, "st-pic") + '<span class="st-word"><b>' + esc(w.en) + '</b><i lang="bg">' + esc(w.bg) + "</i></span>" +
        '<span class="st-acts">' + (c ? '<button class="btn small mint" data-act="stPlayNew" data-i="' + i + '">▶ New</button><button class="btn small white" data-act="stDrop" data-i="' + i + '" aria-label="Remove this part">✕</button>'
          : (Clips.has(w.id) ? '<button class="btn small" data-act="stPlaySaved" data-id="' + esc(w.id) + '">▶ Saved</button><button class="btn small white" data-act="stDel" data-id="' + esc(w.id) + '" aria-label="Remove the recording">🗑</button>' : '<span class="chip">Computer voice</span>') +
            '<label class="btn small white st-one">One file<input type="file" class="oneFile" data-id="' + esc(w.id) + '" accept="audio/*,video/*,.m4a,.mp3,.wav,.aac,.caf" hidden></label>') + "</span></li>";
    }).join("");
    var extra = clips && clips.length > ws.length ? clips.slice(ws.length).map(function (c, k) {
      var i = ws.length + k;
      return '<li class="st-row st-extra"><span class="st-n">+</span><span class="st-word"><b>Extra part</b><i>Remove the parts that are not words.</i></span><span class="st-acts"><button class="btn small mint" data-act="stPlayNew" data-i="' + i + '">▶ New</button><button class="btn small white" data-act="stDrop" data-i="' + i + '">✕</button></span></li>';
    }).join("") : "";
    var status = "";
    if (clips) {
      status = clips.length === ws.length ? "The game found " + clips.length + " parts. Listen to each part. Then save."
        : clips.length < ws.length ? clips.length + " new parts for words 1 to " + clips.length + ". Save them, then add a one-word file for any word that still needs one."
        : "The game found " + clips.length + " parts, but this topic has " + ws.length + " words. Remove the parts that are not words, or record again with longer pauses.";
    }
    app.innerHTML = bar("Recording studio") + '<main><div class="parent">' +
      '<section class="panel sticker"><div class="row"><button class="btn small white" data-act="parent">◀ Grown-ups</button><span class="chip">' + Clips.count() + " of " + allWords().length + " words recorded</span></div>" +
      "<p>The game page can not use the microphone. Record with the Voice Memos app (or a different recorder), then give the file to the game.</p>" +
      "<ol><li>Select a topic.</li><li>Make one recording for the topic. Say the words in the order of the list. Wait 2 seconds between words.</li>" +
      "<li>On an iPhone or iPad: in Voice Memos, tap the recording, then Share, then Save to Files.</li><li>Tap “Choose the recording” and select the file. The game cuts it into words.</li><li>Listen, then tap Save.</li></ol>" +
      "<p>" + esc(Sync.label()) + "</p></section>" +
      '<section class="panel sticker"><h2>Topic</h2><div class="row">' + topics.map(function (x) {
        var all = studioWords(x.id), n = all.filter(function (w) { return Clips.has(w.id); }).length;
        return '<button class="btn small ' + (x.id === t.id ? "pink" : "white") + (n < all.length ? " st-miss" : "") + '" data-act="stTopic" data-id="' + x.id + '">' + x.pic + " " + esc(x.en) + " " + n + "/" + all.length + "</button>";
      }).join("") + "</div></section>" +
      '<section class="panel sticker"><h2>' + esc(t.en) + ": say these " + ws.length + " words in this order</h2>" +
      '<div class="row"><label class="btn small pink">🎙 Choose the recording<input type="file" id="batchFile" accept="audio/*,video/*,.m4a,.mp3,.wav,.aac,.caf" hidden></label>' +
      (clips ? '<button class="btn small mint" data-act="stSave"' + (clips.length && clips.length <= ws.length && !P.saving ? "" : " disabled") + ">Save " + clips.length + " recording" + (clips.length === 1 ? "" : "s") + '</button><button class="btn small white" data-act="stClear">Cancel</button>' : "") + "</div>" +
      '<p class="msg" id="stMsg">' + esc(P.msg || status) + "</p>" + (clips && P.msg ? "<p>" + esc(status) + "</p>" : "") +
      '<ol class="st-list">' + rows + extra + "</ol></section></div></main>";
  }
  /* A grown-up selected a sound file in the studio. */
  function studioFile(input) {
    var file = input.files && input.files[0], oneId = input.dataset.id || "";
    if (!file) return;
    unlockAudio();
    var say = function (t) { P.msg = t; if (view === "studio") renderStudio(); };
    if (!ac) return say("This device can not open sound files.");
    say("Reading the file...");
    var read = file.arrayBuffer ? file.arrayBuffer() : new Promise(function (res, rej) { var r = new FileReader(); r.onload = function () { res(r.result); }; r.onerror = rej; r.readAsArrayBuffer(file); });
    /* iOS: picking a file (or recording in Voice Memos) can leave the sound context "running" but silent.
       So the next tap after a file always makes a new sound context (Nikolay, 2026-12-20). */
    var fresh = function () { acStuck = true; };
    read.then(decode).then(function (buf) {
      if (!buf) return say("The game can not read this file. Use an m4a, mp3 or wav file.");
      var clips = splitSpeech(buf, oneId ? 1 : studioWords(P.topic).length);
      if (!clips.length) return say("The game found no speech in this file.");
      if (!oneId) { P.batch = clips; return say(""); }
      /* one word: use the longest part */
      var best = clips.reduce(function (a, b) { return b.ms > a.ms ? b : a; });
      return Clips.save(oneId, best.wav, best.ms).then(function () { return Clips.commit(); }).then(function () {
        say("Saved the recording" + (Sync.db ? " in the app." : " on this device.")); playClip(best);
      }, function () { say("The recording was not saved. Try again."); });
    }).catch(function () { say("The game can not read this file. Use an m4a, mp3 or wav file."); }).then(fresh, fresh);
  }

  /* ---------- start ---------- */
  function start(hotData) {
    G = load(hotData);
    app = $("#app");
    if (APP) { S = homePlayer(); try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { /* ignore */ } }
    ["pointerdown", "pointerup", "touchend", "click", "keydown"].forEach(function (ev) { document.addEventListener(ev, unlockAudio, true); });
    document.addEventListener("visibilitychange", function () { if (document.hidden) { stopSound(); if (silentEl) silentEl.pause(); } else acStuck = true; });
    window.addEventListener("pageshow", function () { acStuck = true; });
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-act]");
      if (!b || b.disabled) return;
      var fn = ACT[b.dataset.act];
      if (fn) fn(b, e);
    });
    document.addEventListener("change", function (e) { if (e.target.id === "voicePref") { G.voicePref = e.target.value; saveLocal(); }
      if (e.target.id === "backupFile") readBackup(e.target);
      if (e.target.id === "batchFile" || (e.target.classList && e.target.classList.contains("oneFile"))) studioFile(e.target);
    });
    document.addEventListener("submit", function (e) { e.preventDefault(); if (e.target.dataset && e.target.dataset.form === "petName") ACT.petName(); if (e.target.dataset && e.target.dataset.form === "gate") checkGate(); if (e.target.dataset && e.target.dataset.form === "make") makeProfile(); });
    document.addEventListener("keydown", function (e) {
      var t = e.target;
      if ((e.key === "Enter" || e.key === " ") && t.getAttribute && t.getAttribute("role") === "button" && t.dataset.act) { e.preventDefault(); t.click(); }
      /* Enter in a text box: do not rely on a form submit (a sandboxed frame can block it, 2026-12-20) */
      if ($("#gateIn") && !(t.tagName === "INPUT" || t.tagName === "TEXTAREA")) {  /* a computer keyboard still works on the gate */
        if (/^[0-9]$/.test(e.key)) { e.preventDefault(); gateKey(e.key); return; }
        if (e.key === "Backspace") { e.preventDefault(); gateKey("⌫"); return; }
        if (e.key === "Enter") { e.preventDefault(); checkGate(); return; }
      }
      if (e.key === "Enter" && t.id === "makeName") { e.preventDefault(); makeProfile(); }
      if (e.key === "Enter" && t.id === "petName") { e.preventDefault(); ACT.petName(); }
    });

    loadVoices();
    if ("speechSynthesis" in window) { speechSynthesis.onvoiceschanged = function () { loadVoices(); if (view === "home" && S && S.doll) render(); }; }
    setTimeout(function () { Voice.checked = true; loadVoices(); if (view === "home" && S && S.doll) render(); }, 2500);
    if (window.claude && window.claude.use) {
      window.claude.use("tts").then(function (t) { if (t) { Voice.tts = t; if ((view === "home" || (view === "parent" && !document.activeElement.matches("input,select"))) && S && S.doll) render(); } }).catch(function () {});
      window.claude.use("downloads").then(function (d) { downloads = d || null; }).catch(function () {});
    }
    Rec.open();
    Sync.start();
    render();
  }

  var hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) hot.snapshot(function () { return G; });
  if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || {});
})();
