const formations = [
  { titre: "Parler en public", note: 4 },
  { titre: "Gérer le stress", note: 5 },
  { titre: "Travailler en équipe", note: 3 },
  { titre: "Gérer son temps", note: 4 }
];

document.querySelectorAll(".etoiles").forEach((bloc, index) => {
  const note = formations[index].note;
  bloc.textContent = "★".repeat(note) + "☆".repeat(5 - note);
  bloc.setAttribute("aria-label", `${note} étoiles sur 5`);
});