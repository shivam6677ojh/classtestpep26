
console.log(a);
console.log(b);
var a = 10;
let b = 20;
function test() {
    console.log(c);
    var c = 30;
}
test();


// erros write

// ReferenceError: Cannot access 'b' before initialization
// ReferenceError: Cannot access 'c' before initialization
// Explanation:
// In JavaScript, variable declarations using var are hoisted to the top of their scope and initialized with undefined. 
// Therefore, when console.log(a) is executed, 'a' is declared but not yet assigned a value, resulting in undefined.