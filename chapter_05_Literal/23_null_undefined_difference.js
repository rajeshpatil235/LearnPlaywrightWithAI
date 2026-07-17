//   SIMPLE DEFINITIONS:

//   undefined  ->  A variable exists, but it has not been assigned any value yet.
//                  JavaScript itself sets this automatically.

//   null       ->  A variable exists, but the developer explicitly assigns "no value" or "empty".
//                  It is intentional absence of any value.
// 1. undefined

let username;
console.log(username);
console.log(typeof username);

function greet() {
    //no return statement
}

console.log(greet()); //undefined

// 2. null

let profilePicture = null;
console.log(profilePicture);
console.log(typeof profilePicture);

let score = 100;
score = null;
console.log(score);

// 3. Key Differences (Summary Table)
// --------------------------------------------------------

/*
  | Feature              | undefined                     | null                           |
  |----------------------|-------------------------------|--------------------------------|
  | Meaning              | Not assigned yet              | Intentionally empty            |
  | Who sets it?         | JavaScript automatically      | Developer manually             |
  | Type                 | undefined                     | object (historical bug in JS)  |
  | == comparison        | null == undefined  -> true    |                                |
  | === comparison       | null === undefined -> false   |                                |
*/


// 4. Practical Comparisons
// --------------------------------------------------------

let a;
let b = null;

console.log(a == b);   // true  (loose equality sees them as similar)
console.log(a === b);  // false (strict equality: different types)

console.log(typeof a); // "undefined"
console.log(typeof b); // "object"

// 5. When to use what?
// --------------------------------------------------------

/*
  Use undefined:
  - When checking if a variable/property has been initialized.
  - Let JS handle it; don’t assign undefined manually.

  Use null:
  - When you want to deliberately clear or reset a value.
  - When a function should return "nothing" on purpose.
  - To represent an empty or unknown object reference.
*/

// 6. Quick Check Function

function check(value) {
    if (value === undefined) {
        return "value is undefined (not assigned yet)";
    }
    if (value === null) {
        return "value is null (explicitly empty)";
    }
    return `Value is "${value}"`;
}

console.log(check()); // value is undefined (not assigned yet)
console.log(check(null)); // value is null (explicitly empty)
console.log(check("hello")); // Value is: hello





