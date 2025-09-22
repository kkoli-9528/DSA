const arr = [3, 7, 1, 7, 2, 5];

// Sort array
// for (let i = 0; i < arr.length; i++) {
//   for (let j = i + 1; j < arr.length; j++) {
//     if (arr[i] > arr[j]) {
//       let temp = arr[i];
//       arr[i] = arr[j];
//       arr[j] = temp;
//     }
//   }
// }

// Sort an array and find duplicates
const obj = {};

for (let i = 0; i < arr.length; i++) {
  if (obj[arr[i]]) {
    obj[arr[i]] = obj[arr[i]] + 1;
  } else {
    obj[arr[i]] = 1;
  }
}

console.log(obj)

const sortedArr = [];
const dupValues = [];

Object.entries(obj).map(([key, val]) => {
  sortedArr.push(Number.parseInt(key));
  if (val === 2) {
    dupValues.push(Number.parseInt(key));
  }
});

console.log(sortedArr);
console.log(dupValues);
