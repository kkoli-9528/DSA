let arr = ['flower', 'flow', 'flight'];

function prefix(arr) {
  if (!arr.length) return '';

  // take the first word as a starting prefix
  let currPrefix = arr[0];
  console.log("-------------------------------")
  console.log("First Word as a starting prefix: ", currPrefix)

  for (let i = 1; i < arr.length; i++) {
    console.log("-------------------------------")
    console.log("Inside For Loop: ")
    console.log("for loop interation: ", i)
    let word = arr[i];
    console.log("word: ", word)

    // shrink the prefix until it's a prefix of the current word
    while (word.indexOf(currPrefix) !== 0) {
      console.log("-------------------------------")
      console.log("Inside While Loop: ")
      console.log("while condition: ", word.indexOf(currPrefix))
      currPrefix = currPrefix.slice(0, currPrefix.length - 1);
      console.log("currPrefix: ", currPrefix)
      if (currPrefix === '') return '';
    }
  }

  return currPrefix;
}

console.log(prefix(arr))