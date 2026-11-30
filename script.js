/*
  script.js — the two interactive parts of the site:
  1. the light/dark button (and remembering the choice), and
  2. fading the project cards in as they scroll into view.
*/

// ---------- 1. Light / dark button ----------

var root = document.documentElement;            // the <html> tag
var toggle = document.querySelector(".theme-toggle");

// Work out which theme is showing right now:
// a saved choice if there is one, otherwise the device setting.
function currentTheme() {
  var chosen = root.getAttribute("data-theme");
  if (chosen === "light" || chosen === "dark") return chosen;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

// Update the button's label so screen readers say what pressing it will do.
function updateButton() {
  var dark = currentTheme() === "dark";
  toggle.setAttribute("aria-pressed", dark ? "true" : "false");
  toggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
}

toggle.addEventListener("click", function () {
  var next = currentTheme() === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);        // style.css reacts to this attribute
  try { localStorage.setItem("theme", next); }  // remember it for the next visit
  catch (e) { /* if storage is blocked, the choice just lasts for this visit */ }
  updateButton();
});

// If the device switches between light and dark while the page is open, keep the label right.
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", updateButton);
updateButton();

// ---------- 2. Fade-in on scroll ----------

var revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  // The observer tells us when an element comes into view.
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible"); // style.css fades it in
        observer.unobserve(entry.target);         // only needs to happen once
      }
    });
  }, { threshold: 0.05 }); // 5% of a card in view is enough; tall cards on phones never reach a bigger share at first

  revealItems.forEach(function (item) { observer.observe(item); });
} else {
  // Very old browsers: just show everything.
  revealItems.forEach(function (item) { item.classList.add("is-visible"); });
}
