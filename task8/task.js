sayhello();
function sayhello() {
    console.log("Hello");
}


hi();
var hi = function greet() {
    console.log("Hi");
}

// sayhello() will work because function declarations are hoisted completely, meaning both the declaration and definition are moved to the top of their scope during the compilation phase.

// hi() will throw an error because variable declarations using var are hoisted to the top of their scope and initialized with undefined.