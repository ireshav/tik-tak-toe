const gameBoard = document.getElementById("gameBoard");
const statusText = document.getElementById("status-text");
const resetBtn = document.getElementById("resetBtn");

const playerScoreEl = document.getElementById("playerScore");
const computerScoreEl = document.getElementById("computerScore");
const drawScoreEl = document.getElementById("drawScore");

let board = ["", "", "", "", "", "", "", "", ""];
let isGameOver = false;

let playerScore = 0;
let computerScore = 0;
let drawScore = 0;

const winningCombos = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

// ================= CREATE BOARD =================
function createBoard() {
  gameBoard.innerHTML = "";
  board.forEach((_, index) => {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.index = index;
    cell.addEventListener("click", handlePlayerMove);
    gameBoard.appendChild(cell);
  });
}

// ================= PLAYER MOVE =================
function handlePlayerMove(e) {
  const index = e.target.dataset.index;

  if (board[index] !== "" || isGameOver) return;

  makeMove(index, "X");

  if (checkWinner("X")) {
    endGame("You Win 🎉", "player");
    return;
  }

  if (isDraw()) {
    endGame("It's a Draw 🤝", "draw");
    return;
  }

  statusText.textContent = "Computer's Turn...";
  setTimeout(computerMove, 500);
}

// ================= COMPUTER AI =================
function computerMove() {

  // 1.Computer can WIN?
  let winMove = findBestMove("O");
  if (winMove !== null) {
    makeMove(winMove, "O");
    endGame("Computer Wins 🤖", "computer");
    return;
  }

  // Block PLAYER win
  let blockMove = findBestMove("X");
  if (blockMove !== null) {
    makeMove(blockMove, "O");
    statusText.textContent = "Your Turn";
    return;
  }

  //  Otherwise RANDOM move
  let emptyCells = board
    .map((val, idx) => val === "" ? idx : null)
    .filter(v => v !== null);

  let randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  makeMove(randomIndex, "O");

  if (isDraw()) {
    endGame("It's a Draw 🤝", "draw");
    return;
  }

  statusText.textContent = "Your Turn";
}

// ================= AI HELPER =================
function findBestMove(player) {
  for (let combo of winningCombos) {
    let [a, b, c] = combo;
    let values = [board[a], board[b], board[c]];

    if (
      values.filter(v => v === player).length === 2 &&
      values.includes("")
    ) {
      return combo[values.indexOf("")];
    }
  }
  return null;
}

// ================= COMMON HELPERS =================
function makeMove(index, player) {
  board[index] = player;
  gameBoard.children[index].textContent = player;
}

function endGame(message, result) {
  statusText.textContent = message;
  isGameOver = true;

  if (result === "player") playerScore++;
  if (result === "computer") computerScore++;
  if (result === "draw") drawScore++;

  updateScores();
}

function checkWinner(player) {
  return winningCombos.some(combo =>
    combo.every(index => board[index] === player)
  );
}

function isDraw() {
  return board.every(cell => cell !== "");
}

function updateScores() {
  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;
  drawScoreEl.textContent = drawScore;
}

// ================= RESET =================
resetBtn.addEventListener("click", () => {
  board = ["", "", "", "", "", "", "", "", ""];
  isGameOver = false;
  statusText.textContent = "Your Turn";
  createBoard();
});

// ================= INIT =================
createBoard();
