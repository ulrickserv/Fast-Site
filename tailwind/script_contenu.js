const etoilesA1 = document.querySelectorAll(".contenuA1 .etoiles");

etoilesA1[0].textContent = "★★★★★";
etoilesA1[1].textContent = "★★★★★";
etoilesA1[2].textContent = "★★★★☆";
etoilesA1[3].textContent = "★★★★☆";

const etoilesA2 = document.querySelectorAll(".contenuA2 .etoiles");

etoilesA2[0].textContent = "★★★★★";
etoilesA2[1].textContent = "★★★★★";
etoilesA2[2].textContent = "★★★★☆";
etoilesA2[3].textContent = "★★★★☆";

const menuButton = document.querySelector(".nav-toggle");
const navigationMenu = document.querySelector("#navigation-menu");

if (menuButton && navigationMenu) {
  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    navigationMenu.classList.toggle("hidden", isExpanded);
    menuButton.setAttribute(
      "aria-label",
      isExpanded ? "Ouvrir le menu" : "Fermer le menu"
    );
  });
}
