// let age = 18;
// let isEligibleForVoting = age > 18 ? "Eligible" : "Not eligible";
// console.log(isEligibleForVoting);

// let actual = 200;
// let expected = 200;
// let testCasePassOrFail = actual === expected ? "PASS" : "FAIL";
// console.log(testCasePassOrFail);

// let env = "staging";
// let baseUrl = env === "prod" ? "https://www.prod.com" : "https://www.staging.com";
// console.log(baseUrl);

// let responseTime = 850;
// let sla = 1000;
// let slaStatus = responseTime <= sla ? "Within SLA" : "SLA breached";
// console.log(slaStatus);

// //nested ternary operator
// let age = 27;
// let goaAndEnjoy = age > 18 ? (age > 26 ? "Enjoy" : "No enjoy") : "No Goa";
// console.log(goaAndEnjoy);

let statusCode = -1;
let category =
    statusCode >= 500 ? "server error" :
        statusCode >= 400 ? "client error" :
            statusCode >= 300 ? "redirectional error" :
                statusCode >= 200 ? "success" :
                    statusCode >= 100 ? "information" :
                        statusCode >= 0 ? "Nothing" : "Invalid";

console.log(category);


let temp = 0;
let feel =
    temp > 40 ? "Very hot" :
        temp > 30 ? "Hot" :
            temp > 20 ? "Warm" :
                temp > 10 ? "Cold" :
                    temp > 0 ? "Very Cold" : "Icy";

console.log(feel);








