const vibes = [
  "Soft focus productivity with lo-fi beats.",
  "Chaotic neutral but surprisingly organized.",
  "Pixel art, synthwave, and late night ideas.",
  "Hyperfocused on learning new things.",
  "Low energy, high imagination.",
  "Building tiny experiments just to see what happens."
];

const vibeText = document.getElementById("vibe-text");
const vibeButton = document.getElementById("vibe-button");

function pickRandomVibe() {
  const randomIndex = Math.floor(Math.random() * vibes.length);
  vibeText.textContent = vibes[randomIndex];
}

vibeButton.addEventListener("click", pickRandomVibe);
