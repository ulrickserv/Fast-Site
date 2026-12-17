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
const menuButton = document.querySelector(".nav-toggle");
const navigationMenu = document.querySelector("#navigation-menu");

if (navigation && menuButton && navigationMenu) {
  const setMenuOpen = (isOpen) => {
    navigation.classList.toggle("menu-open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Fermer le menu" : "Ouvrir le menu"
    );
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  navigationMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      menuButton.getAttribute("aria-expanded") === "true"
    ) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) setMenuOpen(false);
  });
}
