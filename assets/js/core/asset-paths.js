/* =========================================================
   asset-paths.js — relative paths to shared static files.
   Set data-assets-root on <html> (e.g. "../../assets" or "assets").
   ========================================================= */

(function (global) {
  function assetsRoot() {
    const fromHtml = document.documentElement.dataset.assetsRoot;
    if (fromHtml) return fromHtml.replace(/\/$/, "");
    var link = document.querySelector('link[href*="css/base.css"]');
    if (link) {
      var href = link.getAttribute("href") || "";
      var i = href.indexOf("css/base.css");
      if (i >= 0) return href.slice(0, i).replace(/\/$/, "");
    }
    return "assets";
  }

  global.LmsPaths = {
    assetsRoot,
    logo() {
      return `${assetsRoot()}/images/logo.svg`;
    },
    iconsSprite() {
      const root = document.documentElement;
      if (root.dataset.iconsSprite) return root.dataset.iconsSprite;
      return `${assetsRoot()}/icons/sprite.svg`;
    },
  };
})(typeof window !== "undefined" ? window : globalThis);