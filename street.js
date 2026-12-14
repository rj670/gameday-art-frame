/* Gameday Art Frame: a 1960s Main Street at Christmas along the bottom of the frame (Dec 14 2026, Rj: "make the bottom of the frame look
   like a Main Street shopping, move the time plaque up then, plows clear the streets for shoppers. It's all decorated for Christmas in
   the 1960s").
   The bottom rail of the gold frame, between the two carved corners, becomes a small-town street: a row of shops (hardware, five and
   dime, barber, the town tree, the Bijou with its marquee, a diner, a toy shop, a bakery, a drug store with a soda fountain and a
   department store), hung with garland, big coloured bulbs and wreaths, lamp posts, shoppers with bags and wrapped gifts, a bell ringer,
   and period cars. Snow builds up on the road; every 6 minutes a plow comes down each side of the street (the near side going right,
   the far side going left half a cycle later), pushing the snow to the curb, and the cars and more shoppers come out behind it.
   The plaque, the brass clock and the menorah move up to stand just above the rooftops.
   After sunset the windows, bulbs and lamps light up (the page's EVE); by day they glow softly.
   Shown from Nov 20 through Jan 6 (Eastern). #street=off hides it on one TV (kept on that TV), #street=on brings it back;
   #street=show forces it on any date for checking (not kept). #street=night / #street=day pins the lighting for checking.
   Cheap: the shops are drawn once into a still canvas (again only when the light changes or the screen size does); a second canvas
   draws only the moving parts (snow on the road, plows, cars, shoppers, marquee bulbs, tree twinkle) 10 times a second, from small
   pictures made once. With #fx=off or reduced motion the street is shown still. Everything moves on the page's shared clock, so the
   TVs match. */
(function () {
  "use strict";
  /* ---------------- the drawing (no page needed; also used by the preview renderer) ---------------- */
  var BH = 226, CYC = 360;          /* scene height in design pixels (1080p), plow cycle in seconds */
  var MEN_PL = 9;   /* height of the menorah stand on Pin HQ's roof, design px */
  var Y_SW = 86, Y_BASE = 100, Y_NEAR = 37, Y_FAR = 59, Y_ROAD0 = 34, Y_ROAD1 = 80, Y_MID = 57;
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function hash(a, b) { var h = Math.imul(a + 1, 2654435761) ^ Math.imul(b + 7, 1597334677); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function hex(c) { c = c.replace("#", ""); return [parseInt(c.substr(0, 2), 16), parseInt(c.substr(2, 2), 16), parseInt(c.substr(4, 2), 16)]; }
  function mix(a, b, t) { var A = hex(a), B = hex(b); return "rgb(" + Math.round(A[0] + (B[0] - A[0]) * t) + "," + Math.round(A[1] + (B[1] - A[1]) * t) + "," + Math.round(A[2] + (B[2] - A[2]) * t) + ")"; }
  function shade(c, t) { return t >= 0 ? mix(c, "#ffffff", t) : mix(c, "#000000", -t); }
  var SERIF = "Georgia,'Noto Serif','DejaVu Serif','Times New Roman',serif", SANS = "'Arial Black','Helvetica Neue',Arial,Roboto,'DejaVu Sans',sans-serif";
  var BULB = ["#e8322b", "#2f9e44", "#2a6fdb", "#f59f1a", "#f2f2e6", "#d6336c", "#f5d33a"];

  /* the decades. Each hour on the shared clock the street moves on one decade, 1900s to the 1980s, then starts again.
     Real stores of each era (Woolworth, Kresge, Penney's, Sears, Grant's, Rexall, Macy's beside its rival Gimbels, Radio Shack),
     lettered in plain period type, not copies of their logos. Pin HQ is on the street in every decade. */
  var ERAS = [
    { nm: "1900s", dime: ["F. W. WOOLWORTH CO.", "5 AND 10 CENT STORE"], chain: ["GOLDEN RULE STORE", "DRY GOODS", "#22402f"], drug: ["DRUGGIST", "APOTHECARY"],
      deptA: "R. H. MACY & CO.", deptB: "GIMBEL BROTHERS", diner: "LUNCH ROOM", mTop: "MOVING PICTURES 5¢", movie: "THE NIGHT BEFORE CHRISTMAS",
      sign: "gold", lamp: "gas", bulbs: 0, tree: 0, line: 0, neon: 0, dress: 0, plow: "horse",
      cars: [["sleigh", "#8a1f26", "#5a3a22"], ["sleigh", "#1f2a3a", "#2b2018"], ["runabout", "#1b1b1b", "#c9a65a"], ["sleigh", "#2f5a3a", "#d9d3c4"], ["sleigh", "#6b2d3a", "#3b2a1c"], ["sleigh", "#1b1b1b", "#7a5a43"], ["sleigh", "#8a5a1f", "#5a3a22"]] },
    { nm: "1910s", dime: ["F. W. WOOLWORTH CO.", "5 AND 10 CENT STORE"], chain: ["J. C. PENNEY CO.", "DRY GOODS", "#2b2a3a"], drug: ["REXALL", "DRUG STORE"],
      deptA: "MACY'S", deptB: "GIMBELS", diner: "LUNCH ROOM", mTop: "PHOTOPLAYS 10¢", movie: "A CHRISTMAS CAROL",
      sign: "gold", lamp: "gas", bulbs: 0, tree: 1, line: 0, neon: 0, dress: 0, plow: "horse",
      cars: [["T", "#1b1b1b"], ["sleigh", "#8a1f26", "#5a3a22"], ["T", "#1b1b1b"], ["Ttour", "#1b1b1b"], ["sleigh", "#1f2a3a", "#d9d3c4"], ["T", "#1b1b1b"], ["Ttruck", "#2f4a32"]] },
    { nm: "1920s", dime: ["F. W. WOOLWORTH CO.", "5 AND 10 CENT STORE"], chain: ["S. S. KRESGE CO.", "5-10-25¢ STORE", "#8a1f26"], drug: ["REXALL", "SODA FOUNTAIN"],
      deptA: "MACY'S", deptB: "GIMBELS", diner: "LUNCHEONETTE", mTop: "NOW SHOWING", movie: "THE GOLD RUSH",
      sign: "gold", lamp: "globe", bulbs: 1, tree: 1, line: 1, neon: 0, dress: 1, plow: "truck20",
      cars: [["A", "#2f4a6b", "#1b1b1b"], ["T", "#1b1b1b"], ["A", "#5c2a2a", "#1b1b1b"], ["Ttour", "#1b1b1b"], ["A", "#3d5a3a", "#1b1b1b"], ["Ttruck", "#6b3d22"], ["A", "#cfc3a3", "#2b2b2b"]] },
    { nm: "1930s", dime: ["F. W. WOOLWORTH CO.", "5 AND 10 CENT STORE"], chain: ["SEARS, ROEBUCK AND CO.", "", "#1f3a5a"], drug: ["REXALL", "SODA FOUNTAIN"],
      deptA: "MACY'S", deptB: "GIMBELS", diner: "DINER", mTop: "NOW SHOWING", movie: "A CHRISTMAS CAROL",
      sign: "paint", lamp: "globe", bulbs: 1, tree: 1, line: 1, neon: 1, dress: 2, plow: "truck20",
      cars: [["c30", "#1f2a3a"], ["c30", "#6b2d2d"], ["c30", "#2f4a3a"], ["c30", "#1b1b1b"], ["c30", "#8a7a5a"], ["c30", "#3a3f6b"], ["c30", "#5a3a2a"]] },
    { nm: "1940s", dime: ["F. W. WOOLWORTH CO.", "5 AND 10 CENT STORE"], chain: ["J. C. PENNEY CO.", "", "#2b2a3a"], drug: ["REXALL", "SODA FOUNTAIN"],
      deptA: "MACY'S", deptB: "GIMBELS", diner: "DINER", mTop: "NOW SHOWING", movie: "IT'S A WONDERFUL LIFE",
      sign: "paint", lamp: "globe", bulbs: 1, tree: 1, line: 1, neon: 1, dress: 2, plow: "truck40",
      cars: [["c40", "#2f3a4a"], ["c40", "#7a2a2a"], ["c40w", "#6b5a3a"], ["c40", "#2f5a4a"], ["c40", "#1b1b1b"], ["c40p", "#3a5a7a"], ["c40", "#8a8270"]] },
    { nm: "1950s", dime: ["WOOLWORTH'S", "5 AND 10"], chain: ["W. T. GRANT CO.", "", "#7a1f26"], drug: ["REXALL", "SODA FOUNTAIN"],
      deptA: "MACY'S", deptB: "GIMBELS", diner: "DINER", mTop: "NOW SHOWING", movie: "WHITE CHRISTMAS",
      sign: "paint", lamp: "globe", bulbs: 1, tree: 1, line: 1, neon: 1, dress: 2, plow: "truck40", beacon: 1,
      cars: [["c50", "#e7a1a8", "#f3efe4"], ["c50", "#3fa7a0", "#f3efe4"], ["c50w", "#2f6b3a", "#f3efe4"], ["c50", "#f2e2a2", "#2a2a2a"], ["c50p", "#b3261e", "#b3261e"], ["c50", "#5c7fa3", "#e9e2cf"], ["c50", "#1b1b1b", "#c9ced3"]] },
    { nm: "1960s", dime: ["WOOLWORTH'S", "5 AND 10"], chain: ["SEARS", "", "#1f3a5a"], drug: ["REXALL", "SODA FOUNTAIN"],
      deptA: "MACY'S", deptB: "GIMBELS", diner: "DINER", mTop: "NOW SHOWING", movie: "BABES IN TOYLAND",
      sign: "paint", lamp: "cobra", bulbs: 1, tree: 1, line: 1, neon: 1, dress: 3, plow: "truck60", beacon: 1,
      cars: [["sedan", "#3fa7a0", "#f3efe4"], ["sedan", "#b3261e", "#f3efe4"], ["wagon", "#7a5a43", "#7a5a43", 1], ["sedan", "#e9e2cf", "#5c7fa3"], ["pickup", "#2f5d8a", "#2f5d8a", 1], ["bug", "#f2c94c"], ["wagon", "#2f6b3a", "#f3efe4"]] },
    { nm: "1970s", dime: ["WOOLWORTH", ""], chain: ["JCPenney", "", "#d64a2a"], drug: ["REXALL", "PHARMACY"],
      deptA: "MACY'S", deptB: "GIMBELS", diner: "DINER", mTop: "NOW SHOWING", movie: "SCROOGE",
      sign: "plastic", lamp: "cobra", bulbs: 1, tree: 1, line: 1, neon: 1, dress: 4, plow: "truck80", beacon: 2,
      cars: [["c70", "#8a5a2a", "#3b2a1c"], ["c70w", "#d8c9a3", "#d8c9a3", 1], ["bug", "#d97a1f"], ["c70", "#3f6b3a", "#e9e2cf"], ["c70", "#6b1f26", "#2a1a1a"], ["c70p", "#c9a64a", "#c9a64a", 1], ["c70", "#4a6b8a", "#2a2a2a"]] },
    { nm: "1980s", dime: ["WOOLWORTH", ""], chain: ["RADIO SHACK", "", "#c81e24"], drug: ["REXALL", "PHARMACY"],
      deptA: "MACY'S", deptB: "GIMBELS", diner: "DINER", mTop: "NOW SHOWING", movie: "A CHRISTMAS STORY",
      sign: "plastic", lamp: "cobra", bulbs: 2, tree: 1, line: 1, neon: 1, dress: 5, plow: "truck80", beacon: 2,
      cars: [["c80", "#9a2a2a"], ["c80w", "#6b4a3a", "#6b4a3a", 1], ["c80", "#c9ced3"], ["c80", "#2a3a5a"], ["c80p", "#1b1b1b", "#1b1b1b", 1], ["c80", "#e9e2cf"], ["c80w", "#2f4a3a", "#2f4a3a"]] }
  ];
  /* Christmas music of each decade, for the page's music player. 1900s to 1920s: real recordings of the time, now in the public
     domain in the US (UC Santa Barbara cylinder archive, Library of Congress National Jukebox). 1930s on: official YouTube uploads. */
  var UCSB = "https://cylinders.library.ucsb.edu/download.php?number=", LOCJ = "https://tile.loc.gov/storage-services/service/mbrsrs/mbrsjukebox/";
  function locj(f) { return LOCJ + f + "/" + f + ".mp3"; }
  var MUSIC = {
    "1900s": { files: [UCSB + "5161", UCSB + "2890", UCSB + "2977", UCSB + "11890", UCSB + "4391"], lens: [135.6, 130.1, 130.9, 255.0, 130.3] },
    "1910s": { files: [UCSB + "0679", UCSB + "0374", UCSB + "5372", UCSB + "10587", UCSB + "5985", locj("ucsb_victor_45145_01_b20829_02")], lens: [264.5, 230.8, 189.2, 178.1, 190.8, 189.0] },
    "1920s": { files: [UCSB + "12124", locj("ucsb_victor_19075_01_b27734_02"), locj("ucsb_victor_19153_01_b28490_02"), locj("ucsb_victor_73502_01_b26774_01"), locj("jvm_victor_73447_01_b26386_01")], lens: [281.7, 151.5, 187.1, 216.6, 189.3] },
    "1930s": { yt: ["PoluDha2hEM", "yOw9LPtTITA", "H0wIEMWMr98", "FBxa4rLaM6Q", "sNX4USbGLSA", "gBbDS76TyLs"] },
    "1940s": { yt: ["A4BCKe7tets", "v5ryZdpEHqM", "8QFyFBRPtnM", "5sy6ogvtszI", "156rN63gF38", "3GOHe4ehw5A"] },
    "1950s": { yt: ["oNh-aRxWU5A", "9C9SRWvfYlk", "OqCkGJxY_BM", "E8bgtToFRYs", "PwouhKWcOKY"] },
    "1960s": { yt: ["1TVscZqMwuk", "4YFGzdANJmw", "z_AEb78A1yw", "oGoFhyVtQfE", "fE9asL7_874", "7t6DhAkhpq8", "Vs9FPx3_Slk"] },
    "1970s": { yt: ["PB5c-KmxqQw", "X-R1uAlw9-Q", "lCpXMy5GalI", "6NsuVCkz6SI", "yw0IFPs1Umw"] },
    "1980s": { yt: ["vc2zBTQ4Bq0", "3WyJjm6Ikuo", "xEXKY1maRiw", "gRx4Hua8KRs", "_5tCZNNSv6E", "e01P7dQ14XE"] }
  };

  /* the row of shops, left to right; widths in design pixels; repeats if the screen is wider than 16:9 */
  var ROW = [
    { k: "dime", w: 160, h: 104, c: "#d9cdb1", sc: "#b3261e", gold: 1 },
    { k: "barber", w: 62, h: 96, c: "#7f8a96", sign: "BARBER", sc: "#24344d" },
    { k: "pin", w: 150, h: 106, c: "#3d5a4a", sc: "#22342b", gold: 1 },
    { k: "square", w: 100, h: 0 },
    { k: "bijou", w: 140, h: 100, c: "#6b2d3a", sign: "", sc: "#2b1418" },
    { k: "diner", w: 116, h: 84, c: "#b8c2c8", sign: "DINER", sc: "#c0362c" },
    { k: "chain", w: 130, h: 104, c: "#3f6e8c", sc: "#1f3a5a", aw: ["#c0392b", "#f6efe2"] },
    { k: "drug", w: 112, h: 106, c: "#e3d5b8", sc: "#1d4f8c" },
    { k: "dept", w: 170, h: 110, c: "#7a5a43", brick: 1, sc: "#8a1f26", gold: 1, star: 1 },
    { k: "dept", w: 178, h: 108, c: "#8c8578", sc: "#1f2a3a", gold: 1, b2: 1 }
  ];
  var GAP = 7;
  /* the era's names and looks on the row */
  function eraRow(E) {
    return ROW.map(function (b) {
      var o = {}; for (var p in b) o[p] = b[p];
      if (b.k === "dime") { o.sign = E.dime[0]; o.sub = E.dime[1]; }
      if (b.k === "chain") { o.sign = E.chain[0]; o.sub = E.chain[1]; o.sc = E.chain[2]; }
      if (b.k === "drug") { o.sign = E.drug[0]; o.sub = E.drug[1]; o.rex = /REXALL/.test(E.drug[0]); }
      if (b.k === "dept") { o.sign = b.b2 ? E.deptB : E.deptA; o.sub = "DEPARTMENT STORE"; }
      if (b.k === "diner") o.sign = E.diner;
      if (b.k === "pin") { o.sign = "PIN HQ"; o.sub = "PINS · TRADING"; o.pinLook = E.sign; }
      if (E.sign === "gold") { if (b.k === "chain") o.aw = ["#6b2d2d", "#efe6d0"]; if (b.k === "diner") { o.c = "#7a6a52"; } }
      if (E.sign === "plastic") { if (b.k === "chain") o.aw = null; if (b.k === "dept") o.brick = 0, o.c = b.b2 ? "#b8b0a2" : "#a8927a"; }
      if (b.k === "pin") {   /* Pin HQ dresses for its decade */
        if (E.sign === "gold") { o.c = "#3d5a4a"; o.sc = "#1d2e25"; o.gold = 1; }
        else if (E.sign === "paint") { o.c = "#efe3d2"; o.sc = "#3a2433"; o.gold = 0; o.neonPin = 1; }
        else { o.c = "#cfe8e0"; o.sc = "#fbf6f0"; o.gold = 0; }
      }
      return o;
    });
  }
  function layout(Wd, E) {
    var out = [], x = 12, i = 0, R = eraRow(E);
    while (x < Wd - 12) { var b = R[i % R.length], w = b.w; if (x + w > Wd - 12) w = Wd - 12 - x; if (w < 40) break;
      var o = {}; for (var p in b) o[p] = b[p]; o.x = x; o.w = w; o.i = i; out.push(o); x += w + GAP; i++; }
    return out;
  }
  /* lamp posts on the far sidewalk, between shops */
  function lamps(Wd, B) {   /* in the gaps between shops, about every 236 px, never in front of a sign */
    var L = [], G = []; for (var i = 1; i < B.length; i++) G.push(B[i].x - GAP / 2);
    for (var x = 150; x < Wd - 60; x += 236) { var best = null; G.forEach(function (g) { if (best == null || Math.abs(g - x) < Math.abs(best - x)) best = g; }); if (best != null && L.indexOf(best) < 0 && best > 30 && best < Wd - 30) L.push(best); }
    return L;
  }

  function Scene(Wd, d) {
    this.d = d = ((d | 0) % ERAS.length + ERAS.length) % ERAS.length; this.E = ERAS[d];
    this.Wd = Wd; this.B = layout(Wd, this.E); this.L = lamps(Wd, this.B); this.marq = []; this.tree = []; this.kettle = null;
  }
  /* ---------- still layer ---------- */
  Scene.prototype.paintStill = function (k, s, n) {
    var self = this, Wd = this.Wd, R = rng(1960), E = this.E;
    function Y(y) { return (BH - y); }
    k.save(); k.scale(s, s);
    k.clearRect(0, 0, Wd, BH);
    self.marq = []; self.tree = [];
    /* the street: far sidewalk, far curb, road, near snow bank, gilt lip */
    var g = k.createLinearGradient(0, Y(Y_ROAD1), 0, Y(Y_ROAD0));
    g.addColorStop(0, "#686c75"); g.addColorStop(1, "#555960");
    k.fillStyle = g; k.fillRect(0, Y(Y_ROAD1), Wd, Y_ROAD1 - Y_ROAD0);
    k.fillStyle = "rgba(255,255,255,.05)"; k.fillRect(0, Y(Y_MID + .8), Wd, 1.6);   /* worn centre line under the slush */
    var x;
    if (E.line) for (x = 0; x < Wd; x += 26) { k.fillStyle = "rgba(230,200,90," + (.35 + .2 * R()) + ")"; k.fillRect(x, Y(Y_MID + .6), 13, 1.2); }
    else for (x = 0; x < Wd; x += 6 + R() * 10) { k.fillStyle = "rgba(70,55,40," + (.12 + .12 * R()) + ")"; k.fillRect(x, Y(Y_MID + 1 + R() * 2), 4 + R() * 8, .9); }   /* hoof-packed ruts, no paint yet */
    k.fillStyle = "#8f9199"; k.fillRect(0, Y(Y_SW), Wd, Y_SW - Y_ROAD1);          /* granite curb */
    k.fillStyle = "#b9bcc2"; k.fillRect(0, Y(Y_SW), Wd, 1.4);
    g = k.createLinearGradient(0, Y(Y_BASE), 0, Y(Y_SW));
    g.addColorStop(0, "#c9ccd2"); g.addColorStop(1, "#aeb2b9");
    k.fillStyle = g; k.fillRect(0, Y(Y_BASE), Wd, Y_BASE - Y_SW);
    for (x = 0; x < Wd; x += 18) { k.fillStyle = "rgba(90,95,105,.25)"; k.fillRect(x, Y(Y_BASE), .8, Y_BASE - Y_SW); }
    for (x = 0; x < Wd; x += 9 + R() * 22) { k.fillStyle = "rgba(255,255,255," + (.55 + .35 * R()) + ")"; k.beginPath(); k.ellipse(x, Y(Y_SW + 2 + R() * 10), 6 + R() * 14, 1.3 + R() * 2, 0, 0, 6.283); k.fill(); }

    /* shops */
    this.B.forEach(function (b) { self.shop(k, b, R, n); });
    /* lamp posts */
    this.L.forEach(function (x) { self.lamp(k, x, n); });
    /* near snow bank along the bottom, then the gilt lip and end pilasters */
    k.fillStyle = "#e9eef5"; k.beginPath(); k.moveTo(0, Y(0)); k.lineTo(0, Y(30));
    for (x = 0; x <= Wd; x += 14) k.lineTo(x, Y(29 + 3 * Math.sin(x * .05) + 2 * R()));
    k.lineTo(Wd, Y(0)); k.closePath(); k.fill();
    g = k.createLinearGradient(0, Y(32), 0, Y(14)); g.addColorStop(0, "rgba(255,255,255,.9)"); g.addColorStop(1, "rgba(160,180,205,.0)");
    k.fillStyle = g; k.fillRect(0, Y(33), Wd, 19);
    /* a painted feel: soft light from above and a little brush grain over the buildings */
    var lg = k.createLinearGradient(0, 0, 0, Y(Y_BASE)); lg.addColorStop(0, "rgba(255,244,220,.10)"); lg.addColorStop(1, "rgba(40,30,60,.12)");
    k.globalCompositeOperation = "source-atop"; k.fillStyle = lg; k.fillRect(0, 0, Wd, Y(Y_BASE));
    var Rg = rng(31); for (var gi = 0; gi < Wd * 1.6; gi++) { var gx = Rg() * Wd, gy = Rg() * Y(Y_SW); k.fillStyle = Rg() < .5 ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.08)"; k.fillRect(gx, gy, 1.5 + Rg() * 3.5, .7 + Rg()); }
    k.globalCompositeOperation = "source-over";
    /* night: everything not lit sinks into blue dusk */
    if (n > 0) { k.globalCompositeOperation = "source-atop"; k.fillStyle = "rgba(14,20,48," + (.5 * n).toFixed(3) + ")"; k.fillRect(0, 0, Wd, BH); k.globalCompositeOperation = "source-over"; }
    /* lights go on top of the dusk */
    this.B.forEach(function (b) { self.lights(k, b, n); });
    this.L.forEach(function (x) { self.lampLight(k, x, n); });
    this.garlands(k, n);
    this.gilt(k);
    k.restore();
  };

  Scene.prototype.gilt = function (k) {
    var Wd = this.Wd;
    function Y(y) { return BH - y; }
    var g = k.createLinearGradient(0, Y(14), 0, Y(0));
    g.addColorStop(0, "#f8ebbd"); g.addColorStop(.25, "#d3b872"); g.addColorStop(.6, "#8a6a2a"); g.addColorStop(1, "#c9a65a");
    k.fillStyle = g; k.fillRect(0, Y(13), Wd, 13);
    k.fillStyle = "rgba(60,40,10,.5)"; k.fillRect(0, Y(13.5), Wd, 1);
    for (var x = 6; x < Wd; x += 12) { k.fillStyle = "rgba(255,240,190,.55)"; k.beginPath(); k.arc(x, Y(6.5), 2.2, 0, 6.283); k.fill(); k.fillStyle = "rgba(90,60,15,.45)"; k.beginPath(); k.arc(x + .8, Y(5.6), 2, 0, 6.283); k.fill(); }
    [[0, 1], [Wd - 9, -1]].forEach(function (p) {
      var x0 = p[0]; var h = BH - 4;
      g = k.createLinearGradient(x0, 0, x0 + 9, 0);
      g.addColorStop(0, p[1] > 0 ? "#7d6027" : "#f2dfa0"); g.addColorStop(.5, "#d8bd78"); g.addColorStop(1, p[1] > 0 ? "#f2dfa0" : "#7d6027");
      k.fillStyle = g; k.fillRect(x0, Y(h), 9, h);
      k.fillStyle = "#f8ebbd"; k.fillRect(x0 - 2, Y(h + 3), 13, 4);
      k.fillStyle = "#fff"; k.fillRect(x0 - 2, Y(h + 4.5), 13, 2);
    });
  };

  Scene.prototype.snowCap = function (k, x, y, w, d) {   /* lumpy snow along a ledge, top at y (screen), d deep */
    k.fillStyle = "#f4f7fb"; k.beginPath(); k.moveTo(x - 1, y + d * .4);
    for (var i = 0; i <= 8; i++) { var xx = x - 1 + (w + 2) * i / 8; k.lineTo(xx, y - d * (.55 + .45 * Math.sin(i * 2.1 + x))); }
    k.lineTo(x + w + 1, y + d * .4); k.quadraticCurveTo(x + w * .5, y + d * 1.1, x - 1, y + d * .4); k.fill();
    k.fillStyle = "rgba(150,170,200,.35)"; k.fillRect(x, y + d * .35, w, Math.max(.6, d * .25));
  };

  Scene.prototype.shop = function (k, b, R, n) {
    var self = this; function Y(y) { return BH - y; }
    var x = b.x, w = b.w, top = Y_BASE + b.h;
    if (b.k === "square") return this.square(k, b, R);
    /* facade */
    var g = k.createLinearGradient(x, 0, x + w, 0);
    g.addColorStop(0, shade(b.c, -.12)); g.addColorStop(.5, b.c); g.addColorStop(1, shade(b.c, -.2));
    k.fillStyle = g;
    if (b.k === "diner") { k.beginPath(); k.moveTo(x, Y(Y_BASE)); k.lineTo(x, Y(top - 10)); k.quadraticCurveTo(x, Y(top), x + 14, Y(top)); k.lineTo(x + w - 14, Y(top)); k.quadraticCurveTo(x + w, Y(top), x + w, Y(top - 10)); k.lineTo(x + w, Y(Y_BASE)); k.fill(); }
    else k.fillRect(x, Y(top), w, b.h);
    if (b.brick) { k.fillStyle = "rgba(40,15,8,.18)"; for (var yy = Y_BASE + 64; yy < top - 6; yy += 3.4) { k.fillRect(x, Y(yy), w, .6); var off = ((yy / 3.4) | 0) % 2 ? 3.5 : 0; for (var xx = x + off; xx < x + w; xx += 7) k.fillRect(xx, Y(yy + 3.4), .5, 3.4); } }
    if (b.k === "diner") { for (var yy2 = Y_BASE + 8; yy2 < top - 8; yy2 += 4) { k.fillStyle = "rgba(255,255,255," + (yy2 % 8 ? .22 : .08) + ")"; k.fillRect(x + 2, Y(yy2), w - 4, 1.4); } k.fillStyle = "#c0362c"; k.fillRect(x, Y(Y_BASE + 62), w, 4); }
    /* cornice and parapet */
    if (b.k !== "diner") {
      k.fillStyle = shade(b.c, -.35); k.fillRect(x - 2, Y(top), w + 4, 5);
      k.fillStyle = shade(b.c, .25); k.fillRect(x - 2, Y(top - 5), w + 4, 1.2);
      for (var dx = x + 3; dx < x + w - 2; dx += 6) { k.fillStyle = shade(b.c, -.45); k.fillRect(dx, Y(top - 5), 2, 2.4); }
      if (b.k === "dept") { k.fillStyle = shade(b.c, -.3); k.beginPath(); k.moveTo(x + w * .3, Y(top)); k.lineTo(x + w * .5, Y(top + 9)); k.lineTo(x + w * .7, Y(top)); k.fill(); this.snowCap(k, x + w * .32, Y(top + 6), w * .36, 3); }
    }
    this.snowCap(k, x - 2, Y(top + 1), w + 4, 3.2);
    /* Pin HQ's roof carries a stepped stand built for the hanukkiah (the menorah from hanukkah.js stands on it while it is up) */
    if (b.k === "pin") {
      var pw = 58, px = x + w / 2 - pw / 2, pc = shade(b.c, -.3);
      k.fillStyle = pc; k.fillRect(px, Y(top + MEN_PL - 3), pw, MEN_PL - 3);
      k.fillStyle = shade(b.c, -.15); k.fillRect(px + 6, Y(top + MEN_PL), pw - 12, 3);
      k.fillStyle = b.pinLook === "gold" ? "#d4b25a" : shade(b.c, .3); k.fillRect(px, Y(top + MEN_PL - 3), pw, 1.2); k.fillRect(px + 6, Y(top + MEN_PL), pw - 12, 1);
      for (var pi = 0; pi < 5; pi++) { k.fillStyle = shade(b.c, -.5); k.fillRect(px + 5 + pi * 11.5, Y(top + MEN_PL - 5), 4, 3); }
      this.snowCap(k, px, Y(top + MEN_PL - 2), pw, 2);
    }
    /* upper floor windows */
    var up0 = Y_BASE + 72, up1 = top - 10;
    b.win = [];
    if (up1 - up0 > 14 && b.k !== "bijou") {
      var nw = Math.max(1, Math.round(w / 34)), ww = Math.min(16, w / nw * .5), wh = Math.min(26, up1 - up0);
      for (var i = 0; i < nw; i++) {
        var cx = x + w * (i + .5) / nw, wx = cx - ww / 2, wy = Y(up0 + wh);
        k.fillStyle = shade(b.c, -.5); k.fillRect(wx - 1.5, wy - 1.5, ww + 3, wh + 3);
        k.fillStyle = "#53606e"; k.fillRect(wx, wy, ww, wh);
        k.fillStyle = "rgba(200,215,235,.35)"; k.beginPath(); k.moveTo(wx, wy + wh * .7); k.lineTo(wx + ww * .6, wy); k.lineTo(wx + ww, wy); k.lineTo(wx, wy + wh); k.fill();
        k.fillStyle = shade(b.c, -.55); k.fillRect(wx + ww / 2 - .5, wy, 1, wh); k.fillRect(wx, wy + wh / 2 - .5, ww, 1);
        k.fillStyle = "#e7e2d6"; k.fillRect(wx - 2.5, wy + wh, ww + 5, 2);
        this.snowCap(k, wx - 2.5, wy + wh, ww + 5, 1.6);
        b.win.push([wx, wy, ww, wh, hash(b.i, i) < .8]);
        if (hash(b.i + 3, i) < .45) this.wreath(k, cx, wy + wh * .5, Math.min(5, ww * .3));
      }
    }
    /* storefront */
    var sf0 = Y_BASE + 7, sf1 = Y_BASE + 46, sg0 = Y_BASE + 50, sg1 = Y_BASE + 63;
    k.fillStyle = shade(b.c, -.4); k.fillRect(x + 2, Y(Y_BASE + 7), w - 4, 7);           /* bulkhead */
    var doorW = 15, doorX = (b.i % 2) ? x + w - 9 - doorW : x + 9;
    if (b.k === "bijou") doorX = x + w / 2 - doorW;
    b.disp = [];
    var segs = b.k === "bijou" ? [[x + 6, x + 34], [x + w - 34, x + w - 6]] : (doorX < x + w / 2 ? [[doorX + doorW + 3, x + w - 5]] : [[x + 5, doorX - 3]]);
    if (b.k === "dept") segs = [[x + 5, x + w / 2 - 12], [x + w / 2 + 12, x + w - 5]], doorX = x + w / 2 - 9, doorW = 18;
    segs.forEach(function (sg) {
      var wx = sg[0], ww = sg[1] - sg[0], wy = Y(sf1), wh = sf1 - sf0;
      k.fillStyle = "#2a2016"; k.fillRect(wx - 1.5, wy - 1.5, ww + 3, wh + 3);
      k.fillStyle = "#4b5865"; k.fillRect(wx, wy, ww, wh);
      b.disp.push([wx, wy, ww, wh]);
      self.display(k, b, wx, wy, ww, wh, R);
      k.fillStyle = "rgba(220,235,255,.18)"; k.beginPath(); k.moveTo(wx + ww * .1, wy + wh); k.lineTo(wx + ww * .45, wy); k.lineTo(wx + ww * .6, wy); k.lineTo(wx + ww * .25, wy + wh); k.fill();
      k.fillStyle = "#2a2016"; for (var m = 1; m < Math.floor(ww / 26) + 1; m++) k.fillRect(wx + ww * m / (Math.floor(ww / 26) + 1) - .5, wy, 1, wh);
    });
    /* door */
    k.fillStyle = "#2a2016"; k.fillRect(doorX - 1.5, Y(Y_BASE + 40), doorW + 3, 40);
    k.fillStyle = b.k === "chain" ? "#7a2a22" : (b.k === "pin" ? shade(b.c, -.45) : "#3b2a1c"); k.fillRect(doorX, Y(Y_BASE + 38.5), doorW, 38.5);
    k.fillStyle = "#56677a"; k.fillRect(doorX + 2.5, Y(Y_BASE + 34), doorW - 5, 18);
    b.door = [doorX, doorW];
    this.wreath(k, doorX + doorW / 2, Y(Y_BASE + 26), 4.6);
    k.fillStyle = "#d8b457"; k.fillRect(doorX + doorW - 3.5, Y(Y_BASE + 18), 1.6, 1.6);
    /* transom and sign band */
    k.fillStyle = shade(b.c, -.3); k.fillRect(x, Y(sg0), w, sg0 - sf1);
    if (b.k !== "bijou") {
      var E = this.E, pl = E.sign === "plastic" && b.k !== "barber" && b.k !== "diner", gl = E.sign === "gold" || b.gold && E.sign !== "plastic";
      var band = pl ? "#f6f3ec" : b.sc, tc, font = SERIF, sx0 = x + w / 2, sw = w - 16;
      if (b.k === "diner" && E.neon) band = "#e9eef2";
      k.fillStyle = band; k.fillRect(x + 3, Y(sg1), w - 6, sg1 - sg0);
      k.strokeStyle = pl ? shade(b.sc, .1) : (gl ? "#e2c26e" : shade(b.sc, .35)); k.lineWidth = 1; k.strokeRect(x + 4.5, Y(sg1) + 1.5, w - 9, sg1 - sg0 - 3);
      if (pl) { tc = b.k === "pin" ? "#c86b8e" : (b.k === "drug" ? "#1d4f8c" : (b.k === "dept" && b.b2 ? "#1f2a3a" : (b.k === "dept" || b.k === "dime" ? "#c81e24" : b.sc))); font = SANS; }
      else if (gl) tc = "#f2d27a";
      else if (b.k === "pin") { tc = "#ff9cc4"; font = SANS; }
      else if (b.k === "drug" && b.rex) { tc = "#f59f1a"; font = SANS; }
      else { tc = "#f5efe0"; if (b.k === "dime" || b.k === "dept" || b.k === "chain") font = SANS; }
      if (b.star) { this.starShape(k, x + 14, Y(sg0 + 6.6), 4.6, pl ? "#c81e24" : "#e8322b"); sx0 += 6; sw -= 12; }
      if (!(b.k === "diner" && E.neon)) this.sign(k, b.sign, sx0, Y(sg0 + 6.6), sw, 9.5, tc, font);
      b.band = [x + 3, Y(sg1), w - 6, sg1 - sg0, pl, tc, font, sx0, sw];
      this.snowCap(k, x + 2, Y(sg1), w - 4, 2);
    }
    if (b.aw) this.awning(k, x + 3, Y(sf1 - 7), w - 6, b.aw);
    if (b.sub && up1 - up0 > 14) {   /* painted name on the upper wall */
      k.fillStyle = b.k === "drug" || b.k === "pin" && b.pinLook !== "gold" ? "rgba(29,79,140,.85)" : "rgba(250,236,200,.9)";
      if (b.k === "pin" && b.pinLook !== "gold") k.fillStyle = "rgba(150,80,120,.8)";
      this.sign(k, b.sub, x + w / 2, Y(top - 7), w - 14, 6, k.fillStyle, SERIF);
    }
    /* specials */
    if (b.k === "barber") this.pole(k, x + w - 6, Y(Y_BASE + 44), 22);
    if (b.k === "bijou") this.bijou(k, b);
    if (b.k === "diner") this.diner(k, b);
    if (b.k === "dept" && !b.b2 && !this.kettle) this.kettle = { x: x + w / 2 + 26 };
  };

  Scene.prototype.sign = function (k, t, cx, cy, maxW, px, col, font) {
    k.fillStyle = col; k.textAlign = "center"; k.textBaseline = "middle";
    var fs = px; k.font = "bold " + fs + "px " + font;
    var tw = k.measureText(t).width; if (tw > maxW) { fs = fs * maxW / tw; k.font = "bold " + fs + "px " + font; }
    k.fillText(t, cx, cy);
  };
  Scene.prototype.wreath = function (k, cx, cy, r) {
    k.strokeStyle = "#1f5a2c"; k.lineWidth = r * .7; k.beginPath(); k.arc(cx, cy, r * .75, 0, 6.283); k.stroke();
    k.strokeStyle = "#2f7a3c"; k.lineWidth = r * .3; k.beginPath(); k.arc(cx - r * .1, cy - r * .1, r * .75, 3.5, 5.6); k.stroke();
    k.fillStyle = "#d1262a"; for (var i = 0; i < 5; i++) { var a = i * 1.26 + .4; k.beginPath(); k.arc(cx + Math.cos(a) * r * .75, cy + Math.sin(a) * r * .75, r * .14, 0, 6.283); k.fill(); }
    k.fillStyle = "#c81e24"; k.beginPath(); k.moveTo(cx, cy + r * .75); k.lineTo(cx - r * .45, cy + r * 1.05); k.lineTo(cx - r * .3, cy + r * .45); k.lineTo(cx + r * .3, cy + r * .45); k.lineTo(cx + r * .45, cy + r * 1.05); k.closePath(); k.fill();
  };
  Scene.prototype.awning = function (k, x, y, w, col) {
    var d = 9, st = 8;
    for (var i = 0, xx = x; xx < x + w; xx += st, i++) {
      var ww = Math.min(st, x + w - xx);
      k.fillStyle = col[i % 2]; k.beginPath(); k.moveTo(xx, y - d); k.lineTo(xx + ww, y - d); k.lineTo(xx + ww + 2, y); k.lineTo(xx + 2, y); k.fill();
      k.beginPath(); k.moveTo(xx + 2, y); k.lineTo(xx + ww + 2, y); k.quadraticCurveTo(xx + ww / 2 + 2, y + 4.5, xx + 2, y); k.fill();
    }
    k.fillStyle = "rgba(0,0,0,.18)"; k.fillRect(x + 2, y, w, 1);
    this.snowCap(k, x - 1, y - d, w + 2, 2.6);
  };
  Scene.prototype.pole = function (k, x, y, h) {
    k.fillStyle = "#d9dde2"; k.fillRect(x - 3, y - 3, 6, 3); k.fillRect(x - 3, y + h, 6, 2.5);
    k.save(); k.beginPath(); k.rect(x - 2.2, y, 4.4, h); k.clip();
    k.fillStyle = "#f7f3ea"; k.fillRect(x - 2.2, y, 4.4, h);
    for (var i = -4; i < h; i += 5) { k.fillStyle = i % 10 ? "#c92a2a" : "#2a4fa8"; k.beginPath(); k.moveTo(x - 2.2, y + i); k.lineTo(x + 2.2, y + i - 3); k.lineTo(x + 2.2, y + i - 1); k.lineTo(x - 2.2, y + i + 2); k.fill(); }
    k.restore();
    k.fillStyle = "rgba(255,255,255,.35)"; k.fillRect(x - 1.6, y, 1, h);
  };
  Scene.prototype.display = function (k, b, wx, wy, ww, wh, R) {
    /* simple things in the window: shelves of colour, or one big thing for the toy shop and the bakery */
    var i, floor = wy + wh;
    k.fillStyle = "rgba(90,60,40,.6)"; k.fillRect(wx, floor - 3, ww, 3);
    if (b.k === "pin") {
      /* cork boards of enamel pins, and pin bags hanging in the window */
      k.fillStyle = "#b98a5a"; k.fillRect(wx + 3, wy + 4, ww * .55, wh - 9);
      k.strokeStyle = "#6b4a2a"; k.lineWidth = 1; k.strokeRect(wx + 3, wy + 4, ww * .55, wh - 9);
      var PC = ["#e8322b", "#2a6fdb", "#f5d33a", "#2f9e44", "#d6336c", "#f2f2e6", "#9b59b6", "#f59f1a"];
      for (var py = wy + 8; py < floor - 7; py += 5) for (var px = wx + 6; px < wx + 3 + ww * .55 - 3; px += 5) { k.fillStyle = PC[((px * 7 + py * 3) | 0) % 8]; k.beginPath(); k.arc(px + ((py | 0) % 2) * 1.5, py, 1.5, 0, 6.283); k.fill(); }
      for (i = 0; i < 2; i++) { var bx0 = wx + ww * .62 + i * ww * .19, bc = ["#f4c7d3", "#bfe3d8", "#d7c8f0"][(b.i + i) % 3]; k.strokeStyle = "#5a5a5a"; k.lineWidth = .5; k.beginPath(); k.moveTo(bx0 + 3, wy); k.lineTo(bx0 + 3, wy + 6); k.stroke(); k.fillStyle = bc; k.fillRect(bx0, wy + 6, 7, 11); k.fillStyle = "rgba(255,255,255,.5)"; k.fillRect(bx0 + 1, wy + 8, 5, 6); k.fillStyle = PC[(i * 3 + 1) % 8]; k.beginPath(); k.arc(bx0 + 2.5, wy + 10, 1, 0, 6.283); k.arc(bx0 + 4.8, wy + 12.5, 1, 0, 6.283); k.fill(); }
      return;
    }
    if (b.k === "chain") {
      /* a little train on a loop of track, a teddy, a rocking horse, a tree */
      k.fillStyle = "#3b2a1c"; k.fillRect(wx + 2, floor - 5, ww - 4, 1);
      var tx = wx + 6; ["#c0392b", "#2f6b3a", "#f2c94c", "#2a6fdb"].forEach(function (c, j) { k.fillStyle = c; k.fillRect(tx + j * 9, floor - 11 - (j ? 0 : 3), 8, j ? 6 : 9); k.fillStyle = "#222"; k.beginPath(); k.arc(tx + j * 9 + 2, floor - 5, 1.4, 0, 6.283); k.arc(tx + j * 9 + 6, floor - 5, 1.4, 0, 6.283); k.fill(); });
      k.fillStyle = "#9a6b3c"; k.beginPath(); k.arc(wx + ww - 18, floor - 12, 6, 0, 6.283); k.arc(wx + ww - 18, floor - 21, 4.3, 0, 6.283); k.arc(wx + ww - 22, floor - 24, 1.7, 0, 6.283); k.arc(wx + ww - 14, floor - 24, 1.7, 0, 6.283); k.fill();
      k.fillStyle = "#c0392b"; k.fillRect(wx + ww - 22, floor - 17, 8, 1.6);
      k.fillStyle = "#e8e0d0"; k.beginPath(); k.ellipse(wx + ww * .5, floor - 15, 7, 4, 0, 0, 6.283); k.fill(); k.fillRect(wx + ww * .5 + 4, floor - 22, 3, 8); k.strokeStyle = "#8a2a1f"; k.lineWidth = 1.5; k.beginPath(); k.arc(wx + ww * .5, floor - 14, 9, .3, 2.84); k.stroke();
      k.fillStyle = "#1f5a2c"; k.beginPath(); k.moveTo(wx + 12, wy + 4); k.lineTo(wx + 20, floor - 16); k.lineTo(wx + 4, floor - 16); k.fill();
      return;
    }
    if (b.k === "bakery") {
      for (i = 0; i < 3; i++) { var cx = wx + ww * (i + .5) / 3; k.fillStyle = "#e9dcc4"; k.fillRect(cx - 7, floor - 9, 14, 2); k.fillStyle = ["#f3e3e8", "#6b3d22", "#f6efe2"][i]; k.beginPath(); k.moveTo(cx - 6, floor - 9); k.lineTo(cx - 6, floor - 15); k.quadraticCurveTo(cx, floor - 19, cx + 6, floor - 15); k.lineTo(cx + 6, floor - 9); k.fill(); k.fillStyle = "#c0392b"; k.beginPath(); k.arc(cx, floor - 18, 1.3, 0, 6.283); k.fill(); }
      k.fillStyle = "#d9a35b"; for (i = 0; i < 6; i++) { k.beginPath(); k.ellipse(wx + 6 + i * (ww - 12) / 5, wy + 9, 3.5, 2, 0, 0, 6.283); k.fill(); }
      return;
    }
    if (b.k === "dept") {
      for (i = 0; i < 2; i++) { var mx = wx + ww * (i + .5) / 2, dc = i ? "#2a6f5a" : "#b3261e"; k.fillStyle = "#e9d6c0"; k.beginPath(); k.arc(mx, wy + 7, 2.6, 0, 6.283); k.fill(); k.fillStyle = dc; k.beginPath(); k.moveTo(mx - 3, wy + 10); k.lineTo(mx + 3, wy + 10); k.lineTo(mx + 7, floor - 7); k.lineTo(mx - 7, floor - 7); k.fill(); k.fillStyle = "#e9d6c0"; k.fillRect(mx - .6, floor - 7, 1.2, 4); }
      for (i = 0; i < 3; i++) { k.fillStyle = BULB[(i * 2 + 1) % 6]; k.fillRect(wx + 3 + i * 7, floor - 9, 6, 5); k.fillStyle = "#f5d33a"; k.fillRect(wx + 5.5 + i * 7, floor - 9, 1, 5); }
      return;
    }
    if (b.k === "bijou") { k.fillStyle = "#f2e6c8"; k.fillRect(wx + 3, wy + 4, ww - 6, wh - 9); k.fillStyle = "#b3261e"; k.fillRect(wx + 5, wy + 6, ww - 10, 6); k.fillStyle = "#2b3a6b"; k.fillRect(wx + 5, wy + 14, ww - 10, wh - 21); return; }
    /* shelves of small goods */
    for (var row = 0; row < 3; row++) {
      var yy = wy + 6 + row * (wh - 9) / 3;
      k.fillStyle = "rgba(60,40,25,.55)"; k.fillRect(wx + 1, yy + 6, ww - 2, 1);
      for (var xx = wx + 3; xx < wx + ww - 4; xx += 7 + R() * 6) { k.fillStyle = BULB[(R() * 7) | 0]; k.globalAlpha = .5; k.fillRect(xx, yy + 6 - (2 + R() * 4), 3 + R() * 2, 2 + R() * 4); }
      k.globalAlpha = 1;
    }
  };
  Scene.prototype.square = function (k, b, R) {
    function Y(y) { return BH - y; }
    var x = b.x, w = b.w, cx = x + w / 2;
    /* low stone wall and a snowy patch, the town tree */
    k.fillStyle = "#e9eef5"; k.beginPath(); k.moveTo(x - 4, Y(Y_BASE - 2)); k.quadraticCurveTo(cx, Y(Y_BASE + 12), x + w + 4, Y(Y_BASE - 2)); k.fill();
    k.fillStyle = "#7c7468"; k.fillRect(x, Y(Y_BASE + 7), w, 9); k.fillStyle = "rgba(0,0,0,.25)"; for (var i = x; i < x + w; i += 9) k.fillRect(i, Y(Y_BASE + 7), .7, 9);
    this.snowCap(k, x - 1, Y(Y_BASE + 7), w + 2, 2.4);
    k.fillStyle = "#5b3a22"; k.fillRect(cx - 3, Y(Y_BASE + 16), 6, 10);
    var tiers = 6, th = 100, base = Y_BASE + 14;
    for (i = 0; i < tiers; i++) {
      var y0 = base + i * th / tiers * .82, y1 = y0 + th / tiers * 1.5, hw = (w * .5) * (1 - i / tiers) + 4;
      k.fillStyle = i % 2 ? "#1f5a2c" : "#245f30";
      k.beginPath(); k.moveTo(cx - hw, Y(y0)); k.quadraticCurveTo(cx - hw * .5, Y(y0 - 3), cx, Y(y0 - 1)); k.quadraticCurveTo(cx + hw * .5, Y(y0 - 3), cx + hw, Y(y0)); k.lineTo(cx, Y(Math.min(y1, base + th))); k.closePath(); k.fill();
      this.snowCap(k, cx - hw * .7, Y(y0 + 3), hw * .5, 1.4); this.snowCap(k, cx + hw * .2, Y(y0 + 3.5), hw * .45, 1.2);
    }
    /* bulbs on the tree: kept for twinkling */
    var Rt = rng(77);
    this.treeLit = !!this.E.tree;
    for (i = 0; i < 46; i++) { var t = Rt(), yy = base + 4 + t * (th - 14), half = (w * .5) * (1 - (yy - base) / th) + 1; this.tree.push([cx + (Rt() * 2 - 1) * half * .85, Y(yy), BULB[i % 7]]); }
    /* star */
    this.star = [cx, Y(base + th + 3)];
    /* a bench */
    k.fillStyle = "#3b2a1c"; k.fillRect(x + 6, Y(Y_BASE + 1), 22, 2); k.fillRect(x + 7, Y(Y_BASE - 3), 1.6, 4); k.fillRect(x + 26, Y(Y_BASE - 3), 1.6, 4); this.snowCap(k, x + 6, Y(Y_BASE + 1), 22, 1.6);
  };
  Scene.prototype.bijou = function (k, b) {
    function Y(y) { return BH - y; }
    var x = b.x, w = b.w, top = Y_BASE + b.h;
    /* art deco facade lines */
    k.fillStyle = "rgba(255,220,170,.12)"; for (var i = 0; i < 5; i++) k.fillRect(x + w * .2 + i * w * .15, Y(top - 6), 2, b.h - 76);
    /* blade sign rising above the roof */
    var bx = x + w / 2 - 9, by0 = Y_BASE + 76, by1 = top + 18;
    k.fillStyle = "#2b1418"; k.fillRect(bx - 1.5, Y(by1 + 1.5), 21, by1 - by0 + 3);
    k.fillStyle = "#8a1f26"; k.fillRect(bx, Y(by1), 18, by1 - by0);
    k.fillStyle = "#f6e7b4"; k.textAlign = "center"; k.textBaseline = "middle"; k.font = "bold 11px " + SERIF;
    "BIJOU".split("").forEach(function (c, j) { k.fillText(c, bx + 9, Y(by1 - 7 - j * ((by1 - by0 - 8) / 5))); });
    this.blade = [bx, Y(by1), 18, by1 - by0];
    this.snowCap(k, bx - 1, Y(by1 + 1.5), 20, 2.4);
    /* marquee: a deep box over the doors with lettered board and chasing bulbs */
    var mx0 = x + 4, mx1 = x + w - 4, my0 = Y_BASE + 50, my1 = Y_BASE + 74;
    k.fillStyle = "#2b1418"; k.beginPath(); k.moveTo(mx0 - 4, Y(my0)); k.lineTo(mx1 + 4, Y(my0)); k.lineTo(mx1, Y(my1)); k.lineTo(mx0, Y(my1)); k.fill();
    k.fillStyle = "#f6efd8"; k.fillRect(mx0 + 5, Y(my1 - 4), mx1 - mx0 - 10, my1 - my0 - 9);
    this.sign(k, this.E.mTop, (mx0 + mx1) / 2, Y(my1 - 8), mx1 - mx0 - 18, 5.5, "#7a1a20", SANS);
    this.sign(k, this.E.movie, (mx0 + mx1) / 2, Y(my1 - 15.5), mx1 - mx0 - 16, 8, "#1a1a1a", SANS);
    this.snowCap(k, mx0 - 1, Y(my1), mx1 - mx0 + 2, 3);
    for (var bx2 = mx0 - 2; bx2 <= mx1 + 2; bx2 += 4.2) this.marq.push([bx2, Y(my0 + 1.6)]);
    for (var by = my0 + 4; by < my1 - 1; by += 4.2) { this.marq.push([mx0 - 3, Y(by)]); this.marq.push([mx1 + 3, Y(by)]); }
    /* ticket booth */
    k.fillStyle = "#c9a65a"; k.fillRect(x + w / 2 - 6, Y(Y_BASE + 30), 12, 23); k.fillStyle = "#53606e"; k.fillRect(x + w / 2 - 4, Y(Y_BASE + 28), 8, 9);
  };
  Scene.prototype.diner = function (k, b) {
    function Y(y) { return BH - y; }
    var x = b.x, w = b.w;
    if (!this.E.neon) { this.neon = null; return; }
    /* neon DINER on the roof */
    var nx = x + w / 2;
    k.fillStyle = "#3a2420"; k.fillRect(nx - 30, Y(Y_BASE + b.h + 16), 60, 15); k.fillRect(nx - 22, Y(Y_BASE + b.h + 1), 2, 2); k.fillRect(nx + 20, Y(Y_BASE + b.h + 1), 2, 2);
    this.neon = [nx, Y(Y_BASE + b.h + 8.5)];
    this.sign(k, "DINER", nx, Y(Y_BASE + b.h + 8.5), 54, 12, "#ff5d4d", SANS);
    this.snowCap(k, nx - 31, Y(Y_BASE + b.h + 16), 62, 2);
    /* the window band shows booths */
    k.fillStyle = "#c0362c"; this.disp && 0;
  };
  Scene.prototype.lampHead = function (x) {   /* where the light is, by the era's kind of street light */
    var L = this.E.lamp; return L === "gas" ? [x, Y_SW + 62, .7] : (L === "cobra" ? [x + 15, Y_SW + 86, 1.15] : [x, Y_SW + 78, 1]);
  };
  Scene.prototype.lamp = function (k, x, n) {
    function Y(y) { return BH - y; }
    var L = this.E.lamp;
    if (L === "gas") {   /* a gas lamp: slim iron post, ladder bar, four-paned lantern */
      k.fillStyle = "#1f2326"; k.fillRect(x - 1.2, Y(Y_SW + 56), 2.4, 56); k.fillRect(x - 3, Y(Y_SW + 5), 6, 5); k.fillRect(x - 6, Y(Y_SW + 52), 12, 1.4);
      k.beginPath(); k.moveTo(x - 4.5, Y(Y_SW + 57)); k.lineTo(x + 4.5, Y(Y_SW + 57)); k.lineTo(x + 6, Y(Y_SW + 67)); k.lineTo(x - 6, Y(Y_SW + 67)); k.closePath(); k.fill();
      k.fillStyle = "#e9e2c8"; k.beginPath(); k.moveTo(x - 3.6, Y(Y_SW + 58)); k.lineTo(x + 3.6, Y(Y_SW + 58)); k.lineTo(x + 4.8, Y(Y_SW + 66)); k.lineTo(x - 4.8, Y(Y_SW + 66)); k.closePath(); k.fill();
      k.fillStyle = "#1f2326"; k.fillRect(x - .4, Y(Y_SW + 66), .8, 8); k.beginPath(); k.moveTo(x - 7, Y(Y_SW + 67)); k.lineTo(x + 7, Y(Y_SW + 67)); k.lineTo(x, Y(Y_SW + 72)); k.closePath(); k.fill();
      this.snowCap(k, x - 6, Y(Y_SW + 69), 12, 1.6);
      this.wreath(k, x, Y(Y_SW + 40), 3.8);
      return;
    }
    if (L === "cobra") {   /* a tall pole with its arm out over the street */
      k.fillStyle = "#8d949b"; k.fillRect(x - 1.4, Y(Y_SW + 86), 2.8, 86); k.fillRect(x - 3, Y(Y_SW + 4), 6, 4);
      k.strokeStyle = "#8d949b"; k.lineWidth = 2; k.beginPath(); k.moveTo(x, Y(Y_SW + 84)); k.quadraticCurveTo(x + 2, Y(Y_SW + 90), x + 12, Y(Y_SW + 89)); k.stroke();
      k.fillStyle = "#a9b0b6"; k.beginPath(); k.ellipse(x + 15, Y(Y_SW + 88), 6, 2.4, 0, 0, 6.283); k.fill();
      this.snowCap(k, x + 9, Y(Y_SW + 90), 12, 1.4);
      /* a lit garland star on the pole */
      this.wreath(k, x, Y(Y_SW + 52), 4.4);
      return;
    }
    k.fillStyle = "#1f2326"; k.fillRect(x - 1.3, Y(Y_SW + 72), 2.6, 72); k.fillRect(x - 3, Y(Y_SW + 4), 6, 4);
    k.fillRect(x - 5, Y(Y_SW + 72), 10, 2);
    k.fillStyle = "#f3f1e6"; k.beginPath(); k.arc(x, Y(Y_SW + 78), 5.4, 0, 6.283); k.fill();
    k.fillStyle = "#1f2326"; k.fillRect(x - 2.5, Y(Y_SW + 84.5), 5, 2);
    this.snowCap(k, x - 3, Y(Y_SW + 84.5), 6, 1.4);
    /* wreath with a red bow on each post, a candy-cane stripe on alternate ones */
    this.wreath(k, x, Y(Y_SW + 50), 4.2);
    if ((x | 0) % 2) { k.fillStyle = "#f7f3ea"; k.fillRect(x - 1.6, Y(Y_SW + 40), 3.2, 30); k.fillStyle = "#c92a2a"; for (var i = 0; i < 30; i += 4) { k.beginPath(); k.moveTo(x - 1.6, Y(Y_SW + 10 + i)); k.lineTo(x + 1.6, Y(Y_SW + 12 + i)); k.lineTo(x + 1.6, Y(Y_SW + 13.5 + i)); k.lineTo(x - 1.6, Y(Y_SW + 11.5 + i)); k.fill(); } }
  };
  Scene.prototype.lampLight = function (k, x0, n) {
    function Y(y) { return BH - y; }
    var H = this.lampHead(x0), x = H[0], hy = H[1], st = H[2], gas = this.E.lamp === "gas", col = gas ? "255,214,140" : (this.E.lamp === "cobra" ? "255,226,190" : "255,236,180");
    var a = (.25 + .75 * n) * (gas ? .8 : 1), r = 26 * st, g = k.createRadialGradient(x, Y(hy), 0, x, Y(hy), r);
    g.addColorStop(0, "rgba(" + col + "," + (.55 * a) + ")"); g.addColorStop(1, "rgba(" + col + ",0)");
    k.fillStyle = g; k.fillRect(x - r, Y(hy + r), 2 * r, 2 * r);
    k.fillStyle = "rgba(255,248,220," + (.6 + .4 * n) + ")"; k.beginPath();
    if (gas) k.arc(x, Y(hy), 2.4, 0, 6.283); else if (this.E.lamp === "cobra") k.ellipse(x, Y(hy - 1.6), 4.4, 1.2, 0, 0, 6.283); else k.arc(x, Y(hy), 4.6, 0, 6.283);
    k.fill();
    if (n > .05) { /* pool of light on the sidewalk and the road */
      var py = gas ? Y_SW + 4 : (this.E.lamp === "cobra" ? Y_ROAD1 - 6 : Y_SW + 4), pr = 46 * st;
      g = k.createRadialGradient(x, Y(py), 0, x, Y(py), pr); g.addColorStop(0, "rgba(" + col + "," + (.32 * n * (gas ? .7 : 1)) + ")"); g.addColorStop(1, "rgba(" + col + ",0)");
      k.save(); k.translate(x, Y(py)); k.scale(1, .35); k.translate(-x, -Y(py)); k.fillStyle = g; k.fillRect(x - pr, Y(py + pr), 2 * pr, 2 * pr); k.restore();
    }
  };
  Scene.prototype.lights = function (k, b, n) {
    var self = this;
    if (b.k === "square") {   /* star glow; before electric lights the tree has glass ornaments and ribbon */
      if (!this.treeLit) this.tree.forEach(function (o, j) { k.fillStyle = ["#c81e24", "#e2c26e", "#c9ced3", "#2a6fdb"][j % 4]; k.beginPath(); k.arc(o[0], o[1], 1.5, 0, 6.283); k.fill(); k.fillStyle = "rgba(255,255,255,.6)"; k.fillRect(o[0] - .8, o[1] - .9, .7, .7); });
      if (this.star) { var g0 = k.createRadialGradient(this.star[0], this.star[1], 0, this.star[0], this.star[1], 14); g0.addColorStop(0, "rgba(255,240,170," + (.5 + .4 * n) + ")"); g0.addColorStop(1, "rgba(255,240,170,0)"); k.fillStyle = g0; k.fillRect(this.star[0] - 14, this.star[1] - 14, 28, 28); this.starShape(k, this.star[0], this.star[1], 5); }
      return;
    }
    /* windows: warm at night, softly lit by day */
    var lit = .18 + .82 * n;
    (b.disp || []).forEach(function (d) {
      k.fillStyle = "rgba(255,214,130," + (.16 * lit + .34 * n) + ")"; k.fillRect(d[0], d[1], d[2], d[3]);
      if (n > .05) { var g = k.createLinearGradient(0, d[1] + d[3], 0, d[1] + d[3] + 16); g.addColorStop(0, "rgba(255,210,130," + (.28 * n) + ")"); g.addColorStop(1, "rgba(255,210,130,0)"); k.fillStyle = g; k.fillRect(d[0] - 4, d[1] + d[3] + 9, d[2] + 8, 16); }
    });
    (b.win || []).forEach(function (w) {
      if (!w[4]) return;
      k.fillStyle = "rgba(255,206,120," + (.75 * n) + ")"; k.fillRect(w[0] + .5, w[1] + .5, w[2] - 1, w[3] - 1);
      if (n > .3) { k.fillStyle = "rgba(60,30,10," + (.5 * n) + ")"; k.fillRect(w[0] + w[2] / 2 - .5, w[1], 1, w[3]); k.fillRect(w[0], w[1] + w[3] / 2 - .5, w[2], 1); k.fillStyle = "rgba(255,240,200," + n + ")"; k.fillRect(w[0] + w[2] * .25 - .6, w[1] + w[3] - 5, 1.2, 4); }
    });
    if (b.door && n > .1) { k.fillStyle = "rgba(255,206,120," + (.6 * n) + ")"; k.fillRect(b.door[0] + 2.5, BH - (Y_BASE + 34), b.door[1] - 5, 18); }
    if (b.k === "bijou" && this.blade) { var bl = this.blade, g2 = k.createRadialGradient(bl[0] + 9, bl[1] + bl[3] / 2, 0, bl[0] + 9, bl[1] + bl[3] / 2, 30); g2.addColorStop(0, "rgba(255,90,80," + (.25 * (.4 + .6 * n)) + ")"); g2.addColorStop(1, "rgba(255,90,80,0)"); k.fillStyle = g2; k.fillRect(bl[0] - 22, bl[1] - 10, 62, bl[3] + 20); }
    if (b.band && (b.band[4] || b.neonPin)) {   /* lit plastic signs (1970s-80s), and Pin HQ's neon */
      var bd = b.band, gl = .25 + .75 * n;
      if (bd[4]) { k.fillStyle = "rgba(255,250,235," + (.55 * n) + ")"; k.fillRect(bd[0] + 1, bd[1] + 1, bd[2] - 2, bd[3] - 2); }
      if (b.neonPin) { var gp = k.createRadialGradient(bd[7], bd[1] + bd[3] / 2, 0, bd[7], bd[1] + bd[3] / 2, bd[8] * .6); gp.addColorStop(0, "rgba(255,120,170," + (.25 * gl) + ")"); gp.addColorStop(1, "rgba(255,120,170,0)"); k.fillStyle = gp; k.fillRect(bd[0] - 10, bd[1] - 14, bd[2] + 20, bd[3] + 28); }
      this.sign(k, b.sign, bd[7], bd[1] + bd[3] / 2 + .1, bd[8], 9.5, b.neonPin ? "rgba(255,176,210," + (.75 + .25 * n) + ")" : bd[5], bd[6]);
    }
    if (b.k === "diner" && this.neon) { var nn = this.neon, g3 = k.createRadialGradient(nn[0], nn[1], 0, nn[0], nn[1], 40); g3.addColorStop(0, "rgba(255,80,60," + (.18 + .3 * n) + ")"); g3.addColorStop(1, "rgba(255,80,60,0)"); k.fillStyle = g3; k.fillRect(nn[0] - 40, nn[1] - 20, 80, 40); this.sign(k, "DINER", nn[0], nn[1], 54, 12, "rgba(255,150,130," + (.6 + .4 * n) + ")", SANS); }
  };
  Scene.prototype.starShape = function (k, x, y, r, c) {
    k.fillStyle = c || "#ffe27a"; k.beginPath();
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; k.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
    k.closePath(); k.fill();
  };
  /* big-bulb garland swagged along each shop front, under the sign */
  Scene.prototype.garlands = function (k, n) {
    var self = this; function Y(y) { return BH - y; }
    this.B.forEach(function (b) {
      if (b.k === "square" || b.k === "bijou") return;
      var y0 = Y(Y_BASE + 49), x0 = b.x + 2, x1 = b.x + b.w - 2, sw = Math.max(2, Math.round(b.w / 34)), seg = (x1 - x0) / sw;
      var nb = self.E.bulbs;
      for (var i = 0; i < sw; i++) {
        var a = x0 + i * seg, c = a + seg / 2, e = a + seg;
        k.strokeStyle = "#1f4f29"; k.lineWidth = 3.2; k.beginPath(); k.moveTo(a, y0); k.quadraticCurveTo(c, y0 + 9, e, y0); k.stroke();
        k.strokeStyle = "#2f7a3c"; k.lineWidth = 1.2; k.beginPath(); k.moveTo(a, y0 - .8); k.quadraticCurveTo(c, y0 + 8, e, y0 - .8); k.stroke();
        if (!nb) { k.fillStyle = "#c81e24"; k.beginPath(); k.moveTo(a, y0 - 1); k.lineTo(a - 2.6, y0 - 3.4); k.lineTo(a - 2.6, y0 + 1.4); k.lineTo(a + 2.6, y0 - 3.4); k.lineTo(a + 2.6, y0 + 1.4); k.closePath(); k.fill(); k.fillRect(a - .8, y0, 1.6, 4); continue; }   /* red bows, before electric lights */
        var nj = nb === 2 ? 9 : 4;
        for (var j = 1; j < nj; j++) { var t = j / nj, bx = (1 - t) * (1 - t) * a + 2 * (1 - t) * t * c + t * t * e, by = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + 9) + t * t * y0; if (nb === 2) self.mini(k, bx, by + 1.2, BULB[(b.i * 5 + i * 3 + j) % 7], n); else self.bulb(k, bx, by + 2, BULB[(b.i * 3 + i * 3 + j) % 7], n, 1); }
      }
    });
  };
  Scene.prototype.mini = function (k, x, y, c, n) {   /* 1980s mini lights */
    var a = .35 + .65 * n; if (a > .05) { var A = hex(c), g = k.createRadialGradient(x, y, 0, x, y, 3.6); g.addColorStop(0, "rgba(" + A + "," + (.6 * a) + ")"); g.addColorStop(1, "rgba(" + A + ",0)"); k.fillStyle = g; k.fillRect(x - 3.6, y - 3.6, 7.2, 7.2); }
    k.fillStyle = mix(c, "#ffffff", .35); k.beginPath(); k.arc(x, y, .8, 0, 6.283); k.fill();
  };
  Scene.prototype.bulb = function (k, x, y, c, n, br) {
    var a = (.35 + .65 * n) * br;
    if (a > .05) { var g = k.createRadialGradient(x, y, 0, x, y, 6); var A = hex(c); g.addColorStop(0, "rgba(" + A + "," + (.55 * a) + ")"); g.addColorStop(1, "rgba(" + A + ",0)"); k.fillStyle = g; k.fillRect(x - 6, y - 6, 12, 12); }
    k.fillStyle = mix(c, "#ffffff", .25 * br); k.beginPath(); k.ellipse(x, y + .6, 1.3, 1.9, 0, 0, 6.283); k.fill();
    k.fillStyle = "#2c2c2c"; k.fillRect(x - .8, y - 1.6, 1.6, 1);
  };

  /* ---------- little pictures for the moving parts (made once per size and light) ---------- */
  function sprite(w, h, s, fn) { var c = mk(Math.ceil(w * s), Math.ceil(h * s)), k = c.getContext("2d"); k.scale(s, s); fn(k, w, h); return c; }
  var mk = function (w, h) { var c = document.createElement("canvas"); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
  function wheel(k, x, y, r) { k.fillStyle = "#151515"; k.beginPath(); k.arc(x, y, r, 0, 6.283); k.fill(); k.fillStyle = "#c9ced3"; k.beginPath(); k.arc(x, y, r * .5, 0, 6.283); k.fill(); k.fillStyle = "#7d838a"; k.beginPath(); k.arc(x, y, r * .2, 0, 6.283); k.fill(); }
  function snowTop(k, x, y, w, d) { k.fillStyle = "#f4f7fb"; k.beginPath(); k.moveTo(x, y + 1); for (var i = 0; i <= 6; i++) k.lineTo(x + w * i / 6, y - d * (.6 + .4 * Math.sin(i * 1.9 + x))); k.lineTo(x + w, y + 1); k.closePath(); k.fill(); }
  /* ---- the plows of each era (106 x 42, facing right; flipped for the far side) ---- */
  function plow60(k) {
    var W = 104, H = 40;
    k.fillStyle = "rgba(0,0,0,.3)"; k.beginPath(); k.ellipse(52, 39, 50, 2.4, 0, 0, 6.283); k.fill();
    /* dump body with sand spreader */
    k.fillStyle = "#c86414"; k.fillRect(6, 12, 50, 18); k.fillStyle = "#a8510d"; k.fillRect(6, 12, 50, 3); k.fillRect(6, 27, 50, 3);
    for (var i = 0; i < 4; i++) { k.fillStyle = "#b5590f"; k.fillRect(10 + i * 12, 15, 1.4, 12); }
    snowTop(k, 6, 12, 50, 2.5);
    k.fillStyle = "#3a3a3a"; k.fillRect(2, 26, 6, 6);
    /* cab */
    k.fillStyle = "#e07b1f"; k.beginPath(); k.moveTo(58, 30); k.lineTo(58, 8); k.quadraticCurveTo(58, 5, 62, 5); k.lineTo(74, 5); k.lineTo(78, 14); k.lineTo(86, 15); k.quadraticCurveTo(90, 16, 90, 20); k.lineTo(90, 30); k.closePath(); k.fill();
    k.fillStyle = "#9fc3d8"; k.beginPath(); k.moveTo(62, 8); k.lineTo(72, 8); k.lineTo(75.5, 14); k.lineTo(62, 14); k.fill();
    k.fillStyle = "rgba(255,255,255,.5)"; k.fillRect(63, 9, 2, 4);
    snowTop(k, 58, 5, 17, 2);
    k.fillStyle = "#d9d9d9"; k.fillRect(86, 18, 5, 6); k.fillStyle = "#fff6c8"; k.beginPath(); k.arc(89, 19.5, 1.6, 0, 6.283); k.fill();
    k.fillStyle = "#1a1a1a"; k.fillRect(56, 30, 36, 3);
    /* beacon on the cab roof (lit in the moving layer) */
    k.fillStyle = "#6b3d00"; k.fillRect(64, 2, 5, 3);
    /* blade: angled steel, yellow edge, snow rolling off */
    k.fillStyle = "#d6a21e"; k.beginPath(); k.moveTo(91, 18); k.lineTo(104, 22); k.lineTo(104, 36); k.lineTo(93, 38); k.closePath(); k.fill();
    k.fillStyle = "#8f6a10"; k.beginPath(); k.moveTo(93, 38); k.lineTo(104, 36); k.lineTo(104, 38); k.lineTo(94, 39.5); k.fill();
    k.fillStyle = "#3a3a3a"; k.fillRect(88, 26, 5, 2);
    k.fillStyle = "#f4f7fb"; k.beginPath(); k.moveTo(96, 25); k.quadraticCurveTo(102, 20, 104, 24); k.lineTo(104, 30); k.quadraticCurveTo(99, 29, 96, 25); k.fill();
    wheel(k, 22, 33, 6); wheel(k, 38, 33, 6); wheel(k, 76, 33, 6);
    k.fillStyle = "#f4f7fb"; k.fillRect(14, 30, 32, 1.4);
    k.fillStyle = "#222"; k.font = "bold 5px " + SANS; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("TOWN", 31, 21.5);
    return [W, H];
  }

  function spoke(k, x, y, r) {   /* wooden artillery wheel */
    k.fillStyle = "#1b1b1b"; k.beginPath(); k.arc(x, y, r, 0, 6.283); k.fill();
    k.fillStyle = "#6b4a2a"; k.beginPath(); k.arc(x, y, r - 1, 0, 6.283); k.fill();
    k.fillStyle = "#1b1b1b"; k.beginPath(); k.arc(x, y, r - 1.8, 0, 6.283); k.fill();
    k.strokeStyle = "#a07a4a"; k.lineWidth = .7; k.beginPath(); for (var i = 0; i < 10; i++) { var a = i * .628; k.moveTo(x, y); k.lineTo(x + Math.cos(a) * (r - 1.2), y + Math.sin(a) * (r - 1.2)); } k.stroke();
    k.fillStyle = "#c9a65a"; k.beginPath(); k.arc(x, y, r * .22, 0, 6.283); k.fill();
  }
  /* a horse facing right; x is its rump, g the ground; f picks the stride */
  function horse(k, x, g, col, f, sc) {
    sc = sc || 1; k.save(); k.translate(x, g); k.scale(sc, sc);
    var by = -13, d = shade(col, -.3), sw = f ? 2.6 : -2.6;
    k.strokeStyle = d; k.lineWidth = 1.9; k.lineCap = "round"; k.beginPath();
    k.moveTo(3, by + 3); k.lineTo(3 + sw, -.6); k.moveTo(6, by + 3); k.lineTo(6 - sw, -.6); k.moveTo(15, by + 3); k.lineTo(15 - sw, -.6); k.moveTo(18, by + 3); k.lineTo(18 + sw, -.6); k.stroke();
    k.fillStyle = "#1b1b1b"; [3 + sw, 6 - sw, 15 - sw, 18 + sw].forEach(function (lx) { k.fillRect(lx - 1.2, -1.6, 2.4, 1.6); });
    k.fillStyle = col; k.beginPath(); k.ellipse(10.5, by, 10.5, 4.8, 0, 0, 6.283); k.fill();
    k.beginPath(); k.moveTo(15, by - 3); k.lineTo(20, by - 11.5); k.lineTo(23.5, by - 10.5); k.lineTo(21, by + 1.5); k.closePath(); k.fill();
    k.beginPath(); k.ellipse(24.3, by - 9.6, 4, 2.1, .55, 0, 6.283); k.fill();
    k.fillStyle = d; k.beginPath(); k.moveTo(19.4, by - 12.4); k.lineTo(15, by - 3.5); k.lineTo(16.6, by - 3.5); k.lineTo(20.8, by - 11.2); k.fill(); k.fillRect(20.2, by - 14, 1.4, 2.4);
    k.beginPath(); k.moveTo(.6, by - 2); k.quadraticCurveTo(-3.5, by + 1, -2.4, by + 8); k.lineTo(-.8, by + 8); k.quadraticCurveTo(-1.6, by + 2, 1.4, by - .6); k.fill();
    k.fillStyle = "#7a1a20"; k.fillRect(16.5, by - 4, 2, 6); k.fillRect(6, by - 4.6, 2, 9.4);   /* collar and belly band */
    k.fillStyle = "#e2c26e"; for (var i = 0; i < 4; i++) { k.beginPath(); k.arc(7, by - 3 + i * 2.4, .8, 0, 6.283); k.fill(); }   /* sleigh bells */
    k.fillStyle = "#1b1b1b"; k.beginPath(); k.arc(24, by - 10.6, .5, 0, 6.283); k.fill();
    k.restore();
  }
  function rider(k, x, y, coat, hat) {   /* a seated driver: x,y is the seat */
    k.fillStyle = coat; k.beginPath(); k.moveTo(x - 3, y); k.lineTo(x - 2.4, y - 9); k.lineTo(x + 2.4, y - 9); k.lineTo(x + 4, y); k.fill();
    k.fillStyle = "#e8c4a0"; k.beginPath(); k.arc(x, y - 11.4, 2.4, 0, 6.283); k.fill();
    k.fillStyle = hat; if (hat === "#1b1b1b") { k.fillRect(x - 3.4, y - 13.6, 6.8, 1); k.fillRect(x - 2.2, y - 18, 4.4, 4.6); } else { k.fillRect(x - 3, y - 13.2, 6, 1); k.fillRect(x - 2.2, y - 15.2, 4.4, 2.4); }
    k.strokeStyle = "#3b2a1c"; k.lineWidth = .5; k.beginPath(); k.moveTo(x + 2, y - 6); k.lineTo(x + 18, y - 8); k.stroke();
  }
  function plowHorse(k, f) {   /* 1900s-1910s: a wooden wedge plow drawn by a team, the driver standing on it */
    k.fillStyle = "rgba(0,0,0,.3)"; k.beginPath(); k.ellipse(52, 39, 50, 2.2, 0, 0, 6.283); k.fill();
    k.fillStyle = "#7a5a3a"; k.beginPath(); k.moveTo(4, 39); k.lineTo(4, 27); k.lineTo(30, 27); k.lineTo(44, 39); k.closePath(); k.fill();
    k.fillStyle = "#5a3f26"; for (var i = 0; i < 3; i++) k.fillRect(4, 30 + i * 3, 30 + i * 3, .8);
    k.fillStyle = "#3a3a3a"; k.fillRect(30, 37, 14, 2);
    k.fillStyle = "#f4f7fb"; k.beginPath(); k.moveTo(32, 33); k.quadraticCurveTo(40, 28, 46, 33); k.lineTo(46, 39); k.lineTo(38, 39); k.fill();
    /* driver standing, long coat, reins */
    k.fillStyle = "#2b2b33"; k.beginPath(); k.moveTo(13, 27); k.lineTo(14, 13); k.lineTo(19, 13); k.lineTo(21, 27); k.fill();
    k.fillStyle = "#e8c4a0"; k.beginPath(); k.arc(16.5, 10.3, 2.6, 0, 6.283); k.fill();
    k.fillStyle = "#3b2a1c"; k.fillRect(13, 8.4, 7, 1); k.fillRect(14.2, 5.4, 4.6, 3.2);
    k.fillStyle = "#8a1f26"; k.fillRect(14, 13, 5, 1.8);
    k.strokeStyle = "#3b2a1c"; k.lineWidth = .6; k.beginPath(); k.moveTo(19.5, 17); k.lineTo(70, 22); k.moveTo(19.5, 17.5); k.lineTo(92, 21); k.stroke();
    k.strokeStyle = "#4a3a2a"; k.lineWidth = 1; k.beginPath(); k.moveTo(42, 33); k.lineTo(58, 31); k.stroke();
    horse(k, 56, 40, "#5a3a26", f, 1.45);
    horse(k, 60, 38.5, "#3b2a1c", !f, 1.4);
    k.fillStyle = "#222"; k.font = "bold 4.6px " + SERIF; k.textAlign = "center"; k.textBaseline = "middle"; k.fillStyle = "#f2e6c8"; k.fillText("TOWN", 18, 33);
  }
  function plow20(k) {   /* 1920s-30s: a dark truck with an open cab and a big V blade */
    k.fillStyle = "rgba(0,0,0,.3)"; k.beginPath(); k.ellipse(52, 39, 50, 2.2, 0, 0, 6.283); k.fill();
    k.fillStyle = "#2f4a32"; k.fillRect(6, 15, 46, 16); k.fillStyle = "#24392a"; k.fillRect(6, 15, 46, 2.4);
    snowTop(k, 6, 15, 46, 2.4);
    k.fillStyle = "#24392a"; k.fillRect(54, 6, 18, 2.2); k.fillRect(54, 6, 1.6, 18); k.fillRect(70.4, 6, 1.6, 10);
    snowTop(k, 54, 6, 18, 1.6);
    k.fillStyle = "#2f4a32"; k.fillRect(54, 17, 18, 14); k.beginPath(); k.moveTo(72, 31); k.lineTo(72, 15); k.lineTo(88, 16); k.lineTo(90, 31); k.fill();
    k.fillStyle = "#1b1b1b"; k.fillRect(86, 15, 3, 15);
    k.fillStyle = "#c9a65a"; k.beginPath(); k.arc(85, 14, 1.8, 0, 6.283); k.fill();
    k.fillStyle = "#2b2b2b"; k.beginPath(); k.arc(62, 18, 2.4, 0, 6.283); k.fill(); k.fillRect(59, 20, 6, 6);   /* driver */
    k.fillStyle = "#5a5a5a"; k.beginPath(); k.moveTo(90, 16); k.lineTo(104, 27); k.lineTo(90, 38); k.lineTo(93, 27); k.closePath(); k.fill();
    k.fillStyle = "#3a3a3a"; k.beginPath(); k.moveTo(90, 16); k.lineTo(93, 27); k.lineTo(90, 38); k.fill();
    k.fillStyle = "#f4f7fb"; k.beginPath(); k.moveTo(97, 20); k.quadraticCurveTo(104, 16, 105, 24); k.lineTo(101, 25); k.fill();
    spoke(k, 20, 32, 6.4); spoke(k, 38, 32, 6.4); spoke(k, 78, 32, 6.4);
    k.fillStyle = "#f2e6c8"; k.font = "bold 4.6px " + SERIF; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("HIGHWAY DEPT.", 29, 23);
  }
  function plow40(k) {   /* 1940s-50s: rounded cab and fat fenders */
    k.fillStyle = "rgba(0,0,0,.3)"; k.beginPath(); k.ellipse(52, 39, 50, 2.2, 0, 0, 6.283); k.fill();
    k.fillStyle = "#c8501a"; k.fillRect(6, 13, 48, 17); k.fillStyle = "#a8420f"; k.fillRect(6, 13, 48, 2.6);
    snowTop(k, 6, 13, 48, 2.4);
    k.fillStyle = "#d85a1e"; k.beginPath(); k.moveTo(56, 31); k.lineTo(56, 10); k.quadraticCurveTo(56, 4, 63, 4); k.lineTo(70, 4); k.quadraticCurveTo(76, 5, 77, 14); k.lineTo(86, 15); k.quadraticCurveTo(91, 17, 91, 23); k.lineTo(91, 31); k.closePath(); k.fill();
    k.fillStyle = "#9fc3d8"; k.beginPath(); k.moveTo(60, 13); k.lineTo(60, 9); k.quadraticCurveTo(61, 7, 64, 7); k.lineTo(70, 7); k.quadraticCurveTo(73, 8, 74, 13); k.closePath(); k.fill();
    snowTop(k, 58, 4, 16, 2);
    k.fillStyle = "#b8461a"; k.beginPath(); k.moveTo(70, 31); k.quadraticCurveTo(72, 21, 80, 21); k.quadraticCurveTo(88, 21, 90, 31); k.fill();
    k.fillStyle = "#e3e6ea"; k.fillRect(88, 17, 3, 9); k.fillStyle = "#fff6c8"; k.beginPath(); k.arc(86, 19, 1.7, 0, 6.283); k.fill();
    k.fillStyle = "#6b3d00"; k.fillRect(64, 1.5, 4, 2.6);
    k.fillStyle = "#c9c9c9"; k.beginPath(); k.moveTo(92, 17); k.lineTo(104, 21); k.lineTo(104, 36); k.lineTo(93, 38); k.closePath(); k.fill();
    k.fillStyle = "#8a8a8a"; k.fillRect(93, 36.4, 11, 2);
    k.fillStyle = "#f4f7fb"; k.beginPath(); k.moveTo(96, 24); k.quadraticCurveTo(102, 19, 104, 23); k.lineTo(104, 29); k.quadraticCurveTo(99, 28, 96, 24); k.fill();
    wheel(k, 22, 33, 6); wheel(k, 38, 33, 6); wheel(k, 80, 33, 6);
    k.fillStyle = "#222"; k.font = "bold 5px " + SANS; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("TOWN", 30, 22);
  }
  function plow80(k, col) {   /* 1970s-80s: a boxy truck, light bar on the roof, straight wide blade */
    k.fillStyle = "rgba(0,0,0,.3)"; k.beginPath(); k.ellipse(52, 39, 50, 2.2, 0, 0, 6.283); k.fill();
    k.fillStyle = col; k.fillRect(4, 12, 52, 19); k.fillStyle = shade(col, -.2); k.fillRect(4, 12, 52, 2.6); k.fillRect(4, 22, 52, 1);
    snowTop(k, 4, 12, 52, 2.6);
    k.fillStyle = shade(col, .08); k.beginPath(); k.moveTo(58, 31); k.lineTo(58, 6); k.lineTo(76, 6); k.lineTo(78, 15); k.lineTo(90, 15); k.lineTo(90, 31); k.closePath(); k.fill();
    k.fillStyle = "#9fc3d8"; k.beginPath(); k.moveTo(61, 14); k.lineTo(61, 8.5); k.lineTo(74.5, 8.5); k.lineTo(76, 14); k.fill();
    k.fillStyle = "#1b1b1b"; k.fillRect(86, 16, 4, 12); k.fillStyle = "#e3e6ea"; k.fillRect(85, 17, 5, 3);
    k.fillStyle = "#3a3a3a"; k.fillRect(60, 3.4, 16, 2.6);   /* light bar */
    k.fillStyle = "#2a2a2a"; k.fillRect(56, 31, 36, 2.4);
    k.fillStyle = "#e86a12"; k.fillRect(92, 15, 4, 23); k.fillStyle = "#c95a0f"; k.fillRect(96, 15, 8, 23); k.fillStyle = "#1b1b1b"; k.fillRect(95, 36.6, 9, 1.6);
    k.fillStyle = "#f4f7fb"; k.beginPath(); k.moveTo(98, 22); k.quadraticCurveTo(103, 16, 106, 21); k.lineTo(106, 29); k.quadraticCurveTo(101, 27, 98, 22); k.fill();
    wheel(k, 20, 33, 6.2); wheel(k, 36, 33, 6.2); wheel(k, 76, 33, 6.2);
    k.fillStyle = "#1b1b1b"; k.font = "bold 5px " + SANS; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("PUBLIC WORKS", 30, 18.5);
  }
  /* for each plow: how to draw it, where its blade throws snow, its beacon(s) and its headlight (fractions of 106 x 42) */
  var PLOWS = {
    horse: { draw: function (k, f) { plowHorse(k, f); }, legs: 1, blade: 44, light: null },
    truck20: { draw: function (k) { plow20(k); }, blade: 104, light: 85 },
    truck40: { draw: function (k) { plow40(k); }, blade: 104, light: 86, beacon: [66, 2.6] },
    truck60: { draw: function (k) { plow60(k); }, blade: 104, light: 90, beacon: [66.5, 2.5] },
    truck80: { draw: function (k, f, E) { plow80(k, E.nm === "1980s" ? "#f2b705" : "#e07b1f"); }, blade: 106, light: 87, bar: [62, 74, 4.6] }
  };

  /* ---- cars of each era (74 x 30, facing right) ---- */
  function car60(k, c) {
    k.fillStyle = "rgba(0,0,0,.28)"; k.beginPath(); k.ellipse(36, 27, 34, 2.2, 0, 0, 6.283); k.fill();
    if (c.kind === "bug") {
      k.fillStyle = c.body; k.beginPath(); k.moveTo(14, 24); k.quadraticCurveTo(14, 8, 34, 7); k.quadraticCurveTo(54, 8, 58, 24); k.closePath(); k.fill();
      k.fillStyle = "#9fc3d8"; k.beginPath(); k.moveTo(24, 15); k.quadraticCurveTo(28, 9.5, 34, 9.5); k.lineTo(34, 15); k.fill(); k.beginPath(); k.moveTo(36, 15); k.lineTo(36, 9.5); k.quadraticCurveTo(44, 10, 47, 15); k.fill();
      snowTop(k, 22, 8, 24, 2.4); wheel(k, 23, 24, 4.6); wheel(k, 50, 24, 4.6);
      k.fillStyle = "#fff6c8"; k.beginPath(); k.arc(57, 19, 1.5, 0, 6.283); k.fill();
      return;
    }
    var long = c.kind === "wagon";
    /* body with fins */
    k.fillStyle = c.body; k.beginPath(); k.moveTo(2, 23); k.lineTo(2, 15); k.lineTo(8, 13.5); k.lineTo(68, 14); k.quadraticCurveTo(72, 15, 72, 19); k.lineTo(72, 24); k.closePath(); k.fill();
    k.fillStyle = shade(c.body, -.2); k.beginPath(); k.moveTo(2, 15); k.lineTo(10, 11.5); k.lineTo(12, 14); k.fill();
    /* cabin */
    if (c.kind === "pickup") { k.fillStyle = c.roof; k.beginPath(); k.moveTo(40, 14); k.lineTo(43, 5); k.lineTo(55, 5); k.lineTo(58, 14); k.fill(); k.fillStyle = "#9fc3d8"; k.beginPath(); k.moveTo(44, 13); k.lineTo(46, 7); k.lineTo(54, 7); k.lineTo(55.5, 13); k.fill(); k.fillStyle = shade(c.body, -.25); k.fillRect(4, 12, 34, 2); snowTop(k, 43, 5, 12, 1.8); }
    else {
      var cx0 = long ? 10 : 18, cx1 = long ? 56 : 54;
      k.fillStyle = c.roof; k.beginPath(); k.moveTo(cx0 - 4, 14); k.lineTo(cx0, 5); k.lineTo(cx1 - 4, 5); k.lineTo(cx1 + 3, 14); k.fill();
      k.fillStyle = "#9fc3d8"; k.beginPath(); k.moveTo(cx0 - 1, 13); k.lineTo(cx0 + 1.5, 7); k.lineTo((cx0 + cx1) / 2 - 1, 7); k.lineTo((cx0 + cx1) / 2 - 1, 13); k.fill();
      k.beginPath(); k.moveTo((cx0 + cx1) / 2 + 1, 13); k.lineTo((cx0 + cx1) / 2 + 1, 7); k.lineTo(cx1 - 4.5, 7); k.lineTo(cx1 + .5, 13); k.fill();
      snowTop(k, cx0, 5, cx1 - cx0 - 4, 2.2);
    }
    k.fillStyle = "#e3e6ea"; k.fillRect(2, 19, 70, 1.3); k.fillRect(68, 21, 5, 3); k.fillRect(0, 21, 4, 3);
    if (c.fifty) { k.fillStyle = c.roof; k.beginPath(); k.moveTo(14, 16.4); k.lineTo(64, 15.6); k.lineTo(64, 18.6); k.lineTo(22, 18.6); k.closePath(); k.fill(); k.fillStyle = "#e3e6ea"; k.fillRect(66, 16, 6, 4.6); }   /* two-tone side spear, big chrome grille */
    k.fillStyle = "#fff6c8"; k.beginPath(); k.arc(70.5, 17, 1.6, 0, 6.283); k.fill(); k.fillStyle = "#c81e24"; k.fillRect(2, 15.5, 1.6, 2.6);
    wheel(k, 16, 24, 4.8); wheel(k, 58, 24, 4.8);
    if (c.tree) {   /* a Christmas tree tied on top, or in the bed */
      var tx = c.kind === "pickup" ? 6 : 14, ty = c.kind === "pickup" ? 12 : 4.5;
      k.fillStyle = "#1f5a2c"; k.beginPath(); k.moveTo(tx, ty); k.quadraticCurveTo(tx + 14, ty - 7, tx + 32, ty - 1.5); k.lineTo(tx + 32, ty + .5); k.quadraticCurveTo(tx + 14, ty + 1.5, tx, ty + 1); k.fill();
      k.fillStyle = "#5b3a22"; k.fillRect(tx + 32, ty - 1.2, 4, 1.6);
      k.strokeStyle = "#c9b48a"; k.lineWidth = .6; k.beginPath(); k.moveTo(tx + 10, ty - 3); k.lineTo(tx + 10, ty + 3); k.moveTo(tx + 22, ty - 3); k.lineTo(tx + 22, ty + 3); k.stroke();
      snowTop(k, tx + 4, ty - 3, 22, 1.4);
    }
  }

  function sleigh(k, c, f) {   /* a horse-drawn cutter with a driver */
    k.fillStyle = "rgba(0,0,0,.25)"; k.beginPath(); k.ellipse(38, 28.4, 34, 1.8, 0, 0, 6.283); k.fill();
    k.strokeStyle = "#2b2018"; k.lineWidth = 1.2; k.beginPath(); k.moveTo(4, 27.5); k.lineTo(32, 27.5); k.quadraticCurveTo(38, 27, 36, 21); k.stroke();
    k.lineWidth = .8; k.beginPath(); k.moveTo(10, 27.5); k.lineTo(11, 23); k.moveTo(26, 27.5); k.lineTo(25, 23); k.stroke();
    k.fillStyle = c[1]; k.beginPath(); k.moveTo(5, 23.5); k.lineTo(4, 12); k.quadraticCurveTo(5, 9, 9, 9.5); k.lineTo(10, 16); k.lineTo(24, 16); k.quadraticCurveTo(33, 15, 34, 19); k.quadraticCurveTo(33, 23.5, 28, 23.5); k.closePath(); k.fill();
    k.strokeStyle = "#e2c26e"; k.lineWidth = .6; k.beginPath(); k.moveTo(6, 21.5); k.lineTo(29, 21.5); k.stroke();
    rider(k, 13, 16, c[2] || "#2b2b33", f2(c));
    k.fillStyle = "#8a1f26"; k.fillRect(9, 14.5, 14, 3);   /* lap robe */
    snowTop(k, 4, 9.5, 5, 1.2);
    k.strokeStyle = "#3b2a1c"; k.lineWidth = .8; k.beginPath(); k.moveTo(30, 19); k.lineTo(52, 17); k.stroke();
    horse(k, 44, 28.8, c[0] === "#1b1b1b" ? "#2b2018" : (c[0] === "#8a5a1f" ? "#d9d3c4" : "#6b4a2e"), f, 1);
  }
  function f2(c) { return c[0] === "#2f5a3a" || c[0] === "#6b2d3a" ? "#1b1b1b" : "#3b2a1c"; }
  function early(k, c) {   /* 1900s runabout, Model T sedan / touring / truck, Model A */
    var K = c[0], col = c[1], A = K === "A", g = 28.8, r = A ? 5 : 5.6;
    k.fillStyle = "rgba(0,0,0,.25)"; k.beginPath(); k.ellipse(36, 28.4, 33, 1.8, 0, 0, 6.283); k.fill();
    if (K === "runabout") {   /* a high-wheeled buggy-style motor car, tiller steering */
      k.fillStyle = col; k.fillRect(14, 15, 40, 6); k.fillRect(16, 9, 9, 7);
      k.fillStyle = "#8a1f26"; k.fillRect(17, 10, 7, 4);
      rider(k, 28, 15, "#2b2b33", "#1b1b1b");
      k.strokeStyle = "#1b1b1b"; k.lineWidth = .8; k.beginPath(); k.moveTo(36, 10); k.lineTo(40, 15); k.stroke();
      k.fillStyle = "#c9a65a"; k.beginPath(); k.arc(55, 15, 1.6, 0, 6.283); k.fill();
      spoke(k, 18, 22.5, 6.3); spoke(k, 50, 22.5, 6.3);
      return;
    }
    /* fenders and running board */
    k.fillStyle = "#1b1b1b";
    k.beginPath(); k.moveTo(8, 24); k.quadraticCurveTo(10, 16.5, 16, 16.5); k.quadraticCurveTo(22, 16.5, 25, 22.5); k.lineTo(47, 22.5); k.quadraticCurveTo(49, 16.5, 56, 16.5); k.quadraticCurveTo(63, 16.5, 65, 23); k.lineTo(65, 24); k.closePath(); k.fill();
    /* hood and radiator */
    k.fillStyle = col; k.beginPath(); k.moveTo(42, 21); k.lineTo(42, 12); k.lineTo(A ? 64 : 61, 12.5); k.lineTo(A ? 64 : 61, 20); k.closePath(); k.fill();
    k.fillStyle = A ? "#c9ced3" : "#b08a3a"; k.fillRect(A ? 63.5 : 60.5, 10.5, 2.6, 10.5);
    k.fillStyle = A ? "#e3e6ea" : "#c9a65a"; k.beginPath(); k.arc(A ? 66 : 63.5, 13, 1.7, 0, 6.283); k.fill();
    if (K === "Ttruck") {   /* a delivery truck with a box */
      k.fillStyle = col; k.fillRect(4, 6, 26, 16); k.fillStyle = shade(col, -.2); k.fillRect(4, 6, 26, 1.6);
      k.fillStyle = "#f2e6c8"; k.font = "bold 4.2px " + SERIF; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("DELIVERY", 17, 14);
      snowTop(k, 4, 6, 26, 1.8);
      k.fillStyle = "#1b1b1b"; k.fillRect(30, 6, 12, 1.6); k.fillRect(30, 6, 1.2, 15); k.fillRect(40.8, 6, 1.2, 8);
      k.fillStyle = col; k.fillRect(30, 14, 12, 8);
    } else if (K === "Ttour") {   /* touring car, top up */
      k.fillStyle = col; k.fillRect(6, 13, 36, 9);
      k.fillStyle = "#2b2b2b"; k.beginPath(); k.moveTo(8, 13); k.lineTo(10, 5); k.lineTo(38, 5); k.lineTo(41, 13); k.fill();
      k.fillStyle = "#9fc3d8"; k.fillRect(38.5, 6, 1.4, 6.6);
      k.fillStyle = "#e8c4a0"; k.beginPath(); k.arc(32, 9.6, 2, 0, 6.283); k.fill();
      snowTop(k, 10, 5, 28, 1.8);
    } else {   /* closed sedan: tall in a T, lower and rounder in an A */
      var rt = A ? 4.5 : 2.2;
      k.fillStyle = A && c[2] ? c[2] : col; k.beginPath(); k.moveTo(8, 22); k.lineTo(8, rt + 3); k.quadraticCurveTo(8, rt, 12, rt); k.lineTo(39, rt); k.quadraticCurveTo(43, rt, 43, rt + 3); k.lineTo(43, 22); k.closePath(); k.fill();
      k.fillStyle = col; k.fillRect(7, 14, 36, 8);
      k.fillStyle = "#9fc3d8"; k.fillRect(11, rt + 2.4, 9, 6.4); k.fillRect(22.5, rt + 2.4, 8, 6.4); k.fillRect(33, rt + 2.4, 7.4, 6.4);
      k.fillStyle = "rgba(255,255,255,.4)"; k.fillRect(12, rt + 3, 1.6, 4);
      snowTop(k, 9, rt, 33, 2);
    }
    if (A) { wheel(k, 16, 24, r); wheel(k, 56, 24, r); } else { spoke(k, 16, 23.6, r); spoke(k, 56, 23.6, r); }
  }
  function rounded(k, c) {   /* 1930s and 1940s */
    var K = c[0], col = c[1], f40 = K.indexOf("c40") === 0, wagon = K === "c40w", pick = K === "c40p";
    k.fillStyle = "rgba(0,0,0,.28)"; k.beginPath(); k.ellipse(36, 27, 34, 2.2, 0, 0, 6.283); k.fill();
    k.fillStyle = col; k.beginPath();
    if (pick) { k.moveTo(3, 24); k.lineTo(3, 14); k.lineTo(36, 14); k.lineTo(37, 5.5); k.quadraticCurveTo(38, 4, 44, 4); k.lineTo(47, 4); k.quadraticCurveTo(50, 5, 51, 13); k.lineTo(66, 14); k.quadraticCurveTo(71, 15, 71, 20); k.lineTo(71, 24); }
    else if (wagon) { k.moveTo(3, 24); k.lineTo(3, 6); k.quadraticCurveTo(3, 4, 7, 4); k.lineTo(42, 4); k.quadraticCurveTo(47, 5, 50, 13); k.lineTo(66, 14); k.quadraticCurveTo(71, 15, 71, 20); k.lineTo(71, 24); }
    else { k.moveTo(3, 24); k.lineTo(3, 19); k.quadraticCurveTo(5, 12, 15, 11); k.quadraticCurveTo(f40 ? 18 : 17, 3.4, 29, 3.4); k.lineTo(38, 3.4); k.quadraticCurveTo(45, 4, 49, 13); k.lineTo(66, f40 ? 13.4 : 13); k.quadraticCurveTo(71, 14.5, 71, 19); k.lineTo(71, 24); }
    k.closePath(); k.fill();
    if (wagon) { k.fillStyle = "#b07a42"; k.fillRect(5, 6, 34, 14); k.strokeStyle = "#6b4a2a"; k.lineWidth = .8; for (var i = 0; i < 4; i++) k.strokeRect(5 + i * 8.5, 6, 8.5, 14); }
    if (pick) { k.fillStyle = shade(col, -.25); k.fillRect(4, 12, 31, 2); }
    /* windows */
    k.fillStyle = "#9fc3d8";
    if (pick) { k.beginPath(); k.moveTo(39, 12.5); k.lineTo(39.5, 6.5); k.lineTo(47, 6.5); k.quadraticCurveTo(48.6, 9, 48.6, 12.5); k.fill(); }
    else if (wagon) { k.fillRect(8, 6.4, 9, 6); k.fillRect(20, 6.4, 9, 6); k.fillRect(31, 6.4, 8, 6); k.beginPath(); k.moveTo(41, 12.5); k.lineTo(41, 6.4); k.lineTo(44, 6.4); k.quadraticCurveTo(47, 8, 47.6, 12.5); k.fill(); }
    else { k.beginPath(); k.moveTo(18, 12.5); k.quadraticCurveTo(20, 6, 28, 6); k.lineTo(31.5, 6); k.lineTo(31.5, 12.5); k.fill(); k.beginPath(); k.moveTo(33.5, 12.5); k.lineTo(33.5, 6); k.lineTo(38, 6); k.quadraticCurveTo(44, 7, 46.5, 12.5); k.fill(); }
    /* fenders: separate in the 30s, swelling into the body in the 40s */
    k.fillStyle = f40 ? shade(col, -.12) : "#1b1b1b";
    k.beginPath(); k.moveTo(6, 24.5); k.quadraticCurveTo(8, f40 ? 15.5 : 14.5, 16, f40 ? 15.5 : 14.5); k.quadraticCurveTo(24, f40 ? 15.5 : 14.5, 27, 24.5); k.fill();
    k.beginPath(); k.moveTo(46, 24.5); k.quadraticCurveTo(48, f40 ? 15.5 : 14, 57, f40 ? 15.5 : 14); k.quadraticCurveTo(67, f40 ? 15.5 : 14, 70, 23.5); k.lineTo(70, 24.5); k.fill();
    if (!f40) { k.fillStyle = "#1b1b1b"; k.fillRect(26, 23, 21, 1.6); }
    /* grille, lamps, bumpers */
    k.fillStyle = "#c9ced3"; if (f40) for (i = 0; i < 4; i++) k.fillRect(66, 16 + i * 1.8, 5.4, .9); else k.fillRect(68.5, 12.6, 2.4, 9.4);
    k.fillStyle = "#e3e6ea"; k.fillRect(67, 23, 6, 2.2); k.fillRect(1, 23, 4, 2.2);
    k.fillStyle = "#fff6c8"; k.beginPath(); k.arc(f40 ? 66.5 : 64, f40 ? 15.6 : 14, f40 ? 1.5 : 2, 0, 6.283); k.fill();
    k.fillStyle = "#c81e24"; k.fillRect(3, 17, 1.4, 2.2);
    wheel(k, 16, 24.4, 4.8); wheel(k, 57, 24.4, 4.8);
    if (!pick) snowTop(k, wagon ? 4 : 19, wagon ? 4 : 3.4, wagon ? 38 : 22, 2.2); else snowTop(k, 38, 4, 11, 1.8);
    if (c[3]) treeOn(k, pick ? 6 : 12, pick ? 12 : 3.4, pick);
  }
  function boxy(k, c) {   /* 1970s and 1980s */
    var K = c[0], col = c[1], e80 = K.indexOf("c80") === 0, wagon = /w$/.test(K), pick = /p$/.test(K), i;
    k.fillStyle = "rgba(0,0,0,.28)"; k.beginPath(); k.ellipse(36, 27, 34, 2.2, 0, 0, 6.283); k.fill();
    var x0 = e80 && !wagon && !pick ? 7 : 1, x1 = e80 && !wagon && !pick ? 67 : 73;
    k.fillStyle = col; k.beginPath(); k.moveTo(x0, 24); k.lineTo(x0, 14.5); k.lineTo(x1 - 1, 14); k.lineTo(x1, 16); k.lineTo(x1, 24); k.closePath(); k.fill();
    if (wagon) { k.fillStyle = e80 ? "#7a4a26" : "#8a5a30"; k.fillRect(x0 + 1, 16, x1 - x0 - 2, 5); k.fillStyle = "#e2d2b0"; k.fillRect(x0 + 1, 15.5, x1 - x0 - 2, .7); k.fillRect(x0 + 1, 21, x1 - x0 - 2, .7); }
    /* cabin */
    var c0, c1, roof = c[2] || col;
    if (pick) { c0 = 40; c1 = 57; k.fillStyle = col; k.beginPath(); k.moveTo(c0, 14); k.lineTo(c0 + 1, 5); k.lineTo(c1 - 3, 5); k.lineTo(c1, 14); k.fill(); k.fillStyle = "#9fc3d8"; k.beginPath(); k.moveTo(c0 + 2.5, 13); k.lineTo(c0 + 3, 7); k.lineTo(c1 - 4, 7); k.lineTo(c1 - 1.6, 13); k.fill(); k.fillStyle = shade(col, -.25); k.fillRect(3, 12.4, 36, 2); snowTop(k, c0 + 1, 5, c1 - c0 - 4, 1.8); }
    else {
      c0 = wagon ? x0 + 2 : (e80 ? x0 + 4 : 15); c1 = e80 ? 50 : 52;
      var hatch = e80 && !wagon;
      k.fillStyle = roof; k.beginPath(); k.moveTo(c0, 14.5); k.lineTo(hatch ? c0 + 4 : c0 + 1.4, 4.6); k.lineTo(c1 - 6, 4.6); k.lineTo(c1, 14); k.closePath(); k.fill();
      if (!e80 && !wagon) { k.fillStyle = col; k.fillRect(c0 + 15, 5.6, 7, 8.4); }   /* vinyl roof over the body colour */
      k.fillStyle = "#9fc3d8";
      if (!e80 && !wagon) { k.beginPath(); k.moveTo(c0 + 3, 13.4); k.lineTo(c0 + 4, 6.6); k.lineTo(c0 + 12, 6.6); k.lineTo(c0 + 12, 13.4); k.fill(); k.fillRect(c0 + 15.6, 6.6, 6, 2.4); k.beginPath(); k.moveTo(c0 + 23, 13.4); k.lineTo(c0 + 23, 6.6); k.lineTo(c1 - 6.6, 6.6); k.lineTo(c1 - 1.6, 13.4); k.fill(); }
      else { var nwin = wagon ? 3 : 2, ww = (c1 - c0 - 10) / nwin; for (i = 0; i < nwin; i++) k.fillRect(c0 + (hatch ? 6 : 3) + i * ww, 6.4, ww - 2, 7); k.beginPath(); k.moveTo(c1 - 6, 13.4); k.lineTo(c1 - 6, 6.4); k.lineTo(c1 - 6.6, 6.4); k.lineTo(c1 - 1.6, 13.4); k.fill(); }
      snowTop(k, c0 + 2, 4.6, c1 - c0 - 8, 2.2);
    }
    /* bumpers, square lamps, side trim */
    k.fillStyle = e80 ? "#2a2a2a" : "#e3e6ea"; k.fillRect(x1 - 2, 21.4, 4, 3); k.fillRect(x0 - 2, 21.4, 4, 3);
    k.fillStyle = "#e3e6ea"; k.fillRect(x0 + 1, 18.6, x1 - x0 - 2, .8);
    k.fillStyle = "#fff6c8"; k.fillRect(x1 - 2.4, 15.6, 2.2, 2.4); k.fillStyle = "#c81e24"; k.fillRect(x0, 15.6, 1.8, 2.6);
    wheel(k, x0 + 13, 24.2, e80 ? 4.4 : 4.8); wheel(k, x1 - 13, 24.2, e80 ? 4.4 : 4.8);
    if (c[3]) treeOn(k, pick ? 6 : c0 + 1, pick ? 12 : 4.6, pick);
  }
  function treeOn(k, tx, ty, bed) {   /* a Christmas tree tied on the roof, or lying in the bed */
    k.fillStyle = "#1f5a2c"; k.beginPath(); k.moveTo(tx, ty); k.quadraticCurveTo(tx + 14, ty - 7, tx + 32, ty - 1.5); k.lineTo(tx + 32, ty + .5); k.quadraticCurveTo(tx + 14, ty + 1.5, tx, ty + 1); k.fill();
    k.fillStyle = "#5b3a22"; k.fillRect(tx + 32, ty - 1.2, 4, 1.6);
    k.strokeStyle = "#c9b48a"; k.lineWidth = .6; k.beginPath(); k.moveTo(tx + 10, ty - 3); k.lineTo(tx + 10, ty + 3); k.moveTo(tx + 22, ty - 3); k.lineTo(tx + 22, ty + 3); k.stroke();
    snowTop(k, tx + 4, ty - 3, 22, 1.4);
  }
  function drawCar(k, c, f) {
    var K = c[0];
    if (K === "sleigh") return sleigh(k, c, f);
    if (K === "runabout" || K === "A" || K.charAt(0) === "T") return early(k, c);
    if (K.indexOf("c30") === 0 || K.indexOf("c40") === 0) return rounded(k, c);
    if (K.indexOf("c70") === 0 || K.indexOf("c80") === 0) return boxy(k, c);
    var kind = { c50: "sedan", c50w: "wagon", c50p: "pickup" }[K] || K;
    return car60(k, { kind: kind, body: c[1], roof: c[2] || c[1], tree: c[3], fifty: K.indexOf("c50") === 0 });
  }
  /* shoppers: 30 px tall, two walking poses; what they carry stays the same through the decades, their clothes change */
  var PEOPLE = [
    { coat: "#b3261e", hat: "#2a2a2a", carry: "bags", skirt: 1 },
    { coat: "#6b4f35", hat: "#3b2a1c", carry: "gift", hatk: "fedora" },
    { coat: "#2a3f66", hat: "#c92a2a", carry: "gift", kid: 1 },
    { coat: "#2f6b3a", hat: "#e8e0d0", carry: "bags", skirt: 1 },
    { coat: "#3b3b3b", hat: "#3b2a1c", carry: "tree", hatk: "fedora" },
    { coat: "#c8a26a", hat: "#7a1a20", carry: "bags", skirt: 1 },
    { coat: "#5a3a6b", hat: "#2a2a2a", carry: "sled", kid: 1 },
    { coat: "#20364d", hat: "#20364d", carry: "gift", hatk: "fedora" },
    { coat: "#9c2f4a", hat: "#f2f2e6", carry: "muff", skirt: 1 },
    { coat: "#4f5d3a", hat: "#4f5d3a", carry: "bags", hatk: "fedora" },
    { coat: "#d65a31", hat: "#2a2a2a", carry: "none", kid: 1 }
  ];
  /* coat colours by period: dark wool early on, earth tones in the 70s, brights in the 80s */
  var COATS = [
    ["#2b2b33", "#3b2a1c", "#2a3f66", "#3d4a3a", "#1f1f24", "#5a3a2a", "#4a2a3a", "#20283a", "#6b2a3a", "#3a3a2a", "#7a3a2a"],
    ["#2b2b33", "#5a4a3a", "#2a3f66", "#3d5a4a", "#1f1f24", "#8a6a4a", "#5a3a6b", "#20283a", "#7a2a3a", "#4f5d3a", "#9a4a2a"],
    null, null,
    ["#c8702a", "#6b4a2a", "#d9a42a", "#4a6b3a", "#8a4a2a", "#b38a5a", "#c84a2a", "#3a4a6b", "#9a5a3a", "#5a6b3a", "#e0902a"],
    ["#2fa7a0", "#5a3a8a", "#e0457a", "#2a6fdb", "#1f1f24", "#f2c94c", "#8a2a9a", "#c81e24", "#2fa7a0", "#3a3a3a", "#f59f1a"]
  ];
  function drawPerson(k, p, f, dr) {
    var sc = p.kid ? .7 : 1, H = 30, old = dr === 0, twen = dr === 1, mod = dr >= 4;
    k.save(); k.translate(8, H); k.scale(sc, sc); k.translate(-8, -30);
    var sw = f ? 2.2 : -2.2, longSk = p.skirt && old, pants = p.skirt && mod && !p.kid;
    var skirt = p.skirt && !pants;
    k.fillStyle = "rgba(0,0,0,.25)"; k.beginPath(); k.ellipse(8, 29.6, 5, 1, 0, 0, 6.283); k.fill();
    /* legs */
    k.strokeStyle = skirt ? "#d8c3a8" : (pants ? shade(p.coat, -.4) : "#2b2b2b"); if (longSk) k.strokeStyle = "#1b1b1b"; k.lineWidth = 2; k.lineCap = "round";
    var lsw = longSk ? sw * .4 : sw;
    k.beginPath(); k.moveTo(7.2, 19); k.lineTo(7.2 + lsw, 28.5); k.moveTo(8.8, 19); k.lineTo(8.8 - lsw, 28.5); k.stroke();
    k.fillStyle = mod && !skirt ? "#5a3a2a" : "#1b1b1b"; k.fillRect(6.2 + lsw, 28, 2.4, 1.6); k.fillRect(7.8 - lsw, 28, 2.4, 1.6);
    /* coat: ankle length for women early on, knee length for the men; a quilted jacket by the 70s and 80s */
    var bot = longSk ? 28 : (old && !p.kid ? 23 : 21), puff = mod && !p.skirt && !p.kid;
    k.fillStyle = p.coat; k.beginPath(); k.moveTo(5, 9); k.lineTo(11, 9);
    if (puff) { k.lineTo(11.8, 17.5); k.lineTo(4.2, 17.5); }
    else { k.lineTo(skirt ? (longSk ? 13.2 : 12.5) : 11.4, bot); k.lineTo(skirt ? (longSk ? 2.8 : 3.5) : 4.6, bot); }
    k.closePath(); k.fill();
    if (puff) { k.fillStyle = shade(p.coat, -.2); for (var q = 11; q < 17; q += 2.2) k.fillRect(4.6, q, 7, .6); k.strokeStyle = "#2a3a5a"; k.lineWidth = 2; k.beginPath(); k.moveTo(7.2, 17.5); k.lineTo(7.2, 19.5); k.moveTo(8.8, 17.5); k.lineTo(8.8, 19.5); k.stroke(); }
    else { k.fillStyle = shade(p.coat, -.25); k.fillRect(7.6, 9, .8, bot - 9); }
    if (old && skirt) { k.fillStyle = "#e8e0d0"; k.fillRect(longSk ? 2.8 : 3.5, bot - 1.2, longSk ? 10.4 : 9, 1.2); }   /* fur hem */
    k.fillStyle = "#f4f7fb"; k.fillRect(5, 9, 6, 1);
    /* scarf, head, hat */
    k.fillStyle = BULB[(p.coat.charCodeAt(2)) % 7]; k.fillRect(5.4, 8, 5.2, 1.8);
    k.fillStyle = "#e8c4a0"; k.beginPath(); k.arc(8, 5.6, 2.6, 0, 6.283); k.fill();
    k.fillStyle = p.hat;
    if (p.hatk === "fedora") {
      if (old) { k.fillStyle = "#1b1b1b"; k.fillRect(4.4, 3.2, 7.2, 1); k.fillRect(5.6, -1.6, 4.8, 5); }   /* top hat */
      else if (twen) { k.beginPath(); k.ellipse(8, 3.6, 3.6, 1.1, 0, 0, 6.283); k.fill(); k.beginPath(); k.arc(8, 3.2, 2.5, Math.PI, 0); k.fill(); }   /* bowler */
      else if (mod) { k.beginPath(); k.arc(8, 4.6, 2.9, Math.PI, 0); k.fill(); k.fillRect(5.1, 4, 5.8, 1.2); }   /* knit cap */
      else { k.fillRect(4.6, 3.2, 6.8, 1); k.fillRect(5.8, .9, 4.4, 2.6); }
    } else if (skirt && old) { k.beginPath(); k.ellipse(8, 3, 5, 1.4, -.1, 0, 6.283); k.fill(); k.fillRect(6, .4, 4.6, 2.4); k.strokeStyle = "#e8e0d0"; k.lineWidth = .7; k.beginPath(); k.moveTo(9.6, 1.6); k.quadraticCurveTo(13, -1.5, 12, 3); k.stroke(); }   /* wide hat with a plume */
    else if (skirt && twen) { k.beginPath(); k.arc(8, 4.4, 3.1, Math.PI, 0); k.fill(); k.fillRect(4.6, 4, 6.8, 1.3); }   /* cloche */
    else if (mod && dr === 5 && skirt) { k.fillStyle = "#e8e0d0"; k.beginPath(); k.arc(5.4, 5.6, 1.4, 0, 6.283); k.arc(10.6, 5.6, 1.4, 0, 6.283); k.fill(); k.strokeStyle = "#e8e0d0"; k.lineWidth = .8; k.beginPath(); k.arc(8, 5, 2.9, Math.PI, 0); k.stroke(); }   /* earmuffs */
    else { k.beginPath(); k.arc(8, 4.6, 2.9, Math.PI, 0); k.fill(); k.beginPath(); k.arc(8, 1.4, 1.1, 0, 6.283); k.fill(); }
    /* arm and what they carry */
    k.strokeStyle = shade(p.coat, -.1); k.lineWidth = 1.8; k.beginPath(); k.moveTo(10.4, 10.5); k.lineTo(11.6 + (f ? .6 : -.6), 16.5); k.stroke();
    if (p.carry === "bags") { k.fillStyle = "#c8a26a"; k.fillRect(10.8, 15.5, 4.2, 5.2); k.fillStyle = "#b3261e"; k.fillRect(10.8, 15.5, 4.2, 1.1); k.strokeStyle = "#6b4f35"; k.lineWidth = .5; k.beginPath(); k.arc(12.9, 15.5, 1.2, Math.PI, 0); k.stroke(); }
    if (p.carry === "gift") { k.fillStyle = "#2f6b3a"; k.fillRect(9.5, 11.5, 6, 5); k.fillStyle = "#e8322b"; k.fillRect(12.1, 11.5, 1, 5); k.fillRect(9.5, 13.5, 6, 1); k.fillStyle = "#c92a2a"; k.fillRect(9.4, 7.6, 6, 4); k.fillStyle = "#f5d33a"; k.fillRect(12, 7.6, .9, 4); }
    if (p.carry === "tree") { k.fillStyle = "#1f5a2c"; k.beginPath(); k.moveTo(4, 9.5); k.quadraticCurveTo(13, 2, 22, 6); k.lineTo(22, 8); k.quadraticCurveTo(13, 6.5, 4, 11); k.fill(); }
    if (p.carry === "sled") { k.strokeStyle = "#7a1a20"; k.lineWidth = .6; k.beginPath(); k.moveTo(11.6, 16.5); k.lineTo(-4, 27); k.stroke(); k.fillStyle = "#9a6b3c"; k.fillRect(-14, 26, 11, 1.6); k.fillStyle = "#7a1a20"; k.fillRect(-14, 27.8, 11, .8); }
    if (p.carry === "muff") { k.fillStyle = "#f2f2e6"; k.beginPath(); k.ellipse(8, 14.5, 3, 1.8, 0, 0, 6.283); k.fill(); }
    k.restore();
  }
  /* the bell ringer by the department store, two bell poses */
  function drawRinger(k, f) {
    k.fillStyle = "rgba(0,0,0,.25)"; k.beginPath(); k.ellipse(10, 29.6, 9, 1, 0, 0, 6.283); k.fill();
    k.fillStyle = "#2b2b2b"; k.fillRect(13.5, 15, 1, 15); k.fillRect(19.5, 15, 1, 15); k.fillRect(13, 14, 8, 1);
    k.fillStyle = "#c81e24"; k.beginPath(); k.moveTo(13.5, 15); k.lineTo(20.5, 15); k.lineTo(20, 22); k.lineTo(14, 22); k.fill();
    k.fillStyle = "#1b1b1b"; k.fillRect(3, 27.5, 2.6, 2); k.fillRect(6.5, 27.5, 2.6, 2);
    k.fillStyle = "#20364d"; k.beginPath(); k.moveTo(3, 9); k.lineTo(9, 9); k.lineTo(10, 28); k.lineTo(2, 28); k.fill();
    k.fillStyle = "#e8c4a0"; k.beginPath(); k.arc(6, 5.6, 2.6, 0, 6.283); k.fill(); k.fillStyle = "#20364d"; k.fillRect(3.2, 2.4, 5.6, 2); k.fillStyle = "#c81e24"; k.fillRect(3.2, 3.8, 5.6, .6);
    k.strokeStyle = "#20364d"; k.lineWidth = 1.8; k.beginPath(); k.moveTo(8.5, 10.5); k.lineTo(f ? 11.5 : 10.5, f ? 7 : 9.5); k.stroke();
    k.fillStyle = "#e2c26e"; k.beginPath(); k.arc(f ? 12 : 11, f ? 6 : 9, 1.4, 0, 6.283); k.fill();
  }
  function tint(c, n) { if (n <= 0) return c; var k = c.getContext("2d"); k.globalCompositeOperation = "source-atop"; k.fillStyle = "rgba(14,20,48," + (.42 * n) + ")"; k.fillRect(0, 0, c.width, c.height); k.globalCompositeOperation = "source-over"; return c; }
  function flip(c) { var o = mk(c.width, c.height), k = o.getContext("2d"); k.translate(c.width, 0); k.scale(-1, 1); k.drawImage(c, 0, 0); return o; }

  Scene.prototype.makeSprites = function (s, n) {
    var S = { s: s };
    var E = this.E, P = PLOWS[E.plow], dr = E.dress, cl = COATS[dr];
    S.P = P;
    S.plowR = [tint(sprite(106, 42, s, function (k) { P.draw(k, 0, E); }), n)]; S.plowR.push(P.legs ? tint(sprite(106, 42, s, function (k) { P.draw(k, 1, E); }), n) : S.plowR[0]);
    S.plowL = S.plowR.map(flip);
    S.carR = []; S.carL = [];
    E.cars.forEach(function (c) { var leg = c[0] === "sleigh", r0 = tint(sprite(74, 30, s, function (k) { drawCar(k, c, 0); }), n), r1 = leg ? tint(sprite(74, 30, s, function (k) { drawCar(k, c, 1); }), n) : r0; S.carR.push([r0, r1]); S.carL.push([flip(r0), leg ? flip(r1) : null]); });
    S.carL.forEach(function (l) { if (!l[1]) l[1] = l[0]; });
    S.ppl = PEOPLE.map(function (p0, j) { var p = p0; if (cl) { p = {}; for (var q in p0) p[q] = p0[q]; p.coat = cl[j % cl.length]; }
      var a = tint(sprite(24, 32, s, function (k) { k.translate(6, 0); drawPerson(k, p, 0, dr); }), n), b = tint(sprite(24, 32, s, function (k) { k.translate(6, 0); drawPerson(k, p, 1, dr); }), n); return [a, b, flip(a), flip(b)]; });
    S.ring = [tint(sprite(24, 32, s, function (k) { drawRinger(k, 0); }), n), tint(sprite(24, 32, s, function (k) { drawRinger(k, 1); }), n)];
    S.snow = mk(180, 1); S.snowK = S.snow.getContext("2d"); S.snowI = S.snowK.createImageData(180, 1);
    S.trk = mk(180, 1); S.trkK = S.trk.getContext("2d"); S.trkI = S.trkK.createImageData(180, 1);
    this.S = S;
  };

  /* ---------- the moving layer, for time t (seconds on the shared clock) ---------- */
  Scene.prototype.timing = function (t) {
    var Wd = this.Wd, VP = (Wd + 260) / 46, T = {};
    T.cyc = ((t % CYC) + CYC) % CYC; T.vp = VP;
    /* near lane, plow going right from the cycle start; far lane, going left from half a cycle */
    T.near = T.cyc; T.far = (T.cyc + CYC / 2) % CYC;
    return T;
  };
  /* how deep the snow lies at x in a lane (0 bare, 1 full): it builds from the moment the plow passed */
  function depth(since) { return clamp(since / (CYC * .8), 0, 1); }
  Scene.prototype.paintMove = function (k, t, n, still) {
    var S = this.S, s = S.s, Wd = this.Wd, T = this.timing(t), self = this;
    function Y(y) { return BH - y; }
    k.setTransform(1, 0, 0, 1, 0, 0); k.clearRect(0, 0, k.canvas.width, k.canvas.height); k.setTransform(s, 0, 0, s, 0, 0);
    var VP = T.vp, i;
    /* the snow on the road, as two stretched one-pixel rows (soft edges come for free) */
    function laneRow(phase, dir) {
      var D = S.snowI.data, Tk = S.trkI.data, sum = 0;
      for (i = 0; i < 180; i++) {
        var x = (i + .5) / 180 * Wd, xx = dir > 0 ? x + 130 : (Wd - x) + 130, pass = xx / VP, since = phase >= pass ? phase - pass : phase - pass + CYC, d = depth(since);
        sum += d;
        var a = Math.round(235 * (.22 + .78 * d));
        D[i * 4] = 238; D[i * 4 + 1] = 242; D[i * 4 + 2] = 248; D[i * 4 + 3] = a;
        Tk[i * 4] = 90; Tk[i * 4 + 1] = 96; Tk[i * 4 + 2] = 108; Tk[i * 4 + 3] = Math.round(a * .45 * (1 - .6 * d));
      }
      S.snowK.putImageData(S.snowI, 0, 0); S.trkK.putImageData(S.trkI, 0, 0);
      return sum / 180;
    }
    var dn = laneRow(T.near, 1); k.drawImage(S.snow, 0, Y(Y_MID), Wd, Y_MID - Y_ROAD0); k.drawImage(S.trk, 0, Y(Y_NEAR + 6), Wd, 2.2); k.drawImage(S.trk, 0, Y(Y_NEAR + 1.5), Wd, 2.2);
    var df = laneRow(T.far, -1); k.drawImage(S.snow, 0, Y(Y_ROAD1), Wd, Y_ROAD1 - Y_MID); k.drawImage(S.trk, 0, Y(Y_FAR + 7), Wd, 2); k.drawImage(S.trk, 0, Y(Y_FAR + 2.5), Wd, 2);
    var clear = 1 - (dn + df) / 2;
    /* shoppers on the far sidewalk: more come out once the street is cleared */
    var want = 4 + 7 * clamp((clear - .25) / .6, 0, 1), list = [];
    for (i = 0; i < S.ppl.length; i++) {
      var al = clamp(want - i, 0, 1); if (al <= 0) continue;
      var v = (i % 2 ? -1 : 1) * (9 + (i * 7) % 9) * (PEOPLE[i].kid ? .85 : 1), span = Wd + 60, x = ((hash(i, 5) * span + v * t) % span + span) % span - 30;
      list.push({ y: Y_SW + 2 + (i % 3) * 2.2, x: x, im: S.ppl[i][(v < 0 ? 2 : 0) + (Math.floor(t * 3 + i) % 2)], a: al });
    }
    if (this.kettle) list.push({ y: Y_SW + 6, x: this.kettle.x, im: S.ring[Math.floor(t * 2.5) % 2], a: 1 });
    list.sort(function (a, b) { return b.y - a.y; });
    list.forEach(function (p) { k.globalAlpha = p.a; k.drawImage(p.im, p.x - 12, Y(p.y + 32), 24, 32); }); k.globalAlpha = 1;
    /* far lane (going left): plow, then cars */
    this.traffic(k, T.far, -1, Y_FAR, .92, n, t);
    /* near lane (going right) */
    this.traffic(k, T.near, 1, Y_NEAR, 1, n, t);
    /* marquee bulbs chase, tree twinkles, star */
    var ch = Math.floor(t * 5) % 3;
    this.marq.forEach(function (b, j) { var on = (j + ch) % 3 !== 0; k.fillStyle = on ? "rgba(255,240,190,1)" : "rgba(150,120,70,.9)"; k.beginPath(); k.arc(b[0], b[1], 1.25, 0, 6.283); k.fill(); if (on && n > .2) { k.fillStyle = "rgba(255,220,150," + (.25 * n) + ")"; k.beginPath(); k.arc(b[0], b[1], 3.2, 0, 6.283); k.fill(); } });
    var tw = Math.floor(t * 1.4);
    if (this.treeLit) this.tree.forEach(function (b, j) { var br = .45 + .55 * hash(j, tw); self.bulb(k, b[0], b[1], b[2], n, br); });
    /* the diner sign: a stuttering E now and then */
    return clear;
  };
  Scene.prototype.traffic = function (k, ph, dir, base, sc, n, t) {
    var S = this.S, Wd = this.Wd, VP = (Wd + 260) / 46;
    function Y(y) { return BH - y; }
    var pw = 106 * sc, ph2 = 42 * sc, cw = 74 * sc, chh = 30 * sc;
    function at(x0) { return dir > 0 ? x0 : Wd - x0; }   /* travel distance -> screen x of the vehicle's front-left */
    /* cars set off behind the plow, at these seconds into the lane's cycle */
    var dep = [58, 104, 150, 204, 262, 316], v = 40, i;
    for (i = 0; i < dep.length; i++) {
      var d = (ph - dep[i]) * v - 110; if (d < -110 || d > Wd + 110) continue;
      var ci = (i + (dir > 0 ? 0 : 3)) % S.carR.length, im = (dir > 0 ? S.carR[ci] : S.carL[ci])[Math.floor(t * 4 + i) % 2];
      var x = dir > 0 ? d : Wd - d - cw;
      k.drawImage(im, x, Y(base + chh - 3 * sc), cw, chh);
      if (n > .2 && this.E.cars[ci][0] !== "sleigh") this.beam(k, dir > 0 ? x + cw - 2 : x + 2, Y(base + 13 * sc), dir, n);
    }
    var pd = ph * VP - 120; if (pd < -120 || pd > Wd + 120) return;
    var px = dir > 0 ? pd : Wd - pd - pw;
    /* snow thrown off the blade, to the curb side */
    var P = S.P, bl = (P.blade - 2) * sc, bx = dir > 0 ? px + bl : px + pw - bl, by = Y(base + 8 * sc);
    for (i = 0; i < 14; i++) { var f = (t * 1.7 + i / 14) % 1, sx = bx + dir * (4 + f * 10), sy = by - 10 * f + 22 * f * f * sc; k.fillStyle = "rgba(245,248,252," + (.85 * (1 - f)) + ")"; k.beginPath(); k.arc(sx + (hash(i, 3) - .5) * 6, sy, 1 + 1.6 * (1 - f), 0, 6.283); k.fill(); }
    k.drawImage((dir > 0 ? S.plowR : S.plowL)[Math.floor(t * 4) % 2], px, Y(base + ph2 - 3 * sc), pw, ph2);
    /* amber beacon (from the 1950s), or a flashing light bar (1970s on) */
    var self = this, top = Y(base + ph2 - 3 * sc);
    function flash(ox, oy, a) {
      var bxx = dir > 0 ? px + ox * sc : px + pw - ox * sc, byy = top + oy * sc;
      var g = k.createRadialGradient(bxx, byy, 0, bxx, byy, 9); g.addColorStop(0, "rgba(255,170,40," + (.8 * a) + ")"); g.addColorStop(1, "rgba(255,170,40,0)"); k.fillStyle = g; k.fillRect(bxx - 9, byy - 9, 18, 18);
      k.fillStyle = "rgba(255,190,70," + (.6 + .4 * a) + ")"; k.beginPath(); k.arc(bxx, byy, 1.8, 0, 6.283); k.fill();
    }
    if (P.beacon && this.E.beacon) flash(P.beacon[0], P.beacon[1], .45 + .55 * Math.max(0, Math.sin(t * 7)));
    if (P.bar) { var on2 = Math.floor(t * 3) % 2; flash(P.bar[0], P.bar[2], on2 ? 1 : .15); flash(P.bar[1], P.bar[2], on2 ? .15 : 1); }
    if (n > .2 && P.light) this.beam(k, dir > 0 ? px + P.light * sc : px + pw - P.light * sc, Y(base + 20 * sc), dir, n);
  };
  Scene.prototype.beam = function (k, x, y, dir, n) {
    var g = k.createLinearGradient(x, 0, x + dir * 30, 0); g.addColorStop(0, "rgba(255,244,200," + (.35 * n) + ")"); g.addColorStop(1, "rgba(255,244,200,0)");
    k.fillStyle = g; k.beginPath(); k.moveTo(x, y - 1); k.lineTo(x + dir * 30, y - 5); k.lineTo(x + dir * 30, y + 6); k.lineTo(x, y + 1.5); k.fill();
  };

  var CORE = { Scene: Scene, BH: BH, CYC: CYC, ERAS: ERAS, MUSIC: MUSIC, setMk: function (f) { mk = f; } };
  if (typeof module !== "undefined" && module.exports) { module.exports = CORE; return; }

  /* ---------------- on the page ---------------- */
  var stage = document.getElementById("stage");
  if (!stage) return;
  function G(c) { try { return window.gafScope(c); } catch (e) { return undefined; } }
  var OFF_KEY = "gaf-street-off", hs = String(location.hash || ""), m = hs.match(/street=(\w+)/), force = false, pinN = -1;
  /* decades: one per hour on the shared clock, 1900s to 1980s; #decade=1950s (or 1950) holds one, #decade=auto lets it rotate again */
  var DEC_KEY = "gaf-street-decade", pinD = -1;
  function decIx(v) { v = String(v || ""); var y = parseInt(v, 10); if (y >= 1900 && y < 1990) return Math.floor((y - 1900) / 10); return -1; }
  try { var sd = localStorage.getItem(DEC_KEY); if (sd != null) pinD = decIx(sd); } catch (e) {}
  var md = hs.match(/decade=(\w+)/);
  if (md) { if (md[1] === "auto") { pinD = -1; try { localStorage.removeItem(DEC_KEY); } catch (e) {} } else { var di = decIx(md[1]); if (di >= 0) { pinD = di; try { localStorage.setItem(DEC_KEY, String(1900 + di * 10)); } catch (e) {} } } }
  function put(v) { try { if (v == null) localStorage.removeItem(OFF_KEY); else localStorage.setItem(OFF_KEY, v); } catch (e) {} }
  if (m) { if (m[1] === "off") put("1"); else if (m[1] === "on") put(null); else if (m[1] === "show") force = true; else if (m[1] === "night") { force = true; pinN = 1; } else if (m[1] === "day") { force = true; pinN = 0; } }
  var off = false; try { off = localStorage.getItem(OFF_KEY) === "1"; } catch (e) {}
  if (off && !force) return;
  function nowMs() { var t = G("now()"); return typeof t === "number" ? t : Date.now(); }
  function inSeason() {
    if (force) return true;
    try { var p = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", month: "numeric", day: "numeric" }).formatToParts(new Date(nowMs())), mo = 0, d = 0;
      p.forEach(function (x) { if (x.type === "month") mo = +x.value; if (x.type === "day") d = +x.value; });
      return (mo === 11 && d >= 20) || mo === 12 || (mo === 1 && d <= 6); } catch (e) { return true; }
  }
  var still = false; try { still = window.matchMedia("(prefers-reduced-motion:reduce)").matches; } catch (e) {}
  if (G("FX_OFF") === true) still = true;

  /* layout: the street fills the bottom rail between the carved corners and rises to 1.55 rails; the plaque, clock and menorah stand
     just above it (a little higher again while the sales ticker shows, which then runs along the rooftops) */
  var LIFT = "(var(--f)*1.55 + var(--u)*1.45)", LIFT_T = "(var(--f)*1.55 + var(--u)*4.25)";
  var css = document.createElement("style");
  css.textContent =
    "#gstS,#gstD{position:absolute;bottom:0;pointer-events:none;z-index:4;opacity:0;transition:opacity 3s ease}" +
    "body.gst.gstx #gstS,body.gst.gstx #gstD{opacity:0;transition:opacity 1.5s ease}" +
    "body.gst #gstS,body.gst #gstD{opacity:1}body.video #gstS,body.video #gstD{display:none}" +
    "body.gst .plaque{bottom:calc" + LIFT + "}body.gst .gclock{bottom:calc" + LIFT + "}" +
    "body.gst #hkMen{z-index:5;transform-origin:50% 100%;transform:translate(var(--gmx,0px),var(--gmy,0px)) scale(var(--gms,1))}" +
    "body.gst .ticker{bottom:calc(var(--f)*1.55 + var(--u)*.25)}" +
    "body.gst.gtk .plaque,body.gst.gtk .gclock{bottom:calc" + LIFT_T + "}" +
    "body.video.gst .plaque{bottom:auto}body.video.gst .gclock{bottom:calc(var(--f)*.27)}" +
    "body.gst:not(.video) .hint{bottom:calc(var(--f)*1.55 + var(--u)*5)}";   /* on-screen notes sit above the clock, clear of the rooftops */
  document.head.appendChild(css);
  var cS = document.createElement("canvas"), cD = document.createElement("canvas");
  cS.id = "gstS"; cD.id = "gstD"; cS.setAttribute("aria-hidden", "true"); cD.setAttribute("aria-hidden", "true");
  var fz = document.getElementById("fz");
  stage.insertBefore(cS, fz); stage.insertBefore(cD, fz);              /* above the frame and its snow, under the falling flakes */
  var dr = document.getElementById("gdrift"); if (dr) stage.insertBefore(dr, fz);   /* the bottom snow bank stays in front, as the curb bank */
  var kS = cS.getContext("2d"), kD = cD.getContext("2d"), scene = null, key = "", nUsed = -1, dpr = 1, curD = -1, swapping = false;
  function decadeNow() { return pinD >= 0 ? pinD : Math.floor(nowMs() / 3600000) % ERAS.length; }
  if (curD < 0) curD = decadeNow();

  /* the hanukkiah (hanukkah.js) stands on the stand on Pin HQ's roof: move and shrink it from wherever hanukkah.js put it */
  var GEOM = null, MEN_S = .55;
  function menOnRoof() {
    var mc = document.getElementById("hkMen"); if (!mc || !scene || !GEOM) return;
    var b = null; scene.B.forEach(function (o) { if (!b && o.k === "pin") b = o; }); if (!b) return;
    var L = parseFloat(mc.style.left), T = parseFloat(mc.style.top), w = parseFloat(mc.style.width), h = parseFloat(mc.style.height);
    if (!(w > 0 && h > 0)) return;
    var tx = GEOM.x0 + (b.x + b.w / 2) * GEOM.kk, ty = GEOM.H - (Y_BASE + b.h + MEN_PL) * GEOM.kk;
    mc.style.setProperty("--gmx", (tx - (L + w / 2)).toFixed(1) + "px"); mc.style.setProperty("--gmy", (ty - (T + h)).toFixed(1) + "px");
    mc.style.setProperty("--gms", MEN_S);
  }
  function night() { if (pinN >= 0) return pinN; var e = G("EVE"); return typeof e === "number" ? e : 0; }
  function setup() {
    var W = stage.clientWidth, H = stage.clientHeight; if (!(W > 0 && H > 0)) return false;
    var u = Math.min(W, H * 16 / 9) / 100, f = u * 7.6, x0 = f * 1.7, w = W - 2 * x0, h = f * 1.55, kk = f / 146, Wd = w / kk;
    var k2 = W + "x" + H + "@" + (window.devicePixelRatio || 1); if (k2 === key && scene) return true;
    key = k2; GEOM = { x0: x0, kk: kk, H: H }; dpr = Math.min(2, window.devicePixelRatio || 1);
    var s = kk * dpr; if (w * dpr > 1600) s = kk * 1600 / w;   /* keep the backing small on big screens */
    [cS, cD].forEach(function (c) { c.style.left = x0 + "px"; c.style.width = w + "px"; c.style.height = h + "px"; c.width = Math.round(Wd * s); c.height = Math.round(BH * s); });
    scene = new Scene(Wd, curD); scene.s = s; nUsed = -1; return true;
  }
  function still2() { var n = night(); if (Math.abs(n - nUsed) < .04 && nUsed >= 0) return; nUsed = n; scene.paintStill(kS, scene.s, n); scene.makeSprites(scene.s, n); }
  var on = false, pinT = null, lastPT = null;
  function tick() {
    var want = inSeason() && !document.body.classList.contains("video");
    if (want !== on) { on = want; document.body.classList.toggle("gst", on); try { window.dispatchEvent(new Event("resize")); } catch (e) {} setTimeout(tellEra, 100); }
    var tk = document.querySelector(".ticker"), tv = !!(tk && tk.classList.contains("on") && getComputedStyle(tk).display !== "none");
    document.body.classList.toggle("gtk", tv);
    /* the frame snow keeps a little snow on top of the plaque; when the plaque moves, have it read the plaque's new place */
    var pq = document.querySelector(".plaque"), pt = pq ? Math.round(pq.getBoundingClientRect().top) : 0;
    if (pq && pt !== lastPT) { G("typeof RM!=='undefined'&&RM.cc&&!RM.clr&&(RM.st=null)"); lastPT = pt; }
    if (!on || !setup()) return;
    var dn = decadeNow();
    if (dn !== curD && !swapping) {                     /* a new decade: fade the street out, build the new one, fade it back in */
      swapping = true; document.body.classList.add("gstx");
      setTimeout(function () { curD = dn; key = ""; setup(); still2(); menOnRoof(); frame(); document.body.classList.remove("gstx"); swapping = false; tellEra(); }, 1600);
      return;
    }
    still2(); menOnRoof();
  }
  function frame() {
    if (on && scene && scene.S && !document.hidden) { var t = pinT != null ? pinT : nowMs() / 1000; scene.paintMove(kD, still && pinT == null ? 200 : t, nUsed, still); }
  }
  tick(); frame();
  setInterval(tick, 5000);
  if (!still) setInterval(frame, 100); else setInterval(frame, 60000);
  window.addEventListener("resize", function () { key = ""; setTimeout(function () { tick(); frame(); }, 80); setTimeout(menOnRoof, 300); });
  function eraInfo() { var E = ERAS[curD], M = MUSIC[E.nm] || {}; return { nm: E.nm, files: M.files || null, lens: M.lens || null, yt: M.yt || null }; }
  function tellEra() { try { window.dispatchEvent(new CustomEvent("gaf-decade", { detail: eraInfo() })); } catch (e) {} }
  window.gafStreet = { scene: function () { return scene; }, era: function () { return on ? eraInfo() : null; },
    decade: function (v) { pinD = v == null || v === "auto" ? -1 : decIx(v); tick(); return ERAS[decadeNow()].nm; }, night: function (v) { pinN = v; nUsed = -1; tick(); frame(); }, at: function (t) { pinT = t; frame(); } };   /* for checking: gafStreet.at(seconds) holds the street at that moment, gafStreet.at(null) lets it run */
})();
