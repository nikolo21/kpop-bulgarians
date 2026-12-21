/* ------------------------------------------------------------------
   DOLLS AND SHOP ITEMS
   The doll is one SVG picture made of layers. Each item draws into one or
   more layers, so the items always stack in the correct order.
   All characters and outfits are original designs for this game.
------------------------------------------------------------------- */
(function () {
  "use strict";

  /* Layers, from the back to the front. */
  var ORDER = ["defs", "stage", "glow", "cape", "hairBack", "legs", "torso", "shoes", "bottom", "top",
    "dress", "arms", "sleeves", "jacket", "wrist", "ring", "neck", "head", "ears", "face", "hairFront",
    "glasses", "headAcc", "hand", "pet"];

  var LINE = 'stroke="#3b1a5c" stroke-opacity=".38" stroke-width="2" stroke-linejoin="round"';

  /* Draw a shape and its mirror picture (the doll is symmetric about x = 150). */
  function both(s) { return s + '<g transform="translate(300 0) scale(-1 1)">' + s + "</g>"; }

  function star(cx, cy, r, fill, extra) {
    var p = [], i, a, rad;
    for (i = 0; i < 10; i++) {
      a = -Math.PI / 2 + i * Math.PI / 5;
      rad = i % 2 ? r * 0.45 : r;
      p.push((cx + Math.cos(a) * rad).toFixed(1) + "," + (cy + Math.sin(a) * rad).toFixed(1));
    }
    return '<polygon points="' + p.join(" ") + '" fill="' + fill + '" ' + (extra || "") + "/>";
  }
  function sparkle(cx, cy, r, fill, cls) {
    var k = r * 0.22;
    return '<path ' + (cls ? 'class="' + cls + '" ' : "") + 'd="M' + cx + " " + (cy - r) + " Q" + (cx + k) + " " + (cy - k) + " " + (cx + r) + " " + cy +
      " Q" + (cx + k) + " " + (cy + k) + " " + cx + " " + (cy + r) + " Q" + (cx - k) + " " + (cy + k) + " " + (cx - r) + " " + cy +
      " Q" + (cx - k) + " " + (cy - k) + " " + cx + " " + (cy - r) + 'Z" fill="' + fill + '"/>';
  }
  function heart(cx, cy, s, fill, extra) {
    return '<path d="M' + cx + " " + (cy + s) + " C" + (cx - s * 1.6) + " " + (cy - s * 0.2) + " " + (cx - s * 0.7) + " " + (cy - s * 1.3) + " " + cx + " " + (cy - s * 0.4) +
      " C" + (cx + s * 0.7) + " " + (cy - s * 1.3) + " " + (cx + s * 1.6) + " " + (cy - s * 0.2) + " " + cx + " " + (cy + s) + 'Z" fill="' + fill + '" ' + (extra || "") + "/>";
  }
  function bolt(cx, cy, s, fill) {
    return '<path d="M' + (cx + s * 0.3) + " " + (cy - s) + " L" + (cx - s * 0.6) + " " + (cy + s * 0.15) + " L" + (cx - s * 0.05) + " " + (cy + s * 0.15) +
      " L" + (cx - s * 0.3) + " " + (cy + s) + " L" + (cx + s * 0.6) + " " + (cy - s * 0.15) + " L" + (cx + s * 0.05) + " " + (cy - s * 0.15) + 'Z" fill="' + fill + '" ' + LINE + "/>";
  }

  /* ---------- The three dolls ---------- */
  var DOLLS = [
    { id: "zvezda", name: "Zvezda", bg: "Звезда", means: "star",  skin: "#ffe0cc", hair: "#2b2140", eye: "#7a4bd6", glow: "#ff5fb4", hairStyle: "hair-bob" },
    { id: "luna",   name: "Luna",   bg: "Луна",   means: "moon",  skin: "#eebd92", hair: "#18a59a", eye: "#1c6f8f", glow: "#58e6ff", hairStyle: "hair-long" },
    { id: "iskra",  name: "Iskra",  bg: "Искра",  means: "spark", skin: "#a86a44", hair: "#5a2a1c", eye: "#7a3d12", glow: "#ffd23f", hairStyle: "hair-puffs" },
    /* New stars. A girl gets one when a new stage of the game opens (stage = the stage number). */
    { id: "perla",  name: "Perla",  bg: "Перла",  means: "pearl",  skin: "#f6d3b8", hair: "#b9a6e8", eye: "#2a9cc4", glow: "#9fe3ff", hairStyle: "hair-twin",  stage: 2, items: ["perla-crown", "perla-pearls", "perla-dress"] },
    { id: "tsveta", name: "Tsveta", bg: "Цвета",  means: "flower", skin: "#c98b5e", hair: "#24161f", eye: "#5a3214", glow: "#7cff9b", hairStyle: "hair-buns",  stage: 3, items: ["tsveta-crown", "tsveta-dress", "tsveta-flowers"] },
    { id: "kometa", name: "Kometa", bg: "Комета", means: "comet",  skin: "#ffe6d6", hair: "#ff5f6d", eye: "#2b6bff", glow: "#ffb347", hairStyle: "hair-pony",  stage: 4, items: ["kometa-clip", "kometa-jacket", "kometa-boots"] }
  ];

  /* ---------- Body ---------- */
  function body(d) {
    var s = d.skin, L = {};
    L.legs = both('<path d="M137 284 L135 402" stroke="' + s + '" stroke-width="20" stroke-linecap="round" fill="none"/>' +
      '<ellipse cx="131" cy="408" rx="14" ry="8" fill="' + s + '"/>');
    L.torso = '<rect x="141" y="166" width="18" height="30" rx="8" fill="' + s + '"/>' +
      '<path d="M120 194 Q150 186 180 194 L176 292 Q150 300 124 292 Z" fill="' + s + '" ' + LINE + "/>" +
      '<path d="M123 206 Q150 216 177 206 L176 292 L178 312 L153 312 L150 300 L147 312 L122 312 L124 292 Z" fill="#fff6ff" ' + LINE + "/>";
    L.arms = both('<path d="M123 202 Q106 240 100 284" stroke="' + s + '" stroke-width="16" stroke-linecap="round" fill="none"/>' +
      '<circle cx="100" cy="287" r="9.5" fill="' + s + '"/>');
    L.head = both('<circle cx="90" cy="124" r="9" fill="' + s + '" ' + LINE + "/>") +
      '<circle cx="150" cy="118" r="60" fill="' + s + '" ' + LINE + "/>";
    var eye = function (x, side) {
      return '<ellipse cx="' + x + '" cy="128" rx="10.5" ry="13.5" fill="#2a1a3a"/>' +
        '<ellipse cx="' + x + '" cy="131" rx="7.5" ry="9.5" fill="' + d.eye + '"/>' +
        '<circle cx="' + x + '" cy="131" r="4" fill="#1b1026"/>' +
        '<circle cx="' + (x - 3.5) + '" cy="122.5" r="3.8" fill="#fff"/>' +
        '<circle cx="' + (x + 3.5) + '" cy="134" r="1.9" fill="#fff"/>' +
        '<path d="M' + (x + side * 9) + " 119 Q" + (x + side * 15) + " 115 " + (x + side * 17) + ' 111" stroke="#2a1a3a" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
        '<path d="M' + (x - 10) + " 104 Q" + x + " 98 " + (x + 10) + ' 104" stroke="' + d.hair + '" stroke-width="3" stroke-linecap="round" fill="none"/>';
    };
    L.face = eye(128, -1) + eye(172, 1) +
      '<ellipse cx="111" cy="148" rx="10" ry="6" fill="#ff6fa0" opacity=".45"/>' +
      '<ellipse cx="189" cy="148" rx="10" ry="6" fill="#ff6fa0" opacity=".45"/>' +
      '<path d="M139 151 Q150 164 161 151 Q150 155 139 151Z" fill="' + (d.lip || "#e23c6c") + '" stroke="#3b1a5c" stroke-opacity=".45" stroke-width="1.5" stroke-linejoin="round"/>';
    return L;
  }

  /* ---------- Hair ---------- */
  var CAP = "M86 122 Q80 48 150 48 Q220 48 214 122";
  function fringe(c) {
    return '<path d="M88 126 Q82 50 150 50 Q218 50 212 126 Q202 96 178 90 Q150 112 120 101 Q100 102 88 126 Z" fill="' + c + '" ' + LINE + "/>" +
      '<path d="M112 76 Q140 60 178 68" stroke="#fff" stroke-opacity=".3" stroke-width="5" fill="none" stroke-linecap="round"/>';
  }
  /* A braid: n plaited parts along a curve from a over b to e, w wide. */
  function braid(a, b, e, n, w, c) {
    var out = "", i, t, x, y, dx, dy, ang, k, len = 0, px = a[0], py = a[1];
    for (i = 1; i <= 20; i++) { t = i / 20; x = (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * b[0] + t * t * e[0]; y = (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * b[1] + t * t * e[1]; len += Math.hypot(x - px, y - py); px = x; py = y; }
    var seg = len / n;
    for (i = 0; i < n; i++) {
      t = (i + 0.5) / n;
      x = (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * b[0] + t * t * e[0];
      y = (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * b[1] + t * t * e[1];
      dx = 2 * (1 - t) * (b[0] - a[0]) + 2 * t * (e[0] - b[0]); dy = 2 * (1 - t) * (b[1] - a[1]) + 2 * t * (e[1] - b[1]);
      ang = Math.atan2(dy, dx) * 180 / Math.PI - 90; k = i % 2 ? 1 : -1;
      var ox = -dy / Math.hypot(dx, dy) * k * w * 0.16, oy = dx / Math.hypot(dx, dy) * k * w * 0.16, rw = w * (0.62 - 0.12 * t);
      out += '<ellipse cx="' + (x + ox).toFixed(1) + '" cy="' + (y + oy).toFixed(1) + '" rx="' + rw.toFixed(1) + '" ry="' + (seg * 0.72).toFixed(1) + '" transform="rotate(' + (ang + k * 28).toFixed(1) + " " + (x + ox).toFixed(1) + " " + (y + oy).toFixed(1) + ')" fill="' + c + '" ' + LINE + "/>" +
        '<path d="M' + (x + ox - rw * 0.35).toFixed(1) + " " + (y + oy - seg * 0.2).toFixed(1) + " q" + (rw * 0.3).toFixed(1) + " " + (-seg * 0.25).toFixed(1) + " " + (rw * 0.6).toFixed(1) + ' 0" stroke="#fff" stroke-opacity=".28" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
    }
    return out;
  }
  function bobble(x, y, col) { return '<circle cx="' + x + '" cy="' + y + '" r="7" fill="' + col + '" ' + LINE + "/>"; }
  function tuft(x, y, c) { return '<path d="M' + (x - 8) + " " + (y - 6) + " Q" + (x - 12) + " " + (y + 12) + " " + (x - 4) + " " + (y + 20) + " L" + x + " " + (y + 14) + " L" + (x + 4) + " " + (y + 20) + " Q" + (x + 12) + " " + (y + 12) + " " + (x + 8) + " " + (y - 6) + ' Z" fill="' + c + '" ' + LINE + "/>"; }
  var HAIR = {
    "hair-bob": function (c) {
      return { hairBack: '<path d="' + CAP + ' L217 178 Q204 194 190 180 L110 180 Q96 194 83 178 Z" fill="' + c + '" ' + LINE + "/>", hairFront: fringe(c) };
    },
    "hair-long": function (c) {
      return { hairBack: '<path d="' + CAP + ' Q226 220 218 288 Q202 304 186 286 L114 286 Q98 304 82 288 Q74 220 86 122 Z" fill="' + c + '" ' + LINE + "/>", hairFront: fringe(c) };
    },
    "hair-buns": function (c) {
      return {
        hairBack: '<path d="' + CAP + ' L212 152 L88 152 Z" fill="' + c + '" ' + LINE + "/>",
        hairFront: both('<circle cx="97" cy="60" r="25" fill="' + c + '" ' + LINE + '/><path d="M84 52 Q94 40 108 46" stroke="#fff" stroke-opacity=".3" stroke-width="4" fill="none" stroke-linecap="round"/>') + fringe(c)
      };
    },
    "hair-pony": function (c) {
      return {
        hairBack: '<path d="M176 60 Q266 30 256 142 Q252 214 222 254 Q238 180 214 126 Z" fill="' + c + '" ' + LINE + "/>" +
          '<path d="' + CAP + ' L212 152 L88 152 Z" fill="' + c + '" ' + LINE + "/>",
        hairFront: fringe(c) + '<circle cx="193" cy="58" r="9" fill="#ff4fa3" ' + LINE + "/>"
      };
    },
    "hair-twin": function (c) {
      return {
        hairBack: both('<path d="M98 82 Q46 102 52 198 Q56 250 78 274 Q74 204 106 138 Z" fill="' + c + '" ' + LINE + "/>") +
          '<path d="' + CAP + ' L212 152 L88 152 Z" fill="' + c + '" ' + LINE + "/>",
        hairFront: fringe(c) + both('<circle cx="92" cy="92" r="8" fill="#ffd23f" ' + LINE + "/>")
      };
    },
    /* Braids (Anna, 2026-12-21: "one braid as well as two braids on the back") */
    "hair-braid1": function (c) {
      return {
        hairBack: '<path d="' + CAP + ' L212 152 L88 152 Z" fill="' + c + '" ' + LINE + "/>",
        hairFront: fringe(c) + braid([196, 150], [204, 222], [178, 296], 8, 24, c) + bobble(178, 300, "#ff4fa3") + tuft(178, 306, c)
      };
    },
    "hair-braid2": function (c) {
      return {
        hairBack: both(braid([100, 146], [80, 220], [72, 296], 8, 22, c) + tuft(72, 306, c)) +
          '<path d="' + CAP + ' L212 152 L88 152 Z" fill="' + c + '" ' + LINE + "/>",
        hairFront: fringe(c) + both(bobble(72, 300, "#9b6bff"))
      };
    },
    "hair-puffs": function (c) {
      var puff = '<circle cx="80" cy="76" r="24" fill="' + c + '" ' + LINE + '/><circle cx="64" cy="98" r="20" fill="' + c + '" ' + LINE + '/><circle cx="92" cy="56" r="20" fill="' + c + '" ' + LINE + '/><circle cx="78" cy="82" r="20" fill="' + c + '"/>';
      return {
        hairBack: both(puff) + '<path d="' + CAP + ' L212 152 L88 152 Z" fill="' + c + '" ' + LINE + "/>",
        hairFront: fringe(c) + both('<circle cx="99" cy="80" r="6" fill="#3de8c5" ' + LINE + "/>")
      };
    }
  };

  /* ---------- Clothes makers ---------- */
  function decal(kind, cx, cy, c) {
    if (kind === "star") return star(cx, cy, 13, c, LINE);
    if (kind === "heart") return heart(cx, cy, 10, c, LINE);
    if (kind === "bolt") return bolt(cx, cy, 15, c);
    return "";
  }
  function makeTop(o) {
    var yb = o.len, L = {};
    L.top = '<path d="M120 194 Q134 190 140 197 Q150 206 160 197 Q166 190 180 194 L178 ' + yb + " Q150 " + (yb + 6) + " 122 " + yb + ' Z" fill="' + o.c + '" ' + LINE + "/>";
    if (o.stripes) {
      L.top += '<path d="M121 ' + (yb - 14) + " Q150 " + (yb - 8) + " 179 " + (yb - 14) + '" stroke="' + o.c2 + '" stroke-width="6" fill="none"/>' +
        '<path d="M121 ' + (yb - 28) + " Q150 " + (yb - 22) + " 179 " + (yb - 28) + '" stroke="' + o.c2 + '" stroke-width="3" fill="none"/>';
    }
    L.top += decal(o.decal, 150, o.len > 250 ? 234 : 222, o.c2);
    if (o.sleeve === "short") {
      L.sleeves = both('<path d="M119 194 Q108 200 103 226 L122 232 L129 206 Z" fill="' + o.c + '" ' + LINE + "/>");
    } else if (o.sleeve === "long") {
      L.sleeves = both('<path d="M123 202 Q106 240 101 272" stroke="' + o.c + '" stroke-width="21" stroke-linecap="round" fill="none"/>' +
        '<path d="M92 270 L111 274" stroke="' + o.c2 + '" stroke-width="7" stroke-linecap="round"/>');
    }
    if (o.hood) L.top += '<path d="M132 196 Q150 216 168 196" stroke="' + o.c2 + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    return L;
  }
  function makeSkirt(o) {
    var yb = 252 + o.len;
    var s = '<path d="M122 252 L178 252 L' + (184 + o.flare) + " " + yb + " Q150 " + (yb + 12) + " " + (116 - o.flare) + " " + yb + ' Z" fill="' + o.c + '" ' + LINE + "/>";
    if (o.pleats) {
      [-0.6, -0.2, 0.2, 0.6].forEach(function (k) {
        s += '<path d="M' + (150 + k * 40) + " 262 L" + (150 + k * (40 + o.flare * 1.6)) + " " + (yb + 4) + '" stroke="' + o.c2 + '" stroke-width="3" stroke-opacity=".7"/>';
      });
    }
    if (o.trim) s += '<path d="M' + (116 - o.flare) + " " + yb + " Q150 " + (yb + 12) + " " + (184 + o.flare) + " " + yb + '" stroke="' + o.c2 + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
    s += '<rect x="121" y="248" width="58" height="10" rx="5" fill="' + o.c2 + '" ' + LINE + "/>";
    return { bottom: s };
  }
  function makeDress(o) {
    var yb = o.len, L = {};
    L.dress = '<path d="M120 194 Q134 190 140 197 Q150 206 160 197 Q166 190 180 194 L180 250 L' + (206 + o.flare) + " " + yb + " Q150 " + (yb + 18) + " " + (94 - o.flare) + " " + yb + ' L120 250 Z" fill="' + o.c + '" ' + LINE + "/>" +
      '<path d="M' + (94 - o.flare) + " " + yb + " Q150 " + (yb + 18) + " " + (206 + o.flare) + " " + yb + '" stroke="' + o.c2 + '" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<rect x="119" y="244" width="62" height="11" rx="5.5" fill="' + o.c2 + '" ' + LINE + "/>" + (o.extra || "");
    if (o.sleeve === "short") L.sleeves = both('<path d="M119 194 Q106 198 101 222 L122 232 L129 206 Z" fill="' + o.c2 + '" ' + LINE + "/>");
    return L;
  }
  function makeShoes(o) {
    var top = o.top, s;
    s = '<path d="M124 ' + top + " L147 " + top + " L147 406 Q147 414 140 414 L117 414 Q109 407 122 400 Z" + '" fill="' + o.c + '" ' + LINE + "/>" +
      '<rect x="112" y="' + (412 - (o.sole - 6)) + '" width="37" height="' + o.sole + '" rx="3.5" fill="' + o.c2 + '" ' + LINE + "/>";
    if (o.lace) s += '<path d="M128 ' + (top + 8) + " L143 " + (top + 8) + " M128 " + (top + 15) + " L143 " + (top + 15) + '" stroke="' + o.c2 + '" stroke-width="2.5" stroke-linecap="round"/>';
    if (o.star) s += star(136, top + 14, 6, o.c2);
    return { shoes: both(s) };
  }
  /* ---------- Gowns (2026-12-20): richer dresses with a bodice, a shaped skirt, shine, folds, hem trim, sash and pattern ----------
     o: id, c (main), c2 (lighter, for the gradient), trim, sash, skirt ("aline" | "ball" | "tutu" | "tier" | "bubble"),
        len (hem y), neck ("round" | "sweet" | "off" | "halter"), sleeve (null | "puff" | "cap"), hem ("scallop" | "lace" | "ruffle" | null),
        pattern ("dots" | "stars" | "hearts" | "sparkle" | "flowers" | "scales" | "rainbow" | "snow" | "berries" | "butterflies"), pc (pattern colour) */
  function hemPoints(x1, x2, y, bulge, n) {
    var pts = [], i, t;
    for (i = 0; i <= n; i++) { t = i / n; pts.push([x1 + (x2 - x1) * t, y + Math.sin(t * Math.PI) * bulge]); }
    return pts;
  }
  function scallops(pts, r, fill, extra) {
    var d = "M" + pts[0][0].toFixed(1) + " " + pts[0][1].toFixed(1), i;
    for (i = 1; i < pts.length; i++) d += " A" + r + " " + r + " 0 0 0 " + pts[i][0].toFixed(1) + " " + pts[i][1].toFixed(1);
    return '<path d="' + d + '" fill="' + fill + '" ' + (extra || "") + "/>";
  }
  function skirtPath(o) {
    var y = o.len, f = o.flare, b = o.bulge;
    if (o.skirt === "ball") return "M123 248 C106 262 " + (92 - f * 0.4) + " 300 " + (80 - f) + " " + y + " Q150 " + (y + b) + " " + (220 + f) + " " + y + " C" + (208 + f * 0.4) + " 300 194 262 177 248 Z";
    if (o.skirt === "bubble") return "M123 248 C100 262 " + (88 - f) + " " + (y - 30) + " " + (104 - f * 0.3) + " " + y + " Q150 " + (y + b) + " " + (196 + f * 0.3) + " " + y + " C" + (212 + f) + " " + (y - 30) + " 200 262 177 248 Z";
    return "M123 248 L" + (96 - f) + " " + y + " Q150 " + (y + b) + " " + (204 + f) + " " + y + " L177 248 Z";
  }
  function skirtX(o) {
    var f = o.flare;
    if (o.skirt === "ball") return [80 - f, 220 + f];
    if (o.skirt === "bubble") return [104 - f * 0.3, 196 + f * 0.3];
    return [96 - f, 204 + f];
  }
  function bow(cx, cy, s, c, c2) {
    return '<path d="M' + cx + " " + cy + " C" + (cx - s * 1.6) + " " + (cy - s * 1.2) + " " + (cx - s * 1.8) + " " + (cy + s * 1.1) + " " + cx + " " + cy +
      " C" + (cx + s * 1.8) + " " + (cy + s * 1.1) + " " + (cx + s * 1.6) + " " + (cy - s * 1.2) + " " + cx + " " + cy + 'Z" fill="' + c + '" ' + LINE + "/>" +
      '<path d="M' + (cx - 2) + " " + (cy + 2) + " L" + (cx - s * 0.7) + " " + (cy + s * 1.9) + " M" + (cx + 2) + " " + (cy + 2) + " L" + (cx + s * 0.7) + " " + (cy + s * 1.9) + '" stroke="' + c + '" stroke-width="' + (s * 0.45).toFixed(1) + '" stroke-linecap="round"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (s * 0.38).toFixed(1) + '" fill="' + (c2 || c) + '" ' + LINE + "/>";
  }
  function butterfly(cx, cy, s, c) {
    return '<g transform="translate(' + cx + " " + cy + ')"><ellipse cx="' + (-s * 0.55) + '" cy="' + (-s * 0.3) + '" rx="' + (s * 0.6) + '" ry="' + (s * 0.45) + '" fill="' + c + '"/><ellipse cx="' + (s * 0.55) + '" cy="' + (-s * 0.3) + '" rx="' + (s * 0.6) + '" ry="' + (s * 0.45) + '" fill="' + c + '"/>' +
      '<ellipse cx="' + (-s * 0.4) + '" cy="' + (s * 0.35) + '" rx="' + (s * 0.4) + '" ry="' + (s * 0.32) + '" fill="' + c + '"/><ellipse cx="' + (s * 0.4) + '" cy="' + (s * 0.35) + '" rx="' + (s * 0.4) + '" ry="' + (s * 0.32) + '" fill="' + c + '"/><rect x="-1" y="' + (-s * 0.6) + '" width="2" height="' + (s * 1.2) + '" rx="1" fill="#3b1a5c"/></g>';
  }
  function patternMarks(o, x1, x2, y1, y2) {
    var s = "", rows = o.rows || 6, cols = o.cols || 7, r, c, x, y, k = 0, pc = o.pc || "#ffffff";
    if (o.pattern === "rainbow") {
      var rc = ["#ff5f6d", "#ff9a3d", "#ffd23f", "#5fd66b", "#4ea8ff", "#9b6bff"], h = (y2 - y1) / 6;
      rc.forEach(function (col, i) { s += '<rect x="' + (x1 - 20) + '" y="' + (y1 + i * h).toFixed(1) + '" width="' + (x2 - x1 + 40) + '" height="' + (h + 1).toFixed(1) + '" fill="' + col + '" opacity=".9"/>'; });
      return s;
    }
    if (o.pattern === "scales") {
      for (y = y1; y < y2 + 10; y += 9) for (x = x1 - 10 + ((y / 9) % 2) * 6; x < x2 + 10; x += 12)
        s += '<path d="M' + (x - 6) + " " + y + " A6 6 0 0 0 " + (x + 6) + " " + y + '" stroke="' + pc + '" stroke-width="1.6" fill="none" opacity=".75"/>';
      return s;
    }
    for (r = 0; r < rows; r++) for (c = 0; c < cols; c++) {
      x = x1 + (c + (r % 2 ? 0.5 : 0)) * (x2 - x1) / (cols - 1); y = y1 + r * (y2 - y1) / (rows - 1); k++;
      if (o.pattern === "dots") s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3.6" fill="' + pc + '"/>';
      else if (o.pattern === "stars") s += star(x, y, k % 3 ? 3.8 : 5.5, pc);
      else if (o.pattern === "hearts") s += heart(x, y, 3.6, pc);
      else if (o.pattern === "sparkle") { if (k % 2) s += sparkle(x, y, k % 3 ? 3.5 : 6, pc); }
      else if (o.pattern === "flowers") { if (k % 2) s += flower(x, y, 4, k % 4 === 1 ? pc : "#ffffff", "#ff9a3d"); }
      else if (o.pattern === "snow") { if (k % 2) s += '<g stroke="' + pc + '" stroke-width="1.4" stroke-linecap="round"><path d="M' + (x - 4) + " " + y + " L" + (x + 4) + " " + y + " M" + (x - 2) + " " + (y - 3.5) + " L" + (x + 2) + " " + (y + 3.5) + " M" + (x - 2) + " " + (y + 3.5) + " L" + (x + 2) + " " + (y - 3.5) + '"/></g>'; }
      else if (o.pattern === "berries") { if (k % 2) s += '<path d="M' + x + " " + (y + 5) + " Q" + (x - 5) + " " + (y - 1) + " " + x + " " + (y - 3) + " Q" + (x + 5) + " " + (y - 1) + " " + x + " " + (y + 5) + 'Z" fill="#ff3d5e"/><path d="M' + (x - 2.5) + " " + (y - 3) + " L" + x + " " + (y - 5.5) + " L" + (x + 2.5) + " " + (y - 3) + '" fill="#4fbf5a"/>'; }
      else if (o.pattern === "butterflies") { if (k % 3 === 1) s += butterfly(x, y, 6, k % 2 ? pc : "#ffffff"); }
    }
    return s;
  }
  function makeGown(o) {
    var id = "gw-" + o.id, L = {}, y = o.len;
    o.flare = o.flare || 0; o.bulge = o.bulge === undefined ? 16 : o.bulge;
    var c2 = o.c2 || o.c, trim = o.trim || "#ffffff", sash = o.sash || trim;
    var defs = '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c2 + '"/><stop offset="1" stop-color="' + o.c + '"/></linearGradient>' +
      '<clipPath id="' + id + '-k"><path d="' + skirtPath(o) + '"/></clipPath>' +
      '<clipPath id="' + id + '-b"><path d="M121 196 L179 196 L178 252 L122 252 Z"/></clipPath></defs>';
    var fill = 'url(#' + id + ')', xs = skirtX(o), s = defs;
    /* skirt */
    if (o.skirt === "tutu") {
      var layers = [[trim, 1, 0], [c2, 0.95, 6], [o.c, 0.92, 12]], tu = "";
      layers.forEach(function (lay, i) {
        var yy = y - i * 10, w = 66 - i * 7, d = "M" + (150 - w) + " " + yy, n = 14, k;
        for (k = 1; k <= n; k++) { var x = 150 - w + (2 * w) * k / n; d += " L" + (x - w / n).toFixed(1) + " " + (yy + (k % 2 ? 8 : 2)) + " L" + x.toFixed(1) + " " + yy; }
        tu += '<path d="M123 248 L' + (150 - w) + " " + yy + " " + d.slice(d.indexOf("L")) + ' L177 248 Z" fill="' + lay[0] + '" fill-opacity="' + lay[1] + '" ' + LINE + "/>";
      });
      s += tu;
    } else if (o.skirt === "tier") {
      var tiers = 3, top = 250, step = (y - top) / tiers, t;
      for (t = tiers - 1; t >= 0; t--) {
        var yb2 = top + step * (t + 1), w2 = 30 + (t + 1) * ((xs[1] - xs[0]) / 2 - 30) / tiers;
        var pts = hemPoints(150 - w2, 150 + w2, yb2, 8, 10);
        s += '<path d="M' + (150 - 27 - t * 4) + " " + (top + step * t - 2) + " L" + (150 - w2) + " " + yb2 + " L" + (150 + w2) + " " + yb2 + " L" + (150 + 27 + t * 4) + " " + (top + step * t - 2) + ' Z" fill="' + (t % 2 ? c2 : o.c) + '" ' + LINE + "/>" + scallops(pts, 7, t % 2 ? c2 : o.c, LINE);
      }
    } else {
      s += '<path d="' + skirtPath(o) + '" fill="' + fill + '" ' + LINE + "/>";
      s += '<g clip-path="url(#' + id + '-k)">' + (o.pattern ? patternMarks(o, xs[0] + 8, xs[1] - 8, 262, y - 6) : "") +
        /* folds and shine */
        '<path d="M138 256 Q130 ' + (y - 40) + " " + (118 - o.flare * 0.5) + " " + (y + 8) + " M162 256 Q170 " + (y - 40) + " " + (182 + o.flare * 0.5) + " " + (y + 8) + " M150 258 L150 " + (y + 10) + '" stroke="#3b1a5c" stroke-opacity=".12" stroke-width="3" fill="none"/>' +
        '<path d="M130 256 Q114 ' + (y - 50) + " " + (104 - o.flare * 0.6) + " " + (y - 4) + '" stroke="#ffffff" stroke-opacity=".38" stroke-width="7" stroke-linecap="round" fill="none"/></g>';
      if (o.hem === "scallop") s += scallops(hemPoints(xs[0], xs[1], y, o.bulge * 0.95, 12), 9, trim, LINE);
      else if (o.hem === "lace") { var lp = hemPoints(xs[0] + 2, xs[1] - 2, y - 2, o.bulge * 0.95, 14); s += lp.map(function (p) { return '<circle cx="' + p[0].toFixed(1) + '" cy="' + (p[1] + 3).toFixed(1) + '" r="4.2" fill="' + trim + '" ' + LINE + "/>"; }).join(""); }
      else if (o.hem === "ruffle") s += '<path d="M' + xs[0] + " " + y + " Q150 " + (y + o.bulge) + " " + xs[1] + " " + y + '" stroke="' + trim + '" stroke-width="9" stroke-linecap="round" stroke-dasharray="1 9" fill="none"/><path d="M' + xs[0] + " " + y + " Q150 " + (y + o.bulge) + " " + xs[1] + " " + y + '" stroke="' + trim + '" stroke-width="4" fill="none"/>';
      else s += '<path d="M' + xs[0] + " " + y + " Q150 " + (y + o.bulge) + " " + xs[1] + " " + y + '" stroke="' + trim + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
    }
    /* bodice */
    var neck = o.neck || "round", bod;
    if (neck === "sweet") bod = "M123 208 Q131 199 140 205 Q147 210 150 214 Q153 210 160 205 Q169 199 177 208 L178 252 L122 252 Z";
    else if (neck === "off") bod = "M121 210 Q150 202 179 210 L178 252 L122 252 Z";
    else if (neck === "halter") bod = "M126 206 L143 182 L157 182 L174 206 L178 252 L122 252 Z";
    else bod = "M121 196 Q134 190 141 197 Q150 206 159 197 Q166 190 179 196 L178 252 L122 252 Z";
    s += '<path d="' + bod + '" fill="' + (o.bodice || fill) + '" ' + LINE + "/>";
    s += '<g clip-path="url(#' + id + '-b)"><path d="M128 206 Q125 226 128 248" stroke="#ffffff" stroke-opacity=".35" stroke-width="5" stroke-linecap="round" fill="none"/></g>';
    if (neck === "sweet") s += '<path d="M128 203 L126 192 M172 203 L174 192" stroke="' + (o.bodice || o.c) + '" stroke-width="4" stroke-linecap="round"/>';
    if (neck === "off") s += '<path d="M106 207 Q150 196 194 207" stroke="' + trim + '" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M106 207 Q150 196 194 207" stroke="#3b1a5c" stroke-opacity=".2" stroke-width="1.5" stroke-dasharray="2 6" fill="none"/>';
    if (neck === "round") s += '<path d="M134 194 Q141 199 150 206 Q159 199 166 194" stroke="' + trim + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
    if (neck === "halter") s += '<path d="M143 183 L157 183" stroke="' + trim + '" stroke-width="5" stroke-linecap="round"/>';
    if (o.gem) s += (o.gem === "heart" ? heart(150, 226, 6, trim, LINE) : o.gem === "star" ? star(150, 226, 8, trim, LINE) : sparkle(150, 226, 8, trim));
    /* waist sash and bow */
    s += '<path d="M121 244 Q150 250 179 244 L179 255 Q150 261 121 255 Z" fill="' + sash + '" ' + LINE + "/>";
    if (o.bow !== false) s += bow(o.bowX || 164, 251, 10, sash, o.bowMid || "#ffffff");
    L.dress = s;
    /* sleeves (over the arms) */
    if (o.sleeve === "puff") L.sleeves = both('<path d="M121 197 C104 194 98 214 106 224 C112 230 124 226 128 214 Z" fill="' + (o.bodice || c2) + '" ' + LINE + '/><path d="M106 222 Q116 228 126 220" stroke="' + trim + '" stroke-width="3" fill="none" stroke-linecap="round"/>');
    else if (o.sleeve === "cap") L.sleeves = both('<path d="M120 196 Q105 200 102 216 L121 222 L128 206 Z" fill="' + (o.bodice || o.c) + '" ' + LINE + "/>");
    else if (neck === "off") L.sleeves = both('<path d="M108 204 C98 206 98 222 106 226 C114 229 122 222 121 210 Z" fill="' + trim + '" ' + LINE + "/>");
    return L;
  }

  /* ---------- Shoes (2026-12-20): left foot, the mirror makes the right one. Toe points out (left). Foot: x 117-147, y 398-415. ---------- */
  function makeShoe2(o) {
    var s = "", c = o.c, c2 = o.c2 || "#ffffff", top = o.top || 396, sole = o.sole || "#ffffff", g = "sh-" + o.id;
    s += '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + (o.c3 || c) + '"/><stop offset="1" stop-color="' + c + '"/></linearGradient></defs>';
    var f = "url(#" + g + ")";
    if (o.heel) s += '<path d="M139 412 L147 412 L146 422 L141 422 Z" fill="' + (o.heelC || c2) + '" ' + LINE + "/>";
    if (o.wheels) s += '<rect x="113" y="414" width="36" height="5" rx="2.5" fill="#c9c3e0" ' + LINE + "/>" + [119, 133, 145].map(function (x) { return '<circle cx="' + x + '" cy="421" r="5" fill="' + o.wheels + '" ' + LINE + '/><circle cx="' + x + '" cy="421" r="1.8" fill="#fff"/>'; }).join("");
    /* the shoe */
    if (o.kind === "flat") {
      s += '<path d="M118 405 Q123 397 136 398 Q143 398 147 400 L147 410 Q147 415 141 415 L119 415 Q111 412 118 405 Z" fill="' + f + '" ' + LINE + "/>" +
        '<path d="M124 401 Q133 405 146 402" stroke="' + c2 + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
    } else {
      /* boot or trainer: shaft from top down to the foot */
      s += '<path d="M125 ' + top + " L147 " + top + " L147 409 Q147 415 141 415 L119 415 Q109 412 116 404 Q120 399 126 398 Z" + '" fill="' + f + '" ' + LINE + "/>";
    }
    s += '<path d="M115 412 Q114 417 120 417 L143 417 Q148 417 148 412" stroke="' + sole + '" stroke-width="' + (o.soleW || 4) + '" fill="none" stroke-linecap="round"/>';
    if (o.shine !== false) s += '<path d="M121 405 Q125 401 131 401" stroke="#ffffff" stroke-opacity=".6" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
    if (o.strap) s += '<path d="M128 400 Q137 397 147 397" stroke="' + o.strap + '" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="141" cy="398" r="2.2" fill="' + c2 + '" ' + LINE + "/>";
    if (o.bow) s += bow(125, 401, 4.2, o.bow, o.bow);
    if (o.lace) for (var yy = Math.max(top + 6, 386); yy < 404; yy += 6) s += '<path d="M131 ' + yy + " L144 " + (yy - 1) + '" stroke="' + o.lace + '" stroke-width="2.2" stroke-linecap="round"/>';
    if (o.panel) s += '<path d="M118 410 Q130 404 147 406" stroke="' + o.panel + '" stroke-width="4" fill="none"/>';
    if (o.fur) s += [124, 131, 138, 145].map(function (x, i) { return '<circle cx="' + x + '" cy="' + (top + (i % 2 ? 1 : -1)) + '" r="5.5" fill="' + o.fur + '" ' + LINE + "/>"; }).join("");
    if (o.dots) for (var dy = top + 8; dy < 404; dy += 9) s += '<circle cx="' + (132 + ((dy / 9) % 2) * 8) + '" cy="' + dy + '" r="2.4" fill="' + o.dots + '"/>';
    if (o.star) s += star(136, Math.min(top + 14, 404), 5.5, o.star, LINE);
    if (o.sparkles) s += sparkle(123, 407, 3, "#ffffff") + sparkle(140, 404, 2.5, "#ffffff") + sparkle(132, 411, 2, "#ffffff");
    if (o.heartC) s += heart(135, Math.min(top + 14, 405), 4, o.heartC, LINE);
    return { shoes: both(s) };
  }

  /* ---------- Gymnastics leotards and the Barnes school uniform (2026-12-20, Nikolay) ---------- */
  function makeLeo(o) {
    var id = "leo-" + o.id;
    var s = '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + o.c2 + '"/><stop offset=".55" stop-color="' + o.c + '"/><stop offset="1" stop-color="' + o.c3 + '"/></linearGradient>' +
      '<clipPath id="' + id + '-k"><path d="M120 194 Q134 190 140 197 Q150 206 160 197 Q166 190 180 194 L179 250 Q184 286 181 314 Q162 308 150 322 Q138 308 119 314 Q116 286 121 250 Z"/></clipPath></defs>';
    s += '<path d="M120 194 Q134 190 140 197 Q150 206 160 197 Q166 190 180 194 L179 250 Q184 286 181 314 Q162 308 150 322 Q138 308 119 314 Q116 286 121 250 Z" fill="url(#' + id + ')" ' + LINE + "/>";
    s += '<g clip-path="url(#' + id + '-k)">' +
      '<path d="M112 300 Q150 250 190 196" stroke="' + o.band + '" stroke-width="16" fill="none" opacity=".9"/>' +
      '<path d="M112 312 Q152 262 194 208" stroke="#ffffff" stroke-width="2.5" fill="none" opacity=".7"/>' +
      '<path d="M128 206 Q124 236 130 262" stroke="#ffffff" stroke-opacity=".45" stroke-width="5" stroke-linecap="round" fill="none"/>';
    [[122, 286], [132, 276], [142, 266], [151, 254], [160, 242], [169, 230], [177, 218], [184, 206]].forEach(function (q, i) {
      s += i % 2 ? '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="2.4" fill="#ffffff"/>' : sparkle(q[0], q[1], 4.5, "#ffffff");
    });
    s += "</g>";
    var sl = '<path d="M123 202 Q106 240 101 272" stroke="' + o.c + '" stroke-width="20" stroke-linecap="round" fill="none"/>' +
      '<path d="M121 206 Q107 238 103 262" stroke="#ffffff" stroke-opacity=".35" stroke-width="4" stroke-linecap="round" fill="none"/>' +
      '<path d="M93 270 L110 274" stroke="' + o.band + '" stroke-width="6" stroke-linecap="round"/>';
    return { dress: s, sleeves: both(sl) };
  }
  function makeSchool(o) {
    var red = o.red, grey = o.grey;
    /* grey tights go with the legs, under the shoes */
    var legs = both('<path d="M137 292 L135 402" stroke="' + o.tights + '" stroke-width="21" stroke-linecap="round" fill="none"/>');
    /* pleated skirt */
    var s = '<path d="M121 250 L179 250 L198 322 Q150 332 102 322 Z" fill="' + grey + '" ' + LINE + "/>";
    [112, 126, 140, 160, 174, 188].forEach(function (x) { s += '<path d="M' + (150 + (x - 150) * 0.35).toFixed(0) + " 256 L" + x + ' 325" stroke="#1d1f24" stroke-opacity=".45" stroke-width="1.6"/>'; });
    /* white polo shirt with a collar */
    s += '<path d="M120 194 Q134 190 140 197 Q150 206 160 197 Q166 190 180 194 L179 256 L121 256 Z" fill="#ffffff" ' + LINE + "/>" +
      '<path d="M138 194 L150 204 L140 214 Z M162 194 L150 204 L160 214 Z" fill="#ffffff" ' + LINE + "/>" +
      '<circle cx="150" cy="214" r="1.8" fill="#c9c9d6"/><circle cx="150" cy="224" r="1.8" fill="#c9c9d6"/>';
    /* open red cardigan */
    var half = '<path d="M119 194 Q130 190 138 196 L141 214 L146 286 Q131 291 117 287 Q115 250 119 194 Z" fill="' + red + '" ' + LINE + "/>" +
      '<path d="M118 280 Q131 284 146 280" stroke="' + o.red2 + '" stroke-width="5" fill="none"/>' +
      '<path d="M139 200 L143 230 L146 282" stroke="' + o.red2 + '" stroke-width="3" fill="none"/>' +
      '<path d="M126 210 Q123 236 125 262" stroke="#ffffff" stroke-opacity=".18" stroke-width="4" stroke-linecap="round" fill="none"/>';
    s += both(half) + [236, 252, 268].map(function (y) { return '<circle cx="144" cy="' + y + '" r="2.6" fill="#f2f2f2" ' + LINE + "/>"; }).join("");
    var sl = '<path d="M123 202 Q106 240 101 272" stroke="' + red + '" stroke-width="21" stroke-linecap="round" fill="none"/>' +
      '<path d="M92 270 L111 274" stroke="' + o.red2 + '" stroke-width="8" stroke-linecap="round"/>';
    return { legs: legs, dress: s, sleeves: both(sl) };
  }

  /* ---------- Nicer tops and skirts, bracelets and rings (2026-12-20, Nikolay) ---------- */
  var TOP_PATH = "M120 194 Q134 190 140 197 Q150 206 160 197 Q166 190 180 194 L179 {Y} Q150 {Y2} 121 {Y} Z";
  function makeTop2(o) {
    var id = "tp-" + o.id, y = o.len, path = TOP_PATH.replace(/\{Y\}/g, y).replace("{Y2}", y + 7), c2 = o.c2 || o.c, L = {};
    var s = '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c2 + '"/><stop offset="1" stop-color="' + o.c + '"/></linearGradient>' +
      '<clipPath id="' + id + '-k"><path d="' + path + '"/></clipPath></defs>';
    if (o.peplum) s += scallops(hemPoints(112, 188, y + 8, 6, 9), 7, o.trim || c2, LINE) + '<path d="M118 ' + (y - 6) + " L112 " + (y + 8) + " Q150 " + (y + 16) + " 188 " + (y + 8) + " L182 " + (y - 6) + ' Z" fill="' + (o.trim || c2) + '" ' + LINE + "/>";
    s += '<path d="' + path + '" fill="url(#' + id + ')" ' + LINE + "/>";
    s += '<g clip-path="url(#' + id + '-k)">';
    if (o.stripes) for (var yy = 204; yy < y + 8; yy += 12) s += '<rect x="110" y="' + yy + '" width="80" height="5" fill="' + o.stripes + '"/>';
    if (o.pattern) s += patternMarks({ pattern: o.pattern, pc: o.pc, rows: 4, cols: 4 }, 128, 172, 216, y - 6);
    s += '<path d="M127 206 Q124 228 128 ' + (y - 6) + '" stroke="#ffffff" stroke-opacity=".38" stroke-width="5" stroke-linecap="round" fill="none"/></g>';
    if (o.sailor) s += '<path d="M124 196 L150 230 L176 196 L170 194 L150 220 L130 194 Z" fill="' + o.sailor + '" ' + LINE + '/><path d="M131 199 L150 224 L169 199" stroke="#ffffff" stroke-width="2" fill="none"/>' + bow(150, 230, 7, "#e0243c", "#ffffff");
    else if (o.collar) s += '<path d="M136 194 L150 206 L139 216 Q131 206 136 194 Z M164 194 L150 206 L161 216 Q169 206 164 194 Z" fill="' + o.collar + '" ' + LINE + "/>";
    else s += '<path d="M134 194 Q141 199 150 206 Q159 199 166 194" stroke="' + (o.trim || "#ffffff") + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
    if (o.ruffle) s += '<path d="M132 196 Q150 214 168 196" stroke="' + o.ruffle + '" stroke-width="7" stroke-dasharray="1 6" stroke-linecap="round" fill="none"/>';
    if (o.gem === "star") s += star(150, 226, 10, o.gc || "#ffd23f", LINE);
    else if (o.gem === "heart") s += heart(150, 226, 8, o.gc || "#ff4fa3", LINE);
    else if (o.gem === "bow") s += bow(150, 214, 8, o.gc || "#ff4fa3", "#ffffff");
    else if (o.gem === "butterfly") s += butterfly(150, 228, 13, o.gc || "#ff7ac3");
    if (o.hem) s += '<path d="M121 ' + y + " Q150 " + (y + 7) + " 179 " + y + '" stroke="' + o.hem + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    L.top = s;
    var sc = o.sleeveC || c2;
    if (o.sleeve === "puff") L.sleeves = both('<path d="M121 197 C104 194 98 214 106 224 C112 230 124 226 128 214 Z" fill="' + sc + '" ' + LINE + '/><path d="M106 222 Q116 228 126 220" stroke="' + (o.trim || "#ffffff") + '" stroke-width="3" fill="none" stroke-linecap="round"/>');
    else if (o.sleeve === "short") L.sleeves = both('<path d="M119 194 Q108 200 103 226 L122 232 L129 206 Z" fill="' + sc + '" ' + LINE + "/>" + (o.stripes ? '<path d="M104 222 L122 228" stroke="' + o.stripes + '" stroke-width="4"/>' : ""));
    else if (o.sleeve === "long") L.sleeves = both('<path d="M123 202 Q106 240 101 272" stroke="' + sc + '" stroke-width="21" stroke-linecap="round" fill="none"/>' +
      '<path d="M121 206 Q108 236 104 262" stroke="#ffffff" stroke-opacity=".3" stroke-width="4" stroke-linecap="round" fill="none"/>' +
      '<path d="M92 270 L111 274" stroke="' + (o.cuff || o.trim || "#ffffff") + '" stroke-width="7" stroke-linecap="round"/>');
    return L;
  }
  function makeSkirt2(o) {
    var id = "sk-" + o.id, y = o.len, f = o.flare || 0, c2 = o.c2 || o.c, s = "";
    var x1 = 108 - f, x2 = 192 + f, path = "M122 250 L" + x1 + " " + y + " Q150 " + (y + 12) + " " + x2 + " " + y + " L178 250 Z";
    if (o.kind === "bubble") path = "M122 250 C104 262 " + (96 - f) + " " + (y - 24) + " " + (110 - f * 0.3) + " " + y + " Q150 " + (y + 12) + " " + (190 + f * 0.3) + " " + y + " C" + (204 + f) + " " + (y - 24) + " 196 262 178 250 Z";
    s += '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c2 + '"/><stop offset="1" stop-color="' + o.c + '"/></linearGradient>' +
      '<clipPath id="' + id + '-k"><path d="' + path + '"/></clipPath></defs>';
    if (o.kind === "tulle") {
      [[o.trim || "#ffffff", 1, 0], [c2, 0.9, 7], [o.c, 0.85, 14]].forEach(function (lay, i) {
        var yy = y - i * 9, w = 54 + f - i * 6, d = "", n = 14, k;
        for (k = 1; k <= n; k++) { var x = 150 - w + (2 * w) * k / n; d += " L" + (x - w / n).toFixed(1) + " " + (yy + (k % 2 ? 7 : 1)) + " L" + x.toFixed(1) + " " + yy; }
        s += '<path d="M123 250 L' + (150 - w) + " " + yy + d + ' L177 250 Z" fill="' + lay[0] + '" fill-opacity="' + lay[1] + '" ' + LINE + "/>";
      });
    } else if (o.kind === "tier") {
      var top = 252, step = (y - top) / 3;
      for (var t = 2; t >= 0; t--) {
        var yb = top + step * (t + 1), w2 = 30 + (t + 1) * 7 + f * 0.5;
        s += '<path d="M' + (150 - 27 - t * 4) + " " + (top + step * t - 2) + " L" + (150 - w2) + " " + yb + " L" + (150 + w2) + " " + yb + " L" + (150 + 27 + t * 4) + " " + (top + step * t - 2) + ' Z" fill="' + (t % 2 ? c2 : o.c) + '" ' + LINE + "/>" + scallops(hemPoints(150 - w2, 150 + w2, yb, 6, 9), 6, t % 2 ? c2 : o.c, LINE);
      }
    } else {
      s += '<path d="' + path + '" fill="url(#' + id + ')" ' + LINE + "/>";
      s += '<g clip-path="url(#' + id + '-k)">';
      if (o.tartan) {
        for (var gx = 100; gx < 210; gx += 16) s += '<rect x="' + gx + '" y="250" width="5" height="' + (y - 230) + '" fill="' + o.tartan + '" opacity=".55"/>';
        for (var gy = 258; gy < y + 14; gy += 16) s += '<rect x="90" y="' + gy + '" width="130" height="5" fill="' + o.tartan + '" opacity=".55"/>';
        for (gx = 106; gx < 210; gx += 16) s += '<rect x="' + gx + '" y="250" width="1.5" height="' + (y - 230) + '" fill="#ffffff" opacity=".6"/>';
      }
      if (o.pattern) s += patternMarks(o, x1 + 10, x2 - 10, 262, y - 4);
      if (o.pleats) [-0.6, -0.3, 0, 0.3, 0.6].forEach(function (k) { s += '<path d="M' + (150 + k * 46) + " 258 L" + (150 + k * (62 + f * 1.6)) + " " + (y + 10) + '" stroke="#2a1746" stroke-opacity=".22" stroke-width="2"/>'; });
      if (o.denim) s += '<path d="M' + (x1 + 6) + " " + (y - 6) + " Q150 " + (y + 5) + " " + (x2 - 6) + " " + (y - 6) + '" stroke="#ffc36b" stroke-width="1.6" stroke-dasharray="3 3" fill="none"/><path d="M150 258 L150 ' + (y + 4) + '" stroke="#ffc36b" stroke-width="1.6" stroke-dasharray="3 3"/><path d="M126 264 Q134 276 144 270" stroke="#ffc36b" stroke-width="1.6" stroke-dasharray="3 3" fill="none"/>';
      s += '<path d="M134 258 Q120 ' + (y - 24) + " " + (x1 + 8) + " " + (y - 4) + '" stroke="#ffffff" stroke-opacity=".35" stroke-width="6" stroke-linecap="round" fill="none"/></g>';
      if (o.hem === "scallop") s += scallops(hemPoints(x1, x2, y, 11, 12), 8, o.trim || "#ffffff", LINE);
      else if (o.hem === "lace") s += hemPoints(x1 + 2, x2 - 2, y - 1, 11, 13).map(function (q) { return '<circle cx="' + q[0].toFixed(1) + '" cy="' + (q[1] + 3).toFixed(1) + '" r="3.8" fill="' + (o.trim || "#ffffff") + '" ' + LINE + "/>"; }).join("");
      else if (o.hem) s += '<path d="M' + x1 + " " + y + " Q150 " + (y + 12) + " " + x2 + " " + y + '" stroke="' + o.hem + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    }
    s += '<rect x="120" y="246" width="60" height="11" rx="5.5" fill="' + (o.band || c2) + '" ' + LINE + "/>";
    if (o.bow) s += bow(164, 251, 8, o.bow, "#ffffff");
    if (o.buttons) s += '<circle cx="139" cy="251" r="2.2" fill="#ffc36b"/><circle cx="161" cy="251" r="2.2" fill="#ffc36b"/>';
    return { bottom: s };
  }
  /* Bracelets: on the right wrist (drawn at x 100 y 287, then mirrored), away from the ring */
  function makeBracelet(o) {
    var s = "";
    if (o.kind === "beads") {
      for (var i = 0; i < 7; i++) { var a = Math.PI * (i / 6), x = 101 + Math.cos(a) * 10.5, y = 277 + Math.sin(a) * 3.6; s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3.3" fill="' + o.cols[i % o.cols.length] + '" ' + LINE + "/>"; }
    } else if (o.kind === "bangle") {
      s += '<ellipse cx="101" cy="277" rx="11" ry="4.2" fill="none" stroke="' + o.c + '" stroke-width="4"/><path d="M93 279 Q101 282 109 279" stroke="#ffffff" stroke-opacity=".7" stroke-width="1.4" fill="none"/>';
      if (o.gem) s += '<circle cx="101" cy="281" r="3" fill="' + o.gem + '" ' + LINE + "/>";
    } else if (o.kind === "woven") {
      o.cols.forEach(function (c, i) { s += '<path d="M90 ' + (275 + i * 2.2) + " Q101 " + (280 + i * 2.2) + " 112 " + (275 + i * 2.2) + '" stroke="' + c + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>'; });
    }
    if (o.charm === "heart") s += heart(102, 285, 3.4, o.charmC || "#ff4fa3", LINE);
    if (o.charm === "star") s += star(102, 285, 4.6, o.charmC || "#ffd23f", LINE);
    return { wrist: '<g transform="translate(300 0) scale(-1 1)">' + s + "</g>" };   /* one wrist only: the other hand has the ring (Nikolay) */
  }
  /* Rings: on the left hand (x 100 y 287) */
  function makeRing(o) {
    var s = '<path d="M94 290 Q100 294 106 290" stroke="' + (o.band || "#ffd23f") + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    if (o.gem === "heart") s += heart(100, 288, 4.6, o.c, LINE);
    else if (o.gem === "star") s += star(100, 287, 6, o.c, LINE);
    else if (o.gem === "flower") s += flower(100, 287, 4.2, o.c, "#ffd23f");
    else if (o.gem === "butterfly") s += butterfly(100, 287, 8, o.c);
    else if (o.gem === "rainbow") s += '<path d="M93 290 A7 7 0 0 1 107 290" stroke="#ff5f6d" stroke-width="2" fill="none"/><path d="M95 290 A5 5 0 0 1 105 290" stroke="#ffd23f" stroke-width="2" fill="none"/><path d="M97 290 A3 3 0 0 1 103 290" stroke="#4ea8ff" stroke-width="2" fill="none"/>';
    else s += '<path d="M100 281 L105 286 L100 292 L95 286 Z" fill="' + o.c + '" ' + LINE + '/><path d="M95 286 L105 286 M100 281 L98 286 L100 292 M100 281 L102 286" stroke="#ffffff" stroke-opacity=".7" stroke-width=".8" fill="none"/>' + sparkle(106, 280, 3, "#ffffff");
    return { ring: s };
  }
  function makeJacket(o) {
    var yb = o.len;
    var s = '<path d="M123 202 Q106 240 101 270" stroke="' + o.c + '" stroke-width="22" stroke-linecap="round" fill="none"/>' +
      '<path d="M91 268 L112 273" stroke="' + o.c2 + '" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M117 193 Q130 188 140 195 L137 ' + yb + " L116 " + yb + ' Z" fill="' + o.c + '" ' + LINE + "/>" +
      '<path d="M140 195 L131 222 L137 232" stroke="' + o.c2 + '" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="114" y="' + (yb - 6) + '" width="25" height="8" rx="4" fill="' + o.c2 + '"/>';
    if (o.star) s += star(127, 230, 6, o.c2);
    return { jacket: both(s) };
  }

  /* ---------- Stages ---------- */
  function floor(c) { return '<ellipse cx="150" cy="420" rx="135" ry="26" fill="' + c + '"/><ellipse cx="150" cy="418" rx="100" ry="16" fill="#fff" opacity=".22"/>'; }
  var STAGES = {
    "stage-studio": function () {
      return '<defs><linearGradient id="sg-studio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b2aa8"/><stop offset="1" stop-color="#ff6fb5"/></linearGradient></defs>' +
        '<rect width="300" height="460" fill="url(#sg-studio)"/>' + floor("#ffd0ea");
    },
    "stage-city": function () {
      var s = '<defs><linearGradient id="sg-city" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16123f"/><stop offset=".7" stop-color="#6b2fb0"/><stop offset="1" stop-color="#ff5c9d"/></linearGradient></defs>' +
        '<rect width="300" height="460" fill="url(#sg-city)"/>';
      var b = [[0, 250, 44], [40, 200, 38], [74, 270, 30], [100, 180, 46], [142, 240, 34], [172, 210, 42], [210, 260, 30], [236, 190, 40], [272, 240, 30]];
      b.forEach(function (r, i) {
        s += '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + (420 - r[1]) + '" fill="#231350"/>';
        for (var y = r[1] + 10; y < 380; y += 22) for (var x = r[0] + 6; x < r[0] + r[2] - 8; x += 12) {
          if ((x + y + i) % 3) s += '<rect x="' + x + '" y="' + y + '" width="6" height="9" fill="' + ((x + y) % 2 ? "#ffd23f" : "#58e6ff") + '" opacity=".85"/>';
        }
      });
      return s + floor("#3a1d7a");
    },
    "stage-moon": function () {
      var s = '<defs><linearGradient id="sg-moon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1440"/><stop offset="1" stop-color="#3b4fd0"/></linearGradient></defs>' +
        '<rect width="300" height="460" fill="url(#sg-moon)"/><circle cx="218" cy="92" r="62" fill="#fff6c9"/><circle cx="200" cy="76" r="10" fill="#f1e2a0"/><circle cx="238" cy="112" r="14" fill="#f1e2a0"/><circle cx="226" cy="62" r="6" fill="#f1e2a0"/>';
      [[30, 40], [70, 90], [40, 160], [110, 40], [20, 250], [280, 200], [262, 290], [60, 310], [150, 20]].forEach(function (p, i) { s += sparkle(p[0], p[1], 5 + (i % 3) * 2, "#fff"); });
      return s + floor("#8fa0ff");
    },
    "stage-rainbow": function () {
      var s = '<rect width="300" height="460" fill="#8fdcff"/>';
      ["#ff5f6d", "#ff9a3d", "#ffd23f", "#5fd66b", "#4ea8ff", "#9b6bff"].forEach(function (c, i) {
        s += '<circle cx="150" cy="330" r="' + (260 - i * 22) + '" fill="none" stroke="' + c + '" stroke-width="22"/>';
      });
      s += '<circle cx="150" cy="330" r="117" fill="#8fdcff"/>';
      s += both('<ellipse cx="40" cy="330" rx="46" ry="26" fill="#fff"/><ellipse cx="70" cy="346" rx="40" ry="22" fill="#fff"/>');
      return s + floor("#fff");
    },
    "stage-spot": function () {
      var s = '<defs><linearGradient id="sg-spot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#150a2e"/><stop offset="1" stop-color="#4a1a7c"/></linearGradient></defs>' +
        '<rect width="300" height="460" fill="url(#sg-spot)"/>' +
        '<polygon points="20,0 60,0 210,420 60,420" fill="#ff4fa3" opacity=".3"/>' +
        '<polygon points="240,0 280,0 240,420 90,420" fill="#3de8c5" opacity=".3"/>' +
        '<polygon points="135,0 165,0 230,420 70,420" fill="#ffd23f" opacity=".25"/>';
      for (var i = 0; i < 9; i++) s += '<circle cx="' + (20 + i * 32.5) + '" cy="14" r="7" fill="' + ["#ff4fa3", "#ffd23f", "#3de8c5"][i % 3] + '"/>';
      return s + floor("#ff9fd0");
    }
  };

  /* ---------- Shop items ----------
     slot   : where the item goes
     price  : BASE coins. 0 = part of the start set. The shop price is base x PRICE_X[slot] (see just before BY_ID).
     draw(d): returns the layers the item paints. d is the doll. */
  var ITEMS = [
    /* Hair styles use the colour of the doll's own hair */
    { id: "hair-bob",   slot: "hair", name: "Bob",        price: 10, draw: function (d) { return HAIR["hair-bob"](d.hair); } },
    { id: "hair-long",  slot: "hair", name: "Long hair",  price: 10, draw: function (d) { return HAIR["hair-long"](d.hair); } },
    { id: "hair-puffs", slot: "hair", name: "Puffs",      price: 10, draw: function (d) { return HAIR["hair-puffs"](d.hair); } },
    { id: "hair-buns",  slot: "hair", name: "Buns",       price: 15, draw: function (d) { return HAIR["hair-buns"](d.hair); } },
    { id: "hair-pony",  slot: "hair", name: "Ponytail",   price: 15, draw: function (d) { return HAIR["hair-pony"](d.hair); } },
    { id: "hair-twin",  slot: "hair", name: "Twin tails", price: 20, draw: function (d) { return HAIR["hair-twin"](d.hair); } },
    { id: "hair-braid1", slot: "hair", name: "One braid",  price: 15, draw: function (d) { return HAIR["hair-braid1"](d.hair); } },
    { id: "hair-braid2", slot: "hair", name: "Two braids", price: 20, draw: function (d) { return HAIR["hair-braid2"](d.hair); } },

    { id: "top-star",  slot: "top", name: "Star tee",    price: 0,  draw: function () { return makeTop({ len: 262, c: "#ffffff", c2: "#ff4fa3", sleeve: "short", decal: "star" }); } },
    { id: "top-crop",  slot: "top", name: "Mint crop",   price: 10, draw: function () { return makeTop({ len: 238, c: "#3de8c5", c2: "#ffffff", stripes: true }); } },
    { id: "top-bolt",  slot: "top", name: "Flash tee",   price: 15, draw: function () { return makeTop({ len: 262, c: "#ffd23f", c2: "#7a4bd6", sleeve: "short", decal: "bolt" }); } },
    { id: "top-hood",  slot: "top", name: "Heart hoodie", price: 20, draw: function () { return makeTop({ len: 268, c: "#b99bff", c2: "#ff4fa3", sleeve: "long", decal: "heart", hood: true }); } },
    { id: "top-gold",  slot: "top", name: "Gold top",    price: 30, draw: function () { return makeTop({ len: 244, c: "#ffc93a", c2: "#fff3b8", stripes: true, decal: "star" }); } },

    { id: "bot-pink",   slot: "bottom", name: "Pink skirt",   price: 0,  draw: function () { return makeSkirt({ len: 52, flare: 14, c: "#ff4fa3", c2: "#ffd23f", pleats: true }); } },
    { id: "bot-shorts", slot: "bottom", name: "Blue shorts",  price: 10, draw: function () { return { bottom: '<path d="M122 252 L178 252 L182 304 L154 304 L150 280 L146 304 L118 304 Z" fill="#4ea8ff" ' + LINE + '/><rect x="121" y="248" width="58" height="10" rx="5" fill="#ffffff" ' + LINE + '/><path d="M118 298 L146 298 M154 298 L182 298" stroke="#fff" stroke-width="3"/>' }; } },
    { id: "bot-check",  slot: "bottom", name: "Purple skirt", price: 15, draw: function () { return makeSkirt({ len: 62, flare: 18, c: "#7a4bd6", c2: "#3de8c5", pleats: true, trim: true }); } },
    { id: "bot-wide",   slot: "bottom", name: "Stage trousers", price: 20, draw: function () { return { bottom: '<path d="M122 252 L178 252 L186 398 L156 398 L150 288 L144 398 L114 398 Z" fill="#1f1836" ' + LINE + '/><path d="M126 262 L120 396 M174 262 L180 396" stroke="#ff4fa3" stroke-width="4"/><rect x="121" y="248" width="58" height="10" rx="5" fill="#ffd23f" ' + LINE + "/>" }; } },
    { id: "bot-tutu",   slot: "bottom", name: "Rainbow tutu", price: 30, draw: function () {
      var s = "", cols = ["#9b6bff", "#4ea8ff", "#5fd66b", "#ffd23f", "#ff9a3d", "#ff5f6d"];
      cols.forEach(function (c, i) { s += '<ellipse cx="150" cy="' + (300 - i * 8) + '" rx="' + (64 - i * 5) + '" ry="' + (16 - i) + '" fill="' + c + '" ' + LINE + "/>"; });
      return { bottom: s + '<rect x="121" y="248" width="58" height="10" rx="5" fill="#ffffff" ' + LINE + "/>" };
    } },

    { id: "dress-star", slot: "dress", name: "Star dress", price: 25, draw: function () { return makeGown({ id: "star", skirt: "aline", c: "#ff5fae", c2: "#ffb3d9", pattern: "stars", pc: "#ffd23f", len: 322, flare: 8, neck: "round", sleeve: "puff", hem: "scallop", trim: "#ffffff", sash: "#ffd23f", gem: "star" }); } },
    { id: "dress-dots", slot: "dress", name: "Polka dots", price: 25, draw: function () { return makeGown({ id: "dots", skirt: "bubble", c: "#ff5f6d", c2: "#ff9a9a", pattern: "dots", pc: "#ffffff", len: 318, flare: 8, neck: "round", sleeve: "cap", sash: "#1f1836", trim: "#ffffff" }); } },
    { id: "dress-sun", slot: "dress", name: "Sunflower dress", price: 30, draw: function () { return makeGown({ id: "sun", skirt: "aline", c: "#ffc93a", c2: "#fff1a6", pattern: "flowers", pc: "#ff9a3d", len: 330, flare: 10, neck: "round", sleeve: "puff", hem: "scallop", trim: "#ffffff", sash: "#5fd66b" }); } },
    { id: "dress-berry", slot: "dress", name: "Strawberry dress", price: 30, draw: function () { return makeGown({ id: "berry", skirt: "aline", c: "#ffadc4", c2: "#ffe3ec", pattern: "berries", len: 326, flare: 8, neck: "round", sleeve: "puff", hem: "lace", trim: "#ffffff", sash: "#ff3d5e" }); } },
    { id: "dress-night", slot: "dress", name: "Night dress", price: 35, draw: function () { return makeGown({ id: "night", skirt: "ball", c: "#241e6b", c2: "#5b4bd1", pattern: "sparkle", pc: "#ffffff", len: 350, flare: 12, neck: "off", hem: "lace", trim: "#58e6ff", sash: "#58e6ff" }); } },
    { id: "dress-ballet", slot: "dress", name: "Ballerina tutu", price: 35, draw: function () { return makeGown({ id: "ballet", skirt: "tutu", c: "#ff8cc4", c2: "#ffc2e0", trim: "#ffe6f2", len: 310, neck: "sweet", sash: "#ffffff", bodice: "#ff9ccc" }); } },
    { id: "dress-rose", slot: "dress", name: "Rose gown", price: 40, draw: function () { return makeGown({ id: "rose", skirt: "ball", c: "#d81b60", c2: "#ff7aa8", pattern: "hearts", pc: "#ffc0d6", len: 380, flare: 22, neck: "sweet", sleeve: "puff", hem: "ruffle", trim: "#ffc93a", sash: "#ffc93a", gem: "heart" }); } },
    { id: "dress-ruffle", slot: "dress", name: "Ruffle party", price: 40, draw: function () { return makeGown({ id: "ruffle", skirt: "tier", c: "#ff8a3d", c2: "#ffd23f", len: 340, flare: 14, neck: "halter", sash: "#ff4fa3", trim: "#ffffff" }); } },
    { id: "dress-butterfly", slot: "dress", name: "Butterfly dress", price: 40, draw: function () { return makeGown({ id: "butterfly", skirt: "ball", c: "#8fdcff", c2: "#e9fbff", pattern: "butterflies", pc: "#ff7ac3", len: 360, flare: 16, neck: "sweet", sleeve: "cap", hem: "scallop", trim: "#ffffff", sash: "#ff7ac3" }); } },
    { id: "dress-rainbow", slot: "dress", name: "Rainbow dress", price: 45, draw: function () { return makeGown({ id: "rainbow", skirt: "aline", c: "#9b6bff", bodice: "#ffffff", pattern: "rainbow", len: 340, flare: 14, neck: "round", sleeve: "puff", hem: "scallop", trim: "#ffffff", sash: "#ffd23f" }); } },
    { id: "dress-kpop", slot: "dress", name: "K-pop stage dress", price: 45, draw: function () { return makeGown({ id: "kpop", skirt: "bubble", c: "#1f1836", c2: "#5a3d9e", pattern: "stars", pc: "#ff4fa3", len: 310, flare: 6, neck: "halter", hem: "ruffle", trim: "#3de8c5", sash: "#ff4fa3", gem: "star" }); } },
    { id: "dress-mermaid", slot: "dress", name: "Mermaid dress", price: 50, draw: function () { return makeGown({ id: "mermaid", skirt: "aline", c: "#23a893", c2: "#8ef0d9", pattern: "scales", pc: "#d7fff6", len: 372, flare: 4, neck: "halter", hem: "ruffle", trim: "#c49bff", sash: "#c49bff" }); } },
    { id: "dress-ice", slot: "dress", name: "Ice princess", price: 55, draw: function () { return makeGown({ id: "ice", skirt: "ball", c: "#6fc8f5", c2: "#e8f8ff", pattern: "snow", pc: "#ffffff", len: 388, flare: 26, neck: "sweet", sleeve: "puff", bodice: "#bfe9ff", hem: "lace", trim: "#ffffff", sash: "#ffffff", gem: "sparkle" }); } },
    { id: "leo-blue", slot: "dress", name: "Blue gymnastics", price: 30, draw: function () { return makeLeo({ id: "blue", c: "#1f5fff", c2: "#7fc4ff", c3: "#1438a8", band: "#5fe1ff" }); } },
    { id: "leo-purple", slot: "dress", name: "Purple gymnastics", price: 30, draw: function () { return makeLeo({ id: "purple", c: "#7a3cff", c2: "#d2b6ff", c3: "#4a1fa8", band: "#ff7ac3" }); } },
    { id: "uni-barnes", slot: "dress", name: "Barnes school uniform", price: 20, draw: function () { return makeSchool({ red: "#c8102e", red2: "#9c0c24", grey: "#3f4148", tights: "#62656d" }); } },

    { id: "top-sailor", slot: "top", name: "Sailor top", price: 20, draw: function () { return makeTop2({ id: "sailor", c: "#f4f6ff", c2: "#ffffff", len: 262, sailor: "#24306e", sleeve: "short", sleeveC: "#ffffff", stripes: null, hem: "#24306e" }); } },
    { id: "top-ruffle", slot: "top", name: "Ruffle blouse", price: 20, draw: function () { return makeTop2({ id: "ruffle", c: "#ff8cc4", c2: "#ffd1e8", len: 252, ruffle: "#ffffff", sleeve: "puff", trim: "#ffffff", peplum: true }); } },
    { id: "top-rainbow", slot: "top", name: "Rainbow tee", price: 25, draw: function () { return makeTop2({ id: "rainbow", c: "#ffffff", len: 262, pattern: "rainbow", sleeve: "short", sleeveC: "#ffffff", trim: "#9b6bff", gem: "heart", gc: "#ffffff" }); } },
    { id: "top-sparkle", slot: "top", name: "Sparkle top", price: 30, draw: function () { return makeTop2({ id: "sparkle", c: "#6a3bd6", c2: "#b38cff", len: 250, pattern: "sparkle", pc: "#ffffff", sleeve: "puff", trim: "#ffd23f", gem: "star" }); } },
    { id: "top-berry", slot: "top", name: "Strawberry tee", price: 15, draw: function () { return makeTop2({ id: "berry", c: "#ffd6e2", c2: "#fff1f5", len: 262, pattern: "berries", sleeve: "short", trim: "#ff3d5e", hem: "#ff3d5e" }); } },
    { id: "top-kpop", slot: "top", name: "K-pop crop top", price: 30, draw: function () { return makeTop2({ id: "kpop", c: "#1f1836", c2: "#3d2a6e", len: 240, sleeve: "long", cuff: "#ff4fa3", trim: "#3de8c5", gem: "star", gc: "#3de8c5", hem: "#ff4fa3" }); } },
    { id: "top-heart", slot: "top", name: "Heart jumper", price: 25, draw: function () { return makeTop2({ id: "heartj", c: "#e0245e", c2: "#ff6f9b", len: 266, pattern: "hearts", pc: "#ffd6e2", sleeve: "long", cuff: "#ffd6e2", hem: "#ffd6e2", trim: "#ffd6e2" }); } },
    { id: "top-dots", slot: "top", name: "Polka dot blouse", price: 15, draw: function () { return makeTop2({ id: "dots", c: "#4ea8ff", c2: "#9fd0ff", len: 256, pattern: "dots", pc: "#ffffff", sleeve: "puff", collar: "#ffffff", trim: "#ffffff" }); } },
    { id: "top-butterfly", slot: "top", name: "Butterfly top", price: 25, draw: function () { return makeTop2({ id: "butterfly", c: "#9be7ff", c2: "#e4f9ff", len: 256, sleeve: "puff", trim: "#ff7ac3", gem: "butterfly", gc: "#ff7ac3", peplum: true }); } },
    { id: "top-stripes", slot: "top", name: "Stripy top", price: 15, draw: function () { return makeTop2({ id: "stripes", c: "#ffffff", len: 262, stripes: "#5a8fe6", sleeve: "short", sleeveC: "#ffffff", trim: "#5a8fe6", gem: "heart", gc: "#ff4fa3" }); } },

    { id: "bot-tartan", slot: "bottom", name: "Tartan skirt", price: 20, draw: function () { return makeSkirt2({ id: "tartan", c: "#c8102e", c2: "#e0405c", len: 312, flare: 6, tartan: "#1d2a5c", pleats: true, band: "#1d2a5c" }); } },
    { id: "bot-denim", slot: "bottom", name: "Denim skirt", price: 15, draw: function () { return makeSkirt2({ id: "denim", c: "#3d6fc4", c2: "#6e98de", len: 300, flare: 2, denim: true, band: "#3d6fc4", buttons: true }); } },
    { id: "bot-tulle", slot: "bottom", name: "Tulle skirt", price: 25, draw: function () { return makeSkirt2({ id: "tulle", kind: "tulle", c: "#ff8cc4", c2: "#ffc2e0", trim: "#ffe6f2", len: 312, flare: 6, band: "#ffffff", bow: "#ff4fa3" }); } },
    { id: "bot-sequin", slot: "bottom", name: "Sequin skirt", price: 30, draw: function () { return makeSkirt2({ id: "sequin", c: "#e0a400", c2: "#ffe27a", len: 304, flare: 4, pattern: "sparkle", pc: "#ffffff", band: "#1f1836" }); } },
    { id: "bot-ruffles", slot: "bottom", name: "Ruffle skirt", price: 25, draw: function () { return makeSkirt2({ id: "ruffles", kind: "tier", c: "#b388ff", c2: "#e1d0ff", len: 320, flare: 8, band: "#ffffff" }); } },
    { id: "bot-stars", slot: "bottom", name: "Star skirt", price: 20, draw: function () { return makeSkirt2({ id: "stars", c: "#24306e", c2: "#4a5bb0", len: 310, flare: 10, pattern: "stars", pc: "#ffd23f", hem: "scallop", trim: "#ffd23f", band: "#ffd23f" }); } },
    { id: "bot-flowers", slot: "bottom", name: "Flower skirt", price: 20, draw: function () { return makeSkirt2({ id: "flowers", c: "#5fd66b", c2: "#c4f5cb", len: 312, flare: 10, pattern: "flowers", pc: "#ff7ac3", hem: "lace", trim: "#ffffff", band: "#ff7ac3", bow: "#ff7ac3" }); } },
    { id: "bot-hearts", slot: "bottom", name: "Heart skirt", price: 20, draw: function () { return makeSkirt2({ id: "hearts", kind: "bubble", c: "#ff4fa3", c2: "#ff9ccc", len: 300, flare: 6, pattern: "hearts", pc: "#ffffff", band: "#ffffff" }); } },
    { id: "bot-shimmer", slot: "bottom", name: "Mermaid skirt", price: 30, draw: function () { return makeSkirt2({ id: "shimmer", c: "#23a893", c2: "#8ef0d9", len: 318, flare: 6, pattern: "scales", pc: "#d7fff6", hem: "scallop", trim: "#c49bff", band: "#c49bff" }); } },

    { id: "wrist-beads", slot: "wrist", name: "Rainbow beads", price: 8, draw: function () { return makeBracelet({ kind: "beads", cols: ["#ff5f6d", "#ff9a3d", "#ffd23f", "#5fd66b", "#4ea8ff", "#9b6bff"] }); } },
    { id: "wrist-friend", slot: "wrist", name: "Friendship bracelet", price: 8, draw: function () { return makeBracelet({ kind: "woven", cols: ["#ff4fa3", "#ffd23f", "#3de8c5"] }); } },
    { id: "wrist-pearl", slot: "wrist", name: "Pearl bracelet", price: 12, draw: function () { return makeBracelet({ kind: "beads", cols: ["#fffaf2", "#ffe9f2"] }); } },
    { id: "wrist-heart", slot: "wrist", name: "Heart charm", price: 12, draw: function () { return makeBracelet({ kind: "bangle", c: "#c0c6e0", charm: "heart", charmC: "#ff4fa3" }); } },
    { id: "wrist-gold", slot: "wrist", name: "Gold bangle", price: 15, draw: function () { return makeBracelet({ kind: "bangle", c: "#ffc93a", gem: "#ff2e63" }); } },
    { id: "wrist-star", slot: "wrist", name: "Star charm", price: 15, draw: function () { return makeBracelet({ kind: "bangle", c: "#ffc93a", charm: "star", charmC: "#ffffff" }); } },

    { id: "ring-heart", slot: "ring", name: "Heart ring", price: 8, draw: function () { return makeRing({ gem: "heart", c: "#ff2e63" }); } },
    { id: "ring-star", slot: "ring", name: "Star ring", price: 8, draw: function () { return makeRing({ gem: "star", c: "#ffd23f", band: "#c0c6e0" }); } },
    { id: "ring-flower", slot: "ring", name: "Flower ring", price: 10, draw: function () { return makeRing({ gem: "flower", c: "#ff7ac3" }); } },
    { id: "ring-rainbow", slot: "ring", name: "Rainbow ring", price: 10, draw: function () { return makeRing({ gem: "rainbow", band: "#c0c6e0" }); } },
    { id: "ring-butterfly", slot: "ring", name: "Butterfly ring", price: 12, draw: function () { return makeRing({ gem: "butterfly", c: "#9b6bff", band: "#c0c6e0" }); } },
    { id: "ring-diamond", slot: "ring", name: "Diamond ring", price: 20, draw: function () { return makeRing({ gem: "diamond", c: "#a9e2ff" }); } },
    { id: "dress-princess", slot: "dress", name: "Princess gown", price: 60, draw: function () { return makeGown({ id: "princess", skirt: "ball", c: "#a77bff", c2: "#f1e4ff", pattern: "sparkle", pc: "#ffffff", len: 392, flare: 30, bulge: 22, neck: "off", hem: "lace", trim: "#ffd23f", sash: "#ffd23f", gem: "sparkle" }); } },

    { id: "shoe-sneak", slot: "shoes", name: "White trainers", price: 0, draw: function () { return makeShoe2({ id: "sneak", c: "#ffffff", top: 390, lace: "#ff4fa3", panel: "#ff4fa3", sole: "#ff4fa3", soleW: 5 }); } },
    { id: "shoe-ballet", slot: "shoes", name: "Ballet flats", price: 15, draw: function () { return makeShoe2({ id: "ballet", kind: "flat", c: "#ffa6cb", c3: "#ffd6e7", bow: "#ff4fa3", sole: "#ff8cbc" }); } },
    { id: "shoe-mary", slot: "shoes", name: "Mary Janes", price: 15, draw: function () { return makeShoe2({ id: "mary", kind: "flat", c: "#d81b60", c3: "#ff6f9b", strap: "#d81b60", c2: "#ffd23f", sole: "#7a1238" }); } },
    { id: "shoe-school", slot: "shoes", name: "School shoes", price: 10, draw: function () { return makeShoe2({ id: "school", kind: "flat", c: "#1d1b22", c3: "#4a4752", strap: "#1d1b22", c2: "#c9c9d6", sole: "#0d0c10" }); } },
    { id: "shoe-jelly", slot: "shoes", name: "Jelly sandals", price: 15, draw: function () { return makeShoe2({ id: "jelly", kind: "flat", c: "#7fe0ff", c3: "#d4f7ff", strap: "#4cc3e6", c2: "#ffffff", sole: "#3fb8e0", heartC: "#ff7ac3" }); } },
    { id: "shoe-pink", slot: "shoes", name: "Pink boots", price: 15, draw: function () { return makeShoe2({ id: "pink", c: "#ff4fa3", c3: "#ff9ccc", top: 362, heartC: "#ffffff", sole: "#ffffff" }); } },
    { id: "shoe-plat", slot: "shoes", name: "Platforms", price: 20, draw: function () { return makeShoe2({ id: "plat", c: "#1f1836", c3: "#4a3d7a", top: 380, lace: "#3de8c5", sole: "#3de8c5", soleW: 9 }); } },
    { id: "shoe-rain", slot: "shoes", name: "Rain boots", price: 20, draw: function () { return makeShoe2({ id: "rain", c: "#ffc400", c3: "#fff1a6", top: 366, dots: "#ffffff", sole: "#e09a00" }); } },
    { id: "shoe-bright", slot: "shoes", name: "Colour trainers", price: 25, draw: function () { return makeShoe2({ id: "bright", c: "#ffffff", top: 390, lace: "#4ea8ff", panel: "#5fd66b", sole: "#9b6bff", soleW: 5, star: "#ffd23f" }); } },
    { id: "shoe-gold", slot: "shoes", name: "Gold boots", price: 30, draw: function () { return makeShoe2({ id: "gold", c: "#ffb300", c3: "#fff0a0", top: 346, star: "#ffffff", sparkles: true, sole: "#fff3b8" }); } },
    { id: "shoe-party", slot: "shoes", name: "Party shoes", price: 30, draw: function () { return makeShoe2({ id: "party", kind: "flat", heel: true, c: "#a77bff", c3: "#e6d6ff", sparkles: true, bow: "#ffd23f", heelC: "#ffd23f", sole: "#7a4bd6" }); } },
    { id: "shoe-fluffy", slot: "shoes", name: "Fluffy snow boots", price: 30, draw: function () { return makeShoe2({ id: "fluffy", c: "#8fdcff", c3: "#d7f6ff", top: 368, fur: "#ffffff", dots: "#ffffff", sole: "#5aa8d6" }); } },
    { id: "shoe-cowgirl", slot: "shoes", name: "Cowgirl boots", price: 35, draw: function () { return makeShoe2({ id: "cowgirl", c: "#ff7ac3", c3: "#ffb3d9", top: 352, star: "#ffd23f", heel: true, heelC: "#a8326e", sole: "#a8326e" }); } },
    { id: "shoe-skates", slot: "shoes", name: "Roller skates", price: 40, draw: function () { return makeShoe2({ id: "skates", c: "#ffffff", top: 372, lace: "#ff4fa3", wheels: "#ff4fa3", sole: "#ff4fa3", star: "#ffd23f" }); } },
    { id: "shoe-crystal", slot: "shoes", name: "Crystal shoes", price: 45, draw: function () { return makeShoe2({ id: "crystal", kind: "flat", heel: true, c: "#a9e2ff", c3: "#ffffff", sparkles: true, heelC: "#d4f2ff", sole: "#7fc8ff" }); } },

    { id: "jak-denim",  slot: "jacket", name: "Blue jacket",  price: 15, draw: function () { return makeJacket({ len: 262, c: "#5a8fe6", c2: "#dbe9ff" }); } },
    { id: "jak-bomber", slot: "jacket", name: "Pink bomber",  price: 20, draw: function () { return makeJacket({ len: 256, c: "#ff7ac3", c2: "#7a4bd6", star: true }); } },
    { id: "jak-gold",   slot: "jacket", name: "Stage jacket", price: 35, draw: function () { return makeJacket({ len: 240, c: "#ffc93a", c2: "#1f1836", star: true }); } },
    { id: "jak-cape",   slot: "jacket", name: "Star cape",    price: 40, draw: function () {
      return {
        cape: '<path d="M118 196 Q70 300 60 396 Q150 430 240 396 Q230 300 182 196 Z" fill="#7a4bd6" ' + LINE + "/>" + star(92, 350, 9, "#ffd23f") + star(208, 350, 9, "#ffd23f") + star(80, 380, 6, "#ffd23f") + star(220, 380, 6, "#ffd23f"),
        jacket: '<path d="M118 192 Q150 214 182 192 L176 204 Q150 226 124 204 Z" fill="#9b6bff" ' + LINE + "/>" + star(150, 212, 8, "#ffd23f", LINE)
      };
    } },

    { id: "ear-star", slot: "ears", name: "Star earrings", price: 5,  draw: function () { return { ears: both('<path d="M88 132 L88 138" stroke="#ffc93a" stroke-width="2"/>' + star(88, 145, 7.5, "#ffd23f", LINE)) }; } },
    { id: "ear-hoop", slot: "ears", name: "Hoops",         price: 8,  draw: function () { return { ears: both('<circle cx="87" cy="142" r="9" fill="none" stroke="#ffc93a" stroke-width="3.5"/>') }; } },
    { id: "neck-heart", slot: "neck", name: "Heart necklace", price: 10, draw: function () { return { neck: '<path d="M135 190 Q150 208 165 190" stroke="#ffc93a" stroke-width="2.5" fill="none"/>' + heart(150, 207, 6, "#ff2e63", LINE) }; } },
    { id: "neck-star",  slot: "neck", name: "Star choker",    price: 12, draw: function () { return { neck: '<path d="M141 184 Q150 190 159 184" stroke="#1f1836" stroke-width="6" fill="none" stroke-linecap="round"/>' + star(150, 189, 6, "#3de8c5", LINE) }; } },
    { id: "head-bow",   slot: "headAcc", name: "Big bow",     price: 10, draw: function () { return { headAcc: '<path d="M186 62 L160 46 L162 78 Z M186 62 L212 46 L210 78 Z" fill="#ff2e63" ' + LINE + '/><circle cx="186" cy="62" r="7" fill="#ff7a9c" ' + LINE + "/>" }; } },
    { id: "head-cat",   slot: "headAcc", name: "Cat ears",    price: 15, draw: function () { return { headAcc: '<path d="M96 88 Q150 36 204 88" stroke="#1f1836" stroke-width="6" fill="none" stroke-linecap="round"/>' + both('<path d="M102 74 L100 36 L132 54 Z" fill="#1f1836" ' + LINE + '/><path d="M108 66 L107 46 L123 56 Z" fill="#ff7ac3"/>') }; } },
    { id: "head-phones", slot: "headAcc", name: "Headphones", price: 25, draw: function () { return { headAcc: '<path d="M88 118 Q84 38 150 38 Q216 38 212 118" stroke="#3de8c5" stroke-width="8" fill="none" stroke-linecap="round"/>' + both('<rect x="74" y="104" width="22" height="40" rx="11" fill="#ff4fa3" ' + LINE + "/>" + star(85, 124, 5, "#fff")) }; } },
    { id: "head-tiara", slot: "headAcc", name: "Tiara",       price: 30, draw: function () { return { headAcc: '<path d="M118 66 L124 44 L136 58 L150 34 L164 58 L176 44 L182 66 Q150 58 118 66 Z" fill="#ffd23f" ' + LINE + '/><circle cx="150" cy="50" r="5" fill="#ff2e63"/><circle cx="127" cy="54" r="3" fill="#58e6ff"/><circle cx="173" cy="54" r="3" fill="#58e6ff"/>' }; } },

    { id: "hand-mic",   slot: "hand", name: "Microphone",  price: 10, draw: function () { return { hand: '<g transform="translate(200 287) rotate(18)"><rect x="-5" y="-38" width="10" height="46" rx="4" fill="#2a2440" ' + LINE + '/><circle cx="0" cy="-46" r="12" fill="#d9dcf0" ' + LINE + '/><path d="M-10 -46 L10 -46 M-7 -52 L7 -52 M-7 -40 L7 -40" stroke="#8d92b3" stroke-width="2"/><rect x="-6" y="-34" width="12" height="5" fill="#ff4fa3"/></g>' }; } },
    { id: "hand-wand",  slot: "hand", name: "Light stick", price: 15, draw: function () { return { hand: '<g transform="translate(200 287) rotate(22)"><rect x="-4" y="-56" width="8" height="64" rx="4" fill="#ffffff" ' + LINE + '/><circle cx="0" cy="-70" r="24" fill="#ffd23f" opacity=".35"/>' + star(0, -70, 17, "#ffd23f", LINE) + "</g>" }; } },
    { id: "hand-fan",   slot: "hand", name: "Fan",         price: 15, draw: function () {
      var s = '<g transform="translate(200 287) rotate(20)">';
      ["#ff4fa3", "#ff7ac3", "#ffd23f", "#3de8c5", "#58e6ff"].forEach(function (c, i) { s += '<path d="M0 0 L-7 -60 A60 60 0 0 1 7 -60 Z" fill="' + c + '" ' + LINE + ' transform="rotate(' + (-56 + i * 28) + ')"/>'; });
      return { hand: s + '<circle r="5" fill="#2a2440"/></g>' };
    } },
    { id: "hand-sword", slot: "hand", name: "Glow sword",  price: 35, draw: function () { return { hand: '<g transform="translate(200 287) rotate(24)"><rect x="-10" y="-176" width="20" height="150" rx="10" fill="#58e6ff" opacity=".35"/><rect x="-4.5" y="-172" width="9" height="146" rx="4.5" fill="#eaffff" stroke="#58e6ff" stroke-width="2"/><rect x="-15" y="-30" width="30" height="8" rx="4" fill="#ffc93a" ' + LINE + '/><rect x="-5" y="-24" width="10" height="32" rx="4" fill="#7a4bd6" ' + LINE + "/></g>" }; } },

    { id: "stage-studio",  slot: "stage", name: "Pink studio",   price: 0,  draw: function () { return { stage: STAGES["stage-studio"]() }; } },
    { id: "stage-city",    slot: "stage", name: "City lights",   price: 20, draw: function () { return { stage: STAGES["stage-city"]() }; } },
    { id: "stage-moon",    slot: "stage", name: "Moon stage",    price: 25, draw: function () { return { stage: STAGES["stage-moon"]() }; } },
    { id: "stage-rainbow", slot: "stage", name: "Rainbow",       price: 30, draw: function () { return { stage: STAGES["stage-rainbow"]() }; } },
    { id: "stage-spot",    slot: "stage", name: "Big show",      price: 40, draw: function () { return { stage: STAGES["stage-spot"]() }; } }
  ];

  /* ---------- Colours (hair, eyes, lips, glow) ----------
     col: the colour. col null = the doll's own colour. free: no coins needed. */
  function hg(id, stops) {
    return '<linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="0" y1="50" x2="0" y2="270">' +
      stops.map(function (c, i) { return '<stop offset="' + (i / (stops.length - 1)).toFixed(2) + '" stop-color="' + c + '"/>'; }).join("") + "</linearGradient>";
  }
  var COLOURS = [
    ["hairColor", "hc-own", "My colour", 0, null, true],
    ["hairColor", "hc-black", "Black", 0, "#2b2140", true],
    ["hairColor", "hc-brown", "Brown", 0, "#5a2a1c", true],
    ["hairColor", "hc-blonde", "Blonde", 0, "#f2c14e", true],
    ["hairColor", "hc-ginger", "Ginger", 0, "#c8553d", true],
    ["hairColor", "hc-pink", "Pink", 5, "#ff7ac3"],
    ["hairColor", "hc-blue", "Blue", 5, "#4ea8ff"],
    ["hairColor", "hc-purple", "Purple", 5, "#9b6bff"],
    ["hairColor", "hc-mint", "Mint", 5, "#3de8c5"],
    ["hairColor", "hc-silver", "Silver", 8, "#d9dcf0"],
    ["hairColor", "hc-red", "Red", 8, "#e0245e"],
    ["hairColor", "hc-candy", "Candy", 15, "url(#hg-candy)", false, hg("hg-candy", ["#ff7ac3", "#ffb3e0", "#3de8c5"])],
    ["hairColor", "hc-sunset", "Sunset", 15, "url(#hg-sunset)", false, hg("hg-sunset", ["#ffd23f", "#ff8a3d", "#ff4fa3"])],
    ["hairColor", "hc-galaxy", "Galaxy", 20, "url(#hg-galaxy)", false, hg("hg-galaxy", ["#2a2470", "#7a4bd6", "#58e6ff"])],
    ["hairColor", "hc-rainbow", "Rainbow", 25, "url(#hg-rainbow)", false, hg("hg-rainbow", ["#ff5f6d", "#ff9a3d", "#ffd23f", "#5fd66b", "#4ea8ff", "#9b6bff"])],

    ["eyeColor", "ec-own", "My colour", 0, null, true],
    ["eyeColor", "ec-brown", "Brown", 0, "#7a3d12", true],
    ["eyeColor", "ec-blue", "Blue", 0, "#2f7fd8", true],
    ["eyeColor", "ec-green", "Green", 0, "#2e9c5a", true],
    ["eyeColor", "ec-grey", "Grey", 0, "#7d8aa3", true],
    ["eyeColor", "ec-purple", "Purple", 5, "#9b4bff"],
    ["eyeColor", "ec-pink", "Pink", 5, "#ff4fa3"],
    ["eyeColor", "ec-teal", "Teal", 5, "#11b8b0"],
    ["eyeColor", "ec-gold", "Gold", 8, "#e0a31c"],
    ["eyeColor", "ec-red", "Ruby", 8, "#d81b4a"],

    ["lipColor", "lc-own", "My colour", 0, null, true],
    ["lipColor", "lc-pink", "Pink", 0, "#ff6fa0", true],
    ["lipColor", "lc-peach", "Peach", 0, "#ff9b7a", true],
    ["lipColor", "lc-berry", "Berry", 4, "#a0144f"],
    ["lipColor", "lc-coral", "Coral", 4, "#ff5c4d"],
    ["lipColor", "lc-purple", "Purple", 5, "#8e3fd6"],

    ["glowColor", "gc-own", "My colour", 0, null, true],
    ["glowColor", "gc-pink", "Pink", 5, "#ff5fb4"],
    ["glowColor", "gc-blue", "Blue", 5, "#58e6ff"],
    ["glowColor", "gc-gold", "Gold", 5, "#ffd23f"],
    ["glowColor", "gc-mint", "Mint", 5, "#3de8c5"],
    ["glowColor", "gc-purple", "Purple", 5, "#b18bff"],
    ["glowColor", "gc-red", "Red", 8, "#ff3b5c"]
  ];
  COLOURS.forEach(function (c) {
    ITEMS.push({ id: c[1], slot: c[0], name: c[2], price: c[3], col: c[4], free: !!c[5], defs: c[6] || "", draw: function () { return {}; } });
  });

  /* ---------- More stages ---------- */
  function flower(cx, cy, r, c, mid) {
    var s = "";
    for (var k = 0; k < 5; k++) {
      var a = -Math.PI / 2 + k * Math.PI * 2 / 5;
      s += '<circle cx="' + (cx + Math.cos(a) * r * 0.9).toFixed(1) + '" cy="' + (cy + Math.sin(a) * r * 0.9).toFixed(1) + '" r="' + (r * 0.68).toFixed(1) + '" fill="' + c + '"/>';
    }
    return s + '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.5).toFixed(1) + '" fill="' + (mid || "#ffd23f") + '"/>';
  }
  function grad(id, a, b) { return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient></defs><rect width="300" height="460" fill="url(#' + id + ')"/>'; }
  var MORE_STAGES = [
    ["stage-beach", "Sunset beach", 20, function () {
      var s = grad("sg-beach", "#ff7eb3", "#ffc36b") + '<circle cx="150" cy="292" r="74" fill="#ffe27a"/>' +
        '<rect y="300" width="300" height="100" fill="#3fa9f5"/>';
      for (var y = 314; y < 392; y += 16) s += '<path d="M0 ' + y + " Q25 " + (y - 6) + " 50 " + y + " T100 " + y + " T150 " + y + " T200 " + y + " T250 " + y + " T300 " + y + '" stroke="#fff" stroke-opacity=".45" stroke-width="3" fill="none"/>';
      s += '<path d="M248 300 Q252 236 262 196" stroke="#8a5a36" stroke-width="7" fill="none" stroke-linecap="round"/>';
      [-60, -20, 20, 60, 100].forEach(function (a) { s += '<ellipse cx="262" cy="196" rx="34" ry="9" fill="#2e9c5a" transform="rotate(' + a + ' 262 196) translate(26 0)"/>'; });
      return s + floor("#ffd9a0");
    }],
    ["stage-candy", "Candy land", 25, function () {
      var s = grad("sg-candy", "#ffd6f0", "#d9c8ff");
      [[44, 250, "#ff4fa3"], [256, 230, "#3de8c5"], [32, 120, "#ffd23f"], [270, 110, "#9b6bff"]].forEach(function (p) {
        s += '<rect x="' + (p[0] - 3) + '" y="' + p[1] + '" width="6" height="' + (412 - p[1]) + '" rx="3" fill="#fff" ' + LINE + "/>" +
          '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="26" fill="#fff" ' + LINE + "/>" +
          '<path d="M' + p[0] + " " + p[1] + " m-18 0 a18 18 0 0 1 36 0 a14 14 0 0 1 -28 0 a10 10 0 0 1 20 0 a6 6 0 0 1 -12 0" + '" stroke="' + p[2] + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
      });
      [[90, 60], [210, 40], [150, 160]].forEach(function (p) { s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="34" ry="14" fill="#fff" opacity=".8"/>'; });
      s += '<ellipse cx="150" cy="420" rx="135" ry="26" fill="#ff9fd0"/>';
      for (var i = 0; i < 9; i++) s += '<path d="M' + (30 + i * 30) + " 398 L" + (44 + i * 30) + ' 444" stroke="#fff" stroke-width="7" opacity=".7"/>';
      return s;
    }],
    ["stage-snow", "Snow sparkle", 25, function () {
      var s = grad("sg-snow", "#6fb8ff", "#e6f4ff") +
        '<ellipse cx="40" cy="380" rx="140" ry="70" fill="#fff"/><ellipse cx="270" cy="370" rx="130" ry="64" fill="#f2f8ff"/>';
      [[30, 40], [90, 90], [60, 190], [140, 30], [250, 60], [280, 160], [230, 250], [20, 280], [180, 120]].forEach(function (p, i) { s += sparkle(p[0], p[1], 6 + (i % 3) * 2, "#fff"); });
      s += '<path d="M232 330 L262 250 L292 330 Z" fill="#2e9c5a"/><path d="M240 300 L262 230 L284 300 Z" fill="#37b36a"/>' + star(262, 228, 9, "#ffd23f");
      return s + floor("#ffffff");
    }],
    ["stage-sea", "In my aquarium", 30, function () {
      var s = grad("sg-sea", "#1a4fb0", "#3fd0e8");
      [[30, 400, 120, "#2ec27e"], [60, 400, 90, "#5fd66b"], [250, 400, 130, "#2ec27e"], [276, 400, 80, "#5fd66b"]].forEach(function (w) {
        s += '<path d="M' + w[0] + " " + w[1] + " q-14 -" + (w[2] / 4) + " 0 -" + (w[2] / 2) + " q14 -" + (w[2] / 4) + " 0 -" + (w[2] / 2) + '" stroke="' + w[3] + '" stroke-width="9" fill="none" stroke-linecap="round"/>';
      });
      [[40, 120, 8], [52, 90, 5], [262, 140, 10], [250, 100, 6], [240, 70, 4], [120, 50, 6], [190, 30, 4]].forEach(function (b) { s += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2.5"/>'; });
      s += '<g transform="translate(232 230)"><ellipse rx="22" ry="12" fill="#ffd23f"/><path d="M18 0 L34 -12 L34 12 Z" fill="#ffd23f"/><circle cx="-10" cy="-3" r="3" fill="#2a1a3a"/></g>';
      return s + floor("#ffe2a8");
    }],
    ["stage-garden", "Flower garden", 20, function () {
      var s = grad("sg-garden", "#9fe3ff", "#e8fbff") + '<circle cx="250" cy="60" r="30" fill="#ffe27a"/>' +
        '<ellipse cx="60" cy="400" rx="150" ry="90" fill="#7ed957"/><ellipse cx="250" cy="410" rx="140" ry="80" fill="#5fc94a"/>';
      [[24, 340, "#ff4fa3"], [58, 368, "#fff"], [96, 336, "#9b6bff"], [214, 344, "#ffd23f"], [250, 370, "#ff7ac3"], [282, 338, "#fff"], [30, 396, "#ffd23f"], [270, 398, "#9b6bff"]].forEach(function (f) {
        s += '<path d="M' + f[0] + " " + f[1] + " L" + f[0] + ' 420" stroke="#2e9c5a" stroke-width="3"/>' + flower(f[0], f[1], 10, f[2]);
      });
      return s + floor("#a8e88a");
    }],
    ["stage-space", "Space trip", 35, function () {
      var s = grad("sg-space", "#0b0630", "#3a1a8a");
      [[20, 30], [60, 120], [100, 60], [180, 20], [240, 90], [280, 40], [30, 220], [270, 250], [140, 140], [210, 180]].forEach(function (p, i) { s += sparkle(p[0], p[1], 3 + (i % 3) * 2, "#fff"); });
      s += '<circle cx="232" cy="150" r="34" fill="#ff8a3d"/><ellipse cx="232" cy="150" rx="58" ry="12" fill="none" stroke="#ffd23f" stroke-width="5" transform="rotate(-18 232 150)"/>' +
        '<circle cx="56" cy="290" r="20" fill="#3de8c5"/><circle cx="50" cy="284" r="5" fill="#2ab39a"/><circle cx="64" cy="296" r="4" fill="#2ab39a"/>';
      return s + floor("#7a5cff");
    }],
    ["stage-disco", "Disco party", 40, function () {
      var s = grad("sg-disco", "#1a0b33", "#4a1a7c");
      ["#ff4fa3", "#3de8c5", "#ffd23f", "#58e6ff"].forEach(function (c, i) {
        s += '<polygon points="150,70 ' + (i * 80 - 40) + ",420 " + (i * 80 + 10) + ',420" fill="' + c + '" opacity=".25"/>';
      });
      s += '<line x1="150" y1="0" x2="150" y2="34" stroke="#ccc" stroke-width="2"/><circle cx="150" cy="70" r="36" fill="#cfd3e8"/>';
      for (var y = 42; y < 100; y += 9) for (var x = 118; x < 184; x += 9) {
        if ((x - 150) * (x - 150) + (y - 70) * (y - 70) < 1150) s += '<rect x="' + x + '" y="' + y + '" width="7" height="7" fill="' + ((x + y) % 3 ? "#ffffff" : "#9aa0c8") + '"/>';
      }
      s += sparkle(120, 50, 7, "#fff") + sparkle(186, 92, 6, "#fff");
      var cols = ["#ff4fa3", "#3de8c5", "#ffd23f", "#9b6bff"];
      for (var i = 0; i < 10; i++) for (var j = 0; j < 2; j++) s += '<rect x="' + (i * 30) + '" y="' + (402 + j * 29) + '" width="30" height="29" fill="' + cols[(i + j * 2) % 4] + '" opacity=".75"/>';
      return s;
    }]
  ];
  /* Travel stages (2026-12-20, Nikolay): drawn backdrops in stagepics.js (STAGE_PICS), with a soft floor under the star */
  [["stage-london", "London", 35], ["stage-srilanka", "Sri Lanka", 35], ["stage-safari", "African safari", 40],
   ["stage-greece", "Greek sea", 35], ["stage-ski", "Ski Bulgaria", 40], ["stage-lithuania", "Lithuania garden", 35]].forEach(function (t) {
    MORE_STAGES.push([t[0], t[1], t[2], function () {
      return '<rect width="300" height="460" fill="#8fd3ff"/>';  /* replaced by the drawn backdrop below */
    }]);
  });
  /* Anna's asks (2026-12-21): a library, and a fairy world that Nikolay named "Winx World" (the picture is our own fairy land, no show characters) */
  [["stage-library", "Library", 35], ["stage-fairy", "Winx World", 40]].forEach(function (t) {
    MORE_STAGES.push([t[0], t[1], t[2], function () { return '<rect width="300" height="460" fill="#c9a2ff"/>'; }]);
  });
  MORE_STAGES.forEach(function (m) { ITEMS.push({ id: m[0], slot: "stage", name: m[1], price: m[2], draw: function () { return { stage: m[3]() }; } }); });

  /* ---------- More accessories ---------- */
  var BEAD = function (cx, cy, r, c) { return '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + r + '" fill="' + c + '" ' + LINE + "/>"; };
  var MORE = [
    { id: "head-flowers", slot: "headAcc", name: "Flower crown", price: 15, draw: function () {
      var s = '<path d="M98 94 Q150 40 202 94" stroke="#2e9c5a" stroke-width="5" fill="none" stroke-linecap="round"/>';
      [[104, 86, "#ff7ac3"], [122, 68, "#ffffff"], [150, 60, "#ff4fa3"], [178, 68, "#ffffff"], [196, 86, "#b18bff"]].forEach(function (f) { s += flower(f[0], f[1], 10, f[2]); });
      return { headAcc: s };
    } },
    { id: "head-bunny", slot: "headAcc", name: "Bunny ears", price: 15, draw: function () {
      return { headAcc: '<path d="M96 88 Q150 36 204 88" stroke="#ffffff" stroke-width="6" fill="none" stroke-linecap="round"/>' +
        both('<ellipse cx="124" cy="30" rx="13" ry="34" fill="#ffffff" ' + LINE + ' transform="rotate(-12 124 30)"/><ellipse cx="124" cy="32" rx="6" ry="24" fill="#ffb0d0" transform="rotate(-12 124 32)"/>') };
    } },
    { id: "head-starclip", slot: "headAcc", name: "Star clips", price: 8, draw: function () { return { headAcc: star(112, 84, 9, "#ffd23f", LINE) + star(126, 70, 8, "#ff4fa3", LINE) + star(142, 62, 6, "#3de8c5", LINE) }; } },
    { id: "head-heartclip", slot: "headAcc", name: "Heart clips", price: 8, draw: function () { return { headAcc: heart(188, 76, 8, "#ff2e63", LINE) + heart(202, 92, 7, "#ff7ac3", LINE) }; } },
    { id: "head-crown", slot: "headAcc", name: "Big crown", price: 40, draw: function () {
      return { headAcc: '<path d="M112 74 L104 30 L128 52 L150 20 L172 52 L196 30 L188 74 Q150 64 112 74 Z" fill="#ffc93a" ' + LINE + "/>" +
        '<path d="M112 74 Q150 64 188 74" stroke="#e0a31c" stroke-width="6" fill="none"/>' +
        '<circle cx="150" cy="46" r="7" fill="#ff2e63" ' + LINE + '/><circle cx="127" cy="60" r="4.5" fill="#58e6ff"/><circle cx="173" cy="60" r="4.5" fill="#58e6ff"/>' +
        '<circle cx="104" cy="30" r="4" fill="#fff3b8"/><circle cx="196" cy="30" r="4" fill="#fff3b8"/><circle cx="150" cy="20" r="4" fill="#fff3b8"/>' };
    } },

    { id: "glass-heart", slot: "glasses", name: "Heart glasses", price: 12, draw: function () {
      var lens = 'stroke="#d81b72" stroke-width="3.5" fill-opacity=".45"';
      return { glasses: heart(128, 131, 13, "#ff4fa3", lens) + heart(172, 131, 13, "#ff4fa3", lens) +
        '<path d="M142 124 Q150 118 158 124" stroke="#d81b72" stroke-width="3.5" fill="none"/>' + both('<path d="M108 122 L91 118" stroke="#d81b72" stroke-width="3.5" stroke-linecap="round"/>') };
    } },
    { id: "glass-star", slot: "glasses", name: "Star glasses", price: 15, draw: function () {
      var lens = 'stroke="#e0a31c" stroke-width="3.5" fill-opacity=".45" stroke-linejoin="round"';
      return { glasses: star(128, 129, 21, "#ffd23f", lens) + star(172, 129, 21, "#ffd23f", lens) +
        '<path d="M144 124 Q150 119 156 124" stroke="#e0a31c" stroke-width="3.5" fill="none"/>' + both('<path d="M108 124 L91 118" stroke="#e0a31c" stroke-width="3.5" stroke-linecap="round"/>') };
    } },
    { id: "glass-shades", slot: "glasses", name: "Cool shades", price: 10, draw: function () {
      return { glasses: both('<circle cx="128" cy="129" r="16" fill="#2a2440" fill-opacity=".88" stroke="#ffc93a" stroke-width="3"/><path d="M119 121 L126 117" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M112 124 L91 118" stroke="#ffc93a" stroke-width="3" stroke-linecap="round"/>') +
        '<path d="M144 125 Q150 120 156 125" stroke="#ffc93a" stroke-width="3" fill="none"/>' };
    } },

    { id: "face-stars", slot: "sticker", name: "Star cheeks", price: 5, draw: function () { return { face: star(108, 150, 7, "#ffd23f", LINE) + star(192, 150, 7, "#ffd23f", LINE) }; } },
    { id: "face-hearts", slot: "sticker", name: "Heart cheeks", price: 5, draw: function () { return { face: heart(109, 150, 5, "#ff4fa3", LINE) + heart(191, 150, 5, "#ff4fa3", LINE) }; } },
    { id: "face-gems", slot: "sticker", name: "Face gems", price: 10, draw: function () {
      return { face: both('<circle cx="114" cy="148" r="2.6" fill="#58e6ff"/><circle cx="120" cy="151" r="2" fill="#ff7ac3"/><circle cx="108" cy="152" r="2" fill="#ffd23f"/>') + sparkle(196, 112, 5, "#fff") + sparkle(104, 112, 4, "#fff") };
    } },

    { id: "ear-heart", slot: "ears", name: "Heart earrings", price: 6, draw: function () { return { ears: both('<path d="M88 132 L88 140" stroke="#ffc93a" stroke-width="2"/>' + heart(88, 147, 6, "#ff4fa3", LINE)) }; } },
    { id: "ear-pearl", slot: "ears", name: "Pearl drops", price: 8, draw: function () { return { ears: both('<path d="M88 132 L88 140" stroke="#ffc93a" stroke-width="2"/><circle cx="88" cy="145" r="5.5" fill="#fffaf0" ' + LINE + '/><circle cx="86.5" cy="143.5" r="1.6" fill="#fff"/>') }; } },
    { id: "ear-moon", slot: "ears", name: "Moon earrings", price: 10, draw: function () { return { ears: both('<path d="M88 132 L88 138" stroke="#ffc93a" stroke-width="2"/><path d="M84 139 A9 9 0 1 0 95 152 A7 7 0 1 1 84 139 Z" fill="#ffd23f" ' + LINE + "/>") }; } },

    { id: "neck-pearl", slot: "neck", name: "Pearl necklace", price: 12, draw: function () {
      var s = "";
      for (var i = 0; i <= 8; i++) { var t = i / 8, x = (1 - t) * (1 - t) * 134 + 2 * t * (1 - t) * 150 + t * t * 166, y = (1 - t) * (1 - t) * 188 + 2 * t * (1 - t) * 212 + t * t * 188; s += BEAD(x, y, 3.4, "#fffaf0"); }
      return { neck: s };
    } },
    { id: "neck-moon", slot: "neck", name: "Moon locket", price: 15, draw: function () { return { neck: '<path d="M135 190 Q150 206 165 190" stroke="#c0c6e0" stroke-width="2.5" fill="none"/><path d="M146 200 A9 9 0 1 0 157 213 A7 7 0 1 1 146 200 Z" fill="#ffd23f" ' + LINE + "/>" }; } },
    { id: "neck-note", slot: "neck", name: "Music note", price: 10, draw: function () { return { neck: '<path d="M135 190 Q150 204 165 190" stroke="#1f1836" stroke-width="2.5" fill="none"/><ellipse cx="147" cy="214" rx="5.5" ry="4.2" fill="#ff4fa3" ' + LINE + '/><path d="M152 213 L152 198 L158 201" stroke="#ff4fa3" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' }; } },

    { id: "hand-balloon", slot: "hand", name: "Heart balloon", price: 10, draw: function () { return { hand: '<g transform="translate(200 287)"><path d="M0 0 Q-10 -50 8 -100" stroke="#3b1a5c" stroke-width="1.6" fill="none"/>' + heart(10, -128, 22, "#ff2e63", LINE) + '<ellipse cx="0" cy="-134" rx="5" ry="8" fill="#fff" opacity=".5"/></g>' }; } },
    { id: "hand-icecream", slot: "hand", name: "Ice cream", price: 10, draw: function () { return { hand: '<g transform="translate(202 284) rotate(10)"><path d="M-11 -12 L11 -12 L0 18 Z" fill="#e0a35a" ' + LINE + '/><path d="M-6 -6 L4 8 M6 -6 L-4 8" stroke="#b97a3a" stroke-width="1.5"/><circle cx="0" cy="-22" r="12" fill="#ffb0d0" ' + LINE + '/><circle cx="0" cy="-38" r="10" fill="#9ff0d8" ' + LINE + '/><circle cx="3" cy="-50" r="4" fill="#e0245e"/></g>' }; } },
    { id: "hand-flowers", slot: "hand", name: "Flowers", price: 15, draw: function () {
      return { hand: '<g transform="translate(200 287) rotate(12)"><path d="M0 8 L-14 -40 M0 8 L0 -50 M0 8 L14 -40" stroke="#2e9c5a" stroke-width="3"/>' +
        flower(-14, -44, 10, "#ff7ac3") + flower(14, -44, 10, "#b18bff") + flower(0, -56, 11, "#ff4fa3") +
        '<path d="M-12 -14 L12 -14 L4 14 L-4 14 Z" fill="#fff3b8" ' + LINE + "/></g>" };
    } }
  ];
  MORE.forEach(function (it) { ITEMS.push(it); });

  /* ---------- Pets ----------
     A pet stands on the floor at the left of the doll. The game opens the pet after 10 lessons. */
  function petFace(o) {
    var eye = o.panda
      ? '<ellipse cx="-10" cy="-49" rx="7.5" ry="9" fill="#2a2440" transform="rotate(-18 -10 -49)"/><circle cx="-10" cy="-49" r="3.6" fill="#fff"/><circle cx="-9.5" cy="-48.5" r="2" fill="#1b1026"/>'
      : '<ellipse cx="-9" cy="-50" rx="4.2" ry="5.2" fill="#2a1a3a"/><circle cx="-10.4" cy="-52" r="1.7" fill="#fff"/>';
    var mirror = function (s) { return s + '<g transform="scale(-1 1)">' + s + "</g>"; };
    return mirror(eye + '<ellipse cx="-16" cy="-41" rx="4.5" ry="2.6" fill="#ff6fa0" opacity=".55"/>') +
      (o.beak ? '<path d="M-5 -43 L5 -43 L0 -36 Z" fill="#ffb02e" ' + LINE + "/>"
        : '<ellipse cx="0" cy="-43" rx="2.8" ry="2" fill="#3b1a5c"/><path d="M-4 -39.5 Q-2 -37 0 -39.5 Q2 -37 4 -39.5" stroke="#3b1a5c" stroke-width="1.4" fill="none" stroke-linecap="round"/>');
  }
  function petBody(o) {
    var m = function (s) { return s + '<g transform="scale(-1 1)">' + s + "</g>"; };
    var s = o.back || "";
    s += '<ellipse cx="0" cy="-16" rx="22" ry="18" fill="' + o.c + '" ' + LINE + "/>";
    s += '<ellipse cx="0" cy="-12" rx="13" ry="11" fill="' + o.belly + '"/>';
    s += m('<ellipse cx="-10" cy="-1" rx="8" ry="5" fill="' + (o.feet || o.c) + '" ' + LINE + "/>");
    s += o.earsBack || "";
    s += '<circle cx="0" cy="-50" r="26" fill="' + o.c + '" ' + LINE + "/>";
    s += o.mask || "";
    s += petFace(o) + (o.front || "");
    return s;
  }
  var mirror0 = function (s) { return s + '<g transform="scale(-1 1)">' + s + "</g>"; };
  var PETS = {
    cat: function () {
      return petBody({ c: "#ffb54d", belly: "#fff3dd",
        back: '<path d="M18 -14 Q42 -18 34 -46" stroke="#ffb54d" stroke-width="7" fill="none" stroke-linecap="round"/>',
        earsBack: mirror0('<path d="M-25 -58 L-22 -84 L-5 -72 Z" fill="#ffb54d" ' + LINE + '/><path d="M-21 -64 L-19 -78 L-10 -71 Z" fill="#ff9fc4"/>'),
        front: '<path d="M-6 -72 L-3 -64 M0 -74 L0 -65 M6 -72 L3 -64" stroke="#e08a1f" stroke-width="2.5" stroke-linecap="round"/>' + mirror0('<path d="M-14 -44 L-27 -46 M-14 -41 L-27 -39" stroke="#3b1a5c" stroke-width="1.2" stroke-opacity=".6"/>') });
    },
    dog: function () {
      return petBody({ c: "#d39a68", belly: "#fff1e0",
        back: '<path d="M18 -18 Q34 -26 32 -38" stroke="#d39a68" stroke-width="7" fill="none" stroke-linecap="round"/>',
        mask: '<ellipse cx="0" cy="-41" rx="11" ry="8" fill="#fff1e0"/>',
        front: mirror0('<ellipse cx="-26" cy="-50" rx="8" ry="17" fill="#8a5a36" ' + LINE + ' transform="rotate(18 -26 -50)"/>') + '<circle cx="9" cy="-60" r="6" fill="#8a5a36" opacity=".5"/>' });
    },
    rabbit: function () {
      return petBody({ c: "#ffffff", belly: "#ffe3f1",
        back: '<circle cx="21" cy="-12" r="8" fill="#fff" ' + LINE + "/>",
        earsBack: mirror0('<ellipse cx="-11" cy="-88" rx="7.5" ry="21" fill="#ffffff" ' + LINE + ' transform="rotate(-10 -11 -88)"/><ellipse cx="-11" cy="-87" rx="3.5" ry="15" fill="#ffb0d0" transform="rotate(-10 -11 -87)"/>') });
    },
    fox: function () {
      return petBody({ c: "#ff8a3d", belly: "#fff5ea",
        back: '<ellipse cx="26" cy="-26" rx="11" ry="22" fill="#ff8a3d" ' + LINE + ' transform="rotate(35 26 -26)"/><circle cx="35" cy="-41" r="6.5" fill="#fff"/>',
        earsBack: mirror0('<path d="M-26 -56 L-22 -90 L-4 -74 Z" fill="#ff8a3d" ' + LINE + '/><path d="M-21 -66 L-19 -82 L-10 -74 Z" fill="#3b1a5c" opacity=".7"/>'),
        mask: mirror0('<path d="M0 -36 Q-14 -34 -24 -48 Q-12 -46 0 -50 Z" fill="#fff5ea"/>') });
    },
    panda: function () {
      return petBody({ c: "#ffffff", belly: "#f3f3f7", feet: "#2a2440", panda: true,
        back: '<circle cx="19" cy="-10" r="5" fill="#2a2440"/>',
        earsBack: mirror0('<circle cx="-20" cy="-71" r="9" fill="#2a2440" ' + LINE + "/>"),
        front: mirror0('<ellipse cx="-19" cy="-18" rx="6" ry="10" fill="#2a2440" transform="rotate(20 -19 -18)"/>') });
    },
    penguin: function () {
      return petBody({ c: "#2f3566", belly: "#ffffff", feet: "#ffb02e", beak: true,
        mask: '<ellipse cx="0" cy="-45" rx="19" ry="17" fill="#ffffff"/>',
        front: mirror0('<ellipse cx="-22" cy="-18" rx="5.5" ry="13" fill="#2f3566" transform="rotate(22 -22 -18)"/>') });
    },
    unicorn: function () {
      var mane = ["#ff7ac3", "#ffd23f", "#3de8c5", "#9b6bff"];
      var s = "";
      mane.forEach(function (c, i) { s += '<circle cx="' + (-20 + i * 2) + '" cy="' + (-70 + i * 9) + '" r="7.5" fill="' + c + '"/>'; });
      return petBody({ c: "#ffffff", belly: "#fff0fa",
        back: '<path d="M18 -18 Q36 -20 34 -2" stroke="#ff7ac3" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M18 -14 Q32 -12 30 2" stroke="#9b6bff" stroke-width="5" fill="none" stroke-linecap="round"/>',
        earsBack: mirror0('<path d="M-20 -64 L-18 -82 L-6 -72 Z" fill="#fff" ' + LINE + "/>"),
        front: s + '<path d="M-5 -74 L5 -74 L0 -102 Z" fill="#ffd23f" ' + LINE + '/><path d="M-3 -82 L3 -84 M-2 -90 L2 -92" stroke="#e0a31c" stroke-width="1.6"/>' });
    },
    dragon: function () {
      return petBody({ c: "#5fd6a0", belly: "#ffe27a",
        back: mirror0('<path d="M-14 -28 Q-46 -60 -40 -18 Q-30 -26 -14 -14 Z" fill="#b18bff" ' + LINE + "/>") + '<path d="M18 -10 Q40 -8 40 -28 L46 -30 L40 -36 L36 -30" stroke="#5fd6a0" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
        earsBack: mirror0('<path d="M-14 -72 L-18 -90 L-4 -76 Z" fill="#ffd23f" ' + LINE + "/>"),
        front: '<path d="M-6 -76 L0 -84 L6 -76" fill="#ff8a3d" ' + LINE + "/>" });
    }
  };
  var PET_LIST = [
    ["cat", "Cat", "котка", "cat"], ["dog", "Dog", "куче", "dog"], ["rabbit", "Bunny", "заек", "rabbit"], ["fox", "Fox", "лисица", "fox"],
    ["panda", "Panda", "панда", null], ["penguin", "Penguin", "пингвин", "penguin"], ["unicorn", "Unicorn", "еднорог", null], ["dragon", "Dragon", "дракон", null],
    ["lion", "Lion", "лъв", "lion"], ["sloth", "Sloth", "ленивец", null], ["meerkat", "Meerkat", "сурикат", null], ["capybara", "Capybara", "капибара", null]
  ];
  function petTag(name) {
    if (!name) return "";
    var safe = String(name).slice(0, 12).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; });
    var w = Math.max(40, 18 + String(name).slice(0, 12).length * 8);
    return '<g class="pet-tag"><rect x="' + (64 - w / 2) + '" y="428" width="' + w + '" height="22" rx="11" fill="#ffffff" ' + LINE + "/>" +
      '<text x="64" y="443.5" text-anchor="middle" font-family="Nunito, Arial, sans-serif" font-weight="800" font-size="13" fill="#3b1a5c">' + safe + "</text></g>";
  }
  PET_LIST.forEach(function (p) {
    ITEMS.push({ id: "pet-" + p[0], slot: "pet", name: p[1], bg: p[2], word: p[3], price: 0, free: true, lock: "pet",
      draw: function (d, worn) {
        var pic = window.PET_PICS && window.PET_PICS[p[0]];
        var body = pic ? '<image href="' + pic + '" x="-54" y="-104" width="108" height="108"/>'
          : PETS[p[0]] ? PETS[p[0]]() : "";
        return { pet: '<g transform="translate(64 424)"><g class="pet-bob">' + body + "</g></g>" + petTag(worn && worn.petName) };
      } });
  });

  /* ---------- Items of the new stars (free, they come with the star) ---------- */
  function flower(cx, cy, r, petal, mid) {
    var s = "", i;
    for (i = 0; i < 5; i++) {
      var a = i * Math.PI * 2 / 5 - Math.PI / 2;
      s += '<circle cx="' + (cx + Math.cos(a) * r).toFixed(1) + '" cy="' + (cy + Math.sin(a) * r).toFixed(1) + '" r="' + (r * 0.8).toFixed(1) + '" fill="' + petal + '" ' + LINE + "/>";
    }
    return s + '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.7).toFixed(1) + '" fill="' + mid + '"/>';
  }
  function arcDots(fn) {
    var s = "", i;
    for (i = 0; i <= 8; i++) { var t = i / 8, x = 116 + t * 68, y = 66 - Math.sin(t * Math.PI) * 22; s += fn(x, y, i); }
    return s;
  }
  ITEMS.push(
    { id: "perla-crown", slot: "headAcc", name: "Pearl crown", price: 0, char: "perla", draw: function () {
      return { headAcc: '<path d="M116 66 Q150 40 184 66" stroke="#d9dcf0" stroke-width="3" fill="none"/>' +
        arcDots(function (x, y, i) { return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (i === 4 ? 8 : 5) + '" fill="#fffaf2" ' + LINE + '/><circle cx="' + (x - 1.5).toFixed(1) + '" cy="' + (y - 1.5).toFixed(1) + '" r="1.6" fill="#fff"/>'; }) };
    } },
    { id: "perla-pearls", slot: "neck", name: "Pearl necklace", price: 0, char: "perla", draw: function () {
      var s = "", i;
      for (i = 0; i <= 8; i++) { var t = i / 8, x = 134 + t * 32, y = 186 + Math.sin(t * Math.PI) * 14; s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3.6" fill="#fffaf2" ' + LINE + "/>"; }
      return { neck: s };
    } },
    { id: "perla-dress", slot: "dress", name: "Sea dress", price: 0, char: "perla", draw: function () { return makeGown({ id: "perla", skirt: "aline", c: "#36b6e0", c2: "#bff0ff", pattern: "scales", pc: "#ffffff", len: 356, flare: 16, neck: "sweet", sleeve: "cap", hem: "scallop", trim: "#fffaf2", sash: "#fffaf2" }); } },
    { id: "tsveta-crown", slot: "headAcc", name: "Flower crown", price: 0, char: "tsveta", draw: function () {
      var cols = ["#ff7ac3", "#ffd23f", "#ffffff", "#ff8a3d", "#9b6bff"];
      return { headAcc: '<path d="M112 70 Q150 44 188 70" stroke="#3fae5a" stroke-width="4" fill="none"/>' +
        arcDots(function (x, y, i) { return i % 2 ? '<ellipse cx="' + x.toFixed(1) + '" cy="' + (y + 2).toFixed(1) + '" rx="5" ry="3" fill="#5fd66b" ' + LINE + "/>" : flower(x, y, 5.5, cols[(i / 2) % 5], "#ffd23f"); }) };
    } },
    { id: "tsveta-dress", slot: "dress", name: "Garden dress", price: 0, char: "tsveta", draw: function () { return makeGown({ id: "tsveta", skirt: "aline", c: "#5fd66b", c2: "#c4f5cb", pattern: "flowers", pc: "#ff7ac3", len: 346, flare: 18, neck: "round", sleeve: "puff", hem: "scallop", trim: "#ffffff", sash: "#ff7ac3" }); } },
    { id: "tsveta-flowers", slot: "hand", name: "Flowers", price: 0, char: "tsveta", draw: function () {
      return { hand: '<g transform="translate(200 287) rotate(16)"><path d="M0 0 L-8 -44 M0 0 L0 -50 M0 0 L8 -44" stroke="#3fae5a" stroke-width="4" stroke-linecap="round"/>' +
        flower(-8, -48, 6, "#ff7ac3", "#ffd23f") + flower(0, -58, 6.5, "#ffd23f", "#ff8a3d") + flower(9, -48, 6, "#9b6bff", "#ffd23f") + "</g>" };
    } },
    { id: "kometa-clip", slot: "headAcc", name: "Comet clip", price: 0, char: "kometa", draw: function () {
      return { headAcc: '<path d="M190 60 Q214 66 232 86" stroke="#ffb347" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>' +
        '<path d="M188 66 Q206 76 220 96" stroke="#ff5f6d" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>' + star(186, 58, 14, "#ffd23f", LINE) };
    } },
    { id: "kometa-jacket", slot: "jacket", name: "Comet jacket", price: 0, char: "kometa", draw: function () { return makeJacket({ len: 252, c: "#1f1836", c2: "#ffb347", star: true }); } },
    { id: "kometa-boots", slot: "shoes", name: "Comet boots", price: 0, char: "kometa", draw: function () { return makeShoe2({ id: "kometa", c: "#ff8a3d", c3: "#ffc36b", top: 352, star: "#ffd23f", sole: "#ff5f6d", sparkles: true }); } }
  );


  /* ---------- Maya's asks (2026-12-21): rainbow wings (Jackets tab, drawn behind the doll) and 4 hand powers
     (fire, water, moon, nature) that come out of both hands, a bit animated (SVG animate). ---------- */
  function anim(attr, values, dur, begin) {
    return '<animate attributeName="' + attr + '" values="' + values + '" dur="' + dur + 's"' + (begin ? ' begin="' + begin + 's"' : "") + ' repeatCount="indefinite"/>';
  }
  function spin(values, dur) { return '<animateTransform attributeName="transform" type="rotate" values="' + values + '" dur="' + dur + 's" repeatCount="indefinite"/>'; }
  function wingsLayer() {
    /* one wing (viewer's left) from the shoulder blade at (0,0); both() makes the other. Rainbow = nested smaller copies. */
    var W = "M0 0 C-26 -50 -92 -84 -112 -48 C-122 -22 -92 4 -38 10 C-92 26 -106 70 -80 88 C-56 102 -20 62 0 8 Z";
    var cols = ["#ff5a6e", "#ffa04a", "#ffd84a", "#5fd98a", "#58b8ff", "#a77bff"], s = "";
    cols.forEach(function (c, i) {
      var k = (1 - i * 0.15).toFixed(2);
      s += '<path d="' + W + '" fill="' + c + '" transform="scale(' + k + ')"' + (i === 0 ? " " + LINE : "") + "/>";
    });
    s += sparkleDot(-84, -48, 0) + sparkleDot(-66, 70, 0.7) + sparkleDot(-100, -20, 1.3);
    return both('<g transform="translate(130 214)"><g>' + spin("0;9;0", 1.8) + s + "</g></g>");
  }
  function sparkleDot(x, y, begin) {
    return '<circle cx="' + x + '" cy="' + y + '" r="3" fill="#ffffff">' + anim("opacity", "0;1;0", 1.4, begin) + "</circle>";
  }
  /* A rising bit: moves up dy and fades out, again and again. */
  function riser(shape, dy, dur, begin) {
    return '<g opacity="0">' + anim("opacity", "0;1;0", dur, begin) +
      '<animateTransform attributeName="transform" type="translate" values="0 0;0 ' + dy + '" dur="' + dur + 's" begin="' + begin + 's" repeatCount="indefinite"/>' + shape + "</g>";
  }
  var POWER = {
    fire: function () {
      var F = "M0 8 C-15 -2 -12 -26 0 -46 C12 -26 15 -2 0 8 Z";
      return '<circle r="22" fill="#ff8a3d" opacity=".3">' + anim("r", "20;27;20", 0.9) + "</circle>" +
        '<g><animateTransform attributeName="transform" type="scale" values="1 1;0.9 1.14;1.06 0.94;1 1" dur="0.6s" repeatCount="indefinite"/>' +
        '<path d="' + F + '" fill="#ff4a3d" ' + LINE + '/><path d="' + F + '" fill="#ff9a2e" transform="scale(.7)"/><path d="' + F + '" fill="#ffe14a" transform="scale(.42)"/></g>' +
        riser('<circle cx="-9" cy="-30" r="3" fill="#ffb02e"/>', -34, 1.1, 0) + riser('<circle cx="8" cy="-36" r="2.5" fill="#ffe14a"/>', -30, 1.1, 0.4) +
        riser('<circle cx="0" cy="-44" r="2" fill="#ff6a3d"/>', -26, 1.1, 0.75);
    },
    water: function () {
      var D = function (x, y, r) { return '<path d="M' + x + " " + (y - r * 1.8) + " Q" + (x + r) + " " + (y - r * 0.2) + " " + x + " " + (y + r) + " Q" + (x - r) + " " + (y - r * 0.2) + " " + x + " " + (y - r * 1.8) + ' Z" fill="#58b8ff" ' + LINE + "/>"; };
      return '<circle r="10" fill="none" stroke="#9fe0ff" stroke-width="3">' + anim("r", "10;30", 1.3) + anim("opacity", "0.9;0", 1.3) + "</circle>" +
        '<circle r="17" fill="#58b8ff" opacity=".55" ' + LINE + "/>" +
        '<g><animateTransform attributeName="transform" type="translate" values="-3 0;3 0;-3 0" dur="1.2s" repeatCount="indefinite"/>' +
        '<path d="M-13 -3 Q-6.5 -9 0 -3 T13 -3" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<path d="M-11 6 Q-5.5 1 0 6 T11 6" stroke="#d8f4ff" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>' +
        riser(D(-10, -24, 4), -30, 1.3, 0) + riser(D(9, -28, 3.5), -28, 1.3, 0.45) + riser(D(0, -34, 3), -24, 1.3, 0.9);
    },
    moon: function () {
      var rays = "";
      for (var i = 0; i < 8; i++) rays += '<path d="M0 -20 L0 -32" stroke="#b9b2ff" stroke-width="5.5" stroke-linecap="round" transform="rotate(' + i * 45 + ')"/>' +
        '<path d="M0 -20 L0 -32" stroke="#ffffff" stroke-width="3" stroke-linecap="round" transform="rotate(' + i * 45 + ')"/>';
      return '<circle r="26" fill="#dfe4ff" opacity=".55">' + anim("r", "22;30;22", 1.6) + "</circle>" + '<circle r="17" fill="#ffffff" opacity=".8"/>' +
        "<g>" + spin("0;360", 6) + rays + "</g>" +
        '<path d="M4 -14 A14 14 0 1 0 4 14 A10 10 0 1 1 4 -14 Z" fill="#fffbe6" stroke="#8a84d6" stroke-width="2" stroke-linejoin="round"/>' +
        '<g opacity="0">' + anim("opacity", "0;1;0", 1.2) + star(14, -20, 5, "#ffffff", LINE) + "</g>" +
        '<g opacity="0">' + anim("opacity", "0;1;0", 1.2, 0.6) + star(-16, 18, 4, "#ffffff", LINE) + "</g>";
    },
    nature: function () {
      var L = function (a) { return '<path d="M0 -24 Q9 -16 0 -6 Q-9 -16 0 -24 Z" fill="#5fd66b" ' + LINE + ' transform="rotate(' + a + ')"/><path d="M0 -22 L0 -8" stroke="#2e9c5a" stroke-width="1.5" transform="rotate(' + a + ')"/>'; };
      return '<circle r="22" fill="#7dff8a" opacity=".35">' + anim("r", "19;26;19", 1.2) + "</circle>" +
        "<g>" + spin("0;360", 3) + L(0) + L(90) + L(180) + L(270) + "</g>" +
        '<circle r="7" fill="#c8ffb8" ' + LINE + "/>" +
        riser('<circle cx="-12" cy="-26" r="2.5" fill="#b8ff9a"/>', -26, 1.4, 0) + riser('<circle cx="11" cy="-30" r="2" fill="#ffffff"/>', -26, 1.4, 0.7);
    }
  };
  function powerHands(kind) { return { hand: both('<g transform="translate(204 300) scale(1.2)">' + POWER[kind]() + "</g>") }; }
  ITEMS.push(
    { id: "jak-wings", slot: "jacket", name: "Rainbow wings", price: 40, crop: "0 110 300 300", draw: function () { return { cape: wingsLayer() }; } },
    { id: "pow-fire",   slot: "hand", name: "Fire power",   price: 30, crop: "40 210 220 140", draw: function () { return powerHands("fire"); } },
    { id: "pow-water",  slot: "hand", name: "Water power",  price: 30, crop: "40 210 220 140", draw: function () { return powerHands("water"); } },
    { id: "pow-moon",   slot: "hand", name: "Moon power",   price: 30, crop: "40 210 220 140", draw: function () { return powerHands("moon"); } },
    { id: "pow-nature", slot: "hand", name: "Nature power", price: 30, crop: "40 210 220 140", draw: function () { return powerHands("nature"); } }
  );

  /* ---------- Drawn stages (2026-12-20): every stage with a picture in STAGE_PICS uses it. Disco gets flickering lights.
     "In my aquarium" (stage-sea) shows a part of the child's own fish tank, with the fish swimming. ---------- */
  function picStage(id) {
    return '<image href="' + window.STAGE_PICS[id] + '" x="0" y="0" width="300" height="460" preserveAspectRatio="xMidYMid slice"/>' +
      '<ellipse cx="150" cy="420" rx="92" ry="15" fill="#2a1746" opacity=".18"/>';
  }
  function rnd(seed) { var x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  function blink(a, b, dur, begin) { return '<animate attributeName="opacity" values="' + a + ";" + b + ";" + a + '" dur="' + dur + 's" begin="' + begin + 's" repeatCount="indefinite"/>'; }
  function discoFx() {
    var s = "", cols = ["#ff4fa3", "#3de8c5", "#ffd23f", "#58e6ff", "#9b6bff", "#ff8a3d"], i;
    /* light beams from the disco ball */
    for (i = 0; i < 6; i++) {
      var x = -30 + i * 72, c = cols[i];
      s += '<polygon points="150,62 ' + (x - 18) + ",440 " + (x + 26) + ',440" fill="' + c + '" opacity=".05" style="mix-blend-mode:screen">' + blink(0.04, 0.6, (0.9 + rnd(i) * 1.2).toFixed(2), (-rnd(i + 9) * 2).toFixed(2)) + "</polygon>";
    }
    /* coloured glows that flash on and off */
    for (i = 0; i < 9; i++) {
      var gx = 20 + rnd(i + 20) * 260, gy = 120 + rnd(i + 40) * 300;
      s += '<circle cx="' + gx.toFixed(0) + '" cy="' + gy.toFixed(0) + '" r="' + (18 + rnd(i + 60) * 22).toFixed(0) + '" fill="' + cols[i % 6] + '" opacity="0" style="mix-blend-mode:screen">' + blink(0, 0.8, (0.5 + rnd(i + 80) * 0.9).toFixed(2), (-rnd(i + 3)).toFixed(2)) + "</circle>";
    }
    /* sparkles that twinkle */
    for (i = 0; i < 14; i++) {
      var sx = 12 + rnd(i + 100) * 276, sy = 10 + rnd(i + 130) * 330;
      s += '<g opacity="0">' + sparkle(+sx.toFixed(0), +sy.toFixed(0), 3 + rnd(i + 150) * 6, i % 3 ? "#ffffff" : "#fff3a8") + blink(0, 1, (0.8 + rnd(i + 170) * 1.4).toFixed(2), (-rnd(i + 190) * 2).toFixed(2)) + "</g>";
    }
    /* the ball glints */
    s += '<g opacity="0">' + sparkle(170, 40, 9, "#ffffff") + blink(0, 1, "0.7", "0") + '</g><g opacity="0">' + sparkle(132, 70, 7, "#ffffff") + blink(0, 1, "0.9", "-0.4") + "</g>";
    return s;
  }
  var DEMO_TANK = [{ k: "tk-weed", x: 12, y: 93 }, { k: "tk-clown", x: 30, y: 30 }, { k: "tk-tang", x: 70, y: 45 }, { k: "tk-coral", x: 84, y: 93 }, { k: "tk-snail-yellow", x: 60, y: 94 }];
  function aquariumStage() {
    var T = window.TANK, byId = {};
    if (!T) return '<rect width="300" height="460" fill="#7fd0f0"/>';
    T.items.forEach(function (it) { byId[it.id] = it; });
    var items = (window.KB_TANK && window.KB_TANK()) || [];
    if (!items.length) items = DEMO_TANK;
    /* the tank is 4:3: show its middle part, full height */
    var H = 460, W = H * 4 / 3, ox = (300 - W) / 2, s = '<image href="pics/tank/tk-bg.webp" x="' + ox.toFixed(1) + '" y="0" width="' + W.toFixed(1) + '" height="' + H + '" preserveAspectRatio="none"/>';
    var list = items.map(function (o, i) { return { o: o, it: byId[o.k], i: i }; }).filter(function (e) { return e.it; });
    list.sort(function (a, b) { return (a.it.bottom ? a.o.y : 200) - (b.it.bottom ? b.o.y : 200); });
    list.forEach(function (e) {
      var o = e.o, it = e.it, i = e.i, h = it.h / 100 * H, w = h * 2.2;
      var x = 10 + o.x / 100 * 280, y = o.y / 100 * H,  /* her whole tank, squeezed into the stage width */ face = (it.face || 1) * (o.f ? -1 : 1);
      var img = '<image href="pics/tank/' + it.id + '.webp" x="' + (-w / 2).toFixed(1) + '" y="' + (it.bottom ? -h : -h / 2).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" preserveAspectRatio="xMidYMid meet"' + (face < 0 && it.move !== "swim" && it.move !== "crawl" ? ' transform="scale(-1 1)"' : "") + "/>";
      var g = "";
      if (it.move === "swim" || it.move === "crawl") {
        var swim = it.move === "swim", dx = (swim ? 50 + rnd(i + 1) * 90 : 14 + rnd(i + 1) * 16) * (rnd(i + 5) < 0.5 ? -1 : 1), dy = swim ? (rnd(i + 7) - 0.5) * 50 : 0;
        if (swim && y < 30) y = 30 + rnd(i) * 40;
        var dur = (swim ? 5 + rnd(i + 11) * 7 : 18 + rnd(i + 11) * 10).toFixed(1), begin = (-rnd(i + 13) * 8).toFixed(1);
        var f1 = (dx > 0 ? 1 : -1) * (it.face || 1);
        g = '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ')"><g><animateTransform attributeName="transform" type="translate" values="0 0;' + dx.toFixed(0) + " " + dy.toFixed(0) + ';0 0" dur="' + dur + 's" begin="' + begin + 's" repeatCount="indefinite"/>' +
          '<g><animateTransform attributeName="transform" type="scale" values="' + f1 + " 1;" + (-f1) + ' 1" keyTimes="0;0.5" calcMode="discrete" dur="' + dur + 's" begin="' + begin + 's" repeatCount="indefinite"/>' + img + "</g></g></g>";
      } else if (it.move === "float") {
        g = '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ')"><g><animateTransform attributeName="transform" type="translate" values="0 -10;0 10;0 -10" dur="' + (4 + rnd(i) * 2).toFixed(1) + 's" repeatCount="indefinite"/>' + img + "</g></g>";
      } else if (it.move === "sway") {
        g = '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ')"><g><animateTransform attributeName="transform" type="rotate" values="-3;3;-3" dur="' + (3 + rnd(i) * 2).toFixed(1) + 's" repeatCount="indefinite"/>' + img + "</g></g>";
      } else g = '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ')">' + img + "</g>";
      s += g;
    });
    for (var b = 0; b < 8; b++) {
      var bx = 15 + rnd(b + 300) * 270, br = 2.5 + rnd(b + 310) * 4;
      s += '<circle cx="' + bx.toFixed(0) + '" cy="470" r="' + br.toFixed(1) + '" fill="#ffffff" fill-opacity=".25" stroke="#ffffff" stroke-opacity=".8" stroke-width="1.2"><animate attributeName="cy" values="470;-20" dur="' + (5 + rnd(b + 320) * 4).toFixed(1) + 's" begin="' + (-rnd(b + 330) * 8).toFixed(1) + 's" repeatCount="indefinite"/></circle>';
    }
    return s + '<ellipse cx="150" cy="420" rx="92" ry="15" fill="#2a1746" opacity=".15"/>';
  }
  ITEMS.forEach(function (it) {
    if (it.slot !== "stage") return;
    if (it.id === "stage-sea") { it.draw = function () { return { stage: aquariumStage() }; }; return; }
    if (!window.STAGE_PICS || !window.STAGE_PICS[it.id]) return;
    var fx = it.id === "stage-disco" ? discoFx : null;
    it.draw = function () { return { stage: picStage(it.id) + (fx ? fx() : "") }; };
  });

  /* Shop prices (Nikolay, 2026-12-20): "make the stages more expensive so it takes longer to collect", because the girls
     can replay a lesson for more coins. One lesson gives about 15 to 20 coins. Shop price = base price x factor, rounded to 5.
     So a stage costs 100 to 200 coins (5 to 10 lessons), a dress 60 to 180, a top or skirt 25 to 75.
     Free items stay free. Write NEW items with a base price like the others in their slot. */
  var PRICE_X = { stage: 5, dress: 3, jacket: 3, headAcc: 2.5, hand: 2.5, shoes: 2.5, top: 2.5, bottom: 2.5, hair: 2.5,
    ears: 2.5, neck: 2.5, wrist: 2.5, ring: 2.5, glasses: 2, sticker: 2, hairColor: 2, eyeColor: 2, lipColor: 2, glowColor: 2 };
  ITEMS.forEach(function (it) {
    if (!it.price || it.free) return;
    it.basePrice = it.price;
    it.price = Math.max(5, Math.round(it.price * (PRICE_X[it.slot] || 2) / 5) * 5);
  });

  var BY_ID = {};
  ITEMS.forEach(function (it) { BY_ID[it.id] = it; });

  /* Shop tabs. One tab can show more than one slot. */
  var TABS = [
    { id: "hair",    en: "Hair",     pic: "💇‍♀️", slots: ["hair"],    crop: "50 24 200 200" },
    { id: "colour",  en: "Colours",  pic: "🎨", slots: ["hairColor", "eyeColor", "lipColor", "glowColor"], crop: "50 24 200 200" },
    { id: "top",     en: "Tops",     pic: "👕", slots: ["top"],     crop: "70 168 160 160" },
    { id: "bottom",  en: "Skirts",   pic: "🩳", slots: ["bottom"],  crop: "62 236 176 176" },
    { id: "dress",   en: "Dresses",  pic: "👗", slots: ["dress"],   crop: "46 184 208 208" },
    { id: "shoes",   en: "Shoes",    pic: "👟", slots: ["shoes"],   crop: "96 336 108 108" },
    { id: "jacket",  en: "Jackets",  pic: "🧥", slots: ["jacket"],  crop: "50 180 200 200" },
    { id: "head",    en: "Head",     pic: "👑", slots: ["headAcc", "glasses", "sticker"], crop: "60 24 180 180" },
    { id: "jewels",  en: "Jewels",   pic: "💎", slots: ["ears", "neck", "wrist", "ring"], crop: "60 24 180 180" },
    { id: "hand",    en: "Hands",    pic: "🎤", slots: ["hand"],    crop: "150 100 150 200" },
    { id: "stage",   en: "Stages",   pic: "🌃", slots: ["stage"],   crop: "0 80 300 300" },
    { id: "pet",     en: "Pet",      pic: "🐾", slots: ["pet"],     crop: "10 318 108 108" }
  ];
  var SLOT_NAMES = { hairColor: "Hair colour", eyeColor: "Eye colour", lipColor: "Lip colour", glowColor: "Glow colour",
    headAcc: "On the head", glasses: "Glasses", sticker: "Face stickers", ears: "Earrings", neck: "Necklaces", wrist: "Bracelets", ring: "Rings" };
  var CROP_BY_SLOT = { wrist: "170 250 58 58", ring: "80 268 40 40", ears: "56 96 70 70", neck: "110 160 80 80", glasses: "86 74 128 128", sticker: "90 96 120 120",
    hairColor: "50 24 200 200", eyeColor: "110 90 80 80", lipColor: "112 112 76 76", glowColor: "-60 20 420 420" };
  var COLOUR_KEY = { hairColor: "hair", eyeColor: "eye", lipColor: "lip", glowColor: "glow" };

  /* The doll with the colours that the player chose. */
  function tint(doll, worn) {
    var d = {}, k, defs = "";
    for (k in doll) d[k] = doll[k];
    Object.keys(COLOUR_KEY).forEach(function (slot) {
      var it = worn && BY_ID[worn[slot]];
      if (it && it.col) { d[COLOUR_KEY[slot]] = it.col; defs += it.defs || ""; }
    });
    d.defs = defs;
    return d;
  }

  function glowLayer(d) {
    var id = "glow-" + d.id + "-" + String(d.glow).replace(/[^a-z0-9]/gi, "");
    return '<defs><radialGradient id="' + id + '"><stop offset="0" stop-color="' + d.glow + '" stop-opacity=".75"/><stop offset=".6" stop-color="' + d.glow + '" stop-opacity=".28"/><stop offset="1" stop-color="' + d.glow + '" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse class="doll-glow" cx="150" cy="236" rx="148" ry="226" fill="url(#' + id + ')"/>' +
      sparkle(40, 96, 10, "#fff", "tw tw1") + sparkle(262, 150, 8, "#fff", "tw tw2") + sparkle(52, 300, 7, "#fff", "tw tw3") + sparkle(254, 330, 11, "#fff", "tw tw1") + sparkle(238, 44, 6, "#fff", "tw tw2");
  }

  /* Build the layers for a doll and the items it wears. */
  function layersFor(doll0, worn, opts) {
    var L = {}, add = function (o) { for (var k in o) L[k] = (L[k] || "") + o[k]; };
    var doll = tint(doll0, worn);
    if (doll.defs) L.defs = "<defs>" + doll.defs + "</defs>";
    if (!opts || opts.body !== false) add(body(doll));
    if (!opts || opts.glow !== false) add({ glow: glowLayer(doll) });
    Object.keys(worn || {}).forEach(function (slot) {
      var it = BY_ID[worn[slot]];
      if (!it) return;
      if (slot === "stage" && opts && opts.stage === false) return;
      add(it.draw(doll, worn));
    });
    return L;
  }
  function join(L) { return ORDER.map(function (k) { return L[k] ? '<g data-layer="' + k + '">' + L[k] + "</g>" : ""; }).join(""); }

  /* The complete doll picture. opts: {stage:false, glow:false, size:[w,h]} */
  function render(doll, worn, opts) {
    opts = opts || {};
    var size = opts.size ? ' width="' + opts.size[0] + '" height="' + opts.size[1] + '"' : "";
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 460"' + size + ' class="doll-svg" role="img" aria-label="' + doll.name + '">' +
      join(layersFor(doll, worn, opts)) + "</svg>";
  }

  /* A small picture of one item, shown on a faint doll. worn = what the doll wears now. */
  function thumb(doll, item, tab, worn) {
    var crop = item.crop || CROP_BY_SLOT[item.slot] || tab.crop;
    worn = worn || {};
    var colours = {};
    Object.keys(COLOUR_KEY).forEach(function (k) { if (worn[k]) colours[k] = worn[k]; });
    var svg = function (inner) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + crop + '" class="thumb-svg">' + inner + "</svg>"; };
    if (item.slot === "stage") return svg(item.draw(doll).stage);
    if (item.slot === "pet") return svg(item.draw(doll, {}).pet);
    if (COLOUR_KEY[item.slot]) {
      var w = {}; for (var c in colours) w[c] = colours[c];
      w.hair = worn.hair || doll.hairStyle; w[item.slot] = item.id;
      return svg(join(layersFor(doll, w, { stage: false, glow: item.slot === "glowColor" })));
    }
    if (item.slot === "hair") {
      /* Hair: the head and face in full colour with this hair, the body faint.
         (The back hair layer must sit behind the face, so draw the whole doll in layer order.) */
      var hw = {}; for (var c3 in colours) hw[c3] = colours[c3];
      hw.hair = item.id;
      var HL = layersFor(doll, hw, { stage: false, glow: false });
      var FULL = { defs: 1, hairBack: 1, head: 1, ears: 1, face: 1, hairFront: 1 };
      return svg(ORDER.map(function (k) {
        if (!HL[k]) return "";
        return FULL[k] ? '<g data-layer="' + k + '">' + HL[k] + "</g>" : '<g data-layer="' + k + '" opacity=".28">' + HL[k] + "</g>";
      }).join(""));
    }
    var baseWorn = {}; for (var c2 in colours) baseWorn[c2] = colours[c2];
    baseWorn.hair = worn.hair || doll.hairStyle;
    var base = join(layersFor(doll, baseWorn, { glow: false, stage: false }));
    var one = {}, o = item.draw(tint(doll, baseWorn), {});
    for (var k in o) one[k] = o[k];
    var defs = tint(doll, baseWorn).defs;
    return svg((defs ? "<defs>" + defs + "</defs>" : "") + '<g opacity=".28">' + base + "</g>" + join(one));
  }

  /* What a new player owns and wears at the start. */
  function starterSet(doll) {
    if (doll.items) {
      var o = { owned: [doll.hairStyle, "top-star", "bot-pink", "shoe-sneak", "stage-studio"], worn: { hair: doll.hairStyle, top: "top-star", bottom: "bot-pink", shoes: "shoe-sneak", stage: "stage-studio" } };
      doll.items.forEach(function (id) {
        var it = BY_ID[id]; o.owned.push(id); o.worn[it.slot] = id;
        if (it.slot === "dress") { delete o.worn.top; delete o.worn.bottom; }
      });
      return o;
    }
    return {
      owned: [doll.hairStyle, "top-star", "bot-pink", "shoe-sneak", "stage-studio"],
      worn: { hair: doll.hairStyle, top: "top-star", bottom: "bot-pink", shoes: "shoe-sneak", stage: "stage-studio" }
    };
  }

  window.Doll = { DOLLS: DOLLS, ITEMS: ITEMS, BY_ID: BY_ID, TABS: TABS, SLOT_NAMES: SLOT_NAMES, render: render, thumb: thumb, starterSet: starterSet,
    get: function (id) { return DOLLS.filter(function (d) { return d.id === id; })[0] || DOLLS[0]; } };
})();
