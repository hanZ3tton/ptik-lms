/* Landing page. */

// Change this if your dashboard file is somewhere else.
const DASHBOARD_URL = "pages/lecturer/dashboard.html";

const TEXT = {
  en: {
    portal: "Academic portal",
    theme: "Switch theme",
    login: "Log in",
    navFeatures: "Features",
    eyebrow: "College of Police Science",
    heroTitle: "One portal for your academic life",
    heroText:
      "Timetables, attendance, announcements and grades for students, lecturers and administrators.",
    ctaDashboard: "Open dashboard",
    ctaFeatures: "See features",
    today: "Today's timetable",
    featuresTitle: "What you can do",
    programsTitle: "Programs",
    f1: "Timetable",
    f1D: "See which classes are running and what is next.",
    f2: "Attendance",
    f2D: "Track attendance against the 75% minimum.",
    f3: "Announcements",
    f3D: "The latest academic news in one place.",
    f4: "Deadlines",
    f4D: "A list of academic tasks still to finish.",
    p1: "Bintara",
    p1D: "Police Science (Bintara)",
    p2: "S1-IK",
    p2D: "Bachelor of Police Science",
    p3: "S2-IK",
    p3D: "Master of Police Science",
    p4: "S3-IK",
    p4D: "Doctorate in Police Science",
    footer: "Frontend template, not an official site.",
  },
  id: {
    portal: "Portal akademik",
    theme: "Ganti tema",
    login: "Masuk",
    navFeatures: "Fitur",
    eyebrow: "Perguruan Tinggi Ilmu Kepolisian",
    heroTitle: "Satu portal untuk kegiatan akademik Anda",
    heroText:
      "Jadwal, kehadiran, pengumuman, dan nilai untuk mahasiswa, dosen, dan administrator.",
    ctaDashboard: "Buka dashboard",
    ctaFeatures: "Lihat fitur",
    today: "Jadwal hari ini",
    featuresTitle: "Yang bisa dilakukan",
    programsTitle: "Program studi",
    f1: "Jadwal kuliah",
    f1D: "Lihat kelas yang sedang berlangsung dan berikutnya.",
    f2: "Kehadiran",
    f2D: "Pantau persentase kehadiran dan batas minimum 75%.",
    f3: "Pengumuman",
    f3D: "Informasi akademik terbaru di satu tempat.",
    f4: "Tenggat",
    f4D: "Daftar tugas akademik yang perlu diselesaikan.",
    p1: "Bintara",
    p1D: "Ilmu Kepolisian (Bintara)",
    p2: "S1-IK",
    p2D: "S1 Ilmu Kepolisian",
    p3: "S2-IK",
    p3D: "S2 Ilmu Kepolisian",
    p4: "S3-IK",
    p4D: "S3 Ilmu Kepolisian",
    footer: "Template frontend, bukan situs resmi.",
  },
};

let lang = localStorage.getItem("lms-lang") === "en" ? "en" : "id";

const $$ = (sel) => document.querySelectorAll(sel);

function render() {
  const t = TEXT[lang];
  document.documentElement.lang = lang;
  localStorage.setItem("lms-lang", lang); // the dashboard reads the same key
  $$("[data-i18n]").forEach((el) => (el.textContent = t[el.dataset.i18n]));
  $$("[data-i18n-label]").forEach((el) =>
    el.setAttribute("aria-label", t[el.dataset.i18nLabel]),
  );
  $$("[data-lang]").forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.lang === lang)),
  );
}

$$("[data-lang]").forEach((btn) =>
  btn.addEventListener("click", () => {
    lang = btn.dataset.lang;
    render();
  }),
);

document.querySelector("#themeBtn").addEventListener("click", () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("lms-theme", root.dataset.theme);
});

$$("[data-dashboard]").forEach((a) => (a.href = DASHBOARD_URL));

render();
