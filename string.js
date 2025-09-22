const string = "Kunal";
const string1 = "      Kunal      ";
const string2 = "Hello and Welcome to This World";
console.log("length: ", string.length);
console.log("charAt(): ", string.charAt(0));
console.log("slice(): ", string.slice(0, 2));
console.log("substring(): ", string.substring(0, 3)); // Similar to slice(), but does not accept negative indices.
console.log("toLowerCase(): ", string.toLowerCase());
console.log("toUpperCase(): ", string.toUpperCase());
console.log("trim(): ", string1.trim());
console.log("replace(): ", string.replace("K", "G"));
console.log("split(): ", string2.split(" "));
console.log("includes(): ", string2.includes("red"));
console.log("includes(): ", string2.includes("and"));
console.log("concat(): ", string.concat(string2));
