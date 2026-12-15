(function(){
/* ============================================================================
   PRO LAYER — white-label engine for the Playbook for Schools framework
   • colour engine: derives a full token scale from 2 brand colours
   • school profile (name, motto, logo, colours, ethos mode) stored in content.meta
   • PhotoSlot — drag-and-drop image slots (edit mode)
   • Setup flows: guided wizard + live settings panel
   • Demo ribbon for the St Anne's demo content
   Everything exports to window.
   ============================================================================ */

/* ---------------- colour engine ---------------- */
function hexToHsl(hex) {
  let m = /^#?([0-9a-f]{6})$/i.exec(hex || "");
  if (!m) return [146, 64, 24];
  const n = parseInt(m[1], 16),
    r = (n >> 16 & 255) / 255,
    g = (n >> 8 & 255) / 255,
    b = (n & 255) / 255;
  const mx = Math.max(r, g, b),
    mn = Math.min(r, g, b);
  let h = 0,
    s = 0;
  const l = (mx + mn) / 2;
  if (mx !== mn) {
    const d = mx - mn;
    s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60;
  }
  return [h, s * 100, l * 100];
}
function hslToHex(h, s, l) {
  h = (h % 360 + 360) % 360;
  s = Math.max(0, Math.min(100, s)) / 100;
  l = Math.max(0, Math.min(100, l)) / 100;
  const a = s * Math.min(l, 1 - l);
  const f = n => {
    const k = (n + h / 30) % 12;
    const c = l - a * Math.max(-1, Math.min(k - 3, Math.min(9 - k, 1)));
    return Math.round(255 * c).toString(16).padStart(2, "0");
  };
  return "#" + f(0) + f(8) + f(4);
}
function applyTheme(brand, accent) {
  /* 3.0: only a six-digit hex colour may reach the style engine or the theme-color meta tag */
  const HEX = /^#[0-9a-f]{6}$/i;
  brand = HEX.test(brand || "") ? brand : "#16633b";
  accent = HEX.test(accent || "") ? accent : "#f4c23d";
  const r = document.documentElement.style;
  const set = (k, v) => r.setProperty(k, v);
  /* December 2026: dark mode follows the device unless the menu's Appearance setting says otherwise */
  applyTheme.last = [brand, accent];
  const pref = window.pbThemePref ? window.pbThemePref() : "auto";
  const dark = pref === "dark" || pref === "auto" && !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  const [bh, bs, bl] = hexToHsl(brand);
  const B = (l, sm = 1) => hslToHex(bh, bs * sm, l);
  set("--green-900", B(13));
  set("--green-800", B(18));
  set("--green-700", brand);
  set("--green-600", B(Math.min(bl + 7, 40)));
  set("--green-500", B(Math.min(bl + 16, 50)));
  set("--green-400", B(Math.min(bl + 26, 58), .75));
  set("--green-200", B(82, .5));
  set("--green-100", B(90, .45));
  set("--green-50", B(95, .4));
  const [ah, as, al] = hexToHsl(accent);
  const A = (l, sm = 1) => hslToHex(ah, as * sm, l);
  set("--gold-600", A(45, .85));
  set("--gold-500", A(54));
  set("--gold-400", accent);
  set("--gold-200", A(79, .85));
  set("--gold-50", A(94, .6));

  /* phase accents derived from brand + accent */
  set("--i-do", brand);
  set("--i-do-soft", B(93, .5));
  set("--i-do-ink", B(13));
  const wh = bh + 40;
  set("--we-do", hslToHex(wh, bs * .85, Math.min(bl + 8, 38)));
  set("--we-do-soft", hslToHex(wh, 32, 92));
  set("--we-do-ink", hslToHex(wh, 60, 15));
  set("--we-do-200", hslToHex(wh, 40, 82));
  set("--you-do", A(30, .9)); /* 3.0: darkened so white text on the You Do accent meets WCAG AA (≥4.5:1) */
  set("--you-do-soft", A(91, .6));
  set("--you-do-ink", A(24, .9));
  if (dark) {
    /* tints become dark washes of the same hue; brand text becomes a light tone of the same hue.
       The deep brand colours stay as they are: they are backgrounds behind white text. */
    set("--green-200", B(30, .5));
    set("--green-100", B(22, .45));
    set("--green-50", B(17, .4));
    set("--gt-600", B(68, .8));
    set("--gt-700", B(72, .8));
    set("--gt-800", B(80, .7));
    set("--gt-900", B(86, .6));
    set("--gold-50", A(15, .45));
    set("--gold-200", A(36, .6));
    set("--gold-text", A(70, .9));
    set("--i-do-soft", B(17, .5));
    set("--i-do-ink", B(80, .7));
    set("--we-do-soft", hslToHex(wh, 30, 17));
    set("--we-do-ink", hslToHex(wh, 50, 80));
    set("--we-do-200", hslToHex(wh, 30, 32));
    set("--you-do-soft", A(16, .55));
    set("--you-do-ink", A(75, .9));
  } else {
    ["--gt-600", "--gt-700", "--gt-800", "--gt-900", "--gold-text"].forEach(k => r.removeProperty(k));
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", dark ? "#121815" : brand);
}
window.applyTheme = applyTheme;
/* re-colour when the device switches between light and dark, or the Appearance setting changes */
(function () {
  const again = () => applyTheme.last && applyTheme.apply(null, applyTheme.last);
  try {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener ? mq.addEventListener("change", again) : mq.addListener(again);
  } catch (e) {}
  window.addEventListener("pb-theme", again);
})();

/* ---------------- palettes ---------------- */
const PRO_PALETTES = [{
  name: "Forest & Gold",
  brand: "#16633b",
  accent: "#f4c23d"
}, {
  name: "Navy & Amber",
  brand: "#1f3a72",
  accent: "#f0b429"
}, {
  name: "Maroon & Gold",
  brand: "#7c2230",
  accent: "#e8b54a"
}, {
  name: "Teal & Sun",
  brand: "#0f5e66",
  accent: "#f2c14e"
}, {
  name: "Plum & Apricot",
  brand: "#54306e",
  accent: "#f0a868"
}, {
  name: "Slate & Sky",
  brand: "#33475b",
  accent: "#8fc3e3"
}];
window.PRO_PALETTES = PRO_PALETTES;

/* ---------------- ethos presets ---------------- */
const ETHOS_PRESETS = {
  faith: null,
  /* null = keep the school's own / original copy */
  values: {
    kicker: "Prologue",
    title: "Why this matters",
    lead: "The purpose of this playbook is to give every teacher a shared language around effective instruction \u2014 setting our children up for success alongside our school\u2019s values. By codifying these practices we bring consistency to teaching and learning across the school, build a core set of techniques for every stage and subject, and ensure great teaching endures year on year rather than resting on any individual.",
    context: "At our school, great teaching means:",
    points: ["Modelling respect, kindness and high expectations in every interaction.", "Encouraging a sense of community and shared responsibility.", "Valuing the dignity and potential of each individual child."],
    photo: "",
    photoAlt: "",
    photo2: "",
    photo2Alt: "",
    photo3: "",
    photo3Alt: ""
  }
};
window.ETHOS_PRESETS = ETHOS_PRESETS;

/* ---------------- image intake (downscale to dataURL) ---------------- */
function readImageAsDataURL(file, maxDim, cb) {
  if (!file || !/^image\//.test(file.type)) return;
  const fr = new FileReader();
  fr.onload = () => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      if (scale === 1 && file.size < 280_000) {
        cb(fr.result);
        return;
      }
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * scale);
      c.height = Math.round(img.height * scale);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      const keepAlpha = file.type === "image/png" && maxDim <= 512;
      if (keepAlpha) { cb(c.toDataURL("image/png")); return; }
      /* Photographs are saved in this browser, which has room for only a few megabytes in all.
         Keep each one under about 300 KB: lower the quality first, then the size. */
      const LIMIT = 400000;                       /* characters of data URL, about 300 KB of picture */
      let out = c.toDataURL("image/jpeg", .82), q = .82, w = c.width, h = c.height;
      while (out.length > LIMIT && (q > .5 || Math.max(w, h) > 480)) {
        if (q > .5) q -= .1; else { w = Math.round(w * .8); h = Math.round(h * .8); c.width = w; c.height = h; c.getContext("2d").drawImage(img, 0, 0, w, h); }
        out = c.toDataURL("image/jpeg", q);
      }
      cb(out);
    };
    img.src = fr.result;
  };
  fr.readAsDataURL(file);
}
window.readImageAsDataURL = readImageAsDataURL;

/* ---------------- PhotoSlot ---------------- */
/* View mode: plain <img> (nothing when empty). Edit mode: drag-and-drop /
   click-to-choose slot writing a dataURL into content at `path`. */
function PhotoSlot({
  src,
  alt,
  path,
  className = "",
  label = "Add a photo",
  maxDim = 1400,
  imgStyle,
  eager,
  sizes
}) {
  const ctx = useCtx();
  const inputRef = React.useRef(null);
  const [over, setOver] = React.useState(false);
  if (!ctx.editMode) {
    /* December 2026: the playbook's own photographs have WebP copies at 800px (phones) and full size;
       the browser picks the one it needs. A school's own uploaded photo is shown as it is. */
    const own = typeof src === "string" && /^photos\/[\w-]+\.jpg$/.test(src) ? src.slice(0, -4) : null;
    return src ? /*#__PURE__*/React.createElement("img", {
      src: own ? own + ".webp" : src,
      srcSet: own ? own + "-800.webp 800w, " + own + ".webp 1400w" : undefined,
      sizes: own ? sizes || "(max-width: 880px) 100vw, 640px" : undefined,
      alt: alt || "",
      loading: eager ? "eager" : "lazy",
      decoding: "async",
      style: imgStyle,
      className: className || undefined
    }) : null;
  }
  const take = file => readImageAsDataURL(file, maxDim, url => ctx.edit(path, url));
  return /*#__PURE__*/React.createElement("div", {
    className: "pslot " + (src ? "has-img " : "") + (over ? "over " : "") + className,
    role: "button",
    tabIndex: 0,
    "aria-label": src ? "Replace photo" : label,
    onClick: () => inputRef.current && inputRef.current.click(),
    onKeyDown: e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        inputRef.current && inputRef.current.click();
      }
    },
    onDragOver: e => {
      e.preventDefault();
      setOver(true);
    },
    onDragLeave: () => setOver(false),
    onDrop: e => {
      e.preventDefault();
      setOver(false);
      take(e.dataTransfer.files[0]);
    }
  }, src && /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt || "",
    style: imgStyle
  }), /*#__PURE__*/React.createElement("div", {
    className: "pslot-hint"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: src ? "edit" : "plus-circle",
    size: 18
  }), /*#__PURE__*/React.createElement("span", null, src ? "Drop or click to replace" : label)), src && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "pslot-x",
    "aria-label": "Remove photo",
    title: "Remove photo",
    onClick: e => {
      e.stopPropagation();
      ctx.edit(path, "");
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "close",
    size: 13
  })), /*#__PURE__*/React.createElement("input", {
    ref: inputRef,
    type: "file",
    accept: "image/*",
    hidden: true,
    onChange: e => {
      take(e.target.files[0]);
      e.target.value = "";
    }
  }));
}
window.PhotoSlot = PhotoSlot;

/* ---------------- shared setup fields ---------------- */
function SwatchGrid({
  brand,
  accent,
  onPick
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "su-swatches",
    role: "radiogroup",
    "aria-label": "Colour palette"
  }, PRO_PALETTES.map(p => {
    const on = p.brand === brand && p.accent === accent;
    return /*#__PURE__*/React.createElement("button", {
      key: p.name,
      type: "button",
      role: "radio",
      "aria-checked": on,
      className: "su-sw" + (on ? " on" : ""),
      onClick: () => onPick(p),
      title: p.name
    }, /*#__PURE__*/React.createElement("span", {
      className: "su-sw-pair"
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        background: p.brand
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        background: p.accent
      }
    })), /*#__PURE__*/React.createElement("span", {
      className: "su-sw-name"
    }, p.name));
  }));
}
function LogoField({
  logo,
  onChange
}) {
  const ref = React.useRef(null);
  return /*#__PURE__*/React.createElement("div", {
    className: "su-logo-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "su-logo-well",
    onDragOver: e => e.preventDefault(),
    onDrop: e => {
      e.preventDefault();
      readImageAsDataURL(e.dataTransfer.files[0], 512, onChange);
    }
  }, logo ? /*#__PURE__*/React.createElement("img", {
    src: logo,
    alt: "School logo preview"
  }) : /*#__PURE__*/React.createElement(Icon, {
    name: "image",
    size: 22
  })), /*#__PURE__*/React.createElement("div", {
    className: "su-logo-btns"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "su-btn",
    onClick: () => ref.current.click()
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "download",
    size: 15
  }), " Upload logo"), /*#__PURE__*/React.createElement("span", {
    className: "su-hint"
  }, "PNG with transparency works best. Or drag a file onto the crest.")), /*#__PURE__*/React.createElement("input", {
    ref: ref,
    type: "file",
    accept: "image/*",
    hidden: true,
    onChange: e => {
      readImageAsDataURL(e.target.files[0], 512, onChange);
      e.target.value = "";
    }
  }));
}
const ETHOS_OPTIONS = [{
  id: "faith",
  name: "Faith-based",
  desc: "Keep a faith ethos prologue (the demo shows a Catholic example)."
}, {
  id: "values",
  name: "School values",
  desc: "A secular \u2018our values\u2019 prologue you can edit."
}, {
  id: "none",
  name: "No prologue",
  desc: "Skip the ethos section entirely."
}];
function EthosField({
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "su-ethos",
    role: "radiogroup",
    "aria-label": "Ethos section style"
  }, ETHOS_OPTIONS.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.id,
    type: "button",
    role: "radio",
    "aria-checked": value === o.id,
    className: "su-eth" + (value === o.id ? " on" : ""),
    onClick: () => onChange(o.id)
  }, /*#__PURE__*/React.createElement("span", {
    className: "su-eth-dot"
  }), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("b", null, o.name), /*#__PURE__*/React.createElement("em", null, o.desc)))));
}
function Field({
  label,
  children
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: "su-field"
  }, /*#__PURE__*/React.createElement("span", {
    className: "su-label"
  }, label), children);
}

/* ---------------- draft helpers ---------------- */
function draftFromContent(C) {
  const m = C.meta;
  return {
    school: m.school,
    motto: m.motto,
    logo: m.logo || "icons/shield.png",
    brand: m.brand || "#16633b",
    accent: m.accent || "#f4c23d",
    ethosMode: m.ethosMode || "faith"
  };
}
window.draftFromContent = draftFromContent;

/* ---------------- Variant A — guided wizard ---------------- */
function SetupWizard({
  onClose
}) {
  const ctx = useCtx();
  const [step, setStep] = React.useState(0);
  const [d, setD] = React.useState(() => draftFromContent(ctx.content));
  const up = (k, v) => setD(o => ({
    ...o,
    [k]: v
  }));
  React.useEffect(() => {
    applyTheme(d.brand, d.accent);
  }, [d.brand, d.accent]);
  React.useEffect(() => {
    const onKey = e => {
      if (e.key === "Escape") cancel();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });
  const cancel = () => {
    const c = ctx.content.meta;
    applyTheme(c.brand, c.accent);
    onClose();
  };
  const finish = () => {
    ctx.applySetup(d);
    onClose();
  };
  const STEPS = [{
    title: "Your school",
    sub: "This playbook framework adapts to any school. Start with the basics \u2014 you can change everything later.",
    body: /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Field, {
      label: "School name"
    }, /*#__PURE__*/React.createElement("input", {
      className: "su-input",
      value: d.school,
      onChange: e => up("school", e.target.value),
      placeholder: "e.g. Riverside Primary School"
    })), /*#__PURE__*/React.createElement(Field, {
      label: "Motto or mission (optional)"
    }, /*#__PURE__*/React.createElement("input", {
      className: "su-input",
      value: d.motto,
      onChange: e => up("motto", e.target.value),
      placeholder: "Shown beneath your school name"
    })))
  }, {
    title: "Your logo",
    sub: "Appears in the header, footer and on every printed quick-reference card.",
    body: /*#__PURE__*/React.createElement(LogoField, {
      logo: d.logo,
      onChange: v => up("logo", v)
    })
  }, {
    title: "Your colours",
    sub: "Pick a palette \u2014 the whole playbook re-themes instantly, including print cards.",
    body: /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SwatchGrid, {
      brand: d.brand,
      accent: d.accent,
      onPick: p => setD(o => ({
        ...o,
        brand: p.brand,
        accent: p.accent
      }))
    }), /*#__PURE__*/React.createElement("div", {
      className: "su-custom"
    }, /*#__PURE__*/React.createElement(Field, {
      label: "Primary"
    }, /*#__PURE__*/React.createElement("input", {
      type: "color",
      className: "su-color",
      value: d.brand,
      onChange: e => up("brand", e.target.value)
    })), /*#__PURE__*/React.createElement(Field, {
      label: "Accent"
    }, /*#__PURE__*/React.createElement("input", {
      type: "color",
      className: "su-color",
      value: d.accent,
      onChange: e => up("accent", e.target.value)
    })), /*#__PURE__*/React.createElement("span", {
      className: "su-hint"
    }, "Or fine-tune with your exact brand colours.")))
  }, {
    title: "Your ethos",
    sub: "Choose how the \u2018Why this matters\u2019 prologue frames great teaching at your school.",
    body: /*#__PURE__*/React.createElement(EthosField, {
      value: d.ethosMode,
      onChange: v => up("ethosMode", v)
    })
  }, {
    title: "Ready to go",
    sub: "Your playbook is set up. Use Edit mode any time to reword strategies, add your own, drop in photos and record coaching notes.",
    body: /*#__PURE__*/React.createElement("div", {
      className: "su-done"
    }, /*#__PURE__*/React.createElement("div", {
      className: "su-done-card",
      style: {
        background: d.brand
      }
    }, d.logo && /*#__PURE__*/React.createElement("img", {
      src: d.logo,
      alt: ""
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, d.school || "Your school"), /*#__PURE__*/React.createElement("em", null, d.motto || "Teaching & Learning Playbook"))), /*#__PURE__*/React.createElement("ul", {
      className: "su-checklist"
    }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 15
    }), " 15 research-informed strategies, ready to adopt or adapt"), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 15
    }), " Hide any strategy, or add your own, in Edit mode"), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 15
    }), " Printable quick-reference cards in your colours")))
  }];
  const S = STEPS[step];
  const last = step === STEPS.length - 1;
  return /*#__PURE__*/React.createElement("div", {
    className: "setup-ov no-print",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "Set up your school"
  }, /*#__PURE__*/React.createElement("div", {
    className: "setup-backdrop",
    onClick: cancel
  }), /*#__PURE__*/React.createElement("div", {
    className: "setup-panel wiz"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wiz-side",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wiz-brandmark"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "map",
    size: 20
  })), /*#__PURE__*/React.createElement("div", {
    className: "wiz-steps"
  }, STEPS.map((s, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    type: "button",
    className: "wiz-dot" + (i === step ? " on" : "") + (i < step ? " done" : ""),
    onClick: () => setStep(i),
    "aria-label": "Step " + (i + 1) + ": " + s.title
  }, /*#__PURE__*/React.createElement("span", {
    className: "wd-n"
  }, i < step ? /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 11
  }) : i + 1), /*#__PURE__*/React.createElement("span", {
    className: "wd-t"
  }, s.title)))), /*#__PURE__*/React.createElement("div", {
    className: "wiz-foot"
  }, "Playbook for Schools")), /*#__PURE__*/React.createElement("div", {
    className: "wiz-main"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "setup-x",
    onClick: cancel,
    "aria-label": "Close setup"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "close",
    size: 16
  })), /*#__PURE__*/React.createElement("div", {
    className: "wiz-kick"
  }, "Step ", step + 1, " of ", STEPS.length), /*#__PURE__*/React.createElement("h2", null, S.title), /*#__PURE__*/React.createElement("p", {
    className: "wiz-sub"
  }, S.sub), /*#__PURE__*/React.createElement("div", {
    className: "wiz-body"
  }, S.body), /*#__PURE__*/React.createElement("div", {
    className: "wiz-nav"
  }, step > 0 ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "su-btn ghost",
    onClick: () => setStep(step - 1)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-left",
    size: 14
  }), " Back") : /*#__PURE__*/React.createElement("span", null), last ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "su-btn primary",
    onClick: finish
  }, "Open my playbook ", /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 14
  })) : /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "su-btn primary",
    onClick: () => setStep(step + 1)
  }, "Continue ", /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 14
  }))))));
}
window.SetupWizard = SetupWizard;

/* ---------------- Variant B — live settings panel ---------------- */
function SetupSheet({
  onClose
}) {
  const ctx = useCtx();
  const [d, setD] = React.useState(() => draftFromContent(ctx.content));
  const commit = next => {
    setD(next);
    ctx.applySetup(next, {
      quiet: true
    });
  };
  const up = (k, v) => commit({
    ...d,
    [k]: v
  });
  React.useEffect(() => {
    const onKey = e => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });
  return /*#__PURE__*/React.createElement("div", {
    className: "setup-ov sheet-ov no-print",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "School settings"
  }, /*#__PURE__*/React.createElement("div", {
    className: "setup-backdrop",
    onClick: onClose
  }), /*#__PURE__*/React.createElement("div", {
    className: "setup-panel sheet"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sheet-head"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "wiz-kick"
  }, "School settings"), /*#__PURE__*/React.createElement("h2", null, "Make it yours"), /*#__PURE__*/React.createElement("p", {
    className: "wiz-sub"
  }, "Changes apply instantly \u2014 the page behind updates as you type.")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "setup-x",
    onClick: onClose,
    "aria-label": "Close settings"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "close",
    size: 16
  }))), /*#__PURE__*/React.createElement("div", {
    className: "sheet-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sheet-sec"
  }, "Identity"), /*#__PURE__*/React.createElement(Field, {
    label: "School name"
  }, /*#__PURE__*/React.createElement("input", {
    className: "su-input",
    value: d.school,
    onChange: e => up("school", e.target.value)
  })), /*#__PURE__*/React.createElement(Field, {
    label: "Motto or mission"
  }, /*#__PURE__*/React.createElement("input", {
    className: "su-input",
    value: d.motto,
    onChange: e => up("motto", e.target.value)
  })), /*#__PURE__*/React.createElement(LogoField, {
    logo: d.logo,
    onChange: v => up("logo", v)
  }), /*#__PURE__*/React.createElement("div", {
    className: "sheet-sec"
  }, "Colours"), /*#__PURE__*/React.createElement(SwatchGrid, {
    brand: d.brand,
    accent: d.accent,
    onPick: p => commit({
      ...d,
      brand: p.brand,
      accent: p.accent
    })
  }), /*#__PURE__*/React.createElement("div", {
    className: "su-custom"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Primary"
  }, /*#__PURE__*/React.createElement("input", {
    type: "color",
    className: "su-color",
    value: d.brand,
    onChange: e => up("brand", e.target.value)
  })), /*#__PURE__*/React.createElement(Field, {
    label: "Accent"
  }, /*#__PURE__*/React.createElement("input", {
    type: "color",
    className: "su-color",
    value: d.accent,
    onChange: e => up("accent", e.target.value)
  }))), /*#__PURE__*/React.createElement("div", {
    className: "sheet-sec"
  }, "Ethos prologue"), /*#__PURE__*/React.createElement(EthosField, {
    value: d.ethosMode,
    onChange: v => up("ethosMode", v)
  })), /*#__PURE__*/React.createElement("div", {
    className: "sheet-foot"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "su-btn primary",
    onClick: onClose
  }, "Done"))));
}
window.SetupSheet = SetupSheet;

/* ---------------- demo ribbon ---------------- */
function DemoRibbon() {
  const ctx = useCtx();
  const [hidden, setHidden] = React.useState(() => {
    try {
      return localStorage.getItem("pbpro-ribbon-hidden") === "1";
    } catch (e) {
      return false;
    }
  });
  if (hidden || ctx.content.meta.setupDone) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "demo-ribbon no-print",
    role: "note"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dr-dot",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("span", {
    className: "dr-txt"
  }, /*#__PURE__*/React.createElement("b", null, "Demo content."), " You\u2019re viewing the St Anne\u2019s Catholic Primary example \u2014 this framework re-brands for any school."), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "dr-cta",
    onClick: ctx.openSetup
  }, "Set up your school ", /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 13
  })), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "dr-x",
    "aria-label": "Dismiss",
    onClick: () => {
      setHidden(true);
      try {
        localStorage.setItem("pbpro-ribbon-hidden", "1");
      } catch (e) {}
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "close",
    size: 14
  })));
}
window.DemoRibbon = DemoRibbon;

/* ---------------- new-strategy template ---------------- */
window.newStrategyTemplate = phase => ({
  id: "custom-" + Date.now().toString(36),
  title: "New strategy \u2014 click to rename",
  phase,
  icon: "steps",
  custom: true,
  summary: "A one-line summary of when and why you use it.",
  purpose: "Why this strategy matters at your school \u2014 click to edit.",
  useWhen: [],
  steps: [],
  routines: [],
  excellent: [],
  errors: [],
  inclusion: [],
  research: [],
  reviewed: new Date().toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric"
  })
});
})();