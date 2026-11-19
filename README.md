# Teaching & Learning Playbook — St Anne's Catholic Primary School

Version 3.0 · November 2026

A static, no-login site. Deploy the whole folder as-is (Netlify, GitHub Pages or any static host).

| File / folder | Purpose |
|---|---|
| `index.html` | Page shell, boot diagnostic, hidden Netlify form definitions |
| `content.js` | **All educational content** (`window.PB`) — edit here or export from the app |
| `components.js` | Icons, research graphics, dialogue prompts, tools, media, shared components, views, strategy detail, access gate |
| `app.js` | App shell: context, hash router, search, edit/persist, mount |
| `pro.js` | White-label engine: colour engine, school profile, photo slots, setup wizard, settings sheet |
| `coaching.js` | Instructional Coaching with the playbook: the `#/coaching` page, the per-strategy visit and conversation sheet, opened from the "Before the journey begins" section of the home page. Text lives in `content.js` under `coaching` |
| `downloads/` | The printable coaching pack (PDF), linked from `#/coaching` |
| `styles.css` | Design system, components, print stylesheets |
| `vendor/` | React 18 + ReactDOM (pinned, self-hosted) |
| `fonts/` | Fraunces + Public Sans (woff2, self-hosted) |
| `photos/` | Classroom photography referenced from `content.js` |
| `icons/` | School crest (favicon, app icon, logo fallback) |
| `manifest.webmanifest` | Installable web-app metadata |
| `_headers` | Netlify security headers (CSP etc.) — regenerate the inline-script hash if the boot script in `index.html` changes |

Routes: `#/` home · `#/foundations` · `#/research` · `#/ethos` · `#/plan` · `#/print` · `#/strategy/:id` · `#/card/:id` · `#/cards/:phase` · `#/coaching` · `#/coaching/visit/:id`

Netlify Forms used: `playbook-access`, `playbook-review` (definitions in `index.html`).

## Browser storage keys

| Key | Holds |
|---|---|
| `pbpro-access-v1` | Access-gate record (name, email, school, role, time). Any value unlocks the gate — it is a lead-capture gate, not authentication |
| `pbpro-tried-v1` | Strategies marked as tried |
| `pbpro-notes-v1` | Reflection notes per strategy |
| `pbpro-plan-v1` | Action plan fields |
| `pbpro-content-v1` | Edited content (only used when its `meta.version` matches the shipped `content.js`) |

## Checks

`tools/` in the working repo holds the Playwright regression suite (78 checks), screenshot and print-PDF scripts used for release validation.
