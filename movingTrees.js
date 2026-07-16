const tree = "⋆｡°•☁️       ";
const tree2 = "       ⋆｡°•☁️";

const car = "☁︎ᯓ ✈︎  ✈︎ ";
let road = repeat("━", 116);

function repeat(character, times) {
  let newString = "";

  for (let index = 0; index < times; index++) {
    newString += character;
  }

  return newString;
}

function delay(times) {
  for (let n = 0; n < times ** 10; n++) {
  }
}

function movingCar() {
  for (let roadIndex = 0; roadIndex < road.length + car.length; roadIndex++) {
    delay(8);
    console.clear();
    let newRoad = "";
    const treeString1 = repeat(tree, 12);
    const treeString2 = repeat(tree2, 12);
    let treeStringA = roadIndex % 2 === 0 ? treeString1 : treeString2;

    console.log(repeat("\n", 10));
    console.log(treeStringA);

    for (let carIndex = 0; carIndex < car.length + road.length; carIndex++) {
      newRoad += carIndex === roadIndex ? car : " ";
    }
    console.log(newRoad );
    console.log(treeStringA);
  }
}

function movingCarInfinite() {
  while (true) {    
    movingCar();
  }
}

movingCarInfinite();
