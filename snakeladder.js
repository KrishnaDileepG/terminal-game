function snakeBoard() {
  let board = "_ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _\n";
  let newIndex = "0";

  for (let index = 1; index <= 100; index++) {
    if (index < 10) {
      newIndex = "0" + index;
      board += "| " + newIndex + " ";
    }

    if (index >= 10) {
      board += "| " + index + " ";
    }

    if (index % 10 === 0) {
      board += " |\n";
      board += "_ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _\n";
    }

  }
  console.log(board);
}

snakeBoard();