var a = 10; // Global Scope
console.log(a);

// Defintion of the function
function printHello() {
    console.log("Hello Rajesh!");
    var a = 20; // Local Scope
    console.log(a);
    if (true) {
        var a = 30;
        console.log(a); // 30
    }
    console.log("F ->", a);
}

console.log("G ->", a);
// Calling a function
printHello();