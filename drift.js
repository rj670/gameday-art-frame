/* Gameday Art Frame: snow piling up along the bottom of the screen (Dec 12 2026, Rj: "the snow should be accumulating on the bottom of the
   TV screen too ... as each frame changes, the snow goes away. Reaccumulates.").
   While a snowy painting is up, a soft, uneven bank of snow builds along the bottom edge of the screen, from nothing to a few
   fingers deep over the painting's three minutes; the falling flakes in front of the frame land on it. When the painting changes the
   bank fades away and starts again from nothing on the next one. Lighter snow makes a thinner bank; a painting with no snow has none.
   It sits on the gold frame but behind the plaque, the clock and the menorah, so it never hides them; the sales ticker is above it.
   Cheap: one short canvas along the bottom (at most 640 pixels wide), redrawn only when it has grown visibly or a flake has landed
   (at most once a second), never every frame. Off with #fx=off, with reduced motion, and in YouTube picture mode.
   Test on a computer: #drift=0.9 shows the bank as it looks 90% of the way through a painting. */
(function () {
  "use strict";
  var stage = document.getElementById("stage");
  if (!stage || typeof window.gafScope !== "function") return;
  function G(n) { try { return window.gafScope(n); } catch (e) { return undefined; } }
  var NC = 160, STRIP = 3.4;   /* columns across the screen; strip height in stage-hundredths */

  var css = document.createElement("style");
  css.textContent = "#gdrift{position:absolute;left:0;bottom:0;width:100%;height:calc(var(--u)*" + STRIP + ");pointer-events:none;z-index:3;opacity:0;transition:opacity 2.5s ease}" +
    "#gdrift.on{opacity:1}body.video #gdrift{display:none}" +
    ".plaque{z-index:4}";   /* the plaque stands in front of the bank */
  document.head.appendChild(css);
  var cv = document.createElement("canvas");
  cv.id = "gdrift"; cv.setAttribute("aria-hidden", "true");
  var pq = document.querySelector(".plaque");
  stage.insertBefore(cv, pq ? pq.nextSibling : null);   /* after the plaque, so new frame layers (always put just before the plaque) stay under it */
  var k = cv.getContext("2d");

  var D = new Float32Array(NC), B = new Float32Array(NC), S = new Float32Array(NC), cover = new Uint8Array(NC);
  var cur = null, start = 0, amt = 0, dirty = true, lastDraw = 0, on = false, fadeUntil = 0;

  function rotMs() { var r = G("ROT_MS"); return r > 0 ? r : 180000; }
  function nowMs() { var t = G("now()"); return typeof t === "number" ? t : Date.now(); }
  function epoch() { var e = G("EPOCH"); return typeof e === "number" ? e : Date.UTC(2026, 11, 1); }
  /* seeded random, so both TVs grow the same bank for the same painting */
  function rng(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  /* the bank's shape: gentle swells, deeper toward the two corners where snow piles against the frame */
  function shape(seed) {
    var r = rng(seed * 7919 + 101), w = [];
    for (var i = 0; i < 5; i++) w.push([1 + r() * 5, r() * 6.283, .05 + r() * .09]);
    for (var c = 0; c < NC; c++) {
      var x = c / (NC - 1), v = .78;
      for (i = 0; i < w.length; i++) v += w[i][2] * Math.sin(x * 6.283 * w[i][0] + w[i][1]);
      v += .32 * Math.exp(-x * x / .004) + .32 * Math.exp(-(1 - x) * (1 - x) / .004);
      S[c] = Math.max(.35, v);
    }
  }
  function preview() { var m = String(location.hash || "").match(/drift=([\d.]+)/); return m ? Math.min(1, +m[1]) : -1; }
  function progress() { var p = preview(); if (p >= 0) return p; return Math.max(0, Math.min(1, (nowMs() - start) / rotMs())); }
  function allowed() { return !G("FX_OFF") && !G("still") && !document.body.classList.contains("video"); }
  /* the bank's height in each column, as a share of the strip */
  function grow() {
    if (!cur || !amt) { var z = false; for (var c = 0; c < NC; c++) if (D[c]) { D[c] = 0; z = true; } if (z) dirty = true; return; }
    var T = .74 * amt * Math.pow(progress(), .8);
    for (var c = 0; c < NC; c++) { var v = Math.min(.97, T * S[c] + Math.min(B[c], T * .3)); if (Math.abs(v - D[c]) > .004) { D[c] = v; dirty = true; } }
  }
  function size() {
    var d = Math.min(2, window.devicePixelRatio || 1), w = Math.min(640, Math.round(cv.clientWidth * d)), h = Math.round(w * cv.clientHeight / Math.max(1, cv.clientWidth));
    if (w > 0 && (cv.width !== w || cv.height !== h)) { cv.width = w; cv.height = h; dirty = true; }
  }
  function draw() {
    size(); var W = cv.width, H = cv.height; if (!W || !H) return;
    k.clearRect(0, 0, W, H); dirty = false; lastDraw = performance.now();
    var mx = 0; for (var c = 0; c < NC; c++) mx = Math.max(mx, D[c]); if (mx * H < .6) return;
    var cw = W / (NC - 1);
    function path(lift) {
      k.beginPath(); k.moveTo(0, H); k.lineTo(0, H - D[0] * H - lift);
      for (var c = 1; c < NC; c++) { var x0 = (c - 1) * cw, y0 = H - D[c - 1] * H - lift, x1 = c * cw, y1 = H - D[c] * H - lift; k.quadraticCurveTo(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2); }
      k.lineTo(W, H - D[NC - 1] * H - lift); k.lineTo(W, H); k.closePath();
    }
    var top = H - mx * H;
    /* a soft outer edge, then the bank: bright on top, cooler and a little shaded lower down, as fresh snow is */
    k.globalAlpha = .35; k.fillStyle = "#ffffff"; path(H * .025); k.fill();
    var g = k.createLinearGradient(0, top, 0, H);
    g.addColorStop(0, "#ffffff"); g.addColorStop(.35, "#f4f7fb"); g.addColorStop(1, "#c9d4e2");
    k.globalAlpha = .96; k.fillStyle = g; path(0); k.fill();
    /* a faint blue shadow line just under the crest gives it depth */
    k.globalAlpha = .18; k.strokeStyle = "#8fa3bf"; k.lineWidth = Math.max(1, H * .03); path(-H * .05); k.stroke();
    k.globalAlpha = 1;
  }
  /* columns hidden behind the plaque, the clock or the menorah: flakes don't settle there (it would look as if they land on the plaque) */
  function covers() {
    var sr = stage.getBoundingClientRect(); if (!sr.width) return; cover.fill(0);
    [".plaque", ".gclock", "#hkMen.on"].forEach(function (q) {
      var el = document.querySelector(q); if (!el) return; var r = el.getBoundingClientRect(); if (!r.width) return;
      var c0 = Math.max(0, Math.floor((r.left - sr.left) / sr.width * NC)), c1 = Math.min(NC - 1, Math.ceil((r.right - sr.left) / sr.width * NC));
      for (var c = c0; c <= c1; c++) cover[c] = 1;
    });
  }
  /* a new painting: the old bank fades out, then the new one starts from nothing */
  var resetT = 0;
  function check() {
    var fx = G("fx"), t = nowMs(), ok = allowed();
    if (fx !== cur) {
      var first = cur === null, sinceTurn = (t - epoch()) % rotMs();
      cur = fx; amt = fx && fx.snow > 0 ? (.55 + .45 * Math.min(1, fx.snow / .8)) : 0;
      start = (first || sinceTurn < 30000) ? t - sinceTurn : t;
      if (first) { B.fill(0); shape(Math.floor((t - epoch()) / rotMs())); grow(); }
      else { cv.classList.remove("on"); on = false; clearTimeout(resetT); var a = cur; fadeUntil = performance.now() + 2700;
        resetT = setTimeout(function () { if (a !== cur) return; B.fill(0); D.fill(0); shape(Math.floor((nowMs() - epoch()) / rotMs())); dirty = true; draw(); }, 2600); }
    }
    covers();
    var want = ok && amt > 0;
    if (want) { if (!on && performance.now() > fadeUntil) { on = true; cv.classList.add("on"); } }
    else if (on) { on = false; cv.classList.remove("on"); }
    grow(); if (dirty && performance.now() - lastDraw > 900) draw();
  }
  /* flakes in front of the frame land on the bank */
  var R1 = G("room");
  if (typeof R1 === "function") {
    window.gafScope("room=function(dt,tt){window.gafDriftRoom(dt,tt);}");
    window.gafDriftRoom = function (dt, tt) {
      R1(dt, tt);
      if (!on || !amt) return;
      var RM = G("RM"); if (!RM || !RM.fl) return;
      var sh = stage.clientHeight, sp = cv.clientHeight / Math.max(1, sh), hit = false;
      for (var i = 0; i < RM.fl.length; i++) {
        var f = RM.fl[i]; if (f.m || f.s) continue;
        var c = Math.min(NC - 1, Math.max(0, Math.round(f.x * (NC - 1)))); if (cover[c]) continue;
        var y = 1 - D[c] * sp; if (f.y < y || f.y > 1.02) continue;
        f.y = y; f.m = .001; hit = true;
        for (var dc = -3; dc <= 3; dc++) { var j = c + dc; if (j >= 0 && j < NC) B[j] += .05 * Math.exp(-dc * dc / 3) * (.6 + .8 * f.d); }
      }
      if (hit) { grow(); if (performance.now() - lastDraw > 1000) draw(); }
    };
  }
  window.addEventListener("resize", function () { dirty = true; });
  window.addEventListener("hashchange", function () { dirty = true; check(); draw(); });
  check(); draw(); setInterval(check, 1000);
  window.gafDrift = { D: D, draw: draw, check: check };   /* for checking on a computer */
})();
