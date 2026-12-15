(function () {
/* ============================================================================
   WHAT'S HAPPENING IN MY CLASS?
   ----------------------------------------------------------------------------
   ClassroomView ..... #/classroom        pick a situation
   SituationView ..... #/classroom/:id    one situation: what you might notice, possible
                                          causes with strategies to try, preconditions to
                                          check, a section for TAs, signs it is working,
                                          and the research behind it
   (the home-page entry is a card in the Foundations band, components.js)
   All text lives in content.js under `classroom`. Strategies are linked by id; a hidden
   or missing strategy is left out rather than shown as a broken link.
   ============================================================================ */
const h = React.createElement;
const { useEffect } = React;

function useParts() {
  const ctx = window.useCtx();
  return { ctx, C: ctx.content, K: ctx.content.classroom || {} };
}
function goLink(ctx, route, href) {
  return {
    href,
    onClick: e => {
      e.preventDefault();
      ctx.go(route);
    }
  };
}
function E(props) {
  return h(window.Editable, props);
}
const P = (...rest) => ["classroom", ...rest];

/* short source tags after a sentence, e.g. "Rosenshine 2012 · EEF 2019" */
function Cites({ ids, K }) {
  const src = (ids || []).map(id => (K.sources || []).find(s => s.id === id)).filter(Boolean);
  if (!src.length) return null;
  return h("span", { className: "cl-cite" }, "(" + src.map(s => s.short).join("; ") + ")");
}

/* ---- the list of situations ------------------------------------------------ */
function ClassroomView() {
  const { ctx, K } = useParts();
  useEffect(() => { window.scrollTo(0, 0); }, []);
  if (!K.title) return h("div", { className: "page" }, "Not found.");
  const list = K.situations || [];
  return h("div", { className: "page view-enter cl", style: window.phaseVars("found") },
    h("a", Object.assign({ className: "dt-back no-print" }, goLink(ctx, { view: "home" }, "#/")),
      h(window.Icon, { name: "arrow-left", size: 16 }), "Back to journey"),
    h("div", { className: "page-head" },
      h("div", { className: "kicker" }, K.kicker),
      h("h1", { className: "text-pretty" }, K.title),
      E({ className: "ph-lead text-pretty", tag: "p", path: P("lead"), value: K.lead })),

    h("ol", { className: "cl-steps", "aria-label": "How to use this section" },
      (K.steps || []).map((s, i) => h("li", { key: i },
        h("span", { className: "cl-n", "aria-hidden": "true" }, i + 1),
        h("span", null,
          E({ tag: "b", value: s.t, path: P("steps", i, "t") }), " ",
          E({ tag: "span", value: s.d, path: P("steps", i, "d") }))))),
    K.why && h("p", { className: "cl-note" },
      E({ tag: "span", value: K.why, path: P("why") }), " ", h(Cites, { ids: K.whySources, K })),

    h("h2", { className: "cl-h2" }, "What are you seeing?"),
    h("ul", { className: "cl-grid" },
      list.map(s => h("li", { key: s.id },
        h("a", Object.assign({ className: "cl-pick" }, goLink(ctx, { view: "situation", id: s.id }, "#/classroom/" + s.id)),
          h("span", { className: "cl-ico", "aria-hidden": "true" }, h(window.Icon, { name: s.icon || "eye", size: 21 })),
          h("span", { className: "cl-pick-t" }, s.title),
          h("span", { className: "cl-pick-d" }, s.sub),
          h("span", { className: "fc-go", "aria-hidden": "true" }, "Open ", h(window.Icon, { name: "arrow-right", size: 14 })))))),

    h("div", { className: "cl-two" },
      h("section", { className: "cl-box cl-ta", "aria-labelledby": "cl-ta-h" },
        h("h2", { id: "cl-ta-h" }, K.taTitle || "For teaching assistants"),
        h("p", null, E({ tag: "span", value: K.ta, path: P("ta") }), " ", h(Cites, { ids: K.taSources, K }))),
      h("section", { className: "cl-box plain", "aria-labelledby": "cl-send-h" },
        h("h2", { id: "cl-send-h" }, "Not a diagnosis"),
        h("p", null, E({ tag: "span", value: K.send, path: P("send") }), " ", h(Cites, { ids: K.sendSources, K })),
        K.coaching && h("p", null, E({ tag: "span", value: K.coaching, path: P("coaching") }), " ",
          h("a", goLink(ctx, { view: "coaching" }, "#/coaching"), "Instructional Coaching with the playbook"), "."))));
}

/* ---- one situation ---------------------------------------------------------- */
function StrategyLink({ s, why, ctx, C, path }) {
  const ph = (C.phases || []).find(p => p.id === s.phase);
  return h("li", { style: window.phaseVars(s.phase) },
    h("a", Object.assign({ className: "cl-try" }, goLink(ctx, { view: "strategy", id: s.id }, "#/strategy/" + s.id)),
      h("span", { className: "sc-ico", "aria-hidden": "true" }, h(window.Icon, { name: s.icon, size: 20 })),
      h("span", { className: "cl-try-b" },
        h("span", { className: "cl-try-t" }, s.title, ph && h("span", { className: "cl-phase" }, ph.label)),
        why && E({ tag: "span", className: "cl-try-d", value: why, path }))));
}

const JUMPS = [
  ["cl-causes", "Causes"],
  ["cl-check", "Check first"],
  ["cl-ta", "For TAs"],
  ["cl-signs", "Is it working?"],
  ["cl-why", "Research"]
];
function SituationView({ id }) {
  const { ctx, C, K } = useParts();
  useEffect(() => { window.scrollTo(0, 0); }, [id]);
  /* the sources list is a native disclosure; open it for printing */
  useEffect(() => {
    const before = () => document.querySelectorAll(".cl-sources").forEach(d => { if (!d.open) { d.dataset.printOpened = "1"; d.open = true; } });
    const after = () => document.querySelectorAll(".cl-sources[data-print-opened]").forEach(d => { d.open = false; delete d.dataset.printOpened; });
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => { window.removeEventListener("beforeprint", before); window.removeEventListener("afterprint", after); };
  }, []);
  const list = K.situations || [];
  const i = list.findIndex(x => x.id === id);
  const s = list[i];
  if (!s) return h("div", { className: "page" },
    h("a", Object.assign({ className: "dt-back" }, goLink(ctx, { view: "classroom" }, "#/classroom")),
      h(window.Icon, { name: "arrow-left", size: 16 }), K.title || "Back"),
    h("p", null, "Not found."));
  const L = K.labels || {};
  const SP = (...rest) => P("situations", i, ...rest);
  const strat = sid => C.strategies.find(x => x.id === sid && !x.hidden);
  const groups = (C.preconditions && C.preconditions.groups) || [];
  const used = [];
  (s.why || []).forEach(w => (w.s || []).forEach(x => { if (!used.includes(x)) used.push(x); }));
  const sources = used.map(x => (K.sources || []).find(y => y.id === x)).filter(Boolean);
  const evidence = (s.evidence || []).map(x => (C.research || []).find(r => r.id === x)).filter(Boolean);
  const also = (s.also || []).map(x => list.find(y => y.id === x)).filter(Boolean);

  return h("div", { className: "page view-enter cl cl-sit", style: window.phaseVars("found") },
    h("a", Object.assign({ className: "dt-back no-print" }, goLink(ctx, { view: "classroom" }, "#/classroom")),
      h(window.Icon, { name: "arrow-left", size: 16 }), "All situations"),
    h("div", { className: "page-head" },
      h("div", { className: "kicker" }, K.title),
      E({ tag: "h1", className: "text-pretty", value: s.title, path: SP("title") }),
      E({ className: "ph-lead text-pretty", tag: "p", path: SP("sub"), value: s.sub })),

    h("nav", { className: "dt-jump cl-jump no-print", "aria-label": "On this page" },
      JUMPS.map(([jid, label]) => h("button", {
        key: jid,
        className: "dt-jump-btn",
        onClick: () => {
          window.scrollToId(jid);
          const t = document.getElementById(jid);
          if (t) { t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
        }
      }, label))),

    (s.see || []).length > 0 && h("section", { className: "cl-sec cl-see" },
      h("h2", null, L.see || "You might notice"),
      h("ul", { className: "cl-list" }, s.see.map((t, j) => E({ key: j, tag: "li", value: t, path: SP("see", j) })))),

    h("section", { id: "cl-causes", className: "cl-sec" },
      h("h2", null, L.causes || "What might be causing it?"),
      h("ol", { className: "cl-causes" },
        (s.causes || []).map((c, j) => {
          const tries = (c.try || []).map((t, k) => ({ t, k, st: strat(t.id) })).filter(x => x.st);
          return h("li", { key: j, className: "cl-cause" },
            E({ tag: "h3", value: c.q, path: SP("causes", j, "q") }),
            c.d && E({ tag: "p", className: "cl-cause-d", value: c.d, path: SP("causes", j, "d") }),
            tries.length > 0 && h("div", { className: "cl-try-h" }, L.try || "Try"),
            tries.length > 0 && h("ul", { className: "cl-tries" },
              tries.map(x => h(StrategyLink, { key: x.k, s: x.st, why: x.t.why, ctx, C, path: SP("causes", j, "try", x.k, "why") }))));
        }))),

    h("section", { id: "cl-check", className: "cl-sec" },
      h("h2", null, L.check || "Check the preconditions first"),
      h("ul", { className: "cl-list cl-checks" },
        (s.check || []).map((c, j) => {
          const g = groups.find(x => x.id === c.group);
          return h("li", { key: j },
            E({ tag: "span", value: c.text, path: SP("check", j, "text") }),
            g && h("a", Object.assign({ className: "cl-group" }, goLink(ctx, { view: "foundations" }, "#/foundations")), g.title));
        }))),

    h("section", { id: "cl-ta", className: "cl-sec cl-box cl-ta" },
      h("h2", null, L.ta || "If you are a TA"),
      h("ul", { className: "cl-list" }, (s.ta || []).map((t, j) => E({ key: j, tag: "li", value: t, path: SP("ta", j) })))),

    h("section", { id: "cl-signs", className: "cl-sec" },
      h("h2", null, L.signs || "How you will know it is working"),
      h("ul", { className: "cl-list cl-signs" }, (s.signs || []).map((t, j) => E({ key: j, tag: "li", value: t, path: SP("signs", j) })))),

    h("section", { id: "cl-why", className: "cl-sec" },
      h("h2", null, L.why || "Why this works"),
      h("ul", { className: "cl-list cl-why" },
        (s.why || []).map((w, j) => h("li", { key: j },
          E({ tag: "span", value: w.t, path: SP("why", j, "t") }), " ", h(Cites, { ids: w.s, K })))),
      evidence.length > 0 && h("div", { className: "cl-evidence" },
        h("h3", null, L.evidence || "In the playbook’s research"),
        h("ul", { className: "cl-chips" }, evidence.map(r => h("li", { key: r.id },
          h("a", Object.assign({ className: "cl-chip" }, goLink(ctx, { view: "research" }, "#/research")), r.name, h("span", null, r.who)))))),
      sources.length > 0 && h("details", { className: "cl-sources" },
        h("summary", null, (L.sources || "Sources") + " (" + sources.length + ")"),
        h("ul", null, sources.map(x => h("li", { key: x.id }, x.cite))))),

    also.length > 0 && h("nav", { className: "cl-also no-print", "aria-label": L.also || "See also" },
      h("span", null, (L.also || "See also") + ":"),
      also.map(a => h("a", Object.assign({ key: a.id }, goLink(ctx, { view: "situation", id: a.id }, "#/classroom/" + a.id)), a.title))));
}

window.ClassroomView = ClassroomView;
window.SituationView = SituationView;
})();
