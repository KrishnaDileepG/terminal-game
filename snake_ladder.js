const SNAKE = "🐍";
const LADDER = "🪜";
const playerOne = "🧑‍🌾";
const playerTwo = "🕵🏻‍♂️";
const END = "🏆";
const SPACE = " ";

function isEqual(score, index) {
  return score === index;
}

function snakeVisual(index) {
  const snakePositions = [16, 59, 63, 67, 87, 93, 95, 99];

  for (let snakeIndex = 0; snakeIndex < snakePositions.length; snakeIndex++) {
    if (snakePositions[snakeIndex] === index) {
      return true;
    }
  }
  return false;
}

function laddervisual(index) {
  const ladderPosition = [9, 18, 25, 56, 68, 76, 79];

  for (let ladderIndex = 0; ladderIndex < ladderPosition.length; ladderIndex++) {
    if (ladderPosition[ladderIndex] === index) {
      return true;
    }
  }
  return false;
}


function snakeBoard(playerOneScore, playerTwoScore) {

  let board = "----------------------------------------------------\n";
  let value = 0;

  for (let index = 100; index >= 1; index--) {
    value = index;

    if (snakeVisual(index)) {
      value = SNAKE;
    }

    if (laddervisual(index)) {
      value = LADDER;
    }


    if (index < 10) {
      const sign = value === LADDER ? "" : "0";
      value = sign + value;
    }

    if (isEqual(playerOneScore, index)) {
      value = playerOne;
    }

    if (isEqual(playerTwoScore, index)) {
      value = playerTwo;
    }

    if (index >= 10) {
      if (index === 100) {
        value = END;
      }
    }
    board += "| " + value + " ";

    if (index % 10 === 1) {
      board += " |\n";
      board += "----------------------------------------------------\n";
    }
  }
  console.log(board);
}

function isSnake(position) {
  const snakePositions = [16, 59, 63, 67, 87, 93, 95, 99];
  const bitPositions = [7, 17, 19, 30, 24, 69, 75, 77];

  for (let snakeIndex = 0; snakeIndex < snakePositions.length; snakeIndex++) {
    if (snakePositions[snakeIndex] === position) {
      console.log(SNAKE + "bit you........");
      return bitPositions[snakeIndex];
    }
  }
  return position;
}

function isLadder(position) {
  const ladderPosition = [9, 18, 25, 56, 68, 76, 79];
  const ladderValue = [27, 37, 54, 64, 88, 97, 100];

  for (let ladderIndex = 0; ladderIndex < ladderPosition.length; ladderIndex++) {
    if (ladderPosition[ladderIndex] === position) {
      console.log("You got ladder 🪜.....Good Move🥳")
      return ladderValue[ladderIndex];
    }
  }
  return position;
}

function dice() {
  return Math.ceil(Math.random() * 6);
}

function playerOneGame(playerOne, playerOnePosition, playerTwoPosition) {
  prompt(playerOne + " roll the dice");
  let newPosition1 = dice();

  console.clear();
  console.log(newPosition1);

  playerOnePosition = playerOnePosition + newPosition1;

  if (playerOnePosition > 100) {
    playerOnePosition = playerOnePosition - newPosition1;
  }

  playerOnePosition = isLadder(playerOnePosition);
  playerOnePosition = isSnake(playerOnePosition);

  console.log("The position of  " + playerOne + " : " + playerOnePosition);
  snakeBoard(playerOnePosition, playerTwoPosition);

  return playerOnePosition;
}

function playerTwoGame(playerTwo, playerTwoPosition, playerOnePosition) {
  prompt(playerTwo + " roll the dice");
  let newPosition2 = dice();

  console.clear();
  console.log(newPosition2);

  playerTwoPosition = playerTwoPosition + newPosition2;

  if (playerTwoPosition > 100) {
    playerTwoPosition = playerTwoPosition - newPosition2;
  }

  playerTwoPosition = isLadder(playerTwoPosition);
  playerTwoPosition = isSnake(playerTwoPosition);

  console.log("The position of " + playerTwo + " : " + playerTwoPosition);
  snakeBoard(playerOnePosition, playerTwoPosition);

  return playerTwoPosition;
}

function startGame(playerOne, playerTwo) {
  let playerOnePosition = 0;
  let playerTwoPosition = 0;

  snakeBoard(playerOnePosition, playerTwoPosition);

  while (playerOnePosition !== 100 && playerTwoPosition !== 100) {
    playerOnePosition = playerOneGame(playerOne, playerOnePosition, playerTwoPosition);
    playerTwoPosition = playerTwoGame(playerTwo, playerTwoPosition, playerOnePosition);

  }

  const winner = playerOnePosition === 100 ? playerOne : playerTwo;
  console.log("YOU DID IT......... 🥳 🤩" + winner);
}

function snakeAndLadder() {
  const isReady = confirm("Do you want to play ?");

  if (isReady) {
    const playerOne = prompt("Enter your Player One Name : ", "player 1");
    const playerTwo = prompt("Enter your Player Two Name : ", "player 2");
    startGame(playerOne, playerTwo);
  }
}
snakeAndLadder();
