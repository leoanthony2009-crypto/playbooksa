# Teaching & Learning Playbook — St Anne's Catholic Primary School

Version 3.0 · November 2026

A static, no-login site. Deploy the whole folder as-is (Netlify, GitHub Pages or any static host).

| File / folder | Purpose |
|---|---|
| `index.html` | Page shell, boot diagnostic, hidden Netlify form definitions |
| `content.js` | **All educational content** (`window.PB`) — edit here or export from the app |
| `components.js` | Icons, research graphics, dialogue prompts, tools, media, shared components, views, strategy detail, access gate |
| `app.js` | App shell: context, hash router, search, edit/persist, page titles, mount |
| `pro.js` | White-label engine: colour engine, school profile, photo slots, setup wizard, settings sheet |
| `edits.js` | Device edits: saves only the fields changed in Edit mode and applies them over the published content on every load; converts an older full saved copy once, keeping it as a backup; the notice and review panel |
| `content-history.js` | Generated. Short hashes of content published earlier in this release, so a device can tell an out-of-date saved copy from a real edit. Regenerate with `node tools/build-history.js` whenever `content.js` is published with a change |
| `coaching.js` | Instructional Coaching with the playbook: the `#/coaching` page and the two-sided A5 coaching card for each strategy (before, during and after the visit; `#/coaching/visit/:id`, all of them at `#/coaching/cards`), opened from the "Before the journey begins" section of the home page. Text lives in `content.js` under `coaching` (the card's wording under `coaching.card`) |
| `classroom.js` | What's happening in my class?: `#/classroom` lists nine classroom situations; `#/classroom/:id` shows one, with possible causes, the playbook strategies to try, the preconditions to check, a section for TAs, signs it is working and the research behind it. Opened from the "Before the journey begins" section of the home page. Text lives in `content.js` under `classroom` |
| `writing.js` | Improving Writing: `#/writing`, three closed accordions: Planning for writing (the school's English unit guidance: this half term's classic texts, the eight-stage unit structure and lesson starters), Improving writing (what the research says, with sources) and Coaching writing (the coaching cycle with writing as the focus). Opened from the "Before the journey begins" section of the home page. Text lives in `content.js` under `writing`; change the half term's texts there each term |
| `flipbook/` | Playbook flipbook (December 2026): the playbook as a 20-page page-turning book. `pages.html` holds the pages (change the wording here), `flipbook.css` their styles (every class starts `fl-`), `flipbook.js` builds the book, and `index.html` is the shareable page at `/flipbook/`, which opens without the access gate. Inside the playbook it is the `#/flipbook` page (`FlipbookView` in `components.js`), in the menu and on the home page, and loads its files only when opened. The engine is StPageFlip 2.0.7 (`vendor/page-flip.js`, MIT licence). Photos are `photos/flipbook-*` (AI-generated illustrations, as the back cover says). After changing the pages, rebuild the PDF with `python3 tools/buildflipbook.py` |
| `downloads/` | The printable coaching pack and the 15 coaching cards (PDFs), linked from `#/coaching`, and `playbook-flipbook.pdf` (A5, about 1.5 MB, for email), linked from `#/flipbook` and `/flipbook/`. Rebuild `coaching-cards.pdf` after changing a strategy's points or errors or the card wording: open `#/coaching/cards` and print to PDF at A5, or run `python3 tools/printpdf.py . OUTDIR` and copy `OUTDIR/coaching-cards.pdf` here. Rebuild `coaching-with-the-playbook.pdf` with `python3 tools/buildpack.py` |
| `pack/` | Source of the coaching pack PDF: `coaching-pack.html` (ten A4 pages) and `pack.css`. Change the pack here, not in the PDF; keep it in step with `content.js` → `coaching` |
| `docs/` | Editorial notes not shown on the site (`coaching-editorial-checks.md`, `classroom-editorial-checks.md` and `writing-editorial-checks.md`: what must be verified before those pages are promoted) |
| `styles.css` | Design system, components, print stylesheets |
| `vendor/` | React 18 + ReactDOM (pinned, self-hosted), GSAP, and StPageFlip 2.0.7 for the flipbook |
| `fonts/` | Fraunces + Public Sans (woff2, self-hosted) |
| `photos/` | Classroom photography referenced from `content.js`. Each `.jpg` has two WebP copies, `name.webp` (full size) and `name-800.webp` (phones), which the site shows instead; the JPEGs stay for link previews. After adding or replacing a photo, make both copies (for example with Pillow: quality 78, and 800px wide for the phone copy) |
| `sw.js` | Offline support. After one visit the playbook opens without a connection. Pages, scripts and content come from the network first and from the saved copy only when the network fails; photos, fonts and PDFs are saved the first time they are shown. Change `VERSION` in it to clear every saved copy |
| `icons/` | School crest (favicon, app icon, logo fallback) |
| `manifest.webmanifest` | Installable web-app metadata |
| `_headers` | Netlify security headers (CSP etc.) — regenerate the inline-script hash if the boot script in `index.html` changes |

Routes: `#/` home · `#/foundations` · `#/research` · `#/ethos` · `#/plan` · `#/print` · `#/strategy/:id` · `#/card/:id` · `#/cards/:phase` · `#/coaching` · `#/coaching/visit/:id` · `#/coaching/cards` · `#/classroom` · `#/classroom/:id` · `#/writing` · `#/flipbook` · `#/enquiry` (open without the access gate)

Netlify Forms used: `playbook-access`, `playbook-review`, `playbook-enquiry` (definitions in `index.html`).

## Publishing a content change

1. Edit `content.js` (or use "Edit this playbook" in the site footer and export the file).
2. Run `node tools/build-history.js`. This refreshes `content-history.js`.
3. Run the checks below, then commit both files.

Devices that hold their own edits keep those fields and receive everything else.

## Browser storage keys

| Key | Holds |
|---|---|
| `pbpro-access-v1` | A flag and a time, recording that the visitor has passed the access gate. Name and email are sent to the Netlify form and are not kept in the browser. It is a lead-capture gate, not authentication |
| `pbpro-tried-v1` | Strategies marked as tried |
| `pbpro-notes-v1` | Reflection notes per strategy |
| `pbpro-plan-v1` | Action plan fields |
| `pbpro-edits-v1` | Fields changed on this device in Edit mode, each marked `edit` or `carried` (carried over from an older saved copy and not yet confirmed) |
| `pbpro-theme-v1` | The Appearance choice in the menu, `light` or `dark`. Not set means "Match device" |
| `pbpro-content-v1` | Only on devices that edited before November 2026: the old full saved copy. No longer read as content. Kept untouched as a backup until the user deletes it from the review panel |

"Clear my notes and details" in the footer removes the first four. "Reset" in the device-edits notice empties `pbpro-edits-v1`.

## Checks

```
cd tools && npm install        # once: installs axe-core for the accessibility checks
python3 tools/functional.py    # needs Python 3 with Playwright (pip install playwright && playwright install chromium)
```

322 checks: the access gate, every route, cards, plan, print, coaching, the published security headers, device-edit conversion and review, search, accessibility (axe-core, WCAG 2.0 to 2.2 A and AA, on every route at 390 and 1280px), privacy on shared devices, first-load weight, the phone layout (positions on all 15 strategies, 44px targets, folded sections, print), that the desktop layout is unchanged, that the text of all 15 strategies matches the baseline branch, and the November review fixes (a failed save is reported, two tabs stay in step, School setup opens, tablet layout, no on-screen text below 12.5px), and the later fixes (lists with ids tracked item by item, hidden strategies not shown by address, photographs reduced before saving), and the coaching page rebuild (four diagrams, ECT terminology, the no-opportunity follow-up status, the research disclosure opening for print, no sideways scrolling at 320, 375 and 768px), the menu, dark mode (accessibility on the main pages in dark), offline use and the WebP photos, and "What's happening in my class?" (every cause links to playbook strategies, every research sentence cites a listed source, older saved content still gets the section, phone widths), and the flipbook (the book on `#/flipbook` at 390 and 1280px, the shareable `/flipbook/` page, and the PDF under 3 MB). Results are written to `tools/out/`.
