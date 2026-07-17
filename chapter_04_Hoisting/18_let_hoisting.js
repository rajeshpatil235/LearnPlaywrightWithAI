// TDZ stats from here.
// console.log(a);  ReferenceError: Cannot access 'a' before initialization
// 
// 
// 
// TDZ
// 
// 
//
let a = 10; //TDZ ends here


{
    // ---- TDZ for "score" starts here ----
    console.log(score);  // ReferenceError!
    score = 50;          // ReferenceError!
    typeof score;        // ReferenceError!
    // ---- TDZ for "score" ends here ----
    let score = 100;        // Declaration reached, TDZ ends
    console.log(score);     // 100 (safe to access now)
}