function delay() {
  for (let times = 0; times < 500000; times++) {

  }
}


function makeCircle() {
  for (let xCoordinate = 0; xCoordinate < 100; xCoordinate++) {
    let string = "";
    for (let yCoordinate = 0; yCoordinate < 100; yCoordinate++) {
      const radius = ((xCoordinate - 50) ** 2 + (yCoordinate - 50) ** 2);
      if ( radius <= 2025) {
        string += "🟢";
      } else {
        string += "  ";
      }
      delay();
    }
    console.log(string);
  }
}

makeCircle();