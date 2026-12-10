# STIK-PTIK Academic Portal

A frontend-only Learning Management System (LMS) dashboard built with plain HTML, CSS and JavaScript. No framework, no build step and no backend.

## Features

- **Today's timetable** with a live "now" marker and a filter by program
- **Key figures**: active students, classes today, monthly attendance and students below the minimum
- **Attendance chart** by last 6 months, semester or custom range, with a table view and CSV export
- **Students to follow up**: sortable list of students under 75% attendance, with a reminder button (simulated)
- **Announcements**: create and publish, with undo
- **Deadlines** checklist with due and overdue labels
- **Notifications** panel
- **Two languages**: English and Bahasa Indonesia
- **Light and dark mode**, following the system setting by default
- **Collapsible sidebar** with menu search (`Ctrl K` / `⌘K`)

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) from Google Fonts

## Project Structure

```text
stik-lms/
├── assets/
│   ├── css/
│   │   ├── base.css
│   │   ├── layout.css
│   │   ├── components.css
│   │   └── pages/lecturer/dashboard.css
│   ├── js/
│   │   ├── main.js                      # Shared by all pages
│   │   └── pages/lecturer/dashboard.js  # Dashboard only
│   └── logo.webp
├── pages/
│   └── lecturer/
│       └── dashboard.html
└── README.md
```

## Getting Started

1. Clone the repository.

   ```bash
   git clone https://github.com/<your-username>/stik-lms.git
   cd stik-lms
   ```

2. Start a local server (or use the Live Server extension in VS Code).

   ```bash
   python -m http.server 8000
   ```

3. Open <http://localhost:8000/pages/lecturer/dashboard.html>.

## Adding a New Page

Load `main.js` first, then the page's own script:

```html
<script src="../../assets/js/main.js"></script>
<script src="../../assets/js/pages/lecturer/your-page.js"></script>
```

In the page script, register a render function so it runs on load and when the language changes:

```js
pageRenderers.push(renderYourPage);
```

The new page needs the same sidebar and header markup as the dashboard.

## Current Limitations

- All data is sample data written in the JavaScript files.
- Changes such as new announcements and checked deadlines are lost on reload. Only the language and theme are saved.
- Sidebar links, Profile and Log out are placeholders.
