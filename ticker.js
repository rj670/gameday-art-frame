/* Gameday Art Frame: news ticker along the bottom of the painting.
   Shows the day's GoPinPro numbers: store, Shopify and Whatnot sales, packages out,
   average pick-and-pack time, packing leaders and a few extras.

   Privacy: this file and the public page hold no sales figures and no staff names.
   The numbers come from a private database function that answers only a TV holding
   the board key (the same key the morning board uses, saved on the TV from "#gafkey=").
   A TV without the key shows no ticker at all.

   Address extras, all after "#":
     #ticker-off   hide the ticker on this TV
     #ticker       show it again
*/
(function () {
  "use strict";
  var DATA_URL = "https://sbxogzducelntnseyfrp.supabase.co/rest/v1/rpc/gaf_ticker";   // private: answers only a TV that sends a valid board key
  var DATA_ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNieG9nemR1Y2VsbnRuc2V5ZnJwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4ODQ4NjIsImV4cCI6MjExMTQ2MDg2Mn0.w_Y1I1UM7IpusFskicQzOfZr8jTM9tpiwiJauEmmqug";  // public by design; opens nothing without the board key
  var KEY_STORE = "gaf-board-key", OFF_STORE = "gaf-ticker-off", CACHE = "gaf-ticker-cache";
  var REFRESH = 5 * 60000, SPEED = 5.5;   // SPEED: stage-hundredths per second

  var stage = document.getElementById("stage");
  if (!stage) return;
  function store(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }

  function readHash() {
    var h = String(location.hash || "").replace(/^#/, ""), changed = false;
    if (/(?:^|&)ticker-off(?:&|$)/.test(h)) { put(OFF_STORE, "1"); changed = true; }
    else if (/(?:^|&)ticker(?:&|$)/.test(h)) { put(OFF_STORE, null); changed = true; }
    if (changed) { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} render(); }
  }

  /* ---------- look ---------- */
  /* Dec 12 2026 (Rj): strip about 80% see-through; the lettering keeps a soft dark glow so it reads over the painting. */
  var css = document.createElement("style");
  css.textContent =
    ".ticker{position:absolute;z-index:4;left:var(--f);right:var(--f);bottom:var(--f);height:calc(var(--u)*2.5);overflow:hidden;" +
    "background:linear-gradient(to bottom,rgba(34,25,16,.22),rgba(22,16,10,.24));" +
    "box-shadow:inset 0 calc(var(--u)*.08) 0 rgba(214,186,116,.4),0 calc(var(--u)*-.25) calc(var(--u)*.8) rgba(0,0,0,.12);" +
    "opacity:0;transition:opacity 1.4s ease;pointer-events:none;" +
    "-webkit-mask-image:linear-gradient(to right,transparent,#000 4%,#000 96%,transparent);mask-image:linear-gradient(to right,transparent,#000 4%,#000 96%,transparent)}" +
    ".ticker.on{opacity:1}" +
    ".ticker .run{position:absolute;left:0;top:0;height:100%;display:flex;align-items:center;white-space:nowrap;will-change:transform}" +
    ".ticker .run>span{display:inline-flex;align-items:center;height:100%}" +
    ".ticker i{font-style:normal;display:inline-flex;align-items:center;gap:calc(var(--u)*.55);padding:0 calc(var(--u)*1.6);" +
    "font:500 calc(var(--u)*1.12)/1 Georgia,'Times New Roman',serif;color:var(--ink,#f1e5c0);font-variant-numeric:lining-nums tabular-nums;" +
    "text-shadow:0 0 calc(var(--u)*.1) #000,0 0 calc(var(--u)*.3) rgba(0,0,0,.95),0 0 calc(var(--u)*.7) rgba(0,0,0,.85),0 0 calc(var(--u)*1.2) rgba(0,0,0,.6)}" +
    ".ticker i b{font:700 calc(var(--u)*.9)/1 var(--display,serif);letter-spacing:.14em;color:var(--gold-hi,#f8ebbd)}" +
    ".ticker i em{font-style:normal;font-weight:700;font-family:var(--display,serif);letter-spacing:.03em}" +
    ".ticker i .up{color:#b9dba0}.ticker i .down{color:#e6a58f}" +
    ".ticker i.day{background:linear-gradient(to bottom,rgba(125,97,48,.4),rgba(90,67,32,.4));height:100%;padding:0 calc(var(--u)*1.2);box-shadow:inset 0 0 0 calc(var(--u)*.06) rgba(248,235,189,.45)}" +
    ".ticker i.day b{color:#fff4d2}" +
    ".ticker .sep{color:var(--gold-mid,#b0904a);font-size:calc(var(--u)*.8);opacity:.9}" +
    "body.video .ticker{display:none}";
  document.head.appendChild(css);
  var box = document.createElement("div");
  box.className = "ticker"; box.setAttribute("aria-label", "Today's numbers");
  var run = document.createElement("div"); run.className = "run";
  box.appendChild(run); stage.appendChild(box);

  /* ---------- formatting ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function num(n) { return String(Math.round(+n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function money(n) { return "$" + num(n); }
  function secs(s) { s = Math.round(+s || 0); if (s < 90) return s + " sec"; var m = Math.floor(s / 60), r = s % 60; return m + " min " + (r < 10 ? "0" : "") + r + " sec"; }
  var MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"], DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  function dayLabel(iso) { var a = String(iso).split("-"); var d = new Date(Date.UTC(+a[0], +a[1] - 1, +a[2])); return DAYS[d.getUTCDay()] + " " + MONTHS[d.getUTCMonth()] + " " + d.getUTCDate(); }
  function item(label, body, cls) { return "<i" + (cls ? " class=" + cls : "") + "><b>" + esc(label) + "</b>" + (body == null ? "" : "<span>" + body + "</span>") + "</i>"; }
  function change(now, before) {
    if (!(+before > 0)) return "";
    var p = Math.round((now - before) / before * 100);
    return " <span class=" + (p >= 0 ? "up" : "down") + ">" + (p >= 0 ? "&#9650; " : "&#9660; ") + Math.abs(p) + "%</span>";
  }

  /* d is one day from the private function:
     { day, store:{net,orders}, shopify:{net,orders}, whatnot:{show,net,orders,packages},
       last_week_total, month_total, packages, units, avg_seconds, packers, packer_names:[name, ...], clean_pct,
       leaders:[{name,packages}], fastest:{name,avg_seconds}, biggest:{name,units}, sales_updated,
       last_packed:"6:40 PM" (Eastern, time of the day's last package),
       packing_done: true once no package has been packed for an hour, or the day is over } */
  function build(d, label) {
    var out = [], tot = 0, have = false;
    out.push(item(label + " · " + dayLabel(d.day), null, "day"));
    if (d.store && d.store.net != null) { tot += +d.store.net; have = true; out.push(item("STORE", "<em>" + money(d.store.net) + "</em> · " + num(d.store.orders) + " orders")); }
    if (d.shopify && d.shopify.net != null) { tot += +d.shopify.net; have = true; out.push(item("SHOPIFY", "<em>" + money(d.shopify.net) + "</em> · " + num(d.shopify.orders) + " orders")); }
    if (d.whatnot && (d.whatnot.net != null || +d.whatnot.packages > 0)) {
      var w = [];
      if (d.whatnot.net != null) { tot += +d.whatnot.net; have = true; w.push("<em>" + money(d.whatnot.net) + "</em>" + (d.whatnot.orders != null ? " \u00b7 " + num(d.whatnot.orders) + " orders" : "")); }
      if (+d.whatnot.packages > 0) w.push((d.whatnot.net == null ? "<em>" + num(d.whatnot.packages) + "</em>" : num(d.whatnot.packages)) + " packages out");
      out.push(item("WHATNOT", w.join(" \u00b7 ")));
    }
    if (have) {
      var wd = DAYS[new Date(Date.UTC(+d.day.slice(0, 4), +d.day.slice(5, 7) - 1, +d.day.slice(8, 10))).getUTCDay()];
      wd = wd.charAt(0) + wd.slice(1).toLowerCase();
      out.push(item("TOTAL SALES", "<em>" + money(tot) + "</em>" + (+d.last_week_total > 0 ? change(tot, d.last_week_total) + " vs last " + wd : "")));
    }
    if (d.packages) out.push(item("PACKAGES OUT", "<em>" + num(d.packages) + "</em>" + (d.units ? " · " + num(d.units) + " items" : "")));
    if (d.last_packed) out.push(item(d.packing_done ? "DONE PACKING" : "LAST PACKED", "<em>" + esc(d.last_packed) + "</em>"));
    if (d.avg_seconds) out.push(item("AVG PICK & PACK", "<em>" + secs(d.avg_seconds) + "</em> a package"));
    if (d.leaders && d.leaders.length) {
      var l = d.leaders.slice(0, 3).map(function (p, i) { return (i === 0 ? "&#9733; " : "") + esc(p.name) + " <em>" + num(p.packages) + "</em>"; }).join(" · ");
      out.push(item("MOST PACKED", l));
    }
    if (d.fastest && d.fastest.name) out.push(item("FASTEST", esc(d.fastest.name) + " <em>" + secs(d.fastest.avg_seconds) + "</em> avg"));
    if (d.clean_pct != null && d.packages) out.push(item("CLEAN PACKS", "<em>" + Math.round(d.clean_pct) + "%</em> no wrong scans"));
    if (d.biggest && d.biggest.units) out.push(item("BIGGEST PACKAGE", "<em>" + num(d.biggest.units) + " items</em>" + (d.biggest.name ? " by " + esc(d.biggest.name) : "")));
    /* everyone who packed that day, most packages first (names from Dec 12 2026; an older answer without names shows the count) */
    if (d.packer_names && d.packer_names.length) {
      var pn = d.packer_names.slice(0, 5).map(function (n) { return "<em>" + esc(n) + "</em>"; }).join(" · ");
      if (d.packer_names.length > 5) pn += " · +" + (d.packer_names.length - 5);
      out.push(item("ON THE FLOOR", pn));
    } else if (d.packers) out.push(item("ON THE FLOOR", "<em>" + num(d.packers) + "</em> packers"));
    if (d.month_total) out.push(item(MONTHS[+d.day.slice(5, 7) - 1] + " SO FAR", "<em>" + money(d.month_total) + "</em> all channels"));
    return out.length > 1 ? out : [];
  }

  /* ---------- scrolling ---------- */
  var data = null, items = [], x = 0, last = 0, half = 0, raf = 0;
  try { data = JSON.parse(store(CACHE) || "null"); } catch (e) {}
  function pick(dd) {
    if (!dd) return null;
    var t = dd.today, y = dd.yesterday;
    var tBusy = t && ((t.store && +t.store.orders) || (t.shopify && +t.shopify.orders) || +t.packages);
    if (tBusy) return build(t, "TODAY");
    if (y) return build(y, "YESTERDAY");
    return null;
  }
  function render() {
    var list = store(OFF_STORE) || !store(KEY_STORE) ? null : pick(data);
    if (!list || !list.length) { box.classList.remove("on"); items = []; run.innerHTML = ""; return; }
    var html = list.join("<span class=sep>&#10070;</span>") + "<span class=sep>&#10070;</span>";
    if (html === items.join("")) { box.classList.add("on"); return; }
    items = [html];
    run.innerHTML = "<span>" + html + "</span><span aria-hidden=true>" + html + "</span>";
    half = run.firstChild.getBoundingClientRect().width;
    if (x <= -half) x = 0;
    box.classList.add("on");
    if (!raf) raf = requestAnimationFrame(step);
  }
  function unit() { var u = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--u")); return u > 0 ? u : window.innerWidth / 100; }
  function step(t) {
    raf = 0;
    if (!items.length || document.hidden) { last = 0; return; }
    if (last) { var dt = Math.min(0.1, (t - last) / 1000); x -= SPEED * unit() * dt; if (half && x <= -half) x += half; }
    last = t;
    run.style.transform = "translate3d(" + x.toFixed(1) + "px,0,0)";
    raf = requestAnimationFrame(step);
  }
  window.addEventListener("resize", function () { if (run.firstChild) half = run.firstChild.getBoundingClientRect().width; });
  document.addEventListener("visibilitychange", function () { if (!document.hidden && items.length && !raf) raf = requestAnimationFrame(step); });

  /* ---------- data ---------- */
  function load() {
    var key = store(KEY_STORE);
    if (!key || store(OFF_STORE)) { render(); return; }
    try {
      var r = new XMLHttpRequest(); r.open("POST", DATA_URL, true); r.timeout = 15000;
      r.setRequestHeader("Content-Type", "application/json"); r.setRequestHeader("apikey", DATA_ANON); r.setRequestHeader("Authorization", "Bearer " + DATA_ANON);
      r.onload = function () {
        if (r.status >= 200 && r.status < 300) {
          try { var d = JSON.parse(r.responseText); if (d && (d.today || d.yesterday)) { data = d; put(CACHE, JSON.stringify(d)); } } catch (e) {}
        }
        render();
      };
      r.onerror = r.ontimeout = function () { render(); };
      r.send(JSON.stringify({ k: key }));
    } catch (e) { render(); }
  }
  window.addEventListener("hashchange", readHash);
  readHash();
  render();
  load();
  setInterval(load, REFRESH);
  /* for checking the look on a computer: gafTicker.show({today:{...}}) draws made-up numbers until the next refresh */
  window.gafTicker = { show: function (d) { data = d; items = []; var k = store(KEY_STORE); if (!k) put(KEY_STORE, "preview-only-no-access"); render(); if (!k) put(KEY_STORE, null); } };
})();
