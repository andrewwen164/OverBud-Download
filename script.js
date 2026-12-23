"use strict";

// Dress up: every combination is a picture drawn by OverBud itself.
const picker = document.getElementById("picker");
const NAMES = { pip: "Pip", mochi: "Mochi", owl: "Hoot" };
const ITEMS = { santa_hat: "a Santa hat", christmas_lights: "Christmas lights", party_hat: "a party hat", beanie: "a beanie", crown: "a crown", bow_tie: "a bow tie", scarf: "a scarf" };

function showLook() {
  const { who, hat, outfit } = Object.fromEntries(new FormData(picker));
  const worn = [hat, outfit].filter((item) => item in ITEMS).map((item) => ITEMS[item]);
  const look = document.getElementById("look");
  look.src = `img/looks/${who}-${hat}-${outfit}.webp`;
  look.alt = NAMES[who] + (worn.length ? " wearing " + worn.join(" and ") : "");
  document.getElementById("look-ghost").textContent = NAMES[who];
  // Hoot is made of paper, so his items are too.
  for (const choice of picker.querySelectorAll("[name=hat], [name=outfit]")) {
    const card = choice.parentElement.querySelector("img");
    if (card) card.src = `img/${who === "owl" ? "paper/" : ""}${choice.value}.webp`;
  }
}
picker.addEventListener("change", showLook);
showLook(); // A browser may restore an earlier choice after a reload.

// In game: the lines come from the app.
const moments = document.getElementById("moments");
moments.addEventListener("click", (event) => {
  const chosen = event.target.closest("button");
  if (!chosen) return;
  for (const button of moments.children) button.setAttribute("aria-pressed", button === chosen);
  document.getElementById("line").textContent = chosen.dataset.line;
  document.getElementById("line").parentElement.className = `bubble ${chosen.dataset.look}`;
  document.getElementById("mood").src = `img/pip_${chosen.dataset.mood}.webp`;
});
