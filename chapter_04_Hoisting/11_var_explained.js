var a = 10;
//var is a function scoped

console.log(a);

function printHello() {
    console.log("Hello");
    var a = 20;
    console.log(a);
    if (true) {
        var a = 30;
        console.log(a);
    }
    console.log(a);
}

console.log(a);

printHello();