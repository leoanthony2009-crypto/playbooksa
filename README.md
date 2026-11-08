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
| `tweaks.js` | Settings-panel UI helpers used by `pro.js` |
| `styles.css` | Design system, components, print stylesheets |
| `vendor/` | React 18 + ReactDOM (pinned, self-hosted) |
| `fonts/` | Fraunces + Public Sans (woff2, self-hosted) |
| `photos/` | Classroom photography referenced from `content.js` |
| `icons/` | School crest (favicon, app icon, logo fallback) |
| `manifest.webmanifest` | Installable web-app metadata |

Routes: `#/` home · `#/foundations` · `#/research` · `#/ethos` · `#/plan` · `#/print` · `#/strategy/:id` · `#/card/:id` · `#/cards/:phase`

Netlify Forms used: `playbook-access`, `playbook-review` (definitions in `index.html`).
