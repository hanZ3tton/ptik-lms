# STIK-PTIK Academic Portal

A frontend template for a Learning Management System (LMS), built with HTML, CSS, and vanilla JavaScript. No framework, no build step, and no backend.

## Features

- **Public landing** (`index.html`) with links to the lecturer dashboard
- **Lecturer dashboard**: timetable, key figures, attendance chart, announcements, deadlines, notifications
- **Lecturer profile** (standalone layout; shared design tokens + dedicated page CSS/JS)
- **Two languages**: English and Bahasa Indonesia
- **Light and dark mode**, following the system setting until the user chooses a theme
- **Collapsible sidebar** with menu search (`Ctrl K` / `⌘K`)

## Tech stack

- HTML5, CSS3, vanilla JavaScript
- [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) (Google Fonts)

## Project structure

```text
stik-lms/
├── .gitignore
├── index.html
├── README.md
├── pages/
│   └── lecturer/
│       ├── dashboard.html
│       └── profile.html
└── assets/
    ├── icons/
    │   └── sprite.svg                 # Shared SVG symbol sprite
    ├── images/
    │   └── logo.svg
    ├── css/
    │   ├── base.css
    │   ├── layout.css
    │   ├── components.css
    │   └── pages/
    │       ├── public/landing.css
    │       └── lecturer/
    │           ├── dashboard.css
    │           └── profile.css
    └── js/
        ├── core/
        │   ├── lms-storage.js         # lms-* keys + legacy migration
        │   ├── theme-init.js          # Pre-paint theme
        │   ├── asset-paths.js         # LmsPaths.logo(), iconsSprite()
        │   ├── icons.js               # LmsIcons.href("i-home")
        │   └── lms-auth.js            # Template logout (data-logout)
        ├── main.js
        └── pages/
            ├── public/landing.js
            └── lecturer/
                ├── dashboard.js
                └── profile.js
```

### CSS layering

**Dashboard:** `base` → `layout` → `components` → `pages/lecturer/dashboard.css`

**Profile:** `base` → `layout` → `components` → `pages/lecturer/profile.css`

**Landing:** `base` → `layout` → `components` → `pages/public/landing.css`

### JavaScript layering

| Layer | File | Role |
|--------|------|------|
| Core | `lms-storage.js` | Storage keys, migration, `readLang()` |
| Core | `theme-init.js` | `data-theme` before first paint |
| Core | `asset-paths.js` | Resolve paths from `data-assets-root` |
| Core | `icons.js` | External sprite URLs for `<use>` |
| Core | `lms-auth.js` | Log out → landing (`data-logout`) |
| App | `main.js` | Dashboard shell, i18n, theme, notifications |
| Page | `pages/.../*.js` | Page data and UI |

### Script load order

**`<head>`** (all pages with theming):

```html
<script src="…/core/lms-storage.js"></script>
<script src="…/core/theme-init.js"></script>
```

**`<head>`** (dashboard + profile — icons for JS-rendered markup):

```html
<script src="…/core/asset-paths.js"></script>
<script src="…/core/icons.js"></script>
```

**`<body>`** — dashboard:

```html
<script src="…/core/lms-auth.js"></script>
<script src="…/main.js"></script>
<script src="…/pages/lecturer/dashboard.js"></script>
```

**`<body>`** — profile:

```html
<script src="…/core/lms-auth.js"></script>
<script src="…/pages/lecturer/profile.js"></script>
```

**`<body>`** — landing: `pages/public/landing.js` only (after head storage + theme-init).

Set on `<html>`:

- `data-assets-root` — `assets` or `../../assets`
- `data-icons-sprite` — optional override for sprite path
- `data-logout-href` — landing URL for lecturer app pages (`../../index.html`)

## Getting started

Use a **local static server** so external SVG sprites load correctly:

```bash
npx --yes serve .
```

- Landing: `/index.html`
- Dashboard: `/pages/lecturer/dashboard.html`
- Profile: `/pages/lecturer/profile.html`

Opening HTML via `file://` may break external sprite references.

## Icons

All UI icons live in `assets/icons/sprite.svg`. HTML uses:

`href="../../assets/icons/sprite.svg#i-home"`

JavaScript uses `LmsIcons.href("i-home")` (requires `icons.js`).

## Auth flow (template)

- **Landing “Log in” / CTA** → `pages/lecturer/dashboard.html`
- **Log out** (`data-logout` on dashboard rail and profile sidebar) → `index.html` via `LmsAuth` (no server session; demo only)

## Browser storage (`lms-*`)

| Key | Purpose |
|-----|---------|
| `lms-lang` | `en` or `id` (default **`id`** when unset) |
| `lms-theme` | `light` or `dark`; empty = follow system until user toggles |
| `lms-profile` | Profile form fields (JSON) |
| `lms-notif` | Profile notification prefs (JSON) |

Legacy `stik-*` keys migrate once via `lms-storage.js`.

## Template notes

- Sample data lives in page JavaScript files.
- Dashboard edits reset on reload except language and theme.
- Many nav links are placeholders.
- Replace `assets/images/logo.svg` with your institutional mark as needed.