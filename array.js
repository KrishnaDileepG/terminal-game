function arrayPractice() {
  let newArray = [];
  for (let index = 0; index < 4; index++) {
    newArray[index] = +prompt("enter elements to be stored in this array");
  }
  return newArray;
}

function sortArray(array) {
  let temp = 0;
  for (let searchIndex = 0; searchIndex < array.length; searchIndex++) {
    for (let index = 0; index < array.length; index++) {
      if (array[searchIndex] < array[index]) {
        temp = array[index];
        array[index] = array[searchIndex];
        array[searchIndex] = temp;
      }
    }
  }
  return array;
}



function isElementPresent(array, element) {
  for (let index = 0; index < array.length; index++) {
    if (array[index] === element) {
      return true;
    }
  }
  return false;
}


const newArray = arrayPractice();
// console.log(isElementPresent(newArray, 7));
console.log(sortArray(newArray));