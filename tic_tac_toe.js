const vertical = " ║ ";
const horizontal = "\n\t⸺⸺⸺⸺⸺⸺⸺⸺⸺⸺⸺\n";
const cross_mark = "❌";
const round = "⭕";

function ticTacToeGrid(board) {
  console.clear();
  let boardString = "\t";

  for (let index = 0; index < 9; index++) {
    boardString += board[index] !== " " ? board[index] : '0' + (index + 1);

    if ((index + 1) % 3 === 0 && index !== 8) {
      boardString += horizontal + '\t';
    }

    if ((index + 1) % 3 !== 0) {
      boardString += vertical;
    }
  }
  console.log(boardString);
}

function updateBoard(board, position, symbol) {
  let newBoard = "";

  for (let index = 0; index < board.length; index++) {
    newBoard += index === position ? symbol : board[index];
  }
  return newBoard;
}

function isSubsetFound(set, subSet) {
  let count = 0;
  for (let index = 0; index < set.length; index++) {
    for (let subIndex = 0; subIndex < subSet.length; subIndex++) {
      if (set[index] === subSet[subIndex]) {
        count = count + 1;
      }
    }
  }
  return count === 3;
}

function isSubSet(playerPositions, WINNING_COMBINATIONS) {
  for (let index = 0; index < WINNING_COMBINATIONS.length; index++) {
    const element = WINNING_COMBINATIONS[index];

    if (isSubsetFound(playerPositions, element)) {
      return true;
    }
  }
  return false;
}

function checkStatus(playerPositions) {
  const WINNING_COMBINATIONS = ['012', '345', '678', '036', '147', '258', '048', '246'];
  return isSubSet(playerPositions, WINNING_COMBINATIONS);
}

function addInput(position) {
  return position;
}

function selectSymbol(currentSymbol, playerOneSymbol, playerTwoSymbol) {
  return currentSymbol === playerOneSymbol ? playerTwoSymbol : playerOneSymbol;
}

function selectPlayer(currentPlayer, playerOne, playerTwo) {
  return currentPlayer === playerOne ? playerTwo : playerOne;
}

function isValid(position, board) {
  return position < 0 || position > 8 || board[position] !== " ";
}

function userInput(currentPlayer, currentSymbol, board) {
  console.log(currentPlayer + " it's your turn " + currentSymbol);
  let position = +prompt("Enter the cell number you want to play") - 1;

  if (isValid(position, board)) {
    console.log("Invalid move ");
  }
  return position;
}

function startGame(player1Symbol, player2Symbol, player1, player2) {
  let board = "         ";
  let currentPlayer = player1;
  let currentSymbol = player1Symbol;
  let playerOneinputset = "";
  let playerTwoinputset = "";
  let currentInputSet = "";
  let chance = 0;

  while (chance < 9) {
    ticTacToeGrid(board);

    let position = userInput(currentPlayer, currentSymbol, board);
    if (currentPlayer === player1) {
      playerOneinputset += addInput(position);
      currentInputSet = playerOneinputset;
    }

    if (currentPlayer === player2) {
      playerTwoinputset += addInput(position);
      currentInputSet = playerTwoinputset;
    }

    board = updateBoard(board, position, currentSymbol);
    chance++;

    if (checkStatus(currentInputSet)) {
      ticTacToeGrid(board);
      console.log(currentPlayer + " congratulations 🥳 ");
      return;
    }

    currentPlayer = selectPlayer(currentPlayer, player1, player2);
    currentSymbol = selectSymbol(currentSymbol, player1Symbol, player2Symbol);
  }

  ticTacToeGrid(board);
  console.log("It's a draw!");
}


function getSymbol(playerOne, playerTwo) {
  let playerOneSymbol = "❌";
  let playerTwoSymbol = "⭕";

  let getMark = confirm(playerOne + ", do you want this mark ❌?"); 1

  if (!getMark) {
    playerOneSymbol = "⭕";
    playerTwoSymbol = "❌";
  }

  startGame(playerOneSymbol, playerTwoSymbol, playerOne, playerTwo);
}

function ticTacToe() {
  console.log("TIC - TAC - TOE");
  const isWilling = confirm("Did you want to play ?")

  if (isWilling) {
    const playerOne = prompt("Enter your Player One Name : ", "player1");
    const playerTwo = prompt("Enter your Player Two Name : ", "player2");
    getSymbol(playerOne, playerTwo);
  }
}

ticTacToe();
