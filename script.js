const gameContainer = document.getElementById("game");
const restartBtn = document.getElementById("restart");

// Emoji icons for cards
const emojis = ["🍓", "🍒", "🍉", "🍍", "🥝", "🍇", "🍑", "🍌"];
let cardsArray = [];

// Start / Restart Game
function startGame() {
  gameContainer.innerHTML = "";
  cardsArray = [...emojis, ...emojis]; // duplicate for pairs
  cardsArray.sort(() => 0.5 - Math.random()); // shuffle

  cardsArray.forEach(icon => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.icon = icon;
    card.textContent = icon;
    card.addEventListener("click", () => flipCard(card));
    gameContainer.appendChild(card);
  });
}

let flippedCards = [];
let lockBoard = false;

function flipCard(card) {
  if (lockBoard || card.classList.contains("flip") || card.classList.contains("matched")) return;

  card.classList.add("flip");
  card.textContent = card.dataset.icon;
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    checkMatch();
  }
}

function checkMatch() {
  lockBoard = true;
  const [card1, card2] = flippedCards;

  if (card1.dataset.icon === card2.dataset.icon) {
    card1.classList.add("matched");
    card2.classList.add("matched");
    flippedCards = [];
    lockBoard = false;
    checkWin();
  } else {
    setTimeout(() => {
      card1.classList.remove("flip");
      card2.classList.remove("flip");
      card1.textContent = "?";
      card2.textContent = "?";
      flippedCards = [];
      lockBoard = false;
    }, 1000);
  }
}

function checkWin() {
  const allMatched = [...document.querySelectorAll(".card")].every(card =>
    card.classList.contains("matched")
  );
  if (allMatched) {
    setTimeout(() => alert("🎉 You Won! All pairs matched! 💕"), 300);
  }
}

// Restart Button
restartBtn.addEventListener("click", startGame);

// Start first game
startGame();