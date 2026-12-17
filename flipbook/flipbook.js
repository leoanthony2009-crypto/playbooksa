/* Playbook flipbook (December 2026).

   window.PBFlipbook.mount(el, options) builds the page-turning book inside el and returns a
   function that removes it again. Used by the #/flipbook page of the playbook (components.js,
   FlipbookView) and by the shareable page at /flipbook/ (flipbook/index.html).

   The pages themselves are in flipbook/pages.html, the styles in flipbook/flipbook.css and the
   page-turning engine is StPageFlip 2.0.7 (vendor/page-flip.js, MIT licence).

   options:
     hash  true to show the page in the address as #page-N (the standalone page only;
           the playbook itself uses the address for its own routes)
     print true to lay the pages out one per A5 sheet with no controls, for building the PDF
     pdf   address of the downloadable PDF, shown as a Download button */
(function () {
  "use strict";
  var BASE = "/flipbook/";
  var ICON = {
    toc: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1.2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21M10.5 7.5v6M7.5 10.5h6"/></svg>',
    full: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>',
    sound: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path class="on" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/><path class="off" d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    dl: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>'
  };
  var pagesPromise = null;
  function loadPages() {
    if (!pagesPromise) pagesPromise = fetch(BASE + "pages.html", { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error("pages " + r.status);
      return r.text();
    });
    return pagesPromise;
  }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function mount(root, opt) {
    opt = opt || {};
    var dead = false, pf = null, soundOn = true, actx = null, offs = [];
    root.classList.add("flb");
    root.textContent = "";
    function on(t, ev, fn, o) { t.addEventListener(ev, fn, o); offs.push(function () { t.removeEventListener(ev, fn, o); }); }

    if (opt.print) {
      root.classList.add("fl-print");
      return loadPages().then(function (html) {
        /* JPEG photos for the PDF: Chrome keeps them as they are, which keeps the file small enough to email */
        root.innerHTML = html.replace(/(\/photos\/flipbook-[a-z]+)\.webp/g, "$1.jpg");
        var pages = root.querySelectorAll(".fl-page");
        pages.forEach(function (p, i) { p.id = "page-" + (i + 1); });
        /* contents entries become links inside the PDF */
        root.querySelectorAll("[data-go]").forEach(function (b) {
          var a = document.createElement("a");
          a.href = "#page-" + (+b.dataset.go + 1);
          a.style.cssText = "display:contents;color:inherit;text-decoration:none";
          while (b.firstChild) a.appendChild(b.firstChild);
          b.replaceWith(a);
        });
        root.dataset.ready = "1";
      });
    }

    var top = el("div", "fl-top");
    var tools = el("div", "fl-tools");
    function tb(name, label, extra) {
      var b = el("button", "fl-tb", ICON[name]);
      b.type = "button"; b.title = label; b.setAttribute("aria-label", label);
      if (extra) extra(b);
      tools.appendChild(b);
      return b;
    }
    var bToc = tb("toc", "All pages");
    var bZoom = tb("zoom", "Read these pages at full size");
    var bFull = tb("full", "Full screen");
    var bSound = tb("sound", "Page-turn sound", function (b) { b.setAttribute("aria-pressed", "true"); });
    if (opt.pdf) {
      var dl = el("a", "fl-dl", ICON.dl + "<span>Download PDF</span>");
      dl.href = opt.pdf; dl.setAttribute("download", "");
      dl.setAttribute("aria-label", "Download the flipbook as a PDF");
      top.appendChild(dl);
    }
    top.appendChild(tools);

    var stage = el("div", "fl-stage");
    var prev = el("button", "fl-nav fl-prev", ICON.prev); prev.type = "button"; prev.setAttribute("aria-label", "Previous page");
    var next = el("button", "fl-nav fl-next", ICON.next); next.type = "button"; next.setAttribute("aria-label", "Next page");
    var wrap = el("div", "fl-wrap");
    var loading = el("div", "fl-loading", "Opening the flipbook\u2026");
    var book = el("div", "fl-book");
    wrap.append(loading, book);
    stage.append(prev, wrap, next);

    var foot = el("div", "fl-foot");
    var slider = el("input", "fl-slider"); slider.type = "range"; slider.min = "1"; slider.value = "1";
    slider.setAttribute("aria-label", "Go to page");
    var plabel = el("span", "fl-plabel"); plabel.setAttribute("aria-live", "polite");
    foot.append(slider, plabel);

    var tocD = el("dialog", "fl-dlg", '<div class="fl-dh"><h2>All pages</h2><button type="button" class="fl-tb" data-close aria-label="Close">' + ICON.close + '</button></div><div class="fl-grid"></div>');
    tocD.setAttribute("aria-label", "All pages");
    var zoomD = el("dialog", "fl-dlg fl-zoomd", '<div class="fl-dh"><h2>Reading view</h2><button type="button" class="fl-tb" data-close aria-label="Close">' + ICON.close + '</button></div><div class="fl-zv"></div>');
    zoomD.setAttribute("aria-label", "Reading view");
    root.append(top, stage, foot, tocD, zoomD);

    var clones = [], N = 0;
    function idx() { return pf ? pf.getCurrentPageIndex() : 0; }
    function visible() {
      var i = idx();
      if (!pf || pf.getOrientation() === "portrait" || i === 0 || i === N - 1) return [i];
      var l = i % 2 ? i : i - 1;
      return [l, l + 1].filter(function (x) { return x >= 0 && x < N; });
    }
    function sync() {
      var v = visible(), last = v[v.length - 1];
      slider.value = String(v[0] + 1);
      plabel.textContent = v.length > 1 ? "Pages " + (v[0] + 1) + "\u2013" + (last + 1) + " of " + N : "Page " + (v[0] + 1) + " of " + N;
      prev.disabled = v[0] === 0; next.disabled = last >= N - 1;
      if (opt.hash) { try { history.replaceState(null, "", "#page-" + (v[0] + 1)); } catch (e) {} }
    }
    function go(i) { if (pf) pf.flip(Math.max(0, Math.min(N - 1, i))); }
    function startPage() {
      if (!opt.hash) return 0;
      var m = /^#page-(\d+)$/.exec(location.hash);
      return m ? Math.max(0, Math.min(N - 1, +m[1] - 1)) : 0;
    }
    function rustle() {
      if (!soundOn) return;
      try {
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        var len = Math.floor(actx.sampleRate * 0.42), buf = actx.createBuffer(1, len, actx.sampleRate), d = buf.getChannelData(0);
        for (var i = 0; i < len; i++) { var t = i / len; d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.2) * (0.35 + 0.65 * Math.abs(Math.sin(t * 9))); }
        var s = actx.createBufferSource(); s.buffer = buf;
        var f = actx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 2400; f.Q.value = 0.7;
        var g = actx.createGain(); g.gain.value = 0.2;
        s.connect(f); f.connect(g); g.connect(actx.destination); s.start();
      } catch (e) {}
    }

    loadPages().then(function (html) {
      if (dead) return;
      book.innerHTML = html;
      var src = Array.prototype.slice.call(book.querySelectorAll(".fl-page"));
      N = src.length; slider.max = String(N);
      clones = src.map(function (p) { return p.cloneNode(true); });
      if (!window.St || !window.St.PageFlip) throw new Error("engine");
      pf = new window.St.PageFlip(book, {
        width: 500, height: 707, size: "stretch", minWidth: 280, maxWidth: 1100, minHeight: 396, maxHeight: 1556,
        showCover: true, usePortrait: true, autoSize: false, maxShadowOpacity: 0.45,
        flippingTime: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 850,
        mobileScrollSupport: false, startPage: startPage(), clickEventForward: true
      });
      pf.on("init", function () { loading.remove(); sync(); });
      pf.on("flip", sync);
      pf.on("changeOrientation", sync);
      pf.on("changeState", function (e) { if (e.data === "flipping") rustle(); });
      pf.loadFromHTML(src);

      /* contents grid */
      var grid = tocD.querySelector(".fl-grid");
      clones.forEach(function (c, i) {
        var b = el("button", "fl-th"); b.type = "button"; b.dataset.i = i;
        var tp = el("div", "fl-tp"); tp.appendChild(c.cloneNode(true));
        var l = el("div"); l.textContent = (i + 1) + " \u00b7 " + (c.dataset.t || "");
        b.append(tp, l);
        b.addEventListener("click", function () { tocD.close(); pf.turnToPage(i); sync(); });
        grid.appendChild(b);
      });
    }).catch(function () {
      if (!dead) loading.textContent = "The flipbook could not load. Check your connection and refresh the page.";
    });

    /* contents entries inside the book turn to their page */
    on(book, "click", function (e) {
      var b = e.target.closest && e.target.closest("[data-go]");
      if (b) { e.stopPropagation(); go(+b.dataset.go); }
    }, true);
    prev.addEventListener("click", function () { pf && pf.flipPrev(); });
    next.addEventListener("click", function () { pf && pf.flipNext(); });
    slider.addEventListener("input", function () { if (pf) { pf.turnToPage(+slider.value - 1); sync(); } });
    on(window, "keydown", function (e) {
      if (!pf || root.querySelector("dialog[open]")) return;
      var t = e.target, tag = t && t.tagName;
      if (tag === "INPUT" && t !== slider || tag === "TEXTAREA" || tag === "SELECT" || (t && t.isContentEditable)) return;
      if (document.querySelector(".menu-ov")) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); pf.flipNext(); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); pf.flipPrev(); }
    });
    if (opt.hash) on(window, "hashchange", function () { var s = startPage(); if (pf && visible().indexOf(s) < 0) { pf.turnToPage(s); sync(); } });

    bToc.addEventListener("click", function () {
      var v = visible();
      tocD.querySelectorAll(".fl-th").forEach(function (t) { t.setAttribute("aria-current", String(v.indexOf(+t.dataset.i) >= 0)); });
      tocD.showModal();
    });
    bZoom.addEventListener("click", function () {
      var z = zoomD.querySelector(".fl-zv"); z.textContent = "";
      visible().forEach(function (i) { if (!clones[i]) return; var w = el("div", "fl-zp"); w.appendChild(clones[i].cloneNode(true)); z.appendChild(w); });
      z.querySelectorAll("[data-go]").forEach(function (b) { b.addEventListener("click", function () { zoomD.close(); go(+b.dataset.go); }); });
      zoomD.showModal();
    });
    root.querySelectorAll("[data-close]").forEach(function (b) { b.addEventListener("click", function () { b.closest("dialog").close(); }); });
    [tocD, zoomD].forEach(function (d) { d.addEventListener("click", function (e) { if (e.target === d) d.close(); }); });
    bFull.addEventListener("click", function () {
      try {
        if (document.fullscreenElement) document.exitFullscreen();
        else if (root.requestFullscreen) root.requestFullscreen().catch(function () {});
      } catch (e) {}
    });
    bSound.addEventListener("click", function () { soundOn = !soundOn; bSound.setAttribute("aria-pressed", String(soundOn)); });

    return Promise.resolve(function destroy() {
      dead = true;
      offs.forEach(function (f) { f(); });
      try { if (pf) pf.destroy(); } catch (e) {}
      try { if (actx) actx.close(); } catch (e) {}
      root.textContent = "";
      root.classList.remove("flb");
    });
  }

  window.PBFlipbook = { mount: mount };

  /* the shareable page mounts itself */
  var auto = document.querySelector("[data-flipbook-auto]");
  if (auto) {
    var print = /[?&]print\b/.test(location.search);
    mount(auto, { hash: !print, print: print, pdf: auto.getAttribute("data-pdf") || "" });
  }
})();
