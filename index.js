// 0-empty, 1-cross, 2-circle
let gameBoard = (function () {
  return [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ];
})();

//updates gameboard
let updateGameboard = (clear) => {
  for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
      const cellID = "c" + i + j;
      const cell = document.querySelector("#" + cellID);

      if (clear) {
        setBgImage(cell, "none");
        continue;
      }

      if (gameBoard[i - 1][j - 1] == 1) {
        setBgImage(cell, "url(./src/asers.png)");
      } else if (gameBoard[i - 1][j - 1] == 2) {
        setBgImage(cell, "url(./src/monke.png)");
      }
    }
  }
};

updateGameboard();

function setBgImage(cell, url) {
  cell.style.backgroundImage = url;
  cell.style.backgroundPosition = "center";
  cell.style.backgroundSize = "cover";
  cell.style.backgroundRepeat = "no-repeat";
}

function createPlayer(name) {
  // const name = prompt("Enter Player's name:");
  // const name = ""
  return { name };
}

const p2 = createPlayer("p1");
const p1 = createPlayer("p2");

let isOn = true;
let p1_turn = true;
let gameEnd = false;

const updateTurn = function (winner) {
  const h3 = document.querySelector("h3");

  if (winner === 0) {
    let turn = p1_turn ? p1.name : p2.name;
    h3.textContent = "Player " + turn + "'s turn";
  } else {
    let winner_name = winner === 2 ? p1.name : p2.name;
    h3.textContent = "Winner: " + winner_name + "!";
    gameEnd = true;
    console.log(winner);
  }
};

function checkWinner() {
  //check rows
  for (let i = 0; i < 3; i++) {
    if (
      gameBoard[i][0] == gameBoard[i][1] &&
      gameBoard[i][1] == gameBoard[i][2] &&
      gameBoard[i][0] != 0
    ) {
      console.log(i + " row");
      return gameBoard[i][0];
    }
  }

  //check columns
  for (let i = 0; i < 3; i++) {
    if (
      gameBoard[0][i] == gameBoard[1][i] &&
      gameBoard[1][i] == gameBoard[2][i] &&
      gameBoard[0][i] != 0
    ) {
      console.log(i + " column");

      return gameBoard[0][i];
    }
  }

  //check diagnols
  if (
    gameBoard[0][0] == gameBoard[1][1] &&
    gameBoard[1][1] == gameBoard[2][2] &&
    gameBoard[1][1] != 0
  )
    return gameBoard[0][0];
  else if (
    gameBoard[0][2] == gameBoard[1][1] &&
    gameBoard[1][1] == gameBoard[2][0] &&
    gameBoard[1][1] != 0
  )
    return gameBoard[0][0];

  return 0;
}

function resetBoard() {
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      gameBoard[i][j] = 0;
    }
  }

  updateGameboard(true);
}

(function () {
  //add to restart
  const restart = document.querySelector("#restart");
  restart.addEventListener("click", () => {
    console.log("Restarting....");
    resetBoard();
    gameEnd = false;
  });

  //add event listener to cells
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      const cellID = "c" + (i + 1) + (j + 1);
      const cell = document.querySelector("#" + cellID);

      cell.addEventListener("click", () => {
        if (!gameEnd) {
          if (gameBoard[i][j] != 0) return;

          if (p1_turn) {
            gameBoard[i][j] = 1;
          } else {
            gameBoard[i][j] = 2;
          }

          updateGameboard();
          const winner = checkWinner();
          updateTurn(winner);

          p1_turn = !p1_turn;
        }
      });
    }
  }
})();
