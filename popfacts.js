/* Gameday Art Frame: pop-up facts (Dec 12 2026, Rj: "Add pop-up facts" ... "with the little bloop noise").
   Every so often a small bubble pops up pointing at one spot in the painting (a figure, a building, a detail) with a short fact
   about that spot, stays about 9 seconds, then pops away. Each pop makes a soft "bloop", made here in the browser (no sound file),
   kept well under the music, and silent whenever no music is playing.

   The facts live in popfacts.json: spots[n] is the list for artN.jpg, each {x, y, t}: x and y in percent of the picture
   (the same units as the ART list in index.html), t the text; src is where the fact was checked (not shown).

   Timing comes from the shared clock (window.gafPop.now from index.html), so every TV shows the same bubble at the same moment:
   inside each 3-minute painting, bubbles at 25, 65, 105 and 145 seconds, at most as many as the painting has facts.
   Which fact comes first moves on each time the painting comes round.

   Light on the TV: no animation loop. One small element, CSS transform and opacity only; the bubble's shape is one SVG path
   drawn when it appears. Placement keeps clear of the info card, the scrolling strip, the plaque and the on-screen hints,
   and stays inside the painting; a spot that can't fit a bubble is skipped.

   Address extras, all after "#":
     #pop=off    no bubbles on this TV (kept)
     #pop=on     bubbles back on
     #pop=test   preview: a bubble every 6 seconds, going through the current painting's facts (not kept)
   The P key also turns them off and on.
*/
(function () {
  "use strict";
  var stage = document.getElementById("stage"), art = document.getElementById("art");
  if (!stage || !art) return;
  var OFF_STORE = "gaf-pop-off", IW = 2560, IH = 1310;
  var AT = [25, 65, 105, 145], SHOW_S = 9, TEST_EVERY = 6000, TEST_SHOW = 5000;

  function store(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function nice(s) { return esc(String(s).replace(/"([^"]*)"/g, "“$1”").replace(/'/g, "’")); }
  function gp() { return window.gafPop || {}; }
  function now() { var g = gp(); return g.now ? g.now() : Date.now(); }
  function epoch() { return gp().epoch || Date.UTC(2026, 11, 1); }
  function rot() { return gp().rot || 180000; }

  var SPOTS = {};
  function load(tries) {
    var x = new XMLHttpRequest();
    x.open("GET", "popfacts.json?h=" + Math.floor(Date.now() / 3600000), true);
    x.onload = function () {
      var ok = false;
      if (x.status >= 200 && x.status < 300) { try { SPOTS = JSON.parse(x.responseText).spots || {}; ok = true; } catch (e) {} }
      if (!ok && tries < 5) setTimeout(function () { load(tries + 1); }, 60000);
    };
    x.onerror = function () { if (tries < 5) setTimeout(function () { load(tries + 1); }, 60000); };
    x.send();
  }

  /* Look: the same see-through style as the info card: a smoky field about 80% see-through with a thin gold rim,
     solid lettering with a soft dark glow. Rounded bubble with a short tail to the spot, and a small ring on the spot itself. */
  var css = document.createElement("style");
  css.textContent =
    ".popf{position:absolute;z-index:4;left:0;top:0;pointer-events:none;--pu:calc(var(--u)*.8);opacity:0;transform:scale(.05);" +
    "transition:transform .22s cubic-bezier(.3,1.6,.5,1),opacity .14s ease}" +
    ".popf.on{opacity:1;transform:scale(1)}" +
    ".popf.out{opacity:0;transform:scale(.6);transition:transform .25s ease-in,opacity .25s ease-in}" +
    ".popf svg{position:absolute;left:0;top:0;overflow:visible}" +
    ".popf .pf{fill:rgba(32,24,16,.22);stroke:rgba(214,186,116,.62);stroke-linejoin:round}" +
    ".popf .pr{fill:none;stroke:rgba(248,235,189,.85)}" +
    ".popf p{position:absolute;margin:0;box-sizing:border-box;width:max-content;max-width:calc(var(--pu)*22);" +
    "padding:calc(var(--pu)*.7) calc(var(--pu)*1.05);font:600 calc(var(--pu)*1.12)/1.34 Georgia,'Times New Roman',serif;color:var(--ink,#f1e5c0);" +
    "text-shadow:0 0 calc(var(--pu)*.1) #000,0 0 calc(var(--pu)*.3) rgba(0,0,0,.95),0 0 calc(var(--pu)*.7) rgba(0,0,0,.85),0 0 calc(var(--pu)*1.2) rgba(0,0,0,.6)}" +
    "body.video .popf{display:none}";
  document.head.appendChild(css);

  var SVGNS = "http://www.w3.org/2000/svg";
  var el = document.createElement("div");
  el.className = "popf";
  el.setAttribute("aria-live", "polite");
  var svg = document.createElementNS(SVGNS, "svg"), shape = document.createElementNS(SVGNS, "path"), ring = document.createElementNS(SVGNS, "circle");
  shape.setAttribute("class", "pf"); ring.setAttribute("class", "pr");
  svg.appendChild(shape); svg.appendChild(ring);
  var txt = document.createElement("p");
  el.appendChild(svg); el.appendChild(txt);
  stage.appendChild(el);

  /* ---------- the bloop ---------- */
  /* A short rising sine "bloop" (about 0.17 s), soft-edged through a low-pass filter. Its loudness follows the music's own volume
     (window.gafPop.music(), 0 when nothing is playing), so it sits gently under the jazz and is silent when the music is off. */
  var ac = null, BLOOP = 0.12;
  function ctx() {
    if (!ac) { var A = window.AudioContext || window.webkitAudioContext; if (!A) return null; try { ac = new A(); } catch (e) { return null; } }
    if (ac.state === "suspended") { try { ac.resume(); } catch (e) {} }
    return ac;
  }
  /* TV browsers let sound start only from a press: wake the sound on the same press that starts the music */
  ["keydown", "pointerdown", "touchstart", "click"].forEach(function (ev) { document.addEventListener(ev, ctx, true); });
  function musicLevel() { try { var m = gp().music; return m ? Math.max(0, Math.min(1, +m() || 0)) : 0; } catch (e) { return 0; } }
  function bloop() {
    var lv = musicLevel(); if (!(lv > 0)) return;
    var a = ctx(); if (!a || a.state !== "running") return;
    try {
      var t = a.currentTime + 0.02, peak = BLOOP * lv;
      var o = a.createOscillator(), o2 = a.createOscillator(), g = a.createGain(), g2 = a.createGain(), f = a.createBiquadFilter();
      o.type = "sine"; o.frequency.setValueAtTime(330, t); o.frequency.exponentialRampToValueAtTime(760, t + 0.075); o.frequency.exponentialRampToValueAtTime(700, t + 0.16);
      o2.type = "sine"; o2.frequency.setValueAtTime(660, t); o2.frequency.exponentialRampToValueAtTime(1520, t + 0.075);
      g2.gain.value = 0.18;
      f.type = "lowpass"; f.frequency.value = 1900; f.Q.value = 0.4;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.17);
      o.connect(g); o2.connect(g2); g2.connect(g); g.connect(f); f.connect(a.destination);
      o.start(t); o2.start(t); o.stop(t + 0.2); o2.stop(t + 0.2);
    } catch (e) {}
  }

  /* ---------- where things are on screen ---------- */
  function fileN() {
    var on = document.querySelector(".art img.on"), s = on && on.getAttribute("src");
    var m = s && s.split("/").pop().match(/^art(\d+)\.jpg/);
    return m ? m[1] : null;
  }
  /* the picture is laid in with object-fit: cover, so map percent of the picture to the stage */
  function toStage(x, y) {
    var sr = stage.getBoundingClientRect(), ar = art.getBoundingClientRect();
    var s = Math.max(ar.width / IW, ar.height / IH), dw = IW * s, dh = IH * s;
    var px = ar.left + (ar.width - dw) / 2 + x / 100 * dw, py = ar.top + (ar.height - dh) / 2 + y / 100 * dh;
    return { x: px - sr.left, y: py - sr.top, ar: { l: ar.left - sr.left, t: ar.top - sr.top, r: ar.right - sr.left, b: ar.bottom - sr.top } };
  }
  function keepOut() {
    var sr = stage.getBoundingClientRect(), out = [];
    function add(q, test) {
      var e = document.querySelector(q); if (!e || (test && !test(e))) return;
      var r = e.getBoundingClientRect(); if (!r.width || !r.height) return;
      out.push({ l: r.left - sr.left, t: r.top - sr.top, r: r.right - sr.left, b: r.bottom - sr.top });
    }
    add(".pinfo", function (e) { return e.classList.contains("on"); });
    add(".ticker");
    add(".plaque");
    add(".hint", function (e) { return !e.classList.contains("gone"); });
    add(".ytbox", function (e) { return !e.hidden; });
    add(".panel", function (e) { return !e.hidden; });
    return out;
  }
  function hit(a, b, pad) { return a.l < b.r + pad && a.r > b.l - pad && a.t < b.b + pad && a.b > b.t - pad; }

  /* ---------- one bubble ---------- */
  var upTimer = 0, outTimer = 0, showing = null;
  function hide(quick) {
    clearTimeout(upTimer); clearTimeout(outTimer);
    if (!showing) return;
    showing = null;
    if (quick) { el.className = "popf"; return; }
    el.classList.add("out");
    outTimer = setTimeout(function () { el.className = "popf"; }, 300);
  }
  function show(n, spot, ms) {
    var p = toStage(spot.x, spot.y), A = p.ar;
    if (p.x < A.l + 4 || p.x > A.r - 4 || p.y < A.t + 4 || p.y > A.b - 4) return false;   /* spot cropped off this screen */
    var u = stage.getBoundingClientRect().width / 100, pu = u * .8;
    var KO = keepOut();
    for (var k = 0; k < KO.length; k++) if (p.x > KO[k].l && p.x < KO[k].r && p.y > KO[k].t && p.y < KO[k].b) return false;   /* spot hidden behind the card or strip */

    el.className = "popf"; el.style.left = "0px"; el.style.top = "0px";
    txt.innerHTML = nice(spot.t);
    var w = txt.offsetWidth, h = txt.offsetHeight;
    if (!(w > 0 && h > 0)) return false;

    /* try the bubble above-right, above-left, below-right, below-left, then beside; gap from spot to bubble about 3 units */
    var gx = u * 2.2, gy = u * 2.6, mg = u * .8, cands = [
      { l: p.x + gx * .3, t: p.y - gy - h }, { l: p.x - gx * .3 - w, t: p.y - gy - h },
      { l: p.x + gx * .3, t: p.y + gy }, { l: p.x - gx * .3 - w, t: p.y + gy },
      { l: p.x + gx * 1.3, t: p.y - h / 2 }, { l: p.x - gx * 1.3 - w, t: p.y - h / 2 },
      { l: p.x - w / 2, t: p.y - gy - h }, { l: p.x - w / 2, t: p.y + gy }];
    var best = null;
    for (var i = 0; i < cands.length && !best; i++) {
      var c = cands[i], r = { l: c.l, t: c.t, r: c.l + w, b: c.t + h };
      if (r.l < A.l + mg || r.r > A.r - mg || r.t < A.t + mg || r.b > A.b - mg) continue;
      var bad = false;
      for (k = 0; k < KO.length && !bad; k++) if (hit(r, KO[k], u * .6)) bad = true;
      if (!bad) best = r;
    }
    if (!best) return false;

    /* the bubble shape: rounded box with a tail whose tip stops just short of the spot; drawn in the bubble's own coordinates */
    var rad = Math.min(pu * 1.1, h / 2), cx = best.l + w / 2, cy = best.t + h / 2;
    var tx = p.x - best.l, ty = p.y - best.t, dx = p.x - cx, dy = p.y - cy, d = Math.sqrt(dx * dx + dy * dy) || 1;
    tx -= dx / d * pu * .9; ty -= dy / d * pu * .9;
    var bw = pu * 1.0, path;
    var side = Math.abs(dy) * w > Math.abs(dx) * h ? (dy > 0 ? "b" : "t") : (dx > 0 ? "r" : "l");
    function clampX(v) { return Math.max(rad + bw, Math.min(w - rad - bw, v)); }
    function clampY(v) { return Math.max(rad + bw, Math.min(h - rad - bw, v)); }
    var bx = clampX(Math.min(Math.max(tx, w * .22), w * .78)), by = clampY(h / 2);
    path = "M" + rad + ",0";
    path += side === "t" ? " L" + (bx - bw) + ",0 L" + tx + "," + ty + " L" + (bx + bw) + ",0" : "";
    path += " L" + (w - rad) + ",0 Q" + w + ",0 " + w + "," + rad;
    path += side === "r" ? " L" + w + "," + (by - bw) + " L" + tx + "," + ty + " L" + w + "," + (by + bw) : "";
    path += " L" + w + "," + (h - rad) + " Q" + w + "," + h + " " + (w - rad) + "," + h;
    path += side === "b" ? " L" + (bx + bw) + "," + h + " L" + tx + "," + ty + " L" + (bx - bw) + "," + h : "";
    path += " L" + rad + "," + h + " Q0," + h + " 0," + (h - rad);
    path += side === "l" ? " L0," + (by + bw) + " L" + tx + "," + ty + " L0," + (by - bw) : "";
    path += " L0," + rad + " Q0,0 " + rad + ",0 Z";
    shape.setAttribute("d", path);
    shape.setAttribute("stroke-width", (pu * .1).toFixed(2));
    ring.setAttribute("cx", (p.x - best.l).toFixed(1)); ring.setAttribute("cy", (p.y - best.t).toFixed(1));
    ring.setAttribute("r", (pu * .55).toFixed(1)); ring.setAttribute("stroke-width", (pu * .14).toFixed(2));
    svg.setAttribute("width", w); svg.setAttribute("height", h);

    el.style.left = best.l + "px"; el.style.top = best.t + "px"; el.style.width = w + "px"; el.style.height = h + "px";
    el.style.transformOrigin = (p.x - best.l) + "px " + (p.y - best.t) + "px";
    txt.style.left = "0px"; txt.style.top = "0px";
    void el.offsetWidth;   /* start the pop from small */
    el.classList.add("on");
    showing = { n: n, t: spot.t };
    bloop();
    clearTimeout(upTimer);
    upTimer = setTimeout(function () { hide(false); }, ms);
    return true;
  }

  /* ---------- when ---------- */
  var off = store(OFF_STORE) === "1", test = false, testIx = 0, testN = null, timer = 0, lastKey = "";
  function list(n) { var l = SPOTS[n]; return l && l.length ? l : null; }
  function schedule() {
    clearTimeout(timer);
    if (off) { hide(true); return; }
    if (test) {
      var n = fileN(), l = list(n);
      if (n !== testN) { testN = n; testIx = 0; }
      if (l) { for (var tries = 0; tries < l.length; tries++) { var s = l[testIx++ % l.length]; if (show(n, s, TEST_SHOW)) break; } }
      timer = setTimeout(schedule, TEST_EVERY);
      return;
    }
    var t = now(), R = rot(), slot = Math.floor((t - epoch()) / R), into = (t - epoch()) - slot * R;
    /* is a bubble due now (within its showing time)? */
    var n2 = fileN(), l2 = list(n2), cnt = l2 ? Math.min(AT.length, l2.length) : 0;
    for (var i = 0; i < cnt; i++) {
      var st = AT[i] * 1000, en = st + SHOW_S * 1000, key = slot + ":" + i + ":" + n2;
      if (into >= st && into < en - 1500 && lastKey !== key) {
        lastKey = key;
        /* which fact: starting point moves on each time the painting comes round; a fact that can't fit tries the painting's others */
        for (var j = 0; j < l2.length; j++) {
          var s2 = l2[(slot + i + j * cnt) % l2.length];
          if (show(n2, s2, en - into)) break;
        }
        break;
      }
    }
    /* wake at the next start time (or in 20 s), whichever comes first */
    var next = R - into + AT[0] * 1000;
    for (i = 0; i < AT.length; i++) if (AT[i] * 1000 > into) { next = AT[i] * 1000 - into; break; }
    timer = setTimeout(schedule, Math.max(250, Math.min(next + 60, 20000)));
  }
  /* a new painting takes any bubble down with it */
  var cur = fileN();
  setInterval(function () { var n = fileN(); if (n !== cur) { cur = n; if (!test) hide(false); } }, 1000);

  function readHash() {
    var h = String(location.hash || "").replace(/^#/, ""), parts = h.split("&"), rest = [], hit2 = false;
    for (var i = 0; i < parts.length; i++) {
      var m = parts[i].match(/^pop=(on|off|test)$/i);
      if (m) {
        hit2 = true; var v = m[1].toLowerCase();
        if (v === "test") { test = true; off = false; }
        else { test = false; off = v === "off"; put(OFF_STORE, off ? "1" : null); }
      } else if (parts[i]) rest.push(parts[i]);
    }
    /* take our word out of the address, except the test (so a reload keeps previewing) */
    if (hit2 && !test) { try { history.replaceState(null, "", location.pathname + location.search + (rest.length ? "#" + rest.join("&") : "")); } catch (e) {} }
    if (hit2) { hide(true); schedule(); }
  }
  window.addEventListener("hashchange", readHash);
  document.addEventListener("keydown", function (e) {
    if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === "p" || e.key === "P") { off = !off; put(OFF_STORE, off ? "1" : null); schedule(); }
  });
  window.gafPopShow = function (n, i) { if (String(fileN()) !== String(n)) return false; var l = list(String(n)); if (l && l[i || 0]) return show(String(n), l[i || 0], 8000); return false; };   /* for checking the look on a computer */
  readHash();
  load(0);
  schedule();
})();
