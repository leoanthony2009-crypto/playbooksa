/* Motion for the home page (December 2026 design refresh), built on GSAP 3 (vendor/gsap.min.js,
   vendor/ScrollTrigger.min.js; GSAP's free "standard" licence).

   The page moves in three places only, and nothing else moves:
   1. The hero arrives once a visit: the title rises, then the school name, the lead and the facts
      follow, and the photograph settles from 1.05 to 1 inside its frame. About 1.1 seconds.
   2. One scroll moment: as the learning journey comes up the screen, "I Do · We Do · You Do"
      lights up word by word, following the scroll (it plays backwards if you scroll back up).
   3. Hover and press on cards and buttons, which is plain CSS in styles.css ("Motion layer").

   Everything is readable without this file: if GSAP is blocked or fails, or the device asks for
   reduced motion, the page simply stands as written. Only transform, opacity and the colour of the heading's words move. */
(function () {
  "use strict";
  var REDUCE = "(prefers-reduced-motion: reduce)";
  var EASE = "power3.out";   /* settles without overshoot, as cubic-bezier(.22,1,.36,1) */
  var entered = false;       /* the hero enters once a visit, never again on going back home */

  function ready() {
    return !!(window.gsap && window.matchMedia) && !window.matchMedia(REDUCE).matches;
  }
  if (window.gsap && window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);

  /* 1. hero entrance. Called from HomeView before the first paint, so nothing flashes. */
  function heroEnter(root) {
    if (entered || !root) return null;
    entered = true;
    if (!ready() || document.body.classList.contains("editing")) return null;
    var gsap = window.gsap;
    var h1 = root.querySelector("h1");
    var after = [].slice.call(root.querySelectorAll(".hero-crest, .hero-lead, .hero-meta > *"));
    var img = root.querySelector(".hero-figure img");
    var tl = gsap.timeline({
      defaults: { ease: EASE },
      onComplete: function () { gsap.set([h1, img].concat(after).filter(Boolean), { clearProps: "transform,opacity" }); }
    });
    if (h1) tl.from(h1, { yPercent: 18, opacity: 0, duration: 0.7 }, 0);
    if (after.length) tl.from(after, { y: 12, opacity: 0, duration: 0.52, stagger: 0.06 }, 0.3);
    if (img) tl.from(img, { scale: 1.05, duration: 1.1 }, 0);
    return tl;
  }

  /* 2. the journey heading lights up with the scroll. Returns a cleanup for HomeView. */
  function journeyMoment(heading) {
    if (!heading || !window.gsap || !window.ScrollTrigger) return function () {};
    var gsap = window.gsap;
    var mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", function () {
      if (document.body.classList.contains("editing")) return;
      var words = heading.querySelectorAll(".pw-btn, .jh-dot");
      if (!words.length) return;
      gsap.fromTo(words, { "--jh": 0 }, {
        "--jh": 1, ease: "none", stagger: 0.5,
        scrollTrigger: { trigger: heading, start: "top 92%", end: "top 48%", scrub: 0.6 }
      });
    });
    return function () { mm.revert(); };
  }

  window.pbMotion = { heroEnter: heroEnter, journeyMoment: journeyMoment };
})();
