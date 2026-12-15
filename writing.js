(function () {
/* ============================================================================
   IMPROVING WRITING
   ----------------------------------------------------------------------------
   WritingView ..... #/writing    three closed accordions:
                                  Planning for writing  (the school's English unit guidance)
                                  Improving writing     (what the research says, with sources)
                                  Coaching writing      (the coaching cycle with writing as the focus)
   (the home-page entry is a card in the Foundations band, components.js)
   All text lives in content.js under `writing`. Strategies are linked by id; a hidden
   or missing strategy is left out rather than shown as a broken link.
   ============================================================================ */
const h = React.createElement;
const { useEffect } = React;

function goLink(ctx, route, href) {
  return { href, onClick: e => { e.preventDefault(); ctx.go(route); } };
}
function E(props) {
  return h(window.Editable, props);
}
const P = (...rest) => ["writing", ...rest];

function Cites({ ids, W }) {
  const src = (ids || []).map(id => (W.sources || []).find(s => s.id === id)).filter(Boolean);
  if (!src.length) return null;
  return h("span", { className: "cl-cite" }, "(" + src.map(s => s.short).join("; ") + ")");
}

/* one accordion: the heading is the summary, closed until opened */
function Fold({ id, title, children }) {
  return h("section", { id, className: "coach-sec coach-fold wr-fold" },
    h("details", { className: "coach-acc" },
      h("summary", null, h("h2", null, title),
        h("span", { className: "coach-acc-icon", "aria-hidden": "true" })),
      h("div", { className: "coach-acc-body" }, children)));
}

/* playbook strategies as small links: "Try: Modelling · Mini-whiteboards" */
function TryLinks({ ids, ctx, C, label }) {
  const list = (ids || []).map(id => C.strategies.find(s => s.id === id && !s.hidden)).filter(Boolean);
  if (!list.length) return null;
  return h("div", { className: "wr-try" },
    h("span", { className: "wr-try-h" }, label || "Playbook strategies"),
    h("ul", null, list.map(s => h("li", { key: s.id, style: window.phaseVars(s.phase) },
      h("a", Object.assign({ className: "wr-chip" }, goLink(ctx, { view: "strategy", id: s.id }, "#/strategy/" + s.id)),
        h(window.Icon, { name: s.icon, size: 16 }), s.title)))));
}

function Planning({ W, ctx, C }) {
  const L = W.planning || {};
  const PP = (...r) => P("planning", ...r);
  return h(React.Fragment, null,
    h("h3", { className: "wr-h3" }, L.term),
    E({ tag: "p", className: "wr-p", value: L.intro, path: PP("intro") }),
    L.example && E({ tag: "p", className: "wr-p wr-ex", value: L.example, path: PP("example") }),
    (L.texts || []).length > 0 && h("div", { className: "wr-table-wrap" },
      h("table", { className: "wr-table" },
        h("caption", null, "Classic texts by year group"),
        h("thead", null, h("tr", null, h("th", { scope: "col" }, "Year group"), h("th", { scope: "col" }, "Text"))),
        h("tbody", null, L.texts.map((t, i) => h("tr", { key: i },
          h("th", { scope: "row" }, t.year),
          h("td", null, E({ tag: "span", value: t.text, path: PP("texts", i, "text") }))))))),

    h("h3", { className: "wr-h3" }, "Typical unit structure"),
    L.stagesNote && E({ tag: "p", className: "wr-note", value: L.stagesNote, path: PP("stagesNote") }),
    h("ol", { className: "wr-stages" },
      (L.stages || []).map((s, i) => h("li", { key: i, className: "wr-stage" },
        h("span", { className: "wr-n", "aria-hidden": "true" }, i + 1),
        h("div", { className: "wr-stage-b" },
          E({ tag: "h4", value: s.t, path: PP("stages", i, "t") }),
          E({ tag: "p", value: s.d, path: PP("stages", i, "d") }),
          (s.release || []).length > 0 && h("ul", { className: "wr-release" },
            s.release.map((r, j) => h("li", { key: j },
              E({ tag: "b", value: r.t, path: PP("stages", i, "release", j, "t") }), " ",
              E({ tag: "span", value: r.d, path: PP("stages", i, "release", j, "d") })))),
          s.tip && E({ tag: "p", className: "wr-tip", value: s.tip, path: PP("stages", i, "tip") }),
          h(TryLinks, { ids: s.try, ctx, C }))))),

    L.starters && h("div", { className: "cl-box wr-starters" },
      h("h3", null, "Lesson starters (10 minutes)"),
      E({ tag: "p", value: L.starters, path: PP("starters") }),
      h(TryLinks, { ids: L.starterTry, ctx, C })),
    (W.sources || []).some(x => x.id === "school") && h("p", { className: "wr-from" }, "Source: ", W.sources.find(x => x.id === "school").cite));
}

function Improving({ W, ctx, C }) {
  const L = W.improving || {};
  const PP = (...r) => P("improving", ...r);
  return h(React.Fragment, null,
    E({ tag: "p", className: "wr-p", value: L.intro, path: PP("intro") }),
    h("ol", { className: "cl-causes wr-points" },
      (L.points || []).map((x, i) => h("li", { key: i, className: "cl-cause" },
        E({ tag: "h3", value: x.t, path: PP("points", i, "t") }),
        h("p", { className: "cl-cause-d" }, E({ tag: "span", value: x.d, path: PP("points", i, "d") }), " ", h(Cites, { ids: x.s, W })),
        x.where && h("p", { className: "wr-where" }, h("b", null, "In our units: "), x.where),
        h(TryLinks, { ids: x.try, ctx, C })))),
    L.ta && h("div", { className: "cl-box cl-ta wr-ta" },
      h("h3", null, "If you are a TA"),
      h("p", null, E({ tag: "span", value: L.ta, path: PP("ta") }), " ", h(Cites, { ids: L.taSources, W }))));
}

function Coaching({ W, ctx, C }) {
  const L = W.coaching || {};
  const PP = (...r) => P("coaching", ...r);
  const hasCoaching = C.coaching && C.coaching.title;
  return h(React.Fragment, null,
    E({ tag: "p", className: "wr-p", value: L.intro, path: PP("intro") }),
    h("ol", { className: "wr-cycle" },
      (L.steps || []).map((s, i) => h("li", { key: i },
        h("span", { className: "wr-n", "aria-hidden": "true" }, i + 1),
        h("span", null,
          E({ tag: "b", value: s.t, path: PP("steps", i, "t") }), " ",
          E({ tag: "span", value: s.d, path: PP("steps", i, "d") }))))),
    (L.examples || []).length > 0 && h(React.Fragment, null,
      h("h3", { className: "wr-h3" }, "Precise steps for writing lessons"),
      h("ul", { className: "cl-list wr-examples" },
        L.examples.map((t, i) => E({ key: i, tag: "li", value: t, path: PP("examples", i) })))),
    L.evidence && h("div", { className: "cl-box wr-evidence" },
      h("h3", null, "What to look at"),
      E({ tag: "p", value: L.evidence, path: PP("evidence") })),
    hasCoaching && h("p", { className: "wr-from no-print" },
      "The full cycle, the visit sheet and the coaching cards are in ",
      h("a", goLink(ctx, { view: "coaching" }, "#/coaching"), C.coaching.title), "."));
}

function WritingView() {
  const ctx = window.useCtx();
  const C = ctx.content;
  const W = C.writing || {};
  useEffect(() => { window.scrollTo(0, 0); }, []);
  /* accordions and the sources list are native disclosures: open them for printing */
  useEffect(() => {
    const sel = ".wr details";
    const before = () => document.querySelectorAll(sel).forEach(d => { if (!d.open) { d.dataset.printOpened = "1"; d.open = true; } });
    const after = () => document.querySelectorAll(sel + "[data-print-opened]").forEach(d => { d.open = false; delete d.dataset.printOpened; });
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => { window.removeEventListener("beforeprint", before); window.removeEventListener("afterprint", after); };
  }, []);
  if (!W.title) return h("div", { className: "page" }, "Not found.");
  const used = (W.sources || []);
  return h("div", { className: "page view-enter cl wr", style: window.phaseVars("found") },
    h("a", Object.assign({ className: "dt-back no-print" }, goLink(ctx, { view: "home" }, "#/")),
      h(window.Icon, { name: "arrow-left", size: 16 }), "Back to journey"),
    h("div", { className: "page-head" },
      h("div", { className: "kicker" }, W.kicker),
      h("h1", { className: "text-pretty" }, W.title),
      E({ className: "ph-lead text-pretty", tag: "p", path: P("lead"), value: W.lead })),

    h("div", { className: "wr-folds" },
      W.planning && h(Fold, { id: "wr-planning", title: W.planning.title }, h(Planning, { W, ctx, C })),
      W.improving && h(Fold, { id: "wr-improving", title: W.improving.title }, h(Improving, { W, ctx, C })),
      W.coaching && h(Fold, { id: "wr-coaching", title: W.coaching.title }, h(Coaching, { W, ctx, C }))),

    used.length > 0 && h("details", { className: "cl-sources wr-sources" },
      h("summary", null, "Sources (" + used.length + ")"),
      h("ul", null, used.map(x => h("li", { key: x.id }, x.cite)))));
}

window.WritingView = WritingView;
})();
