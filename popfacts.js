/* Gameday Art Frame: pop-up facts (Dec 12 2026, Rj: "Add pop-up facts" ... "with the little bloop noise").
   Every so often a bubble pops up pointing at one spot in the painting (a figure, a building, a detail) with a short fact
   about that spot, stays about 14 seconds, then pops away. Each pop makes a "bloop" (bloop.wav), played through an ordinary
   audio player like the music itself, set a little above the music so it is heard over the jazz, and silent whenever no music plays.
   Dec 12 2026, Rj: "i don't hear the bloop - the popup should be more whimisical" and "is should stay a bit longer":
   the bloop moved off Web Audio (which never woke on the TV, since no key is pressed there) to the music's own kind of player and
   got louder and brighter; the bubbles became round, bright and bouncy (overshoot pop-in, gentle wobble, quick burst pop-out),
   with a rounded playful font and a lighter voice in popfacts.json; each now stays 14 s instead of 9.
   Dec 12 2026, Rj: "The bubble needs to be translucent": the fill is now a see-through tint of its color (about 70% see-through over a
   faint smoky layer), with a solid colored rim, and the lettering is solid cream with a soft dark halo so it reads on any painting.

   The facts live in popfacts.json: spots[n] is the list for artN.jpg, each {x, y, t}: x and y in percent of the picture
   (the same units as the ART list in index.html), t the text; src is where the fact was checked (not shown).

   Timing comes from the shared clock (window.gafPop.now from index.html), so every TV shows the same bubble at the same moment:
   inside each 3-minute painting, bubbles at 25, 65, 105 and 145 seconds (14 s each, so the last is gone by 159 s), at most as many as the painting has facts.
   Which fact comes first moves on each time the painting comes round.

   Light on the TV: no script animation loop. One small element, CSS transform and opacity only; the bubble's shape is one SVG path
   drawn when it appears. Dec 12, after the basement TV ran busier: between bubbles the element is hidden outright (nothing to draw or
   blend), the wobble swings four times after the pop-in and then holds still, the spot pings once, and no audio player is kept:
   one is made for each pop and emptied when it ends. Placement keeps clear of the info card, the scrolling strip, the plaque and the on-screen hints,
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
  var AT = [25, 65, 105, 145], SHOW_S = 14, TEST_EVERY = 6000, TEST_SHOW = 5000;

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

  /* Look (Dec 12, "more whimsical", then "translucent"): a round see-through speech bubble tinted in a bright color with a solid
     colored rim, a curved tail to the spot, a little shine, cream rounded lettering with a dark halo; colors take turns (sunny yellow, mint, pink, sky blue, peach). Pops in with an overshoot
     (small, too big, a touch small, settle), wobbles gently while up, and bursts away quickly. A bright dot marks the spot and pings once. */
  try {
    var fl = document.createElement("link");
    fl.rel = "stylesheet"; fl.href = "https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600&display=swap";
    document.head.appendChild(fl);
  } catch (e) {}
  var PAL = [["#ffe45c", "#d99a00", "#3b2a00"], ["#9ff0c8", "#1f9e66", "#0d3826"], ["#ffb5d3", "#de437e", "#4a0f29"],
             ["#ade0ff", "#2c84d4", "#0d2c4a"], ["#ffc98f", "#e2762a", "#4a2307"]];
  var css = document.createElement("style");
  css.textContent =
    ".popf{position:absolute;z-index:4;left:0;top:0;pointer-events:none;--pu:calc(var(--u)*.8);opacity:0;transform:scale(.05);visibility:hidden}" +
    ".popf.on,.popf.out{visibility:visible}" +
    ".popf.on{animation:pfIn .6s linear forwards}" +
    "@keyframes pfIn{0%{opacity:0;transform:scale(.05);animation-timing-function:cubic-bezier(.2,.8,.4,1)}12%{opacity:1}" +
    "50%{transform:scale(1.17);animation-timing-function:ease-in-out}70%{transform:scale(.92);animation-timing-function:ease-in-out}" +
    "86%{transform:scale(1.04);animation-timing-function:ease-in-out}100%{opacity:1;transform:scale(1)}}" +
    ".popf.out{animation:pfOut .22s ease-in forwards}" +
    "@keyframes pfOut{0%{opacity:1;transform:scale(1)}45%{opacity:1;transform:scale(1.13)}100%{opacity:0;transform:scale(1.32)}}" +
    ".popf .pw{position:absolute;left:0;top:0;width:100%;height:100%}" +
    ".popf.on .pw{animation:pfWob 1.2s ease-in-out .6s 4 alternate}" +
    "@keyframes pfWob{0%{transform:rotate(-1.6deg)}100%{transform:rotate(1.6deg)}}" +
    ".popf svg{position:absolute;left:0;top:0;overflow:visible}" +
    ".popf .ps{fill:rgba(18,12,8,.2)}" +
    ".popf .pf{fill:var(--pff);fill-opacity:.3;stroke:var(--pff);stroke-opacity:.95;stroke-linejoin:round}" +
    ".popf .ph{fill:#fff;opacity:.28}" +
    ".popf .pr{fill:var(--pff);stroke:var(--pfr)}" +
    ".popf .pp{fill:none;stroke:var(--pff);transform-box:fill-box;transform-origin:center;opacity:0}" +
    ".popf.on .pp{animation:pfPing 1.1s ease-out .15s 1}" +
    "@keyframes pfPing{0%{opacity:.95;transform:scale(1)}100%{opacity:0;transform:scale(3.2)}}" +
    ".popf p{position:absolute;margin:0;box-sizing:border-box;width:max-content;max-width:calc(var(--pu)*20);text-align:center;" +
    "padding:calc(var(--pu)*.85) calc(var(--pu)*1.5);font:600 calc(var(--pu)*1.26)/1.28 Fredoka,'Baloo 2','Comic Sans MS','Chalkboard SE',sans-serif;" +
    "color:#fffaf0;letter-spacing:.01em;text-shadow:0 0 calc(var(--pu)*.08) #000,0 0 calc(var(--pu)*.25) rgba(0,0,0,.9),0 0 calc(var(--pu)*.6) rgba(0,0,0,.7)}" +
    "body.video .popf{display:none}";
  document.head.appendChild(css);

  var SVGNS = "http://www.w3.org/2000/svg";
  var el = document.createElement("div");
  el.className = "popf";
  el.setAttribute("aria-live", "polite");
  function mk(tag, cls) { var e = document.createElementNS(SVGNS, tag); e.setAttribute("class", cls); return e; }
  var svg = document.createElementNS(SVGNS, "svg"), shadow = mk("path", "ps"), shape = mk("path", "pf"), shine = mk("ellipse", "ph"),
      ping = mk("circle", "pp"), ring = mk("circle", "pr");
  svg.appendChild(shadow); svg.appendChild(shape); svg.appendChild(shine); svg.appendChild(ping); svg.appendChild(ring);
  var wob = document.createElement("div"); wob.className = "pw";
  var txt = document.createElement("p");
  wob.appendChild(svg); wob.appendChild(txt); el.appendChild(wob);
  stage.appendChild(el);

  /* ---------- the bloop ---------- */
  /* bloop.wav (Dec 13 2026, Rj picked "First one" of two softer sounds: a round, low water-drop bloop, 0.26 s; was a bright two-step "bl-oop") played through ordinary audio players, the same kind the jazz plays through, so the
     TV browser lets it sound without a key press, just as it lets the music start. Each pop gets its own short-lived player.
     Loudness follows the music's own volume (window.gafPop.music(), 0 when nothing plays): BLOOP x music volume, which puts the
     pop a little above the jazz, clearly heard on a TV speaker or soundbar; silent when the music is off.
     If the audio player refuses, a synthesized pop through Web Audio is tried instead (that path needs a key press on most TVs). */
  var BLOOP = 0.55;
  var ac = null;
  function ctx() {
    if (!ac) { var A = window.AudioContext || window.webkitAudioContext; if (!A) return null; try { ac = new A(); } catch (e) { return null; } }
    if (ac.state === "suspended") { try { ac.resume(); } catch (e) {} }
    return ac;
  }
  ["keydown", "pointerdown", "touchstart", "click"].forEach(function (ev) { document.addEventListener(ev, function () { ctx(); }, true); });
  function musicLevel() { try { var m = gp().music; return m ? Math.max(0, Math.min(1, +m() || 0)) : 0; } catch (e) { return 0; } }
  function synth(lv) {
    var a = ctx(); if (!a || a.state !== "running") return;
    try {
      var t = a.currentTime + 0.02, peak = Math.min(0.9, 0.9 * lv * BLOOP);
      [[520, 1450, 0, 0.11, 1], [980, 1900, 0.075, 0.1, 0.75]].forEach(function (q) {
        var o = a.createOscillator(), g = a.createGain(), s0 = t + q[2];
        o.type = "triangle"; o.frequency.setValueAtTime(q[0], s0); o.frequency.exponentialRampToValueAtTime(q[1], s0 + q[3] * 0.6);
        g.gain.setValueAtTime(0.0001, s0); g.gain.exponentialRampToValueAtTime(peak * q[4], s0 + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, s0 + q[3]);
        o.connect(g); g.connect(a.destination); o.start(s0); o.stop(s0 + q[3] + 0.02);
      });
    } catch (e) {}
  }
  function bloop() {
    var lv = musicLevel(); if (!(lv > 0)) return;
    /* a player exists only for the pop itself: made when the bubble appears, emptied once the pop has played (the browser keeps
       bloop.wav in its cache, so the next pop needs no new download) */
    var p = null;
    try { p = new Audio("bloop.wav?v=2"); } catch (e) {}
    if (!p) { synth(lv); return; }
    function done() { try { p.onended = p.onerror = null; p.removeAttribute("src"); p.load(); } catch (e) {} }
    try {
      p.volume = Math.min(1, lv * BLOOP);
      p.onended = done; p.onerror = done;
      var r = p.play();
      if (r && r.catch) r.catch(function () { done(); synth(lv); });
    } catch (e) { done(); synth(lv); }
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
  var upTimer = 0, outTimer = 0, showing = null, colIx = 0;
  function hide(quick) {
    clearTimeout(upTimer); clearTimeout(outTimer);
    if (!showing) return;
    showing = null;
    if (quick) { el.className = "popf"; return; }
    el.classList.add("out");
    outTimer = setTimeout(function () { el.className = "popf"; }, 260);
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

    /* the bubble shape: a round-cornered bubble (corners as round as the height allows) with a curved tail whose tip stops just short
       of the spot; drawn in the bubble's own coordinates */
    var rad = Math.min(pu * 2.6, h / 2), cx = best.l + w / 2, cy = best.t + h / 2;
    var tx = p.x - best.l, ty = p.y - best.t, dx = p.x - cx, dy = p.y - cy, d = Math.sqrt(dx * dx + dy * dy) || 1;
    tx -= dx / d * pu * .75; ty -= dy / d * pu * .75;
    var bw = pu * 1.25, path;
    var side = Math.abs(dy) * w > Math.abs(dx) * h ? (dy > 0 ? "b" : "t") : (dx > 0 ? "r" : "l");
    function clampX(v) { return Math.max(rad + bw, Math.min(w - rad - bw, v)); }
    function clampY(v) { return Math.max(Math.min(rad, h / 2 - bw) + bw, Math.min(h - Math.min(rad, h / 2 - bw) - bw, v)); }
    var bx = clampX(Math.min(Math.max(tx, w * .22), w * .78)), by = clampY(h / 2);
    /* tail from base point a to the tip and back to base point b, each side bowed a little so it reads as a cartoon tail */
    function tail(ax, ay, bx2, by2) {
      var m1x = (ax + tx) / 2 + (bx2 - ax) * .18, m1y = (ay + ty) / 2 + (by2 - ay) * .18;
      var m2x = (bx2 + tx) / 2 - (bx2 - ax) * .02, m2y = (by2 + ty) / 2 - (by2 - ay) * .02;
      return " L" + ax + "," + ay + " Q" + m1x.toFixed(1) + "," + m1y.toFixed(1) + " " + tx.toFixed(1) + "," + ty.toFixed(1) +
             " Q" + m2x.toFixed(1) + "," + m2y.toFixed(1) + " " + bx2 + "," + by2;
    }
    path = "M" + rad + ",0";
    path += side === "t" ? tail(bx - bw, 0, bx + bw, 0) : "";
    path += " L" + (w - rad) + ",0 Q" + w + ",0 " + w + "," + rad;
    path += side === "r" ? tail(w, by - bw, w, by + bw) : "";
    path += " L" + w + "," + (h - rad) + " Q" + w + "," + h + " " + (w - rad) + "," + h;
    path += side === "b" ? tail(bx + bw, h, bx - bw, h) : "";
    path += " L" + rad + "," + h + " Q0," + h + " 0," + (h - rad);
    path += side === "l" ? tail(0, by + bw, 0, by - bw) : "";
    path += " L0," + rad + " Q0,0 " + rad + ",0 Z";
    shape.setAttribute("d", path); shadow.setAttribute("d", path);
    
    shape.setAttribute("stroke-width", (pu * .22).toFixed(2));
    shine.setAttribute("cx", (Math.min(rad * 1.1, w * .2)).toFixed(1)); shine.setAttribute("cy", (pu * .55).toFixed(1));
    shine.setAttribute("rx", (pu * 1.1).toFixed(1)); shine.setAttribute("ry", (pu * .28).toFixed(1));
    var sx = (p.x - best.l).toFixed(1), sy = (p.y - best.t).toFixed(1);
    ring.setAttribute("cx", sx); ring.setAttribute("cy", sy); ring.setAttribute("r", (pu * .42).toFixed(1)); ring.setAttribute("stroke-width", (pu * .18).toFixed(2));
    ping.setAttribute("cx", sx); ping.setAttribute("cy", sy); ping.setAttribute("r", (pu * .42).toFixed(1)); ping.setAttribute("stroke-width", (pu * .16).toFixed(2));
    svg.setAttribute("width", w); svg.setAttribute("height", h);
    var col = PAL[colIx++ % PAL.length];
    el.style.setProperty("--pff", col[0]); el.style.setProperty("--pfr", col[1]); el.style.setProperty("--pfi", col[2]);
    wob.style.transformOrigin = sx + "px " + sy + "px";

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
  window.gafPopShow = function (n, i) { if (String(fileN()) !== String(n)) return false; var l = list(String(n)); if (l && l[i || 0]) return show(String(n), l[i || 0], 14000); return false; };   /* for checking the look on a computer */
  readHash();
  load(0);
  schedule();
})();
