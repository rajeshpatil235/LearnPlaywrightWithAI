console.log(42 == "42");
console.log(42 === "42");
console.log(5 === 5);
console.log(5 === "5");
console.log(5 == 5);
console.log(5 == "5");

console.log(0 == ""); // ?  "" = conveted to 0 - checked by the loose
console.log(0 === ""); 

console.log(true == 1);
console.log(false == 0);
console.log(true == "1");
console.log(true == 2);

console.log(5 != "5"); // loose comp (5=="5") which is true
console.log(5 !== "5"); // strict comp (5==="5") which is false

