let str1 = "racecar";
let str2 = "nitin";
let str3 = "Rama";

function isPalindrome(str) {
  let arr = str.toLowerCase().split("");
  for (let i = 0, j = arr.length - 1; i < j; i++, j--) {
    if (arr[i] !== arr[j]) {
      return "Not a Palindrome";
    }
  }
  return "Palindrome";
}

console.log(isPalindrome(str1));
console.log(isPalindrome(str2));
console.log(isPalindrome(str3));
