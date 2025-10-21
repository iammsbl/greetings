const button = document.getElementById("btn");
const greeting = document.getElementById("greeting");

const messages = [
  "Have an amazing day ! 🌞",
  "Keep coding, future developer! 💻",
  "You're doing great!",
  "Success is on the way!",
  "Stay positive and keep going ✨"
];

button.addEventListener("click", () => {
  const randomMessage = messages[Math.floor(Math.random() * messages.length)];
  greeting.textContent = randomMessage;
});