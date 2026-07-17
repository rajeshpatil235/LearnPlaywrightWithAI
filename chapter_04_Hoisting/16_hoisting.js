//line by line execution, JIT compilation by JS Engine

console.log(greeting);
var greeting;
console.log(greeting);
var greeting = "Hello";
console.log(greeting);

// Behind the scenes:
// even though we don't define value to greeting, 
// JS engine initializes it with undefined.

// var greeting;              <-- hoisted with undefined

// console.log(greeting);    <-- undefined
// greeting = "Hello!";      <-- assignment stays in place
// console.log(greeting);    <-- "Hello!"

// var a;
console.log(a);
var a = "Rajesh";
console.log(a);