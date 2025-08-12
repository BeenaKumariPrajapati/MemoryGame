const board = document.getElementById("gameBoard");
const restartBtn = document.getElementById("restart");

const symbols = ["🍎", "🍌", "🍒", "🍇", "🍉", "🍍", "🥝", "🍑"];
let cards = [];
let flippedCards = [];
let matchedCards = [];

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function createBoard() {
  board.innerHTML = "";
  flippedCards = [];
  matchedCards = [];

  const cardSymbols = shuffle([...symbols, ...symbols]);
  cards = cardSymbols.map((symbol, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.symbol = symbol;
    card.dataset.index = index;
    card.innerText = ""; 
    card.addEventListener("click", () => flipCard(card));
    board.appendChild(card);
    return card;
  });
}

function flipCard(card) {
  if (
    flippedCards.length === 2 ||
    card.classList.contains("flipped") ||
    card.classList.contains("matched")
  ) return;

  card.classList.add("flipped");
  card.innerText = card.dataset.symbol;
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    checkMatch();
  }
}

function checkMatch() {
  const [card1, card2] = flippedCards;

  if (card1.dataset.symbol === card2.dataset.symbol) {
    card1.classList.add("matched");
    card2.classList.add("matched");
    matchedCards.push(card1, card2);
    flippedCards = [];

    if (matchedCards.length === cards.length) {
      setTimeout(() => alert("🎉 You win!"), 300);
    }
  } else {
    setTimeout(() => {
      card1.classList.remove("flipped");
      card2.classList.remove("flipped");
      card1.innerText = "";
      card2.innerText = "";
      flippedCards = [];
    }, 1000);
  }
}

restartBtn.addEventListener("click", createBoard);

createBoard(); 
