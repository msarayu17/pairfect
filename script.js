const cardGrid = document.getElementById("cardGrid");
const movesDisplay = document.getElementById("moves");
const matchesDisplay = document.getElementById("matches");
const timerDisplay = document.getElementById("timer");
const message = document.getElementById("message");
const restartBtn = document.getElementById("restartBtn");

const emojis = [
    "🍎", "🍌", "🍇", "🍓",
    "🍒", "🍉", "🍍", "🥝"
];

let cards = [];
let flippedCards = [];
let moves = 0;
let matches = 0;
let lockBoard = false;

let seconds = 0;
let timerInterval = null;
let gameStarted = false;

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function startTimer() {
    if (gameStarted) return;

    gameStarted = true;

    timerInterval = setInterval(() => {
        seconds++;

        let mins = Math.floor(seconds / 60);
        let secs = seconds % 60;

        timerDisplay.textContent =
            String(mins).padStart(2, "0") + ":" +
            String(secs).padStart(2, "0");

    }, 1000);
}

function createGame() {

    cardGrid.innerHTML = "";

    cards = shuffle([...emojis, ...emojis]);

    flippedCards = [];
    moves = 0;
    matches = 0;
    seconds = 0;

    lockBoard = false;
    gameStarted = false;

    clearInterval(timerInterval);

    movesDisplay.textContent = "0";
    matchesDisplay.textContent = "0 / 8";
    timerDisplay.textContent = "00:00";
    message.textContent = "";

    cards.forEach((emoji, index) => {

        const card = document.createElement("div");

        card.classList.add("card");
        card.dataset.value = emoji;
        card.dataset.index = index;

        card.textContent = "?";

        card.addEventListener("click", () => flipCard(card));

        cardGrid.appendChild(card);
    });
}

function flipCard(card) {

    if (
        lockBoard ||
        card.classList.contains("flipped") ||
        card.classList.contains("matched")
    ) {
        return;
    }

    startTimer();

    card.classList.add("flipped");
    card.textContent = card.dataset.value;

    flippedCards.push(card);

    if (flippedCards.length === 2) {

        moves++;
        movesDisplay.textContent = moves;

        checkMatch();
    }
}

function checkMatch() {

    const [firstCard, secondCard] = flippedCards;

    if (firstCard.dataset.value === secondCard.dataset.value) {

        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matches++;

        matchesDisplay.textContent = matches + " / 8";

        flippedCards = [];

        if (matches === 8) {
            clearInterval(timerInterval);
            message.textContent = "🎉 Congratulations! You won!";
        }

    } else {

        lockBoard = true;

        setTimeout(() => {

            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");

            firstCard.textContent = "?";
            secondCard.textContent = "?";

            flippedCards = [];
            lockBoard = false;

        }, 1000);
    }
}

restartBtn.addEventListener("click", createGame);

createGame();