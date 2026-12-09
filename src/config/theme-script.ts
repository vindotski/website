// The site's one script: the theme switch. Everything else is HTML and CSS.
//
// The theme follows the visitor's system unless they pick light or dark
// with the switch in the nav bar. The pick is kept in the browser
// (localStorage) and put on <html> as data-theme, which the colours in
// global.css read. It runs in the <head>, before the page is drawn, so a
// picked theme never flashes the other one first.
//
// The switch is hidden in the HTML and shown by this script, so a browser
// that doesn't run it shows no dead button and keeps following the system.
//
// It's a string, written into the page as it is (layouts/base.astro), so
// the build's check can tell this script from any other (scripts/check.ts).
export const themeScript = `(function () {
  var root = document.documentElement;
  var order = ["system", "light", "dark"];
  var names = { system: "Auto", light: "Light", dark: "Dark" };
  function read() {
    try {
      var saved = localStorage.getItem("theme");
      return saved === "light" || saved === "dark" ? saved : "system";
    } catch (error) {
      return "system";
    }
  }
  function after(theme) {
    return order[(order.indexOf(theme) + 1) % order.length];
  }
  function apply(theme) {
    if (theme === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", theme);
  }
  function label(theme) {
    document.querySelectorAll("[data-theme-switch]").forEach(function (button) {
      button.hidden = false;
      button.textContent = names[theme];
      button.setAttribute(
        "aria-label",
        "Theme: " + names[theme] + ". Switch to " + names[after(theme)],
      );
    });
  }
  var theme = read();
  apply(theme);
  document.addEventListener("DOMContentLoaded", function () {
    label(theme);
  });
  document.addEventListener("click", function (event) {
    var button = event.target.closest && event.target.closest("[data-theme-switch]");
    if (!button) return;
    theme = after(theme);
    try {
      if (theme === "system") localStorage.removeItem("theme");
      else localStorage.setItem("theme", theme);
    } catch (error) {}
    apply(theme);
    label(theme);
  });
})();`;
