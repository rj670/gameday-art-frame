/* Gameday Art Frame: a small museum label for the painting on screen.
   Shows the artist, title, date and museum, then takes turns, slowly, between a line about the painting
   and a few facts about what Christmas was like in that painting's time and place.
   The words live in paintings.json: each painting's "card" (title, artist, date, medium, museum, about, era, facts).
   A painting with no card shows just its title and artist from the same file.

   Light on the TV on purpose: plain text, no animation loop. One fade when the painting changes
   and one fade each time the text turns over (every 40 seconds).

   Address extras, all after "#":
     #info-off   hide the card on this TV
     #info       show it again
   The I key also shows or hides it.
*/
(function () {
  "use strict";
  var stage = document.getElementById("stage");
  if (!stage) return;
  var OFF_STORE = "gaf-info-off", TURN_MS = 40000;

  function store(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  /* typeset: curly quotes and apostrophes */
  function nice(s) { return esc(String(s).replace(/"([^"]*)"/g, "“$1”").replace(/'/g, "’")); }

  var BY = {};
  function take(list) {
    BY = {};
    (list || []).forEach(function (p) {
      if (!p || !p.file) return;
      var c = p.card;
      BY[p.file] = c && c.title ? c : { title: p.title, artist: p.artist, date: p.year, museum: p.museum && !/not listed/i.test(p.museum) ? p.museum : "" };
    });
  }
  /* paintings.json, fetched once per page load (the hour in the address keeps TVs from holding an old copy for days) */
  function load(tries) {
    var x = new XMLHttpRequest();
    x.open("GET", "paintings.json?h=" + Math.floor(Date.now() / 3600000), true);
    x.onload = function () {
      var ok = false;
      if (x.status >= 200 && x.status < 300) { try { take(JSON.parse(x.responseText).paintings); ok = true; } catch (e) {} }
      if (ok) { cur = null; refresh(); } else if (tries < 5) setTimeout(function () { load(tries + 1); }, 60000);
    };
    x.onerror = function () { if (tries < 5) setTimeout(function () { load(tries + 1); }, 60000); };
    x.send();
  }

  /* Dec 12 2026 (Rj): card 20% smaller (--pu is 80% of --u) and about 80% see-through; the text keeps a soft dark glow
     so it reads over bright paintings. */
  var css = document.createElement("style");
  css.textContent =
    ".pinfo{position:absolute;z-index:4;top:calc(var(--f) + var(--u)*1.6);left:calc(var(--f)*1.85 + var(--u)*.6);width:calc(var(--pu)*27);box-sizing:border-box;--pu:calc(var(--u)*.8);" +
    "padding:calc(var(--pu)*1.1) calc(var(--pu)*1.4) calc(var(--pu)*1.0);border-radius:calc(var(--pu)*.3);" +
    "background:linear-gradient(to bottom,rgba(40,30,20,.22),rgba(26,19,12,.2));border:calc(var(--pu)*.12) solid rgba(176,144,74,.5);" +
    "box-shadow:0 calc(var(--pu)*.3) calc(var(--pu)*1.2) rgba(0,0,0,.18),inset 0 0 0 calc(var(--pu)*.06) rgba(214,186,116,.3);" +
    "text-shadow:0 0 calc(var(--pu)*.1) #000,0 0 calc(var(--pu)*.3) rgba(0,0,0,.95),0 0 calc(var(--pu)*.7) rgba(0,0,0,.85),0 0 calc(var(--pu)*1.2) rgba(0,0,0,.6);" +
    "color:var(--ink,#f1e5c0);opacity:0;transition:opacity 1.2s ease;pointer-events:none}" +
    ".pinfo.on{opacity:1}" +
    ".pinfo .who{margin:0;font:700 calc(var(--pu)*.92)/1.25 var(--display,serif);letter-spacing:.08em;color:var(--gold-hi,#f8ebbd)}" +
    ".pinfo .ttl{margin:calc(var(--pu)*.3) 0 0;font:italic 500 calc(var(--pu)*1.3)/1.22 Georgia,'Times New Roman',serif}" +
    ".pinfo .ttl span{font-style:normal;opacity:.85}" +
    ".pinfo .meta{margin:calc(var(--pu)*.3) 0 0;font:500 calc(var(--pu)*.84)/1.3 Georgia,serif;opacity:.9}" +
    ".pinfo hr{border:0;height:calc(var(--pu)*.07);margin:calc(var(--pu)*.75) 0 calc(var(--pu)*.6);background:linear-gradient(to right,var(--gold-mid,#b0904a),transparent)}" +
    ".pinfo .turn{transition:opacity .9s ease}.pinfo .turn.swap{opacity:0}" +
    ".pinfo .head{display:flex;justify-content:space-between;align-items:baseline;gap:calc(var(--pu)*.8);margin:0 0 calc(var(--pu)*.35);" +
    "font:700 calc(var(--pu)*.78)/1.2 var(--display,serif);letter-spacing:.12em;text-transform:uppercase;color:var(--gold,#d3b872)}" +
    ".pinfo .dots{letter-spacing:.25em;opacity:.8;white-space:nowrap;font-family:Georgia,serif}" +
    ".pinfo .txt{margin:0;min-height:calc(var(--pu)*1.1*1.42*4);font:500 calc(var(--pu)*1.1)/1.42 Georgia,'Times New Roman',serif}" +
    "body.video .pinfo{display:none}";
  document.head.appendChild(css);

  var box = document.createElement("aside");
  box.className = "pinfo";
  box.setAttribute("aria-live", "polite");
  box.setAttribute("aria-label", "About this painting");
  stage.appendChild(box);

  var cur = null, slot = 0, turnTimer = 0, swapTimer = 0, hidden = store(OFF_STORE) === "1";

  function slots(d) { return (d.about ? [{ head: "About the painting", text: d.about }] : []).concat((d.facts || []).map(function (f) { return { head: d.era || "Christmas then", text: f }; })); }

  function turnHTML(d, i) {
    var s = slots(d), k = i % s.length, dots = "";
    for (var j = 0; j < s.length; j++) dots += j === k ? "●" : "○";
    return '<p class="head"><span>' + nice(s[k].head) + '</span><span class="dots" aria-hidden="true">' + dots + "</span></p>" +
      '<p class="txt">' + nice(s[k].text) + "</p>";
  }

  function build(d) {
    var meta = [d.medium, d.museum].filter(Boolean).join(" · ");
    box.innerHTML = '<p class="who">' + nice(d.artist) + "</p>" +
      '<p class="ttl">' + nice(d.title) + (d.date ? "<span>, " + nice(d.date) + "</span>" : "") + "</p>" +
      (meta ? '<p class="meta">' + nice(meta) + "</p>" : "") +
      (d.about || (d.facts && d.facts.length) ? '<hr><div class="turn">' + turnHTML(d, 0) + "</div>" : "");
  }

  function nextTurn() {
    clearTimeout(turnTimer);
    turnTimer = setTimeout(function () {
      if (!cur || slots(cur).length < 2) return;
      var t = box.querySelector(".turn");
      slot++;
      if (t) {
        t.classList.add("swap");
        clearTimeout(swapTimer);
        swapTimer = setTimeout(function () { t.innerHTML = turnHTML(cur, slot); t.classList.remove("swap"); }, 900);
      }
      nextTurn();
    }, TURN_MS);
  }

  function fileOf(img) { return img && img.getAttribute("src") ? img.getAttribute("src").split("/").pop().split("?")[0].split("#")[0] : ""; }

  function current() {
    var on = document.querySelector(".art img.on");
    return BY[fileOf(on)] || null;
  }

  function show(d) {
    if (d === cur) return;
    var was = cur; cur = d; slot = 0;
    clearTimeout(turnTimer);
    if (!d || hidden) { box.classList.remove("on"); return; }
    if (was && box.classList.contains("on")) {
      box.classList.remove("on");
      setTimeout(function () { if (cur === d) { build(d); box.classList.add("on"); } }, 1200);
    } else { build(d); box.classList.add("on"); }
    nextTurn();
  }

  function refresh() { var d = current(); if (d !== cur) show(d); }
  function setHidden(h) {
    hidden = h; put(OFF_STORE, h ? "1" : null);
    var d = current(); cur = null; clearTimeout(turnTimer);
    if (h) box.classList.remove("on"); else show(d);
  }

  /* follow the painting: the frame swaps which picture carries the "on" class when a new one has loaded */
  var imgsEls = document.querySelectorAll(".art img");
  if (window.MutationObserver) {
    var mo = new MutationObserver(refresh);
    for (var i = 0; i < imgsEls.length; i++) mo.observe(imgsEls[i], { attributes: true, attributeFilter: ["class", "src"] });
  }
  setInterval(refresh, 5000);   /* backup check, cheap */

  function readHash() {
    var h = String(location.hash || "").replace(/^#/, ""), parts = h.split("&"), rest = [], hit = false;
    for (var i = 0; i < parts.length; i++) {
      if (parts[i] === "info-off") { setHidden(true); hit = true; }
      else if (parts[i] === "info") { setHidden(false); hit = true; }
      else if (parts[i]) rest.push(parts[i]);
    }
    /* take only our word out of the address and leave the others (music=, fx=, diag...) as they were */
    if (hit) { try { history.replaceState(null, "", location.pathname + location.search + (rest.length ? "#" + rest.join("&") : "")); } catch (e) {} }
  }
  window.addEventListener("hashchange", readHash);
  document.addEventListener("keydown", function (e) {
    if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === "i" || e.key === "I") setHidden(!hidden);
  });
  readHash();
  load(0);
})();
