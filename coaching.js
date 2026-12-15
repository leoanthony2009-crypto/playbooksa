(function () {
/* ============================================================================
   INSTRUCTIONAL COACHING WITH THE PLAYBOOK
   ----------------------------------------------------------------------------
   CoachingView ...... #/coaching            the reading page
   CoachVisitView .... #/coaching/visit/:id  the two-sided A5 coaching card for one
                                             strategy: before, during and after the visit
   CoachCardsView .... #/coaching/cards      every card, for printing as one pack
   (the home-page entry is a card in the Foundations band, components.js)
   All text lives in content.js under `coaching`.
   ============================================================================ */
const h = React.createElement;
const { useEffect } = React;

function useParts() {
  const ctx = window.useCtx();
  return { ctx, C: ctx.content, K: ctx.content.coaching || {} };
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

/* ---- the four diagrams ------------------------------------------------------
   Built in HTML with the site's tokens (not images), so they stack on a phone,
   print cleanly and need no separate text alternative. The half-term and
   conversation diagrams summarise the full text that follows them, so they are
   hidden from screen readers (aria-hidden) to avoid reading the same thing twice;
   the model and the theory of change are read as ordered lists. */
function Flow({ items, cls, hidden, numbered }) {
  return h("ol", Object.assign({ className: "cd-flow " + (cls || "") }, hidden ? { "aria-hidden": "true" } : {}),
    items.map((it, i) => h("li", { key: i, className: "cd-step" + (it.open ? " cd-open" : "") },
      numbered && h("span", { className: "cd-n" }, i + 1),
      it.k && h("span", { className: "cd-k" }, it.k),
      h("b", { className: "cd-t" }, it.t),
      it.d && h("span", { className: "cd-d" }, it.d))));
}
function Figure({ id, caption, children, hidden }) {
  return h("figure", { className: "cd-fig", id },
    children,
    h("figcaption", Object.assign({ className: "cd-cap" }, hidden ? { "aria-hidden": "true" } : {}), caption));
}
function ModelDiagram({ M }) {
  return h(Figure, { caption: M.caption },
    h(Flow, { items: M.stages || [], cls: "cd-row6", numbered: true }),
    M.loop && h("p", { className: "cd-loop" }, h(window.Icon, { name: "arrow-left", size: 15 }), M.loop),
    h("ul", { className: "cd-base", "aria-label": "Supported by" }, (M.base || []).map(b => h("li", { key: b }, b))));
}

/* ---- the reading page ----------------------------------------------------- */
/* From "The half term" on, each section is a closed accordion: the heading is the
   summary, so the page reads as a list of topics. Jump links and print open them. */
function Fold({ id, title, children }) {
  return h("section", { id, className: "coach-sec coach-fold" },
    h("details", { className: "coach-acc" },
      h("summary", null, h("h2", null, title),
        h("span", { className: "coach-acc-icon", "aria-hidden": "true" })),
      h("div", { className: "coach-acc-body" }, children)));
}
function openAndJump(id) {
  const t = document.getElementById(id);
  const d = t && t.querySelector(":scope > details");
  if (d) d.open = true;
  window.scrollToId(id);
  if (t) { t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
}
const JUMPS = [
  ["coach-model", "Our model"],
  ["coach-half-term", "Half term"],
  ["coach-conversation", "Conversation"],
  ["coach-sheets", "Coaching cards"],
  ["coach-agreement", "Agreement"],
  ["coach-research", "Research"],
  ["coach-lead", "For the lead"]
];
function CoachingView() {
  const { ctx, C, K } = useParts();
  /* research and lead detail sit in native disclosures; open them all for printing */
  useEffect(() => {
    const before = () => document.querySelectorAll(".coach details").forEach(d => { if (!d.open) { d.dataset.printOpened = "1"; d.open = true; } });
    const after = () => document.querySelectorAll(".coach details[data-print-opened]").forEach(d => { d.open = false; delete d.dataset.printOpened; });
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => { window.removeEventListener("beforeprint", before); window.removeEventListener("afterprint", after); };
  }, []);
  if (!K.title) return h("div", { className: "page" }, "Not found.");
  const phases = C.phases || [];
  const M = K.model || {};
  const part = (label, value, path) => h("div", { className: "cw-part" },
    h("div", { className: "cw-label" }, label),
    E({ tag: "p", value, path }));
  return h("div", { className: "page view-enter coach", style: window.phaseVars("found") },
    h("a", Object.assign({ className: "dt-back no-print" }, goLink(ctx, { view: "home" }, "#/")),
      h(window.Icon, { name: "arrow-left", size: 16 }), "Back to journey"),

    h("div", { className: "page-head" },
      h("div", { className: "kicker" }, K.kicker),
      h("h1", { className: "text-pretty" }, K.title),
      E({ className: "ph-lead text-pretty", tag: "p", path: ["coaching", "lead"], value: K.lead }),
      K.purpose && E({ className: "coach-p coach-purpose", tag: "p", path: ["coaching", "purpose"], value: K.purpose })),

    h("div", { className: "dt-actions no-print" },
      K.pdf && h("a", { className: "act-btn primary", href: K.pdf, download: "" },
        h(window.Icon, { name: "download", size: 18 }), "Download the pack (PDF)"),
      h("button", { className: "act-btn", onClick: () => openAndJump("coach-sheets") },
        h(window.Icon, { name: "print", size: 18 }), "Coaching cards")),

    h("nav", { className: "dt-jump coach-jump no-print", "aria-label": "On this page" },
      JUMPS.map(([jid, label]) => h("button", {
        key: jid,
        className: "dt-jump-btn",
        onClick: () => openAndJump(jid)
      }, label))),

    h("p", { className: "coach-start" }, h("b", null, "Where to start. "), E({ tag: "span", value: K.start, path: ["coaching", "start"] })),

    h("p", { className: "coach-plan no-print" }, "Your own goals and reflections are kept in ",
      h("a", goLink(ctx, { view: "plan" }, "#/plan"), "My action plan"), ". It is separate from coaching."),

    /* our model */
    h("section", { id: "coach-model", className: "coach-sec" },
      h("h2", null, "Our model"),
      M.motto && E({ className: "coach-motto", tag: "p", value: M.motto, path: ["coaching", "model", "motto"] }),
      (M.text || []).map((t, i) => E({ key: i, className: "coach-p", tag: "p", value: t, path: ["coaching", "model", "text", i] })),
      h(ModelDiagram, { M }),
      M.support && E({ className: "coach-p", tag: "p", value: M.support, path: ["coaching", "model", "support"] })),

    /* the half term */
    h(Fold, { id: "coach-half-term", title: "The half term" },
      h(Figure, { caption: K.halfTermCaption, hidden: true },
        h(Flow, { items: (K.weeks || []).map((w, i) => ({ k: w.when, t: w.name, d: w.short, open: i === (K.weeks.length - 1) })), cls: "cd-row5", hidden: true })),
      h("ol", { className: "coach-weeks" }, (K.weeks || []).map((w, i) =>
        h("li", { key: i, className: "coach-week" },
          h("div", { className: "cw-head" },
            h("span", { className: "cw-n", "aria-hidden": "true" }, i + 1),
            h("h3", null, w.name),
            h("span", { className: "cw-when" }, w.when)),
          h("div", { className: "cw-body" },
            part("Teachers, in pairs", w.teachers, ["coaching", "weeks", i, "teachers"]),
            part("Playbook lead and headteacher", w.school, ["coaching", "weeks", i, "school"]),
            part("From the playbook", w.playbook, ["coaching", "weeks", i, "playbook"]))))),
      E({ className: "coach-again", tag: "p", value: K.again, path: ["coaching", "again"] })),

    /* who does what, and time */
    h(Fold, { id: "coach-what", title: "Who does what" },
      h(window.Bullets, { items: K.roles || [], path: ["coaching", "roles"] }),
      h("div", { className: "coach-box plain coach-time" },
        h("h3", null, "What it costs in time (planning estimates)"),
        h(window.Bullets, { items: K.time || [], path: ["coaching", "time"] }),
        K.timeNote && E({ className: "coach-note", tag: "p", value: K.timeNote, path: ["coaching", "timeNote"] }))),

    /* the conversation */
    h(Fold, { id: "coach-conversation", title: "The conversation: 15 minutes" },
      h(Figure, { caption: K.conversationCaption, hidden: true },
        h(Flow, { items: (K.conversation || []).map((c, i, a) => ({ k: c.min, t: c.t.replace(/\.$/, ""), open: i === a.length - 1 })), cls: "cd-row5 cd-conv", hidden: true })),
      h("ol", { className: "coach-lines" }, (K.conversation || []).map((c, i) =>
        h("li", { key: i },
          h("span", { className: "cl-n", "aria-hidden": "true" }, i + 1),
          h("div", null,
            E({ tag: "b", value: c.t, path: ["coaching", "conversation", i, "t"] }), " ",
            c.min && h("span", { className: "cl-min" }, "(" + c.min + ") "),
            E({ tag: "span", value: c.d, path: ["coaching", "conversation", i, "d"] }))))),
      K.conversationNote && E({ className: "coach-note", tag: "p", value: K.conversationNote, path: ["coaching", "conversationNote"] }),
      K.stepTitle && h("div", { className: "coach-box coach-step" },
        h("h3", null, K.stepTitle),
        E({ className: "coach-p", tag: "p", value: K.stepLead, path: ["coaching", "stepLead"] }),
        h(window.Bullets, { items: K.stepExamples || [], path: ["coaching", "stepExamples"] }),
        E({ className: "coach-note", tag: "p", value: K.stepNote, path: ["coaching", "stepNote"] }))),

    /* coaching cards */
    h(Fold, { id: "coach-sheets", title: "Coaching cards: before, during and after" },
      E({ className: "coach-p", tag: "p", value: K.sheetLead, path: ["coaching", "sheetLead"] }),
      h("div", { className: "dt-actions no-print cc-actions" },
        K.cardsPdf && h("a", { className: "act-btn primary", href: K.cardsPdf, download: "" },
          h(window.Icon, { name: "download", size: 18 }), "Download all 15 cards (PDF)"),
        h("a", Object.assign({ className: "act-btn" }, goLink(ctx, { view: "coachcards" }, "#/coaching/cards")),
          h(window.Icon, { name: "print", size: 18 }), "Print all cards")),
      h("div", { className: "coach-sheets" }, phases.map(p =>
        h("div", { key: p.id, className: "cs-phase", style: window.phaseVars(p.id) },
          h("h3", null, p.label + " · " + p.name),
          h("ul", null, C.strategies.filter(s => s.phase === p.id && !s.hidden).map(s =>
            h("li", { key: s.id },
              h("a", goLink(ctx, { view: "coachvisit", id: s.id }, "#/coaching/visit/" + s.id), s.title))))))),
      K.sheetNote && E({ className: "coach-note", tag: "p", value: K.sheetNote, path: ["coaching", "sheetNote"] })),

    /* agreement */
    h(Fold, { id: "coach-agreement", title: "The coaching agreement" },
      E({ className: "coach-p", tag: "p", value: K.agreementLead, path: ["coaching", "agreementLead"] }),
      h("ol", { className: "coach-terms" }, (K.agreement || []).map((t, i) =>
        h("li", { key: i }, E({ tag: "span", value: t, path: ["coaching", "agreement", i] })))),
      E({ className: "coach-note", tag: "p", value: K.agreementNote, path: ["coaching", "agreementNote"] })),

    /* research */
    h(Fold, { id: "coach-research", title: "What the research supports" },
      K.researchLead && E({ className: "coach-p", tag: "p", value: K.researchLead, path: ["coaching", "researchLead"] }),
      h("figure", { className: "cd-fig" },
        h("ol", { className: "cd-flow cd-col cd-toc" }, (K.toc || []).map((s, i, a) =>
          h("li", { key: i, className: "cd-step" + (i === a.length - 1 ? " cd-open" : "") },
            h("b", { className: "cd-t" }, s.t), h("span", { className: "cd-d" }, s.d)))),
        h("figcaption", { className: "cd-cap" }, K.tocCaption)),
      h("div", { className: "coach-two" },
        h("div", { className: "coach-box" },
          h("h3", null, "What we can tell"),
          h(window.Bullets, { items: K.canTell || [], path: ["coaching", "canTell"] })),
        h("div", { className: "coach-box plain" },
          h("h3", null, "What we cannot tell"),
          h(window.Bullets, { items: K.cannotTell || [], path: ["coaching", "cannotTell"] }))),
      h("details", { className: "coach-more" },
        h("summary", null, K.researchMore || "The studies behind this"),
        h(window.Bullets, { items: K.research || [], path: ["coaching", "research"] })),
      E({ className: "coach-note", tag: "p", value: K.researchNote, path: ["coaching", "researchNote"] })),

    /* the lead */
    h(Fold, { id: "coach-lead", title: "For the playbook lead" },
      E({ className: "coach-p", tag: "p", value: K.leadIntro, path: ["coaching", "leadIntro"] }),
      h("dl", { className: "coach-dl" }, (K.leadWeeks || []).map((w, i) => [
        h("dt", { key: "t" + i }, w.when),
        h("dd", { key: "d" + i }, E({ tag: "span", value: w.what, path: ["coaching", "leadWeeks", i, "what"] }))])),
      h("div", { className: "coach-two" },
        h("div", { className: "coach-box" },
          h("h3", null, "When it starts to slip"),
          h(window.Bullets, { items: K.slips || [], path: ["coaching", "slips"] })),
        h("div", { className: "coach-box plain" },
          h("h3", null, "Ground rules"),
          h(window.Bullets, { items: K.rules || [], path: ["coaching", "rules"] }))),
      E({ className: "coach-note", tag: "p", value: K.packNote, path: ["coaching", "packNote"] })));
}

/* ---- the two-sided A5 coaching card --------------------------------------
   Side 1: what we are observing, and before the visit.
   Side 2: during the visit (low-inference notes), and after it (the five lines).
   Wording lives in content.js under coaching.card; the points and errors come
   from the strategy, so a card always matches its strategy page. */
function Box() {
  return h("span", { className: "cc-box", "aria-hidden": "true" });
}
function Write({ label, small, cls }) {
  return h("div", { className: "cc-write" + (cls ? " " + cls : "") },
    label && h("span", { className: "cc-wl" }, label, small && h("small", null, " " + small)),
    h("i", { "aria-hidden": "true" }));
}
function Ticks({ items }) {
  return h("span", { className: "cc-ticks" }, items.map(t => h("span", { key: t, className: "cc-tk" }, h(Box), " " + t)));
}
function StageHead({ n, title, who }) {
  return h("div", { className: "cc-stage-h" },
    h("span", { className: "cc-stage-n", "aria-hidden": "true" }, n),
    h("div", null, h("h3", null, title), who && h("p", null, who)));
}
function CoachCard({ s, C, K, level }) {
  const card = K.card || {};
  const B = card.before || {}, D = card.during || {}, A = card.after || {};
  const phase = (C.phases || []).find(p => p.id === s.phase) || {};
  const points = s.excellent || [];
  const errors = s.errors || [];
  const lines = K.conversation || [];
  const kick = [phase.label, phase.name, card.name || "Coaching card"].filter(Boolean).join(" · ");
  const T = level === 1 ? "h1" : "h2";
  const foot = h("footer", { className: "cc-foot" },
    h("span", null, card.foot),
    h("span", null, C.meta.school + " · " + C.meta.title + " · v" + C.meta.version));
  const side = (n, kids) => h("article", { className: "cc-side cc-s" + n, style: window.phaseVars(s.phase), "aria-label": s.title + ", side " + n + " of 2" }, kids);
  return h(React.Fragment, null,
    side(1, [
      h("header", { key: "h", className: "cc-head" },
        h("div", { className: "cc-ic", "aria-hidden": "true" }, h(window.Icon, { name: s.icon, size: 24 })),
        h("div", { className: "cc-titles" },
          h("div", { className: "cc-kick" }, kick),
          h(T, { className: "cc-title" }, s.title)),
        h("span", { className: "cc-sidetag" }, "Side 1 of 2"),
        h(window.Logo, { className: "cc-crest" })),
      h("div", { key: "f", className: "cc-fields" },
        h(Write, { label: "Teacher" }), h(Write, { label: "Partner" }), h(Write, { label: "Date" }),
        h("div", { className: "cc-write cc-which" }, h("span", { className: "cc-wl" }, "Visit"), h(Ticks, { items: ["Week 2", "Week 5"] }))),
      h("section", { key: "o", className: "cc-observe" },
        h("h3", null, card.observe),
        h("p", { className: "cc-sum" }, s.summary),
        h("div", { className: "cc-two" },
          h("div", null,
            h("div", { className: "cc-col-h" }, card.lookFor),
            h("ol", { className: "cc-points" }, points.map((p, i) => h("li", { key: i }, h("b", { className: "cc-pn" }, i + 1), h("span", null, p))))),
          h("div", { className: "cc-watch" },
            h("div", { className: "cc-col-h" }, card.watchFor),
            h("ul", { className: "cc-errors" }, errors.map((e, i) => h("li", { key: i }, e)))))),
      h("section", { key: "b", className: "cc-stage cc-before" },
        h(StageHead, { n: 1, title: B.title, who: B.who }),
        h("ol", { className: "cc-prompts" }, (B.prompts || []).map((p, i) => h("li", { key: i },
          h("div", { className: "cc-pt" }, h("b", null, p.t), p.d && h("span", null, " " + p.d)),
          p.num ? h("div", { className: "cc-numrow" }, h("span", null, "No."), h("i", { className: "cc-num", "aria-hidden": "true" }), h("i", { className: "cc-fill", "aria-hidden": "true" }))
            : h("i", { className: "cc-fill", "aria-hidden": "true" })))),
        h("p", { className: "cc-ready" }, h(Box), " ", B.ready)),
      h(React.Fragment, { key: "ft" }, foot)
    ]),
    side(2, [
      h("header", { key: "h", className: "cc-head cc-head2" },
        h("div", { className: "cc-titles" },
          h("div", { className: "cc-kick" }, kick),
          h("div", { className: "cc-title2" }, s.title)),
        h("span", { className: "cc-sidetag" }, "Side 2 of 2")),
      h("section", { key: "d", className: "cc-stage cc-during" },
        h(StageHead, { n: 2, title: D.title, who: D.who }),
        h("p", { className: "cc-note" }, D.tick),
        h("table", { className: "cc-grid" },
          h("thead", null, h("tr", null, h("th", { scope: "col" }, "Point"), points.map((p, i) => h("th", { key: i, scope: "col" }, i + 1)))),
          h("tbody", null, ["Seen", "Partly", "Not yet"].map(r => h("tr", { key: r },
            h("th", { scope: "row" }, r), points.map((p, i) => h("td", { key: i }, h(Box))))))),
        h("p", { className: "cc-note cc-strong" }, D.evidence),
        h("table", { className: "cc-ev" },
          h("thead", null, h("tr", null, h("th", { scope: "col", className: "cc-t" }, "Time"), h("th", { scope: "col" }, D.teacher), h("th", { scope: "col" }, D.pupils))),
          h("tbody", null, [0, 1, 2].map(i => h("tr", { key: i }, h("td", null), h("td", null), h("td", null))))),
        h("div", { className: "cc-count" }, h("span", null, D.count), h("i", { "aria-hidden": "true" }), h("span", null, D.of), h("i", { "aria-hidden": "true" }))),
      h("section", { key: "a", className: "cc-stage cc-after" },
        h(StageHead, { n: 3, title: A.title, who: A.who }),
        h("p", { className: "cc-note" }, A.lines),
        h("ol", { className: "cc-lines" },
          lines[0] && h("li", null, h("b", null, lines[0].t), h(Write, { label: A.praise, cls: "inline" })),
          lines[1] && h("li", null, h("b", null, lines[1].t),
            h("div", { className: "cc-numrow" }, h("span", null, A.step), h("i", { className: "cc-num", "aria-hidden": "true" }), h("span", null, A.stepWords), h("i", { className: "cc-fill", "aria-hidden": "true" }))),
          lines[2] && h("li", null, h("b", null, lines[2].t), h("span", { className: "cc-inl" }, A.modelLabel), h(Ticks, { items: A.model || [] })),
          lines[3] && h("li", null, h("b", null, lines[3].t),
            h("div", { className: "cc-rowflex" },
              h("span", { className: "cc-inl" }, A.rehearsed), h(Ticks, { items: ["1", "2", "3"] }),
              h(Write, { label: A.feedback, cls: "inline cc-grow" }))),
          lines[4] && h("li", null, h("b", null, lines[4].t),
            h(Write, { label: A.next, cls: "inline" }),
            h("div", { className: "cc-second" },
              h("div", { className: "cc-numrow" }, h("span", null, A.second), h("i", { className: "cc-fill", "aria-hidden": "true" })),
              h("div", { className: "cc-numrow cc-status" }, h("span", null, A.secondResult), h(Ticks, { items: A.status || ["Seen", "Partly seen", "Not yet seen", "No opportunity"] }))),
            h("p", { className: "cc-carry" }, A.carry))),
        h(Write, { label: A.reflect, cls: "cc-reflect" })),
      h(React.Fragment, { key: "ft" }, foot)
    ]));
}
function CardToolbar({ ctx, back, K, extra }) {
  return h("div", { className: "qr-toolbar no-print" },
    back,
    h("div", { className: "qr-share" },
      extra,
      h("a", Object.assign({ className: "act-btn" }, goLink(ctx, { view: "coaching" }, "#/coaching")), "How coaching works"),
      h("button", { className: "act-btn primary", onClick: () => window.print() },
        h(window.Icon, { name: "print", size: 18 }), "Print")));
}
function CoachVisitView({ id }) {
  const { ctx, C, K } = useParts();
  const s = C.strategies.find(x => x.id === id);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);
  if (!s) return h("div", { className: "page" }, "Not found.");
  const card = K.card || {};
  return h("div", { className: "card-page view-enter cc-page", style: window.phaseVars(s.phase) },
    h(CardToolbar, {
      ctx, K,
      back: h("a", Object.assign({ className: "dt-back" }, goLink(ctx, { view: "strategy", id: s.id }, "#/strategy/" + s.id)),
        h(window.Icon, { name: "arrow-left", size: 16 }), "Full strategy"),
      extra: K.cardsPdf && h("a", { className: "act-btn", href: K.cardsPdf, download: "" },
        h(window.Icon, { name: "download", size: 18 }), "All 15 cards (PDF)")
    }),
    h("div", { className: "cc-help no-print" }, h("p", null, card.intro), h("p", null, card.print)),
    h(CoachCard, { s, C, K, level: 1 }));
}
function CoachCardsView() {
  const { ctx, C, K } = useParts();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const card = K.card || {};
  const list = (C.phases || []).flatMap(p => C.strategies.filter(s => s.phase === p.id && !s.hidden));
  return h("div", { className: "card-page view-enter cc-page cc-all", style: window.phaseVars("i-do") },
    h(CardToolbar, {
      ctx, K,
      back: h("a", Object.assign({ className: "dt-back" }, goLink(ctx, { view: "coaching" }, "#/coaching")),
        h(window.Icon, { name: "arrow-left", size: 16 }), "Coaching"),
      extra: K.cardsPdf && h("a", { className: "act-btn", href: K.cardsPdf, download: "" },
        h(window.Icon, { name: "download", size: 18 }), "Download (PDF)")
    }),
    h("div", { className: "cc-help no-print" },
      h("h1", null, "All coaching cards"),
      h("p", null, card.intro), h("p", null, card.print)),
    list.map(s => h(React.Fragment, { key: s.id }, h(CoachCard, { s, C, K, level: 2 }))));
}

window.CoachingView = CoachingView;
window.CoachVisitView = CoachVisitView;
window.CoachCardsView = CoachCardsView;
})();
