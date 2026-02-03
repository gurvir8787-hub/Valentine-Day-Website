const emojis = ["🎆", "🎇", "✨", "💥"];

function launchFirework() {
  const fw = document.createElement("span");
  fw.className = "firework";
  fw.textContent = emojis[Math.floor(Math.random() * emojis.length)];

  fw.style.left = Math.random() * 100 + "vw";
  fw.style.top = Math.random() * 60 + "vh";
  fw.style.fontSize = (18 + Math.random() * 26) + "px";

  document.body.appendChild(fw);

  setTimeout(() => fw.remove(), 1400);
}

// Fireworks burst when page loads
for (let i = 0; i < 8; i++) {
  setTimeout(launchFirework, i * 250);
}

// Keep a few going for a celebration effect
setInterval(() => {
  launchFirework();
}, 700);

const lines = [
  "Okayyyy cutie 💖",
  "Now you’re stuck with me 😌",
  "Valentine date = confirmed ✅🌹"
];

const loveNote = document.getElementById("loveNote");
let i = 0;

function showNextLine(){
  loveNote.textContent = lines[i];
  i = (i + 1) % lines.length;
}

showNextLine();
setInterval(showNextLine, 1800);
