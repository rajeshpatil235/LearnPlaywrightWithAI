// let is a block scoped

let a = 10;
console.log(a);
a = 20;
console.log(a);

let retryCount = 0;
retryCount = retryCount + 1;
retryCount = retryCount + 1;
console.log("Retry attempts:", retryCount);

// let retryCount=5;
// let retryCount=5; //SyntaxError: Identifier 'retryCount' has already been declared

let status = "pending";

if (status == "pending") {
    let executionTime = 1200;
    console.log(executionTime);
}
// console.log(executionTime); //ReferenceError: executionTime is not defined

// Blocks --
// {}
// if{}
// for{}