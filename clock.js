/* Gameday Art Frame: the time, on a small brass plate on the bottom rail, right of the plaque (Dec 12 2026, Rj: "Should have the current time on").
   Eastern time (America/New_York), 12-hour ("2:15 PM"), from the page's shared clock (the same one that keeps both TVs in step).
   The words change once a minute, on the minute; nothing on it is redrawn in between.
   It mirrors the Hanukkah menorah on the left of the plaque. Hidden with #clock=off on one TV (#clock=on brings it back; kept on that TV). */
(function () {
  "use strict";
  var stage = document.getElementById("stage");
  if (!stage) return;
  var OFF_KEY = "gaf-clock-off";
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }

  var css = document.createElement("style");
  css.textContent =
    /* a polished brass plate with the numerals cut in: dark letters with a light lower edge, a bevelled rim and two small screws */
    ".gclock{position:absolute;z-index:4;left:calc(50% + var(--u)*29.5);bottom:calc(var(--f)*.27);transform:translate(-50%,50%);" +
    "height:calc(var(--u)*2.7);box-sizing:border-box;padding:0 calc(var(--u)*1.25);display:flex;align-items:center;justify-content:center;white-space:nowrap;" +
    "border-radius:calc(var(--u)*.22);pointer-events:none;" +
    "background:linear-gradient(to bottom,#fbeab0 0%,#e6c66f 18%,#c39a3e 46%,#a77c26 54%,#cfa94f 78%,#ecd28a 100%);" +
    "box-shadow:inset 0 0 0 calc(var(--u)*.07) rgba(255,246,210,.55),inset 0 0 0 calc(var(--u)*.16) rgba(120,86,24,.55)," +
    "0 0 0 calc(var(--u)*.05) rgba(50,34,8,.75),0 calc(var(--u)*.12) calc(var(--u)*.45) rgba(0,0,0,.5);" +
    "font:700 calc(var(--u)*1.55)/1 var(--display);letter-spacing:.06em;color:#2b1d07;font-variant-numeric:lining-nums tabular-nums;" +
    "text-shadow:0 calc(var(--u)*.06) 0 rgba(255,244,205,.65),0 calc(var(--u)*-.03) 0 rgba(60,40,8,.5);transition:opacity 1.2s ease}" +
    ".gclock::before,.gclock::after{content:'';position:absolute;top:50%;width:calc(var(--u)*.34);height:calc(var(--u)*.34);margin-top:calc(var(--u)*-.17);border-radius:50%;" +
    "background:radial-gradient(circle at 35% 30%,#fff3c8 0,#c9a14a 45%,#6e4f16 100%);box-shadow:0 0 0 calc(var(--u)*.03) rgba(40,26,6,.6)}" +
    ".gclock::before{left:calc(var(--u)*.38)}.gclock::after{right:calc(var(--u)*.38)}" +
    ".gclock .ap{font-size:.62em;letter-spacing:.08em;margin-left:.32em}" +
    ".gclock.off{display:none}";
  document.head.appendChild(css);

  var el = document.createElement("div");
  el.className = "gclock"; el.setAttribute("role", "timer"); el.setAttribute("aria-label", "Current time, Eastern");
  stage.appendChild(el);

  function nowMs() { try { if (typeof window.gafScope === "function") return window.gafScope("now()"); } catch (e) {} return Date.now(); }
  var fmt = null;
  try { fmt = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit", hour12: true }); } catch (e) { fmt = null; }
  function text(t) {
    var s;
    try { s = fmt ? fmt.format(new Date(t)) : new Date(t).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }); }
    catch (e) { var d = new Date(t), h = d.getHours() % 12 || 12, m = d.getMinutes(); s = h + ":" + (m < 10 ? "0" : "") + m + (d.getHours() < 12 ? " AM" : " PM"); }
    var m2 = s.replace(/ | /g, " ").match(/^(\d{1,2}:\d{2})\s*([AP]M)$/i);
    return m2 ? m2[1] + "<span class=ap>" + m2[2].toUpperCase() + "</span>" : s;
  }
  var shown = "";
  function tick() {
    var t = nowMs(), h = text(t);
    if (h !== shown) { el.innerHTML = h; shown = h; }
    setTimeout(tick, 60000 - (t % 60000) + 120);   /* just after the next minute starts */
  }
  function readHash() {
    var m = String(location.hash || "").match(/clock=(off|on)/i);
    if (m) put(OFF_KEY, /off/i.test(m[1]) ? "1" : null);
    el.classList.toggle("off", get(OFF_KEY) === "1");
  }
  readHash();
  window.addEventListener("hashchange", readHash);
  tick();
  window.gafClock = { text: text, el: el };   /* for checking on a computer */
})();
