/* ============================================================================
   DEVICE EDITS
   ----------------------------------------------------------------------------
   Edit mode used to save a full copy of the content in this browser, which then
   replaced the published content.js on that device. Corrections published later
   never reached it.

   Now only the fields that were changed are saved (key `pbpro-edits-v1`) and they
   are applied on top of the published content every time the page loads.

   A "unit" is the smallest thing tracked as one change:
     strategies/<id>/<field>   one field of one strategy (a whole list counts as one field)
     strategies+/<id>          a strategy added on this device
     strategies-/<id>          a published strategy removed on this device
     <section>/<key>           one key of an object section (meta, termFocus, coaching ...)
     <section>                 a section that is a list or a single value

   One-time conversion of an old full copy (`pbpro-content-v1`):
     * the old copy is left exactly where it is, as the backup;
     * a difference whose saved value equals something St Anne's published earlier
       (content-history.js) is not an edit: the device simply has an old copy, so the
       published value is used;
     * every other difference is carried over and marked "carried", to be confirmed
       or dropped by a person in the review panel. Nothing is assumed intentional.
   ============================================================================ */
(function (root) {
"use strict";

const EDITS_KEY = "pbpro-edits-v1";
const OLD_KEY = "pbpro-content-v1";            /* pre-Batch-1 full copy; kept as the backup */
const SKIP = { "meta/version": 1, "meta/updated": 1 };

const isObj = v => !!v && typeof v === "object" && !Array.isArray(v);
const clone = o => (o === undefined ? undefined : JSON.parse(JSON.stringify(o)));

/* JSON with sorted keys, so that key order never looks like a change */
function stable(v) {
  if (v === undefined) return "null";
  if (Array.isArray(v)) return "[" + v.map(stable).join(",") + "]";
  if (isObj(v)) return "{" + Object.keys(v).sort().map(k => JSON.stringify(k) + ":" + stable(v[k])).join(",") + "}";
  return JSON.stringify(v);
}
/* FNV-1a, 32 bit, hex */
function hash(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
  }
  return ("0000000" + h.toString(16)).slice(-8);
}
const hashOf = v => hash(stable(v));

function strategyIds(content) {
  return ((content && content.strategies) || []).filter(s => s && typeof s.id === "string").map(s => s.id);
}

/* every unit of a content object: key -> value */
function units(content) {
  const U = {};
  Object.keys(content || {}).forEach(k => {
    const v = content[k];
    if (k === "strategies" && Array.isArray(v)) {
      v.forEach(s => {
        if (!s || typeof s.id !== "string") return;
        Object.keys(s).forEach(f => { if (f !== "id") U["strategies/" + s.id + "/" + f] = s[f]; });
      });
    } else if (isObj(v)) {
      Object.keys(v).forEach(sub => { U[k + "/" + sub] = v[sub]; });
    } else U[k] = v;
  });
  return U;
}

function parseKey(key) {
  if (key.indexOf("strategies+/") === 0) return { kind: "added", id: key.slice(12) };
  if (key.indexOf("strategies-/") === 0) return { kind: "removed", id: key.slice(12) };
  if (key.indexOf("strategies/") === 0) {
    const rest = key.slice(11), i = rest.lastIndexOf("/");
    return { kind: "field", id: rest.slice(0, i), field: rest.slice(i + 1) };
  }
  const i = key.indexOf("/");
  return i < 0 ? { kind: "section", section: key } : { kind: "key", section: key.slice(0, i), sub: key.slice(i + 1) };
}

/* what differs in `current` from `published`: key -> value */
function diff(current, published) {
  const out = {};
  const cu = units(current), pu = units(published);
  const pIds = strategyIds(published), cIds = strategyIds(current);
  cIds.forEach(id => {
    if (pIds.indexOf(id) < 0) out["strategies+/" + id] = clone(current.strategies.find(s => s.id === id));
  });
  pIds.forEach(id => { if (cIds.indexOf(id) < 0) out["strategies-/" + id] = true; });
  Object.keys(cu).forEach(key => {
    if (SKIP[key]) return;
    const p = parseKey(key);
    if (p.kind === "field" && pIds.indexOf(p.id) < 0) return;      /* covered by strategies+/ */
    if (stable(cu[key]) !== stable(pu[key])) out[key] = clone(cu[key]);
  });
  return out;
}

/* published content with a set of units applied on top */
function apply(published, unitMap) {
  const c = clone(published);
  Object.keys(unitMap || {}).forEach(key => {
    const entry = unitMap[key], value = clone(entry && entry.value);
    const p = parseKey(key);
    if (p.kind === "added") {
      if (value && typeof value.id === "string" && !c.strategies.some(s => s.id === value.id)) c.strategies.push(value);
    } else if (p.kind === "removed") {
      c.strategies = c.strategies.filter(s => s.id !== p.id);
    } else if (p.kind === "field") {
      const s = c.strategies.find(x => x.id === p.id);
      if (s) s[p.field] = value;                                    /* strategy no longer published: change is kept in storage, not shown */
    } else if (p.kind === "key") {
      if (isObj(c[p.section])) c[p.section][p.sub] = value;
      else if (c[p.section] === undefined) c[p.section] = { [p.sub]: value };
    } else c[p.section] = value;
  });
  return c;
}

/* the record to save after an edit: keeps the origin of units that did not change */
function record(current, published, prev) {
  const d = diff(current, published), pu = units(published);
  const prevUnits = (prev && prev.units) || {};
  const now = new Date().toISOString();
  const out = {};
  Object.keys(d).forEach(key => {
    const old = prevUnits[key];
    if (old && stable(old.value) === stable(d[key])) out[key] = old;
    else out[key] = { value: d[key], origin: "edit", at: now, base: hashOf(pu[key]) };
  });
  /* changes to strategies that are not currently published stay in storage untouched */
  Object.keys(prevUnits).forEach(key => {
    const p = parseKey(key);
    if (p.kind === "field" && strategyIds(published).indexOf(p.id) < 0 && !out[key]) out[key] = prevUnits[key];
  });
  return Object.assign({}, prev || {}, { v: 1, units: out });
}

/* Sort the differences of an old full copy into "this is just an old published value" and
   "this may be an edit". `history` is window.PB_HISTORY (may be absent: then everything is carried). */
function classify(saved, published, history) {
  const H = (history && history.units) || {};
  const oldIds = (history && history.ids) || [];
  const d = diff(saved, published), pu = units(published);
  const now = new Date().toISOString();
  const carried = {}; let refreshed = 0;
  Object.keys(d).forEach(key => {
    const p = parseKey(key);
    let stale;
    if (p.kind === "removed") stale = !!(history && history.ids) && oldIds.indexOf(p.id) < 0;      /* published after this copy was saved */
    else if (p.kind === "added") stale = oldIds.indexOf(p.id) >= 0;  /* was published once, since withdrawn */
    else stale = (H[key] || []).indexOf(hashOf(d[key])) >= 0;         /* equals an earlier published value */
    if (stale) refreshed++;
    else carried[key] = { value: d[key], origin: "carried", at: now, base: hashOf(pu[key]) };
  });
  return { carried, refreshed };
}

/* Drop changes that now equal the published content: once a device's edit has been exported and
   published, that device should go back to following the published playbook. Returns a new record
   when anything was dropped, otherwise the same one. */
function prune(rec, published) {
  const pu = units(published), pIds = strategyIds(published);
  const keep = {}; let dropped = 0;
  Object.keys(rec.units || {}).forEach(key => {
    const u = rec.units[key], p = parseKey(key);
    let same;
    if (p.kind === "added") same = pIds.indexOf(p.id) >= 0 && stable(published.strategies.find(s => s.id === p.id)) === stable(u.value);
    else if (p.kind === "removed") same = pIds.indexOf(p.id) < 0;
    else if (p.kind === "field" && pIds.indexOf(p.id) < 0) same = false;      /* strategy not published now: keep */
    else same = stable(pu[key]) === stable(u.value);
    if (same) dropped++; else keep[key] = u;
  });
  return dropped ? Object.assign({}, rec, { units: keep }) : rec;
}

/* ---- storage ---------------------------------------------------------------------------- */
function storage() { try { return root.localStorage || null; } catch (e) { return null; } }
function readRecord() {
  const ls = storage(); if (!ls) return null;
  try {
    const r = JSON.parse(ls.getItem(EDITS_KEY) || "null");
    if (!r || !isObj(r) || !isObj(r.units)) return null;
    /* drop anything that is not a well-formed change, so a damaged record cannot break the page */
    Object.keys(r.units).forEach(k => { const u = r.units[k]; if (!isObj(u) || !("value" in u) || u.value === undefined) delete r.units[k]; });
    return r;
  } catch (e) { return null; }
}
function writeRecord(rec) {
  const ls = storage(); if (!ls) return false;
  try { ls.setItem(EDITS_KEY, JSON.stringify(rec)); return ls.getItem(EDITS_KEY) != null; } catch (e) { return false; }
}
function hasBackup() { const ls = storage(); try { return !!(ls && ls.getItem(OLD_KEY)); } catch (e) { return false; } }
function backupText() { const ls = storage(); try { return ls ? ls.getItem(OLD_KEY) : null; } catch (e) { return null; } }
function deleteBackup() { const ls = storage(); try { ls && ls.removeItem(OLD_KEY); } catch (e) {} }

/* Load this device's changes. Converts an old full copy the first time. Never throws, and never
   removes or alters the old copy.
   opts: { published, history, valid(content) -> bool, prepare(content) -> content } */
function load(opts) {
  const existing = readRecord();
  if (existing) return existing;
  const raw = backupText();
  if (!raw) return { v: 1, units: {} };
  const at = new Date().toISOString();
  let rec;
  try {
    let saved = JSON.parse(raw);
    const sameRelease = saved && saved.meta && String(saved.meta.version || "") === String(opts.published.meta.version || "");
    if (!opts.valid(saved) || !sameRelease) {
      /* unreadable, or from an earlier release whose structure differs: set aside, show nothing from it */
      rec = { v: 1, units: {}, migration: { at, setAside: true, carried: 0, refreshed: 0 } };
    } else {
      saved = opts.prepare ? opts.prepare(saved) : saved;
      const r = classify(saved, opts.published, opts.history);
      rec = { v: 1, units: r.carried, migration: { at, carried: Object.keys(r.carried).length, refreshed: r.refreshed, history: !!(opts.history && opts.history.units) } };
    }
  } catch (e) {
    rec = { v: 1, units: {}, migration: { at, setAside: true, carried: 0, refreshed: 0 } };
  }
  writeRecord(rec);            /* if this fails the conversion simply runs again next time; the old copy is untouched */
  return rec;
}

/* ---- wording for the review panel ---------------------------------------------------------- */
const FIELD = { title: "Title", summary: "Summary", purpose: "Purpose", useWhen: "You could use this when", steps: "Teacher steps", routines: "Visible routines for children", excellent: "What excellent execution looks like", errors: "Common errors", inclusion: "Inclusion", research: "Research links", photo: "Photograph", photoAlt: "Photograph description", hidden: "Hidden from the playbook", phase: "Phase", icon: "Icon", leaders: "Notes for leaders" };
const SECTION = { meta: "School details", ethos: "Why this matters", termFocus: "This term's focus", preconditions: "Preconditions of learning", research: "Research evidence", researchIntro: "Research introduction", researchGallery: "Research gallery", researchMedia: "Research media", dialogue: "Professional dialogue", phases: "Phases", coaching: "Instructional Coaching" };
function label(key, published, unitMap) {
  const p = parseKey(key);
  const find = id => ((published && published.strategies) || []).find(s => s.id === id);
  if (p.kind === "field") { const s = find(p.id); return (s ? s.title : p.id) + " · " + (FIELD[p.field] || p.field); }
  if (p.kind === "added") { const v = unitMap && unitMap[key] && unitMap[key].value; return "Strategy added on this device · " + ((v && v.title) || p.id); }
  if (p.kind === "removed") { const s = find(p.id); return "Strategy removed on this device · " + (s ? s.title : p.id); }
  if (p.kind === "key") return (SECTION[p.section] || p.section) + " · " + p.sub;
  return SECTION[p.section] || p.section;
}
function preview(value) {
  let t;
  if (typeof value === "string") t = value;
  else if (Array.isArray(value)) t = value.map(x => (typeof x === "string" ? x : (x && (x.title || x.name || x.t)) || "")).filter(Boolean).join(" · ");
  else if (value === true) t = "Yes";
  else if (value && typeof value === "object") t = value.title || value.name || "";
  else t = String(value == null ? "" : value);
  if (/^data:/.test(t)) t = "(image)";
  return t.length > 160 ? t.slice(0, 157) + "…" : t;
}

const API = { EDITS_KEY, OLD_KEY, stable, hash, hashOf, units, diff, apply, record, classify, prune, load, readRecord, writeRecord, hasBackup, backupText, deleteBackup, label, preview, parseKey, strategyIds };
if (typeof module !== "undefined" && module.exports) module.exports = API;
root.PBEdits = API;

/* ============================================================================
   UI: the notice shown on every page while this device has changes, and the
   review panel. Needs React and the shared components, so it is skipped when
   this file is loaded by the build tool in Node.
   ============================================================================ */
if (!root.React || !root.document) return;
const React = root.React, h = React.createElement;
const { useEffect, useRef } = React;

function EditsNotice() {
  const ctx = root.useCtx();
  const E = ctx.edits;
  if (!E) return null;
  const n = Object.keys(E.record.units).length;
  const carried = Object.keys(E.record.units).filter(k => E.record.units[k].origin === "carried").length;
  const m = E.record.migration;
  const setAside = !!(m && m.setAside && E.hasBackup);
  if (!n && !setAside && !E.viewPublished && !E.saveError) return null;
  let text;
  if (E.viewPublished) text = "You are viewing the published playbook. This device's " + (n === 1 ? "change is" : n + " changes are") + " not shown.";
  else if (setAside && !n) text = "Edits saved on this device by an earlier version could not be carried over. They are kept as a backup.";
  else if (carried) text = "This device shows " + (n === 1 ? "1 change" : n + " changes") + " that only this device has. " + (carried === 1 ? "1 was" : carried + " were") + " carried over from before an update and " + (carried === 1 ? "has" : "have") + " not been confirmed.";
  else text = "This device shows " + (n === 1 ? "1 edited item" : n + " edited items") + ". Other devices show the published playbook.";
  if (E.saveError) text = "Changes on this device could not be saved: the browser's storage is full or switched off. They will be lost when this page closes. Large photographs are the usual cause. Export the content file now to keep your work.";
  return h("div", { className: "edits-notice no-print" + (E.saveError ? " en-error" : ""), role: E.saveError ? "alert" : "status" },
    h("div", { className: "wrap2" },
      h(root.Icon, { name: E.saveError ? "warn" : "edit", size: 16 }),
      h("span", { className: "en-text" }, text),
      h("button", { className: "en-btn", onClick: E.openReview }, carried ? "Review changes" : "Details"),
      n > 0 && h("button", { className: "en-btn ghost", onClick: E.togglePublished, "aria-pressed": !!E.viewPublished },
        E.viewPublished ? "Back to this device's version" : "See the published version"),
      n > 0 && h("button", { className: "en-btn ghost", onClick: E.reset }, "Reset")));
}

function EditsReview() {
  const ctx = root.useCtx();
  const E = ctx.edits;
  const ref = useRef(null);
  useEffect(() => {
    if (!E || !E.reviewOpen) return;
    const opener = document.activeElement;
    const first = ref.current && ref.current.querySelector("button");
    first && first.focus();
    const onKey = e => {
      if (e.key === "Escape") E.closeReview();
      if (e.key === "Tab" && ref.current) {
        const f = ref.current.querySelectorAll("button, a[href]");
        if (!f.length) return;
        const a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); try { opener && opener.focus && opener.focus(); } catch (e) {} };
  }, [E && E.reviewOpen]);
  if (!E || !E.reviewOpen) return null;
  const U = E.record.units, keys = Object.keys(U);
  const m = E.record.migration;
  const pubUnits = units(E.published);
  const row = key => {
    const u = U[key];
    const moved = u.base && u.base !== hashOf(pubUnits[key]) && parseKey(key).kind !== "added" && parseKey(key).kind !== "removed";
    return h("li", { key, className: "er-item" },
      h("div", { className: "er-head" },
        h("b", null, label(key, E.published, U)),
        h("span", { className: "er-tag" + (u.origin === "carried" ? " warn" : "") }, u.origin === "carried" ? "Carried over, not confirmed" : "Edited on this device")),
      h("div", { className: "er-val" }, h("span", { className: "er-k" }, "This device: "), preview(u.value) || "(empty)"),
      parseKey(key).kind !== "added" && parseKey(key).kind !== "removed" && h("div", { className: "er-val pub" }, h("span", { className: "er-k" }, "Published: "), preview(pubUnits[key]) || "(empty)"),
      moved && h("div", { className: "er-note" }, "The published version of this item has changed since this device's change was made."),
      h("div", { className: "er-acts" },
        u.origin === "carried" && h("button", { className: "en-btn", onClick: () => E.confirm(key) }, "Keep this device's version"),
        h("button", { className: "en-btn ghost", onClick: () => E.drop(key) }, "Use the published version")));
  };
  return h("div", { className: "edits-ov no-print" },
    h("div", { className: "search-backdrop", onClick: E.closeReview }),
    h("div", { className: "edits-panel", ref, role: "dialog", "aria-modal": "true", "aria-labelledby": "er-title" },
      h("div", { className: "er-top" },
        h("h2", { id: "er-title" }, "Changes on this device"),
        h("button", { className: "en-btn ghost", onClick: E.closeReview }, "Close")),
      h("p", { className: "er-lead" }, "Changes made in Edit mode are saved on this device only. Everything else comes from the published playbook and updates when St Anne's publishes a correction."),
      m && h("p", { className: "er-lead" },
        m.setAside
          ? "This device held edits from an earlier version of the playbook. They could not be carried over and nothing from them is shown. The saved copy has been kept as a backup."
          : "When the playbook was updated, this device held a full saved copy. " + (m.refreshed ? m.refreshed + (m.refreshed === 1 ? " item was" : " items were") + " simply out of date and now " + (m.refreshed === 1 ? "shows" : "show") + " the published version. " : "") + (m.carried ? m.carried + (m.carried === 1 ? " item differed" : " items differed") + " from anything St Anne's has published and " + (m.carried === 1 ? "was" : "were") + " carried over for you to check. " : "Nothing else differed. ") + "The saved copy has been kept as a backup."),
      keys.length ? h("ul", { className: "er-list" }, keys.map(row)) : h("p", { className: "er-lead" }, "This device has no changes. It shows the published playbook."),
      h("div", { className: "er-foot" },
        keys.length > 0 && h("button", { className: "en-btn ghost", onClick: E.reset }, "Use the published version for everything"),
        E.hasBackup && h("button", { className: "en-btn ghost", onClick: E.downloadBackup }, h(root.Icon, { name: "download", size: 15 }), "Download the backup"),
        E.hasBackup && h("button", { className: "en-btn ghost", onClick: E.deleteBackup }, "Delete the backup"))));
}

root.EditsNotice = EditsNotice;
root.EditsReview = EditsReview;
})(typeof window !== "undefined" ? window : globalThis);
