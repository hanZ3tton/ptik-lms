/* =========================================================
   profile.js: lecturer profile page (standalone, no main.js needed).
   Load ../../core/lms-storage.js before this file.
   ========================================================= */

if (typeof LmsStorage === "undefined") {
  throw new Error("profile.js requires lms-storage.js to load first.");
}
if (typeof LmsIcons === "undefined") {
  throw new Error("profile.js requires icons.js to load first.");
}

LmsStorage.migrateLegacyProfileStorage();

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const store = {
  get(k, d) {
    try {
      return localStorage.getItem(k) || d;
    } catch (e) {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch (e) {}
  },
};
const readJSON = (key, fallback) => {
  try {
    return { ...fallback, ...JSON.parse(store.get(key, "{}")) };
  } catch (e) {
    return fallback;
  }
};

/* ---------- Translations ---------- */

const I18N = {
  en: {
    pfTitle: "My profile",
    pfMenu: "Toggle menu",
    pfDash: "Dashboard",
    pfBack: "Back to dashboard",
    logout: "Log out",
    pfLanguage: "Language",
    pfTheme: "Switch light or dark mode",
    pfSections: "Profile sections",
    pfRole: "Role",
    role: "Academic Administrator",
    pfUnitV: "Academic Bureau",
    pfCardSub: "Academic portal",

    navHome: "Home",
    navPersonal: "Personal Information",
    navWork: "Work Information",
    navSecurity: "Security",
    navNotif: "Notifications",

    pfSince: "Member since",
    pfCopy: "Copy NIP",
    pfCopied: "NIP copied.",
    pfCv: "Generate CV",
    pfCvToast: "CV generation isn't connected yet.",
    pfChangePhoto: "Change photo",
    pfPhotoBig: "Choose an image under 2 MB.",
    pfPhotoOk: "Photo updated.",

    lBirth: "Birth information",
    lEmail: "Email",
    lUnit: "Unit",
    lGender: "Gender",
    lPhone: "Phone number",
    lPosition: "Position",
    lNip: "NIP",
    lStatus: "Status",
    lAccess: "Access",
    lJoined: "Joined",
    lPassword: "Password",
    lSessions: "Active sessions",
    lEnabled: "Enabled",
    male: "Male",
    female: "Female",
    active: "Active",
    allPrograms: "All programs",
    yearsOld: "{n} years old",
    enabledOf: "{n} of {m}",
    viewMore: "View more",

    pfPersonalSub: "Shown to students and lecturers on your profile.",
    fName: "Full name",
    fNameErr: "Enter your full name.",
    fEmailErr: "Enter a valid email address.",
    fBirthPlace: "Place of birth",
    fDob: "Date of birth",
    fAddress: "Address",
    fReset: "Reset",
    fSave: "Save changes",
    fSaved: "Profile saved.",

    pfWorkSub: "Managed by the HR office. Contact them to change it.",

    pfSecuritySub: "Change your password and review signed-in devices.",
    pCur: "Current password",
    pCurErr: "Enter your current password.",
    pNew: "New password",
    pNewErr: "Use at least 8 characters with letters and numbers.",
    pCfm: "Confirm new password",
    pCfmErr: "Passwords do not match.",
    pUpdate: "Update password",
    pUpdated: "Password updated.",
    strength1: "Weak",
    strength2: "Fair",
    strength3: "Good",
    strength4: "Strong",
    strengthLabel: "Strength: {s}",
    sessTitle: "Active sessions",
    sessThis: "This device",
    sessOut: "Sign out",
    sessOutToast: "Signed out of {d}.",
    sessNow: "Active now · Jakarta, ID",
    sessYesterday: "Yesterday, 19:42 · Bekasi, ID",
    sessWeek: "3 days ago · Jakarta, ID",
    undo: "Undo",

    pfNotifSub: "Choose what you want to be reminded about.",
    n1: "Announcements",
    n1d: "News from the academic office.",
    n2: "Class reminders",
    n2d: "30 minutes before a class.",
    n3: "Deadlines",
    n3d: "Tasks that are due soon or overdue.",
    n4: "Low attendance",
    n4d: "When students fall under the minimum.",
  },
  id: {
    pfTitle: "Profil saya",
    pfMenu: "Buka atau tutup menu",
    pfDash: "Dashboard",
    pfBack: "Kembali ke dashboard",
    logout: "Keluar",
    pfLanguage: "Bahasa",
    pfTheme: "Ganti mode terang atau gelap",
    pfSections: "Bagian profil",
    pfRole: "Peran",
    role: "Administrator Akademik",
    pfUnitV: "Biro Akademik",
    pfCardSub: "Portal akademik",

    navHome: "Beranda",
    navPersonal: "Data Pribadi",
    navWork: "Informasi Kepegawaian",
    navSecurity: "Keamanan",
    navNotif: "Notifikasi",

    pfSince: "Anggota sejak",
    pfCopy: "Salin NIP",
    pfCopied: "NIP disalin.",
    pfCv: "Buat CV",
    pfCvToast: "Fitur pembuatan CV belum terhubung.",
    pfChangePhoto: "Ganti foto",
    pfPhotoBig: "Pilih gambar di bawah 2 MB.",
    pfPhotoOk: "Foto diperbarui.",

    lBirth: "Tempat, tanggal lahir",
    lEmail: "Email",
    lUnit: "Unit kerja",
    lGender: "Jenis kelamin",
    lPhone: "Nomor telepon",
    lPosition: "Jabatan",
    lNip: "NIP",
    lStatus: "Status",
    lAccess: "Hak akses",
    lJoined: "Bergabung",
    lPassword: "Kata sandi",
    lSessions: "Sesi aktif",
    lEnabled: "Aktif",
    male: "Laki-laki",
    female: "Perempuan",
    active: "Aktif",
    allPrograms: "Semua program studi",
    yearsOld: "{n} tahun",
    enabledOf: "{n} dari {m}",
    viewMore: "Selengkapnya",

    pfPersonalSub: "Ditampilkan kepada mahasiswa dan dosen di profil Anda.",
    fName: "Nama lengkap",
    fNameErr: "Isi nama lengkap Anda.",
    fEmailErr: "Masukkan alamat email yang valid.",
    fBirthPlace: "Tempat lahir",
    fDob: "Tanggal lahir",
    fAddress: "Alamat",
    fReset: "Atur ulang",
    fSave: "Simpan perubahan",
    fSaved: "Profil disimpan.",

    pfWorkSub: "Dikelola bagian kepegawaian. Hubungi mereka untuk mengubahnya.",

    pfSecuritySub: "Ubah kata sandi dan tinjau perangkat yang sedang masuk.",
    pCur: "Kata sandi saat ini",
    pCurErr: "Isi kata sandi saat ini.",
    pNew: "Kata sandi baru",
    pNewErr: "Gunakan minimal 8 karakter berisi huruf dan angka.",
    pCfm: "Konfirmasi kata sandi baru",
    pCfmErr: "Kata sandi tidak cocok.",
    pUpdate: "Perbarui kata sandi",
    pUpdated: "Kata sandi diperbarui.",
    strength1: "Lemah",
    strength2: "Cukup",
    strength3: "Baik",
    strength4: "Kuat",
    strengthLabel: "Kekuatan: {s}",
    sessTitle: "Sesi aktif",
    sessThis: "Perangkat ini",
    sessOut: "Keluarkan",
    sessOutToast: "Sesi {d} dikeluarkan.",
    sessNow: "Aktif sekarang · Jakarta, ID",
    sessYesterday: "Kemarin, 19.42 · Bekasi, ID",
    sessWeek: "3 hari lalu · Jakarta, ID",
    undo: "Urungkan",

    pfNotifSub: "Pilih hal yang ingin Anda terima pengingatnya.",
    n1: "Pengumuman",
    n1d: "Kabar dari bagian akademik.",
    n2: "Pengingat kelas",
    n2d: "30 menit sebelum kelas dimulai.",
    n3: "Tenggat",
    n3d: "Tugas yang segera jatuh tempo atau terlambat.",
    n4: "Kehadiran rendah",
    n4d: "Saat mahasiswa berada di bawah batas minimum.",
  },
};

const { KEYS } = LmsStorage;
let lang = LmsStorage.readLang();
if (!I18N[lang]) lang = "id";

const t = (key, vars = {}) => {
  let s = I18N[lang][key] ?? I18N.en[key] ?? key;
  for (const k in vars) s = s.replaceAll(`{${k}}`, vars[k]);
  return s;
};

/* ---------- Sample data (replace with your backend) ---------- */

const PROFILE_KEY = "lms-profile";
const PREFS_KEY = "lms-notif";
const NIP = "198507122010011003";
const NIP_FORMATTED = "19850712 201001 1 003";
const JOINED = "2010-01-04";

const DEFAULT_PROFILE = {
  name: "Dr. Rina Kartika",
  email: "rina.kartika@stik-ptik.ac.id",
  phone: "0812-3456-7890",
  birthPlace: "Bandung",
  dob: "1985-07-12",
  gender: "f",
  address: "Jl. Tirtayasa Raya No. 6, Kebayoran Baru, Jakarta Selatan",
};
let profile = readJSON(PROFILE_KEY, DEFAULT_PROFILE);

const prefs = readJSON(PREFS_KEY, {
  announcements: true,
  classes: true,
  deadlines: true,
  attendance: false,
});

let sessions = [
  { id: "s1", device: "Chrome · Windows", icon: "devices", when: "sessNow", current: true },
  { id: "s2", device: "Safari · iPhone", icon: "phone-device", when: "sessYesterday" },
  { id: "s3", device: "Firefox · macOS", icon: "devices", when: "sessWeek" },
];

let photo = null; // data URL of the chosen photo (kept for this visit only)

/* ---------- Helpers ---------- */

const locale = () => (lang === "id" ? "id-ID" : "en-GB");
const fmtDate = (iso) =>
  new Date(iso + "T00:00").toLocaleDateString(locale(), { day: "numeric", month: "long", year: "numeric" });

function ageOf(iso) {
  const born = new Date(iso + "T00:00");
  const now = new Date();
  let age = now.getFullYear() - born.getFullYear();
  const before =
    now.getMonth() < born.getMonth() ||
    (now.getMonth() === born.getMonth() && now.getDate() < born.getDate());
  return before ? age - 1 : age;
}

const icon = (name) =>
  `<svg class="pf-i" aria-hidden="true"><use href="${LmsIcons.href(name)}"/></svg>`;
const genderLabel = () => t(profile.gender === "m" ? "male" : "female");

let toastCount = 0;
function toast(message, action) {
  const el = document.createElement("div");
  el.className = "toast";
  const text = document.createElement("span");
  text.textContent = message;
  el.append(text);
  if (action) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = action.label;
    btn.addEventListener("click", () => {
      action.run();
      el.remove();
    });
    el.append(btn);
  }
  $("#toasts").append(el);
  setTimeout(() => el.remove(), 5000);
}

function setError(input, errEl, bad) {
  errEl.hidden = !bad;
  if (bad) input.setAttribute("aria-invalid", "true");
  else input.removeAttribute("aria-invalid");
  return !bad;
}

/* ---------- Rendering ---------- */

const item = (ic, label, value) => `
  <div class="pf-item">
    <span class="pf-ic">${icon(ic)}</span>
    <div><small>${esc(label)}</small><b>${esc(value)}</b></div>
  </div>`;

const card = (titleKey, tab, items) => `
  <section class="pf-card">
    <h2>${t(titleKey)}</h2>
    <div class="pf-box">
      <div class="pf-items">${items.join("")}</div>
      <div class="pf-more"><a href="#${tab}" data-tab="${tab}">${t("viewMore")} ${icon("next")}</a></div>
    </div>
  </section>`;

function renderHome() {
  const enabled = Object.values(prefs).filter(Boolean).length;
  $("#homeCards").innerHTML =
    card("navPersonal", "personal", [
      item("cake", t("lBirth"), `${profile.birthPlace}, ${fmtDate(profile.dob)} (${t("yearsOld", { n: ageOf(profile.dob) })})`),
      item("mail", t("lEmail"), profile.email),
      item("building", t("lUnit"), t("pfUnitV")),
      item("gender", t("lGender"), genderLabel()),
      item("phone", t("lPhone"), profile.phone || "–"),
      item("briefcase", t("lPosition"), t("role")),
    ]) +
    card("navWork", "work", [
      item("id", t("lNip"), NIP_FORMATTED),
      item("check", t("lStatus"), t("active")),
      item("key", t("lAccess"), t("allPrograms")),
      item("cal", t("lJoined"), fmtDate(JOINED)),
    ]) +
    card("navSecurity", "security", [
      item("lock", t("lPassword"), "••••••••"),
      item("devices", t("lSessions"), String(sessions.length)),
    ]) +
    card("navNotif", "prefs", [
      item("bell", t("lEnabled"), t("enabledOf", { n: enabled, m: 4 })),
    ]);
}

function renderIdentity() {
  $("#bName").textContent = profile.name;
  $("#cName").textContent = profile.name;
  $("#bNip").textContent = NIP_FORMATTED;
  $("#cNip").textContent = `NIP ${NIP_FORMATTED}`;
  $("#bSince").textContent = fmtDate(JOINED);
}

function renderAvatars() {
  $$("[data-avatar]").forEach((el) => {
    el.innerHTML = photo
      ? `<img alt="" src="${photo}">`
      : `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="${LmsIcons.href("i-user")}"/></svg>`;
  });
}

function renderWork() {
  const rows = [
    ["lNip", NIP_FORMATTED],
    ["lPosition", t("role")],
    ["lUnit", t("pfUnitV")],
    ["lAccess", t("allPrograms")],
    ["lJoined", fmtDate(JOINED)],
    ["lStatus", t("active")],
  ];
  $("#workInfo").innerHTML = rows
    .map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${esc(v)}</dd></div>`)
    .join("");
}

function renderSessions() {
  $("#sessionList").innerHTML = sessions
    .map(
      (s) => `
      <li>
        <span class="ic">${icon(s.icon)}</span>
        <span class="txt"><b>${esc(s.device)}</b><small>${esc(t(s.when))}</small></span>
        ${
          s.current
            ? `<span class="pf-now">${t("sessThis")}</span>`
            : `<button type="button" class="small-btn" data-id="${s.id}">${t("sessOut")}</button>`
        }
      </li>`,
    )
    .join("");
}

function renderStrength() {
  const level = strength($("#newPw").value);
  $("#pwMeter").dataset.level = level;
  $("#pwHint").textContent = level ? t("strengthLabel", { s: t("strength" + level) }) : "";
}

function renderAll() {
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  $$("[data-i18n-attr]").forEach((el) =>
    el.dataset.i18nAttr.split(";").forEach((pair) => {
      const [attr, key] = pair.split(":");
      el.setAttribute(attr, t(key));
    }),
  );
  $$(".lang-btn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  syncThemeButton();
  document.title = `${t("pfTitle")} – STIK-PTIK`;
  renderIdentity();
  renderAvatars();
  renderHome();
  renderWork();
  renderSessions();
  renderStrength();
}

/* ---------- Language + theme ---------- */

$$(".lang-btn").forEach((b) =>
  b.addEventListener("click", () => {
    lang = b.dataset.lang;
    store.set(KEYS.lang, lang);
    renderAll();
  }),
);
const themeBtn = $("#themeBtn");
function syncThemeButton() {
  const dark = document.documentElement.dataset.theme === "dark";
  themeBtn.setAttribute("aria-pressed", String(dark));
}
themeBtn.addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  store.set(KEYS.theme, dark ? "dark" : "light");
  syncThemeButton();
});

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
  if (store.get(KEYS.theme, "")) return;
  document.documentElement.dataset.theme = e.matches ? "dark" : "light";
  syncThemeButton();
});

/* ---------- Sidebar + tabs ---------- */

const shell = $("#shell");
const menuBtn = $("#menuBtn");
const mobile = window.matchMedia("(max-width: 900px)");

function setSide(open) {
  if (mobile.matches) shell.classList.toggle("side-open", open);
  else shell.classList.toggle("side-hidden", !open);
  menuBtn.setAttribute("aria-expanded", String(open));
}
const sideIsOpen = () =>
  mobile.matches ? shell.classList.contains("side-open") : !shell.classList.contains("side-hidden");

menuBtn.addEventListener("click", () => setSide(!sideIsOpen()));
$("#scrim").addEventListener("click", () => setSide(false));
mobile.addEventListener("change", () => {
  shell.classList.remove("side-open", "side-hidden");
  menuBtn.setAttribute("aria-expanded", String(!mobile.matches ? true : false));
});
menuBtn.setAttribute("aria-expanded", String(!mobile.matches));

const TABS = ["home", "personal", "work", "security", "prefs"];

function showTab(id) {
  if (!TABS.includes(id)) id = "home";
  TABS.forEach((x) => ($("#" + x).hidden = x !== id));
  $$(".pf-link[data-tab]").forEach((a) => {
    const on = a.dataset.tab === id;
    a.classList.toggle("active", on);
    if (on) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  if (mobile.matches) setSide(false);
  window.scrollTo(0, 0);
}

document.addEventListener("click", (e) => {
  const link = e.target.closest("a[data-tab]");
  if (!link) return;
  e.preventDefault();
  history.replaceState(null, "", "#" + link.dataset.tab);
  showTab(link.dataset.tab);
});
window.addEventListener("hashchange", () => showTab(location.hash.slice(1)));

/* ---------- Banner actions ---------- */

$("#copyNip").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(NIP);
    toast(t("pfCopied"));
  } catch (e) {
    toast(NIP);
  }
});
$("#cvBtn").addEventListener("click", () => toast(t("pfCvToast"))); // TODO: connect to your CV export

$("#photoBtn").addEventListener("click", () => $("#photoInput").click());
$("#photoInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/") || file.size > 2 * 1024 * 1024) {
    toast(t("pfPhotoBig"));
    e.target.value = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    photo = reader.result; // TODO: upload to your backend
    renderAvatars();
    toast(t("pfPhotoOk"));
  };
  reader.readAsDataURL(file);
});

/* ---------- Personal form ---------- */

function fillForm() {
  $("#fName").value = profile.name;
  $("#fBirthPlace").value = profile.birthPlace;
  $("#fDob").value = profile.dob;
  $("#fGender").value = profile.gender;
  $("#fPhone").value = profile.phone;
  $("#fEmail").value = profile.email;
  $("#fAddress").value = profile.address;
  $("#fName").removeAttribute("aria-invalid");
  $("#fEmail").removeAttribute("aria-invalid");
  $("#fNameErr").hidden = true;
  $("#fEmailErr").hidden = true;
}
const validName = () => setError($("#fName"), $("#fNameErr"), !$("#fName").value.trim());
const validEmail = () =>
  setError($("#fEmail"), $("#fEmailErr"), !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("#fEmail").value.trim()));
$("#fName").addEventListener("blur", validName);
$("#fEmail").addEventListener("blur", validEmail);

$("#personalForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const okName = validName();
  const okEmail = validEmail();
  if (!okName) return $("#fName").focus();
  if (!okEmail) return $("#fEmail").focus();
  profile = {
    name: $("#fName").value.trim(),
    birthPlace: $("#fBirthPlace").value.trim(),
    dob: $("#fDob").value || profile.dob,
    gender: $("#fGender").value,
    phone: $("#fPhone").value.trim(),
    email: $("#fEmail").value.trim(),
    address: $("#fAddress").value.trim(),
  };
  store.set(PROFILE_KEY, JSON.stringify(profile)); // TODO: send to your backend instead
  renderIdentity();
  renderHome();
  toast(t("fSaved"));
});
$("#resetBtn").addEventListener("click", fillForm);

/* ---------- Password ---------- */

function strength(p) {
  let s = 0;
  if (p.length >= 8) s++;
  if (/[a-z]/.test(p) && /[A-Z]/.test(p)) s++;
  if (/\d/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p) || p.length >= 12) s++;
  return p ? Math.max(s, 1) : 0;
}
const pwOk = (p) => p.length >= 8 && /[A-Za-z]/.test(p) && /\d/.test(p);
const matchOk = () => setError($("#cfmPw"), $("#cfmPwErr"), $("#cfmPw").value !== $("#newPw").value);

$("#newPw").addEventListener("input", () => {
  renderStrength();
  if ($("#cfmPw").value) matchOk();
});
$("#cfmPw").addEventListener("input", matchOk);

$("#pwForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const a = setError($("#curPw"), $("#curPwErr"), !$("#curPw").value);
  const b = setError($("#newPw"), $("#newPwErr"), !pwOk($("#newPw").value));
  const c = setError($("#cfmPw"), $("#cfmPwErr"), !$("#cfmPw").value || $("#cfmPw").value !== $("#newPw").value);
  if (!(a && b && c)) {
    ($("#pwForm").querySelector("[aria-invalid='true']") || $("#curPw")).focus();
    return;
  }
  // TODO: send to your backend
  e.target.reset();
  renderStrength();
  toast(t("pUpdated"));
});

/* ---------- Sessions ---------- */

$("#sessionList").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-id]");
  if (!btn) return;
  const index = sessions.findIndex((s) => s.id === btn.dataset.id);
  const [removed] = sessions.splice(index, 1);
  renderSessions();
  renderHome();
  toast(t("sessOutToast", { d: removed.device }), {
    label: t("undo"),
    run: () => {
      sessions.splice(index, 0, removed);
      renderSessions();
      renderHome();
    },
  });
});

/* ---------- Notification preferences ---------- */

$$("[data-pref]").forEach((box) => {
  box.checked = Boolean(prefs[box.dataset.pref]);
  box.addEventListener("change", () => {
    prefs[box.dataset.pref] = box.checked;
    store.set(PREFS_KEY, JSON.stringify(prefs)); // TODO: send to your backend
    renderHome();
  });
});

/* ---------- Boot ---------- */

if (typeof LmsAuth !== "undefined") {
  LmsAuth.bindLogout("[data-logout]");
}

fillForm();
renderAll();
showTab(location.hash.slice(1));