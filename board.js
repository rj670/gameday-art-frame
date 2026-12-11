/* Gameday Art Frame: morning board.
   From 6:30 to 9:30 AM (Eastern) a card over the painting shows today's weather
   and yesterday's sales. The rest of the day the frame is only art.

   Privacy: this file and the public page hold no sales figures. The figures are
   kept in a private table and are handed out only to a TV that holds the board
   key. The key reaches a TV once, inside the "#" part of its address, which the
   browser never sends to any web server; the page saves it on the TV and wipes
   it from the address bar. Weather comes straight from Open-Meteo (public data).

   Address extras, all after "#", for setting up or checking a TV:
     #gafkey=...  save this TV's board key
     #board       show the board now for 3 minutes, whatever the hour
     #board-off   keep the board hidden on this TV
*/
(function () {
  "use strict";
  var PLACE = "Durham", LAT = 36.05, LON = -78.915, TZ = "America/New_York";
  var START = 6 * 60 + 30, END = 9 * 60 + 30;           // minutes after midnight, Eastern
  var DATA_URL = "https://sbxogzducelntnseyfrp.supabase.co/rest/v1/rpc/gaf_board";   // private: answers only a TV that sends a valid board key
  var DATA_ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNieG9nemR1Y2VsbnRuc2V5ZnJwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4ODQ4NjIsImV4cCI6MjExMTQ2MDg2Mn0.w_Y1I1UM7IpusFskicQzOfZr8jTM9tpiwiJauEmmqug";  // public by design; opens nothing here without the board key
  var KEY_STORE = "gaf-board-key", OFF_STORE = "gaf-board-off", CACHE = "gaf-board-cache";

  var stage = document.getElementById("stage");
  if (!stage) return;

  /* ---------- address extras ---------- */
  var forceUntil = 0;
  function readHash() {
    var h = String(location.hash || "").replace(/^#/, ""), m, changed = false;
    if (!h) return;
    if ((m = /(?:^|&)gafkey=([A-Za-z0-9_-]{16,128})/.exec(h))) { try { localStorage.setItem(KEY_STORE, m[1]); } catch (e) {} changed = true; }
    if (/(?:^|&)board-off(?:&|$)/.test(h)) { try { localStorage.setItem(OFF_STORE, "1"); } catch (e) {} changed = true; }
    else if (/(?:^|&)board(?:&|$)/.test(h)) { try { localStorage.removeItem(OFF_STORE); } catch (e) {} forceUntil = Date.now() + 3 * 60000; changed = true; }
    if (changed) { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { location.hash = ""; } }
  }
  readHash();
  window.addEventListener("hashchange", function () { readHash(); tick(); });
  function store(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  /* ---------- Eastern time helpers (TV clocks may be set to any zone) ---------- */
  function parts(t) {
    try {
      var f = new Intl.DateTimeFormat("en-US", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false });
      var o = {}; f.formatToParts(new Date(t)).forEach(function (p) { o[p.type] = p.value; });
      return { y: +o.year, mo: +o.month, d: +o.day, h: (+o.hour) % 24, mi: +o.minute };
    } catch (e) { var d = new Date(t); return { y: d.getFullYear(), mo: d.getMonth() + 1, d: d.getDate(), h: d.getHours(), mi: d.getMinutes() }; }
  }
  function iso(p) { return p.y + "-" + (p.mo < 10 ? "0" : "") + p.mo + "-" + (p.d < 10 ? "0" : "") + p.d; }
  function yesterdayISO(now) { var p = parts(now); var d = new Date(Date.UTC(p.y, p.mo - 1, p.d) - 86400000); return iso({ y: d.getUTCFullYear(), mo: d.getUTCMonth() + 1, d: d.getUTCDate() }); }
  var DAYS = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];
  var MONTHS = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
  function dayName(isoDay, short) { var a = isoDay.split("-"); var d = new Date(Date.UTC(+a[0], +a[1] - 1, +a[2])); var n = DAYS[d.getUTCDay()], m = MONTHS[d.getUTCMonth()]; return short ? n.slice(0, 3) + " " + m.slice(0, 3) + " " + d.getUTCDate() : n + ", " + m + " " + d.getUTCDate(); }

  /* ---------- look ---------- */
  var css = document.createElement("style");
  css.textContent =
    ".mboard{position:absolute;z-index:4;top:calc(var(--f) + var(--u)*1.6);right:calc(var(--f) + var(--u)*1.6);width:calc(var(--u)*30);box-sizing:border-box;" +
    "padding:calc(var(--u)*1.3) calc(var(--u)*1.6) calc(var(--u)*1.2);border-radius:calc(var(--u)*.35);" +
    "background:linear-gradient(to bottom,rgba(40,30,20,.9),rgba(26,19,12,.9));border:calc(var(--u)*.14) solid var(--gold-mid,#b0904a);" +
    "box-shadow:0 calc(var(--u)*.4) calc(var(--u)*1.6) rgba(0,0,0,.55),inset 0 0 0 calc(var(--u)*.06) rgba(214,186,116,.45);" +
    "color:var(--ink,#f1e5c0);font-family:var(--display,serif);opacity:0;transform:translateY(calc(var(--u)*-.6));transition:opacity 1.6s ease,transform 1.6s ease;pointer-events:none}" +
    ".mboard.on{opacity:1;transform:none}" +
    ".mboard h2{margin:0 0 calc(var(--u)*.2);font:700 calc(var(--u)*1.05)/1.2 var(--display,serif);letter-spacing:.12em;color:var(--gold-hi,#f8ebbd)}" +
    ".mboard .sub{font:500 calc(var(--u)*.86)/1.2 var(--display,serif);letter-spacing:.1em;opacity:.75;margin:0 0 calc(var(--u)*.9)}" +
    ".mboard .wx{display:flex;align-items:center;gap:calc(var(--u)*1.1);margin-bottom:calc(var(--u)*.4)}" +
    ".mboard .temp{font:700 calc(var(--u)*3.4)/1 var(--display,serif);font-variant-numeric:lining-nums}" +
    ".mboard .cond{font:500 calc(var(--u)*.98)/1.35 Georgia,serif}" +
    ".mboard .cond b{display:block;font:700 calc(var(--u)*1.05)/1.3 var(--display,serif);letter-spacing:.06em}" +
    ".mboard hr{border:0;height:calc(var(--u)*.08);margin:calc(var(--u)*.9) 0 calc(var(--u)*.7);background:linear-gradient(to right,transparent,var(--gold-mid,#b0904a),transparent)}" +
    ".mboard table{width:100%;border-collapse:collapse;font:500 calc(var(--u)*1.02)/1.55 Georgia,serif;font-variant-numeric:lining-nums tabular-nums}" +
    ".mboard td{padding:0}.mboard td.n{text-align:right;font-family:var(--display,serif);font-weight:700;letter-spacing:.03em}" +
    ".mboard td.c{text-align:right;width:calc(var(--u)*7);opacity:.75;font-size:.9em;padding-right:calc(var(--u)*.6)}" +
    ".mboard tr.tot td{border-top:calc(var(--u)*.06) solid rgba(214,186,116,.55);padding-top:calc(var(--u)*.3);color:var(--gold-hi,#f8ebbd)}" +
    ".mboard .note{margin:calc(var(--u)*.5) 0 0;font:500 calc(var(--u)*.86)/1.35 Georgia,serif;opacity:.75}" +
    "body.video .mboard{display:none}";
  document.head.appendChild(css);
  var box = document.createElement("section");
  box.className = "mboard"; box.setAttribute("aria-live", "polite"); box.setAttribute("aria-label", "Morning board");
  stage.appendChild(box);

  /* ---------- data ---------- */
  function getJSON(method, url, body, headers, ok, bad) {
    try {
      var x = new XMLHttpRequest(); x.open(method, url, true); x.timeout = 15000;
      if (headers) for (var k in headers) x.setRequestHeader(k, headers[k]);
      x.onload = function () { if (x.status >= 200 && x.status < 300) { try { ok(JSON.parse(x.responseText)); } catch (e) { bad(); } } else bad(); };
      x.onerror = x.ontimeout = function () { bad(); };
      x.send(body || null);
    } catch (e) { bad(); }
  }
  var WMO = { 0: "Clear", 1: "Mostly clear", 2: "Partly cloudy", 3: "Cloudy", 45: "Fog", 48: "Freezing fog", 51: "Light drizzle", 53: "Drizzle", 55: "Heavy drizzle", 56: "Freezing drizzle", 57: "Freezing drizzle",
    61: "Light rain", 63: "Rain", 65: "Heavy rain", 66: "Freezing rain", 67: "Freezing rain", 71: "Light snow", 73: "Snow", 75: "Heavy snow", 77: "Snow grains", 80: "Rain showers", 81: "Rain showers", 82: "Heavy showers",
    85: "Snow showers", 86: "Heavy snow showers", 95: "Thunderstorms", 96: "Thunderstorms with hail", 99: "Thunderstorms with hail" };
  var wx = null, wxAt = 0, sales = null, salesAt = 0;
  try { var c = JSON.parse(store(CACHE) || "null"); if (c && c.day) sales = c; } catch (e) {}

  function loadWeather() {
    var u = "https://api.open-meteo.com/v1/forecast?latitude=" + LAT + "&longitude=" + LON +
      "&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code" +
      "&temperature_unit=fahrenheit&timezone=" + encodeURIComponent(TZ) + "&forecast_days=1";
    getJSON("GET", u, null, null, function (d) { wx = d; wxAt = Date.now(); render(); }, function () { wxAt = Date.now() - 50 * 60000; });
  }
  function loadSales() {
    var key = store(KEY_STORE);
    if (!DATA_URL || !key) return;
    getJSON("POST", DATA_URL, JSON.stringify({ k: key }), { "Content-Type": "application/json", "apikey": DATA_ANON, "Authorization": "Bearer " + DATA_ANON },
      function (d) { if (d && d.length) d = d[0]; if (d && d.day) { sales = d; try { localStorage.setItem(CACHE, JSON.stringify(d)); } catch (e) {} } salesAt = Date.now(); render(); },
      function () { salesAt = Date.now() - 10 * 60000; });
  }

  /* ---------- drawing ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function money(n) { n = Math.round(+n || 0); return "$" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function row(label, amt, orders) {
    return "<tr><td>" + esc(label) + "</td><td class=c>" + (orders == null ? "" : esc(orders) + (orders == 1 ? " order" : " orders")) + "</td><td class=n>" + (amt == null ? "&#8212;" : money(amt)) + "</td></tr>";
  }
  function render() {
    var now = Date.now(), p = parts(now), today = iso(p), yday = yesterdayISO(now);
    var h = "<h2>GOOD MORNING</h2><p class=sub>" + esc(dayName(today)) + "</p>";
    if (wx && wx.current && wx.daily) {
      var cur = wx.current, dl = wx.daily;
      h += "<div class=wx><div class=temp>" + Math.round(cur.temperature_2m) + "&#176;</div><div class=cond><b>" + esc(PLACE.toUpperCase()) + " &#183; " + esc(WMO[cur.weather_code] || "") + "</b>" +
        "High " + Math.round(dl.temperature_2m_max[0]) + "&#176; &#183; Low " + Math.round(dl.temperature_2m_min[0]) + "&#176;" +
        (dl.precipitation_probability_max && dl.precipitation_probability_max[0] != null ? " &#183; Rain " + dl.precipitation_probability_max[0] + "%" : "") + "</div></div>";
    } else {
      h += "<div class=cond>Weather is loading.</div>";
    }
    h += "<hr><h2>YESTERDAY &#183; " + esc(dayName(yday, true)) + "</h2>";
    if (sales && sales.day === yday) {
      var parts3 = [["Store", sales.store, sales.store_orders], ["Shopify", sales.shopify, sales.shopify_orders], ["Whatnot", sales.whatnot, sales.whatnot_orders]], tot = 0, missing = false;
      h += "<table>";
      for (var i = 0; i < parts3.length; i++) { h += row(parts3[i][0], parts3[i][1], parts3[i][2]); if (parts3[i][1] == null) missing = true; else tot += +parts3[i][1]; }
      h += "<tr class=tot><td>Total</td><td class=c></td><td class=n>" + money(tot) + "</td></tr></table>";
      h += "<p class=note>Net sales" + (missing ? "; Whatnot not included yet" : "") + ".</p>";
    } else if (!store(KEY_STORE) || !DATA_URL) {
      h += "<p class=note>Sales show here once this TV is set up for them.</p>";
    } else {
      h += "<p class=note>Yesterday's sales aren't in yet.</p>";
    }
    box.innerHTML = h;
  }

  /* ---------- schedule ---------- */
  function inWindow(now) {
    if (now < forceUntil) return true;
    if (store(OFF_STORE)) return false;
    var p = parts(now), m = p.h * 60 + p.mi; return m >= START && m < END;
  }
  var shown = false;
  function tick() {
    var now = Date.now(), want = inWindow(now);
    if (want) {
      if (!wx || now - wxAt > 60 * 60000) loadWeather();
      if (!sales || sales.day !== yesterdayISO(now)) { if (now - salesAt > 15 * 60000) loadSales(); }
      else if (now - salesAt > 60 * 60000) loadSales();
      render();
    }
    if (want !== shown) { shown = want; box.classList.toggle("on", want); }
  }
  tick();
  setInterval(tick, 30000);
})();
