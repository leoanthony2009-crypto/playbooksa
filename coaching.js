(function () {
/* ============================================================================
   INSTRUCTIONAL COACHING WITH THE PLAYBOOK
   ----------------------------------------------------------------------------
   CoachingView ...... #/coaching            the reading page
   CoachVisitView .... #/coaching/visit/:id  a printable visit and conversation
                                             sheet for one strategy, with its
                                             "excellent execution" points filled in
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

/* ---- entry point on the home page ---------------------------------------- */
/* ---- the reading page ----------------------------------------------------- */
function CoachingView() {
  const { ctx, C, K } = useParts();
  if (!K.title) return h("div", { className: "page" }, "Not found.");
  const phases = C.phases || [];
  const part = (label, value, path) => h("div", { className: "cw-part" },
    h("div", { className: "cw-label" }, label),
    E({ tag: "p", value, path }));
  return h("div", { className: "page view-enter coach", style: window.phaseVars("found") },
    h("a", Object.assign({ className: "dt-back no-print" }, goLink(ctx, { view: "home" }, "#/")),
      h(window.Icon, { name: "arrow-left", size: 16 }), "Back to journey"),

    h("div", { className: "page-head" },
      h("div", { className: "kicker" }, K.kicker),
      h("h1", { className: "text-pretty" }, K.title),
      E({ className: "ph-lead text-pretty", tag: "p", path: ["coaching", "lead"], value: K.lead })),

    h("div", { className: "dt-actions no-print" },
      K.pdf && h("a", { className: "act-btn primary", href: K.pdf, download: "" },
        h(window.Icon, { name: "download", size: 18 }), "Download the pack (PDF)"),
      h("button", { className: "act-btn", onClick: () => window.scrollToId("coach-sheets") },
        h(window.Icon, { name: "print", size: 18 }), "Print a visit sheet")),

    h("nav", { className: "dt-jump coach-jump no-print", "aria-label": "On this page" },
      [["coach-half-term", "Half term"], ["coach-conversation", "Conversation"], ["coach-sheets", "Visit sheets"], ["coach-agreement", "Agreement"], ["coach-lead", "For the lead"]].map(([jid, label]) => h("button", {
        key: jid,
        className: "dt-jump-btn",
        onClick: () => {
          window.scrollToId(jid);
          const t = document.getElementById(jid);
          if (t) { t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
        }
      }, label))),

    h("p", { className: "coach-start" }, h("b", null, "Where to start. "), E({ tag: "span", value: K.start, path: ["coaching", "start"] })),

    h("p", { className: "coach-plan no-print" }, "Your own goals and reflections are kept in ",
      h("a", goLink(ctx, { view: "plan" }, "#/plan"), "My action plan"), ". It is separate from coaching."),

    /* the half term */
    h("section", { id: "coach-half-term", className: "coach-sec" },
      h("h2", null, "The half term"),
      h("ol", { className: "coach-weeks" }, (K.weeks || []).map((w, i) =>
        h("li", { key: i, className: "coach-week" },
          h("div", { className: "cw-head" },
            h("span", { className: "cw-n", "aria-hidden": "true" }, i + 1),
            h("h3", null, w.name),
            h("span", { className: "cw-when" }, w.when)),
          h("div", { className: "cw-body" },
            part("Teachers, in pairs", w.teachers, ["coaching", "weeks", i, "teachers"]),
            part("Playbook lead and head", w.school, ["coaching", "weeks", i, "school"]),
            part("From the playbook", w.playbook, ["coaching", "weeks", i, "playbook"]))))),
      E({ className: "coach-again", tag: "p", value: K.again, path: ["coaching", "again"] })),

    /* what it is, who does what */
    h("section", { id: "coach-what", className: "coach-sec" },
      h("h2", null, "What instructional coaching is"),
      E({ className: "coach-p", tag: "p", value: K.what, path: ["coaching", "what"] }),
      h("div", { className: "coach-two" },
        h("div", { className: "coach-box" },
          h("h3", null, "Who does what"),
          h(window.Bullets, { items: K.roles || [], path: ["coaching", "roles"] })),
        h("div", { className: "coach-box plain" },
          h("h3", null, "What it costs in time (estimates)"),
          h(window.Bullets, { items: K.time || [], path: ["coaching", "time"] })))),

    /* the conversation */
    h("section", { id: "coach-conversation", className: "coach-sec" },
      h("h2", null, "The conversation: 15 minutes"),
      h("ol", { className: "coach-lines" }, (K.conversation || []).map((c, i) =>
        h("li", { key: i },
          h("span", { className: "cl-n", "aria-hidden": "true" }, i + 1),
          h("div", null,
            E({ tag: "b", value: c.t, path: ["coaching", "conversation", i, "t"] }), " ",
            E({ tag: "span", value: c.d, path: ["coaching", "conversation", i, "d"] })))))),

    /* visit sheets */
    h("section", { className: "coach-sec", id: "coach-sheets" },
      h("h2", null, "Visit and conversation sheets"),
      E({ className: "coach-p", tag: "p", value: K.sheetLead, path: ["coaching", "sheetLead"] }),
      h("div", { className: "coach-sheets" }, phases.map(p =>
        h("div", { key: p.id, className: "cs-phase", style: window.phaseVars(p.id) },
          h("h3", null, p.label + " · " + p.name),
          h("ul", null, C.strategies.filter(s => s.phase === p.id && !s.hidden).map(s =>
            h("li", { key: s.id },
              h("a", goLink(ctx, { view: "coachvisit", id: s.id }, "#/coaching/visit/" + s.id), s.title)))))))),

    /* agreement */
    h("section", { id: "coach-agreement", className: "coach-sec" },
      h("h2", null, "The coaching agreement"),
      E({ className: "coach-p", tag: "p", value: K.agreementLead, path: ["coaching", "agreementLead"] }),
      h("ol", { className: "coach-terms" }, (K.agreement || []).map((t, i) =>
        h("li", { key: i }, E({ tag: "span", value: t, path: ["coaching", "agreement", i] })))),
      E({ className: "coach-note", tag: "p", value: K.agreementNote, path: ["coaching", "agreementNote"] })),

    /* research */
    h("section", { id: "coach-research", className: "coach-sec" },
      h("h2", null, "What the research supports"),
      h(window.Bullets, { items: K.research || [], path: ["coaching", "research"] }),
      h("div", { className: "coach-two" },
        h("div", { className: "coach-box" },
          h("h3", null, "What you can tell from this"),
          h(window.Bullets, { items: K.canTell || [], path: ["coaching", "canTell"] })),
        h("div", { className: "coach-box plain" },
          h("h3", null, "What you cannot tell"),
          h(window.Bullets, { items: K.cannotTell || [], path: ["coaching", "cannotTell"] }))),
      E({ className: "coach-note", tag: "p", value: K.researchNote, path: ["coaching", "researchNote"] })),

    /* the lead */
    h("section", { id: "coach-lead", className: "coach-sec" },
      h("h2", null, "For the playbook lead"),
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

/* ---- printable visit and conversation sheet ------------------------------- */
function Box() {
  return h("span", { className: "cv-box", "aria-hidden": "true" });
}
function CoachVisitView({ id }) {
  const { ctx, C, K } = useParts();
  const s = C.strategies.find(x => x.id === id);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);
  if (!s) return h("div", { className: "page" }, "Not found.");
  const phase = (C.phases || []).find(p => p.id === s.phase) || {};
  const points = s.excellent || [];
  return h("div", { className: "card-page view-enter cv-page", style: window.phaseVars(s.phase) },
    h("div", { className: "qr-toolbar no-print" },
      h("a", Object.assign({ className: "dt-back" }, goLink(ctx, { view: "strategy", id: s.id }, "#/strategy/" + s.id)),
        h(window.Icon, { name: "arrow-left", size: 16 }), "Full strategy"),
      h("div", { className: "qr-share" },
        h("a", Object.assign({ className: "act-btn" }, goLink(ctx, { view: "coaching" }, "#/coaching")), "How coaching works"),
        h("button", { className: "act-btn primary", onClick: () => window.print() },
          h(window.Icon, { name: "print", size: 18 }), "Print this sheet"))),

    h("article", { className: "cv-sheet" },
      h("header", { className: "cv-head" },
        h("div", null,
          h("div", { className: "cv-kick" }, (phase.label ? phase.label + " · " : "") + "Visit and conversation sheet"),
          h("h1", null, s.title)),
        h(window.Logo, { className: "cv-crest" })),
      h("p", { className: "cv-intro" }, "One sheet for each visit. The visitor ticks part 1 during the visit; both use part 2 afterwards. The teacher visited keeps the sheet."),

      h("div", { className: "cv-fields" },
        ["Teacher visited", "Visitor", "Date"].map(l => h("div", { key: l, className: "cv-field" }, h("span", null, l), h("i", null))),
        h("div", { className: "cv-field cv-which" }, h("span", null, "Which visit"),
          h("div", null, h(Box), " Week 2 ", h(Box), " Week 5"))),

      h("h2", null, "1. The visit: 10 minutes"),
      h("table", { className: "cv-table" },
        h("thead", null, h("tr", null,
          h("th", { scope: "col" }, "“Excellent execution” point"),
          h("th", { scope: "col" }, "Seen"), h("th", { scope: "col" }, "Partly"), h("th", { scope: "col" }, "Not yet"))),
        h("tbody", null, points.map((p, i) => h("tr", { key: i },
          h("th", { scope: "row" }, h("b", null, i + 1 + ". "), p),
          h("td", null, h(Box)), h("td", null, h(Box)), h("td", null, h(Box)))))),

      h("h2", null, "2. The conversation: 15 minutes, with the strategy page on the table"),
      h("ol", { className: "cv-lines" }, (K.conversation || []).map((c, i) =>
        h("li", { key: i }, h("b", null, c.t), " ", c.d,
          i === 1 && h("span", { className: "cv-num" }, " Its number: ", h("i", null))))),

      h("div", { className: "cv-second" },
        h("div", { className: "cv-field" }, h("span", null, "Second look: date"), h("i", null)),
        h("div", { className: "cv-field cv-which" }, h("span", null, "Second look (week 2 sheet only): was the step in use?"),
          h("div", null, h(Box), " Seen ", h(Box), " Partly ", h(Box), " Not yet"))),

      h("footer", { className: "cv-foot" },
        h("span", null, C.meta.school + " · " + C.meta.title + " · v" + C.meta.version),
        h("span", null, "For coaching only. Never used in appraisal, pay or capability."))));
}

window.CoachingView = CoachingView;
window.CoachVisitView = CoachVisitView;
})();
