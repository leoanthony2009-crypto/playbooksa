(function () {
/* ============================================================================
   IMPROVING WRITING
   ----------------------------------------------------------------------------
   WritingView ..... #/writing    three closed accordions:
                                  Planning for writing  (the school's English unit guidance)
                                  Improving writing     (what the research says, with sources)
                                  Coaching writing      (the coaching cycle with writing as the focus)
                  and, above them, Writing Excellence: eight areas, each opening at
   WritingAreaView .. #/writing/:id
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


/* ---- Writing Excellence ------------------------------------------------------
   ExcellenceBlock .. on #/writing: the eight areas as cards, and the six-step structure
   WritingAreaView .. #/writing/:id  one area in six steps: Understand, See it, Try it,
                                     Adapt it, Check it, Reflect
   Text lives in content.js under `writing.excellence`. Every Understand point cites a
   source in `writing.sources`. */
function ExcellenceBlock({ W, ctx }) {
  const X = W.excellence;
  const XP = (...r) => P("excellence", ...r);
  return h("section", { id: "wr-excellence", className: "wx", "aria-labelledby": "wx-h" },
    h("h2", { id: "wx-h", className: "wx-title" }, X.title),
    E({ tag: "p", className: "wx-tag", value: X.tagline, path: XP("tagline") }),
    X.intro && E({ tag: "p", className: "wr-p", value: X.intro, path: XP("intro") }),
    h("ol", { className: "wx-steps", "aria-label": "Every area follows the same six steps" },
      (X.steps || []).map((st, i) => h("li", { key: st.id },
        h("span", { className: "wx-sn", "aria-hidden": "true" }, i + 1),
        h("span", null, h("b", null, st.t), " ", st.q)))),
    h("ul", { className: "wx-grid" },
      (X.areas || []).map(a => h("li", { key: a.id },
        h("a", Object.assign({ className: "wx-card" }, goLink(ctx, { view: "writingarea", id: a.id }, "#/writing/" + a.id)),
          h("span", { className: "wx-num", "aria-hidden": "true" }, a.n),
          h("span", { className: "wx-card-t" }, a.title),
          h("span", { className: "wx-card-d" }, a.sub),
          h("span", { className: "fc-go", "aria-hidden": "true" }, "Open ", h(window.Icon, { name: "arrow-right", size: 14 })))))));
}

/* the interactive builder in 05: choose a year group and a purpose, get a sequence */
function SequenceBuilder({ B }) {
  const [yr, setYr] = React.useState((B.years[3] || B.years[0]).id);
  const [pu, setPu] = React.useState(B.purposes[0].id);
  const y = B.years.find(x => x.id === yr) || B.years[0];
  const p = B.purposes.find(x => x.id === pu) || B.purposes[0];
  const purpose = p.label.replace(/^To /, "to ");
  const seq = [
    ["Hook", "Set up the purpose (" + purpose + ") and the real reader (" + p.audience + "). Immerse pupils in the context and collect vocabulary and ideas."],
    ["Read as writers", "Read and discuss a high-quality model in one of these forms: " + p.forms + ". Ask how the writer has made it work for the reader."],
    ["Build the toolkit", "From the model, collect the features of writing " + purpose + ": " + p.features + "."],
    ["Sentence craft", "Teach the " + y.label + " focus. " + y.focus + " Practise it in short, focused tasks using the unit's content."],
    ["Model, share, guide", "Modelled writing with thinking aloud, then shared writing, then guided groups. Keep the model on display."],
    ["Plan", "Pupils plan with the toolkit and the model in front of them."],
    ["Write", "Pupils write independently, applying the toolkit and the sentence focus."],
    ["Edit and improve", "One focus from the toolkit, one example fixed together, then time to edit. Purple pens."],
    ["Publish", "Share the final piece with its reader: " + p.audience + "."]
  ];
  if (yr === "r") seq.splice(5, 3, ["Say it, then write it", "Children say their sentence aloud, then write it, sounding out words. Adults scribe longer ideas where needed."], ["Read it back", "Children read their writing back to an adult or a friend and check it makes sense."]);
  return h("div", { className: "wx-builder" },
    h("div", { className: "wx-pick" },
      h("label", null, h("span", null, "Year group"),
        h("select", { value: yr, onChange: e => setYr(e.target.value) }, B.years.map(x => h("option", { key: x.id, value: x.id }, x.label)))),
      h("label", null, h("span", null, "Purpose"),
        h("select", { value: pu, onChange: e => setPu(e.target.value) }, B.purposes.map(x => h("option", { key: x.id, value: x.id }, x.label))))),
    h("h3", { className: "wx-seq-h", "aria-live": "polite" }, y.label + ": writing " + purpose),
    h("ol", { className: "wr-stages wx-seq" },
      seq.map(([t, d], i) => h("li", { key: yr + pu + i, className: "wr-stage" },
        h("span", { className: "wr-n", "aria-hidden": "true" }, i + 1),
        h("div", { className: "wr-stage-b" }, h("h4", null, t), h("p", null, d))))),
    h("p", { className: "wr-note" }, "Forms for this purpose: " + p.forms + ". The year-group focus is a summary of the national curriculum (early years framework for Reception)."));
}

function WritingAreaView({ id }) {
  const ctx = window.useCtx();
  const C = ctx.content;
  const W = C.writing || {};
  const X = W.excellence || {};
  const list = X.areas || [];
  const i = list.findIndex(a => a.id === id);
  const a = list[i];
  useEffect(() => { window.scrollTo(0, 0); }, [id]);
  useEffect(() => {
    const before = () => document.querySelectorAll(".wx-area details").forEach(d => { if (!d.open) { d.dataset.printOpened = "1"; d.open = true; } });
    const after = () => document.querySelectorAll(".wx-area details[data-print-opened]").forEach(d => { d.open = false; delete d.dataset.printOpened; });
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => { window.removeEventListener("beforeprint", before); window.removeEventListener("afterprint", after); };
  }, []);
  const back = h("a", Object.assign({ className: "dt-back no-print" }, goLink(ctx, { view: "writing" }, "#/writing")),
    h(window.Icon, { name: "arrow-left", size: 16 }), W.title || "Back");
  if (!a) return h("div", { className: "page" }, back, h("p", null, "Not found."));
  const AP = (...r) => P("excellence", "areas", i, ...r);
  const steps = X.steps || [];
  const step = sid => steps.find(s => s.id === sid) || { t: sid, q: "" };
  const used = [];
  (a.understand || []).forEach(u => (u.s || []).forEach(x => { if (!used.includes(x)) used.push(x); }));
  const sources = used.map(x => (W.sources || []).find(y => y.id === x)).filter(Boolean);
  const prev = list[i - 1], next = list[i + 1];
  const Sec = (sid, n, body) => h("section", { id: "wx-" + sid, className: "cl-sec wx-sec wx-s-" + sid, "aria-labelledby": "wx-" + sid + "-h" },
    h("div", { className: "wx-sec-head" },
      h("span", { className: "wx-sn", "aria-hidden": "true" }, n),
      h("div", null,
        h("h2", { id: "wx-" + sid + "-h" }, step(sid).t),
        h("p", { className: "wx-q" }, step(sid).q))),
    body);

  return h("div", { className: "page view-enter cl wr wx-area", style: window.phaseVars("found") },
    back,
    h("div", { className: "page-head" },
      h("div", { className: "kicker" }, (X.title || "Writing Excellence") + " \u00b7 " + a.n),
      E({ tag: "h1", className: "text-pretty", value: a.title, path: AP("title") }),
      E({ className: "ph-lead text-pretty", tag: "p", path: AP("sub"), value: a.sub })),

    h("nav", { className: "dt-jump cl-jump wx-jump no-print", "aria-label": "Steps on this page" },
      steps.map((st, k) => h("button", {
        key: st.id,
        className: "dt-jump-btn",
        onClick: () => {
          window.scrollToId("wx-" + st.id);
          const t = document.getElementById("wx-" + st.id);
          if (t) { t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
        }
      }, (k + 1) + " " + st.t))),

    Sec("understand", 1, h(React.Fragment, null,
      h("ul", { className: "cl-list cl-why" },
        (a.understand || []).map((u, j) => h("li", { key: j },
          E({ tag: "span", value: u.t, path: AP("understand", j, "t") }), " ", h(Cites, { ids: u.s, W })))),
      sources.length > 0 && h("details", { className: "cl-sources" },
        h("summary", null, "Sources (" + sources.length + ")"),
        h("ul", null, sources.map(x => h("li", { key: x.id }, x.cite)))))),

    Sec("see", 2, h("ul", { className: "cl-list cl-signs" },
      (a.see || []).map((t, j) => E({ key: j, tag: "li", value: t, path: AP("see", j) })))),

    Sec("try", 3, h(React.Fragment, null,
      a.tryIntro && E({ tag: "p", className: "wr-p", value: a.tryIntro, path: AP("tryIntro") }),
      a.builder && h(SequenceBuilder, { B: a.builder }),
      (a.try || []).length > 0 && h("ol", { className: "wx-tries" },
        a.try.map((t, j) => h("li", { key: j, className: "wx-try" },
          E({ tag: "h3", value: t.t, path: AP("try", j, "t") }),
          E({ tag: "p", value: t.d, path: AP("try", j, "d") })))),
      (a.misconceptions || []).length > 0 && h(React.Fragment, null,
        h("h3", { className: "wr-h3" }, "Common misconceptions and next steps"),
        h("div", { className: "wr-table-wrap" },
          h("table", { className: "wr-table wx-mis" },
            h("thead", null, h("tr", null, h("th", { scope: "col" }, "Misconception"), h("th", { scope: "col" }, "What you might see"), h("th", { scope: "col" }, "Next teaching step"))),
            h("tbody", null, a.misconceptions.map((m, j) => h("tr", { key: j },
              h("th", { scope: "row" }, E({ tag: "span", value: m.m, path: AP("misconceptions", j, "m") })),
              h("td", { "data-label": "What you might see" }, E({ tag: "span", value: m.sign, path: AP("misconceptions", j, "sign") })),
              h("td", { "data-label": "Next teaching step" }, E({ tag: "span", value: m.next, path: AP("misconceptions", j, "next") })))))))),
      h(TryLinks, { ids: a.strategies, ctx, C }))),

    Sec("adapt", 4, h("ul", { className: "wx-adapt" },
      (a.adapt || []).map((x, j) => h("li", { key: j, className: x.who === "If you are a TA" ? "cl-ta" : "" },
        h("b", null, x.who), E({ tag: "span", value: x.d, path: AP("adapt", j, "d") }))))),

    Sec("check", 5, h("ul", { className: "cl-list" },
      (a.check || []).map((t, j) => E({ key: j, tag: "li", value: t, path: AP("check", j) })))),

    Sec("reflect", 6, h("div", { className: "cl-box wx-reflect" },
      h("ul", { className: "cl-list" },
        (a.reflect || []).map((t, j) => E({ key: j, tag: "li", value: t, path: AP("reflect", j) }))),
      C.coaching && C.coaching.title && h("p", { className: "wr-from no-print" },
        "Take one answer to a coaching conversation: see ",
        h("a", goLink(ctx, { view: "writing" }, "#/writing"), "Coaching writing"), " and ",
        h("a", goLink(ctx, { view: "coaching" }, "#/coaching"), C.coaching.title), "."))),

    h("nav", { className: "wx-pn no-print", "aria-label": "Other writing areas" },
      prev ? h("a", Object.assign({ className: "wx-pn-a" }, goLink(ctx, { view: "writingarea", id: prev.id }, "#/writing/" + prev.id)),
        h("span", null, "Previous"), h("b", null, prev.n + " " + prev.title)) : h("span"),
      next ? h("a", Object.assign({ className: "wx-pn-a wx-pn-next" }, goLink(ctx, { view: "writingarea", id: next.id }, "#/writing/" + next.id)),
        h("span", null, "Next"), h("b", null, next.n + " " + next.title)) : h("span")));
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

    W.excellence && (W.excellence.areas || []).length > 0 && h(ExcellenceBlock, { W, ctx }),
    W.excellence && h("h2", { className: "cl-h2 wr-units-h" }, "Our writing units"),
    h("div", { className: "wr-folds" },
      W.planning && h(Fold, { id: "wr-planning", title: W.planning.title }, h(Planning, { W, ctx, C })),
      W.improving && h(Fold, { id: "wr-improving", title: W.improving.title }, h(Improving, { W, ctx, C })),
      W.coaching && h(Fold, { id: "wr-coaching", title: W.coaching.title }, h(Coaching, { W, ctx, C }))),

    used.length > 0 && h("details", { className: "cl-sources wr-sources" },
      h("summary", null, "Sources (" + used.length + ")"),
      h("ul", null, used.map(x => h("li", { key: x.id }, x.cite)))));
}

window.WritingView = WritingView;
window.WritingAreaView = WritingAreaView;
})();
