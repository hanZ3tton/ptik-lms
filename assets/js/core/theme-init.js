/* =========================================================
   theme-init.js — set data-theme on <html> before first paint.
   Load in <head> after lms-storage.js (recommended).
   ========================================================= */

(function () {
  if (typeof LmsStorage !== "undefined") {
    LmsStorage.migrateLegacyProfileStorage();
  }
  var themeKey =
    typeof LmsStorage !== "undefined" ? LmsStorage.KEYS.theme : "lms-theme";
  var saved = null;
  try {
    saved = localStorage.getItem(themeKey);
  } catch (e) {
    /* private mode */
  }
  var dark = saved
    ? saved === "dark"
    : window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
})();