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

const navigation = document.querySelector(".navigation-principale");
const menuToggle = document.querySelector(".nav-toggle");
const navigationMenu = document.querySelector("#navigation-menu");

menuToggle?.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("menu-open");
    navigationMenu?.classList.toggle("hidden", !isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
});
