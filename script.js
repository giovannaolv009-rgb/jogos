const emojis = ["🍎","🍌","🍇","🍒","🍉","🍍","🥝","🍓"];
let cards = [...emojis, ...emojis]; // pares

// embaralhar
cards.sort(() => 0.5 - Math.random());

const board = document.getElementById("gameBoard");
const statusText = document.getElementById("status");

let firstCard, secondCard;
let lock = false;
let matches = 0;
let attempts = 0;

// criar cartas
cards.forEach(emoji => {
  const card = document.createElement("div");
  card.classList.add("card");
  card.innerHTML = `
    <div class="front">${emoji}</div>
    <div class="back">❓</div>
  `;
  card.addEventListener("click", flipCard);
  board.appendChild(card);
});

function flipCard() {
  if (lock) return;
  if (this === firstCard) return;

  this.classList.add("flip");

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  lock = true;
  attempts++;
  statusText.textContent = `Tentativas: ${attempts}`;

  checkMatch();
}

function checkMatch() {
  let isMatch = firstCard.querySelector(".front").textContent ===
                secondCard.querySelector(".front").textContent;

  if (isMatch) {
    disableCards();
    matches++;
    if (matches === emojis.length) {
      statusText.textContent = `🎉 Parabéns! Você venceu em ${attempts} tentativas.`;
    }
  } else {
    unflipCards();
  }
}

function disableCards() {
  firstCard.removeEventListener("click", flipCard);
  secondCard.removeEventListener("click", flipCard);
  resetBoard();
}

function unflipCards() {
  setTimeout(() => {
    firstCard.classList.remove("flip");
    secondCard.classList.remove("flip");
    resetBoard();
  }, 1000);
}

function resetBoard() {
  [firstCard, secondCard, lock] = [null, null, false];
}
