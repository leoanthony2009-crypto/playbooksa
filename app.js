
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
function ensurePro(c) {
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
  if (c.termFocus && window.PB && window.PB.termFocus && /^Autumn 1\b/.test(c.termFocus.term || "") && (c.termFocus.strategies || []).join(",") === "cold-calling,mini-whiteboards") c.termFocus = JSON.parse(JSON.stringify(window.PB.termFocus));
  if (!c.researchMedia && window.PB && window.PB.researchMedia) c.researchMedia = JSON.parse(JSON.stringify(window.PB.researchMedia));
  /* coaching section added after 3.0 shipped: give it to devices holding saved 3.0 content */
  if (!c.coaching && window.PB && window.PB.coaching) c.coaching = JSON.parse(JSON.stringify(window.PB.coaching));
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
  if (view === "coaching") return {
    view: "coaching"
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
  if (["foundations", "research", "ethos", "plan", "print"].includes(view)) return {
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
  const pool = useMemo(() => {
    const P = [];
    C.strategies.filter(s => !s.hidden).forEach(s => P.push({
      kind: "strategy",
      ref: s,
      title: s.title,
      sub: s.summary,
      icon: s.icon,
      phase: s.phase,
      hay: (s.title + " " + s.summary + " " + s.purpose + " " + (s.useWhen || []).join(" ")).toLowerCase()
    }));
    (C.research || []).forEach(r => P.push({
      kind: "research",
      ref: r,
      title: r.name,
      sub: r.who + " \u00b7 " + r.text,
      icon: "research",
      hay: (r.name + " " + r.who + " " + r.text).toLowerCase()
    }));
    (C.preconditions && C.preconditions.groups || []).forEach(g => P.push({
      kind: "foundation",
      ref: g,
      title: g.title,
      sub: g.items && g.items[0] || "Preconditions of learning",
      icon: "found",
      hay: (g.title + " " + (g.items || []).join(" ")).toLowerCase()
    }));
    return P;
  }, [C]);
  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return pool.filter(e => e.kind === "strategy").map(e => ({
      e
    }));
    return pool.map(e => {
      let score = 0;
      if (e.title.toLowerCase().includes(term)) score += 10;
      if (e.hay.includes(term)) score += 3;
      term.split(/\s+/).forEach(w => {
        if (w && e.hay.includes(w)) score += 1;
      });
      return {
        e,
        score
      };
    }).filter(r => r.score > 0).sort((a, b) => b.score - a.score);
  }, [q, C]);
  useEffect(() => {
    setSel(0);
  }, [q]);
  const choose = e => {
    ctx.setSearch(false);
    if (e.kind === "strategy") ctx.go({
      view: "strategy",
      id: e.ref.id
    });else if (e.kind === "research") ctx.go({
      view: "research"
    });else ctx.go({
      view: "foundations"
    });
  };
  const onKey = e => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel(s => Math.min(s + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel(s => Math.max(s - 1, 0));
    } else if (e.key === "Enter" && results[sel]) choose(results[sel].e);
  };
  const byPhase = {};
  const extras = {
    research: [],
    foundation: []
  };
  results.forEach(r => {
    if (r.e.kind === "strategy") (byPhase[r.e.phase] = byPhase[r.e.phase] || []).push(r.e);else extras[r.e.kind].push(r.e);
  });
  const Row = e => {
    const flatIndex = results.findIndex(r => r.e === e);
    const tag = e.kind === "strategy" ? (C.phases.find(p => p.id === e.phase) || {}).label || "" : e.kind === "research" ? "Research" : "Foundations";
    return React.createElement("div", {
      key: e.kind + "-" + (e.ref.id || e.title),
      id: "sr-opt-" + flatIndex,
      role: "option",
      "aria-selected": flatIndex === sel,
      className: "sr-item" + (flatIndex === sel ? " sel" : ""),
      style: phaseVars(e.phase || "found"),
      onMouseEnter: () => setSel(flatIndex),
      onClick: () => choose(e)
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
    }, e.title), React.createElement("div", {
      className: "sri-s"
    }, e.sub)), React.createElement("span", {
      className: "sri-ph"
    }, tag));
  };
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
      color: "var(--green-600)"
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
    "aria-label": "Close search"
  }, "Esc")), React.createElement("div", {
    className: "search-results",
    id: "search-listbox",
    role: "listbox",
    "aria-label": "Results"
  }, results.length === 0 && React.createElement("div", {
    className: "sr-empty"
  }, "Nothing matches \u201C" + q + "\u201D"), C.phases.map(p => {
    const list = byPhase[p.id];
    if (!list || !list.length) return null;
    return React.createElement("div", {
      key: p.id
    }, React.createElement("div", {
      className: "sr-group-label"
    }, p.label + " · " + p.name), list.map(Row));
  }), extras.research.length > 0 && React.createElement("div", null, React.createElement("div", {
    className: "sr-group-label"
  }, "Research evidence"), extras.research.map(Row)), extras.foundation.length > 0 && React.createElement("div", null, React.createElement("div", {
    className: "sr-group-label"
  }, "Preconditions of learning"), extras.foundation.map(Row)))));
}

/* ---- App ---- */
function App() {
  const [content, setContent] = useState(() => {
    try {
      const saved = localStorage.getItem(LS.content);
      if (saved) {
        const parsed = JSON.parse(saved);
        const shipped = window.PB && window.PB.meta && String(window.PB.meta.version);
        if (validContent(parsed) && String(parsed.meta.version || "") === shipped) return ensurePro(parsed);
        /* stale (older release) or malformed saved content: retire it and use the shipped playbook */
        localStorage.removeItem(LS.content);
      }
    } catch (e) {
      try { localStorage.removeItem(LS.content); } catch (e2) {}
    }
    return ensurePro(deepClone(window.PB));
  });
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
    window.applyTheme(content.meta.brand, content.meta.accent);
  }, [content.meta.brand, content.meta.accent]);
  useEffect(() => {
    document.title = content.meta.school + " \u00b7 " + content.meta.title;
  }, [content.meta.school, content.meta.title]);
  const go = r => {
    const hash = routeToHash(r);
    if (location.hash !== hash) location.hash = hash;else setRoute(r);
    window.scrollTo(0, 0);
  };
  const persist = c => {
    setContent(c);
    try {
      localStorage.setItem(LS.content, JSON.stringify(c));
    } catch (e) {}
  };
  const edit = (path, value) => persist(setByPath(content, path, value));
  const listOp = (path, op, index) => persist(listChange(content, path, op, index));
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
  const toggleEdit = () => setEditMode(m => !m);
  const resetContent = () => {
    if (confirm("Discard all local edits and restore the original playbook content?")) {
      localStorage.removeItem(LS.content);
      persist(deepClone(window.PB));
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
    const c = deepClone(content);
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
    const c = deepClone(content);
    const s = window.newStrategyTemplate(phase);
    c.strategies.push(s);
    persist(c);
    go({
      view: "strategy",
      id: s.id
    });
  };
  const ctx = {
    content,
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
  if (route.view === "strategy") view = React.createElement(StrategyDetail, {
    id: route.id
  });else if (route.view === "card") view = React.createElement(CardView, {
    id: route.id
  });else if (route.view === "cards") view = React.createElement(window.CardsView, {
    phase: route.id
  });else if (route.view === "foundations") view = React.createElement(FoundationsView);else if (route.view === "research") view = React.createElement(ResearchView);else if (route.view === "ethos") view = React.createElement(EthosView);else if (route.view === "plan") view = React.createElement(window.ActionPlanView);else if (route.view === "print") view = React.createElement(window.PrintView);else if (route.view === "coaching" && window.CoachingView) view = React.createElement(window.CoachingView);else if (route.view === "coachvisit" && window.CoachVisitView) view = React.createElement(window.CoachVisitView, {
    id: route.id
  });else view = React.createElement(HomeView);
  const showFooter = route.view !== "card" && route.view !== "cards" && route.view !== "print" && route.view !== "coachvisit";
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
  }, "Skip to content"), React.createElement(TopBar), React.createElement(window.EditBanner), React.createElement("main", {
    key: route.view + (route.id || ""),
    id: "main-content",
    tabIndex: -1,
    "data-screen-label": route.view + (route.id ? " \u00b7 " + route.id : ""),
    style: {
      outline: "none"
    }
  }, view), showFooter && React.createElement(Footer), React.createElement(window.ReviewTab), search && React.createElement(SearchOverlay), React.createElement("div", {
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
ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(ErrorBoundary, null, React.createElement(App)));
})();
