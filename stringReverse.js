const string = "GeeksforGeeks";

const string1 = string.split("");

for (let i = 0, j = string1.length - 1; i < j; i++, j--) {
  let temp = string1[i];
  string1[i] = string1[j];
  string1[j] = temp;
}

console.log(string1.join(""));

console.log([...string].reverse());

// Easy way of reversing the string
console.log(string.split("").reverse().join(""));
