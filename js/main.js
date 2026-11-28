(function () {
  var $ = function (i) { return document.getElementById(i); };
  var wins = [].slice.call(document.querySelectorAll(".win"));
  var z = 10;
  var small = function () { return innerWidth <= 760; };
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Dark mode ---------- */
  var root = document.documentElement, tb = $("theme");
  function setTheme(t, save) {
    root.setAttribute("data-theme", t);
    tb.textContent = t === "dark" ? "\u2600 Light" : "\u263E Dark";
    tb.setAttribute("aria-pressed", t === "dark");
    if (save) { try { localStorage.setItem("theme", t); } catch (e) {} }
  }
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  setTheme(saved || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"), false);
  tb.addEventListener("click", function () { setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true); });

  /* ---------- Windows ---------- */
  wins.forEach(function (w) {
    if (!small()) {
      w.style.left = Math.max(10, Math.min(+w.dataset.x, innerWidth - w.offsetWidth - 14)) + "px";
      w.style.top = Math.max(48, +w.dataset.y) + "px";
    }
  });
  function dock() {
    document.querySelectorAll("#dock [data-open]").forEach(function (b) {
      var w = $(b.dataset.open);
      b.classList.toggle("run", !!w && !w.hidden);
    });
  }
  function focusWin(w) {
    wins.forEach(function (o) { o.classList.remove("top"); });
    w.classList.add("top");
    w.style.zIndex = ++z;
  }
  function open(id) {
    var w = $(id);
    if (!w) return;
    w.hidden = false;
    focusWin(w);
    dock();
    if (id === "skills") {
      var bars = w.querySelectorAll(".sk i");
      bars.forEach(function (i) { i.style.width = 0; });
      setTimeout(function () { bars.forEach(function (i) { i.style.width = i.dataset.w + "%"; }); }, 60);
    }
  }
  document.addEventListener("click", function (e) {
    var o = e.target.closest("[data-open]");
    if (o) { open(o.dataset.open); return; }
    var c = e.target.closest("[data-close],[data-min]");
    if (c) { c.closest(".win").hidden = true; dock(); return; }
    var zm = e.target.closest("[data-zoom]");
    if (zm) { var ww = zm.closest(".win"); ww.classList.toggle("max"); focusWin(ww); }
  });
  wins.forEach(function (w) {
    w.addEventListener("pointerdown", function () { focusWin(w); });
    var bar = w.querySelector(".bar");
    bar.addEventListener("pointerdown", function (e) {
      if (small() || w.classList.contains("max") || e.target.closest("button")) return;
      var dx = e.clientX - w.offsetLeft, dy = e.clientY - w.offsetTop;
      bar.setPointerCapture(e.pointerId);
      function mv(ev) {
        w.style.left = Math.max(0, Math.min(innerWidth - 120, ev.clientX - dx)) + "px";
        w.style.top = Math.max(40, Math.min(innerHeight - 140, ev.clientY - dy)) + "px";
      }
      function up() { bar.removeEventListener("pointermove", mv); bar.removeEventListener("pointerup", up); }
      bar.addEventListener("pointermove", mv);
      bar.addEventListener("pointerup", up);
    });
  });

  /* ---------- Greeting by time + clock-free footer year ---------- */
  var hr = new Date().getHours();
  $("greet").textContent = hr < 5 ? "Good night" : hr < 12 ? "Good morning" : hr < 18 ? "Good afternoon" : "Good evening";
  $("year").textContent = new Date().getFullYear();

  /* ---------- Projects: cards from data file + filter buttons ---------- */
  var cards = $("cards"), filters = $("filters"), current = "All";
  var cats = ["All"];
  PROJECTS.forEach(function (p) { if (cats.indexOf(p.category) < 0) cats.push(p.category); });
  function esc(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }
  function renderFilters() {
    filters.innerHTML = "";
    cats.forEach(function (c) {
      var b = document.createElement("button");
      b.className = "chip"; b.type = "button"; b.textContent = c;
      b.setAttribute("aria-pressed", c === current);
      b.addEventListener("click", function () { current = c; renderFilters(); renderCards(); });
      filters.appendChild(b);
    });
  }
  function renderCards() {
    var list = PROJECTS.filter(function (p) { return current === "All" || p.category === current; });
    if (!list.length) { cards.innerHTML = '<p class="empty">No projects in this category yet.</p>'; return; }
    cards.innerHTML = list.map(function (p) {
      var cv = p.images[p.cover || 0];
      return '<article class="pcard"><button class="thumb" data-p="' + p.id + '" aria-label="Open details: ' + esc(p.title) + '"><img src="' + cv + '" alt="' + esc(p.captions[p.cover || 0] || p.title) + '" loading="lazy"></button>' +
        '<div class="pinfo"><h4>' + esc(p.title) + '</h4><p>' + esc(p.short) + '</p><div><span class="tag">' + esc(p.category) + '</span>' +
        p.tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join("") + '</div>' +
        '<button class="more" data-p="' + p.id + '">Details \u2192</button></div></article>';
    }).join("");
  }
  renderFilters(); renderCards();

  /* ---------- Project details window ---------- */
  var dlg = $("pd");
  cards.addEventListener("click", function (e) {
    var b = e.target.closest("[data-p]");
    if (!b) return;
    var p = PROJECTS.filter(function (x) { return x.id === b.dataset.p; })[0];
    $("pdt").textContent = p.title;
    $("pdd").textContent = p.description;
    $("pdg").innerHTML = p.images.map(function (src, i) {
      return '<figure><img src="' + src + '" alt="' + esc(p.captions[i] || p.title) + '"><figcaption>' + esc(p.captions[i] || "") + '</figcaption></figure>';
    }).join("");
    $("pdtags").innerHTML = '<span class="tag">' + esc(p.category) + '</span>' + p.tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join("");
    var lk = $("pdl");
    if (p.link) { lk.href = p.link; lk.textContent = p.linkLabel || "Open link"; lk.hidden = false; } else { lk.hidden = true; }
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  });
  dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.closest("[data-x]")) dlg.close(); });

  /* ---------- Copy email ---------- */
  var cb = $("copy");
  cb.addEventListener("click", function () {
    var mail = "Jurirore@gmail.com";
    function done() { cb.textContent = "Copied!"; setTimeout(function () { cb.textContent = "Copy"; }, 1600); }
    function fallback() {
      var t = document.createElement("textarea"); t.value = mail; t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); done(); } catch (e) {}
      document.body.removeChild(t);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(mail).then(done, fallback); else fallback();
  });

  /* ---------- Contact form ---------- */
  $("cf").addEventListener("submit", function (e) {
    e.preventDefault();
    var v = function (i) { return $(i).value; };
    window.open("mailto:Jurirore@gmail.com?subject=" + encodeURIComponent(v("cr") + " - " + v("cn")) + "&body=" + encodeURIComponent(v("cm") + "\n\nFrom: " + v("ce")));
  });

  open("hello");
})();
