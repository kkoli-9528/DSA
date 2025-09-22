function memoize(func) {
  var cache = {};
  return function (arg) {
    console.log(cache);
    if (cache[arg]) {
      return cache[arg];
    } else {
      var res = func(arg);
      cache[arg] = res;
      return res;
    }
  };
}
function slow(num) {
  console.log("Computing...");
  return num * 2;
}

var fast = memoize(slow);
console.log(fast(5));
console.log(fast(15));
console.log(fast(5));
console.log(fast(15));
