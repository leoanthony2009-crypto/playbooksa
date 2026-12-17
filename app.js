
(function(){
/* ===== app.jsx (inlined so the playbook also works when opened directly from the unzipped folder) ===== */
/* ============================================================================
   APP — context, router, search, edit/persist, mount
   ============================================================================ */
const {
  useState,
  useRef,
  useEffect,
  useMemo
} = React;
window.PBContext = React.createContext(null);
const LS = {
  content: "pbpro-content-v1",
  tried: "pbpro-tried-v1"
};
/* 3.0: saved content must be structurally sound and from this release, or we fall back to the
   shipped content. Prevents a corrupt or legacy localStorage value from blanking the app (S1, S5). */
function validContent(c) {
  return !!(c && typeof c === "object" && c.meta && typeof c.meta === "object" && Array.isArray(c.strategies) && c.strategies.length && Array.isArray(c.phases) && c.phases.length && c.strategies.every(s => s && typeof s.id === "string" && typeof s.title === "string") && (!c.research || Array.isArray(c.research)) && (!c.preconditions || Array.isArray(c.preconditions.groups)));
}
function ensurePro(c, legacy) {
  const m = c.meta || {};
  m.logo = m.logo || "icons/shield.png";
  m.brand = m.brand || "#16633b";
  m.accent = m.accent || "#f4c23d";
  m.ethosMode = m.ethosMode || "faith";
  m.version = m.version || window.PB && window.PB.meta && window.PB.meta.version || 1;
  if (m.contact == null) m.contact = window.PB && window.PB.meta && window.PB.meta.contact || "";
  if (!c.dialogue && window.PB && window.PB.dialogue) c.dialogue = JSON.parse(JSON.stringify(window.PB.dialogue));
  if (!c.termFocus && window.PB && window.PB.termFocus) c.termFocus = JSON.parse(JSON.stringify(window.PB.termFocus));
  /* Roll forward the old Autumn 1 default focus (saved on devices before the Autumn 2 update) */
  if (legacy && c.termFocus && window.PB && window.PB.termFocus && /^Autumn 1\b/.test(c.termFocus.term || "") && (c.termFocus.strategies || []).join(",") === "cold-calling,mini-whiteboards") c.termFocus = JSON.parse(JSON.stringify(window.PB.termFocus));
  if (!c.researchMedia && window.PB && window.PB.researchMedia) c.researchMedia = JSON.parse(JSON.stringify(window.PB.researchMedia));
  /* coaching section added after 3.0 shipped: give it to devices holding saved 3.0 content */
  if (!c.coaching && window.PB && window.PB.coaching) c.coaching = JSON.parse(JSON.stringify(window.PB.coaching));
  /* "What's happening in my class?" added in December 2026: give it to devices holding older saved content */
  if (!c.classroom && window.PB && window.PB.classroom) c.classroom = JSON.parse(JSON.stringify(window.PB.classroom));
  /* "Improving Writing" added in December 2026: give it to devices holding older saved content */
  if (!c.writing && window.PB && window.PB.writing) c.writing = JSON.parse(JSON.stringify(window.PB.writing));
  /* "Writing Excellence" (eight areas) added later in December 2026: give it, and its sources, to devices holding older saved writing content */
  if (c.writing && window.PB && window.PB.writing && window.PB.writing.excellence && !c.writing.excellence) {
    c.writing.excellence = JSON.parse(JSON.stringify(window.PB.writing.excellence));
    const have = new Set((c.writing.sources || []).map(x => x.id));
    c.writing.sources = (c.writing.sources || []).concat((window.PB.writing.sources || []).filter(x => !have.has(x.id)).map(x => Object.assign({}, x)));
  }
  c.meta = m;
  return c;
}
function deepClone(o) {
  return window.structuredClone ? structuredClone(o) : JSON.parse(JSON.stringify(o));
}
function setByPath(obj, path, value) {
  const c = deepClone(obj);
  let node = c;
  for (let i = 0; i < path.length - 1; i++) node = node[path[i]];
  node[path[path.length - 1]] = value;
  return c;
}
function listChange(obj, path, op, index) {
  const c = deepClone(obj);
  let node = c;
  for (let i = 0; i < path.length; i++) node = node[path[i]];
  if (op === "add") node.push("New item — click to edit");else if (op === "remove") node.splice(index, 1);
  return c;
}

/* ---- route <-> hash ---- */
function parseHash() {
  const h = (location.hash || "").replace(/^#\/?/, "");
  const [view, id, id2] = h.split("/");
  if (view === "coaching" && id === "visit" && id2) return {
    view: "coachvisit",
    id: id2
  };
  if (view === "coaching" && id === "cards") return {
    view: "coachcards"
  };
  if (view === "coaching") return {
    view: "coaching"
  };
  if (view === "classroom" && id) return {
    view: "situation",
    id
  };
  if (view === "classroom") return {
    view: "classroom"
  };
  if (view === "writing" && id) return {
    view: "writingarea",
    id
  };
  if (view === "writing") return {
    view: "writing"
  };
  if (view === "enquiry") return {
    view: "enquiry"
  };
  if (view === "strategy" && id) return {
    view: "strategy",
    id
  };
  if (view === "card" && id) return {
    view: "card",
    id
  };
  if (view === "cards" && id) return {
    view: "cards",
    id
  };
  if (["foundations", "research", "ethos", "plan", "print", "flipbook"].includes(view)) return {
    view
  };
  return {
    view: "home"
  };
}
function routeToHash(r) {
  if (r.view === "strategy") return "#/strategy/" + r.id;
  if (r.view === "card") return "#/card/" + r.id;
  if (r.view === "cards") return "#/cards/" + r.id;
  if (r.view === "coachvisit") return "#/coaching/visit/" + r.id;
  if (r.view === "coachcards") return "#/coaching/cards";
  if (r.view === "situation") return "#/classroom/" + r.id;
  if (r.view === "writingarea") return "#/writing/" + r.id;
  if (r.view === "home") return "#/";
  return "#/" + r.view;
}

/* ---- Search overlay ---- */
function SearchOverlay() {
  const ctx = useCtx();
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef(null);
  const panelRef = useRef(null);
  useEffect(() => {
    const opener = document.activeElement;
    inputRef.current && inputRef.current.focus();
    const onDocKey = e => {
      if (e.key === "Escape") ctx.setSearch(false);
      if (e.key === "Tab" && panelRef.current) {
        /* keep keyboard focus inside the dialog */
        const f = panelRef.current.querySelectorAll('input, button, [tabindex="0"]');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onDocKey);
    return () => {
      document.removeEventListener("keydown", onDocKey);
      try { opener && opener.focus && opener.focus(); } catch (e) {}
    };
  }, []);
  const C = ctx.content;
  /* Everything searchable, with its text kept in labelled fields so that a result can show the
     line that matched. Strategies are searched through all of their sections, not only the summary. */
  const pool = useMemo(() => {
    const P = [];
    const mk = (o, fields) => {
      o.fields = fields.filter(f => f[1] && f[1].length).map(f => ({ label: f[0], lines: f[1].map(String), norm: f[1].map(x => normText(String(x))) }));
      o.titleN = normText(o.title);
      o.subN = normText(o.sub || "");
      o.hay = o.titleN + " " + o.subN + " " + o.fields.map(f => f.norm.join(" ")).join(" ");
      P.push(o);
    };
    C.strategies.filter(s => !s.hidden).forEach(s => mk({
      kind: "strategy", ref: s, title: s.title, sub: s.summary, icon: s.icon, phase: s.phase
    }, [["Purpose", [s.purpose || ""]], ["When to use", s.useWhen || []], ["Teacher steps", s.steps || []], ["Routines for children", s.routines || []], ["Excellent execution", s.excellent || []], ["Common errors", s.errors || []], ["Inclusion (general adaptations)", s.inclusion || []]]));
    (C.research || []).forEach(r => mk({
      kind: "research", ref: r, title: r.name, sub: r.who + " · " + r.text, icon: "research"
    }, []));
    (C.preconditions && C.preconditions.groups || []).forEach(g => mk({
      kind: "foundation", ref: g, title: g.title, sub: g.items && g.items[0] || "Preconditions of learning", icon: "found"
    }, [["Preconditions", g.items || []]]));
    if (C.coaching && C.coaching.title) {
      const lines = [];
      const walk = v => { if (typeof v === "string") { if (v.length > 2 && !/\.pdf$/.test(v)) lines.push(v); } else if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === "object") Object.keys(v).forEach(k => walk(v[k])); };
      walk(Object.assign({}, C.coaching, { title: "", lead: "", kicker: "" }));
      lines.push("Printable two-sided coaching card for every strategy: before, during and after the visit");
      lines.push("Visit sheet, observation sheet and conversation sheet");
      mk({ kind: "coaching", ref: { id: "coaching" }, title: C.coaching.title, sub: C.coaching.lead, icon: "think-pair-share" }, [["Coaching", lines]]);
    }
    if (C.classroom && C.classroom.title) {
      (C.classroom.situations || []).forEach(x => {
        const tries = [];
        (x.causes || []).forEach(c => (c.try || []).forEach(t => { const st = C.strategies.find(y => y.id === t.id && !y.hidden); if (st) tries.push(st.title + ": " + (t.why || "")); }));
        mk({ kind: "classroom", ref: { id: x.id }, title: x.title, sub: x.sub, icon: x.icon || "eye" },
          [["You might notice", x.see || []], ["Possible causes", (x.causes || []).map(c => c.q + " " + (c.d || ""))], ["Try", tries], ["If you are a TA", x.ta || []], ["How you will know it is working", x.signs || []], ["Why this works", (x.why || []).map(w => w.t)]]);
      });
    }
    if (C.writing && C.writing.title) {
      const lines = [];
      const walk = v => { if (typeof v === "string") { if (v.length > 2) lines.push(v); } else if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === "object") Object.keys(v).forEach(k => { if (k !== "try" && k !== "starterTry" && k !== "s" && k !== "id" && k !== "taSources") walk(v[k]); }); };
      walk(Object.assign({}, C.writing, { title: "", lead: "", kicker: "", sources: [], excellence: null }));
      mk({ kind: "writing", ref: { id: "writing" }, title: C.writing.title, sub: C.writing.lead, icon: "edit" }, [["Improving Writing", lines]]);
      const X = C.writing.excellence;
      ((X && X.areas) || []).forEach(a => {
        const st = k => ((X.steps || []).find(z => z.id === k) || { t: k }).t;
        mk({ kind: "writingarea", ref: { id: a.id }, title: a.title, sub: a.sub, icon: a.icon || "edit" },
          [[st("understand"), (a.understand || []).map(u => u.t)], [st("see"), a.see || []],
           [st("try"), (a.try || []).map(t => t.t + ": " + t.d).concat((a.misconceptions || []).map(m => m.m + " " + m.next))],
           [st("adapt"), (a.adapt || []).map(x => x.who + ": " + x.d)], [st("check"), a.check || []], [st("reflect"), a.reflect || []]]);
      });
    }
    if (C.ethos && (C.meta.ethosMode || "faith") !== "none") {
      const lines = [];
      ["lead", "context"].forEach(k => typeof C.ethos[k] === "string" && lines.push(C.ethos[k]));
      (C.ethos.points || []).forEach(x => typeof x === "string" && lines.push(x));
      mk({ kind: "ethos", ref: { id: "ethos" }, title: "Why this matters", sub: lines[0] || "", icon: "ethos" }, [["Why this matters", lines.slice(1)]]);
    }
    return P;
  }, [C]);
  const term = normQuery(q);
  /* A named need (autism, dyslexia, ADHD ...) that the playbook's text never mentions. */
  const need = useMemo(() => {
    if (!term) return null;
    const n = NAMED_NEEDS.find(x => x.terms.some(t => (" " + term + " ").includes(" " + t + " ")));
    if (!n) return null;
    return pool.some(e => n.terms.some(t => (" " + e.hay + " ").includes(" " + t + " "))) ? null : n;
  }, [term, pool]);
  const results = useMemo(() => {
    if (!term) return pool.filter(e => e.kind === "strategy").map(e => ({ e }));
    if (need) {
      /* nothing specific exists: offer the general adaptations, labelled as general */
      return pool.filter(e => e.kind === "strategy" && e.ref.inclusion && e.ref.inclusion.length).map(e => ({
        e, score: 1, line: { label: "General adaptations", text: e.ref.inclusion.join(" · ") }, toInclusion: true
      }));
    }
    const words = term.split(" ").filter(w => w && !(STOP[w] && term.split(" ").length > 1));
    if (!words.length) return [];
    const general = GENERAL_INCLUSION[term];   /* "SEND", "inclusion": every strategy's inclusion section answers this */
    const has = (text, w) => (" " + text).includes(" " + w);      /* a word, or the start of one: "quiz" finds "quizzes" */
    return pool.map((e, order) => {
      if (general && e.kind === "strategy" && e.ref.inclusion && e.ref.inclusion.length) {
        return { e, score: 10, line: { label: "Inclusion (general adaptations)", text: e.ref.inclusion.join(" \u00b7 ") }, toInclusion: true, order };
      }
      if (!words.every(w => has(e.hay, w))) return null;
      let score = 0;
      if (has(e.titleN, term)) score += 20;
      else if (words.every(w => has(e.titleN, w))) score += 12;
      if (has(e.subN, term)) score += 6;
      /* the line to show: an exact phrase beats all the words, which beats any one word */
      let best = null, rank = 0;
      for (const f of e.fields) {
        f.norm.forEach((x, i) => {
          const q = has(x, term) ? 3 : words.every(w => has(x, w)) ? 2 : words.some(w => has(x, w)) ? 1 : 0;
          if (q > rank) { rank = q; best = { label: f.label, text: f.lines[i] }; }
        });
        if (f.norm.some(x => has(x, term))) score += 4;
        if (f.norm.some(x => words.some(w => has(x, w)))) score += 1;
      }
      const inTop = words.every(w => has(e.titleN + " " + e.subN, w));
      const line = inTop ? null : best;
      return { e, score, line, toInclusion: !!line && /^Inclusion/.test(line.label), order };
    }).filter(Boolean).sort((a, b) => b.score - a.score || a.order - b.order);
  }, [term, need, pool]);
  useEffect(() => {
    setSel(0);
  }, [q]);
  const choose = r => {
    const e = r.e;
    ctx.setSearch(false);
    if (e.kind === "strategy") {
      ctx.go({ view: "strategy", id: e.ref.id });
      if (r.toInclusion) {
        /* go to the inclusion section; once more after photographs have loaded and moved it, unless the reader has scrolled */
        let at = -1;
        const jump = () => { try { window.scrollToId && window.scrollToId("send-adaptations"); at = window.scrollY; } catch (err) {} };
        setTimeout(jump, 300);
        setTimeout(() => { if (Math.abs(window.scrollY - at) < 4) jump(); }, 1000);
      }
    } else if (e.kind === "research") ctx.go({ view: "research" });
    else if (e.kind === "coaching") ctx.go({ view: "coaching" });
    else if (e.kind === "classroom") ctx.go({ view: "situation", id: e.ref.id });
    else if (e.kind === "writing") ctx.go({ view: "writing" });
    else if (e.kind === "writingarea") ctx.go({ view: "writingarea", id: e.ref.id });
    else if (e.kind === "ethos") ctx.go({ view: "ethos" });
    else ctx.go({ view: "foundations" });
  };
  const onKey = e => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel(s => Math.min(s + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel(s => Math.max(s - 1, 0));
    } else if (e.key === "Enter" && results[sel]) choose(results[sel]);
  };
  useEffect(() => {
    /* keep the highlighted row in view when moving with the arrow keys */
    const el = document.getElementById("sr-opt-" + sel);
    if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest" });
  }, [sel]);
  const TAGS = { research: "Research", foundation: "Foundations", coaching: "Coaching", ethos: "Ethos", classroom: "My class", writing: "Writing", writingarea: "Writing" };
  /* One order for the eye and the keyboard: rows are drawn in exactly the order of `results`. */
  const Row = (r, flatIndex) => {
    const e = r.e;
    const tag = e.kind === "strategy" ? (C.phases.find(p => p.id === e.phase) || {}).label || "" : TAGS[e.kind] || "";
    return React.createElement("div", {
      key: e.kind + "-" + (e.ref.id || e.title),
      id: "sr-opt-" + flatIndex,
      role: "option",
      "aria-selected": flatIndex === sel,
      className: "sr-item" + (flatIndex === sel ? " sel" : ""),
      style: phaseVars(e.phase || "found"),
      onMouseEnter: () => setSel(flatIndex),
      onClick: () => choose(r)
    }, React.createElement("span", {
      className: "sri-ic"
    }, React.createElement(Icon, {
      name: e.icon,
      size: 21
    })), React.createElement("div", {
      style: {
        minWidth: 0,
        flex: 1
      }
    }, React.createElement("div", {
      className: "sri-t"
    }, e.title), r.line ? React.createElement("div", {
      className: "sri-s sri-match"
    }, React.createElement("b", null, r.line.label + ": "), r.line.text) : React.createElement("div", {
      className: "sri-s"
    }, e.sub)), React.createElement("span", {
      className: "sri-ph"
    }, tag));
  };
  const nStrat = pool.filter(e => e.kind === "strategy").length;
  const browse = !term;
  let rows;
  if (browse) {
    /* empty field: the browse view, grouped by phase. `results` is already in phase order. */
    let n = 0;
    rows = C.phases.map(p => {
      const list = results.filter(r => r.e.phase === p.id);
      if (!list.length) return null;
      const start = n; n += list.length;
      return React.createElement("div", { key: p.id, role: "group", "aria-label": p.label + " · " + p.name },
        React.createElement("div", { className: "sr-group-label", "aria-hidden": "true" }, p.label + " · " + p.name),
        list.map((r, i) => Row(r, start + i)));
    });
  } else rows = results.map(Row);
  const status = browse ? "" : need ? "No guidance specific to " + need.label + ". Showing general inclusion adaptations for " + results.length + " strategies." : results.length === 0 ? "No results" : results.length === 1 ? "1 result" : results.length + " results";
  return React.createElement("div", {
    className: "search-ov no-print",
    onKeyDown: onKey
  }, React.createElement("div", {
    className: "search-backdrop",
    onClick: () => ctx.setSearch(false)
  }), React.createElement("div", {
    className: "search-panel",
    ref: panelRef,
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "Search the playbook"
  }, React.createElement("div", {
    className: "search-field"
  }, React.createElement(Icon, {
    name: "search",
    size: 22,
    style: {
      color: "var(--gt-600)"
    }
  }), React.createElement("input", {
    ref: inputRef,
    value: q,
    type: "search",
    "aria-label": "Search strategies, research and foundations",
    role: "combobox",
    "aria-expanded": "true",
    "aria-controls": "search-listbox",
    "aria-activedescendant": results[sel] ? "sr-opt-" + sel : undefined,
    "aria-autocomplete": "list",
    autoComplete: "off",
    placeholder: "Search strategies, research & foundations…",
    onChange: e => setQ(e.target.value)
  }), React.createElement("button", {
    type: "button",
    className: "sf-esc",
    onClick: () => ctx.setSearch(false),
    "aria-label": "Esc, close search"
  }, "Esc")), React.createElement("div", {
    className: "search-results",
    tabIndex: 0,
    role: "region",
    "aria-label": "Search results"
  }, React.createElement("div", {
    className: "sr-only",
    role: "status",
    "aria-live": "polite",
    "aria-atomic": "true"
  }, status), need && React.createElement("div", {
    className: "sr-need"
  }, React.createElement("b", null, "No guidance specific to " + need.label + "."), " This playbook does not name this need. Each strategy has general inclusion adaptations, written for any child who needs support, not for " + need.label + " in particular. They are listed below."), !browse && results.length === 0 && React.createElement("div", {
    className: "sr-empty"
  }, React.createElement("p", null, "Nothing matches \u201C" + q.trim() + "\u201D."), React.createElement("button", {
    type: "button",
    className: "sr-browse",
    onClick: () => { setQ(""); inputRef.current && inputRef.current.focus(); }
  }, "Browse all " + nStrat + " strategies")), React.createElement("div", {
    id: "search-listbox",
    role: "listbox",
    "aria-label": browse ? "All strategies" : "Results"
  }, rows))));
}

/* search helpers ------------------------------------------------------------------------------ */
/* lower case, punctuation and dashes to spaces, so "think pair share" finds "Think–Pair–Share" */
function normText(t) {
  return String(t || "").toLowerCase().replace(/[\u2018\u2019']/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}
/* the query, with common American spellings mapped to the British ones the playbook uses */
const SPELL = { modeling: "modelling", modeled: "modelled", behavior: "behaviour", behaviors: "behaviours", color: "colour", center: "centre", practicing: "practising", labeled: "labelled", labeling: "labelling", program: "programme", favorite: "favourite", math: "maths" };
function normQuery(q) {
  return normText(q).split(" ").filter(Boolean).map(w => SPELL[w] || w.replace(/^(\w{3,})iz(e|ed|es|ing|ation|ations)$/, "$1is$2")).join(" ");
}
const GENERAL_INCLUSION = { send: 1, sen: 1, inclusion: 1, inclusive: 1, adaptations: 1, adaptation: 1, adapt: 1, "special educational needs": 1, "additional needs": 1 };
const STOP = { the: 1, a: 1, an: 1, of: 1, to: 1, for: 1, and: 1, in: 1, on: 1, with: 1, my: 1, how: 1, do: 1, i: 1 };
/* Named needs. If the playbook's text mentions none of a need's terms, search says so plainly and
   offers the general adaptations instead of implying that specific guidance exists. */
const NAMED_NEEDS = [
  { label: "autism", terms: ["autism", "autistic", "asd", "asc"] },
  { label: "dyslexia", terms: ["dyslexia", "dyslexic"] },
  { label: "ADHD", terms: ["adhd", "attention deficit"] },
  { label: "dyspraxia", terms: ["dyspraxia", "dyspraxic", "dcd"] },
  { label: "dyscalculia", terms: ["dyscalculia"] },
  { label: "speech, language and communication needs", terms: ["slcn", "speech and language", "speech language", "dld"] },
  { label: "hearing impairment", terms: ["hearing impairment", "hearing impaired", "hearing", "hard of hearing", "deaf", "deafness", "hearing loss"] },
  { label: "visual impairment", terms: ["visual impairment", "visually impaired", "vision impairment", "sight loss", "blind", "blindness"] },
  { label: "Down syndrome", terms: ["down syndrome", "downs syndrome", "down s syndrome"] },
  { label: "Tourette syndrome", terms: ["tourette", "tourettes"] }
];

/* ---- App ---- */
function App() {
  /* The published playbook (content.js) is always the base. This device's own changes, if any,
     are applied on top of it (edits.js). An old full saved copy is converted once and kept as a backup. */
  const published = useMemo(() => ensurePro(deepClone(window.PB)), []);
  const [saveError, setSaveError] = useState(false);
  const [editsRec, setEditsRec] = useState(() => {
    try {
      let rec = window.PBEdits.load({ published, history: window.PB_HISTORY, valid: validContent, prepare: c => ensurePro(c, true) });
      /* a change that now equals the published playbook is no longer a change */
      const pruned = window.PBEdits.prune(rec, published);
      if (pruned !== rec) { rec = pruned; window.PBEdits.writeRecord(rec); }
      return rec;
    } catch (e) {
      return { v: 1, units: {} };
    }
  });
  const [content, setContent] = useState(() => {
    try {
      const c = ensurePro(window.PBEdits.apply(published, editsRec.units));
      if (validContent(c)) return c;
    } catch (e) {}
    return deepClone(published);
  });
  const [viewPublished, setViewPublished] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [hasBackup, setHasBackup] = useState(() => window.PBEdits.hasBackup());
  const shown = viewPublished ? published : content;   /* what is on screen */
  const [route, setRoute] = useState(parseHash());
  const [editMode, setEditMode] = useState(false);
  const [search, setSearch] = useState(false);
  const [filter, setFilter] = useState("all");
  const [tried, setTried] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(LS.tried) || "{}");
    } catch (e) {
      return {};
    }
  });
  const [setupOpen, setSetupOpen] = useState(false);
  const [access, setAccess] = useState(() => window.readAccess());
  const [notes, setNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("pbpro-notes-v1") || "{}");
    } catch (e) {
      return {};
    }
  });
  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const firstRoute = useRef(true);
  useEffect(() => {
    if (firstRoute.current) {
      firstRoute.current = false;
      return;
    }
    const m = document.getElementById("main-content");
    if (m) m.focus({
      preventScroll: true
    });
  }, [route.view, route.id]);
  useEffect(() => {
    const onKey = e => {
      if (e.key === "/" && !search && !/input|textarea/i.test(e.target.tagName) && !e.target.isContentEditable) {
        e.preventDefault();
        setSearch(true);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [search]);
  useEffect(() => {
    document.body.classList.toggle("editing", editMode);
  }, [editMode]);
  useEffect(() => {
    window.applyTheme(shown.meta.brand, shown.meta.accent);
  }, [shown.meta.brand, shown.meta.accent]);
  useEffect(() => {
    /* a title per view, most specific part first (WCAG 2.4.2) */
    const names = { foundations: "Preconditions of learning", research: "Research evidence", ethos: "Why this matters", plan: "My action plan", print: "Whole playbook", coaching: (shown.coaching && shown.coaching.title) || "Instructional Coaching", cards: "Quick-reference cards", classroom: (shown.classroom && shown.classroom.title) || "What\u2019s happening in my class?", writing: (shown.writing && shown.writing.title) || "Improving Writing", flipbook: "Playbook flipbook" };
    const st = route.id && shown.strategies.find(x => x.id === route.id);
    let page = names[route.view] || "";
    if (route.view === "enquiry") page = "Enquiry";
    if (route.view === "strategy") page = st ? st.title : "Strategy not found";
    else if (route.view === "card") page = st ? st.title + " \u00b7 quick-reference card" : "Quick-reference card";
    else if (route.view === "coachvisit") page = st ? st.title + " \u00b7 coaching card" : "Coaching card";
    else if (route.view === "coachcards") page = "All coaching cards";
    else if (route.view === "writingarea") { const x = ((shown.writing && shown.writing.excellence && shown.writing.excellence.areas) || []).find(y => y.id === route.id); page = x ? x.title + " \u00b7 Writing Excellence" : "Writing area not found"; }
    else if (route.view === "situation") { const x = ((shown.classroom && shown.classroom.situations) || []).find(y => y.id === route.id); page = x ? x.title : "Situation not found"; }
    else if (route.view === "cards") { const ph = shown.phases.find(x => x.id === route.id); page = (ph ? ph.label + " \u00b7 " : "") + "quick-reference cards"; }
    const base = shown.meta.title + " \u00b7 " + shown.meta.school;
    document.title = page ? page + " \u00b7 " + base : base;
  }, [shown.meta.school, shown.meta.title, route.view, route.id, shown.strategies, shown.classroom, shown.writing]);
  const go = r => {
    const hash = routeToHash(r);
    if (location.hash !== hash) location.hash = hash;else setRoute(r);
    window.scrollTo(0, 0);
  };
  /* Latest values, readable from handlers that were created on an earlier render (a photograph
     that finishes loading after another edit must build on that edit, not overwrite it). */
  const contentRef = useRef(content);
  const recRef = useRef(editsRec);
  const saveRec = rec => {
    recRef.current = rec;
    setEditsRec(rec);
    /* tell the user if the browser refused to store it (storage full, or blocked) */
    setSaveError(!window.PBEdits.writeRecord(rec));
  };
  const persist = c => {
    if (viewPublished) return;
    contentRef.current = c;
    setContent(c);
    try {
      saveRec(window.PBEdits.record(c, published, recRef.current));
    } catch (e) {
      setSaveError(true);
    }
  };
  useEffect(() => {
    /* a conversion that could not be stored (very large old copy) must say so, not pretend */
    const m = editsRec.migration;
    if ((m || Object.keys(editsRec.units).length) && !window.PBEdits.readRecord()) setSaveError(true);
    /* another tab edited: follow it, so that two tabs do not overwrite each other */
    const onStorage = e => {
      if (e.key !== window.PBEdits.EDITS_KEY) return;
      const rec = window.PBEdits.readRecord() || { v: 1, units: {} };
      recRef.current = rec;
      setEditsRec(rec);
      try {
        const c = ensurePro(window.PBEdits.apply(published, rec.units));
        if (validContent(c)) { contentRef.current = c; setContent(c); }
      } catch (err) {}
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  const edit = (path, value) => persist(setByPath(contentRef.current, path, value));
  const listOp = (path, op, index) => persist(listChange(contentRef.current, path, op, index));
  const toggleTried = id => {
    const n = {
      ...tried
    };
    if (n[id]) delete n[id];else n[id] = true;
    setTried(n);
    try {
      localStorage.setItem(LS.tried, JSON.stringify(n));
    } catch (e) {}
  };
  const setNote = (id, text) => {
    const n = {
      ...notes
    };
    if (text) n[id] = text;else delete n[id];
    setNotes(n);
    try {
      localStorage.setItem("pbpro-notes-v1", JSON.stringify(n));
    } catch (e) {}
  };
  const toggleEdit = () => { setViewPublished(false); setEditMode(m => !m); };
  const resetContent = () => {
    if (confirm("Discard every change made on this device and show the published playbook?" + (hasBackup ? "\n\nThe backup of the earlier saved copy is kept." : ""))) {
      saveRec(Object.assign({}, recRef.current, { v: 1, units: {} }));
      contentRef.current = deepClone(published);
      setContent(contentRef.current);
      setViewPublished(false);
      setReviewOpen(false);
    }
  };
  const changeUnits = fn => {
    const u = Object.assign({}, recRef.current.units);
    fn(u);
    const rec = Object.assign({}, recRef.current, { units: u });
    saveRec(rec);
    try {
      const c = ensurePro(window.PBEdits.apply(published, u));
      if (validContent(c)) { contentRef.current = c; setContent(c); }
    } catch (e) {}
  };
  const edits = {
    record: editsRec,
    saveError,
    published,
    viewPublished,
    reviewOpen,
    hasBackup,
    openReview: () => setReviewOpen(true),
    closeReview: () => setReviewOpen(false),
    togglePublished: () => { setEditMode(false); setViewPublished(v => !v); },
    reset: resetContent,
    drop: key => changeUnits(u => { delete u[key]; }),
    confirm: key => changeUnits(u => { u[key] = Object.assign({}, u[key], { origin: "edit" }); }),
    downloadBackup: () => {
      const raw = window.PBEdits.backupText();
      if (!raw) return;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([raw], { type: "application/json" }));
      a.download = "playbook-device-backup.json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    },
    deleteBackup: () => {
      if (confirm("Delete the backup of the earlier saved copy from this device? This cannot be undone.")) {
        window.PBEdits.deleteBackup();
        setHasBackup(false);
      }
    }
  };
  const exportContent = () => {
    const header = "/* " + content.meta.school + " \u2014 Teaching & Learning Playbook content file (exported " + new Date().toLocaleDateString("en-GB") + ")\n" + "   Replace content.js with this file to publish your changes. */\n\n";
    const body = "window.PB = " + JSON.stringify(content, null, 2) + ";\n";
    const blob = new Blob([header + body], {
      type: "text/javascript"
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "content.js";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const openSetup = () => setSetupOpen(true);
  const applySetup = (d, opts) => {
    const c = deepClone(contentRef.current);
    c.meta.school = d.school;
    c.meta.motto = d.motto;
    c.meta.logo = d.logo;
    c.meta.brand = d.brand;
    c.meta.accent = d.accent;
    c.meta.setupDone = true;
    if (d.ethosMode !== (c.meta.ethosMode || "faith")) {
      if (d.ethosMode === "values" && window.ETHOS_PRESETS.values) c.ethos = {
        ...c.ethos,
        ...deepClone(window.ETHOS_PRESETS.values)
      };else if (d.ethosMode === "faith") c.ethos = deepClone(window.PB.ethos);
    }
    c.meta.ethosMode = d.ethosMode;
    persist(c);
  };
  const addStrategy = phase => {
    const c = deepClone(contentRef.current);
    const s = window.newStrategyTemplate(phase);
    c.strategies.push(s);
    persist(c);
    go({
      view: "strategy",
      id: s.id
    });
  };
  const ctx = {
    content: shown,
    edits,
    editMode,
    edit,
    listOp,
    tried,
    toggleTried,
    go,
    route,
    setSearch,
    toggleEdit,
    exportContent,
    resetContent,
    filter,
    setFilter,
    openSetup,
    applySetup,
    addStrategy,
    notes,
    setNote
  };
  let view;
  /* a strategy the school has hidden is not shown by its address either (Edit mode still shows it) */
  const hiddenNow = !editMode && ["strategy", "card", "coachvisit"].indexOf(route.view) >= 0 && (content.strategies.find(s => s.id === route.id) || {}).hidden;
  if (hiddenNow) view = React.createElement("div", {
    className: "page view-enter"
  }, React.createElement("div", {
    className: "page-head"
  }, React.createElement("h1", null, "This strategy is not in use at the moment"), React.createElement("p", {
    className: "ph-lead"
  }, "The school has hidden it from the playbook. The other strategies are on the learning journey.")), React.createElement("a", {
    className: "act-btn primary",
    href: "#/"
  }, "Back to the learning journey"));else if (route.view === "strategy") view = React.createElement(StrategyDetail, {
    id: route.id
  });else if (route.view === "card") view = React.createElement(CardView, {
    id: route.id
  });else if (route.view === "cards") view = React.createElement(window.CardsView, {
    phase: route.id
  });else if (route.view === "foundations") view = React.createElement(FoundationsView);else if (route.view === "research") view = React.createElement(ResearchView);else if (route.view === "ethos") view = React.createElement(EthosView);else if (route.view === "plan") view = React.createElement(window.ActionPlanView);else if (route.view === "print") view = React.createElement(window.PrintView);else if (route.view === "coaching" && window.CoachingView) view = React.createElement(window.CoachingView);else if (route.view === "classroom" && window.ClassroomView) view = React.createElement(window.ClassroomView);else if (route.view === "writing" && window.WritingView) view = React.createElement(window.WritingView);else if (route.view === "flipbook" && window.FlipbookView) view = React.createElement(window.FlipbookView);else if (route.view === "writingarea" && window.WritingAreaView) view = React.createElement(window.WritingAreaView, {
    id: route.id
  });else if (route.view === "situation" && window.SituationView) view = React.createElement(window.SituationView, {
    id: route.id
  });else if (route.view === "coachvisit" && window.CoachVisitView) view = React.createElement(window.CoachVisitView, {
    id: route.id
  });else if (route.view === "coachcards" && window.CoachCardsView) view = React.createElement(window.CoachCardsView);else view = React.createElement(HomeView);
  const showFooter = hiddenNow || (route.view !== "card" && route.view !== "cards" && route.view !== "print" && route.view !== "coachvisit" && route.view !== "coachcards");
  /* the enquiry form is open to anyone, with or without access to the playbook */
  if (route.view === "enquiry" && window.EnquiryView) return React.createElement(window.EnquiryView, {
    meta: content.meta
  });
  if (!access) {
    return React.createElement(window.AccessGate, {
      meta: content.meta,
      onUnlock: setAccess
    });
  }
  return React.createElement(window.PBContext.Provider, {
    value: ctx
  }, React.createElement("a", {
    className: "skip-link",
    href: "#main-content",
    onClick: e => {
      e.preventDefault();
      const m = document.getElementById("main-content");
      if (m) m.focus();
    }
  }, "Skip to content"), React.createElement(TopBar), React.createElement(window.EditBanner), window.EditsNotice && React.createElement(window.EditsNotice), React.createElement("main", {
    key: route.view + (route.id || ""),
    id: "main-content",
    tabIndex: -1,
    "data-screen-label": route.view + (route.id ? " \u00b7 " + route.id : ""),
    style: {
      outline: "none"
    }
  }, view), showFooter && React.createElement(Footer), React.createElement(window.ReviewTab), search && React.createElement(SearchOverlay), window.EditsReview && React.createElement(window.EditsReview), setupOpen && window.SetupSheet && React.createElement(window.SetupSheet, { onClose: () => setSetupOpen(false) }), React.createElement("div", {
    id: "pb-live",
    className: "sr-only",
    "aria-live": "polite",
    "aria-atomic": "true"
  }));
}

/* 3.0: error boundary — a runtime failure shows a plain-English card with a reset, never a blank page (S1) */
class ErrorBoundary extends React.Component {
  constructor(p) {
    super(p);
    this.state = { err: null };
  }
  static getDerivedStateFromError(err) {
    return { err };
  }
  componentDidCatch(err) {
    try { console.error("Playbook error:", err); } catch (e) {}
  }
  render() {
    if (!this.state.err) return this.props.children;
    const reset = () => {
      try {
        Object.keys(localStorage).filter(k => /^pbpro-|^pb-/.test(k)).forEach(k => localStorage.removeItem(k));
      } catch (e) {}
      location.hash = "#/";
      location.reload();
    };
    return React.createElement("div", {
      className: "boot",
      role: "alert"
    }, React.createElement("h1", null, "The playbook hit a problem"), React.createElement("p", null, "Something saved on this device could not be read. Reloading usually fixes it. If it keeps happening, reset this device's saved playbook data (your notes and action plan on this device will be cleared)."), React.createElement("p", null, React.createElement("button", {
      type: "button",
      className: "act-btn",
      onClick: () => location.reload()
    }, "Reload"), " ", React.createElement("button", {
      type: "button",
      className: "act-btn",
      onClick: reset
    }, "Reset this device")));
  }
}
window.pbAnnounce = msg => {
  const el = document.getElementById("pb-live");
  if (!el) return;
  el.textContent = "";
  setTimeout(() => { el.textContent = msg; }, 30);
};
/* December 2026: offline support (sw.js). Registered a few seconds after the page has loaded,
   so saving the playbook for offline use never slows down the first visit. */
if ("serviceWorker" in navigator && window.isSecureContext) {
  window.addEventListener("load", () => setTimeout(() => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }, 3000));
}
ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(ErrorBoundary, null, React.createElement(App)));
})();
