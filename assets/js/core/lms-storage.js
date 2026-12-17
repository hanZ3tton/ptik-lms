/* =========================================================
   lms-storage.js — shared browser storage keys (no modules).
   Load before main.js, landing.js, or profile.js when you want migration.
   ========================================================= */

(function (global) {
  const KEYS = {
    lang: "lms-lang",
    theme: "lms-theme",
    profile: "lms-profile",
    notif: "lms-notif",
    rememberedUser: "lms-remembered-user",
  };

  const LEGACY = {
    "stik-lang": KEYS.lang,
    "stik-theme": KEYS.theme,
    "stik-profile": KEYS.profile,
    "stik-prefs": KEYS.notif,
    lang: KEYS.lang,
    theme: KEYS.theme,
    rememberedUser: KEYS.rememberedUser,
  };

  /** Copy legacy `stik-*` values into `lms-*` when the new key is empty. */
  function migrateLegacyProfileStorage() {
    try {
      Object.entries(LEGACY).forEach(([oldKey, newKey]) => {
        const oldVal = localStorage.getItem(oldKey);
        if (oldVal == null) return;
        if (localStorage.getItem(newKey) == null) localStorage.setItem(newKey, oldVal);
        localStorage.removeItem(oldKey);
      });
    } catch (e) {
      /* private mode / blocked storage */
    }
  }

  /** Default `id` when unset — matches index.html, main.js, and landing.js. */
  function readLang() {
    migrateLegacyProfileStorage();
    const saved = localStorage.getItem(KEYS.lang);
    return saved === "en" || saved === "id" ? saved : "id";
  }

  function readTheme() {
    migrateLegacyProfileStorage();
    return localStorage.getItem(KEYS.theme);
  }

  global.LmsStorage = {
    KEYS,
    migrateLegacyProfileStorage,
    readLang,
    readTheme,
  };
})(typeof window !== "undefined" ? window : globalThis);