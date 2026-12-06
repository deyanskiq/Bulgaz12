(function () {
  "use strict";

  // Keep the seasonal layer limited to December and January each year.
  var month = new Date().getMonth();
  if (month !== 11 && month !== 0) return;

  var root = document.documentElement;
  var hero = document.getElementById("home");
  var snow = document.querySelector(".winter-snow");
  var lights = document.querySelector(".winter-lights");
  if (!hero || !snow || !lights) return;

  var motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  var flakes = document.createDocumentFragment();
  for (var i = 0; i < 32; i++) {
    var flake = document.createElement("span");
    flake.className = "winter-flake";
    // Deterministic variation spreads the first 16 flakes across mobile too.
    flake.style.setProperty("--flake-left", ((i * 37 + 11) % 100) + "%");
    flake.style.setProperty("--flake-size", (2 + (i % 4)) + "px");
    flake.style.setProperty("--flake-opacity", 0.25 + (i % 5) * 0.12);
    flake.style.setProperty("--flake-duration", (14 + (i % 7) * 2) + "s");
    flake.style.setProperty("--flake-delay", (-i * 2.7) + "s");
    flake.style.setProperty("--flake-drift", ((i % 2 ? 1 : -1) * (18 + i % 30)) + "px");
    flakes.appendChild(flake);
  }
  snow.appendChild(flakes);

  var bulbs = document.createDocumentFragment();
  for (var j = 0; j < 32; j++) {
    var bulb = document.createElement("span");
    bulb.className = "winter-bulb";
    bulb.style.setProperty("--light-delay", -(j % 6) * 0.6 + "s");
    bulbs.appendChild(bulb);
  }
  lights.appendChild(bulbs);

  document.querySelectorAll("[data-winter]").forEach(function (element) {
    // SVG elements do not implement the HTMLElement.hidden property.
    element.removeAttribute("hidden");
  });
  root.classList.add("winter-season");

  function updateMotion() {
    root.classList.toggle("winter-motion", !motionQuery.matches);
  }

  if (motionQuery.addEventListener) {
    motionQuery.addEventListener("change", updateMotion);
  } else {
    motionQuery.addListener(updateMotion);
  }

  function updateVisibility() {
    root.classList.toggle("winter-page-hidden", document.hidden);
  }
  document.addEventListener("visibilitychange", updateVisibility);

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      root.classList.toggle("winter-hero-hidden", !entries[0].isIntersecting);
    }).observe(hero);
  }

  updateMotion();
  updateVisibility();
}());
