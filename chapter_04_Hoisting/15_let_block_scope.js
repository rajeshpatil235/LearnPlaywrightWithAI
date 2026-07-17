let a = 10;
//let is a block scoped

console.log(a);

function printHello() {
    console.log("Hello");
    let a = 20;
    console.log(a);
    if (true) {
        let a = 30;
        console.log(a);
    }
    console.log("F ->", a);
}

console.log("G ->", a);
// Calling a function
printHello();