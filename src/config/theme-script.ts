// The site's one script: the theme switch. Everything else is HTML and CSS.
//
// The theme follows the visitor's system unless they pick light or dark,
// from the three choices in the nav bar's dropdown or, on phones, in the
// settings drawer. Picking one, a click outside or Escape closes the
// dropdown. The pick is kept in the browser
// (localStorage) and put on <html> as data-theme, which the colours in
// global.css read. It runs in the <head>, before the page is drawn, so a
// picked theme never flashes the other one first.
//
// Everything that needs this script (data-theme-ui) is hidden in the HTML
// and shown by it, so a browser that doesn't run it shows no dead button
// and keeps following the system.
//
// It's a string, written into the page as it is (layouts/base.astro), so
// the build's check can tell this script from any other (scripts/check.ts).
export const themeScript = `(function () {
  var root = document.documentElement;
  var names = { system: "Auto", light: "Light", dark: "Dark" };
  function read() {
    try {
      var saved = localStorage.getItem("theme");
      return saved === "light" || saved === "dark" ? saved : "system";
    } catch (error) {
      return "system";
    }
  }
  function apply(theme) {
    if (theme === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", theme);
  }
  function label(theme) {
    document.querySelectorAll("[data-theme-ui]").forEach(function (element) {
      element.hidden = false;
    });
    document.querySelectorAll("[data-theme-set]").forEach(function (button) {
      var on = button.getAttribute("data-theme-set") === theme;
      button.setAttribute("aria-pressed", on ? "true" : "false");
    });
    document.querySelectorAll("[data-theme-name]").forEach(function (element) {
      element.textContent = names[theme];
    });
  }
  function close(except) {
    document.querySelectorAll("details[data-theme-menu][open]").forEach(function (menu) {
      if (menu !== except) menu.open = false;
    });
  }
  var theme = read();
  apply(theme);
  document.addEventListener("DOMContentLoaded", function () {
    label(theme);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") close();
  });
  document.addEventListener("click", function (event) {
    if (!event.target.closest) return;
    var choice = event.target.closest("[data-theme-set]");
    close(choice ? null : event.target.closest("details[data-theme-menu]"));
    if (!choice) return;
    theme = choice.getAttribute("data-theme-set");
    if (!names[theme]) theme = "system";
    try {
      if (theme === "system") localStorage.removeItem("theme");
      else localStorage.setItem("theme", theme);
    } catch (error) {}
    apply(theme);
    label(theme);
  });
})();`;
