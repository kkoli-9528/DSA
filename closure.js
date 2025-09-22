// Closure allows encapsulation
function outer() {
  let count = 0;
  function inner() {
    count++;
    console.log("Count is: ", count);
  }

  return inner;
}

const counter = outer(); // outer() runs once, returns inner
counter();
counter();
counter();

// Example 2:
function outerFun(a) {
  function innerFun(b) {
    return a + b;
  }
  return innerFun;
}

const addTen = outerFun(10);
console.log(addTen(5));
