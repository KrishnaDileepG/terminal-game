const width = 3;
const height = 4;

function newGrid(width, height) {
  let newString = "";
  for (let index = 0;index < width * height; index++) {
    if ((index + 1) % width === 0) {
      newString += "\n";
    }
    newString += " ";
  }
  return newString;
}

function slice(string, start, end) {
  let slicedStr = '*';

  for (let index = start; index < end; index++) {
    slicedStr += string[index];
  }

  return slicedStr;
}

function makeStar(X, Y, newString) {
  let position =  Y * (width + 1) + X;
  console.log(position, newString);
}

function fillTheStar() {
  while(true){
  let X = Math.ceil(Math.random());
  let Y = Math.ceil(Math.random());
  let newString = newGrid(width, height)
  makeStar(X, Y, newString);
  }

}

fillTheStar();