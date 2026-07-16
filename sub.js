// function isSubSet(set, subSet) {
//   let noOfcharacter = 0;
//   let setIndex = 0;
//   let subIndex = 0;

//   while (subIndex < subSet.length) {
//     while (setIndex < set.length) {
//       if (subSet[subIndex] === set[setIndex]) {
//         noOfcharacter += 1;
//       }

//       if (subSet[subIndex] === " ") {
//         noOfcharacter = 0;
//         break;
//       }
//       setIndex++;
//     }
//     subIndex++;
//   }
//   return noOfcharacter === 3;
// }
console.log(isSubSet("012", ));
function isSubSet(set, subSet) {
  let noOfcharacter = 0;

  for (let subIndex = 0; subIndex < subSet.length; subIndex++) {
    for (let index = 0; index < set.length; index++) {
      if (subSet[subIndex] === set[index]) {
        noOfcharacter += 1;
        if (noOfcharacter === 3) {
          break;
        }
      }
      if (subSet[subIndex] === " ") {
        noOfcharacter = 0;
      }
    }
  }
  return noOfcharacter === 3;
}