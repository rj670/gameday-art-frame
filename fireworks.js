/* Gameday Art Frame: sale fireworks.
   When an order of $100 or more comes in (store or Shopify), a small firework
   bursts in the sky of the painting and shows the amount and where it sold,
   like "$145 · SHOPIFY". No customer names, ever.

   Privacy: this file and the public page hold no sales. Big sales are handed out
   only to a TV that holds the board key (the same key the ticker and the morning
   board use, saved on the TV from "#gafkey="). A TV without the key never fires.

   Address extras, all after "#":
     #fireworks-off   no fireworks on this TV
     #fireworks       fireworks back on
     #fireworks-test  play one sample burst now (made-up amount, nothing stored)

   Every sale (Dec 12 2026): every order, any size, also makes the painting's window lights and lanterns flare
   for a moment. This file asks a second private function every 20 seconds how many new orders came in (a count
   only, no amounts or names) and tells the painting with a "gaf-order" event. #fireworks-off does not stop it;
   #fx=off (the moving touches) does.
*/
(function () {
  "use strict";
  var DATA_URL = "https://sbxogzducelntnseyfrp.supabase.co/rest/v1/rpc/gaf_big_sales";   // private: answers only a TV that sends a valid board key
  var DATA_ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNieG9nemR1Y2VsbnRuc2V5ZnJwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4ODQ4NjIsImV4cCI6MjExMTQ2MDg2Mn0.w_Y1I1UM7IpusFskicQzOfZr8jTM9tpiwiJauEmmqug";  // public by design; opens nothing without the board key
  var KEY_STORE = "gaf-board-key", OFF_STORE = "gaf-fireworks-off", SEEN_STORE = "gaf-fireworks-seen";
  var POLL = 20000;          // ask for new big sales every 20 seconds
  var GAP = 9000;            // at least 9 seconds between two bursts
  var MAX_QUEUE = 6;         // a rush shows the newest six, the rest are skipped

  var stage = document.getElementById("stage");
  if (!stage) return;
  var still = false;
  try { still = window.matchMedia("(prefers-reduced-motion:reduce)").matches; } catch (e) {}
  function store(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }

  /* ---------- look ---------- */
  var css = document.createElement("style");
  css.textContent =
    ".fw{position:absolute;z-index:4;inset:var(--f);pointer-events:none;overflow:hidden}" +
    "body.video .fw{inset:0}" +
    ".fw canvas{position:absolute;inset:0;width:100%;height:100%}" +
    ".fw .tag{position:absolute;transform:translate(-50%,-50%) scale(.82);opacity:0;text-align:center;white-space:nowrap;" +
    "transition:opacity .9s ease,transform 1.6s cubic-bezier(.2,.8,.2,1)}" +
    ".fw .tag.on{opacity:1;transform:translate(-50%,-50%) scale(1)}" +
    ".fw .tag.off{opacity:0;transform:translate(-50%,-62%) scale(1);transition:opacity 1.6s ease,transform 2.4s ease}" +
    ".fw .amt{display:block;font:700 calc(var(--u)*3.6)/1 var(--display,serif);letter-spacing:.04em;font-variant-numeric:lining-nums;" +
    "color:#fff3cc;text-shadow:0 0 calc(var(--u)*.9) rgba(255,214,120,.85),0 0 calc(var(--u)*2.4) rgba(255,170,60,.45),0 calc(var(--u)*.12) calc(var(--u)*.2) rgba(40,24,0,.8)}" +
    ".fw .ch{display:block;margin-top:calc(var(--u)*.55);font:700 calc(var(--u)*1.05)/1 var(--display,serif);letter-spacing:.28em;" +
    "color:var(--gold-hi,#f8ebbd);text-shadow:0 0 calc(var(--u)*.6) rgba(255,200,110,.7),0 calc(var(--u)*.08) calc(var(--u)*.15) rgba(30,18,0,.85)}";
  document.head.appendChild(css);
  var box = document.createElement("div"); box.className = "fw"; box.setAttribute("aria-live", "polite");
  var cv = document.createElement("canvas"); cv.setAttribute("aria-hidden", "true");
  box.appendChild(cv); stage.appendChild(box);
  var ctx = cv.getContext("2d");

  /* ---------- particles ---------- */
  var W = 0, H = 0, S = 1, parts = [], rockets = [], raf = 0, last = 0;
  var PALETTES = [
    ["#fff4cf", "#ffd77a", "#f3b54a"],             // gold
    ["#fff4cf", "#ffb3a1", "#e0533f"],             // warm red
    ["#f4fff0", "#a8e6b0", "#3fae6a"],             // pine green
    ["#ffffff", "#cfe3ff", "#8fb6ff"]              // ice
  ];
  function size() {
    var r = box.getBoundingClientRect();
    S = Math.min(1, window.devicePixelRatio || 1) * 0.75;     // light on the TV's graphics chip
    W = Math.max(1, Math.round(r.width * S)); H = Math.max(1, Math.round(r.height * S));
    if (cv.width !== W) cv.width = W; if (cv.height !== H) cv.height = H;
  }
  window.addEventListener("resize", size);

  function launch(onBurst) {
    size();
    var x = W * (0.28 + Math.random() * 0.44), y = H * (0.27 + Math.random() * 0.1);
    var pal = PALETTES[Math.floor(Math.random() * PALETTES.length)];
    rockets.push({ x: x + (Math.random() - 0.5) * W * 0.06, y: H * 1.02, tx: x, ty: y, t: 0, dur: 1.15, pal: pal, cb: onBurst, trail: [] });
    if (!raf) { last = 0; raf = requestAnimationFrame(frame); }
  }
  function burst(x, y, pal) {
    var n = 140, sp = Math.min(W, H) * 0.62;
    for (var i = 0; i < n; i++) {
      var a = (i / n) * Math.PI * 2 + Math.random() * 0.08, v = sp * (0.55 + Math.random() * 0.45);
      parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: 1.9 + Math.random() * 0.9,
        c: pal[Math.floor(Math.random() * pal.length)], r: (1.6 + Math.random() * 1.6) * Math.max(1, W / 900), tw: Math.random() < 0.35 });
    }
    for (var j = 0; j < 34; j++) {   // a soft inner ring of gold sparks
      var b = Math.random() * Math.PI * 2, u = sp * 0.22 * Math.random();
      parts.push({ x: x, y: y, vx: Math.cos(b) * u, vy: Math.sin(b) * u, life: 0, max: 1.2 + Math.random() * 0.6, c: "#fff1c4", r: 1.1 * Math.max(1, W / 900), tw: true });
    }
  }
  function frame(t) {
    raf = 0;
    var dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016; last = t;
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = "source-over";
    var g = H * 0.16;
    for (var i = rockets.length - 1; i >= 0; i--) {
      var k = rockets[i]; k.t += dt;
      var p = Math.min(1, k.t / k.dur), e = 1 - Math.pow(1 - p, 2.2);
      var cx = k.x + (k.tx - k.x) * e, cy = k.y + (k.ty - k.y) * e;
      k.trail.push([cx, cy]); if (k.trail.length > 14) k.trail.shift();
      for (var m = 0; m < k.trail.length; m++) {
        ctx.globalAlpha = (m / k.trail.length) * 0.7; ctx.fillStyle = "#ffe3a3";
        ctx.beginPath(); ctx.arc(k.trail[m][0], k.trail[m][1], 1.4 * Math.max(1, W / 900), 0, 6.283); ctx.fill();
      }
      if (p >= 1) { burst(k.tx, k.ty, k.pal); if (k.cb) k.cb(k.tx / W, k.ty / H); rockets.splice(i, 1); }
    }
    for (var j = parts.length - 1; j >= 0; j--) {
      var q = parts[j]; q.life += dt;
      if (q.life >= q.max) { parts.splice(j, 1); continue; }
      var drag = Math.pow(0.28, dt);
      q.vx *= drag; q.vy = q.vy * drag + g * dt; q.x += q.vx * dt; q.y += q.vy * dt;
      var f = 1 - q.life / q.max, a = Math.min(1, f * 1.6);
      if (q.tw) a *= 0.55 + 0.45 * Math.sin(q.life * 28 + j);
      ctx.globalAlpha = Math.max(0, a); ctx.fillStyle = q.c;
      ctx.beginPath(); ctx.arc(q.x, q.y, q.r * (0.6 + 0.4 * f), 0, 6.283); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (rockets.length || parts.length) raf = requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, W, H);
  }

  /* ---------- the sale label ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function money(n) { return "$" + String(Math.round(+n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function label(fx, fy, sale) {
    var tag = document.createElement("div"); tag.className = "tag";
    tag.style.left = (fx * 100).toFixed(1) + "%"; tag.style.top = (fy * 100).toFixed(1) + "%";
    tag.innerHTML = "<span class=amt>" + esc(money(sale.amount)) + "</span><span class=ch>" + esc(String(sale.channel || "").toUpperCase()) + "</span>";
    box.appendChild(tag);
    requestAnimationFrame(function () { requestAnimationFrame(function () { tag.classList.add("on"); }); });
    setTimeout(function () { tag.classList.add("off"); }, 4800);
    setTimeout(function () { if (tag.parentNode) tag.parentNode.removeChild(tag); }, 7600);
  }

  /* ---------- queue ---------- */
  var queue = [], busyUntil = 0, timer = 0;
  function show(sale) {
    if (still) { label(0.5, 0.3, sale); return; }
    launch(function (fx, fy) { label(fx, fy, sale); });
  }
  function pump() {
    timer = 0;
    if (!queue.length) return;
    var now = Date.now();
    if (document.hidden || now < busyUntil) { timer = setTimeout(pump, Math.max(1000, busyUntil - now)); return; }
    busyUntil = now + GAP;
    show(queue.shift());
    if (queue.length) timer = setTimeout(pump, GAP);
  }
  function enqueue(sale) {
    queue.push(sale);
    while (queue.length > MAX_QUEUE) queue.shift();
    if (!timer) pump();
  }

  /* ---------- data ---------- */
  var seen = +store(SEEN_STORE) || 0, first = !seen;
  function load() {
    var key = store(KEY_STORE);
    if (!key || store(OFF_STORE)) return;
    try {
      var r = new XMLHttpRequest(); r.open("POST", DATA_URL, true); r.timeout = 15000;
      r.setRequestHeader("Content-Type", "application/json"); r.setRequestHeader("apikey", DATA_ANON); r.setRequestHeader("Authorization", "Bearer " + DATA_ANON);
      r.onload = function () {
        if (r.status < 200 || r.status >= 300) return;
        var list; try { list = JSON.parse(r.responseText); } catch (e) { return; }
        if (!list || !list.length) { first = false; return; }
        list.sort(function (a, b) { return a.id - b.id; });
        var top = list[list.length - 1].id;
        if (first) { first = false; seen = top; put(SEEN_STORE, String(seen)); return; }   // a TV just switched on: start from now, no replays
        list.forEach(function (s) { if (s.id > seen) enqueue(s); });
        if (top > seen) { seen = top; put(SEEN_STORE, String(seen)); }
      };
      r.send(JSON.stringify({ k: key, after: seen }));
    } catch (e) {}
  }

  /* ---------- every order: lantern flare ---------- */
  var PING_URL = "https://sbxogzducelntnseyfrp.supabase.co/rest/v1/rpc/gaf_order_pings", pingSeen = -1;
  function flare(n) {
    var e;
    try { e = new CustomEvent("gaf-order", { detail: { n: n } }); }
    catch (x) { try { e = document.createEvent("CustomEvent"); e.initCustomEvent("gaf-order", false, false, { n: n }); } catch (y) { return; } }
    window.dispatchEvent(e);
  }
  function pings() {
    var key = store(KEY_STORE);
    if (!key || document.hidden) return;
    try {
      var r = new XMLHttpRequest(); r.open("POST", PING_URL, true); r.timeout = 15000;
      r.setRequestHeader("Content-Type", "application/json"); r.setRequestHeader("apikey", DATA_ANON); r.setRequestHeader("Authorization", "Bearer " + DATA_ANON);
      r.onload = function () {
        if (r.status < 200 || r.status >= 300) return;
        var d; try { d = JSON.parse(r.responseText); } catch (e) { return; }
        if (!d || d.top == null) return;
        if (pingSeen >= 0 && d.n > 0) flare(d.n);   // the first answer after the TV switches on only sets the starting point
        pingSeen = +d.top || 0;
      };
      r.send(JSON.stringify({ k: key, after: Math.max(0, pingSeen) }));
    } catch (e) {}
  }

  /* ---------- address extras ---------- */
  function readHash() {
    var h = String(location.hash || "").replace(/^#/, ""), changed = false;
    if (/(?:^|&)fireworks-off(?:&|$)/.test(h)) { put(OFF_STORE, "1"); changed = true; }
    else if (/(?:^|&)fireworks-test(?:&|$)/.test(h)) { enqueue({ amount: 145, channel: "Shopify" }); changed = true; }
    else if (/(?:^|&)fireworks(?:&|$)/.test(h)) { put(OFF_STORE, null); changed = true; }
    if (changed) { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} }
  }
  window.addEventListener("hashchange", readHash);
  readHash();
  load();
  setInterval(load, POLL);
  pings();
  setInterval(pings, POLL);
  /* for checking the look on a computer: gafFireworks.test(210, "Store") */
  window.gafFireworks = { test: function (amount, channel) { enqueue({ amount: amount || 145, channel: channel || "Shopify" }); }, flare: function () { flare(1); } };
})();
