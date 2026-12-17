/* Sign-in page. Load ../../core/lms-storage.js and theme-init.js in <head> first. */

if (typeof LmsStorage === "undefined") {
  throw new Error("login.js requires lms-storage.js to load first.");
}

LmsStorage.migrateLegacyProfileStorage();

const AUTH_ENDPOINT = null;
const DASHBOARD_URL = "../lecturer/dashboard.html";

const { KEYS } = LmsStorage;

const TEXT = {
  en: {
    title: "Sign in · STIK-PTIK Academic Portal",
    welcome: "Welcome to STIK-PTIK",
    portal: "Academic Portal",
    description:
      "Your gateway to academic information, student progress, and educational services.",
    copyright: "© 2026 STIK-PTIK. All rights reserved.",
    heading: "Welcome Back",
    sub: "Please sign in to access your academic portal.",
    accountNote: "Use the account provided by your academic administration.",
    username: "Username / Email",
    usernameHint: "Enter your username or email",
    password: "Password",
    passwordHint: "Enter your password",
    show: "Show",
    hide: "Hide",
    showLabel: "Show password",
    hideLabel: "Hide password",
    remember: "Remember Me",
    forgot: "Forgot Password?",
    login: "Login",
    loading: "Signing in…",
    trouble: "Having trouble signing in?",
    contact: "Contact the academic administration office.",
    needUser: "Enter your username or email.",
    needPass: "Enter your password.",
    invalid:
      "Username or password is incorrect. Check both and try again, or use Forgot Password?",
    offline:
      "Sign-in is not connected to a server yet, so your account cannot be checked.",
    network:
      "We could not reach the server. Check your connection and try again.",
    forgotInfo:
      "To reset your password, contact the academic administration office.",
    contactInfo:
      "For account help, visit or contact the academic administration office.",
    themeLabel: "Switch theme",
  },
  id: {
    title: "Masuk · Portal Akademik STIK-PTIK",
    welcome: "Selamat datang di STIK-PTIK",
    portal: "Portal Akademik",
    description:
      "Akses informasi akademik, perkembangan mahasiswa, dan layanan pendidikan.",
    copyright: "© 2026 STIK-PTIK. Hak cipta dilindungi.",
    heading: "Selamat Datang Kembali",
    sub: "Silakan masuk untuk mengakses portal akademik Anda.",
    accountNote:
      "Gunakan akun yang diberikan oleh bagian administrasi akademik.",
    username: "Nama pengguna / Email",
    usernameHint: "Masukkan nama pengguna atau email",
    password: "Kata sandi",
    passwordHint: "Masukkan kata sandi",
    show: "Lihat",
    hide: "Tutup",
    showLabel: "Tampilkan kata sandi",
    hideLabel: "Sembunyikan kata sandi",
    remember: "Ingat saya",
    forgot: "Lupa kata sandi?",
    login: "Masuk",
    loading: "Sedang masuk…",
    trouble: "Kesulitan masuk?",
    contact: "Hubungi bagian administrasi akademik.",
    needUser: "Masukkan nama pengguna atau email.",
    needPass: "Masukkan kata sandi.",
    invalid:
      "Nama pengguna atau kata sandi salah. Periksa keduanya lalu coba lagi, atau pilih Lupa kata sandi?",
    offline:
      "Halaman masuk belum terhubung ke server, jadi akun Anda belum bisa diperiksa.",
    network:
      "Server tidak dapat dihubungi. Periksa koneksi Anda lalu coba lagi.",
    forgotInfo:
      "Untuk mengatur ulang kata sandi, hubungi bagian administrasi akademik.",
    contactInfo:
      "Untuk bantuan akun, datangi atau hubungi bagian administrasi akademik.",
    themeLabel: "Ganti tema",
  },
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const store = {
  get(k, d) {
    try {
      return localStorage.getItem(k) ?? d ?? null;
    } catch {
      return d ?? null;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch {
      /* storage blocked */
    }
  },
  remove(k) {
    try {
      localStorage.removeItem(k);
    } catch {
      /* storage blocked */
    }
  },
};

const form = $("#loginForm");
const user = $("#username");
const pass = $("#password");
const alertBox = $("#formAlert");
const reveal = $("#reveal");
const submit = $("#submit");
const themeBtn = $("#themeBtn");

let lang = LmsStorage.readLang();
let alertKey = null;
let loading = false;
const errors = { username: null, password: null };
const t = (key) => TEXT[lang][key];

function syncThemeButton() {
  if (!themeBtn) return;
  const dark = document.documentElement.dataset.theme === "dark";
  themeBtn.setAttribute("aria-pressed", String(dark));
}

function render() {
  document.documentElement.lang = lang;
  document.title = t("title");
  $$("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  $$("[data-i18n-attr]").forEach((el) =>
    el.dataset.i18nAttr.split(";").forEach((pair) => {
      const [attr, key] = pair.split(":");
      el.setAttribute(attr.trim(), t(key.trim()));
    }),
  );
  $$(".lang-btn").forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.lang === lang)),
  );

  const shown = pass.type === "text";
  reveal.textContent = t(shown ? "hide" : "show");
  reveal.setAttribute("aria-label", t(shown ? "hideLabel" : "showLabel"));
  reveal.setAttribute("aria-pressed", String(shown));
  $("#submitLabel").textContent = t(loading ? "loading" : "login");
  syncThemeButton();

  for (const [name, input] of [
    ["username", user],
    ["password", pass],
  ]) {
    const key = errors[name];
    const msg = $(`#${name}Error`);
    msg.hidden = !key;
    msg.textContent = key ? t(key) : "";
    input.setAttribute(
      "aria-invalid",
      String(Boolean(key) || alertKey === "invalid"),
    );
  }
  alertBox.hidden = !alertKey;
  alertBox.textContent = alertKey ? t(alertKey) : "";
  alertBox.dataset.tone = ["invalid", "network"].includes(alertKey)
    ? "bad"
    : "info";
}

function showAlert(key) {
  alertKey = key;
  render();
}

function setLoading(on) {
  loading = on;
  submit.disabled = on;
  submit.classList.toggle("is-loading", on);
  form.setAttribute("aria-busy", String(on));
  render();
}

async function authenticate(username, password) {
  if (!AUTH_ENDPOINT) return "offline";
  const res = await fetch(AUTH_ENDPOINT, {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  if (res.status === 401 || res.status === 403) return "invalid";
  if (!res.ok) throw new Error("HTTP " + res.status);
  return "ok";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (loading) return;
  alertKey = null;
  errors.username = user.value.trim() ? null : "needUser";
  errors.password = pass.value ? null : "needPass";
  render();
  if (errors.username) return user.focus();
  if (errors.password) return pass.focus();

  if ($("#remember").checked) store.set(KEYS.rememberedUser, user.value.trim());
  else store.remove(KEYS.rememberedUser);

  setLoading(true);
  try {
    const result = await authenticate(user.value.trim(), pass.value);
    if (result === "ok") return window.location.assign(DASHBOARD_URL);
    if (!AUTH_ENDPOINT) await new Promise((done) => setTimeout(done, 800));
    alertKey = result;
  } catch {
    alertKey = "network";
  }
  setLoading(false);
});

[user, pass].forEach((input) =>
  input.addEventListener("input", () => {
    errors[input.id] = null;
    alertKey = null;
    render();
  }),
);

reveal.addEventListener("click", () => {
  pass.type = pass.type === "password" ? "text" : "password";
  render();
});
$("#forgot").addEventListener("click", () => showAlert("forgotInfo"));
$("#contact").addEventListener("click", () => showAlert("contactInfo"));

$$(".lang-btn").forEach((b) =>
  b.addEventListener("click", () => {
    lang = b.dataset.lang;
    store.set(KEYS.lang, lang);
    render();
  }),
);

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme !== "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    store.set(KEYS.theme, dark ? "dark" : "light");
    syncThemeButton();
  });
}

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
  if (store.get(KEYS.theme)) return;
  document.documentElement.dataset.theme = e.matches ? "dark" : "light";
  syncThemeButton();
});

const remembered = store.get(KEYS.rememberedUser);
if (remembered) {
  user.value = remembered;
  $("#remember").checked = true;
}

render();