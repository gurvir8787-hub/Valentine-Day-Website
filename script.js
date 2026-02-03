const yesBTN = document.getElementById("yesBTN");
const noBTN = document.getElementById("noBTN");
const message = document.getElementById("message");

const noMessages = [
    "Are you sure? 🥺",
  "What if I asked nicely? 💗",
  "Okay… but think again 😭",
  "I made this just for you 💌",
  "Last chance 😶‍🌫️"
]; 

let noCount= 0; 

yesBTN.addEventListener("click", () => {
  window.location.href = "yes.html";
});

noBTN.addEventListener("click", () => {
  message.textContent=noMessages[Math.min(noCount, noMessages.length -1)];
  noCount++; 

  // Make Yes button grow 
  const currentScale = 1 + noCount * 0.10;
  yesBTN.style.transform = `scale(${currentScale})`;

  // Move No button a little 
  const x = Math.floor(Math.random() *160) - 80; 
  const y = Math.floor(Math.random() *120) - 60; 
  noBTN.style.transform = `translate(${x}px, ${y}px)`; 
})