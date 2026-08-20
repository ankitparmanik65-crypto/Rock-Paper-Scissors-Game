let playerScore = 0;
let computerScore = 0;
let round = 0;
let streak = 0;
let gameOver = false;
let isCountingDown = false;
let difficulty = "medium";
let playerHistory = [];

const choices = ["rock", "paper", "scissors"];
const beats = { rock: "paper", paper: "scissors", scissors: "rock" }; // key is beaten by value

const emoji = {
  rock: "✊🏻",
  paper: "🖐🏻",
  scissors: "✌🏻",
};

const resultElement = document.getElementById("result");
const playerScoreElement = document.getElementById("playerScore");
const computerScoreElement = document.getElementById("computerScore");
const playerIcon = document.getElementById("playerIcon");
const computerIcon = document.getElementById("computerIcon");
const roundText = document.getElementById("roundText");
const streakText = document.getElementById("streakText");
const resetBtn = document.getElementById("resetBtn");
const winnerMessage = document.getElementById("winnerMessage");
const themeBtn = document.getElementById("themeBtn");
const choiceButtons = document.querySelectorAll(".choice-btn");
const difficultySelect = document.getElementById("difficultySelect");
const diffButtons = document.querySelectorAll(".diff-btn");

function setButtonsDisabled(disabled) {
  choiceButtons.forEach((btn) => (btn.disabled = disabled));
}

function mostFrequentPlayerMove() {
  if (playerHistory.length === 0) return null;
  const counts = { rock: 0, paper: 0, scissors: 0 };
  playerHistory.forEach((m) => counts[m]++);
  return Object.keys(counts).reduce((a, b) => (counts[a] >= counts[b] ? a : b));
}

function getComputerChoice(playerChoice) {
  playerHistory.push(playerChoice);

  const randomMove = () => choices[Math.floor(Math.random() * choices.length)];

  if (difficulty === "easy") {
    return randomMove();
  }

  // What beats the player's likely next move
  const predicted =
    difficulty === "hard" ? playerChoice : mostFrequentPlayerMove();
  const counterMove = predicted ? beats[predicted] : null;
  const smartChance = difficulty === "hard" ? 0.7 : 0.4;

  if (counterMove && Math.random() < smartChance) {
    return counterMove;
  }
  return randomMove();
}

function playGame(playerChoice) {
  if (gameOver || isCountingDown) return;

  playerIcon.textContent = emoji[playerChoice];
  resultElement.classList.remove("win", "lose", "draw", "show");

  resolveRound(playerChoice);
}

function resolveRound(playerChoice) {
  const computerChoice = getComputerChoice(playerChoice);

  round++;
  difficultySelect.classList.add("locked");

  computerIcon.textContent = emoji[computerChoice];

  void resultElement.offsetWidth;
  resultElement.classList.add("show");

  if (playerChoice === computerChoice) {
    resultElement.textContent = "🤝 It's a Draw!";
    resultElement.classList.add("draw");
    streak = 0;
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
  ) {
    playerScore++;
    streak++;
    resultElement.textContent = "🎉 You Win!";
    resultElement.classList.add("win");
  } else {
    computerScore++;
    streak = 0;
    resultElement.textContent = "😔 Computer Wins!";
    resultElement.classList.add("lose");
  }

  updateScore();

  if (playerScore >= 5 || computerScore >= 5) {
    endGame();
  }
}

function updateScore() {
  playerScoreElement.textContent = playerScore;
  computerScoreElement.textContent = computerScore;
  roundText.textContent = `Round: ${round}`;
  streakText.textContent = `🔥 Streak: ${streak}`;
}

function endGame() {
  gameOver = true;

  if (playerScore > computerScore) {
    winnerMessage.textContent = "🏆 YOU WON THE GAME!";
    resultElement.textContent = "🎊 Congratulations!";
  } else {
    winnerMessage.textContent = "🤖 COMPUTER WON THE GAME!";
    resultElement.textContent = "💪 Better luck next time!";
  }

  winnerMessage.classList.add("active");
  difficultySelect.classList.remove("locked");
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  round = 0;
  streak = 0;
  gameOver = false;
  isCountingDown = false;
  playerHistory = [];

  playerIcon.textContent = "❔";
  computerIcon.textContent = "❔";

  resultElement.textContent = "Choose your move!";
  resultElement.classList.remove("win", "lose", "draw", "show");

  winnerMessage.textContent = "";
  winnerMessage.classList.remove("active");

  setButtonsDisabled(false);
  difficultySelect.classList.remove("locked");

  updateScore();
}

resetBtn.addEventListener("click", resetGame);

diffButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (round > 0 && !gameOver) return; // lock mid-game
    difficulty = btn.dataset.difficulty;
    diffButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    themeBtn.textContent = "☀️";
  } else {
    themeBtn.textContent = "🌙";
  }
});
