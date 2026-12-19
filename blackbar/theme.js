var themeKey = "blackbar-theme";
function paintTheme(mode) {
  if (mode !== "light" && mode !== "dark") mode = "dark";
  document.documentElement.dataset.theme = mode;
  try { localStorage.setItem(themeKey, mode); } catch (e) {}
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = mode === "light" ? "#f7f7f5" : "#16171a";
  document.querySelectorAll("[data-theme-set]").forEach(function (button) {
    button.setAttribute("aria-pressed", String(button.getAttribute("data-theme-set") === mode));
  });
}
var stored = "dark";
try { stored = localStorage.getItem(themeKey) || "dark"; } catch (e) {}
paintTheme(stored);
function syncTheme() { paintTheme(document.documentElement.dataset.theme || "dark"); }
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", syncTheme);
else syncTheme();
document.addEventListener("click", function (event) {
  var button = event.target.closest && event.target.closest("[data-theme-set]");
  if (button) paintTheme(button.getAttribute("data-theme-set"));
});
