const LION = "L";
const ZEBRA = "Z";

function positiveValue(newDistance) {
  if (newDistance < 0) {
    return -1 * newDistance;
  }

  return newDistance;
}

function __findPosOfZebraInDanger(jungle) {
  let posOfLion = 0;
  let posOfZebra = 0;
  let shortdistance = 0;
  let requiredZebra = -1;
  let distance = jungle.length;

  for (let index = 0; index < jungle.length; index++) {
    if (jungle[index] === LION) {
      posOfLion = index;
    }

    if (jungle[index] === ZEBRA) {
      posOfZebra = index;
      let newDistance = posOfLion - posOfZebra;
      shortdistance = positiveValue(newDistance);

      if (shortdistance < distance) {
        requiredZebra = posOfZebra;
        distance = shortdistance;
      }
    }
  }
  return requiredZebra;
}

function findPosOfZebraInDanger(jungle) {
  if (jungle.length === 1) {
    return -1;
  }

  return __findPosOfZebraInDanger(jungle);
}

function makeMessage(status, actual, jungle, expected) {
  const message = status + 'The ' + jungle + " is ";
  console.log(message + actual + '"expected output is "' + expected + '"');
}

function testFindPosOfZebra(jungle, expected) {
  const actual = findPosOfZebraInDanger(jungle);
  const status = expected === actual ? "✅" : "❌";
  makeMessage(status, actual, jungle, expected);
}

function testAll() {
  testFindPosOfZebra("L Z  Z   L", 2);
  testFindPosOfZebra("LZL", 1);
  testFindPosOfZebra("LZ", 1);
  testFindPosOfZebra("ZL", 0);
  testFindPosOfZebra("ZLLZL", 3);
  testFindPosOfZebra("Z", -1);
  testFindPosOfZebra("L", -1);
  testFindPosOfZebra("L  Z LZ", 6);
  testFindPosOfZebra("Z L ZL", 4);
  testFindPosOfZebra("Z LZ ", 3);
}

testAll();