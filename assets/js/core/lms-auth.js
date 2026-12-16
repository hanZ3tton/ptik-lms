/* =========================================================
   lms-auth.js — template logout (navigate to landing). No real session.
   Use data-logout on buttons/links; optional data-logout-href on <html>.
   ========================================================= */

(function (global) {
  function logoutHref() {
    const root = document.documentElement;
    if (root.dataset.logoutHref) return root.dataset.logoutHref;
    const rootAssets = root.dataset.assetsRoot || "";
    return rootAssets.includes("../") ? "../../index.html" : "index.html";
  }

  function logout() {
    window.location.href = logoutHref();
  }

  function bindLogout(selector) {
    const sel = selector || "[data-logout]";
    document.querySelectorAll(sel).forEach((el) => {
      if (el.dataset.logoutBound === "true") return;
      el.dataset.logoutBound = "true";
      el.addEventListener("click", (e) => {
        if (el.tagName === "A") e.preventDefault();
        logout();
      });
    });
  }

  global.LmsAuth = { logout, logoutHref, bindLogout };
})(typeof window !== "undefined" ? window : globalThis);