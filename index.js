/*
Note: Here let and const are behaving similar to var but they do not attach to the window object. They are scoped globally but are not properties of window, making them safer and less prone to conflicts.
*/

var globalVar = "I am global";
console.log(window.globalVar);

let globalLet = "I am block-scoped";
console.log(window.globalLet);

// Examples of Block Scope

if (true) {
  var x = 10; // Function-scoped (not block-scoped)
  let y = 20; // Block-scoped
  const z = 30; // Block-scoped
}

console.log(x); // Output: 10 (accessible outside the block)
console.log(y); // Error: y is not defined (block-scoped)
console.log(z); // Error: z is not defined (block-scoped)

// Example of Function Scope

function example() {
  var x = 10; // Function-scoped
  let y = 20; // Function-scoped
  const z = 30; // Function-scoped
  console.log(x, y, z); // Output: 10 20 30
}

example();

console.log(x); // Error: x is not defined
console.log(y); // Error: y is not defined
console.log(z); // Error: z is not defined

function outer() {
  const outerVar = "I'm in the outer scope!";
  function inner() {
    console.log(outerVar);
  }
  inner();
}

outer();
