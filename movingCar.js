const tree1 = "🌴       ";
const tree2 = "       🌴";
const house1 = "🏠︎      ";
const house2 = "      🏠";
const car = " ō͡≡o ";
const road = repeat("━", 116);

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
    delay(7);
    console.clear();
    let newRoad = "";
    const treeString1 = repeat(tree1, 14);
    const treeString2 = repeat(tree2, 14);
    const houseString1 = repeat(house1, 15);
    const houseString2 = repeat(house2, 15);
    let treeStringA = roadIndex % 2 === 0 ? treeString1 : treeString2;
    let houseString = roadIndex % 2 === 0 ? houseString2 : houseString1;
    
    console.log(repeat("\n", 10));
    console.log(treeStringA);
    console.log(houseString);
    for (let carIndex = 0; carIndex < car.length + road.length; carIndex++) {
      newRoad += carIndex === roadIndex ? car : "_";
    }
    console.log(newRoad + "\n");
    console.log(treeStringA);
  }
}

const middleOfPage = "\n\n\n\n\n\n\n\n\n\n\n\n\n";
const middleOfALine = "\t\t\t\t\t\t";
const dots = "•";

function showLoading(loading) {
  for (let times = 0; times < 4; times++) {
    loading +=  dots;
    delay(8);
    console.clear();
    console.log(middleOfPage);
    console.log(middleOfALine + loading);
  } 
}

function loadingPage() {
  let loading = "𝓛𝓸𝓪𝓭𝓲𝓷𝓰";
  let n = 0;
  while (n < 3) {
    showLoading(loading);
    n++;
  } 
}

function movingCarInfinite() {
  loadingPage();
  while (true) {    
    movingCar();
  }
}

movingCarInfinite();

