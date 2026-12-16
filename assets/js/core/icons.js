/* =========================================================
   icons.js — shared SVG sprite URLs for <use href="…#id">.
   Load after asset-paths.js. Requires a static server for external sprites.
   ========================================================= */

(function (global) {
  function spriteUrl() {
    const root = document.documentElement;
    if (root.dataset.iconsSprite) return root.dataset.iconsSprite;
    if (global.LmsPaths) return `${global.LmsPaths.assetsRoot()}/icons/sprite.svg`;
    return "assets/icons/sprite.svg";
  }

  const SPRITE = spriteUrl();

  function href(id) {
    const name = id.startsWith("i-") ? id : `i-${id}`;
    return `${SPRITE}#${name}`;
  }

  global.LmsIcons = { sprite: SPRITE, href };
})(typeof window !== "undefined" ? window : globalThis);