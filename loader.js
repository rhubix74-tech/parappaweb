/*
 * PaRappa Web direct loader — no iframe.
 *
 * Usage:
 *   <script src="https://cdn.jsdelivr.net/gh/rhubix74-tech/parappaweb@main/loader.js"></script>
 *
 * This navigates the current tab directly to the GitHub Pages game.
 * The game page then loads the corrected index.html and streams PaRappa.bin
 * from Git LFS using its own disc-loading code.
 */
(function () {
  "use strict";

  var GAME_URL = "https://rhubix74-tech.github.io/parappaweb/";

  // Avoid redirect loops if this script is accidentally included on the game page.
  var current = window.location;
  if (
    current.hostname === "rhubix74-tech.github.io" &&
    current.pathname.indexOf("/parappaweb") === 0
  ) {
    return;
  }

  // Preserve supported diagnostics/manual-pick query flags.
  var query = current.search || "";
  var hash = current.hash || "";

  // Replace this page in the current tab. No iframe, popup, or embedded view.
  window.location.replace(GAME_URL + query + hash);
}());
