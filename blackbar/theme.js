var themeKey = "blackbar-theme";
function mark(color) {
  return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><defs><linearGradient id='bbFace' x1='16' y1='1' x2='16' y2='31' gradientUnits='userSpaceOnUse'><stop offset='0' stop-color='#fff' stop-opacity='.38'/><stop offset='.48' stop-color='#fff' stop-opacity='.04'/><stop offset='1' stop-color='#000' stop-opacity='.3'/></linearGradient><linearGradient id='bbInk' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#5a382c'/><stop offset='.22' stop-color='#1a0d08'/><stop offset='1' stop-color='#070403'/></linearGradient></defs><rect width='32' height='32' rx='7.5' fill='" + color + "'/><rect width='32' height='32' rx='7.5' fill='url(#bbFace)'/><rect x='.7' y='.7' width='30.6' height='30.6' rx='6.9' fill='none' stroke='#fff' stroke-opacity='.4' stroke-width='.8'/><rect x='6' y='8.35' width='20' height='3.7' rx='1.05' fill='#000' opacity='.32'/><rect x='6' y='7.85' width='20' height='3.55' rx='1.05' fill='url(#bbInk)'/><rect x='7.1' y='8.15' width='17.8' height='.7' rx='.35' fill='#fff' opacity='.22'/><rect x='6' y='14.55' width='14.2' height='3.7' rx='1.05' fill='#000' opacity='.32'/><rect x='6' y='14.05' width='14.2' height='3.55' rx='1.05' fill='url(#bbInk)'/><rect x='7.1' y='14.35' width='12' height='.7' rx='.35' fill='#fff' opacity='.22'/><rect x='6' y='20.75' width='20' height='3.7' rx='1.05' fill='#000' opacity='.32'/><rect x='6' y='20.25' width='20' height='3.55' rx='1.05' fill='url(#bbInk)'/><rect x='7.1' y='20.55' width='17.8' height='.7' rx='.35' fill='#fff' opacity='.22'/></svg>";
}
function paintTheme(mode) {
  if (mode !== "light" && mode !== "dark") mode = "dark";
  document.documentElement.dataset.theme = mode;
  try { localStorage.setItem(themeKey, mode); } catch (e) {}
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = mode === "light" ? "#f7f7f5" : "#16171a";
  var icon = document.querySelector('link[rel="icon"]');
  if (icon) icon.href = "data:image/svg+xml," + encodeURIComponent(mark(mode === "light" ? "#e4572e" : "#f26a3d"));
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
