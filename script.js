const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart-btn");

let board = Array(9).fill(null);
let currentPlayer = "X";
let gameActive = true;

function switchPlayer() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function handleCellClick(event) {
  const cell = event.target;
  const index = Number(cell.dataset.index);

  if (!gameActive || board[index] !== null) {
    return;
  }

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  switchPlayer();
}

cells.forEach((cell) => {
  cell.addEventListener("click", handleCellClick);
});
