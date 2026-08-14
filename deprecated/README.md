# Deprecated / Archived

Files from the **previous website** (old Bootstrap 4 "Cabe" template era) that are
**no longer used** by the current bilingual SPA (`index.html`). They are kept here
for reference / history only — they are NOT linked from the live site.

## What's here

| Path | What it was |
|------|-------------|
| `about.html`, `works.html`, `blog.html`, `contact.html`, `404.html` | Old multi-page site pages |
| `20-09-2021.html` … `09-05-2022.html` | Old blog posts (2021–2022) |
| `php/` | Old server-side contact/subscriber forms (not usable on static GitHub Pages) |
| `scss/` | Old SCSS source of the Cabe template (compiled CSS lives in `/css/style.css`) |
| `vendor/` | Old third-party vendor assets (owl-carousel etc. — now bundled in `js/plugin.js` / `css/`) |
| `images/` | Images only used by the old pages/blog (duplicates and unused assets) |

## Notes

- The current site references assets at the repo root (`css/`, `js/`, `images/`, `hermes/`).
  These archived pages may not render standalone because their relative asset paths
  point to the repo root.
- To restore an old page, copy it back to the root (and its images) — do not rely on
  it working from inside this folder.
- `404.html` at the repo root is the NEW minimal 404 for the SPA (GitHub Pages serves
  it automatically); the old template 404 is the one archived here.
