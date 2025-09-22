// i = 4, arr.length = 7
//            0  1  2  3  4  5  6
//           [1, 2, 3, 4, 5, 6, 7]
const arr = [1, 2, 3, 4, 5, 6, 7];
const arr1 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const arr2 = [3, 7, 1, 9, 4, 6, 2, 8, 3, 5, 6];

function addElementInFront(arr, insert) {
  arr[arr.length] = insert
  return arr
}


function addElementInGivenPosition(arr, insert, position) {
  let length = arr.length
  for (let i = length; i > position; i--) {
    arr[i] = arr[i - 1]
  }
  arr[position] = insert
  return arr
}

function addElementInMiddle(arr, insert) {
  let length = arr.length
  let position = 0
  if (length % 2 === 0) {
    position = length / 2
  }
  else {
    position = (length + 1) / 2
  }


  for (let i = length; i > position; i--) {

    arr[i] = arr[i - 1]
  }

  arr[position] = insert
  return arr
}

// console.log(addElementInFront(arr, 7))

// console.log(addElementInGivenPosition(arr, 9, 2))

// console.log(addElementInMiddle(arr1, 20))

function sortAnArray(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] > arr[j]) {
        let temp = arr[i]
        arr[i] = arr[j]
        arr[j] = temp
      }
    }
  }
  return arr
}

// frequency[arr[0]] = Is actually creating a new property as a value in frequency object which has type string
// "= 1" is actually being assigned to the property as a value which is a frequency of the property (to find a duplicate)
// hence we will get {'1': 1}

let frequencyCounter = {}

function findDuplicateInArray(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (frequencyCounter[arr[i]]) {
      frequencyCounter[arr[i]] = frequencyCounter[arr[i]] + 1
    } else {
      frequencyCounter[arr[i]] = 1
    }
  };
  return frequencyCounter
}


let sortedElements = []
let duplicateElements = []

function addingDuplicateInArray(obj) {
  Object.entries(obj).map(([key, values]) => {
    if (values === 2) {
      duplicateElements.push(Number(key))
    }
    sortedElements.push(Number(key))
  })
}

console.log("Sorted Array: ", sortAnArray(arr2))

console.log("Finding Duplicates: ", findDuplicateInArray(sortAnArray(arr2)))

// Adding Duplicates in array and sorted elements in an array
addingDuplicateInArray(frequencyCounter)

console.log("duplicateElements: ", duplicateElements)
console.log("sortedElements: ", sortedElements)