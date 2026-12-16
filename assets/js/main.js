/* =========================================================
   main.js: shared by every page. Load this BEFORE page scripts.
   ========================================================= */

/* =========================================================
   Translations (English / Bahasa Indonesia)
   Use {name} placeholders for values filled in at runtime.
   ========================================================= */

const I18N = {
  en: {
    locale: "en-GB",
    months: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    language: "Language",
    toDark: "Switch to dark mode",
    toLight: "Switch to light mode",
    portalName: "Academic portal",
    fullName: "Full Name",
    role: "Academic Administrator",
    profile: "Profile",
    profilePhoto: "Profile photo",
    logout: "Log out",
    searchMenu: "Search menu",
    searchMenuLabel: "Search menu",
    mainNav: "Main navigation",
    noMenu: "No menu matches “{q}”.",
    dashboard: "Dashboard",
    reference: "Reference",
    link: "Links",
    collapseSidebar: "Hide menu",
    expandSidebar: "Show menu",
    period: "Odd Semester 2026/2027",
    notifications: "Notifications",
    notificationsUnread: "Notifications, {n} unread",
    markAllRead: "Mark all as read",
  },

  id: {
    locale: "id-ID",
    months: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "Mei",
      "Jun",
      "Jul",
      "Agu",
      "Sep",
      "Okt",
      "Nov",
      "Des",
    ],
    language: "Bahasa",
    toDark: "Ganti ke mode gelap",
    toLight: "Ganti ke mode terang",
    portalName: "Portal akademik",
    fullName: "Nama Lengkap",
    role: "Administrator Akademik",
    profile: "Profil",
    profilePhoto: "Foto profil",
    logout: "Keluar",
    searchMenu: "Cari menu",
    searchMenuLabel: "Cari menu",
    mainNav: "Navigasi utama",
    noMenu: "Tidak ada menu yang cocok dengan “{q}”.",
    dashboard: "Dasbor",
    reference: "Referensi",
    link: "Tautan",
    collapseSidebar: "Sembunyikan menu",
    expandSidebar: "Tampilkan menu",
    period: "Semester Ganjil 2026/2027",
    notifications: "Notifikasi",
    notificationsUnread: "Notifikasi, {n} belum dibaca",
    markAllRead: "Tandai semua dibaca",
  },
};

if (typeof LmsStorage !== "undefined") {
  LmsStorage.migrateLegacyProfileStorage();
}
/** Default `id` when unset — matches `index.html` and `landing.js`. */
const readLang = () =>
  typeof LmsStorage !== "undefined"
    ? LmsStorage.readLang()
    : (() => {
        const saved = localStorage.getItem("lms-lang");
        return saved === "en" || saved === "id" ? saved : "id";
      })();
let lang = readLang();

const themeKey = () =>
  typeof LmsStorage !== "undefined" ? LmsStorage.KEYS.theme : "lms-theme";

/** Translate a key, filling {placeholders}. */
function t(key, vars = {}) {
  const s = I18N[lang][key] ?? I18N.en[key] ?? key;
  return typeof s === "string"
    ? s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "")
    : s;
}
/** Pick the current language from a bilingual value ({en, id}); plain strings pass through. */
const L = (v) => (v && typeof v === "object" ? (v[lang] ?? v.en) : v);

/* =========================================================
       Shared data. Replace these with calls to your backend.
       ========================================================= */

const PROGRAMS = [
  {
    id: "bintara",
    name: "Ilmu Kepolisian (Bintara)",
    short: "Bintara",
    color: "var(--p-bintara)",
    students: 148,
  },
  {
    id: "s1",
    name: "S1 Ilmu Kepolisian",
    short: "S1-IK",
    color: "var(--p-s1)",
    students: 186,
  },
  {
    id: "s2",
    name: "S2 Ilmu Kepolisian",
    short: "S2-IK",
    color: "var(--p-s2)",
    students: 64,
  },
  {
    id: "s3",
    name: "S3 Ilmu Kepolisian",
    short: "S3-IK",
    color: "var(--p-s3)",
    students: 14,
  },
];

const MENU = [
  {
    icon: "i-admin",
    label: { en: "Administration", id: "Administrasi" },
    items: [
      { en: "Users", id: "Pengguna" },
      { en: "Roles & access", id: "Peran & akses" },
      { en: "Academic calendar", id: "Kalender akademik" },
      { en: "Classrooms", id: "Ruang kelas" },
    ],
  },
  {
    icon: "i-master",
    label: { en: "Master data", id: "Data master" },
    items: [
      { en: "Programs", id: "Program studi" },
      { en: "Courses", id: "Mata kuliah" },
      { en: "Lecturers", id: "Dosen" },
      { en: "Students", id: "Mahasiswa" },
      { en: "Curriculum", id: "Kurikulum" },
    ],
  },
  {
    icon: "i-grade",
    label: { en: "Assessment", id: "Penilaian" },
    items: [
      { en: "Grade input", id: "Input nilai" },
      { en: "Grade recap", id: "Rekap nilai" },
      { en: "Exam schedule", id: "Jadwal ujian" },
      { en: "Transcripts", id: "Transkrip" },
    ],
  },
  {
    icon: "i-report",
    label: { en: "Reports", id: "Laporan" },
    items: [
      { en: "Attendance report", id: "Laporan kehadiran" },
      { en: "Grade report", id: "Laporan nilai" },
      { en: "Lecturer activity", id: "Aktivitas dosen" },
      { en: "Student progress", id: "Perkembangan mahasiswa" },
    ],
  },
  {
    icon: "i-archive",
    label: { en: "Archive", id: "Arsip" },
    items: [
      { en: "Past semesters", id: "Semester lalu" },
      { en: "Documents", id: "Dokumen" },
      { en: "Graduates", id: "Lulusan" },
    ],
  },
];

let notifications = [
  {
    text: {
      en: "4 courses in S1-IK still have no midterm grades.",
      id: "4 mata kuliah S1-IK belum memiliki nilai UTS.",
    },
    time: { en: "2 hours ago", id: "2 jam lalu" },
    unread: true,
  },
  {
    text: {
      en: "Dimas Saputra dropped below 70% attendance.",
      id: "Kehadiran Dimas Saputra turun di bawah 70%.",
    },
    time: { en: "Yesterday", id: "Kemarin" },
    unread: true,
  },
  {
    text: {
      en: "The exam schedule draft needs your approval.",
      id: "Draf jadwal ujian menunggu persetujuan Anda.",
    },
    time: { en: "Yesterday", id: "Kemarin" },
    unread: true,
  },
  {
    text: {
      en: "R. 305 is booked for Seminar Disertasi.",
      id: "R. 305 sudah dipesan untuk Seminar Disertasi.",
    },
    time: { en: "2 days ago", id: "2 hari lalu" },
    unread: false,
  },
];

/* =========================================================
       Helpers
       ========================================================= */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const program = (id) => PROGRAMS.find((p) => p.id === id);
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const toMinutes = (hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};
const fromMinutes = (min) =>
  `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
const nowMinutes = () => {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
};
const avg = (arr) =>
  arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;
const month = (i) => t("months")[i];
const num1 = (v) =>
  lang === "id" ? v.toFixed(1).replace(".", ",") : v.toFixed(1);
const pct = (v) => num1(v) + "%";
const fmtDate = (iso) =>
  new Date(iso + "T00:00").toLocaleDateString(t("locale"), {
    day: "numeric",
    month: "short",
  });
const now = new Date();

function toast(message, action) {
  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = `<span>${esc(message)}</span>`;
  if (action) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = action.label;
    btn.addEventListener("click", () => {
      action.run();
      el.remove();
    });
    el.appendChild(btn);
  }
  $("#toasts").appendChild(el);
  setTimeout(() => el.remove(), 5000);
}

function downloadCsv(filename, rows) {
  const csv = rows
    .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
    .join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  const a = Object.assign(document.createElement("a"), {
    href: url,
    download: filename,
  });
  a.click();
  URL.revokeObjectURL(url);
}

/* =========================================================
       Static text (data-i18n attributes in index.html)
       ========================================================= */

function applyStaticText() {
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  $$("[data-i18n-attr]").forEach((el) => {
    el.dataset.i18nAttr.split(";").forEach((pair) => {
      const [attr, key] = pair.split(":");
      el.setAttribute(attr, t(key));
    });
  });
  $$(".lang-btn").forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.lang === lang)),
  );
  syncPanelButton();
  syncThemeButton();
}

/* =========================================================
       Side panel: hide/show, accordion menus, menu search
       ========================================================= */

const layout = $(".layout");
const panelButton = $(".panel-btn");
const menuSearch = $("#menuSearch");
const nav = $("#nav");
const smallScreen = window.matchMedia("(max-width: 720px)");

if (layout && panelButton && smallScreen.matches) {
  layout.classList.add("rail-hidden");
}

function syncPanelButton() {
  if (!layout || !panelButton) return;
  const key = layout.classList.contains("rail-hidden")
    ? "expandSidebar"
    : "collapseSidebar";
  panelButton.setAttribute("aria-label", t(key));
  panelButton.setAttribute("title", t(key));
  panelButton.setAttribute(
    "aria-expanded",
    String(!layout.classList.contains("rail-hidden")),
  );
}

if (layout && panelButton) {
  panelButton.addEventListener("click", () => {
    layout.classList.toggle("rail-hidden");
    syncPanelButton();
  });

  // On phones, tapping outside the open menu closes it.
  document.addEventListener("click", (e) => {
    if (
      smallScreen.matches &&
      !layout.classList.contains("rail-hidden") &&
      !e.target.closest(".rail, .panel-btn")
    ) {
      layout.classList.add("rail-hidden");
      syncPanelButton();
    }
  });
}

function renderMenu() {
  const navGroups = $("#navGroups");
  if (!navGroups) return;
  const openBefore = $$(".nav-group.open").map((g) => g.dataset.index);
  navGroups.innerHTML = MENU.map(
    (g, i) => `
        <div class="nav-group" data-index="${i}" data-label="${esc(L(g.label))}">
          <button type="button" class="nav-link nav-toggle" aria-expanded="false" aria-controls="sub-${i}">
            <svg aria-hidden="true"><use href="${LmsIcons.href(g.icon)}"/></svg>
            <span>${esc(L(g.label))}</span><svg class="chev" aria-hidden="true"><use href="${LmsIcons.href("i-chevron")}"/></svg>
          </button>
          <div class="subnav" id="sub-${i}"><div>
            ${g.items.map((item) => `<a href="#" data-item="${esc(L(item))}" tabindex="-1">${esc(L(item))}</a>`).join("")}
          </div></div>
        </div>`,
  ).join("");
  $$(".nav-group").forEach((group) => {
    $(".nav-toggle", group).addEventListener("click", () =>
      setGroupOpen(group, !group.classList.contains("open")),
    );
    if (openBefore.includes(group.dataset.index)) setGroupOpen(group, true);
  });
  if (menuSearch?.value) filterMenu();
}

function setGroupOpen(group, open) {
  group.classList.toggle("open", open);
  $(".nav-toggle", group).setAttribute("aria-expanded", String(open));
  $$(".subnav a", group).forEach((a) => (a.tabIndex = open ? 0 : -1));
}

if (nav) {
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) e.preventDefault();
  });
}

function filterMenu() {
  if (!menuSearch) return;
  const q = menuSearch.value.trim().toLowerCase();
  let anyVisible = false;

  $$(".nav-group").forEach((group) => {
    const groupMatch = group.dataset.label.toLowerCase().includes(q);
    let childMatch = false;
    $$(".subnav a", group).forEach((a) => {
      const text = a.dataset.item;
      const i = text.toLowerCase().indexOf(q);
      a.hidden = !(!q || groupMatch || i >= 0);
      if (q && i >= 0) {
        childMatch = true;
        a.innerHTML = `${esc(text.slice(0, i))}<mark>${esc(text.slice(i, i + q.length))}</mark>${esc(text.slice(i + q.length))}`;
      } else {
        a.textContent = text;
      }
    });
    const show = !q || groupMatch || childMatch;
    group.hidden = !show;
    if (show) anyVisible = true;
    setGroupOpen(group, Boolean(q) && childMatch);
  });

  $$(".nav > .nav-link").forEach((link) => {
    const show = !q || link.textContent.toLowerCase().includes(q);
    link.hidden = !show;
    if (show) anyVisible = true;
  });

  const navEmpty = $("#navEmpty");
  if (navEmpty) {
    navEmpty.hidden = anyVisible;
    navEmpty.textContent = t("noMenu", { q: menuSearch.value });
  }
}

if (menuSearch) {
  menuSearch.addEventListener("input", filterMenu);
  menuSearch.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      menuSearch.value = "";
      filterMenu();
      menuSearch.blur();
    }
  });
}

document.addEventListener("keydown", (e) => {
  if (
    (e.metaKey || e.ctrlKey) &&
    e.key.toLowerCase() === "k" &&
    layout &&
    menuSearch
  ) {
    e.preventDefault();
    layout.classList.remove("rail-hidden");
    syncPanelButton();
    menuSearch.focus();
    menuSearch.select();
  }
});
const searchKbd = $(".search-kbd");
if (searchKbd && !/Mac|iPhone|iPad|iPod/.test(navigator.platform)) {
  searchKbd.textContent = "Ctrl K";
}

/* =========================================================
       Header: date, language, notifications
       ========================================================= */

$$(".lang-btn").forEach((btn) =>
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang)),
);

/* Theme (light / dark). Initial theme: theme-init.js in <head>. */
const themeBtn = $("#themeBtn");
const isDark = () => document.documentElement.dataset.theme === "dark";

function syncThemeButton() {
  if (!themeBtn) return;
  const label = t(isDark() ? "toLight" : "toDark");
  themeBtn.setAttribute("aria-label", label);
  themeBtn.setAttribute("title", label);
  themeBtn.setAttribute("aria-pressed", String(isDark()));
}

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.documentElement.dataset.theme = isDark() ? "light" : "dark";
    localStorage.setItem(themeKey(), document.documentElement.dataset.theme);
    syncThemeButton();
  });

  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (e) => {
      try {
        if (localStorage.getItem(themeKey())) return;
      } catch (err) {
        return;
      }
      document.documentElement.dataset.theme = e.matches ? "dark" : "light";
      syncThemeButton();
    });
}

function setLanguage(next) {
  if (next === lang) return;
  lang = next;
  localStorage.setItem("lms-lang", lang);
  renderAll();
}

function renderHeader() {
  const title = $("#todayTitle");
  const sub = $("#todaySub");
  if (title)
    title.textContent = now.toLocaleDateString(t("locale"), {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  if (sub) sub.textContent = t("period");
}

function renderNotifications() {
  const notifBadge = $("#notifBadge");
  const notifBtnEl = $("#notifBtn");
  const notifList = $("#notifList");
  if (!notifBadge || !notifBtnEl || !notifList) return;
  const unread = notifications.filter((n) => n.unread).length;
  notifBadge.textContent = unread || "";
  notifBtnEl.setAttribute(
    "aria-label",
    unread ? t("notificationsUnread", { n: unread }) : t("notifications"),
  );
  notifList.innerHTML = notifications
    .map(
      (n) => `
        <li class="${n.unread ? "unread" : ""}"><span class="dot"></span><div>${esc(L(n.text))}<time>${esc(L(n.time))}</time></div></li>`,
    )
    .join("");
}

const notifBtn = $("#notifBtn");
const notifPanel = $("#notifPanel");
function setNotifOpen(open) {
  if (!notifPanel || !notifBtn) return;
  notifPanel.hidden = !open;
  notifBtn.setAttribute("aria-expanded", String(open));
}
if (notifBtn && notifPanel) {
  notifBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setNotifOpen(notifPanel.hidden);
  });
  notifPanel.addEventListener("click", (e) => e.stopPropagation());
  document.addEventListener("click", () => setNotifOpen(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !notifPanel.hidden) {
      setNotifOpen(false);
      notifBtn.focus();
    }
  });
}
const markRead = $("#markRead");
if (markRead) {
  markRead.addEventListener("click", () => {
    notifications.forEach((n) => (n.unread = false));
    renderNotifications();
  });
}

if (typeof LmsAuth !== "undefined") {
  LmsAuth.bindLogout("[data-logout]");
}

/* =========================================================
       Boot
       ========================================================= */

// Each page script adds its own render function here.
const pageRenderers = [];

function renderAll() {
  applyStaticText();
  renderMenu();
  renderHeader();
  renderNotifications();
  pageRenderers.forEach((render) => render());
}

// Runs after all page scripts have loaded.
document.addEventListener("DOMContentLoaded", renderAll);
